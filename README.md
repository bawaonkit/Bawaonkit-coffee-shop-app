# Poom Café — ระบบสั่งเครื่องดื่มร้านกาแฟ

เว็บแอปพลิเคชันแบบ Fullstack สำหรับร้านกาแฟ ลูกค้าดูเมนู สั่งเครื่องดื่ม และติดตามสถานะออร์เดอร์ได้เอง ส่วนพนักงานเข้าสู่โหมดพนักงานด้วย PIN เพื่อจัดการออร์เดอร์และเมนู ข้อมูลทั้งหมดเก็บใน MongoDB Atlas

## ฟีเจอร์

**ลูกค้า**
- ดูเมนูเครื่องดื่ม ค้นหาจากชื่อหรือหมวดหมู่
- สั่งเครื่องดื่ม เลือกจำนวนแก้ว แบบร้อน / เย็น / ปั่น และใส่หมายเหตุ
- ติดตามสถานะออร์เดอร์ (รอทำ → กำลังทำ → เสร็จแล้ว → รับแล้ว) หน้าจอรีเฟรชเองทุก 15 วินาที
- กรองรายการออร์เดอร์ตามแบบเครื่องดื่ม

**พนักงาน** (กด "🔒 พนักงาน" มุมขวาบน แล้วใส่ PIN)
- เลื่อนสถานะออร์เดอร์ไปขั้นถัดไป
- แก้จำนวนแก้วหรือลบออร์เดอร์ ขณะที่ยังเป็น "รอทำ"
- เพิ่มเมนูใหม่และแก้ราคาเมนู ออร์เดอร์ที่สั่งไปแล้วยังคิดราคาเดิม

กฎของร้านตรวจที่ฝั่ง API ทั้งหมด เช่น ไม่มี PIN จะได้ `401` และสถานะถอยหลังหรือแก้ออร์เดอร์หลังเริ่มทำจะได้ `409` แม้จะเรียก API โดยตรงก็ข้ามกฎไม่ได้

## เทคโนโลยีที่ใช้

| ส่วน | เทคโนโลยี |
|---|---|
| Frontend | React 19, TypeScript, Vite |
| Backend | Node.js, Express 5 |
| Database | MongoDB Atlas, Mongoose |
| Testing | Node.js test runner |

## วิธีรันระบบ

### สิ่งที่ต้องมี

- Node.js 20.6 ขึ้นไป
- บัญชี MongoDB Atlas และ connection string ของ cluster

### 1. ดาวน์โหลดโปรเจกต์

```bash
git clone https://github.com/bawaonkit/Bawaonkit-coffee-shop-app.git
cd Bawaonkit-coffee-shop-app
```

### 2. ตั้งค่าและเปิด Backend (terminal ที่ 1)

```bash
cd backend
npm ci
cp .env.example .env
```

เปิดไฟล์ `backend/.env` แล้วแก้สองค่า

```env
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster-host>/poom_cafe?retryWrites=true&w=majority
STAFF_PIN=<PIN ที่ต้องการ>
```

> ถ้ารหัสผ่านของฐานข้อมูลมีอักขระพิเศษ เช่น `@` `#` `/` ต้องเข้ารหัสแบบ URL ก่อน
> และต้องเพิ่ม IP ของเครื่องใน Network Access ของ Atlas

จากนั้นรัน

```bash
npm run db:check    # ตรวจการเชื่อมต่อ ต้องขึ้น "Database ping: OK"
npm run seed        # ใส่เมนูเริ่มต้น 5 รายการ
npm run dev         # API ทำงานที่ http://127.0.0.1:3001
```

### 3. เปิด Frontend (terminal ที่ 2)

```bash
cd frontend
npm ci
npm run dev         # เปิดเว็บที่ http://localhost:5173
```

Frontend ส่งคำขอ `/api` ไปที่ backend port 3001 ผ่าน proxy ของ Vite จึงต้องเปิด backend ไว้ก่อน

### การทดสอบ

```bash
cd backend && npm test        # unit test ของ API (ไม่ต้องต่อฐานข้อมูล)
cd frontend && npm run build  # ตรวจ TypeScript และ build
```

## API

| Method | Path | คำอธิบาย |
|---|---|---|
| `GET` | `/api/menu` | รายการเมนู (รองรับ `limit`, `offset`) |
| `GET` | `/api/menu/:id` | เมนูรายการเดียว |
| `POST` | `/api/menu` 🔒 | เพิ่มเมนู |
| `PATCH` | `/api/menu/:id` 🔒 | แก้ราคาเมนู (จำนวนเต็ม 1–500) |
| `GET` | `/api/orders` | รายการออร์เดอร์ล่าสุด 50 รายการ |
| `POST` | `/api/orders` | สั่งเครื่องดื่ม |
| `PATCH` | `/api/orders/:id` 🔒 | เปลี่ยนสถานะ หรือแก้จำนวน / แบบ / หมายเหตุ |
| `DELETE` | `/api/orders/:id` 🔒 | ลบออร์เดอร์ |
| `GET` | `/api/staff/check` 🔒 | ตรวจ PIN พนักงาน |

🔒 ต้องส่ง header `X-Staff-Pin` ให้ตรงกับ `STAFF_PIN` ใน `.env`

## โครงสร้างโปรเจกต์

```text
backend/
  src/
    app.js          route และการตรวจข้อมูลของ API
    store.js        การอ่าน/เขียนข้อมูลใน MongoDB
    models/         Mongoose schema ของเมนูและออร์เดอร์
    server.js       จุดเริ่มต้นของ server
  scripts/          ตรวจการเชื่อมต่อฐานข้อมูล และใส่เมนูเริ่มต้น
  test/             unit test และ integration test
frontend/
  src/
    components/     หน้าเมนู หน้าออร์เดอร์ ฟอร์ม และโหมดพนักงาน
    services/       ฟังก์ชันเรียก API
    types.ts        type ของเมนูและออร์เดอร์
```

## ผู้จัดทำและความรับผิดชอบ

**bawaonkit**: ทำโครงงานนี้คนเดียว รับผิดชอบทุกส่วนของระบบ

- **ออกแบบระบบ**: กำหนดฟีเจอร์ของลูกค้าและพนักงาน ขั้นตอนสถานะออร์เดอร์ และรูปแบบข้อมูลของเมนูกับออร์เดอร์
- **Backend**: สร้าง REST API ด้วย Express ตรวจข้อมูลที่รับเข้า จัดการ error ระบบ PIN พนักงาน และกฎการเปลี่ยนสถานะออร์เดอร์
- **Database**: ออกแบบ schema ด้วย Mongoose เชื่อมต่อ MongoDB Atlas และเขียนสคริปต์ใส่เมนูเริ่มต้น
- **Frontend**: สร้างหน้าเว็บด้วย React และ TypeScript ได้แก่ หน้าเมนูพร้อมช่องค้นหา ฟอร์มสั่งเครื่องดื่ม หน้าติดตามออร์เดอร์ และโหมดพนักงาน
- **การทดสอบ**: เขียน unit test ของ API และ integration test กับฐานข้อมูลจริง
- **เอกสาร**: เขียนคู่มือการติดตั้งและการใช้งานใน README
