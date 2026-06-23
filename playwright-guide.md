# คำแนะนำสำหรับการสร้าง Playwright Automation (POM Framework)

โปรดใช้โครงสร้างและชุดคำสั่งต่อไปนี้ในการสร้างโปรเจกต์และเขียนโค้ดเท่านั้น หากต้องการใช้คำสั่งที่อยู่นอกเหนือจากเอกสารอ้างอิงนี้ ต้องขออนุญาตก่อนทุกครั้ง [ตามความต้องการของผู้ใช้]

## 1. โครงสร้างโปรเจกต์ (Folder Structure)

ให้จัดลำดับโฟลเดอร์ตามมาตรฐาน Test Architecture ดังนี้:

- `tests/` : เก็บไฟล์ทดสอบหลัก (เช่น `*.spec.ts`)
- `pages/` : เก็บ Page Object Model (POM) แยกตามหน้าเว็บไซต์
- `utils/` : เก็บฟังก์ชันส่วนกลางหรือ Helper ต่างๆ
- `data/` : เก็บไฟล์ข้อมูลทดสอบ เช่น `.json`
- `configs/` : เก็บไฟล์การตั้งค่าโปรเจกต์
- `reports/` : เก็บผลลัพธ์ Screenshot และ Video
- `test-cases/` : (โฟลเดอร์เพิ่มเติม) สำหรับเก็บเอกสาร Test Case เพื่อใช้อ่านก่อน Gen Code
- `requirements/` : (โฟลเดอร์เพิ่มเติม) สำหรับเก็บ User Story / Requirements เพื่อใช้อ้างอิง

## 2. การตั้งค่า Playwright (Setup & Config)

ให้ตั้งค่าไฟล์ `playwright.config.ts` เพื่อให้รองรับการตรวจสอบ Error ด้วยรูปภาพและวิดีโอ:

```typescript
import { defineConfig } from '@playwright/test';

export default defineConfig({
  use: {
    baseURL: 'https://example.com', // หรือตามที่ระบุใน Environment
    screenshot: 'only-on-failure', // เก็บรูปภาพเฉพาะตอนที่ Test Fail
    video: 'retain-on-failure',     // เก็บวิดีโอเฉพาะตอนที่ Test Fail เพื่อตรวจสอบ
    trace: 'on-first-retry',        // ใช้ Trace Viewer เพื่อวิเคราะห์ Error อย่างละเอียด
  },
  reporter: [['html', { open: 'never' }]], // ใช้ HTML Report
});
```

## 3. หลักการเขียน Page Object Model (POM)

AI ต้องเขียนโค้ดโดยแยกส่วนการจัดการหน้าเว็บออกจากไฟล์ Test หลัก ตามตัวอย่างในเอกสาร:

- สร้าง Class สำหรับแต่ละหน้าเว็บ
- ใช้ Constructor เพื่อรับ `page: Page`
- แยก Locators และ Actions (ฟังก์ชัน) ออกจากกันอย่างชัดเจน
- Locators: แนะนำให้ใช้ `getByRole` หรือ `getByTestId` เพื่อความเสถียร

ตัวอย่างโครงสร้าง POM ที่ถูกต้อง:

```typescript
import { Page, expect } from '@playwright/test';

export class LoginPage {
  constructor(private page: Page) {}

  private usernameInput = '#username'; // หรือใช้ getByRole
  private passwordInput = '#password';
  private loginButton = '#loginBtn';

  async goto() {
    await this.page.goto('/login');
  }

  async login(username: string, password: string) {
    await this.page.fill(this.usernameInput, username);
    await this.page.fill(this.passwordInput, password);
    await this.page.click(this.loginButton);
  }
}
```

## 4. ขั้นตอนการสร้าง Test Script

ก่อนจะเริ่ม Gen Script ทุกครั้ง AI จะต้องทำตามลำดับนี้:

1. **อ่าน Requirements**: เข้าไปอ่านข้อมูลในโฟลเดอร์ `requirements/` เพื่อทำความเข้าใจ User Story
2. **อ่าน Test Case**: เข้าไปอ่านเงื่อนไขการทดสอบในโฟลเดอร์ `test-cases/`
3. **Gen Code**: สร้างไฟล์ POM ในโฟลเดอร์ `pages/` และไฟล์ Test ในโฟลเดอร์ `tests/` โดยอ้างอิงจากข้อมูลที่อ่านมา

## 5. ชุดคำสั่งที่อนุญาต (Strict Commands)

ใช้เฉพาะชุดคำสั่งพื้นฐานที่ปรากฏในเอกสารเรียนรู้เท่านั้น:

**Actions:**
- `page.goto()`
- `page.fill()`
- `page.click()`
- `page.waitForURL()`

**Assertions:**
- `expect(page).toHaveURL()`
- `expect(locator).toHaveText()`
- `expect(response.status()).toBe(200)`
- `toBe()`, `toBeDefined()`, `toBeGreaterThan()`

## 6. การตรวจสอบและรัน (CLI)

ใช้คำสั่งผ่าน Terminal ตามเอกสาร:

- รันทั้งหมด: `npx playwright test`
- รันแบบเห็น Browser: `npx playwright test --headed`
- เปิดดู Report: `npx playwright show-report`
- Debug โค้ด: `npx playwright test --debug`

---

**หมายเหตุถึง AI**: หากจำเป็นต้องใช้ Library หรือคำสั่งที่นอกเหนือจากที่ระบุในเอกสารอ้างอิงนี้ ให้หยุดและสอบถามผู้ใช้งานเพื่อขออนุมัติก่อนดำเนินการใดๆ
