# Getting Started

Welcome to your new project.

It contains these folders and files, following our recommended project layout:

File or Folder | Purpose
---------|----------
`app/` | content for UI frontends goes here
`db/` | your domain models and data go here
`srv/` | your service models and code go here
`package.json` | project metadata and configuration
`readme.md` | this getting started guide


## Next Steps

- Open a new terminal and run `cds watch`
- (in VS Code simply choose _**Terminal** > Run Task > cds watch_)
- Start adding content, for example, a [db/schema.cds](db/schema.cds).


## Learn More

Learn more at https://cap.cloud.sap/docs/get-started/.

# 📚 Product Catalog - CAP Project

This project is built with **SAP CAP (Cloud Application Programming Model)** and demonstrates a **product catalog** application with **role-based access control**.  
It is designed as a portfolio project to showcase **CAP, OData services, authentication, and Fiori Elements integration**.

---

## 🚀 Features
- **Catalog Service**: Publicly accessible, allows browsing available products.
- **Admin Service**: Restricted to `admin` role, allows full management of products (create, update, delete).
- **Authentication & Authorization**:
  - Basic authentication enabled.
  - Users have roles (`admin` / `viewer`) that define access levels.
- **SQLite Database**: For local development and persistence.
- **Fiori Elements UI**: Auto-generated user interface to browse and manage products.

---

## 📂 Project Structure
product-catalog/
├── app/ # Fiori applications (UI)
├── db/ # Data models (schema.cds)
├── srv/ # Service definitions and handlers
├── package.json # Project configuration
├── db.sqlite # SQLite database (local)
└── README.md # Project documentation


---

## 🛠️ Getting Started

### 1. Install Dependencies
`bash`
npm install

### 2. Deploy Database
npm run deploy:sqlite

### 3. Start the Application
cds watch

### 4. Access the App

**Catalog Service →**  http://localhost:4004/odata/v4/catalog

**Admin Service →** http://localhost:4004/odata/v4/admin

**Fiori UI →** http://localhost:4004

🔑 Authentication

This project uses Basic Authentication. Use the following credentials:

Role	| Username	| Password
--------|-----------|---------
Admin	| admin	| admin
--------|-------|------
Viewer	| viewer	| viewer

**Admin** → Can manage (create, update, delete) products.
**Viewer** → Can only browse products.