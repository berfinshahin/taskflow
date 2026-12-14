# TaskFlow

Görev ve Proje Yönetim Sistemi API'si. Node.js ve Express.js ile geliştirilmiş basit bir REST API'dir. Görevler `src/data/tasks.json` dosyasında saklanır.

## Gereksinimler

- Node.js (v22 ile geliştirilmiştir)
- npm (Node.js ile birlikte gelir)
- Git

## Kurulum

1. Projeyi indirin:

```
git clone https://github.com/berfinshahin/taskflow.git
```

2. Proje klasörüne girin:

```
cd taskflow
```

3. Bağımlılıkları kurun:

```
npm install
```

## Çalıştırma

```
node app.js
```

Terminalde şu mesajı görmelisiniz:

```
Sunucu http://localhost:3000 adresinde çalışıyor
```

Sunucuyu durdurmak için terminalde `Ctrl + C` tuşlarına basın.

## Endpoint'ler

| İşlem            | Method | Yol          |
| ---------------- | ------ | ------------ |
| Görev ekleme     | POST   | `/tasks`     |
| Görev listeleme  | GET    | `/tasks`     |
| Görev detayı     | GET    | `/tasks/:id` |
| Görev güncelleme | PATCH  | `/tasks/:id` |
| Görev silme      | DELETE | `/tasks/:id` |

## Örnek Görev

```json
{
  "id": 1,
  "title": "Login sayfasını yaz",
  "description": "Kullanıcı girişi için backend endpoint'i hazırla",
  "status": "pending",
  "priority": "high",
  "assignee": "musa",
  "createdAt": "2026-12-13T20:02:13.546Z"
}
```

`status` belirtilmezse `pending`, `priority` belirtilmezse `medium` olur.

## Logger

Gelen her isteğin method'u, adresi ve zamanı terminale yazılır.

## Test

Postman ekran görüntüleri `docs` klasöründedir.
