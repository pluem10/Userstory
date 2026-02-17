# เอกสารการออกแบบระบบ (Design Document)

## ภาพรวม (Overview)

ระบบตรวจสอบและแก้ไขข้อความเป็นเว็บแอปพลิเคชันที่พัฒนาด้วย Next.js และ JavaScript ออกแบบให้รองรับการตรวจสอบข้อความในภาษาไทยและอังกฤษผ่าน 5 โหมดการทำงาน (Spelling, Tone, และอีก 3 โหมด) ระบบใช้สถาปัตยกรรมแบบ Client-Server โดย Front-end ทำงานบน Next.js App Router และเชื่อมต่อกับ API Routes สำหรับ Backend Logic

ระบบออกแบบให้มีความยืดหยุ่นในการเชื่อมต่อกับบริการภายนอก (OpenAI, LanguageTool, Google APIs) และรองรับการขยายโหมดการทำงานในอนาคต โดยเน้นความปลอดภัยของข้อมูล การจัดการสิทธิ์ผู้ใช้ และประสบการณ์การใช้งานที่ดี

## สถาปัตยกรรม (Architecture)

### High-Level Architecture

```mermaid
graph TB
    subgraph "Client Layer"
        UI[Next.js UI Components]
        State[Client State Management]
    end
    
    subgraph "Application Layer"
        API[Next.js API Routes]
        Auth[Authentication Service]
        TextProc[Text Processing Service]
        Export[Export Service]
        History[History Service]
    end
    
    subgraph "Data Layer"
        DB[(Database)]
        Cache[(Cache/Session)]
    end
    
    subgraph "External Services"
        OpenAI[OpenAI API]
        LangTool[LanguageTool API]
        Google[Google APIs]
    end
    
    UI --> API
    State --> UI
    API --> Auth
    API --> TextProc
    API --> Export
    API --> History
    
    Auth --> DB
    History --> DB
    Auth --> Cache
    
    TextProc --> OpenAI
    TextProc --> LangTool
    Export --> Google
