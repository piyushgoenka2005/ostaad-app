# Ostaad Vendor App — Technical Iteration Log

This file records the implementation history of the Ostaad Vendor mobile application (React Native + Expo + NativeWind). Every future edit must append a new entry using the same structure:

## Last update

## Expected change and Functioning

## Edits made

The log is append-only. Existing entries describe what was actually implemented in this repository. All `Last update` and commit timestamps use IST (`YYYY-MM-DD HH:MM IST`).

> **Shared Backend & Database Context (from `OSTAAD_ITERATION_LOG.md`)**
> - **Platform**: Cloudflare Workers (OpenNext) + Cloudflare D1 (`ostaad-db`, ID `8363bc75-2f49-4b6...`) powering `ostaad.shop` and `vendors.ostaad.shop`.
> - **Key D1 Tables**: `users` (`role = "vendor"`), `vendors`, `categories`, `products`, `rfq_requests`, `rfq_quotes`, and `notifications`.
> - **Key Existing Endpoints**: `/api/vendors/register`, `/api/vendors/me`, `/api/vendors/products`, `/api/categories`, `/api/rfq` (`scope=vendor`), `/api/rfq/[id]/quotes` (live competing quotation updates), and `/api/notifications`.
> - **Current App Persistence**: All vendor onboarding and catalogue data currently persists locally in `AsyncStorage` and exposes `EXPO_PUBLIC_API_URL` hooks in `src/services/api.ts`, `src/services/vendor.ts`, and `src/services/catalogue.ts` for wiring to the Cloudflare backend.

---

## Iteration 1 — Expo SDK 58, Expo Router & NativeWind v4 Project Foundation

### Last update

`2026-12-06 18:26 IST` · Local workspace setup — `Initialize Ostaad Expo Router + TypeScript + NativeWind v4 codebase`

### Expected change and Functioning

Establish a clean, production-ready React Native + Expo frontend codebase for the Ostaad Vendor app with file-based routing, NativeWind v4 styling, ESLint, strict TypeScript configuration, and a placeholder HTTP client ready to connect to Ostaad's Cloudflare backend later.

### Edits made

- Initialized Expo SDK 58 (`expo ~58.1.1`, `react 19.3.0`, `react-native 0.88.1`) with Expo Router (`src/app/`) and TypeScript (`~6.0.3`).
- Installed and configured NativeWind (`^4.2.7`) with Tailwind CSS (`^3.4.17`), `babel.config.js` (`jsxImportSource: "nativewind"`), `metro.config.js` (`withNativeWind`), `tailwind.config.js`, `nativewind-env.d.ts`, `src/global.css`, and `src/types/css.d.ts`.
- Configured `package.json` (`name: "ostaad"`, added `"typecheck": "tsc --noEmit"`), `app.json` (`name: "Ostaad"`, `slug: "ostaad"`, `scheme: "ostaad"`), `eslint.config.js`, and `.gitignore` (`.env` and `.env*.local`).
- Created `.env.example`, `src/constants/env.ts` (`EXPO_PUBLIC_API_URL`), and `src/services/api.ts` (`apiRequest`, `ApiError`) as the shared Cloudflare API client entry point.
- Removed starter template demo screens, components, and tutorial assets, leaving clean `src/app/_layout.tsx` and `src/app/index.tsx` files.
- Verified `npx tsc --noEmit`, `npx expo lint`, and `npx expo export --platform web` passed cleanly.

---

## Iteration 2 — Phase 1 Vendor Sign-up Flow (6 Screens & Geotagged Shop Selfie)

### Last update

`2026-12-06 20:02 IST` · Local workspace — `Implement 6-screen vendor sign-up UI with geotagged shop selfie`

### Expected change and Functioning

Implement the complete 6-screen Ostaad Vendor sign-up flow using the warm cream (`#FAF8F4`), deep navy (`#1B3147`), terracotta (`#B55B33`), and sage green (`#E6F0DF` / `#3A6B35`) editorial design system:

