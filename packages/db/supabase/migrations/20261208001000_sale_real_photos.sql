-- Chegirma bo'limi: chegirma haqiqiy suratli kiyimlarga ko'chiriladi (placeholder suratlilardan olib tashlanadi)
update products set compare_at_price = null
 where slug in ('jun-palto','denim-kurtka','oq-krossovka','ipak-yozgi-koylak');

update products p set compare_at_price = v.cmp
  from (values ('uzun-jun-palto',2490000),('klassik-trench',1990000),('hajmli-bluzon',1690000),
               ('erkin-jun-pidjak',1290000),('denim-trucker-kurtka',899000),('zaytun-ustki-koylak',829000),
               ('ogir-paxta-xudi',599000)) v(slug,cmp)
 where p.slug = v.slug;
