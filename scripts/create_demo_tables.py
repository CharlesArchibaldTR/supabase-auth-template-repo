#!/usr/bin/env python3
"""
Create demo tables in Supabase Postgres. Needs DATABASE_URL (direct DB URI), not the anon API key.

Loads env from repo root: .env.local, then .env (first wins for vars already set in the shell).
Get the URI: Supabase Dashboard → Project Settings → Database → Connection string → URI.
Append ?sslmode=require if the string does not already include it.

If the hostname looks like "!@db....", that is almost always a typo in DATABASE_URL
(extra characters before db.) — not part of your password. Re-copy the URI from Supabase.

Only if your password itself contains @ # : / ? %, URL-encode that password segment.

In .env.local, wrap the whole URL in double quotes if it contains # (otherwise # starts a comment).
"""
from __future__ import annotations

import os
import re
import sys
from pathlib import Path
from urllib.parse import urlparse


def _at_signs_after_scheme(url: str) -> int:
    """More than one @ between :// and ? usually means an unencoded @ in the password."""
    base = url.split("?", 1)[0]
    if "://" not in base:
        return 0
    rest = base.split("://", 1)[1]
    return rest.count("@")


def _print_uri_paste_hint() -> None:
    print(
        "\nCheck DATABASE_URL in .env.local:\n"
        "  • Copy the URI again from Supabase → Project Settings → Database → Connection string → URI.\n"
        "  • There must be exactly one '@' before the hostname (e.g. ...password@db.xxxxx.supabase.co...).\n"
        "  • The host should start with 'db.' or 'aws-0-' (pooler), not with '!' or '@'.\n",
        file=sys.stderr,
    )


def _print_password_encoding_hint() -> None:
    print(
        "If your password truly contains @ # : / ? or %, URL-encode only the password:\n"
        "  python3 -c \"from urllib.parse import quote; print(quote('YOUR_PASSWORD', safe=''))\"\n",
        file=sys.stderr,
    )


def _fix_stray_bang_at_before_supabase_host(url: str) -> str:
    """
    Remove a mistaken '!@' immediately before 'db.' (common paste typo).
    Safe when the typo is in the host segment; libpq and urllib can disagree, so
    we also retry connect after this fix (see main).
    """
    if "!@db." not in url:
        return url
    candidate = url.replace("!@db.", "@db.", 1)
    new_host = urlparse(candidate).hostname or ""
    if new_host.startswith("db.") and new_host.endswith(".supabase.co"):
        return candidate
    return url


def _validate_database_url(url: str) -> int | None:
    if _at_signs_after_scheme(url) > 1:
        print(
            "Error: DATABASE_URL looks malformed — more than one '@' before the query string.\n"
            "Re-paste the URI from Supabase, or URL-encode a password that contains '@'.\n",
            file=sys.stderr,
        )
        _print_uri_paste_hint()
        _print_password_encoding_hint()
        return 1
    host = urlparse(url).hostname or ""
    if host and not re.match(r"^[a-zA-Z0-9.\-]+$", host):
        print(
            f"Error: DATABASE_URL hostname looks invalid: {host!r}\n",
            file=sys.stderr,
        )
        _print_uri_paste_hint()
        _print_password_encoding_hint()
        return 1
    return None


def _load_repo_env() -> None:
    root = Path(__file__).resolve().parents[1]
    try:
        from dotenv import load_dotenv

        # Same idea as Next.js: .env.local wins over .env; shell exports win over both
        load_dotenv(root / ".env.local")
        load_dotenv(root / ".env", override=False)
    except ImportError:
        for name in (".env.local", ".env"):
            path = root / name
            if not path.is_file():
                continue
            for raw in path.read_text(encoding="utf-8").splitlines():
                line = raw.strip()
                if not line or line.startswith("#") or "=" not in line:
                    continue
                key, _, val = line.partition("=")
                key, val = key.strip(), val.strip().strip("'").strip('"')
                if key and key not in os.environ:
                    os.environ[key] = val


