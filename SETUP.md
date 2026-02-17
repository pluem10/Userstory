# Setup Guide - Text Editor Grammar Checker

## ขั้นตอนการติดตั้งและตั้งค่าโปรเจกต์

### 1. ติดตั้ง Node.js และ Package Manager

ตรวจสอบว่าคุณมี Node.js เวอร์ชัน 18+ ติดตั้งอยู่:

```bash
node --version
npm --version
```

หากยังไม่มี ให้ดาวน์โหลดและติดตั้งจาก [nodejs.org](https://nodejs.org/)

### 2. ติดตั้ง Dependencies

```bash
npm install
# หรือ
yarn install
# หรือ
pnpm install
```

### 3. ตั้งค่า Environment Variables

1. คัดลอกไฟล์ `.env.example` เป็น `.env`:
```bash
cp .env.example .env
```

2. แก้ไขค่าใน `.env`:

```env
# Database - ตั้งค่า PostgreSQL connection string
DATABASE_URL="postgresql://user:password@localhost:5432/text_editor_db"

# NextAuth.js - สร้าง secret key ด้วยคำสั่ง: openssl rand -base64 32
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-generated-secret-key"

# OAuth Providers (ถ้าต้องการใช้)
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"

# External APIs
OPENAI_API_KEY="your-openai-api-key"
LANGUAGETOOL_API_URL="https://api.languagetool.org/v2"
```

### 4. ตั้งค่าฐานข้อมูล PostgreSQL

#### ติดตั้ง PostgreSQL

**macOS (Homebrew):**
```bash
brew install postgresql@15
brew services start postgresql@15
```

**Ubuntu/Debian:**
```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql
```

**Windows:**
ดาวน์โหลดและติดตั้งจาก [postgresql.org](https://www.postgresql.org/download/windows/)

#### สร้างฐานข้อมูล

```bash
# เข้าสู่ PostgreSQL
psql postgres

# สร้างฐานข้อมูล
CREATE DATABASE text_editor_db;

# สร้าง user (ถ้าต้องการ)
CREATE USER myuser WITH PASSWORD 'mypassword';
GRANT ALL PRIVILEGES ON DATABASE text_editor_db TO myuser;

# ออกจาก psql
\q
```

### 5. รัน Prisma Migrations

```bash
# สร้าง Prisma Client
npx prisma generate

# Push schema ไปยังฐานข้อมูล (สำหรับ development)
npx prisma db push

# หรือสร้าง migration (สำหรับ production)
npx prisma migrate dev --name init
```

### 6. รันโปรเจกต์

```bash
npm run dev
```

เปิดเบราว์เซอร์ที่ [http://localhost:3000](http://localhost:3000)

### 7. ตรวจสอบฐานข้อมูลด้วย Prisma Studio (Optional)

```bash
npx prisma studio
```

เปิดเบราว์เซอร์ที่ [http://localhost:5555](http://localhost:5555)

## การตั้งค่า External APIs

### OpenAI API

1. สมัครบัญชีที่ [platform.openai.com](https://platform.openai.com/)
2. สร้าง API key ที่ [API Keys page](https://platform.openai.com/api-keys)
3. เพิ่ม key ใน `.env`:
```env
OPENAI_API_KEY="sk-..."
```

### LanguageTool API

LanguageTool มี 2 ตัวเลือก:

**1. ใช้ Public API (ฟรี แต่มีข้อจำกัด):**
```env
LANGUAGETOOL_API_URL="https://api.languagetool.org/v2"
```

**2. ติดตั้ง Self-hosted (แนะนำสำหรับ production):**
```bash
# ใช้ Docker
docker run -d -p 8010:8010 erikvl87/languagetool
```

```env
LANGUAGETOOL_API_URL="http://localhost:8010/v2"
```

### Google OAuth (Optional)

1. ไปที่ [Google Cloud Console](https://console.cloud.google.com/)
2. สร้าง Project ใหม่
3. เปิดใช้งาน Google+ API
4. สร้าง OAuth 2.0 credentials
5. เพิ่ม authorized redirect URI: `http://localhost:3000/api/auth/callback/google`
6. คัดลอก Client ID และ Client Secret ใส่ใน `.env`

## คำสั่งที่มีประโยชน์

```bash
# Development
npm run dev              # รัน development server
npm run build            # สร้าง production build
npm run start            # รัน production server

# Code Quality
npm run lint             # ตรวจสอบโค้ดด้วย ESLint
npm run format           # จัดรูปแบบโค้ดด้วย Prettier

# Database
npx prisma studio        # เปิด Prisma Studio
npx prisma generate      # สร้าง Prisma Client
npx prisma db push       # Push schema ไปยังฐานข้อมูล
npx prisma migrate dev   # สร้าง migration ใหม่
npx prisma migrate reset # รีเซ็ตฐานข้อมูล
```

## การแก้ไขปัญหาที่พบบ่อย

### ปัญหา: Database connection failed

**แก้ไข:**
- ตรวจสอบว่า PostgreSQL กำลังทำงานอยู่
- ตรวจสอบ `DATABASE_URL` ใน `.env` ว่าถูกต้อง
- ลองเชื่อมต่อด้วย `psql` เพื่อทดสอบ

### ปัญหา: Prisma Client not found

**แก้ไข:**
```bash
npx prisma generate
```

### ปัญหา: Port 3000 already in use

**แก้ไข:**
```bash
# หา process ที่ใช้ port 3000
lsof -i :3000

# หรือใช้ port อื่น
PORT=3001 npm run dev
```

### ปัญหา: Module not found

**แก้ไข:**
```bash
# ลบ node_modules และติดตั้งใหม่
rm -rf node_modules package-lock.json
npm install
```

## โครงสร้างโปรเจกต์

```
.
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   ├── layout.js          # Root layout
│   ├── page.js            # Home page
│   └── globals.css        # Global styles
├── components/            # React components
├── lib/                   # Business logic
│   ├── prisma.js         # Prisma client
│   └── types.js          # JSDoc types
├── utils/                 # Helper functions
│   ├── constants.js      # Constants
│   ├── helpers.js        # Utility functions
│   ├── validation.js     # Zod schemas
│   └── api-helpers.js    # API utilities
├── prisma/               # Database
│   └── schema.prisma     # Prisma schema
├── .env                  # Environment variables (not in git)
├── .env.example          # Environment template
└── package.json          # Dependencies
```

## ขั้นตอนถัดไป

หลังจากตั้งค่าเสร็จแล้ว คุณสามารถเริ่มพัฒนาต่อได้ตาม tasks.md:

1. ✅ Task 1: ตั้งค่าโครงสร้างโปรเจกต์ (เสร็จแล้ว)
2. ⏭️ Task 2: สร้าง Data Models และ Type Definitions
3. ⏭️ Task 3: พัฒนา Authentication Service
4. และอื่นๆ ตาม tasks.md

## การ Deploy

### Vercel (แนะนำ)

1. Push โค้ดไปยัง GitHub
2. เชื่อมต่อ repository กับ Vercel
3. ตั้งค่า Environment Variables ใน Vercel Dashboard
4. Deploy!

### Docker

```bash
# สร้าง Docker image
docker build -t text-editor-checker .

# รัน container
docker run -p 3000:3000 text-editor-checker
```

## ความช่วยเหลือเพิ่มเติม

- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [NextAuth.js Documentation](https://next-auth.js.org/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
