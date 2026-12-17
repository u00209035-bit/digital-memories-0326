-- EMAILNI o'zingiznikiga almashtiring, keyin saytda qayta kiring
update auth.users set raw_app_meta_data = coalesce(raw_app_meta_data,'{}'::jsonb) || '{"role":"admin"}'
where email = 'EMAIL@example.com' returning email, raw_app_meta_data;
