insert into storage.buckets (id, name, public)
values
  ('videos', 'videos', false),
  ('thumbnails', 'thumbnails', true),
  ('creator-documents', 'creator-documents', false)
on conflict (id) do nothing;