1. **Welcome**: `Continue with Google` UI button navigating directly to phone entry.
2. **Verify Phone**: Mobile number entry with country code selector (`+91` default) and no OTP flow for now.
3. **Permissions**: Camera, Location, and Notifications permission cards with consent checkbox and real OS permission requests.
4. **Shop Selfie**: Live front/back `CameraView` capturing a geotagged shopkeeper selfie with real GPS coordinates and reverse geocoding.
5. **Confirm Shop Location**: OpenStreetMap preview with pin marker, GPS status pill (`Refresh` / `Fetch GPS`), PIN code, area, and shop name.
6. **Sign-up Complete**: Same visual structure as the review screen without any admin verification or pending review state—immediately marks the shop `Signed up · Active` and tracks sign-up time.

### Edits made

- Installed `expo-camera`, `expo-location`, `expo-notifications`, `@react-native-async-storage/async-storage`, `lucide-react-native`, and `react-native-svg`.
- Configured `expo-camera` and `expo-location` native permission plugins and light theme defaults in `app.json`.
- Generated and saved the storefront hero image (`assets/images/welcome-shop.jpg`).
- Added shared UI and state infrastructure:
  - `src/constants/colors.ts` and custom color tokens in `tailwind.config.js`.
  - `src/types/vendor.ts`, `src/services/location.ts`, `src/services/vendor.ts`, and `src/context/VendorSignupContext.tsx`.
  - `src/components/OstaadLogo.tsx`, `src/components/StepHeader.tsx`, `src/components/PrimaryButton.tsx`, and `src/components/ShopMapPreview.tsx`.
- Implemented all 6 screens:
  - `src/app/index.tsx` (Welcome)
  - `src/app/verify-phone.tsx` (Phone entry without OTP)
  - `src/app/permissions.tsx` (Camera, Location, Notifications + consent checkbox)
  - `src/app/shop-selfie.tsx` (`CameraView` + geotagging + retake/confirm preview)
  - `src/app/shop-location.tsx` (Map preview + GPS status + location details)
  - `src/app/signup-complete.tsx` (`You're signed up!`, `Signed up · Active`, tracked sign-up duration)
- Verified `npx tsc --noEmit`, `npx expo lint`, and `npx expo export --platform web` passed.

---

## Iteration 3 — Fix NativeWind Web ColorScheme Crash, Web Geocoding & Notifications Bundling

### Last update

`2026-12-06 20:14 IST` · Local workspace — `Fix NativeWind web darkMode error, web geocoding warning, and SPA web output`

### Expected change and Functioning

Eliminate runtime errors and deprecation warnings observed during `npx expo start -c` on web, and stop redundant SSR double-bundling during web development navigation.

### Edits made

- `tailwind.config.js`: Added `darkMode: 'class'` to resolve NativeWind's `Cannot manually set color scheme, as dark mode is type 'media'` web runtime crash.
- `src/services/location.ts`: Added OpenStreetMap Nominatim reverse geocoding when `Platform.OS === 'web'` while keeping `Location.reverseGeocodeAsync` on iOS/Android, removing the SDK 49+ web geocoding warning.
- `src/services/notifications.ts` & `src/services/notifications.web.ts`: Split notification permission handling by platform so `expo-notifications` is not bundled on web (using browser `Notification` API on web instead).
- `src/app/permissions.tsx`: Switched to `@/services/notifications`.
- `app.json`: Changed `web.output` from `"static"` to `"single"` so web runs as a client-side SPA without redundant SSR `render.js` route bundling.
- Verified `npx tsc --noEmit`, `npx expo lint`, and `npx expo export --platform web` passed with zero `expo-notifications` warnings.

---

## Iteration 4 — Phase 2 Catalogue Setup UI (6 Screens) & Starter Vendor Profile Hub

### Last update

