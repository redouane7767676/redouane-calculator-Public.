كونست.. كاتشي_اسم.. = "الدوان-الحاسبة-v1";

الذات...إضافة EventListener EventListener("تثبيت", الحدث.. => {
  الحدث...waitUntil(
    caches.مفتوحة..(كاتشي_اسم..).ثم......(ذاكرة التخزين المؤقت.التخزين المؤقت. =>
      ذاكرة التخزين المؤقت.التخزين المؤقت..إضافة الكل الكل([
        .."/",
        .."/index.html",
        '/manifest.json'
      ])
    )
  );
});

الذات...إضافة EventListener EventListener("جلب", event => {
  event.respondWith(
    caches.match(event.request).then(response =>
      response || fetch(event.request)
    )
  );
});
