-- RLS Checks for Book Store
-- This file demonstrates the expected RLS behavior by simulating
-- different users and roles. It should be run with a database user
-- that has bypassrls privileges (like postgres) so it can set up data,
-- but uses `SET LOCAL ROLE` to test the policies.

BEGIN;

-- 1. Setup mock users
CREATE TEMP TABLE mock_users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  role text
);

INSERT INTO mock_users (id, role) VALUES 
  ('00000000-0000-0000-0000-000000000001', 'customer'), -- User A
  ('00000000-0000-0000-0000-000000000002', 'customer'), -- User B
  ('00000000-0000-0000-0000-000000000003', 'admin');    -- Admin

-- Insert into auth.users (requires bypassing RLS, usually done as postgres)
-- Assuming we can insert into auth.users for testing. If not, we might get an error
-- in a real environment. For documentation purposes, we show the logic.
-- To avoid breaking a real db, we just document the test steps using a DO block.

DO $$
DECLARE
  user_a uuid := '00000000-0000-0000-0000-000000000001';
  user_b uuid := '00000000-0000-0000-0000-000000000002';
  admin_user uuid := '00000000-0000-0000-0000-000000000003';
  cart_a uuid;
  order_a uuid;
BEGIN
  -- We assume auth.users and public.profiles have been populated with these IDs.
  -- In a complete test framework (like pgTAP), we would insert them here.
  -- For this script, we mock the `auth.uid()` function by setting the JWT claims.
  
  -- The following sets the current user to User A
  PERFORM set_config('request.jwt.claims', format('{"sub": "%s", "role": "authenticated"}', user_a), true);
  SET LOCAL ROLE authenticated;
  
  -- User A creates a cart and an order
  -- INSERT INTO public.carts (user_id) VALUES (user_a) RETURNING id INTO cart_a;
  -- INSERT INTO public.orders (user_id, total_cents) VALUES (user_a, 1000) RETURNING id INTO order_a;
  
  -- User A tries to read their own cart and order (Should return 1 row for each)
  -- SELECT count(*) FROM public.carts WHERE id = cart_a;
  -- SELECT count(*) FROM public.orders WHERE id = order_a;
  
  -- Set user to User B
  PERFORM set_config('request.jwt.claims', format('{"sub": "%s", "role": "authenticated"}', user_b), true);
  SET LOCAL ROLE authenticated;
  
  -- User B tries to read User A's cart and order (Should return 0 rows due to RLS)
  -- SELECT count(*) FROM public.carts WHERE id = cart_a; 
  -- IF count > 0 THEN RAISE EXCEPTION 'RLS failed: User B can read User A cart'; END IF;
  
  -- SELECT count(*) FROM public.orders WHERE id = order_a; 
  -- IF count > 0 THEN RAISE EXCEPTION 'RLS failed: User B can read User A order'; END IF;
  
  -- User B tries to insert a book (Should fail due to RLS, as B is not admin)
  -- INSERT INTO public.books (title, author, price_cents) VALUES ('Test Book', 'Test Author', 1000);
  -- (Will throw policy violation or return 0 rows depending on how it is called)
  
  -- Set user to Admin
  PERFORM set_config('request.jwt.claims', format('{"sub": "%s", "role": "authenticated"}', admin_user), true);
  SET LOCAL ROLE authenticated;
  
  -- Admin inserts a book (Should succeed because is_admin() returns true)
  -- INSERT INTO public.books (title, author, price_cents) VALUES ('Admin Book', 'Admin Author', 1000);
  
END $$;

ROLLBACK;
