# Design System

This file defines the initial design direction and UI kit for backroom.

The goal is not to create a polished brand system before the MVP exists. The goal is to make the first coded app feel consistent, clear, calm, and easy to maintain while serving the first tiny office / podcast studio use case.

A static visual preview lives at `design-system-preview.html`. Treat it as a review artifact and consistency guardrail, not a final brand contract. After the real app exists, update the preview to reflect the actual shared components and tokens.

## Design Principles

- **Plain before polished:** The interface should make the next step obvious before adding decoration.
- **Warm and local:** The product should feel practical, human, and grounded, not like enterprise facility software.
- **Low-pressure:** Avoid loud urgency except for real errors, conflicts, or destructive actions.
- **Guided:** Explain what will happen next, especially around Pending approval, Booked, payment status, and WhatsApp contact.
- **Reusable first:** Public and admin screens should use the same tokens, components, and interaction patterns.
- **Accessible by default:** Do not rely on color alone. Use visible focus states, readable type, and touch-friendly controls.

## Visual Direction

backroom should feel like a calm back office for a useful neighborhood space.

Use:

- Warm neutral backgrounds
- Clear dark text
- Muted borders
- Deep green primary actions
- Terracotta or amber accents used sparingly
- Simple cards, forms, and badges
- Friendly but direct copy

Avoid:

- Cold enterprise SaaS blue as the main personality
- Heavy gradients
- Overly playful illustrations
- Dense analytics-dashboard styling
- Glassmorphism or decorative effects that make information harder to scan
- Status colors without text labels

## Typography

Use a readable sans-serif stack for the MVP. Prefer system fonts until there is a strong reason to add a custom font.

Recommended stack:

```css
font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
```

Type scale:

- Page title: 36px / 40px, weight 700
- Section title: 28px / 34px, weight 700
- Card title: 20px / 28px, weight 650 or 700
- Body: 16px / 24px, weight 400
- Body strong: 16px / 24px, weight 600
- Small: 14px / 20px, weight 400
- Small strong: 14px / 20px, weight 600
- Micro / badge: 12px / 16px, weight 600

Rules:

- Use sentence case for headings and labels.
- Keep paragraphs short, especially in renter-facing guidance.
- Use bold text for important values such as date, price, and status.
- Avoid all-caps except short technical tokens if needed.
- Use tabular numbers for calendar dates, prices, and dashboard counts where supported.

## Color Tokens

Initial palette:

| Token | Hex | Use |
| --- | --- | --- |
| `background` | `#F7F2EA` | App canvas |
| `surface` | `#FFFDF8` | Cards, panels, inputs |
| `surface-muted` | `#F0E7DA` | Secondary panels and subtle blocks |
| `border` | `#DDD2C2` | Default borders |
| `border-strong` | `#C7B9A7` | Emphasized borders and dividers |
| `text` | `#241F1A` | Primary text |
| `text-muted` | `#6E6256` | Secondary text |
| `text-subtle` | `#958777` | Metadata and helper text |
| `primary` | `#2F5D50` | Primary actions, selected states |
| `primary-hover` | `#25493F` | Primary hover |
| `primary-subtle` | `#E6F0EA` | Primary soft background |
| `on-primary` | `#FFFFFF` | Text on primary buttons and filled primary actions |
| `on-destructive` | `#FFFFFF` | Text on destructive buttons |
| `on-whatsapp` | `#FFFFFF` | Text on WhatsApp buttons |
| `accent` | `#C67A3A` | Warm accent, highlights |
| `focus` | `#1D6F61` | Focus rings |
| `danger` | `#B42318` | Destructive actions and errors |
| `danger-subtle` | `#FDECEC` | Error backgrounds |
| `success` | `#2F7D57` | Success states |
| `success-subtle` | `#E8F5EE` | Success backgrounds |
| `warning` | `#B7791F` | Pending, unpaid, caution |
| `warning-subtle` | `#FFF3D6` | Warning backgrounds |
| `info` | `#2563EB` | Informational highlights |
| `info-subtle` | `#EAF1FF` | Informational backgrounds |

Status color mapping:

- Available: `success` text on `success-subtle`
- Pending approval / Pending request: `warning` text on `warning-subtle`
- Booked: `primary` text on `primary-subtle`
- Not approved: `danger` text on `danger-subtle`
- Canceled: `text-muted` text on `surface-muted`
- Unavailable / Blocked: `text-muted` text on `surface-muted`
- Paid: `success` text on `success-subtle`
- Unpaid: `warning` text on `warning-subtle`

