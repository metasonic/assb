# Design Document & Information Architecture: assb.ro Redesign

## 1. Project Overview

This document outlines the design, information architecture, and technical stack for the complete redesign of the assb.ro website. The goal is to create a modern, high-performance, and easy-to-maintain static website that effectively communicates the organization's mission and encourages community involvement.

## 2. Guiding Principles

*   **Professional & Trustworthy:** The design will inspire confidence and reflect the medical nature of the organization.
*   **Human & Empathetic:** The content will focus on the stories of volunteers and the impact of the organization's work.
*   **Action-Oriented:** The user journey will be optimized to make it easy for users to donate, volunteer, or get involved.
*   **Performance-First:** The site will be built for speed and accessibility.
*   **Simplicity:** Content management will be straightforward, based on Markdown files.

## 3. Information Architecture (IA)

The website structure has been simplified to create a more intuitive user experience.

### New Sitemap:

*   **/ (Homepage)**
    *   **Purpose:** A compelling entry point that summarizes the mission, showcases key statistics (e.g., lives saved, volunteers trained), features the latest news, and has a prominent "Donate" call-to-action.

*   **/despre-noi (About Us)**
    *   **Purpose:** To provide detailed information about the organization.
    *   **Sub-pages:**
        *   `/despre-noi/istoric` (History): The story of the organization.
        *   `/despre-noi/echipa` (Team): Introduce key members of the team. (New Section)
        *   `/despre-noi/transparenta` (Transparency): A hub for all official documents, including statutes and activity reports.

*   **/implica-te (Get Involved)**
    *   **Purpose:** A central hub for all ways a user can support the organization.
    *   **Sub-pages:**
        *   `/implica-te/voluntariat` (Volunteering): Information on how to become a volunteer.
        *   `/implica-te/doneaza` (Donate): Clear, multi-faceted instructions on how to donate (e.g., bank transfer, online payment).
        *   `/implica-te/redirectioneaza` (Redirect Funds): A dedicated page explaining how to redirect a percentage of income tax.

*   **/noutati (News/Blog)**
    *   **Purpose:** A modern blog for articles, press releases, and updates.
    *   **Structure:**
        *   `/noutati`: A listing of all articles.
        *   `/noutati/[slug]`: A dynamic page for each individual article.

*   **/contact**
    *   **Purpose:** A simple page with contact information, an address, a map, and social media links.

## 4. Content Strategy

*   **Source:** All content will be stored in `.md` (Markdown) files within a `content/` directory in the project.
*   **Structure:** Each Markdown file will contain `frontmatter` (in YAML format) at the top to define metadata like `title`, `date`, `author`, etc.
*   **Images:** Images will be stored in the `public/images/` directory and referenced in the Markdown files.

## 5. Technology Stack

*   **Framework:** Next.js (with React) for Static Site Generation (SSG).
*   **Styling:** Tailwind CSS for a utility-first CSS framework.
*   **Markdown Parsing:** `gray-matter` and `remark` (or a similar library).
*   **Deployment:** Vercel or Netlify for CI/CD and hosting.
*   **Version Control:** Git.

## 6. Visual Design & Branding

### Color Palette

The color scheme is designed to be modern, clean, and trustworthy. It avoids the harsh, alarming reds often associated with emergency services, opting for a more professional and reassuring feel.

*   **Primary:** `brand-blue` - A deep, professional blue. Hex: `#0A2B4C`. Used for headers, footers, and primary calls-to-action.
*   **Primary-Accent:** `brand-red` - A strong but not overly aggressive red. Hex: `#D93B3B`. Used for critical actions like "Donate" buttons and to draw attention.
*   **Neutral:**
    *   `neutral-900`: Dark gray for text. Hex: `#1A1A1A`.
    *   `neutral-200`: Light gray for backgrounds. Hex: `#F5F5F5`.
    *   `neutral-0`: Pure white for backgrounds and contrast. Hex: `#FFFFFF`.
*   **Utility:**
    *   `success`: A green for confirmation messages. Hex: `#28a745`.
    *   `warning`: A yellow for alerts. Hex: `#ffc107`.

### Typography

*   **Headings:** **Poppins** - A modern, geometric sans-serif font that is both clean and strong. It will be used for all major headings to give the site a distinct and professional look.
*   **Body Text:** **Inter** - A highly readable and versatile sans-serif font, perfect for body copy, ensuring clarity and a pleasant reading experience on all screen sizes.