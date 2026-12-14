-- Six services replace four (2026-12-15). Run once in the Supabase SQL editor on the existing leads table.
-- `web-mobile` was split into `website` and `mobile-app`; old leads move to `website` (read the message for apps).
begin;

alter table leads drop constraint if exists leads_service_check;

update leads set service = 'website' where service = 'web-mobile';

alter table leads add constraint leads_service_check
  check (service in ('website','mobile-apps','custom-software','marketing-seo','automation','customer-experience','not-sure'));

commit;
