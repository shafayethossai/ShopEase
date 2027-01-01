# ShopEase: project handoff

Read this first. It describes the project well enough to start work without reading every file. Open only the files your task touches, and trust the code over this file if they disagree.

**Last updated:** 2027-01-01, at commit `df2a7c4`

## Summary

ShopEase is a mobile shopping app (Expo / React Native) for iOS, Android and web. The front end is complete for a first version. **There is no backend**: login, products and orders are mocks.

- Local folder: `/Users/shafa/shopease-mobile`
- GitHub: https://github.com/shafayethossai/ShopEase (branch `main`)
- General agent rules: `AGENTS.md`. Setup for people: `README.md`.

## Stack

- Expo SDK 58, React Native 0.88, React 19.3, TypeScript (strict)
- Expo Router with typed routes, and React Compiler enabled
- Plain `StyleSheet` styling, React Context for state. No UI, state or data-fetching library.
- Import alias: `@/*` is `src/*`
- Native folders (`ios/`, `android/`) are generated and not committed. The app runs in Expo Go.

## Decisions made by the owner

- Navigation after login is a **bottom tab bar only**, with no sidebar.
- Text is **English only for now**, but layouts must work right to left for Arabic and Kurdish. Use `marginStart`/`paddingEnd` and similar, never left/right.
- The Expo starter demo was removed on purpose. Do not bring it back.
- For new screens or larger features, outline a short plan and clarify edge cases before editing.
- Every screen that loads data needs loading, empty and error states.
- Forms need safe areas and keyboard handling.
- API calls need explicit request and response types.
- The future backend is expected to be in Go, split into handlers, services and repositories.

## Startup and routing

`package.json` main is `expo-router/entry`, which loads `src/app/_layout.tsx`. There is no `App.js`.

```
src/app/
  _layout.tsx             ThemeProvider > AuthProvider > Stack.Protected login guard
  (auth)/                 logged out only
    _layout.tsx           Stack, no headers, anchor is login
    login.tsx             /login
    signup.tsx            /signup
    forgot-password.tsx   /forgot-password
  (app)/                  logged in only
    _layout.tsx           CartProvider > Stack, anchor is (tabs)
    (tabs)/
      _layout.tsx         bottom bar (expo-router/js-tabs), cart badge
      index.tsx           /            Home
      categories.tsx      /categories  optional ?category=<CategoryId>
      cart.tsx            /cart
      orders.tsx          /orders
      profile.tsx         /profile
    product/[id].tsx      /product/p1
```

Setting or clearing the user in `AuthProvider` is what switches between `(auth)` and `(app)`. Login and logout code does not navigate.

## Folders

Usual flow: `app` (route) > `screens` (UI) > `hooks` / `context` > `services`.

| Folder | Contents |
| --- | --- |
| `src/app/` | Routes only. Route files read params or context and render a screen. |
| `src/screens/<area>/` | Screen UI plus components used only by that screen |
| `src/components/` | `themed-text`, `themed-view`, `product-card`, `product-grid`, `product-tile` |
| `src/components/ui/` | `button`, `text-field`, `icon`, `state-message`, `query-view`, `quantity-stepper` |
| `src/context/` | `auth-context` (`useAuth`), `cart-context` (`useCart`) |
| `src/hooks/` | `use-form`, `use-query`, `use-theme`, `use-color-scheme` |
| `src/services/` | `auth-service`, `product-service`, `order-service`, `mock-data`, `mock-request` |
| `src/types/` | `auth`, `product`, `order` |
| `src/utils/` | `validation`, `format` (price, date, item count), `cart` (totals) |
| `src/constants/` | `theme` (Colors, Spacing, Radius, widths), `categories` |

## Patterns to follow

