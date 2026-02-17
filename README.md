# Text Editor Grammar Checker

ระบบตรวจสอบและแก้ไขข้อความภาษาไทยและอังกฤษ

## เทคโนโลยีที่ใช้

- **Framework**: Next.js 14+ (App Router)
- **Language**: JavaScript
- **Styling**: Tailwind CSS
- **Database ORM**: Prisma
- **Authentication**: NextAuth.js
- **Validation**: Zod
- **Code Quality**: ESLint, Prettier

## โครงสร้างโปรเจกต์

```
.
├── app/                    # Next.js App Router pages and layouts
│   ├── api/               # API routes
│   ├── layout.js          # Root layout
│   ├── page.js            # Home page
│   └── globals.css        # Global styles
├── components/            # React components
├── lib/                   # Business logic and services
├── utils/                 # Helper functions
├── prisma/               # Database schema and migrations
│   └── schema.prisma     # Prisma schema
├── .env.example          # Environment variables template
├── next.config.js        # Next.js configuration
├── tailwind.config.js    # Tailwind CSS configuration
├── .eslintrc.json        # ESLint configuration
└── .prettierrc           # Prettier configuration
```

## การติดตั้ง

1. คัดลอกไฟล์ environment variables:
```bash
cp .env.example .env
```

2. แก้ไขค่าใน `.env` ให้ตรงกับการตั้งค่าของคุณ

3. ติดตั้ง dependencies:
```bash
npm install
# หรือ
yarn install
# หรือ
pnpm install
```

4. ตั้งค่าฐานข้อมูล:
```bash
npx prisma generate
npx prisma db push
```

5. รันโปรเจกต์:
```bash
npm run dev
```

เปิดเบราว์เซอร์ที่ [http://localhost:3000](http://localhost:3000)

## คำสั่งที่มีประโยชน์

- `npm run dev` - รัน development server
- `npm run build` - สร้าง production build
- `npm run start` - รัน production server
- `npm run lint` - ตรวจสอบโค้ดด้วย ESLint
- `npm run format` - จัดรูปแบบโค้ดด้วย Prettier
- `npx prisma studio` - เปิด Prisma Studio สำหรับจัดการฐานข้อมูล
- `npx prisma migrate dev` - สร้าง migration ใหม่

## ฟีเจอร์หลัก

- ✅ ตรวจสอบการสะกดคำ (Spelling Check)
- ✅ ตรวจสอบน้ำเสียง (Tone Check)
- ✅ รองรับภาษาไทยและอังกฤษ
- ✅ ระบบจัดการผู้ใช้และ Authentication
- ✅ บันทึกประวัติการแก้ไข
- ✅ ส่งออกผลลัพธ์ในรูปแบบต่างๆ (.txt, .docx, .pdf)
- ✅ เชื่อมต่อกับ Google Docs

## การพัฒนา

โปรเจกต์นี้ใช้:
- ESLint สำหรับตรวจสอบคุณภาพโค้ด
- Prettier สำหรับจัดรูปแบบโค้ด
- Prisma สำหรับจัดการฐานข้อมูล
- NextAuth.js สำหรับ Authentication

## License

MIT