`2026-12-07 11:08 IST` · Approved plan `catalogue_setup_plan.md` — `Implement 6-screen shop catalogue setup flow and starter vendor profile`

### Expected change and Functioning

Build the 6-screen **Choosing Products to Sell** catalogue setup flow linked from the Phase 1 sign-up completion screen:

1. **Add Products**: Intro screen with materials hero illustration and 3 value highlights (`Pick from 100+ materials`, `Add the brands you stock`, `Start getting price requests`).
2. **Browse Categories**: 2-column selectable grid of 6 core building material categories (`Cement`, `TMT Bars`, `Bricks`, `Sand & Aggregates`, `Paints`, `Pipes & Fittings`).
3. **Select Products**: Collapsible per-category accordions showing live product counts and multi-select material SKUs.
4. **Add Brands**: Live searchable brand checklist scoped to the selected categories.
5. **Review Selection**: Category summary cards (`N products · M brands`), `+ Add more categories` navigation, and `Create catalogue` persistence.
6. **Catalogue Ready**: Confirmation screen displaying added counts, active shop summary card, and **`Go to vendor profile`** CTA (instead of upfront price management, since pricing is quoted dynamically per incoming enquiry).

### Edits made

- Generated warm editorial illustrations in `assets/images/catalogue/` (`hero-materials.jpg`, `cement.jpg`, `tmt-bars.jpg`, `bricks.jpg`, `sand-aggregates.jpg`, `paints.jpg`, `pipes-fittings.jpg`) and mapped them in `src/constants/catalogueImages.ts`.
- Added catalogue data, types, storage, and context:
  - `src/types/catalogue.ts`, `src/data/catalogue.ts`, `src/services/catalogue.ts` (`AsyncStorage` + `/vendors/catalogue` sync hook), and `src/context/CatalogueContext.tsx`.
- Added `src/components/Checkbox.tsx`.
- Implemented all 6 catalogue screens and the starter profile destination:
  - `src/app/catalogue/index.tsx`
  - `src/app/catalogue/categories.tsx`
  - `src/app/catalogue/products.tsx`
  - `src/app/catalogue/brands.tsx`
  - `src/app/catalogue/review.tsx`
  - `src/app/catalogue/ready.tsx`
  - `src/app/vendor-profile.tsx`
- Updated `src/app/_layout.tsx` (`CatalogueProvider`), updated `src/app/signup-complete.tsx` (`Choose products you sell` -> `/catalogue`), and regenerated `.expo/types/router.d.ts` via `npx expo customize tsconfig.json`.
- Verified `npx tsc --noEmit` and `npx expo lint` passed (0 errors).

---

## Iteration 5 — Unlock PIN Code & Area Fields (Auto-Fetched & Editable) + App Iteration Log

### Last update

`2026-12-07 11:22 IST` · Local workspace — `Make GPS-fetched PIN code and Area editable on shop location screen and initialize app iteration log`

### Expected change and Functioning

Keep `PIN code` and `Area` auto-fetched from the geotagged selfie GPS on Screen 05 (`Confirm your shop location`), while allowing the vendor to edit both fields freely alongside `Shop name` before saving. Also establish `OSTAAD_APP_ITERATION_LOG.md` mirroring `OSTAAD_ITERATION_LOG.md`'s append-only format.

### Edits made

- `src/app/shop-location.tsx`:
  - Replaced the locked read-only `PIN code` and `Area` display boxes (`Lock` icon + `bg-sand/70`) with editable white `TextInput` fields pre-filled from geotagged GPS (`draft.pincode` and `draft.area`).
  - Updated `handleRefreshGps` so tapping `Refresh` / `Fetch GPS` updates both `pincode` and `area` inputs with freshly geocoded values.
  - Restored full validation for `pincode` (6 digits), `area` (min 2 chars), and `shopName` (min 2 chars), passing edited values synchronously into `finalizeSignup(...)`.
