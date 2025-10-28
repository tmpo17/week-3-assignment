src/
components/
Button.jsx
Card.jsx
Navbar.jsx
Footer.jsx
TaskManager.jsx
context/
ThemeContext.jsx
hooks/
useLocalStorage.js
layouts/
MainLayout.jsx
pages/
Home.jsx
Tasks.jsx
ApiData.jsx
App.jsx
main.jsx
index.html
tailwind.config.js
postcss.config.js

text

---

## Installation and Setup

1. Clone this repository:
   ```bash
   git clone <repository-url>
   cd <project-folder>
Install dependencies:

bash
npm install
Run the application locally:

bash
npm run dev
Build for production:

bash
npm run build
Preview the production build locally:

bash
npm install -g serve
serve -s dist
API Used
JSONPlaceholder – a public test API for generating placeholder data
Base URL: https://jsonplaceholder.typicode.com/posts
Fetches 10 posts per page with pagination, search, loading, and error handling.
Tailwind Configuration
Dark mode is enabled using the class strategy in tailwind.config.js:

js
darkMode: "class",
Themes are toggled globally through the ThemeContext component.