- **Loading data:** `const query = useQuery(load)`, then `<QueryView query={query}>{(data) => ...}</QueryView>`. `QueryView` handles loading and errors; the screen handles empty with `StateMessage`. `load` must be a module function or wrapped in `useCallback`. Data reloads whenever the screen gains focus.
- **Forms:** `useForm({ initialValues, validate, onSubmit })`, then `<TextField {...form.field('email')} />`. Validators in `utils/validation.ts` return an error message or `undefined`.
- **Colours:** use `useTheme()` or the `themeColor` prop, never fixed colours. Add new colours to both `light` and `dark` in `constants/theme.ts`.
- **Icons:** add new ones to the map in `components/ui/icon.tsx` (SF Symbols on iOS, Material Symbols on Android and web).
- **Files:** kebab-case names, named exports for components, default exports only for routes, styles at the bottom of the file.
- **New page:** add `screens/<area>/<name>-screen.tsx`, then a small route file in `app/`.

## How the mocks behave

- Login accepts any valid email with a password of 8 or more characters. The password is not checked against anything. The user ID is the lowercase email, and after login the name is the part before `@`.
- The session and cart are in memory. Logging out clears the cart, and restarting the app clears everything.
- New orders are kept per user in memory, numbered from `SE-1003`. Two sample orders are shown to every user.
- Forgot password shows a confirmation but sends nothing.
- There are 8 products in 4 categories: `electronics`, `fashion`, `home` (shown as "Living") and `sports`.
- Products have an icon instead of a photo. `ProductTile` is the place to add real images.
- Each mock request takes 500 ms (`mock-request.ts`).

## Known pitfalls

- **Content hidden under the header on iOS 26+:** SDK 58 `Stack` headers are see-through there. Add `contentInsetAdjustmentBehavior="automatic"` to the screen's main `ScrollView` or `FlatList`, as in `product-screen.tsx`. Tab screens have a solid header and do not need it.
- **Do not change `useQuery` to `useFocusEffect`:** it left Home loading forever after logging out and in again.
- **`Stack.Protected` `redirectTo`** takes a route name such as `(auth)`. Links such as `/login` are deprecated.
- **The "Living" label is deliberate:** naming the category "Home" clashed with the Home tab.
- **Type errors on new routes:** route types are generated, so run `npx expo start` once after adding or renaming a route.
- **`CI=1 npx expo start` does not watch files,** so it keeps serving old code.
- **Simulator shows an old version:** run `xcrun simctl terminate booted host.exp.Exponent`, then press `i` again.
- **No on-screen keyboard in the simulator:** press `Cmd + K`.
- **Never run `npm run reset-project`:** it moves or deletes `src/`.

## Checks

```bash
npx tsc --noEmit                                              # types
npx expo export --platform ios --output-dir /tmp/shopease-ios # bundle builds
```

What has been checked so far:

- Types pass, and the iOS and Android bundles build.
- The full flow passed in headless Chrome at phone size: signup, login, forgot password, search, cart, order, logout, and a second user logging in.
- Product details was checked on an iPhone simulator. The owner has also run the app on iOS and Android.
- There are **no automated tests**, and **ESLint is not installed**.

## Open items

- Decide on the license. `LICENSE` is the Expo template's MIT file and names Expo as copyright holder. The owner has been asked to choose between MIT with their own name added, and all rights reserved.
- The owner reported that typing on the iOS login page entered nothing. It looked like the simulator's keyboard setting, but this was not confirmed.
- The app icon and splash image are still Expo's defaults, and the app is named `shopease-mobile` in `app.json`.
- Unused template images remain in `assets/images` (`react-logo*`, `expo-badge*`, `expo-logo`, `logo-glow`, `tutorial-web`, `tabIcons/`).
- `.gitignore` covers `.env*.local` but not plain `.env`. Fix this before adding secrets.

## Possible next steps

Suggestions only; the owner has not chosen any of these yet.

1. Connect a backend: replace the code inside `src/services/` and keep the function names and types.
2. Save the session securely, for example with `expo-secure-store`, and restore it at startup.
3. Use real product images.
4. Add Arabic and Kurdish translations with a language switcher.
5. Add checkout details such as address and payment, and an order details page.
6. Add ESLint and tests.

## Keeping this file useful

After each piece of work, update the date, commit, decisions, pitfalls and open items. Edit outdated lines instead of adding a log at the end.
