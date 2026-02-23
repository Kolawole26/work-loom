# WorkLoom Client Portal

> A premium, beautifully designed Client Project Portal where clients can log in to track project progress, manage invoices, view shared files, and communicate securely.

WorkLoom provides agencies and freelancers with an elegant, white-labelable dashboard to give their clients a transparent, top-tier project experience.

## ✨ Features

- **Dashboard Overview**: Get a bird's-eye view of active projects, completed milestones, and outstanding invoices.
- **Invoices Tracking**: Clear, structured table to manage paid and unpaid invoices.
- **File Management**: Centralized repository for all shared assets, mockups, and documents.
- **Messages / Communication**: Direct, seamless chat interface connecting clients and the agency team.
- **Authentication Gateway**: A beautiful, conversion-optimized login screen with a modern split layout.
- **Premium UI/UX**: Built with a sleek `#520380` primary color palette, glassmorphism elements, micro-interactions, and a fully responsive grid system.

## 🚀 Tech Stack

- **Framework:** [Next.js 15](https://nextjs.org/) (App Router format)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Language:** TypeScript
- **Fonts:** Geist, Geist Mono (Next.js Optimization)

## 🎨 Design System

WorkLoom was designed to feel sophisticated and clean. 

- **Primary Color:** `#520380` (A deep, elegant purple driving trust and creativity)
- **Backgrounds:** Off-white (`#f7f9fa`) for the dashboard core to make content pop, coupled with soft gradients on the login gateway.
- **Components:** Extensive use of `backdrop-blur`, soft `box-shadows`, and minimal borders to create depth and hierarchy without heavy visual clutter.

## 🛠️ Getting Started

1. **Clone or Download the Repository**
   You can copy the code into your local environment.

2. **Install Dependencies**
   Navigate to the project root and run:
   ```bash
   npm install
   ```

3. **Run the Development Server**
   Start the local dev environment:
   ```bash
   npm run dev
   ```
   *Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.*

## 📂 Project Structure

```bash
workloom/
├── app/
│   ├── (dashboard)/       # Layout & pages requiring auth (Dashboard, Invoices, Files, Messages)
│   ├── login/             # Public authentication gateway
│   ├── globals.css        # Tailwind V4 setup & styling overrides
│   └── layout.tsx         # Root layout configuring Fonts and Metadata
├── components/
│   ├── layout/
│   │   ├── Header.tsx     # Top navigation with user profile
│   │   └── Sidebar.tsx    # Left side main navigation
├── public/                # Static assets
└── package.json
```

## 📱 Responsiveness

WorkLoom is fully responsive:
- **Desktop:** Expansive sidebar, multi-column layouts, and split screens.
- **Tablet/Mobile:** Collapsing sidebars, stacked grids, and touch-friendly touchpoints guaranteeing a seamless experience on any device.

## 🚀 Deployment

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new) from the creators of Next.js. Simply push this repository to GitHub, link it to Vercel, and everything will be built and deployed automatically.

---
*Built with ❤️ using Next.js & Tailwind CSS.*