- `src/context/VendorSignupContext.tsx`:
  - Updated `finalizeSignup` to accept `{ pincode, area, shopName }` overrides so edited values on submit are always persisted synchronously.
- `OSTAAD_APP_ITERATION_LOG.md`:
  - Created the dedicated mobile app iteration log following the exact structure of `OSTAAD_ITERATION_LOG.md` and documented Iterations 1–5 plus Cloudflare backend integration notes.

---

## Iteration 6 — Official OSTAAD Logo Integration & Shop Account, Verification & Settings (6 Screens + Bottom Tabs)

### Last update

`2026-12-07 13:45 IST` · Approved plan `account_verification_settings_plan.md` — `Apply official OSTAAD puzzle-house logo everywhere and implement 6-screen Shop Account, Verification, Documents, Settings, Privacy, and Menu UI`

### Expected change and Functioning

Replace the placeholder outline brand icon everywhere with the official OSTAAD puzzle-house logo (`ostaad-logo.png`, launcher icon, splash icon, and favicon), introduce the 4-tab main vendor navigation shell (`Home`, `Products`, `Inquiries`, `Account`), and implement the 6-screen Shop Account, Verification & Settings flow:

1. **Shop Account (`(tabs)/account`)**: OSTAAD header + bell, shop summary card, and navigation rows for Verification & KYC, Shop details & documents, Settings, and Data & privacy.
2. **Verification & KYC (`account/verification`)**: Non-blocking active/verified shop status card, checklist for phone, location, owner ID (KYC), and shop photo, plus active date.
3. **Shop Documents (`account/documents`)**: GST Certificate, Shop Owner ID, and Business Proof cards plus `+ Upload New Document` using `expo-image-picker` (camera/gallery) persisted locally.
4. **App Settings (`account/settings`)**: Persisted toggles (`Price update reminders`, `Inquiry notifications`, `Offers & updates`) plus Language (`English` / `বাংলা` / `हिन्दी`) and Theme (`Light` / `System`) pickers.
5. **Data & Privacy (`account/data-privacy`)**: JSON data export via native Share sheet (`Download my data`), selective local reset (`Manage data`), and full account wipe (`Delete my account`).
6. **Account Menu (`account/menu`)**: Shop summary card, editable profile modal (`Edit profile`), `Change password` info, `Help & support`, `About OSTAAD`, and `Log out`.

### Edits made

- Installed `expo-image-picker` via `npx expo install`.
- Applied the official OSTAAD puzzle-house logo to `assets/images/ostaad-logo.png`, `icon.png`, `splash-icon.png`, `favicon.png`, and `android-icon-foreground.png`, updated `app.json` adaptiveIcon background to `#FAF8F4`, and updated `src/components/OstaadLogo.tsx`.
- Added `src/components/PageHeader.tsx`, `src/types/account.ts`, `src/services/account.ts`, and `src/context/AccountContext.tsx` (`AsyncStorage` persistence for documents and app settings).
- Added `saveVendorProfile` in `src/services/vendor.ts` and `updateProfileDetails` in `src/context/VendorSignupContext.tsx`.
- Created the 4-tab vendor navigation shell in `src/app/(tabs)/` (`_layout.tsx`, `home.tsx`, `products.tsx`, `inquiries.tsx`, `account.tsx`).
- Created all 5 account sub-screens in `src/app/account/` (`verification.tsx`, `documents.tsx`, `settings.tsx`, `data-privacy.tsx`, `menu.tsx`).
- Wired `AccountProvider` in `src/app/_layout.tsx`, updated `src/app/catalogue/ready.tsx` (`Go to vendor profile` -> `/(tabs)/account`), and redirected `src/app/vendor-profile.tsx` to `/(tabs)/account`.
- Regenerated typed routes and verified `npx tsc --noEmit` and `npx expo lint` passed with 0 errors.

---

## Iteration 7 — Fix Mobile Map Tile Block, Remove Mock Wording & Expand Ostaad Categories