Calendar days and status badges must include readable labels or icons in addition to color.

## Spacing And Layout

Use a 4px spacing scale.

Core values:

- `1`: 4px
- `2`: 8px
- `3`: 12px
- `4`: 16px
- `5`: 20px
- `6`: 24px
- `8`: 32px
- `10`: 40px
- `12`: 48px
- `16`: 64px

Layout rules:

- Mobile page gutter: 16px
- Tablet page gutter: 24px
- Desktop page gutter: 32px
- Main content max width: 1120px
- Reading content max width: 720px
- Form max width: 640px
- Card padding: 16px mobile, 20px default, 24px for larger summary cards
- Section spacing: 32px to 48px
- Field spacing inside forms: 16px
- Button groups: 8px to 12px

Use `rounded-xl` as the default radius for cards, inputs, and buttons. Use `rounded-full` only for pills and badges.

## Buttons

Use one shared `Button` component with variants and sizes.

Variants:

- Primary: main action on a screen, such as Request booking, Accept request, Save changes. Uses `on-primary` white text on the `primary` background.
- Secondary: supportive action, such as View guide, Copy message, Open booking.
- Ghost: low-emphasis navigation or optional action.
- Destructive: reject, cancel, delete, or irreversible actions.
- WhatsApp: direct contact action that clearly opens WhatsApp.

Sizes:

- Default: 44px minimum height
- Small: 36px minimum height for dense admin tables or card actions
- Large: 48px minimum height for primary mobile actions

Rules:

- One primary action per screen section when possible.
- Button labels should be verbs: Request booking, Save guide, Copy message, Contact host.
- Destructive buttons should not be visually primary unless the screen is specifically confirming that action.
- All buttons need visible focus rings and disabled states.
- Loading buttons should preserve width and show simple text such as Saving... or Sending...

## Inputs

Use shared inputs for text, textarea, select, date display, checkbox, and segmented choice where needed.

Base style:

- Surface background
- 1px border
- 44px minimum height
- 12px horizontal padding
- 14px to 16px text
- `rounded-xl`
- Clear focus ring using `focus`

Field anatomy:

- Label
- Optional helper text
- Control
- Optional error text

Rules:

- Required fields should be obvious in copy, not only with an asterisk.
- Inline errors should say what to fix: Add a valid email, Choose an available date.
- Disabled fields should explain why when the reason is not obvious.
- For the MVP booking request form, avoid unnecessary fields. Name, contact, date, and offer should be shown as prefilled summary fields, with only optional note as renter input.

## Cards

Use cards as quiet containers, not decorative tiles.

On mobile, prefer flat list sections with dividers instead of bordered cards. Use `SectionList`, `SectionListItem`, `ListRow`, and `ContentSection` for renter-facing summary content. Keep bordered cards from `lg` breakpoint upward.

Card types:

- Summary card: key facts such as date, price, status, and contact path.
- Action card: short explanation plus one or two actions.
- Guide card: readable instruction sections.
- Admin record card: booking or request overview.
- Alert card: conflict, error, or success context.

Base style (desktop):

- `surface` background
- `border` border
- `rounded-xl`
- 16px to 24px padding
- Minimal shadow or no shadow

Mobile list style:

- No outer border, radius, or shadow on summary sections
- `divide-y` with `border` color between rows
- Fixed-width media slot on the left (icon or avatar), text block on the right
- Bold title with muted description below
- Vertical padding around 20px per row

Rules:

- Put the most important status and date near the top.
- On mobile, use horizontal dividers between related facts instead of stacking separate cards.
- On desktop, cards can still group related facts with spacing and headings.
- Avoid cards inside cards unless the nested card is a distinct status or alert.
- Admin cards can be denser than public cards, but should still use the same system.

## List Sections

Use list sections for scannable mobile content such as space facts, guide highlights, and availability rows.

Components:

- `SectionList`: vertical stack with dividers on mobile; can switch to grid on larger breakpoints
- `SectionListItem`: one row or panel; gains card styling from `lg` when used in a grid
- `ListRow`: icon or media on the left, bold title and muted description on the right
- `ContentSection`: section title and description with list or card content inside
- `SectionDivider`: standalone horizontal rule when needed outside a list

Rules:

- Keep the media column at 48px and vertically align it with the text block.
- Use sentence-case titles and short supporting descriptions.
- Reserve icons for quick scanning; do not rely on icon color alone for meaning.
- Desktop layouts may keep simpler text blocks inside cards when icons add noise.

