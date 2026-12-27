# Feature Inventory

## Implemented customer-facing functionality

| Feature | Route | Behavior | Status |
|---|---|---|---|
| Restaurant landing page | `/` | English/Bengali display, restaurant details, navigation actions | Implemented locally |
| Language switch | Global header | Switches English and Bengali text | Implemented in React state |
| Table booking form | `/book` | Collects name, date, and time; submits to API | Implemented |
| Food ordering form | `/order` | Multiple items, quantities, phone, optional email, and address fields | Implemented |
| Menu page | `/menu` | Displays menu descriptions, specialties, prices, and images | Implemented |
| Login placeholder | `/login` | Email/password form only; intentionally not authenticated | Not implemented |
| Admin order placeholder | `/admin/orders` | Static table component receiving an empty order array | Not implemented / incomplete |
| Owner dashboard | `/owner` | Password gate, order/booking lists, status and amount updates | Implemented only locally |

## Order functionality

- Add or remove ordered items.
- Increase/decrease quantity and enforce quantity minimum 1 in the UI.
- Submit customer name, phone, email, postcode, village, and landmark.
- Create pending order with server-generated ID and timestamp.
- List orders.
- Update order status and amount.

**Not available:** payment, checkout, order confirmation notifications, order cancellation, delivery assignment, delivery tracking, inventory, taxes, discounts, or receipt generation.

## Booking functionality

- Submit name, date, and time.
- Create pending booking with server-generated ID and timestamp.
- List bookings.
- Update booking status and amount.

**Not available:** availability checking, double-booking prevention, table capacity, deposits, booking cancellation, reminders, or calendar integration.

## Owner/admin functionality

- Owner password authentication in the React bundle.
- Datewise order summary based on entered amounts.
- Order status options: Pending, Preparing, Completed, Out for Delivery, Delivered, Payment Done.
- Booking status options: Pending, Completed, Cancelled, No Show.
- Logout clears local React authentication state.

**Not available:** server-side login, role management, audit logs, sessions, MFA, account recovery, or multi-user authorization.

## Localization

- English/Bengali state switch.
- Localized landing, booking, and ordering labels.
- Localized menu content and partially localized dashboard/order text.

**Not available:** language persistence, translation management, RTL review, currency localization standards, or full localization of every page.

## External dependencies

- Unsplash images for food and landing-page media.
- Local browser dependency on `http://localhost:5000`.