### Last update

`2026-12-07 15:18 IST` · Local workspace — `Fix OpenStreetMap tile policy block, remove mock UI copy, and update categories to Ostaad's active supply catalog`

### Expected change and Functioning

1. **Fix "Access blocked" Map Tile Error on Mobile**: Replace `tile.openstreetmap.org` (which rejects mobile app requests without a registered tile policy user-agent and renders an "Access blocked" warning image) with Carto Voyager raster tiles + Esri World Street Map fallback + stylized offline grid fallback.
2. **Remove All "Mock" / Dev-Only Copy**: Ensure all vendor-facing screens (especially `Quotation Inquiries` and phone entry) read as live, production-ready copy.
3. **Update Catalogue Categories**: Remove `TMT Bars` and `Sand & Aggregates`, and add real Ostaad vendor categories including `Electricals`, `Pest Control`, `Tiles & Ceramics`, `Sanitaryware`, `Waterproofing`, `Plywood & Boards`, `Hardware & Fasteners`, and `Digital Locks & Security` alongside `Cement`, `Bricks & Blocks`, `Paints & Coatings`, and `Pipes & Fittings`.

### Edits made

- `src/components/ShopMapPreview.tsx`:
  - Switched raster map tiles from `tile.openstreetmap.org` to Carto Voyager (`basemaps.cartocdn.com/rastertiles/voyager/...`) with automatic Esri World Street Map fallback and custom `User-Agent` header on native platforms, eliminating the OpenStreetMap block graphic.
- `src/app/(tabs)/inquiries.tsx` & `src/app/verify-phone.tsx`:
  - Removed "Mock quotation enquiries" and "OTP verification is skipped" wording in favor of clean live vendor copy.
- `src/types/catalogue.ts`, `src/data/catalogue.ts`, `src/context/CatalogueContext.tsx`:
  - Removed `tmt_bars` and `sand_aggregates` (and pruned any stale saved IDs during hydration).
  - Expanded `MATERIAL_CATEGORIES`, `MATERIAL_PRODUCTS`, and `MATERIAL_BRANDS` to 12 core Ostaad categories: `Cement`, `Bricks & Blocks`, `Electricals`, `Pest Control`, `Paints & Coatings`, `Pipes & Fittings`, `Tiles & Ceramics`, `Sanitaryware`, `Waterproofing`, `Plywood & Boards`, `Hardware & Fasteners`, and `Digital Locks & Security`.
- `assets/images/catalogue/`, `src/constants/catalogueImages.ts`, `src/components/CategoryThumbnail.tsx`:
  - Updated `hero-materials.jpg` (without steel bars), added `electricals.jpg`, `pest-control.jpg`, `waterproofing.jpg`, `plywood-boards.jpg`, and `hardware-fasteners.jpg`, removed `tmt-bars.jpg` and `sand-aggregates.jpg`, and added crisp vector art fallbacks in `CategoryThumbnail` for `tiles_ceramics`, `sanitaryware`, and `digital_locks`.
- Updated `src/app/catalogue/categories.tsx`, `src/app/catalogue/review.tsx`, and `src/app/(tabs)/products.tsx` to use `<CategoryThumbnail />`.
- Verified `npx tsc --noEmit` and `npx expo lint` passed with 0 errors.

---

## Future update template

Copy this block and append it below the latest iteration. Do not rewrite previous entries. Include the IST time (`HH:MM IST`) immediately after the date.

## Iteration N — Short technical title

### Last update

`YYYY-MM-DD HH:MM IST` · Commit: `<commit-sha>` — `<commit-message>`

### Expected change and Functioning

Describe the requested behavior, layout goal, interaction model, and acceptance criteria.

### Edits made

- List each file changed.
- Describe structural, visual, interaction, responsive, accessibility, and data changes.
- Include verification performed.
- Record anything intentionally left unchanged.
