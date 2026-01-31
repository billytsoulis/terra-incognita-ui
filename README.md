# 🌑 Terra Incognita // Cinematic Expedition Portfolio

> **Status:** Concept Demo / Candidate Showcase
> **Role:** Senior Frontend Engineer & UI/UX Specialist

## 📖 About This Project

**Terra Incognita** is a high-fidelity technical demonstration designed to showcase advanced frontend capabilities, "Cinematic UI" principles, and immersive storytelling.

While framed as a futuristic travel agency offering expeditions to "The Digital Frontier," its primary purpose is to demonstrate **Senior-Level UI Engineering skills**, including:

-   **Performance-first animation** (React Server Components + Framer Motion).
-   **Complex State Management** without layout thrashing.
-   **Visual Storytelling** (The "Dark to Light" narrative).
-   **Responsive Design** that adapts experience (not just layout) per device.

---

## ⚡ The Narrative Concept: "Project Odyssey"

Inspired by the contrast of the Greek landscape (volcanic obsidian rock vs. blinding white Aegean light), the site follows a specific user journey:

1.  **The Void (Arrival):** The user lands in a dark, high-tech interface. It feels exclusive, technical, and mysterious.
2.  **The Ascent (Interaction):** As the user interacts (hovers, scrolls), the darkness peels away.
3.  **The Reveal (Reward):** The "Dark Mode" UI cracks open to reveal bright, utopian imagery (Solarpunk/Elysium aesthetic), symbolizing the value brought to the client.

---

## 🛠️ Tech Stack

Built on the bleeding edge of the 2026 ecosystem:

-   **Core:** [Next.js 16](https://nextjs.org/) (App Router, Turbopack)
-   **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) (CSS-first configuration)
-   **Animation:** [Framer Motion](https://www.framer.com/motion/) (Layout projection, spring physics)
-   **Typography:** Inter & Manrope (via `next/font`)
-   **Icons:** Lucide React
-   **Assets:** AI-Generated Imagery (Midjourney v6 / Imagen 3) + Next.js Image Optimization (`.avif` support)

---

## 🌟 Key Features

### 1. The "Compass" Navigation
A floating, tactical navigation dock that sits at the bottom of the viewport.
-   **Tech:** Glassmorphism (`backdrop-filter`), Spring Physics on hover.
-   **UX:** thumb-friendly on mobile, non-intrusive on desktop.

### 2. "Decryption" Grid System
The project archive doesn't just list items; it "decrypts" them.
-   **State:** Cards appear as dark, classified files.
-   **Action:** Hovering slides the "cover" up to reveal the vivid project imagery underneath.

### 3. Scrollytelling Mission Brief
Text doesn't just appear; it illuminates based on scroll velocity.
-   **Tech:** `useScroll` and `useTransform` hooks mapped to word-by-word opacity.

### 4. Cinematic Hero Section
-   **Parallax:** Background moves at 50% speed of scroll.
-   **Masking:** Text gradients blend into the background.

---

## 🚀 Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev