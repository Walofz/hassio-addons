# Tokiya's Home Assistant Add-ons

คลังจัดเก็บ Custom Add-ons สำหรับ Home Assistant (เน้นระบบ Crypto Full Node และระบบ Network/Security)

## 📦 Add-ons ที่มีให้บริการ

### Database Management
* **[Adminer](adminer/)**: เครื่องมือจัดการฐานข้อมูลผ่านเว็บ รองรับ MariaDB/MySQL, PostgreSQL และฐานข้อมูลอื่น ๆ โดยใช้กับ Home Assistant Ingress

### Crypto Node
* **[Auroracoin Node](auroracoin/)**: ระบบ Full Node พร้อมเปิด ZMQ สำหรับเชื่อมต่อ Miningcore โหลดจาก `ghcr.io/walofz/auroracoin-addon-amd64`
* **[Auroracoin Node Manager](auroracoin_wallet/)**: จัดการ Auroracoin Wallet, ดูยอดคงเหลือและประวัติ และส่งเหรียญผ่าน RPC ด้วยหน้าเว็บแบบ Home Assistant Ingress
* **[ntpool Solo Mining Pool](ntpool/)**: Home Assistant OS Add-on สำหรับรัน Solo Mining Pool SHA-256 ผ่าน Stratum V1 รองรับ Auroracoin, DigiByte และ Bitcoin พร้อม Dashboard แบบ realtime

### Network & Security
* **[Shadowsocks Server](shadowsocks/)**: ระบบ Proxy อุโมงค์ข้อมูลเพื่อความปลอดภัย รองรับการตั้งค่ารหัสผ่านและวิธีเข้ารหัสผ่านหน้า Add-on โหลดจาก `ghcr.io/walofz/shadowsocks-addon-amd64`
* **[Snowflake Proxy](snowflake/)**: ระบบช่วยเชื่อมต่อเครือข่าย Tor สำหรับผู้ใช้ที่ถูกปิดกั้น โหลดจาก `ghcr.io/walofz/snowflake-addon-amd64`

## ⚙️ วิธีการติดตั้ง Repository

1. เปิด Home Assistant ไปที่เมนู **Settings** > **Add-ons** > **Add-on Store**
2. คลิกปุ่ม **จุดสามจุด** (มุมขวาบน) > เลือก **Repositories**
3. นำ URL ของคลังนี้ไปวางในช่อง:
   `https://github.com/walofz/hassio-addons`
4. กด **Add** แล้วปิดหน้าต่าง
5. กดปุ่มจุดสามจุดอีกครั้ง เลือก **Check for updates** 

## 📂 การจัดการไฟล์ข้อมูล (Blockchain, Wallet & Config)

ระบบถูกออกแบบให้เก็บข้อมูลสำคัญไว้ในโฟลเดอร์ `/share` ของ Home Assistant:

* **Auroracoin**: `/share/auroracoin_data/`
* **Auroracoin Node Manager**: ไม่เก็บ Wallet หรือ RPC key ใน Add-on; ใช้ RPC เชื่อมต่อกับ Auroracoin Node โดยตรง
* **ntpool**: ข้อมูล blocks found ถูกเก็บใน `/share/ntpool_data/found_blocks.json`

**วิธีเข้าถึงไฟล์:** ติดตั้ง Add-on **Samba share** เพื่อเปิดโฟลเดอร์ผ่านระบบเครือข่าย

## 🚀 สถาปัตยกรรมที่รองรับ

* `amd64` (ติดตั้งผ่าน Pre-built Image จาก GitHub Container Registry โดยดึงแท็ก `latest` อัตโนมัติ)
