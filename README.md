# Quote & Invoice Generator

A single-page React app that builds Kenyan quotes and invoices with a live preview, M-Pesa payment details and print-to-PDF.

**Live demo:** https://invoice-generator-ckt.pages.dev

![The form beside the live invoice preview](docs/desktop.png)

<img src="docs/phone-preview.png" alt="Invoice preview at phone width" width="320">

All names and numbers in the screenshots are made up.

## Features

- Quote or invoice, numbered `QUO-0001` or `INV-0001`
- Line items with live totals and optional 16% VAT, in whole shillings
- M-Pesa paybill or till details
- Saves documents in your browser (`localStorage`). There is no account and no server
- Print or save as PDF through the browser's print dialog

## Tech stack

React 18, Vite, Tailwind CSS v4, plain JavaScript.

## Run it locally

Needs Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

`npm run build` writes the production site to `dist/`.

## Why I built this

I wanted to learn React on a tool with a real use: replacing quotes typed by hand into chat messages. It is also practice in turning a business workflow into forms and a printable report.

## Limits

Saved documents stay in one browser on one device, and clearing site data removes them.
