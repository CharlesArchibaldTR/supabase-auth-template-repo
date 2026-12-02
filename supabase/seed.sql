-- Seed data for Book Store MVP
-- Categories
INSERT INTO public.categories (id, name, slug)
VALUES
  ('c0000000-0000-0000-0000-000000000001', 'Science Fiction', 'science-fiction'),
  ('c0000000-0000-0000-0000-000000000002', 'Fantasy', 'fantasy'),
  ('c0000000-0000-0000-0000-000000000003', 'Programming', 'programming'),
  ('c0000000-0000-0000-0000-000000000004', 'History', 'history')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  slug = EXCLUDED.slug;

-- Books
INSERT INTO public.books (id, title, author, description, price_cents, currency, isbn, cover_url, stock, category_id)
VALUES
  ('b0000000-0000-0000-0000-000000000001', 'Dune', 'Frank Herbert', 'A science fiction masterpiece.', 1599, 'USD', '9780441172719', 'https://placehold.co/400x600?text=Dune', 100, 'c0000000-0000-0000-0000-000000000001'),
  ('b0000000-0000-0000-0000-000000000002', 'Neuromancer', 'William Gibson', 'Cyberpunk classic.', 1499, 'USD', '9780441569595', 'https://placehold.co/400x600?text=Neuromancer', 80, 'c0000000-0000-0000-0000-000000000001'),
  ('b0000000-0000-0000-0000-000000000003', 'Foundation', 'Isaac Asimov', 'The beginning of the Foundation series.', 1699, 'USD', '9780553293357', 'https://placehold.co/400x600?text=Foundation', 50, 'c0000000-0000-0000-0000-000000000001'),
  ('b0000000-0000-0000-0000-000000000004', 'Snow Crash', 'Neal Stephenson', 'Pizza delivery in the metaverse.', 1550, 'USD', '9780553380958', 'https://placehold.co/400x600?text=Snow+Crash', 40, 'c0000000-0000-0000-0000-000000000001'),
  ('b0000000-0000-0000-0000-000000000005', 'Hyperion', 'Dan Simmons', 'A tale of the Shrike.', 1799, 'USD', '9780553283686', 'https://placehold.co/400x600?text=Hyperion', 20, 'c0000000-0000-0000-0000-000000000001'),

  ('b0000000-0000-0000-0000-000000000006', 'The Hobbit', 'J.R.R. Tolkien', 'There and back again.', 1299, 'USD', '9780345339683', 'https://placehold.co/400x600?text=The+Hobbit', 150, 'c0000000-0000-0000-0000-000000000002'),
  ('b0000000-0000-0000-0000-000000000007', 'The Fellowship of the Ring', 'J.R.R. Tolkien', 'The journey begins.', 1499, 'USD', '9780345339706', 'https://placehold.co/400x600?text=Fellowship', 120, 'c0000000-0000-0000-0000-000000000002'),
  ('b0000000-0000-0000-0000-000000000008', 'Mistborn', 'Brandon Sanderson', 'The Final Empire.', 1899, 'USD', '9780765350381', 'https://placehold.co/400x600?text=Mistborn', 90, 'c0000000-0000-0000-0000-000000000002'),
  ('b0000000-0000-0000-0000-000000000009', 'The Name of the Wind', 'Patrick Rothfuss', 'The Kingkiller Chronicle, Day 1.', 1999, 'USD', '9780756404741', 'https://placehold.co/400x600?text=Name+of+the+Wind', 60, 'c0000000-0000-0000-0000-000000000002'),
  ('b0000000-0000-0000-0000-000000000010', 'A Game of Thrones', 'George R.R. Martin', 'Winter is coming.', 1699, 'USD', '9780553593716', 'https://placehold.co/400x600?text=Game+of+Thrones', 200, 'c0000000-0000-0000-0000-000000000002'),

  ('b0000000-0000-0000-0000-000000000011', 'The Pragmatic Programmer', 'Andrew Hunt, David Thomas', 'From journeyman to master.', 4500, 'USD', '9780201616224', 'https://placehold.co/400x600?text=Pragmatic+Programmer', 30, 'c0000000-0000-0000-0000-000000000003'),
  ('b0000000-0000-0000-0000-000000000012', 'Clean Code', 'Robert C. Martin', 'A handbook of agile software craftsmanship.', 4999, 'USD', '9780132350884', 'https://placehold.co/400x600?text=Clean+Code', 45, 'c0000000-0000-0000-0000-000000000003'),
  ('b0000000-0000-0000-0000-000000000013', 'Design Patterns', 'Erich Gamma, Richard Helm, Ralph Johnson, John Vlissides', 'Elements of reusable object-oriented software.', 5500, 'USD', '9780201633610', 'https://placehold.co/400x600?text=Design+Patterns', 25, 'c0000000-0000-0000-0000-000000000003'),
  ('b0000000-0000-0000-0000-000000000014', 'Refactoring', 'Martin Fowler', 'Improving the design of existing code.', 5200, 'USD', '9780134757599', 'https://placehold.co/400x600?text=Refactoring', 35, 'c0000000-0000-0000-0000-000000000003'),
  ('b0000000-0000-0000-0000-000000000015', 'Introduction to Algorithms', 'Thomas H. Cormen', 'A comprehensive study of algorithms.', 8500, 'USD', '9780262033848', 'https://placehold.co/400x600?text=Algorithms', 15, 'c0000000-0000-0000-0000-000000000003'),

  ('b0000000-0000-0000-0000-000000000016', 'Sapiens', 'Yuval Noah Harari', 'A brief history of humankind.', 2200, 'USD', '9780062316097', 'https://placehold.co/400x600?text=Sapiens', 110, 'c0000000-0000-0000-0000-000000000004'),
  ('b0000000-0000-0000-0000-000000000017', 'Guns, Germs, and Steel', 'Jared Diamond', 'The fates of human societies.', 2100, 'USD', '9780393317558', 'https://placehold.co/400x600?text=Guns+Germs+Steel', 75, 'c0000000-0000-0000-0000-000000000004'),
  ('b0000000-0000-0000-0000-000000000018', 'The Wright Brothers', 'David McCullough', 'The story of the aviation pioneers.', 1900, 'USD', '9781476728759', 'https://placehold.co/400x600?text=Wright+Brothers', 65, 'c0000000-0000-0000-0000-000000000004'),
  ('b0000000-0000-0000-0000-000000000019', 'A People''s History of the United States', 'Howard Zinn', 'American history from the bottom up.', 2000, 'USD', '9780060838652', 'https://placehold.co/400x600?text=Peoples+History', 85, 'c0000000-0000-0000-0000-000000000004'),
  ('b0000000-0000-0000-0000-000000000020', 'SPQR', 'Mary Beard', 'A history of ancient Rome.', 2400, 'USD', '9780871404237', 'https://placehold.co/400x600?text=SPQR', 55, 'c0000000-0000-0000-0000-000000000004')
ON CONFLICT (id) DO UPDATE SET
  title = EXCLUDED.title,
  author = EXCLUDED.author,
  description = EXCLUDED.description,
  price_cents = EXCLUDED.price_cents,
  currency = EXCLUDED.currency,
  isbn = EXCLUDED.isbn,
  cover_url = EXCLUDED.cover_url,
  stock = EXCLUDED.stock,
  category_id = EXCLUDED.category_id;
