import './globals.css'

export const metadata = {
  title: 'Text Editor Grammar Checker',
  description: 'ระบบตรวจสอบและแก้ไขข้อความภาษาไทยและอังกฤษ',
}

export default function RootLayout({ children }) {
  return (
    <html lang="th">
      <body>{children}</body>
    </html>
  )
}
