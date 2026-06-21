# Al-Noor Institute — School Management System

A complete, private school management system. No internet required. Runs entirely in the browser.

---

## 🚀 How to Run

1. **Unzip** this folder anywhere on your computer.
2. Open `index.html` in any modern browser (Chrome, Edge, Firefox).
3. Log in with one of the credentials below.
4. That's it — no server, no installation needed.

---

## 🔐 Default Login Credentials

| Role        | Email                        | Password       | Access Level                          |
|-------------|------------------------------|----------------|---------------------------------------|
| Admin       | admin@alnoor.edu.pk          | Admin@123      | Full access — all modules + admin panel |
| Principal   | principal@alnoor.edu.pk      | Principal@1    | All modules except system settings   |
| Teacher     | teacher@alnoor.edu.pk        | Teacher@1      | Students, attendance, results         |
| Accounts    | accounts@alnoor.edu.pk       | Accounts@1     | Fee records only                      |

> ⚠️ Change passwords from the **Admin Control → System Users** panel after first login.

---

## 📁 Project Structure

```
school-management/
├── index.html              ← Login page (entry point)
├── css/
│   ├── main.css            ← Global styles, layout, components
│   └── auth.css            ← Login page styles
├── js/
│   ├── auth.js             ← Login / session logic
│   └── data.js             ← Shared data store + helpers
└── pages/
    ├── dashboard.html      ← Main dashboard
    ├── students.html       ← Student records (CRUD)
    ├── teachers.html       ← Teacher management
    ├── fees.html           ← Fee collection & receipts
    ├── attendance.html     ← Daily attendance marking
    ├── results.html        ← Exam results & report cards
    └── admin.html          ← Admin control panel
```

---

## ✅ Features

- **Login / Auth** — Session-based login with role permissions
- **Dashboard** — Live stats, fee overview, quick actions
- **Students** — Add/edit/delete; filter by class, section, roll no, status
- **Teachers** — Staff records with subject and class assignments
- **Fees** — Collect fees, track paid/partial/unpaid, generate printable receipts
- **Attendance** — Mark daily attendance by class & section; view past records
- **Results** — Enter subject marks, auto-calculate grades, generate report cards
- **Admin Panel** — Manage system users, institute settings, fee structure, data export/reset

---

## 💾 Data Storage

All data is saved in the browser's **localStorage**. This means:
- Data persists between sessions on the same browser/device.
- To share data across computers, use **Admin → Export JSON Backup** and import manually.
- To connect to a real database (MySQL, Firebase etc.), replace `js/data.js` with API calls.

---

## 🎨 Customization

- **Institute name:** Change "Al-Noor Institute" in all HTML files, or update via Admin Control.
- **Logo:** Replace the SVG in `index.html` and sidebar with your school logo.
- **Colors:** Edit CSS variables at the top of `css/main.css` (--navy, --gold etc.)
- **Fee structure:** Set per-class fees in Admin Control → Fee Structure.
- **Classes/Sections:** Edit the `CLASSES` and `SECTIONS` arrays in `js/data.js`.

---

## 🖨️ Printing

Fee receipts support browser printing via the **Print** button on each receipt.
Report cards can also be printed using `Ctrl+P` / `Cmd+P`.

---

Built for Al-Noor Institute. Private use only.
