# SME Invoice RO

Dead-simple invoicing and basic client management for Romanian small businesses that still live in Excel or paper.

## The Problem
Nearly 40% of Romanian companies have no website. Digital intensity among SMEs is far below EU average. Most micro and small businesses still issue invoices manually, track clients in Excel or WhatsApp, and struggle with basic accounting compliance. They need something that works today, not a complex ERP.

## The Solution
SME Invoice is a focused tool:
- Create professional invoices in seconds
- Save clients and products
- Export PDF
- Track basic status (issued / paid)
- Romanian-friendly (RON, simple tax fields)

Start free or freemium. No bloat.

## Market Opportunity
- Hundreds of thousands of micro-enterprises and PFA
- Low digital adoption = huge greenfield
- Businesses already pay for accounting software or accountants; a lighter tool captures the bottom of the market
- Recurring revenue possible via paid plans or add-ons (e-Factura integration later)

## Profit Model
- Freemium: free for 5 invoices/month, paid for unlimited + branding removal
- Annual subscription (affordable, 10-20 EUR/month)
- White-label or accountant partnerships

## Action Plan
1. **Week 1**: Talk to 10 local SMEs / PFA (cafes, freelancers, small shops). Confirm the pain and willingness to pay ~15 EUR/month.
2. **Week 2-3**: Deploy this MVP. Manually onboard first 20 users.
3. **Month 1**: Add PDF generation and client list persistence (localStorage or simple backend).
4. **Month 2**: Introduce paid plan. Collect feedback on Romanian fiscal needs.
5. **Month 3+**: Partner with accountants or bookkeeping services. Expand features only when requested (e-Factura, inventory).
6. **Growth**: Content marketing on Facebook groups for antreprenori and PFA.

Ship the simplest version that solves the invoice problem. Iterate based on real users.

## Tech Stack
Next.js + Tailwind. Client-side for MVP (localStorage). Easy Vercel deploy.

## Deploy
```bash
npm install
npm run dev
```

## License
MIT
