# TaskFlow: Proje Tanıtım Dokümanı

## 1. Projenin Amacı

TaskFlow, bir yazılım şirketinin ekip içindeki görevleri ve çalışanların sorumluluklarını takip edebilmesi için geliştirilmiş bir Görev Yönetim Sistemi API'sidir. Proje, Node.js ve Express.js ile REST API mantığında geliştirilmiştir ve eğitimde edinilen bilgilerin uygulamalı olarak gösterilmesini amaçlar.

## 2. Senaryo

Bir yazılım şirketi, ekibindeki görevleri tek bir yerden yönetmek istemektedir. Sistem şunları yapabilir:

- Yeni görev oluşturma
- Görevleri çalışanlara atama
- Görev durumunu takip etme
- Görevlere öncelik verme

## 3. Kullanılan Teknolojiler

- Node.js
- Express.js
- JSON dosyası ile veri saklama (`src/data/tasks.json`)
- Postman (test)

## 4. Veri Modeli

| Alan        | Tür   | Açıklama                                           |
| ----------- | ----- | -------------------------------------------------- |
| id          | sayı  | Sistem tarafından verilir                          |
| title       | yazı  | Görev başlığı                                      |
| description | yazı  | Görev açıklaması                                   |
| status      | yazı  | `pending` veya `completed` (varsayılan: `pending`) |
| priority    | yazı  | `low`, `medium` veya `high` (varsayılan: `medium`) |
| assignee    | yazı  | Görevin atandığı kişi                              |
| createdAt   | tarih | Sistem otomatik ekler                              |

## 5. API Endpoint'leri

| İşlem            | Method | Yol          | Başarı Kodu |
| ---------------- | ------ | ------------ | ----------- |
| Görev ekleme     | POST   | `/tasks`     | 201         |
| Görev listeleme  | GET    | `/tasks`     | 200         |
| Görev detayı     | GET    | `/tasks/:id` | 200         |
| Görev güncelleme | PATCH  | `/tasks/:id` | 200         |
| Görev silme      | DELETE | `/tasks/:id` | 200         |

Olmayan bir görev istendiğinde API `404` ve `{ "message": "Görev bulunamadı" }` döner.

## 6. Proje Yapısı

```
taskflow/
├── docs/            (doküman ve Postman ekran görüntüleri)
├── src/
│   ├── routes/      (adres eşleşmeleri)
│   ├── controllers/ (görev işlemleri)
│   ├── middleware/  (logger)
│   └── data/        (tasks.json)
├── app.js           (sunucu giriş dosyası)
├── package.json
└── README.md
```

## 7. Logger Middleware

Gelen her isteğin method'u, adresi ve zaman damgası terminale yazılır. Örnek:

```
[2026-12-13T19:30:00.000Z] GET /tasks
```

## 8. Test

Beş CRUD işleminin tamamı Postman ile test edilmiştir. Ekran görüntüleri `docs` klasöründedir.
