# Vandana Electricals React App

This folder is the React/Vite conversion of the original static HTML project.

## Run Locally

```bash
npm install
npm run dev
```

Open:

```text
http://127.0.0.1:5173
```

## Build

```bash
npm run build
```

The production files are generated in `dist/`.

## Project Structure

```text
src/
  App.jsx                 Client-side routes
  components/             Shared layout, product card, product modal
  data/products.js        Product catalogue
  pages/                  Home, Products, About, Why Us, Contact, Admin
  styles.css              Shared and page styles
public/images/            Add owner, shop, and product photos here
```

## Editing Products

Product data now lives in:

```text
src/data/products.js
```

The admin page is available at `/admin`. It generates React-ready product object code that can be pasted into `src/data/products.js`.

## Contact Details To Update

Search in `src/` for:

```text
+91 99999 99999
919999999999
rajesh@vandanaelectricals.com
Shop No. [Update Number]
```

Replace those placeholders with the real phone, WhatsApp number, email, and shop address.
