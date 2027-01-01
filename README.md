# ShopEase

A mobile shopping app built with React Native and Expo. It runs on iOS, Android and the web.

> **Status:** front end only. Login, products and orders use mock data, and there is no backend yet.

## Features

- Login, signup and forgot password pages with form validation
- Pages after login are protected, so logged-out users go to the login page
- Bottom tab bar: Home, Categories, Cart, Orders and Profile
- Product search and category filter
- Product details, cart with quantities, and placing an order
- Loading, empty and error states
- Light and dark mode
- Layouts built to support right-to-left languages (text is in English for now)

## Tech stack

- [Expo](https://expo.dev) SDK 58 and React Native 0.88
- [Expo Router](https://docs.expo.dev/router/introduction/) for file-based navigation
- TypeScript in strict mode
- React Context for login and cart state

## Requirements

- [Node.js](https://nodejs.org) 22.13 or later (an LTS version is recommended)
- One of these to run the app:
  - A phone with [Expo Go](https://expo.dev/go)
  - Xcode with an iOS simulator (Mac only)
  - Android Studio with an Android emulator

## Setup

```bash
git clone https://github.com/shafayethossai/ShopEase.git
cd ShopEase
npm install
npx expo start
```

Then scan the QR code with your phone, or press a key in the terminal:

| Key | Action |
| --- | --- |
| `i` | Open the iOS simulator |
| `a` | Open the Android emulator |
| `w` | Open in the browser |
| `r` | Reload the app |

### Test login

Login is a mock, so any valid email and any password with at least 8 characters will work. For example:

- Email: `test@example.com`
- Password: `password123`

The session is kept in memory, so restarting the app logs you out and clears the cart.

## Project structure

```
src/
  app/          Routes and navigation (Expo Router)
    (auth)/     Login, signup, forgot password
    (app)/      Pages available after login
      (tabs)/   Bottom tab pages
      product/  Product details
  screens/      The UI of each page
  components/   Reusable UI components
  context/      Login and cart state
  hooks/        Shared hooks for forms, data loading and theme
  services/     Mock API calls
  types/        TypeScript types
  utils/        Formatting, validation and cart helpers
  constants/    Theme and categories
```

To read the code, start with `src/app/_layout.tsx`. It wraps the whole app and decides whether to show the login pages or the main app.

## Useful commands

| Command | Description |
| --- | --- |
| `npx expo start` | Start the development server |
| `npx expo start -c` | Start with a cleared cache |
| `npx tsc --noEmit` | Check TypeScript types |
| `npx expo install <package>` | Add a package that matches the Expo SDK |

## Connecting a backend

API calls are kept in `src/services/`. Replace the mock code in `auth-service.ts`, `product-service.ts` and `order-service.ts` with real requests, keeping the same function names and types so the screens need few changes. A real backend will also need secure session storage.

## License

Released under the [MIT License](LICENSE).
