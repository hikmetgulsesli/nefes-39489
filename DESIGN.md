# Design System Strategy: Celestial Serenity

## 1. Overview & Creative North Star
**The Creative North Star: "The Digital Ether"**

This design system rejects the "boxy" constraints of traditional mobile apps. To facilitate deep relaxation and mindfulness, we are moving away from rigid, compartmentalized grids toward a fluid, ethereal experience. The system mimics the natural transition of the night sky—where elements don't "end," they simply phase into one another.

We achieve this high-end editorial feel through **Atmospheric Depth**. By utilizing wide negative space (breathing room), intentional asymmetry in layout, and overlapping "glass" surfaces, we create a UI that feels less like a tool and more like an environment. The goal is to lower the user's cognitive load before they even begin their first breathing exercise.

---

## 2. Colors & Atmospheric Depth

Our palette is rooted in the deep subconscious. We use dark, cool tones to lower heart rates and vibrant, glowing accents to guide focus.

### The "No-Line" Rule
**Lines create tension; transitions create peace.** Designers are strictly prohibited from using 1px solid borders to section off content. Boundaries must be defined through:
1.  **Tonal Shifts:** Placing a `surface-container-high` element against a `surface` background.
2.  **Luminous Glows:** Using the `primary` and `secondary` tokens as soft, blurred underlays to suggest containment.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers of semi-transparent silk.
*   **Base:** `surface` (#0b1326) - The foundation of the void.
*   **Sectioning:** Use `surface-container-low` for large structural areas.
*   **Interaction Hubs:** Use `surface-container-high` or `highest` for cards and interactive modules to bring them "closer" to the user.

### The "Glass & Gradient" Rule
To achieve a "Signature" look, apply `backdrop-blur` (16px–32px) to elements using `surface-variant` at 60% opacity. This "Glassmorphism" ensures that as the user scrolls, the background colors bleed through, maintaining a sense of holistic continuity.

### Signature Textures
Main CTA surfaces should not be flat. Use a linear gradient:
*   **From:** `primary` (#c0c1ff) 
*   **To:** `primary_container` (#8083ff) at a 135-degree angle.
This subtle luminosity mimics the way light catches on a curved surface, providing a "soul" to the interactive elements.

---

## 3. Typography: The Editorial Breath

We utilize a dual-font approach to balance character with extreme legibility.

*   **Display & Headlines (Manrope):** This geometric sans-serif serves as our "Voice." With its wide apertures and modern curves, use `display-lg` (3.5rem) for "Inhale/Exhale" prompts to create a bold, meditative focal point.
*   **Body & Labels (Inter):** The "Workhorse." Inter is used for all instructional and functional text. It provides the high-performance legibility required for users who may be viewing the screen with softened focus during relaxation.

**Intentional Scale:** We use a high-contrast scale. If a headline is `headline-lg`, the supporting text should jump down to `body-md`. This gap creates "white space" within the text itself, preventing the UI from feeling cluttered.

---

## 4. Elevation & Depth

We move away from the Material "Drop Shadow" in favor of **Luminous Elevation**.

*   **The Layering Principle:** Stack `surface-container-lowest` cards on top of `surface-container-low` sections. The difference is felt, not seen, creating a sophisticated, "quiet" depth.
*   **Ambient Shadows:** For floating action buttons or modal sheets, use a shadow with a blur radius of 40px, set to 8% opacity. The shadow color must be tinted with the `primary` token (#c0c1ff) rather than black, making the element look like it is emitting a soft glow rather than casting a heavy shadow.
*   **The "Ghost Border" Fallback:** If a container requires more definition (e.g., in high-glare environments), use the `outline-variant` token at **15% opacity**. It should be a whisper of a line, barely perceptible.

---

## 5. Components

### Primary Breathing Button
*   **Shape:** `full` (9999px) for a soft, pebble-like feel.
*   **Color:** Gradient from `primary` to `primary_container`.
*   **Interaction:** On press, the button should expand slightly with a `secondary` outer glow.

### Exercise Cards
*   **Styling:** No borders. Use `surface-container-highest` background.
*   **Spacing:** `xl` (1.5rem) internal padding. 
*   **Layout:** Use asymmetrical text placement (Title top-left, Duration bottom-right) to break the "template" feel.

### Selection Chips
*   **Default:** `surface-container-low` with `on-surface-variant` text.
*   **Selected:** `secondary_container` background with a `secondary` 10% opacity "Ghost Border."

### Input Fields
*   **Style:** Minimalist. No bounding box—only a `surface-container-highest` background with `lg` (1rem) roundedness.
*   **Focus State:** The background remains the same, but the `primary` accent color appears as a soft 2px blurred glow beneath the field.

### Progress Indicators (The Breath Ring)
*   Avoid thin lines. Use a thick, variable-width stroke that uses a gradient of `primary` to `tertiary`. The stroke should "pulse" using a Gaussian blur animation.

---

## 6. Do's and Don'ts

### Do
*   **DO** use extreme vertical spacing. If you think there is enough space, add 16px more. Space is the "oxygen" of this design system.
*   **DO** use asymmetry. Place a "Start" label off-center if it balances with a decorative "glow" element on the opposite side.
*   **DO** use soft transitions. All state changes (hover, active, focus) should have at least a 300ms ease-in-out duration.

### Don't
*   **DON'T** use pure black (#000000). It breaks the "Digital Ether" and feels too heavy for a relaxation app. Use `surface-dim` (#0b1326).
*   **DON'T** use 100% opaque borders or dividers. If you need to separate content, use a 24px–32px gap of empty space.
*   **DON'T** use harsh, "snappy" animations. Everything must feel like it is floating in water.