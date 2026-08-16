This is a new [**React Native**](https://reactnative.dev) project, bootstrapped using [`@react-native-community/cli`](https://github.com/react-native-community/cli).

# Getting Started

> **Note**: Make sure you have completed the [Set Up Your Environment](https://reactnative.dev/docs/set-up-your-environment) guide before proceeding.


## Step 1: Start Metro

First, you will need to run **Metro**, the JavaScript build tool for React Native.

To start the Metro dev server, run the following command from the root of your React Native project:

```sh
# Using npm
npm start

# OR using Yarn
yarn start
```

## Step 2: Build and run your app

With Metro running, open a new terminal window/pane from the root of your React Native project, and use one of the following commands to build and run your Android or iOS app:

### Android

```sh
# Using npm
npm run android

# OR using Yarn
yarn android
```

### iOS

For iOS, remember to install CocoaPods dependencies (this only needs to be run on first clone or after updating native deps).

The first time you create a new project, run the Ruby bundler to install CocoaPods itself:

```sh
bundle install
```

Then, and every time you update your native dependencies, run:

```sh
bundle exec pod install
```

For more information, please visit [CocoaPods Getting Started guide](https://guides.cocoapods.org/using/getting-started.html).

```sh
# Using npm
npm run ios

# OR using Yarn
yarn ios
```

If everything is set up correctly, you should see your new app running in the Android Emulator, iOS Simulator, or your connected device.

This is one way to run your app — you can also build it directly from Android Studio or Xcode.

## Step 3: Modify your app

Now that you have successfully run the app, let's make changes!

Open `App.tsx` in your text editor of choice and make some changes. When you save, your app will automatically update and reflect these changes — this is powered by [Fast Refresh](https://reactnative.dev/docs/fast-refresh).

When you want to forcefully reload, for example to reset the state of your app, you can perform a full reload:

- **Android**: Press the <kbd>R</kbd> key twice or select **"Reload"** from the **Dev Menu**, accessed via <kbd>Ctrl</kbd> + <kbd>M</kbd> (Windows/Linux) or <kbd>Cmd ⌘</kbd> + <kbd>M</kbd> (macOS).
- **iOS**: Press <kbd>R</kbd> in iOS Simulator.

## Congratulations! :tada:

You've successfully run and modified your React Native App. :partying_face:

### Now what?

- If you want to add this new React Native code to an existing application, check out the [Integration guide](https://reactnative.dev/docs/integration-with-existing-apps).
- If you're curious to learn more about React Native, check out the [docs](https://reactnative.dev/docs/getting-started).

# Troubleshooting

If you're having issues getting the above steps to work, see the [Troubleshooting](https://reactnative.dev/docs/troubleshooting) page.

# Learn More

To learn more about React Native, take a look at the following resources:

- [React Native Website](https://reactnative.dev) - learn more about React Native.
- [Getting Started](https://reactnative.dev/docs/environment-setup) - an **overview** of React Native and how setup your environment.
- [Learn the Basics](https://reactnative.dev/docs/getting-started) - a **guided tour** of the React Native **basics**.
- [Blog](https://reactnative.dev/blog) - read the latest official React Native **Blog** posts.
- [`@facebook/react-native`](https://github.com/facebook/react-native) - the Open Source; GitHub **repository** for React Native.
# uniquevastra-mobile



# 🚀 UniqueVastra Master Command Reference & Cheat Sheet

Quick reference guide for running, building, testing, and managing all components of the UniqueVastra platform (Backend REST API, Admin Web App, React Native Mobile App, Database, and Maestro E2E Testing).

---

## 📌 Port Allocation Summary

| Service | Port | Local URL | Description |
| :--- | :--- | :--- | :--- |
| **NestJS Backend REST API** | **`3000`** | `http://localhost:3000/api/v1` | Core REST API for Auth, Catalog, Cart, Orders, Payments |
| **Swagger API Documentation** | **`3000`** | `http://localhost:3000/api/docs` | Interactive Swagger API docs & endpoint testing |
| **Admin Web App (Vite/React)** | **`3001`** | `http://localhost:3001` | Admin portal for products, inventory, categories & orders |
| **Mobile Metro Bundler** | **`8081`** | `http://localhost:8081` | React Native Metro packager & bundler |
| **Prisma Studio (Web DB GUI)** | **`5555`** | `http://localhost:5555` | Visual browser database editor |
| **PostgreSQL Database** | **`5432`** | `localhost:5432` | Primary relational database |

---

## ⚙️ 1. NestJS Backend Commands (`backend/`)

Run commands inside the `/Users/vinodkumar/Desktop/uniquevastra/backend` directory:

```bash
# Navigate to backend directory
cd backend

# Start NestJS Development Server (with auto-reload)
npm run start:dev

# Start NestJS Production Server
npm run start:prod

# Build NestJS Production Bundle
npm run build

# Open Prisma Studio (Browser Visual Database GUI)
npx prisma studio

# Seed Database with Initial Categories, Admin & Products
npm run seed

# Run Prisma Database Migrations
npx prisma migrate dev

# Sync Prisma Schema with Database without migrations
npx prisma db push

# Generate Prisma Client Types
npx prisma generate
```

---

## 💻 2. Admin Web Application Commands (`admin/`)

Run commands inside the `/Users/vinodkumar/Desktop/uniquevastra/admin` directory:

```bash
# Navigate to admin directory
cd admin

# Start Vite Development Server (http://localhost:3001)
npm run dev

# Typecheck & Build Production Bundle (Vite)
npm run build

# Preview Production Build locally
npm run preview
```

---

## 📱 3. React Native Mobile Application Commands (`uniquevastra/`)

Run commands inside the `/Users/vinodkumar/Desktop/uniquevastra/uniquevastra` directory:

```bash
# Navigate to mobile directory
cd uniquevastra

# Start Metro Bundler
yarn start
# or
npm start

# Start Metro Bundler with clean cache reset
yarn start --reset-cache

# Launch iOS App on iOS Simulator (macOS)
npx react-native run-ios

# Launch Android App on Android Emulator / Physical Device
npx react-native run-android

# Run TypeScript Static Code Check
npx tsc --noEmit
```

---

## 🧪 4. Maestro Automated Mobile E2E Testing Commands (`uniquevastra/`)

Maestro automated tests are located in `uniquevastra/.maestro/`:

```bash
# Navigate to mobile directory
cd uniquevastra

# Run Complete Purchase End-to-End Smoke Test Flow
maestro test .maestro/regression/complete_purchase.yaml

# Run Authentication Test Flows
maestro test .maestro/auth/login.yaml
maestro test .maestro/auth/signup.yaml
maestro test .maestro/auth/invalid_login.yaml
maestro test .maestro/auth/logout.yaml

# Run Product Test Flows
maestro test .maestro/products/product_list.yaml

# Run Cart Test Flows
maestro test .maestro/cart/add_to_cart.yaml
```

---

## 🔍 5. Port Inspection & Process Management (macOS)

```bash
# Check all active ports used by UniqueVastra
lsof -i :3000,3001,8081,5432,5555

# Check specific port (e.g. 3000)
lsof -i :3000

# Kill process running on a specific port (e.g. if port 3000 is stuck)
kill -9 $(lsof -ti :3000)

# Kill process on Admin port 3001
kill -9 $(lsof -ti :3001)

# Kill process on Metro port 8081
kill -9 $(lsof -ti :8081)
```

---

## 🔑 6. Seeded Test Credentials

### Admin Login
- **URL**: `http://localhost:3001`
- **Email**: `superadmin@uniquevastra.com`
- **Password**: `SuperAdmin@123`

### Customer Login
- **App**: Mobile App
- **Email**: `customer@uniquevastra.com`
- **Password**: `CustomerPass@123`
