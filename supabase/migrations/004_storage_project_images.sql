-- Bucket for project cover images (public read)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'project-images',
  'project-images',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif']
)
on conflict (id) do update set
  public = true,
  file_size_limit = 5242880,
  allowed_mime_types = array['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

-- Only admin can upload to project-images
create policy "Only admin can upload project images"
on storage.objects for insert
to authenticated
with check (
  bucket_id = 'project-images'
  and exists (
    select 1 from public.profiles p
    where p.id = auth.uid() and p.role = 'admin'
  )
);

-- Allow admin to update/delete their uploads (for re-upload / replace)
create policy "Only admin can update project images"
on storage.objects for update
to authenticated
using (
  bucket_id = 'project-images'
  and exists (
    select 1 from public.profiles p
    where p.id = auth.uid() and p.role = 'admin'
  )
);

create policy "Only admin can delete project images"
on storage.objects for delete
to authenticated
using (
  bucket_id = 'project-images'
  and exists (
    select 1 from public.profiles p
    where p.id = auth.uid() and p.role = 'admin'
  )
);
