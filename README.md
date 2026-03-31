# Toko Elektronik API

Project ini adalah backend sederhana untuk mengelola data toko elektronik. Di dalamnya sudah ada fitur autentikasi, manajemen produk, kategori, user, transaksi, dan refresh token. Semua dibuat dengan gaya santai dan mudah dipahami.

---

## Fitur Utama

* Login & Register (JWT Access Token + Refresh Token)
* Manajemen User (CRUD + Deactivate + Cek Duplikasi Email/Username)
* CRUD Produk
* CRUD Kategori
* CRUD Transaksi & Detail Transaksi
* Middleware Proteksi API (JWT)
* Validasi Update User & Email Unique
* Terhubung ke PostgreSQL

---

## Tech Stack

* **Node.js + Express** → Backend utama
* **PostgreSQL** → Database
* **pg** → Driver PostgreSQL
* **bcryptjs** → Hash password
* **jsonwebtoken** → Token login & refresh token
* **dotenv** → Load `.env`

---

## Struktur Folder

```
/toko-elektronik
├── config
│   └── db.js
├── controllers
│   ├── authController.js
│   ├── userController.js
│   ├── productController.js
│   ├── categoryController.js
│   └── transactionController.js
├── routes
│   ├── authRoutes.js
│   ├── userRoutes.js
│   ├── productRoutes.js
│   ├── categoryRoutes.js
│   └── transactionRoutes.js
├── server.js
├── package.json
└── .env
```

---

## Cara Install & Menjalankan

1. Clone atau download project-nya
2. Install dependencies

```
npm install
```

3. Buat file `.env`

```
PORT=3000
DB_HOST=localhost
DB_USER=postgres
DB_PASS=yourpassword
DB_NAME=toko_elektronik
DB_PORT=5432
JWT_SECRET=youraccesstokensecret
REFRESH_SECRET=yourrefreshtokensecret
```

4. Jalankan server

```
npm start
```

Server akan jalan di: `http://localhost:3000`

---

## Endpoint Penting

### **1. Login**

POST `/auth/login`

```
{
  "username": "yourUsername",
  "password": "yourPassword"
}
```

Respon:

```
{
  "accessToken": "...",
  "refreshToken": "..."
}
```

### **2. Refresh Token**

POST `/auth/refresh-token`

```
{
  "token": "refresh-token-mu"
}
```

### **3. CRUD Produk**

* GET `/products`
* POST `/products`
* PUT `/products/:id`
* DELETE `/products/:id`

### **4. CRUD Kategori**

* GET `/categories`
* POST `/categories`
  ︎* PUT `/categories/:id`
* DELETE `/categories/:id`

### **5. User**

* GET `/users`
* GET `/users/:id`
* PUT `/users/:id`
* DELETE `/users/:id`
* PATCH `/users/deactivate`

### **6. Transaksi**

* GET `/transactions`
* POST `/transactions`

---

## Perubahan Baru (Tambahan README)

### ✔ **Update UserController (FINAL)**

Documentasi tambahan untuk fitur terbaru:

#### **Update User (`PUT /users/:id`)**

Mendukung:

* Update username, name, role, password, email
* Cek duplikasi email (fix error unreported)
* Cek duplikasi username
* Hash password otomatis bila dikirim

Contoh request:

```
PUT /users/5
{
  "username": "andi_new",
  "email": "andi@example.com",
  "name": "Andi Updated"
}
```

Respon:

```
{
  "message": "User updated",
  "user": {
    "id": 5,
    "username": "andi_new",
    "email": "andi@example.com",
    "name": "Andi Updated"
  }
}
```

---

## Testing API

Project ini sudah diuji menggunakan Thunder Client / Postman:

* Login ✔️
* Refresh Token ✔️
* CRUD Produk ✔️
* CRUD Kategori ✔️
* CRUD User ✔️
* CRUD Transaksi ✔️
* Validasi email unique ✔️
* Update user lengkap ✔️

---

## Contoh Payload Lengkap

### 1. **Register User**

```
POST /auth/register
{
  "username": "andi",
  "password": "123456",
  "role": "admin"
}
```

### 2. **Login**

```
POST /auth/login
{
  "username": "andi",
  "password": "123456"
}
```

### 3. **Tambah Produk**

```
POST /products
{
  "name": "Kulkas LG",
  "price": 3500000,
  "category_id": 1
}
```

### 4. **Tambah Kategori**

```
POST /categories
{
  "name": "Elektronik Rumah"
}
```

### 5. **Buat Transaksi**

```
POST /transactions
{
  "user_id": 1,
  "items": [
    { "product_id": 2, "quantity": 1 },
    { "product_id": 3, "quantity": 2 }
  ]
}
```

---

## ERD (Deskripsi Teks)

### **Tabel users**

* id (PK)
* username
* password
* role
* email
* is_active

### **Tabel categories**

* id (PK)
* name

### **Tabel products**

* id (PK)
* name
* price
* category_id (FK → categories.id)

### **Tabel transactions**

* id (PK)
* user_id (FK → users.id)
* total_price
* created_at

### **Tabel transaction_items**

* id (PK)
* transaction_id (FK → transactions.id)
* product_id (FK → products.id)
* quantity
* subtotal

---

## Penjelasan Update UserController

Update user yang baru sekarang sudah memiliki:

### ✔ Cek email duplikat (`email already used`)

### ✔ Cek username duplikat

### ✔ Hash password baru otomatis

### ✔ Mendukung update sebagian (COALESCE)

### ✔ Error handling lebih rapi

Hal ini mencegah error ketika update user dengan email lama milik user lain.

---

## Selesai

Backend ini sudah sangat lengkap dan siap dipakai. Kamu bisa kembangkan lagi seperti fitur:

* Reset password
* Upload gambar produk
* Pagination list produk
* Soft delete user

Kalau mau dibuatkan tinggal bilang s
