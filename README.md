# อนุบาลหลานเจม | GMM Character Fandom & GEMMHOUSE

โฟลเดอร์นี้พร้อมใช้งานทันทีทั้งบนเครื่องและอัปโหลดขึ้น GitHub Pages

## โครงสร้างไฟล์
- `index.html` — หน้าเว็บหลัก (ดับเบิลคลิกเปิดใช้งานได้เลย)
- `style.css` — ธีมสีส้ม `#fff7ed` pill header + ฟอนต์ Itim + Dark/Light mode
- `app.js` — ระบบตารางงาน, EVENT UPCOMING! 3 วัน, รายชื่อหลาน 34 ตัว, ปักหมุด, และตราปั้มประจำวัน
- `apps-script/Code.gs` — โค้ด Google Apps Script `doPost` สำหรับต่อ Google Sheets (ถ้าต้องการ)

## วิธีใช้งาน
1. แตกไฟล์ ZIP นี้
2. เปิด `index.html` เพื่อใช้งานบนเครื่องได้ทันที
3. หากต้องการลง GitHub Pages: อัปโหลดไฟล์ทั้งหมดในโฟลเดอร์นี้ขึ้น Repository แล้วเปิด Settings → Pages
4. รหัสผ่านโหมดแอดมินเริ่มต้นคือ `1234` (เปลี่ยนได้ที่ตัวแปร `ADMIN_PASS` ใน `app.js` และ `ADMIN_PASSWORD` ใน `apps-script/Code.gs`)
