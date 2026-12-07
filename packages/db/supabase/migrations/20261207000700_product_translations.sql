-- Demo mahsulotlar tarjimalari (asosiy til — uz, products.title) va aksiya uchun eski narxlar
insert into public.product_translations (product_id, locale, title, description)
select p.id, x.locale, x.title, x.descr from (values
  ('ayollar-trench','uz-Cyrl','Беж тренч','Классик тренч пальто.'),('ayollar-trench','ru','Бежевый тренч','Классический тренч.'),('ayollar-trench','en','Beige trench coat','A classic trench coat.'),
  ('bej-chino-shim','uz-Cyrl','Беж чино шим','Смарт-кэжуал услуб.'),('bej-chino-shim','ru','Бежевые чиносы','Стиль смарт-кэжуал.'),('bej-chino-shim','en','Beige chinos','Smart-casual style.'),
  ('denim-kurtka','uz-Cyrl','Деним куртка','Классик деним куртка.'),('denim-kurtka','ru','Джинсовая куртка','Классическая джинсовая куртка.'),('denim-kurtka','en','Denim jacket','A classic denim jacket.'),
  ('ipak-yozgi-koylak','uz-Cyrl','Ипак ёзги кўйлак','Енгил, гулли нақш.'),('ipak-yozgi-koylak','ru','Шёлковое летнее платье','Лёгкое, с цветочным принтом.'),('ipak-yozgi-koylak','en','Silk summer dress','Light, with a floral print.'),
  ('jun-palto','uz-Cyrl','Жун пальто','Классик узун пальто, 70% жун.'),('jun-palto','ru','Шерстяное пальто','Классическое длинное пальто, 70% шерсть.'),('jun-palto','en','Wool coat','A classic long coat, 70% wool.'),
  ('jun-sharf','uz-Cyrl','Жун шарф','Иссиқ, юмшоқ шарф.'),('jun-sharf','ru','Шерстяной шарф','Тёплый, мягкий шарф.'),('jun-sharf','en','Wool scarf','A warm, soft scarf.'),
  ('kepka','uz-Cyrl','Кепка','Пахта кепка.'),('kepka','ru','Кепка','Хлопковая кепка.'),('kepka','en','Cap','A cotton cap.'),
  ('klassik-oq-koylak','uz-Cyrl','Классик оқ кўйлак','Офис учун слим-фит кўйлак.'),('klassik-oq-koylak','ru','Классическая белая рубашка','Рубашка slim-fit для офиса.'),('klassik-oq-koylak','en','Classic white shirt','A slim-fit office shirt.'),
  ('oq-bluzka','uz-Cyrl','Оқ блузка','Офис ва кундалик учун.'),('oq-bluzka','ru','Белая блузка','Для офиса и на каждый день.'),('oq-bluzka','en','White blouse','For the office and every day.'),
  ('oq-krossovka','uz-Cyrl','Оқ кроссовка','Чарм, кундалик кроссовка.'),('oq-krossovka','ru','Белые кроссовки','Кожаные кроссовки на каждый день.'),('oq-krossovka','en','White sneakers','Everyday leather sneakers.'),
  ('oversize-oq-futbolka','uz-Cyrl','Оқ оверсайз футболка','100% пахта, эркин бичим.'),('oversize-oq-futbolka','ru','Белая футболка оверсайз','100% хлопок, свободный крой.'),('oversize-oq-futbolka','en','White oversized T-shirt','100% cotton, relaxed fit.'),
  ('qora-slim-jinsi','uz-Cyrl','Қора слим жинси','Чўзилувчан деним.'),('qora-slim-jinsi','ru','Чёрные джинсы slim','Эластичный деним.'),('qora-slim-jinsi','en','Black slim jeans','Stretch denim.')
) x(slug, locale, title, descr) join public.products p on p.slug = x.slug
on conflict do nothing;

update public.products set compare_at_price = round(base_price * 1.3, -3)
where slug in ('jun-palto', 'denim-kurtka', 'ipak-yozgi-koylak', 'oq-krossovka') and compare_at_price is null;
