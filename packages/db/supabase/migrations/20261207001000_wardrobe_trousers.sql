-- Garderob: Mix & Match uchun 4 ta shim, rasmlar /showcase/12..15-*.webp (tag 'wardrobe', vitrinaga kirmaydi)

with p as (insert into products (slug,title,description,category_id,gender,age_group,base_price,currency,status,tags,attributes)
 select 'krem-keng-shim','Krem keng shim','Old burmali, keng balandlikdagi jun shim. Ko''ylak va pidjak bilan ideal.',id,'women','adult',549000,'UZS','active',array['wardrobe','minimal'],'{"kind": "clothing", "slot": "bottom"}'::jsonb from categories where slug='men-pants'
 on conflict (slug) do nothing returning id)
, i as (insert into product_images (product_id,url,alt,sort) select id,'/showcase/12-cream-trouser.webp','Krem keng shim',0 from p)
, v as (insert into product_variants (product_id,sku,size,color,stock) select id, 'KREM-KENG-SHIM'||'-'||s, s, 'Krem', 12 from p, unnest(array['S','M','L']) s)
insert into product_translations (product_id,locale,title,description) select id,l,tt,dd from p, (values ('uz','Krem keng shim','Old burmali, keng balandlikdagi jun shim. Ko''ylak va pidjak bilan ideal.'),('uz-Cyrl','Крем кенг шим','Олд бурмали, кенг баландликдаги жун шим. Кўйлак ва пиджак билан идеал.'),('ru','Кремовые широкие брюки','Широкие шерстяные брюки с защипами и высокой посадкой. Идеальны с рубашкой и пиджаком.'),('en','Cream Wide-Leg Trousers','Pleated high-rise wool trousers. Perfect with a shirt and blazer.')) x(l,tt,dd)
 on conflict (product_id,locale) do update set title=excluded.title, description=excluded.description;

with p as (insert into products (slug,title,description,category_id,gender,age_group,base_price,currency,status,tags,attributes)
 select 'grafit-klassik-shim','Grafit klassik shim','To''g''ri bichimli klassik jun shim. Ofis va kechki tadbirlar uchun.',id,'men','adult',599000,'UZS','active',array['wardrobe','minimal'],'{"kind": "clothing", "slot": "bottom"}'::jsonb from categories where slug='men-pants'
 on conflict (slug) do nothing returning id)
, i as (insert into product_images (product_id,url,alt,sort) select id,'/showcase/13-charcoal-trouser.webp','Grafit klassik shim',0 from p)
, v as (insert into product_variants (product_id,sku,size,color,stock) select id, 'GRAFIT-KLASSIK-SHIM'||'-'||s, s, 'Grafit', 12 from p, unnest(array['M','L','XL']) s)
insert into product_translations (product_id,locale,title,description) select id,l,tt,dd from p, (values ('uz','Grafit klassik shim','To''g''ri bichimli klassik jun shim. Ofis va kechki tadbirlar uchun.'),('uz-Cyrl','Графит классик шим','Тўғри бичимли классик жун шим. Офис ва кечки тадбирлар учун.'),('ru','Классические брюки графит','Классические шерстяные брюки прямого кроя. Для офиса и вечера.'),('en','Charcoal Tailored Trousers','Straight-cut tailored wool trousers. For the office and evenings.')) x(l,tt,dd)
 on conflict (product_id,locale) do update set title=excluded.title, description=excluded.description;

with p as (insert into products (slug,title,description,category_id,gender,age_group,base_price,currency,status,tags,attributes)
 select 'qora-keng-shim','Qora keng shim','Erkin bichimli paxta twill shim. Har qanday ustki kiyim bilan mos.',id,'unisex','adult',489000,'UZS','active',array['wardrobe','minimal'],'{"kind": "clothing", "slot": "bottom"}'::jsonb from categories where slug='men-pants'
 on conflict (slug) do nothing returning id)
, i as (insert into product_images (product_id,url,alt,sort) select id,'/showcase/14-black-trouser.webp','Qora keng shim',0 from p)
, v as (insert into product_variants (product_id,sku,size,color,stock) select id, 'QORA-KENG-SHIM'||'-'||s, s, 'Qora', 12 from p, unnest(array['S','M','L']) s)
insert into product_translations (product_id,locale,title,description) select id,l,tt,dd from p, (values ('uz','Qora keng shim','Erkin bichimli paxta twill shim. Har qanday ustki kiyim bilan mos.'),('uz-Cyrl','Қора кенг шим','Эркин бичимли пахта твил шим. Ҳар қандай устки кийим билан мос.'),('ru','Чёрные широкие брюки','Свободные брюки из хлопкового твила. Сочетаются с любой верхней одеждой.'),('en','Black Relaxed Trousers','Relaxed cotton-twill trousers. Work with any outer layer.')) x(l,tt,dd)
 on conflict (product_id,locale) do update set title=excluded.title, description=excluded.description;

with p as (insert into products (slug,title,description,category_id,gender,age_group,base_price,currency,status,tags,attributes)
 select 'och-jinsi','Och rang jinsi','To''g''ri bichimli, och yuvilgan klassik jinsi.',id,'unisex','adult',529000,'UZS','active',array['wardrobe','minimal'],'{"kind": "clothing", "slot": "bottom"}'::jsonb from categories where slug='men-pants'
 on conflict (slug) do nothing returning id)
, i as (insert into product_images (product_id,url,alt,sort) select id,'/showcase/15-light-jeans.webp','Och rang jinsi',0 from p)
, v as (insert into product_variants (product_id,sku,size,color,stock) select id, 'OCH-JINSI'||'-'||s, s, 'Och ko''k', 12 from p, unnest(array['S','M','L']) s)
insert into product_translations (product_id,locale,title,description) select id,l,tt,dd from p, (values ('uz','Och rang jinsi','To''g''ri bichimli, och yuvilgan klassik jinsi.'),('uz-Cyrl','Оч ранг жинси','Тўғри бичимли, оч ювилган классик жинси.'),('ru','Светлые джинсы','Классические прямые джинсы светлой стирки.'),('en','Light Wash Jeans','Classic straight-leg jeans in a light wash.')) x(l,tt,dd)
 on conflict (product_id,locale) do update set title=excluded.title, description=excluded.description;


-- Latest bo'limi o'zgarmasin: shimlar eng yangi mahsulotlar qatoriga chiqmaydi
update products set created_at = '2026-12-01 00:00:00+00' where 'wardrobe' = any(tags);