## Badges

Use one shared `Badge` component for status labels.

Badge rules:

- Always include text.
- Use sentence case labels exactly as defined in product specs.
- Use small, high-contrast text.
- Keep badges compact, but not tiny.
- Do not use badge color as the only meaning.

Initial badge variants:

- `available`
- `pending`
- `booked`
- `notApproved`
- `canceled`
- `unavailable`
- `blocked`
- `paid`
- `unpaid`

## Forms

Forms should feel guided and low-friction.

Rules:

- Start with a short explanation of what the form does.
- Group related fields under plain section labels.
- Show prefilled booking facts as a summary before the final action.
- Keep primary submit buttons at the end of the form.
- On mobile, primary submit actions should be easy to reach and at least 44px tall.
- Use inline validation near the field.
- Show a form-level error only when the whole submission failed.
- After success, take the user to a confirmation or status page instead of leaving them in the filled form.

Admin forms can be denser, but should still explain consequences for important actions such as accepting a booking with competing pending requests.

## Empty States

Empty states should reduce uncertainty and offer the next useful action.

Structure:

- Short title
- One sentence explaining what is empty
- One primary or secondary action if there is a useful next step

Examples:

- No pending requests: "No pending requests right now. New booking requests will appear here."
- No booking history: "No past bookings yet. Approved, canceled, and not approved requests will appear here."
- No guide sections: "No guide sections yet. Add the first section so renters know how to use the space."

Avoid empty states that sound like errors when nothing is wrong.

## Success States

Success states should confirm what happened and show the next step.

Examples:

- Booking request created: confirm the request is Pending approval and link to the status page.
- Booking accepted: show Booked, provide Copy WhatsApp message, and show payment status separately.
- Guide saved: confirm the guide is updated and provide a way to preview it.
- Payment marked paid: confirm payment status changed to Paid.

Use `success-subtle` backgrounds and concise copy. Do not over-celebrate operational actions.

## Error States

Error states should be calm, specific, and recoverable.

Rules:

- Explain what failed in plain language.
- Tell the user what they can do next.
- Preserve entered form data whenever possible.
- Offer WhatsApp contact when a renter-facing error blocks progress.
- Use destructive styling only for the error container or destructive action, not the whole page.

Examples:

- Date became unavailable: "This date is no longer available. Choose another date or contact the host."
- Save failed: "We could not save this yet. Check your connection and try again."
- Magic link expired: "This link expired. Request a new sign-in link."
- Booking conflict: "This date already has a booked or blocked entry. Choose another date or review the existing booking."

## Public Screen Pattern

Public/renter-facing screens should be spacious and reassuring.

Recommended structure:

1. Space summary: name, public location, short description, price.
2. Availability or current booking status.
3. Clear next action.
4. Guide/help content.
5. WhatsApp contact path.

Use private address and sensitive access details only in approved booking contexts.

## Admin Screen Pattern

Admin screens should prioritize fast scanning.

Recommended structure:

1. Page title with the main action.
2. Status summary cards.
3. Pending or urgent work.
4. Calendar or list.
5. History and secondary tools.

Admin UI should keep booking status, availability status, and payment status visibly separate.

## Initial Component Kit

Build these reusable components before duplicating UI inside screens:

- `Button`
- `Input`
- `Textarea`
- `Select`
- `Checkbox`
- `FormField`
- `Card`
- `SectionList`
- `SectionListItem`
- `ListRow`
- `ContentSection`
- `Badge`
- `Alert`
- `EmptyState`
- `StatusSummary`
- `PriceDisplay`
- `DateDisplay`
- `WhatsAppButton`
- `BookingStatusBadge`
- `PaymentStatusBadge`
- `AvailabilityBadge`

The implementation can use Tailwind CSS classes and local components first. If a third-party primitive library is added later, keep the public component API small so screens do not depend directly on low-level UI-library details.

## Implementation Notes

- Define colors as CSS variables, then map them into Tailwind tokens.
- Keep component variants centralized instead of repeating class strings across screens.
- Prefer semantic HTML elements before custom interaction components.
- Use accessible names for icon-only controls, though icon-only controls should be rare in the MVP.
- Keep mobile layouts useful first. The operator and renters may use the app from a phone.
- Use the same status labels in code, UI, and docs.

## Open Design Questions

- Whether to add a custom font later.

Resolved for MVP:

- The first UI kit should use local Tailwind components only.
- The first app interface language should be Spanish.
