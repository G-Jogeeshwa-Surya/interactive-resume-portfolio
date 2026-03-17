# Interactive Resume Portfolio

A premium, interactive developer portfolio and resume website. It features a stunning pure-black aesthetic paired with vibrant turquoise (teal, cyan, emerald) accents and an animated 3D "Ethereal Beams" background.

## 🌟 Key Features
- **3D Background Canvas:** Powered by `Three.js` and `@react-three/fiber`, rendering an animated, ethereal geometric light beam effect.
- **Glassmorphism Design:** Beautiful, opaque black frosted-glass containers (`backdrop-blur-xl bg-black/40`) contrasting with teal neon drop-shadows.
- **Interactive UI Elements:** Highly decoupled hover states and fluid animations using `Framer Motion`.
- **Fully Responsive Navigation:** A sleek, sticky top navigation bar with auto-highlighting tabs.
- **Dynamic Content Layering:** All text and portfolio data are cleanly separated into a scalable `data/resumeData.ts` file for easy updating.
- **External Redirection:** Integrated, absolute-link social media and GitHub icons.

## 💻 Tech Stack
- **Framework:** React 18 / Vite
- **Styling:** Tailwind CSS (v4)
- **Animation Engine:** Framer Motion
- **3D Rendering Engine:** Three.js, React Three Fiber, React Three Drei
- **Icons:** Lucide React
- **Language:** TypeScript

---

## 🚀 How to Execute on Localhost (Step-by-Step Guide)

Follow these exact instructions to install dependencies and run this website locally on your machine.

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your computer. (Version 18+ is recommended).

### Step 1: Open Terminal in the Project Directory
Open your terminal (Command Prompt, PowerShell, or Terminal) and navigate to the project directory:
```bash
cd "c:\Users\surya\Downloads\Interactive Resume Website"
```

### Step 2: Install Dependencies
Run the following command to download and install all the necessary node modules for React, Three.js, and Framer Motion:
```bash
npm install
```
*(Note: If you encounter peer dependency errors in the future, you can securely bypass them using `npm install --legacy-peer-deps`)*

### Step 3: Start the Development Server
Once the installation finishes, start the Vite local development server by executing:
```bash
npm run dev
```

### Step 4: Open the Website in Your Browser
The terminal will output a local URL (typically `http://localhost:5177` or `http://localhost:5173`). 
Hold `Ctrl` and click the link in your terminal, or open your web browser and paste the URL into the address bar. 

### Step 5: Stop the Server (When Finished)
When you are done viewing the site, you can stop the local server by returning to your terminal window and pressing `Ctrl + C`.

---

## 📂 Project Architecture & Location Guide

Here is where every function and visual element lives in the codebase:

- **`src/app/App.tsx`**
  - **Purpose:** The main application shell. It manages the state of the active section (Home, About, etc.), handles the page transition animations, and renders the fixed 3D Beams background globally across all pages.
- **`src/app/data/resumeData.ts`**
  - **Purpose:** The central nervous system for your content. If you want to update your name, email, bio, project descriptions, skills, or experience, you edit this single TypeScript file. 
- **`src/app/components/ui/ethereal-beams-hero.tsx`**
  - **Purpose:** Contains the intricate WebGL mathematical shaders and geometry logic (`<Beams />`) that render the background. It also houses the globally used `<Button />` styling.
- **`src/app/components/NavigationButtons.tsx`**
  - **Purpose:** The glassmorphic sticky top-bar that routes clicks between the different sections of the page.
- **`src/app/components/sections/` (Directory)**
  - **Purpose:** Contains the compartmentalized UI implementations for each tab:
  - `AboutSection.tsx` - Bio, Avatar, and Social Links.
  - `ExperienceSection.tsx` - Career/Certification timeline list.
  - `EducationSection.tsx` - College/Degree information cards.
  - `SkillsSection.tsx` - The Interactive Grid of Technical, Tool, and Soft Skill pills.
  - `ProjectsSection.tsx` - Highlight cards showcasing past work with External Link buttons.
  - `ContactSection.tsx` - "Let's Connect" visual grid and the messaging form UI.

---

## ✍️ How to Customize Your Content

If you want to modify the text, work experience, or projects on the website, you **do not** need to touch the UI components!

1. Open `src/app/data/resumeData.ts` in your code editor.
2. Locate the specific object block you wish to edit (e.g., `personal.bio` or the `projects` array).
3. Change the string values.
4. Save the file. The website will automatically map the new data instantly to your UI!