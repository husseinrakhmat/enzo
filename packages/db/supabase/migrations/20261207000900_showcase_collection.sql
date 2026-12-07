-- Vitrina (ilgich) kolleksiyasi: 11 kiyim + 5 aksessuar, 4 tilda, rasmlar /showcase/*.webp

insert into categories (name, slug, parent_id, sort) select 'Taqinchoqlar','jewelry',id,10 from categories where slug='accessories' on conflict (slug) do nothing;

with p as (insert into products (slug,title,description,category_id,gender,age_group,base_price,currency,status,tags,attributes)
 select 'qora-oversize-koylak','Qora oversize ko''ylak','Keng bichimli, yelkasi tushgan paxta ko''ylak — har kuni va kechki kiyimga.',id,'unisex','adult',389000,'UZS','active',array['showcase','minimal'],'{"showcase": 1, "kind": "clothing", "material": {"uz": "100% paxta", "uz-Cyrl": "100% пахта", "ru": "100% хлопок", "en": "100% cotton"}, "color": {"uz": "Qora", "uz-Cyrl": "Қора", "ru": "Чёрный", "en": "Black"}}'::jsonb from categories where slug='men-shirts'
 on conflict (slug) do nothing returning id)
, i as (insert into product_images (product_id,url,alt,sort) select id,'/showcase/01-black-shirt.webp','Qora oversize ko''ylak',0 from p union all select id,'/showcase/body-01.webp','Qora oversize ko''ylak',1 from p)
, v as (insert into product_variants (product_id,sku,size,color,stock) select id, 'QORA-OVERSIZE-KOYLAK'||'-'||s, nullif(s,'ONE'), 'Qora', 12 from p, unnest(array['S','M','L']) s)
insert into product_translations (product_id,locale,title,description) select id,l,tt,dd from p, (values ('uz','Qora oversize ko''ylak','Keng bichimli, yelkasi tushgan paxta ko''ylak — har kuni va kechki kiyimga.'),('uz-Cyrl','Қора оверсайз кўйлак','Кенг бичимли, елкаси тушган пахта кўйлак — ҳар куни ва кечки кийимга.'),('ru','Чёрная рубашка оверсайз','Хлопковая рубашка свободного кроя со спущенным плечом — на каждый день и вечер.'),('en','Black Oversized Shirt','A relaxed cotton shirt with dropped shoulders — for every day and evening.')) x(l,tt,dd)
 on conflict (product_id,locale) do update set title=excluded.title, description=excluded.description;

with p as (insert into products (slug,title,description,category_id,gender,age_group,base_price,currency,status,tags,attributes)
 select 'uzun-jun-palto','Uzun jun palto','Toza chiziqli, tizzadan pastgacha tushadigan jun palto. Qishning asosiy kiyimi.',id,'men','adult',1890000,'UZS','active',array['showcase','minimal'],'{"showcase": 2, "kind": "clothing", "material": {"uz": "80% jun, 20% poliamid", "uz-Cyrl": "80% жун, 20% полиамид", "ru": "80% шерсть, 20% полиамид", "en": "80% wool, 20% polyamide"}, "color": {"uz": "Qora", "uz-Cyrl": "Қора", "ru": "Чёрный", "en": "Black"}}'::jsonb from categories where slug='men-outerwear'
 on conflict (slug) do nothing returning id)
, i as (insert into product_images (product_id,url,alt,sort) select id,'/showcase/02-black-coat.webp','Uzun jun palto',0 from p union all select id,'/showcase/body-02.webp','Uzun jun palto',1 from p)
, v as (insert into product_variants (product_id,sku,size,color,stock) select id, 'UZUN-JUN-PALTO'||'-'||s, nullif(s,'ONE'), 'Qora', 12 from p, unnest(array['M','L','XL']) s)
insert into product_translations (product_id,locale,title,description) select id,l,tt,dd from p, (values ('uz','Uzun jun palto','Toza chiziqli, tizzadan pastgacha tushadigan jun palto. Qishning asosiy kiyimi.'),('uz-Cyrl','Узун жун пальто','Тоза чизиқли, тиззадан пастгача тушадиган жун пальто. Қишнинг асосий кийими.'),('ru','Длинное шерстяное пальто','Шерстяное пальто ниже колена с чистым силуэтом. Главная вещь зимы.'),('en','Long Wool Coat','A below-the-knee wool coat with a clean line. The essential winter piece.')) x(l,tt,dd)
 on conflict (product_id,locale) do update set title=excluded.title, description=excluded.description;

with p as (insert into products (slug,title,description,category_id,gender,age_group,base_price,currency,status,tags,attributes)
 select 'hajmli-bluzon','Hajmli bluzon','Yengil to''ldirilgan, tik yoqali bluzon. Kuz va bahor uchun.',id,'women','adult',1290000,'UZS','active',array['showcase','minimal'],'{"showcase": 3, "kind": "clothing", "material": {"uz": "100% neylon, to''ldiruvchi poliester", "uz-Cyrl": "100% нейлон, тўлдирувчи полиэстер", "ru": "100% нейлон, наполнитель полиэстер", "en": "100% nylon, polyester fill"}, "color": {"uz": "Tosh bej", "uz-Cyrl": "Тош беж", "ru": "Каменный беж", "en": "Stone"}}'::jsonb from categories where slug='women-outerwear'
 on conflict (slug) do nothing returning id)
, i as (insert into product_images (product_id,url,alt,sort) select id,'/showcase/03-stone-blouson.webp','Hajmli bluzon',0 from p union all select id,'/showcase/body-03.webp','Hajmli bluzon',1 from p)
, v as (insert into product_variants (product_id,sku,size,color,stock) select id, 'HAJMLI-BLUZON'||'-'||s, nullif(s,'ONE'), 'Tosh bej', 12 from p, unnest(array['S','M','L']) s)
insert into product_translations (product_id,locale,title,description) select id,l,tt,dd from p, (values ('uz','Hajmli bluzon','Yengil to''ldirilgan, tik yoqali bluzon. Kuz va bahor uchun.'),('uz-Cyrl','Ҳажмли блузон','Енгил тўлдирилган, тик ёқали блузон. Куз ва баҳор учун.'),('ru','Объёмный блузон','Лёгкий утеплённый блузон со стойкой. Для осени и весны.'),('en','Volume Blouson','A lightly padded blouson with a stand collar. For autumn and spring.')) x(l,tt,dd)
 on conflict (product_id,locale) do update set title=excluded.title, description=excluded.description;

with p as (insert into products (slug,title,description,category_id,gender,age_group,base_price,currency,status,tags,attributes)
 select 'oq-oversize-koylak','Oq oversize ko''ylak','Tiniq poplin matodan keng ko''ylak. Shim bilan ham, yubka bilan ham.',id,'women','adult',359000,'UZS','active',array['showcase','minimal'],'{"showcase": 4, "kind": "clothing", "material": {"uz": "100% paxta poplin", "uz-Cyrl": "100% пахта поплин", "ru": "100% хлопковый поплин", "en": "100% cotton poplin"}, "color": {"uz": "Oq", "uz-Cyrl": "Оқ", "ru": "Белый", "en": "White"}}'::jsonb from categories where slug='women-blouses'
 on conflict (slug) do nothing returning id)
, i as (insert into product_images (product_id,url,alt,sort) select id,'/showcase/04-white-shirt.webp','Oq oversize ko''ylak',0 from p union all select id,'/showcase/body-04.webp','Oq oversize ko''ylak',1 from p)
, v as (insert into product_variants (product_id,sku,size,color,stock) select id, 'OQ-OVERSIZE-KOYLAK'||'-'||s, nullif(s,'ONE'), 'Oq', 12 from p, unnest(array['S','M','L']) s)
insert into product_translations (product_id,locale,title,description) select id,l,tt,dd from p, (values ('uz','Oq oversize ko''ylak','Tiniq poplin matodan keng ko''ylak. Shim bilan ham, yubka bilan ham.'),('uz-Cyrl','Оқ оверсайз кўйлак','Тиниқ поплин матодан кенг кўйлак. Шим билан ҳам, юбка билан ҳам.'),('ru','Белая рубашка оверсайз','Свободная рубашка из плотного поплина. С брюками и с юбкой.'),('en','White Oversized Shirt','A roomy shirt in crisp poplin. With trousers or a skirt.')) x(l,tt,dd)
 on conflict (product_id,locale) do update set title=excluded.title, description=excluded.description;

with p as (insert into products (slug,title,description,category_id,gender,age_group,base_price,currency,status,tags,attributes)
 select 'jun-trikotaj-sviter','Jun trikotaj sviter','Yo''g''on to''qilgan, issiq va yumshoq jun sviter.',id,'men','adult',549000,'UZS','active',array['showcase','minimal'],'{"showcase": 5, "kind": "clothing", "material": {"uz": "70% jun, 30% kashemir", "uz-Cyrl": "70% жун, 30% кашемир", "ru": "70% шерсть, 30% кашемир", "en": "70% wool, 30% cashmere"}, "color": {"uz": "Kulrang", "uz-Cyrl": "Кулранг", "ru": "Серый меланж", "en": "Heather grey"}}'::jsonb from categories where slug='men'
 on conflict (slug) do nothing returning id)
, i as (insert into product_images (product_id,url,alt,sort) select id,'/showcase/05-grey-knit.webp','Jun trikotaj sviter',0 from p union all select id,'/showcase/body-05.webp','Jun trikotaj sviter',1 from p)
, v as (insert into product_variants (product_id,sku,size,color,stock) select id, 'JUN-TRIKOTAJ-SVITER'||'-'||s, nullif(s,'ONE'), 'Kulrang', 12 from p, unnest(array['M','L','XL']) s)
insert into product_translations (product_id,locale,title,description) select id,l,tt,dd from p, (values ('uz','Jun trikotaj sviter','Yo''g''on to''qilgan, issiq va yumshoq jun sviter.'),('uz-Cyrl','Жун трикотаж свитер','Йўғон тўқилган, иссиқ ва юмшоқ жун свитер.'),('ru','Шерстяной свитер','Тёплый и мягкий свитер крупной вязки.'),('en','Wool Knit Sweater','A warm, soft chunky-knit wool sweater.')) x(l,tt,dd)
 on conflict (product_id,locale) do update set title=excluded.title, description=excluded.description;

with p as (insert into products (slug,title,description,category_id,gender,age_group,base_price,currency,status,tags,attributes)
 select 'erkin-jun-pidjak','Erkin jun pidjak','Bitta tugmali, erkin bichimli pidjak. Ofis va dam olish kunlari uchun.',id,'women','adult',990000,'UZS','active',array['showcase','minimal'],'{"showcase": 6, "kind": "clothing", "material": {"uz": "60% jun, 40% poliester", "uz-Cyrl": "60% жун, 40% полиэстер", "ru": "60% шерсть, 40% полиэстер", "en": "60% wool, 40% polyester"}, "color": {"uz": "To''q kulrang", "uz-Cyrl": "Тўқ кулранг", "ru": "Графит", "en": "Charcoal"}}'::jsonb from categories where slug='women-outerwear'
 on conflict (slug) do nothing returning id)
, i as (insert into product_images (product_id,url,alt,sort) select id,'/showcase/06-charcoal-blazer.webp','Erkin jun pidjak',0 from p union all select id,'/showcase/body-06.webp','Erkin jun pidjak',1 from p)
, v as (insert into product_variants (product_id,sku,size,color,stock) select id, 'ERKIN-JUN-PIDJAK'||'-'||s, nullif(s,'ONE'), 'To''q kulrang', 12 from p, unnest(array['S','M','L']) s)
insert into product_translations (product_id,locale,title,description) select id,l,tt,dd from p, (values ('uz','Erkin jun pidjak','Bitta tugmali, erkin bichimli pidjak. Ofis va dam olish kunlari uchun.'),('uz-Cyrl','Эркин жун пиджак','Битта тугмали, эркин бичимли пиджак. Офис ва дам олиш кунлари учун.'),('ru','Свободный шерстяной пиджак','Однобортный пиджак свободного кроя. Для офиса и выходных.'),('en','Relaxed Wool Blazer','A single-button relaxed blazer. For the office and weekends.')) x(l,tt,dd)
 on conflict (product_id,locale) do update set title=excluded.title, description=excluded.description;

with p as (insert into products (slug,title,description,category_id,gender,age_group,base_price,currency,status,tags,attributes)
 select 'klassik-trench','Klassik trench','Kamarli, ikki qatorli gabardin trench. Abadiy klassika.',id,'women','adult',1490000,'UZS','active',array['showcase','minimal'],'{"showcase": 7, "kind": "clothing", "material": {"uz": "100% paxta gabardin", "uz-Cyrl": "100% пахта габардин", "ru": "100% хлопковый габардин", "en": "100% cotton gabardine"}, "color": {"uz": "Krem", "uz-Cyrl": "Крем", "ru": "Кремовый", "en": "Cream"}}'::jsonb from categories where slug='women-outerwear'
 on conflict (slug) do nothing returning id)
, i as (insert into product_images (product_id,url,alt,sort) select id,'/showcase/07-cream-trench.webp','Klassik trench',0 from p union all select id,'/showcase/body-07.webp','Klassik trench',1 from p)
, v as (insert into product_variants (product_id,sku,size,color,stock) select id, 'KLASSIK-TRENCH'||'-'||s, nullif(s,'ONE'), 'Krem', 12 from p, unnest(array['S','M','L']) s)
insert into product_translations (product_id,locale,title,description) select id,l,tt,dd from p, (values ('uz','Klassik trench','Kamarli, ikki qatorli gabardin trench. Abadiy klassika.'),('uz-Cyrl','Классик тренч','Камарли, икки қаторли габардин тренч. Абадий классика.'),('ru','Классический тренч','Двубортный тренч из габардина с поясом. Вечная классика.'),('en','Classic Trench Coat','A belted double-breasted gabardine trench. A timeless classic.')) x(l,tt,dd)
 on conflict (product_id,locale) do update set title=excluded.title, description=excluded.description;

with p as (insert into products (slug,title,description,category_id,gender,age_group,base_price,currency,status,tags,attributes)
 select 'zaytun-ustki-koylak','Zaytun rang ustki ko''ylak','Ikki cho''ntakli qalin twill ustki ko''ylak — ko''ylak ham, yengil kurtka ham.',id,'men','adult',629000,'UZS','active',array['showcase','minimal'],'{"showcase": 8, "kind": "clothing", "material": {"uz": "100% paxta twill", "uz-Cyrl": "100% пахта твилл", "ru": "100% хлопковый твил", "en": "100% cotton twill"}, "color": {"uz": "Zaytun", "uz-Cyrl": "Зайтун", "ru": "Оливковый", "en": "Olive"}}'::jsonb from categories where slug='men-outerwear'
 on conflict (slug) do nothing returning id)
, i as (insert into product_images (product_id,url,alt,sort) select id,'/showcase/08-olive-overshirt.webp','Zaytun rang ustki ko''ylak',0 from p union all select id,'/showcase/body-08.webp','Zaytun rang ustki ko''ylak',1 from p)
, v as (insert into product_variants (product_id,sku,size,color,stock) select id, 'ZAYTUN-USTKI-KOYLAK'||'-'||s, nullif(s,'ONE'), 'Zaytun', 12 from p, unnest(array['M','L','XL']) s)
insert into product_translations (product_id,locale,title,description) select id,l,tt,dd from p, (values ('uz','Zaytun rang ustki ko''ylak','Ikki cho''ntakli qalin twill ustki ko''ylak — ko''ylak ham, yengil kurtka ham.'),('uz-Cyrl','Зайтун ранг устки кўйлак','Икки чўнтакли қалин твилл устки кўйлак — кўйлак ҳам, енгил куртка ҳам.'),('ru','Оливковая куртка-рубашка','Плотная твиловая куртка-рубашка с двумя карманами — и рубашка, и лёгкая куртка.'),('en','Olive Overshirt','A heavy twill overshirt with two pockets — a shirt and a light jacket in one.')) x(l,tt,dd)
 on conflict (product_id,locale) do update set title=excluded.title, description=excluded.description;

with p as (insert into products (slug,title,description,category_id,gender,age_group,base_price,currency,status,tags,attributes)
 select 'ogir-paxta-xudi','Og''ir paxta xudi','Qalin, yuvilgan effektli paxta xudi. Kundalik qulaylik.',id,'unisex','adult',459000,'UZS','active',array['showcase','minimal'],'{"showcase": 9, "kind": "clothing", "material": {"uz": "100% paxta, 450 g/m²", "uz-Cyrl": "100% пахта, 450 г/м²", "ru": "100% хлопок, 450 г/м²", "en": "100% cotton, 450 gsm"}, "color": {"uz": "Och kulrang", "uz-Cyrl": "Оч кулранг", "ru": "Светло-серый", "en": "Light grey"}}'::jsonb from categories where slug='men'
 on conflict (slug) do nothing returning id)
, i as (insert into product_images (product_id,url,alt,sort) select id,'/showcase/09-grey-hoodie.webp','Og''ir paxta xudi',0 from p union all select id,'/showcase/body-09.webp','Og''ir paxta xudi',1 from p)
, v as (insert into product_variants (product_id,sku,size,color,stock) select id, 'OGIR-PAXTA-XUDI'||'-'||s, nullif(s,'ONE'), 'Och kulrang', 12 from p, unnest(array['S','M','L']) s)
insert into product_translations (product_id,locale,title,description) select id,l,tt,dd from p, (values ('uz','Og''ir paxta xudi','Qalin, yuvilgan effektli paxta xudi. Kundalik qulaylik.'),('uz-Cyrl','Оғир пахта худи','Қалин, ювилган эффектли пахта худи. Кундалик қулайлик.'),('ru','Худи из плотного хлопка','Плотное худи с эффектом стирки. Комфорт на каждый день.'),('en','Heavyweight Hoodie','A thick washed-effect cotton hoodie. Everyday comfort.')) x(l,tt,dd)
 on conflict (product_id,locale) do update set title=excluded.title, description=excluded.description;

with p as (insert into products (slug,title,description,category_id,gender,age_group,base_price,currency,status,tags,attributes)
 select 'denim-trucker-kurtka','Denim trucker kurtka','Qattiq denimdan klassik trucker kurtka. Yillar o''tib yanada chiroyli bo''ladi.',id,'unisex','adult',699000,'UZS','active',array['showcase','minimal'],'{"showcase": 10, "kind": "clothing", "material": {"uz": "100% paxta denim", "uz-Cyrl": "100% пахта деним", "ru": "100% хлопковый деним", "en": "100% cotton denim"}, "color": {"uz": "Ko''k", "uz-Cyrl": "Кўк", "ru": "Синий", "en": "Mid blue"}}'::jsonb from categories where slug='men-outerwear'
 on conflict (slug) do nothing returning id)
, i as (insert into product_images (product_id,url,alt,sort) select id,'/showcase/10-denim-jacket.webp','Denim trucker kurtka',0 from p union all select id,'/showcase/body-10.webp','Denim trucker kurtka',1 from p)
, v as (insert into product_variants (product_id,sku,size,color,stock) select id, 'DENIM-TRUCKER-KURTKA'||'-'||s, nullif(s,'ONE'), 'Ko''k', 12 from p, unnest(array['M','L','XL']) s)
insert into product_translations (product_id,locale,title,description) select id,l,tt,dd from p, (values ('uz','Denim trucker kurtka','Qattiq denimdan klassik trucker kurtka. Yillar o''tib yanada chiroyli bo''ladi.'),('uz-Cyrl','Деним тракер куртка','Қаттиқ денимдан классик тракер куртка. Йиллар ўтиб янада чиройли бўлади.'),('ru','Джинсовая куртка тракер','Классическая куртка тракер из жёсткого денима. С годами только лучше.'),('en','Denim Trucker Jacket','A classic trucker in rigid denim. Gets better with every year.')) x(l,tt,dd)
 on conflict (product_id,locale) do update set title=excluded.title, description=excluded.description;

with p as (insert into products (slug,title,description,category_id,gender,age_group,base_price,currency,status,tags,attributes)
 select 'orma-kardigan','O''rma kardigan','Kosa naqshli, yog''och tugmali yumshoq kardigan.',id,'women','adult',589000,'UZS','active',array['showcase','minimal'],'{"showcase": 11, "kind": "clothing", "material": {"uz": "80% jun, 20% alpaka", "uz-Cyrl": "80% жун, 20% альпака", "ru": "80% шерсть, 20% альпака", "en": "80% wool, 20% alpaca"}, "color": {"uz": "Ekru", "uz-Cyrl": "Экру", "ru": "Экрю", "en": "Ecru"}}'::jsonb from categories where slug='women'
 on conflict (slug) do nothing returning id)
, i as (insert into product_images (product_id,url,alt,sort) select id,'/showcase/11-ecru-cardigan.webp','O''rma kardigan',0 from p union all select id,'/showcase/body-11.webp','O''rma kardigan',1 from p)
, v as (insert into product_variants (product_id,sku,size,color,stock) select id, 'ORMA-KARDIGAN'||'-'||s, nullif(s,'ONE'), 'Ekru', 12 from p, unnest(array['S','M','L']) s)
insert into product_translations (product_id,locale,title,description) select id,l,tt,dd from p, (values ('uz','O''rma kardigan','Kosa naqshli, yog''och tugmali yumshoq kardigan.'),('uz-Cyrl','Ўрма кардиган','Коса нақшли, ёғоч тугмали юмшоқ кардиган.'),('ru','Кардиган с косами','Мягкий кардиган с косами и деревянными пуговицами.'),('en','Cable-Knit Cardigan','A soft cable-knit cardigan with wooden buttons.')) x(l,tt,dd)
 on conflict (product_id,locale) do update set title=excluded.title, description=excluded.description;

with p as (insert into products (slug,title,description,category_id,gender,age_group,base_price,currency,status,tags,attributes)
 select 'kumush-zanjir-bilaguzuk','Kumush zanjir bilaguzuk','Yo''g''on kumush zanjir bilaguzuk, qo''lda sayqallangan.',id,'unisex','adult',429000,'UZS','active',array['showcase','minimal'],'{"showcase": 12, "kind": "accessory", "material": {"uz": "925 kumush", "uz-Cyrl": "925 кумуш", "ru": "Серебро 925", "en": "Sterling silver 925"}, "color": {"uz": "Kumush", "uz-Cyrl": "Кумуш", "ru": "Серебро", "en": "Silver"}}'::jsonb from categories where slug='jewelry'
 on conflict (slug) do nothing returning id)
, i as (insert into product_images (product_id,url,alt,sort) select id,'/showcase/acc-01-bracelet.webp','Kumush zanjir bilaguzuk',0 from p)
, v as (insert into product_variants (product_id,sku,size,color,stock) select id, 'KUMUSH-ZANJIR-BILAGU'||'-'||s, nullif(s,'ONE'), 'Kumush', 12 from p, unnest(array['ONE']) s)
insert into product_translations (product_id,locale,title,description) select id,l,tt,dd from p, (values ('uz','Kumush zanjir bilaguzuk','Yo''g''on kumush zanjir bilaguzuk, qo''lda sayqallangan.'),('uz-Cyrl','Кумуш занжир билагузук','Йўғон кумуш занжир билагузук, қўлда сайқалланган.'),('ru','Серебряный браслет-цепь','Массивный браслет-цепь из серебра с ручной полировкой.'),('en','Silver Chain Bracelet','A chunky hand-polished silver chain bracelet.')) x(l,tt,dd)
 on conflict (product_id,locale) do update set title=excluded.title, description=excluded.description;

with p as (insert into products (slug,title,description,category_id,gender,age_group,base_price,currency,status,tags,attributes)
 select 'tolqin-uzuk','To''lqin uzuk','Haykaltaroshlik shaklidagi to''lqinsimon kumush uzuk.',id,'unisex','adult',289000,'UZS','active',array['showcase','minimal'],'{"showcase": 13, "kind": "accessory", "material": {"uz": "925 kumush", "uz-Cyrl": "925 кумуш", "ru": "Серебро 925", "en": "Sterling silver 925"}, "color": {"uz": "Kumush", "uz-Cyrl": "Кумуш", "ru": "Серебро", "en": "Silver"}}'::jsonb from categories where slug='jewelry'
 on conflict (slug) do nothing returning id)
, i as (insert into product_images (product_id,url,alt,sort) select id,'/showcase/acc-02-ring.webp','To''lqin uzuk',0 from p)
, v as (insert into product_variants (product_id,sku,size,color,stock) select id, 'TOLQIN-UZUK'||'-'||s, nullif(s,'ONE'), 'Kumush', 12 from p, unnest(array['ONE']) s)
insert into product_translations (product_id,locale,title,description) select id,l,tt,dd from p, (values ('uz','To''lqin uzuk','Haykaltaroshlik shaklidagi to''lqinsimon kumush uzuk.'),('uz-Cyrl','Тўлқин узук','Ҳайкалтарошлик шаклидаги тўлқинсимон кумуш узук.'),('ru','Кольцо «Волна»','Скульптурное серебряное кольцо волнистой формы.'),('en','Wave Ring','A sculptural wavy silver ring.')) x(l,tt,dd)
 on conflict (product_id,locale) do update set title=excluded.title, description=excluded.description;

with p as (insert into products (slug,title,description,category_id,gender,age_group,base_price,currency,status,tags,attributes)
 select 'charm-kamar','Charm kamar','Silliq charm kamar, cho''tkalangan kumush to''qa bilan.',id,'unisex','adult',259000,'UZS','active',array['showcase','minimal'],'{"showcase": 14, "kind": "accessory", "material": {"uz": "Tabiiy charm", "uz-Cyrl": "Табиий чарм", "ru": "Натуральная кожа", "en": "Genuine leather"}, "color": {"uz": "Qora", "uz-Cyrl": "Қора", "ru": "Чёрный", "en": "Black"}}'::jsonb from categories where slug='accessories'
 on conflict (slug) do nothing returning id)
, i as (insert into product_images (product_id,url,alt,sort) select id,'/showcase/acc-03-belt.webp','Charm kamar',0 from p)
, v as (insert into product_variants (product_id,sku,size,color,stock) select id, 'CHARM-KAMAR'||'-'||s, nullif(s,'ONE'), 'Qora', 12 from p, unnest(array['ONE']) s)
insert into product_translations (product_id,locale,title,description) select id,l,tt,dd from p, (values ('uz','Charm kamar','Silliq charm kamar, cho''tkalangan kumush to''qa bilan.'),('uz-Cyrl','Чарм камар','Силлиқ чарм камар, чўткаланган кумуш тўқа билан.'),('ru','Кожаный ремень','Ремень из гладкой кожи с матовой серебряной пряжкой.'),('en','Leather Belt','A smooth leather belt with a brushed silver buckle.')) x(l,tt,dd)
 on conflict (product_id,locale) do update set title=excluded.title, description=excluded.description;

with p as (insert into products (slug,title,description,category_id,gender,age_group,base_price,currency,status,tags,attributes)
 select 'kumush-marjon','Kumush marjon','Nozik kumush zanjir va silliq tomchi kulon.',id,'women','adult',349000,'UZS','active',array['showcase','minimal'],'{"showcase": 15, "kind": "accessory", "material": {"uz": "925 kumush", "uz-Cyrl": "925 кумуш", "ru": "Серебро 925", "en": "Sterling silver 925"}, "color": {"uz": "Kumush", "uz-Cyrl": "Кумуш", "ru": "Серебро", "en": "Silver"}}'::jsonb from categories where slug='jewelry'
 on conflict (slug) do nothing returning id)
, i as (insert into product_images (product_id,url,alt,sort) select id,'/showcase/acc-04-necklace.webp','Kumush marjon',0 from p)
, v as (insert into product_variants (product_id,sku,size,color,stock) select id, 'KUMUSH-MARJON'||'-'||s, nullif(s,'ONE'), 'Kumush', 12 from p, unnest(array['ONE']) s)
insert into product_translations (product_id,locale,title,description) select id,l,tt,dd from p, (values ('uz','Kumush marjon','Nozik kumush zanjir va silliq tomchi kulon.'),('uz-Cyrl','Кумуш маржон','Нозик кумуш занжир ва силлиқ томчи кулон.'),('ru','Серебряное колье','Тонкая серебряная цепочка с гладким кулоном-каплей.'),('en','Silver Necklace','A fine silver chain with a smooth drop pendant.')) x(l,tt,dd)
 on conflict (product_id,locale) do update set title=excluded.title, description=excluded.description;

with p as (insert into products (slug,title,description,category_id,gender,age_group,base_price,currency,status,tags,attributes)
 select 'kashemir-sharf','Kashemir sharf','Juda yumshoq, popukli kashemir sharf.',id,'unisex','adult',499000,'UZS','active',array['showcase','minimal'],'{"showcase": 16, "kind": "accessory", "material": {"uz": "100% kashemir", "uz-Cyrl": "100% кашемир", "ru": "100% кашемир", "en": "100% cashmere"}, "color": {"uz": "To''q kulrang", "uz-Cyrl": "Тўқ кулранг", "ru": "Графит", "en": "Charcoal"}}'::jsonb from categories where slug='scarves-caps'
 on conflict (slug) do nothing returning id)
, i as (insert into product_images (product_id,url,alt,sort) select id,'/showcase/acc-05-scarf.webp','Kashemir sharf',0 from p)
, v as (insert into product_variants (product_id,sku,size,color,stock) select id, 'KASHEMIR-SHARF'||'-'||s, nullif(s,'ONE'), 'To''q kulrang', 12 from p, unnest(array['ONE']) s)
insert into product_translations (product_id,locale,title,description) select id,l,tt,dd from p, (values ('uz','Kashemir sharf','Juda yumshoq, popukli kashemir sharf.'),('uz-Cyrl','Кашемир шарф','Жуда юмшоқ, попукли кашемир шарф.'),('ru','Кашемировый шарф','Очень мягкий кашемировый шарф с бахромой.'),('en','Cashmere Scarf','A very soft cashmere scarf with fringe.')) x(l,tt,dd)
 on conflict (product_id,locale) do update set title=excluded.title, description=excluded.description;