def main() -> int:
    _load_repo_env()
    url = os.environ.get("DATABASE_URL")
    if not url or not url.strip():
        print(
            "Error: DATABASE_URL is not set.\n\n"
            "It is the Postgres connection URI (not NEXT_PUBLIC_* API keys).\n"
            "  1. Supabase → Project Settings → Database → Connection string → URI\n"
            "  2. Add to .env.local in the project root, e.g.\n"
            "       DATABASE_URL=postgresql://postgres.[ref]:[YOUR-PASSWORD]@...pooler.supabase.com:6543/postgres?sslmode=require\n"
            "  3. pip install -r scripts/requirements.txt\n"
            "  4. Run this script again\n",
            file=sys.stderr,
        )
        return 1

    url = url.strip()
    corrected = _fix_stray_bang_at_before_supabase_host(url)
    if corrected != url:
        print(
            "Notice: Fixed stray '!@' before db. in DATABASE_URL (common paste typo).\n",
            file=sys.stderr,
        )
        url = corrected
    if err := _validate_database_url(url):
        return err

    try:
        import psycopg2
    except ImportError:
        print(
            "Error: install dependencies: pip install -r scripts/requirements.txt",
            file=sys.stderr,
        )
        return 1

    statements = [
        """
        CREATE TABLE IF NOT EXISTS public.profiles (
          id uuid PRIMARY KEY REFERENCES auth.users (id) ON DELETE CASCADE,
          display_name text,
          updated_at timestamptz NOT NULL DEFAULT now()
        );
        """,
        """
        CREATE TABLE IF NOT EXISTS public.notes (
          id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
          user_id uuid NOT NULL REFERENCES auth.users (id) ON DELETE CASCADE,
          body text NOT NULL DEFAULT '',
          created_at timestamptz NOT NULL DEFAULT now()
        );
        """,
        "ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;",
        "ALTER TABLE public.notes ENABLE ROW LEVEL SECURITY;",
        "DROP POLICY IF EXISTS profiles_select_own ON public.profiles;",
        "DROP POLICY IF EXISTS profiles_insert_own ON public.profiles;",
        "DROP POLICY IF EXISTS profiles_update_own ON public.profiles;",
        """
        CREATE POLICY profiles_select_own ON public.profiles
          FOR SELECT TO authenticated
          USING (auth.uid() = id);
        """,
        """
        CREATE POLICY profiles_insert_own ON public.profiles
          FOR INSERT TO authenticated
          WITH CHECK (auth.uid() = id);
        """,
        """
        CREATE POLICY profiles_update_own ON public.profiles
          FOR UPDATE TO authenticated
          USING (auth.uid() = id)
          WITH CHECK (auth.uid() = id);
        """,
        "DROP POLICY IF EXISTS notes_select_own ON public.notes;",
        "DROP POLICY IF EXISTS notes_insert_own ON public.notes;",
        "DROP POLICY IF EXISTS notes_update_own ON public.notes;",
        "DROP POLICY IF EXISTS notes_delete_own ON public.notes;",
        """
        CREATE POLICY notes_select_own ON public.notes
          FOR SELECT TO authenticated
          USING (auth.uid() = user_id);
        """,
        """
        CREATE POLICY notes_insert_own ON public.notes
          FOR INSERT TO authenticated
          WITH CHECK (auth.uid() = user_id);
        """,
        """
        CREATE POLICY notes_update_own ON public.notes
          FOR UPDATE TO authenticated
          USING (auth.uid() = user_id)
          WITH CHECK (auth.uid() = user_id);
        """,
        """
        CREATE POLICY notes_delete_own ON public.notes
          FOR DELETE TO authenticated
          USING (auth.uid() = user_id);
        """,
        "GRANT SELECT, INSERT, UPDATE, DELETE ON public.profiles TO authenticated;",
        "GRANT SELECT, INSERT, UPDATE, DELETE ON public.notes TO authenticated;",
    ]

    try:
        conn = psycopg2.connect(url)
    except psycopg2.OperationalError as e:
        err = str(e).lower()
        if (
            ("could not translate host name" in err or "name or service not known" in err)
            and "!@db." in url
        ):
            fixed = _fix_stray_bang_at_before_supabase_host(url)
            if fixed != url:
                print(
                    "Notice: Retrying after removing stray '!@' before db. in DATABASE_URL.\n",
                    file=sys.stderr,
                )
                try:
                    conn = psycopg2.connect(fixed)
                except psycopg2.OperationalError as e2:
                    print(f"Error: {e2}", file=sys.stderr)
                    _print_uri_paste_hint()
                    _print_password_encoding_hint()
                    return 1
            else:
                print(f"Error: {e}", file=sys.stderr)
                _print_uri_paste_hint()
                _print_password_encoding_hint()
                return 1
        else:
            if "could not translate host name" in err or "name or service not known" in err:
                print(f"Error: {e}", file=sys.stderr)
                _print_uri_paste_hint()
                _print_password_encoding_hint()
            else:
                print(f"Error: {e}", file=sys.stderr)
            return 1

    try:
        conn.autocommit = True
        with conn.cursor() as cur:
            for raw in statements:
                sql = raw.strip()
                if sql:
                    cur.execute(sql)
        print("Done: public.profiles and public.notes are ready (RLS enabled for authenticated).")
    finally:
        conn.close()

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
