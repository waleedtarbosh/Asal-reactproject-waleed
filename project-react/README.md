# Management Dashboard 📊

<div align="center">

[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/) [![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/) [![Material UI](https://img.shields.io/badge/Material--UI-0081CB?style=for-the-badge&logo=material-ui&logoColor=white)](https://mui.com/) [![JavaScript](https://img.shields.io/badge/JavaScript-323330?style=for-the-badge&logo=javascript&logoColor=F7DF1E)](https://developer.mozilla.org/) [![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=react-router&logoColor=white)](https://reactrouter.com/)

</div>

## 📖 Project Description

**Asal Management Dashboard** is a modern, high-performance administrative interface designed to keep organizations and institutions organized efficiently. It features a clean, responsive layout, intuitive navigation, and powerful data management tools.

Beyond its clean design, the application is built with a focus on component modularity, robust state management, and scalable architecture. Developed using modern web technologies:

- **React** (State Management & UI)
- **Tailwind CSS** (Utility-first Styling & Layouts)
- **Material UI** (Advanced Data Grids & Icons)
- **JavaScript** (Application Logic)
- **React Router** (Dynamic Client-Side Navigation)

## 🌐 Live Demo ⚡

[![GitHub Pages](https://img.shields.io/badge/Deployed_on-GitHub_Pages-222222?style=for-the-badge&logo=github&logoColor=white)](https://waleedtarbosh.github.io/Asal-reactproject-waleed/)

Experience the application live here: **[Asal Management Dashboard](https://waleedtarbosh.github.io/Asal-reactproject-waleed/)**

## 📸 Screenshots 🖼️

<div align="center">
  <table>
    <tr>
      <th align="center">💻 PC View</th>
      <th align="center">📱 iPad Pro View</th>
      <th align="center">📱 iPhone View</th>
    </tr>
    <tr>
      <td align="center"><img src="project-react/src/assets/pc.png" alt="PC View" width="400"/></td>
      <td align="center"><img src="project-react/src/assets/i%20pad%20pro.png" alt="iPad Pro View" width="250"/></td>
      <td align="center"><img src="project-react/src/assets/iphone.png" alt="iPhone View" width="150"/></td>
    </tr>
  </table>
</div>

## 📖 Table of Contents

- [🛠️ Technologies & Styles Used 🎨](#️-technologies--styles-used-)
- [✨ Core Features](#-core-features)
- [🗺️ Application Pages](#️-application-pages)
- [📂 Folder Structure](#-folder-structure)
- [🚀 Installation Instructions](#-installation-instructions)
- [💻 How to run the development server](#-how-to-run-the-development-server)
- [🎨 Design Decisions](#-design-decisions)
- [🚀 Future Improvements](#-future-improvements)
- [🤝 How to Contribute](#-how-to-contribute)
- [✍️ Author](#️-author)

---

## 🛠️ Technologies & Styles Used 🎨

- **Frontend Core:** React 17, React Router 6
- **Styling:** Tailwind CSS (Custom configurations integrated via Craco)
- **UI Components:** Material-UI v4 & Material-Table
- **Data Fetching:** Axios / Custom `useApi` hook
- **Build Tool:** Create React App with Craco overrides

---

## ✨ Core Features

- **Entity Management:** Full CRUD capabilities (Add, edit, delete) for Students, Teachers, Classrooms, Subjects, and Grades.
- **Advanced Data Grids:** Interactive `material-table` components with built-in sorting, filtering, and pagination.
- **Dynamic Routing:** Centralized and secure navigation using React Router.
- **Custom Hooks:** Reusable `useApi` hook for handling API requests and managing loading/error states.
- **Responsive Layout:** Adaptive sidebar and data tables that work flawlessly across desktop, tablet, and mobile.
- **Export Capabilities:** Instantly download table data for administrative reporting.

## 🗺️ Application Pages

The dashboard is structured into several modular zones, providing a seamless administrative experience:

- **Sidebar Navigation:** A consistent left-hand navigation menu built with dynamic mapping and React Router's `NavLink` for active state styling.
- **Students Portal (`/`)**: Manage student records, view details, and update statuses.
- **Teachers Portal (`/Teacher`)**: A dedicated view for tracking and managing staff.
- **Classrooms (`/ClassRoom`)**: Organize and oversee room assignments and capacities.
- **Subjects (`/Subject`)**: Manage the curriculum and available subjects.
- **Grades (`/Grade`)**: Maintain records and grading systems.

---

## 📂 Folder Structure

The application strictly adheres to a scalable and modular component architecture:

```text
src/
├── components/      # Reusable layout and UI components (Sidebar, Navbar, MainPage)
├── data/            # Static data structures (SidebarData configuration)
├── pages/           # Route-level components representing full views (StudentTable, etc.)
├── App.jsx          # Main application wrapper and router configuration
├── index.js         # Entry point for React rendering
└── index.css        # Global styles and Tailwind directives
```

---

## 🚀 Installation Instructions

1. Clone the repository:

   ```bash
   git clone https://github.com/waleedtarbosh/Asal-reactproject-waleed.git
   cd Asal-reactproject-waleed/project-react
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

---

## 💻 How to run the development server

Start the React development server by running:

```bash
npm start
```

Then, open [http://localhost:3000](http://localhost:3000) in your browser. The app will automatically reload if you change any of the source files.

---

## 🎨 Design Decisions

The visual identity of this dashboard prioritizes clarity, readability, and speed for administrative users.
* **Tailwind CSS:** Selected for its utility-first approach, allowing rapid UI prototyping and highly maintainable styling, particularly for the layout wrapper and navigation.
* **Material-Table:** Chosen over building a custom table from scratch to provide enterprise-grade features (exporting, complex filtering, inline editing) reliably out of the box.
* **Component Architecture:** Leveraging React Router v6, the UI is decoupled into modular page components, keeping the single-page application experience fast and state management predictable.

---

## 🚀 Future Improvements

While the application fulfills all core requirements, future iterations could include:
* **Real Backend Integration:** Replacing the mocked GitHub API with a robust Node.js/Express backend and database.
* **Authentication & Authorization:** Implementing secure login and role-based access control.
* **Dashboard Analytics:** A home page featuring statistical summaries, charts, and key performance indicators.
* **Dark/Light Mode Toggle:** Extending the Tailwind configuration to support a seamless dark mode for administrative use.

---

## 🤝 How to Contribute

Contributions, issues, and feature requests are welcome!
Feel free to check the [issues page](https://github.com/waleedtarbosh/Asal-reactproject-waleed/issues).

---

## ✍️ Author

**Waleed Tarbosh** - _Front-End Developer_

- GitHub: [@waleedtarbosh](https://github.com/waleedtarbosh)

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
