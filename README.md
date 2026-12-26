# Corporate IT Procurement Website

A responsive React + Vite + TypeScript frontend foundation for a corporate IT procurement business.

## 1. Requirements
- Node.js 20.19+ or 22.12+
- npm
- VS Code (recommended)

Check:
```bash
node -v
npm -v
```

## 2. Install and run
```bash
npm install
cp .env.example .env
npm run dev
```
Open the local URL printed by Vite (usually http://localhost:5173).

On Windows PowerShell, copy the environment template with:
```powershell
Copy-Item .env.example .env
```

## 3. Configure the brand
Edit only `src/config/brand.ts` to update:
- Brand name and short description
- Logo initials
- Email, phone, location and business hours
- Social links
- Navigation labels/links

The current brand is intentionally shown as `BRAND_NAME`.

## 4. Receive quote and contact enquiries by email (EmailJS)

The forms can send notifications to **mdfardinansari77@gmail.com** using EmailJS. EmailJS must be configured before real submissions will be delivered. The recipient address is set in each EmailJS template's **To Email** field; do not let website visitors control this field.

### Create the EmailJS setup
1. Create an account at https://www.emailjs.com/ and verify your account.
2. In Email Services, connect the inbox/service that will send the notifications.
3. Create two email templates: one for quote requests and one for contact messages.
4. In both templates, set **To Email** to `mdfardinansari77@gmail.com`. Set **Reply-To** to `{{reply_to}}` so you can reply to the customer.
5. Add the template variables listed below to each template's subject/body.
6. Copy the Service ID, each Template ID, and your Public Key into the project's `.env` file.

Create `.env` from `.env.example` and fill in:
```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_QUOTE_TEMPLATE_ID=your_quote_template_id
VITE_EMAILJS_CONTACT_TEMPLATE_ID=your_contact_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

### Quote template variables
Use these EmailJS variables in the quote template: `{{fullName}}`, `{{companyName}}`, `{{email}}`, `{{phone}}`, `{{location}}`, `{{category}}`, `{{productName}}`, `{{configuration}}`, `{{quantity}}`, `{{budget}}`, `{{deliveryDate}}`, `{{gstin}}`, `{{requirements}}`, `{{deliveryLocation}}`, `{{reply_to}}`, and `{{attachment_note}}`. A useful subject is `New procurement quote request - {{companyName}}`.

### Contact template variables
Use: `{{name}}`, `{{email}}`, `{{company}}`, `{{subject}}`, `{{message}}`, and `{{reply_to}}`. A useful subject is `Website contact: {{subject}}`.

After saving `.env`, restart the Vite server (`Ctrl+C`, then `npm run dev`). Submit test enquiries from the website and check the recipient inbox and spam folder. The EmailJS free plan has sending limits; check its current plan limits before launch.

**Important file-upload note:** the quote email currently includes the selected attachment's filename only, not the file itself. Actual file delivery requires a separate secure upload/storage service. Do not collect sensitive documents until that is configured. Also add rate limiting/spam protection before public launch.

## 5. Production build
```bash
npm run typecheck
npm run build
npm run preview
```
Deploy the generated `dist/` directory to your hosting provider. Configure SPA fallback so routes such as `/services` resolve to `index.html`.

## 6. Before launch
- Replace the brand configuration and placeholder contact information.
- Add verified company information and approved product imagery.
- Confirm product availability, prices, taxes and delivery commitments with your suppliers.
- Implement and test backend validation, file scanning, spam protection, email delivery and CRM/database storage.
- Add final Privacy Policy and Terms content reviewed for your jurisdiction.
- Add a real map embed only after the business location is confirmed.
- Create `public/robots.txt` and `public/sitemap.xml` with the final domain.
- Test keyboard navigation, mobile layouts, real enquiry submission and error handling.

## Image note
The current design uses remote Unsplash image URLs as editorial placeholders. For production, replace them with licensed, optimized local assets in `src/data/products.ts` and `src/data/content.ts`.
