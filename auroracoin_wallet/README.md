# Auroracoin Node Manager

Home Assistant Add-on สำหรับจัดการ Auroracoin Full Node ผ่าน RPC จากหน้าเว็บด้วยการเข้าถึงแบบ Ingress

## ฟังก์ชัน

- ดูสถานะ Node และข้อมูลเครือข่าย
- ดูรายการและข้อมูล Wallet
- สร้าง Wallet หรือโหลดและยกเลิกการโหลด Wallet
- ดูยอดคงเหลือและประวัติรายการ
- สร้าง Address สำหรับรับเหรียญ
- ดูรายการ Address ที่ได้รับเงิน
- ส่งเหรียญ Auroracoin
- ปลดล็อก Wallet ชั่วคราวหรือล็อก Wallet อีกครั้ง

## การตั้งค่า

เมื่อติดตั้ง Add-on ให้กำหนดค่าด้าน `Configuration`:

| Option | รายละเอียด |
|---|---|
| `rpc_host` | IP หรือ Hostname ของเครื่องที่รัน Auroracoin Node |
| `rpc_port` | RPC port ของ Node โดยค่าเริ่มต้นคือ `12341` |
| `rpc_user` | RPC username |
| `rpc_pass` | RPC password |

ตัวอย่างสำหรับ Auroracoin Node บน LAN:

```yaml
rpc_host: "192.168.1.10"
rpc_port: 12341
rpc_user: "aurora"
rpc_pass: "รหัสผ่าน_rpc"
```

ควรตั้งค่า RPC ของ Auroracoin Node ให้อนุญาตการเชื่อมต่อจาก IP ของ Home Assistant หรือจากเครือข่ายที่ Add-on ใช้งานได้ และตรวจสอบว่าใช้ firewall รัดกุม

## การใช้งาน

1. เริ่มต้น `Auroracoin Node` และกำหนด RPC credentials ให้ถูกต้อง
2. ติดตั้งและตั้งค่า `Auroracoin Node Manager`
3. เริ่ม Add-on จากหน้า Add-on
4. กด **OPEN WEB UI** หรือเปิดจาก **Sidebar**
5. เลือก Wallet จากรายการด้านซ้ายเพื่อดูข้อมูลและทำรายการ

## ความปลอดภัย

- การใช้งานหน้าเว็บผ่าน Home Assistant Ingress เท่านั้น ไม่ได้เปิด Service ออกสู่ภายนอก
- API จะรับเฉพาะ RPC method ที่ Add-on อนุญาตไว้
- อย่าใช้ RPC password แบบง่ายหรือเผยแพร่ค่ารหัสผ่านนี้
- การส่งเหรียญเป็นธุรกรรมถาวร กรุณาตรวจสอบ Address และจำนวนเงินก่อนยืนยัน
