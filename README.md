# 🌸 Bloom & Thread — Crochet Bouquet Ordering Website

A complete full-stack web application for a crochet bouquet business.

- **Frontend**: Angular 17 (runs at http://localhost:4200)
- **Backend**: Spring Boot 3.2 (runs at http://localhost:8080)
- **Database**: PostgreSQL 15

---

## 📁 Project Structure

```
bouquet-website/
├── backend/                          ← Spring Boot Java app
│   ├── pom.xml                       ← Maven build file (lists all Java libraries)
│   └── src/main/
│       ├── java/com/bouquet/
│       │   ├── BouquetApplication.java        ← App entry point
│       │   ├── entity/
│       │   │   ├── Bouquet.java               ← Bouquet database table
│       │   │   └── Order.java                 ← Orders database table
│       │   ├── dto/
│       │   │   ├── LoginRequest.java           ← Login form data
│       │   │   └── OrderRequest.java           ← Order form data
│       │   ├── repository/
│       │   │   ├── BouquetRepository.java      ← Database queries for bouquets
│       │   │   └── OrderRepository.java        ← Database queries for orders
│       │   ├── service/
│       │   │   ├── BouquetService.java         ← Business logic for bouquets
│       │   │   └── OrderService.java           ← Business logic for orders
│       │   ├── controller/
│       │   │   ├── BouquetController.java      ← /api/bouquets endpoints
│       │   │   ├── OrderController.java        ← /api/orders endpoints
│       │   │   └── AuthController.java         ← /api/auth/login endpoint
│       │   └── config/
│       │       ├── CorsConfig.java             ← Allow Angular to call API
│       │       ├── SecurityConfig.java         ← Protect admin endpoints
│       │       ├── TokenAuthFilter.java        ← Check admin token on requests
│       │       └── DataSeeder.java             ← Auto-adds 5 sample bouquets
│       └── resources/
│           └── application.properties          ← Database connection settings
│
└── frontend/                         ← Angular app
    ├── package.json                  ← Node.js packages list
    ├── angular.json                  ← Angular project settings
    ├── tsconfig.json                 ← TypeScript settings
    └── src/
        ├── index.html                ← Main HTML file
        ├── main.ts                   ← App entry point
        ├── styles.css                ← Global styles
        └── app/
            ├── app.component.ts      ← Root component (navbar + footer)
            ├── app.config.ts         ← App providers setup
            ├── app.routes.ts         ← URL routing
            ├── models/               ← TypeScript data types
            ├── services/             ← HTTP API calls
            ├── guards/               ← Route protection (admin)
            ├── interceptors/         ← Adds auth token to requests
            └── components/
                ├── navbar/           ← Top navigation bar
                ├── home/             ← Homepage with hero + featured bouquets
                ├── products/         ← All bouquets listing
                ├── product-detail/   ← Single bouquet page
                ├── order-form/       ← Customer order form
                ├── admin-login/      ← Admin login page
                └── admin-dashboard/  ← Admin management panel
```

---

## 🖥️ STEP 1 — Install Required Software

> ⚠️ You only need to do this once. Skip any you already have installed.

### 1.1 Install Java 17

Java is needed to run the Spring Boot backend.

1. Go to: https://adoptium.net/
2. Click **"Latest LTS Release"** (make sure it says Java 17 or 21)
3. Download the **Windows x64 Installer (.msi)**
4. Run the installer — keep clicking **Next** and then **Install**
5. ✅ Verify: Open Command Prompt (Win+R → type `cmd` → Enter) and run:
   ```
   java -version
   ```
   You should see something like: `openjdk version "17.0.x"`

---

### 1.2 Install Maven (build tool for Java)

1. Go to: https://maven.apache.org/download.cgi
2. Download **"Binary zip archive"** (the `.zip` file)
3. Extract it to `C:\Program Files\Maven\`
4. Add it to your PATH:
   - Press Win → search **"Environment Variables"** → click **"Edit the system environment variables"**
   - Click **"Environment Variables..."**
   - Under **System variables**, find **"Path"** → click **Edit**
   - Click **New** → type `C:\Program Files\Maven\apache-maven-3.x.x\bin`
   - Click OK → OK → OK
5. ✅ Verify (open a NEW Command Prompt):
   ```
   mvn -version
   ```

> 💡 **Easier alternative**: If Maven is too complex, the backend folder includes `mvnw` (Maven Wrapper). Use `mvnw` instead of `mvn` in all commands below.

---

### 1.3 Install Node.js (needed for Angular)

1. Go to: https://nodejs.org/
2. Download the **LTS version** (recommended)
3. Run the installer — keep clicking **Next** and **Install**
4. ✅ Verify:
   ```
   node -version
   npm -version
   ```

---

### 1.4 Install Angular CLI

After Node.js is installed, open Command Prompt and run:
```
npm install -g @angular/cli@17
```

✅ Verify:
```
ng version
```

---

### 1.5 Install PostgreSQL

1. Go to: https://www.postgresql.org/download/windows/
2. Click **"Download the installer"** (from EnterpriseDB)
3. Download the latest **Windows x86-64** version
4. Run the installer:
   - Port: **5432** (leave as default)
   - Password: Choose something you'll remember (e.g. `mypassword123`)
   - Keep clicking **Next** until **Finish**
5. ✅ The installer also installs **pgAdmin** — a visual database manager we'll use next.

---

## 🗄️ STEP 2 — Create the Database

1. Open **pgAdmin 4** (search for it in the Start menu)
2. In the left panel, expand **Servers → PostgreSQL → Databases**
3. Right-click **Databases** → **Create → Database...**
4. In the **Database** field, type: `bouquet_db`
5. Click **Save**

That's it! Spring Boot will automatically create the tables when you start the backend.

---

## ⚙️ STEP 3 — Configure the Database Connection

Open this file in Notepad:
```
bouquet-website\backend\src\main\resources\application.properties
```

Find these two lines and update them:
```properties
spring.datasource.username=postgres
spring.datasource.password=yourpassword   ← Change to YOUR PostgreSQL password
```

**Example** — if you set password `mypassword123` during PostgreSQL installation:
```properties
spring.datasource.username=postgres
spring.datasource.password=mypassword123
```

Save the file.

---

## 🚀 STEP 4 — Start the Backend (Spring Boot)

1. Open **Command Prompt**
2. Navigate to the backend folder:
   ```
   cd C:\Users\YourName\Desktop\bouquet-website\backend
   ```
   *(Replace `YourName` with your actual Windows username)*

3. Run the backend:
   ```
   mvn spring-boot:run
   ```
   If `mvn` doesn't work, try:
   ```
   mvnw spring-boot:run
   ```

4. **Wait** — the first time it runs, Maven will download many files (may take 2-5 minutes).

5. ✅ When you see this in the output, it's ready:
   ```
   ✅ Bouquet Backend is running at http://localhost:8080
   🌸 Seeding sample bouquet data...
   ✅ Successfully seeded 5 bouquets into the database!
   ```

> ⚠️ **Keep this Command Prompt window open.** Closing it stops the backend.

---

## 🎨 STEP 5 — Install Frontend Packages & Start Angular

Open a **second** Command Prompt (keep the backend one open):

1. Navigate to the frontend folder:
   ```
   cd C:\Users\YourName\Desktop\bouquet-website\frontend
   ```

2. Install all required packages (only needed once):
   ```
   npm install
   ```
   *(This may take 2-3 minutes the first time)*

3. Start the Angular development server:
   ```
   npm start
   ```
   Or equivalently:
   ```
   ng serve
   ```

4. ✅ When you see `Compiled successfully`, open your browser and go to:
   ```
   http://localhost:4200
   ```

---

## 🌐 STEP 6 — Use the Website

### Customer Pages:
| Page | URL |
|------|-----|
| 🏠 Homepage | http://localhost:4200 |
| 🌸 All Bouquets | http://localhost:4200/products |
| 🔍 Bouquet Detail | http://localhost:4200/products/1 |
| 🛍️ Place Order | http://localhost:4200/order/1 |

### Admin Pages:
| Page | URL |
|------|-----|
| 🔐 Admin Login | http://localhost:4200/admin |
| 📋 Admin Dashboard | http://localhost:4200/admin/dashboard |

**Admin Credentials (default):**
- Username: `admin`
- Password: `admin123`

> 💡 Change these in `application.properties` → `admin.username` and `admin.password`

---

## 🔌 API Reference (Backend Endpoints)

| Method | URL | Access | Description |
|--------|-----|--------|-------------|
| GET | `/api/bouquets` | Public | Get all available bouquets |
| GET | `/api/bouquets/{id}` | Public | Get one bouquet by ID |
| POST | `/api/bouquets` | Admin | Add a new bouquet |
| PUT | `/api/bouquets/{id}` | Admin | Update a bouquet |
| DELETE | `/api/bouquets/{id}` | Admin | Delete a bouquet |
| POST | `/api/orders` | Public | Place a new order |
| GET | `/api/orders` | Admin | Get all orders |
| PATCH | `/api/orders/{id}/status` | Admin | Update order status |
| POST | `/api/auth/login` | Public | Admin login |

You can test these in your browser: http://localhost:8080/api/bouquets

---

## 🔧 Troubleshooting

### ❌ "Port 8080 already in use"
Another app is using port 8080. To change the backend port:
1. Open `backend/src/main/resources/application.properties`
2. Change: `server.port=8081`
3. Also update `frontend/src/app/services/bouquet.service.ts`, `order.service.ts`, `auth.service.ts` — change `8080` to `8081`

### ❌ Backend won't connect to database
- Make sure PostgreSQL is running (check Windows Services → postgresql service should say "Running")
- Double-check the password in `application.properties`
- Make sure you created a database named `bouquet_db` (case-sensitive)

### ❌ "ng is not recognized" error
Run: `npm install -g @angular/cli@17`
Then close and reopen Command Prompt.

### ❌ "mvn is not recognized" error
Use `mvnw` instead (run from the backend folder):
```
mvnw spring-boot:run
```

### ❌ Frontend shows "Could not load bouquets"
- Make sure the backend is running (Step 4 complete)
- Make sure you see `http://localhost:8080` responding
- Check that both are running in separate Command Prompt windows

### ❌ CORS error in browser console
- Make sure Angular runs on port **4200** (not 4201 or other)
- The backend is configured to allow `http://localhost:4200` only

---

## 🛠️ How to Change the Admin Password

1. Open: `backend/src/main/resources/application.properties`
2. Change:
   ```properties
   admin.username=admin
   admin.password=YourNewSecurePassword
   admin.token=YourNewSecretTokenHere
   ```
3. Restart the backend (`Ctrl+C` to stop, then `mvn spring-boot:run` again)

---

## 📱 Quick Start Checklist

```
☐ Installed Java 17
☐ Installed Node.js (LTS)
☐ Installed Angular CLI:  npm install -g @angular/cli@17
☐ Installed PostgreSQL, created database "bouquet_db"
☐ Updated application.properties with your DB password
☐ Started backend:   cd backend  →  mvn spring-boot:run
☐ Installed frontend:  cd frontend  →  npm install
☐ Started frontend:  npm start
☐ Opened http://localhost:4200 in browser ✅
```

---

## 🎉 You're all set!

Your crochet bouquet website is now running! Here's what it includes:

- 🌸 **Beautiful homepage** with hero banner and featured bouquets
- 🛍️ **Product listing** with live search
- 📄 **Product detail pages** with order button
- 📝 **Customer order form** with live price calculation
- 🔐 **Admin login** (username: admin, password: admin123)
- 📊 **Admin dashboard** with order management and add-bouquet form
- 🗄️ **5 sample bouquets** auto-loaded when backend starts

---

*Built with Spring Boot 3.2, Angular 17, and PostgreSQL 15*
