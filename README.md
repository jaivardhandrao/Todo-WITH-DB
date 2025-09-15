# Todo Dashboard

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![React](https://img.shields.io/badge/React-18.2.0-blue.svg)](https://reactjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.3.0-purple.svg)](https://tailwindcss.com/)

A modern, responsive Todo Dashboard built with **React** and **Tailwind CSS**. Effortlessly manage your tasks with intuitive features like priority levels, dark/light theme toggling, and seamless CRUD operations. Perfect for staying organized and productive!

<div align="center">
  <img src="https://via.placeholder.com/800x400/0f172a/ffffff?text=Todo+Dashboard+Preview" alt="Todo Dashboard Preview" width="100%"/>
</div>

## ✨ Features

- **Task Management**: Create, read, update, and delete tasks with real-time feedback.
- **Priority System**: Assign priorities from Low (1) to Critical (5) with color-coded badges.
- **Status Tracking**: Mark tasks as pending or completed, with separate sections for each.
- **Dark/Light Mode**: Auto-save theme preference and smooth transitions.
- **Responsive Design**: Works flawlessly on desktop, tablet, and mobile devices.
- **Notifications**: Success/error alerts with auto-dismiss for a polished UX.
- **Backend Integration**: Connects to a RESTful API (e.g., localhost:5666/api/tasks) for persistent data.
- **Loading States**: Spinners and disabled buttons during API calls to prevent errors.

## 🛠 Tech Stack

- **Frontend**: React 18+ with Hooks (useState, useEffect)
- **Styling**: Tailwind CSS for utility-first, responsive design
- **Icons**: Lucide React for clean, scalable icons
- **API**: Fetch API for CRUD operations
- **Storage**: localStorage for theme persistence
- **Deployment Ready**: Easily adaptable for Vercel, Netlify, or any static host

## 🚀 Quick Start

### Prerequisites
- Node.js (v16+)
- npm or yarn
- A backend API server (e.g., Node.js/Express with MongoDB) running on `http://localhost:5666`

### Installation

1. Clone the repo:
   ```bash
   git clone https://github.com/yourusername/todo-dashboard.git
   cd todo-dashboard
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   ```

3. Start the development server:
   ```bash
   npm start
   # or
   yarn start
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment Setup
Update the `API_BASE` constant in `src/Dashboard.jsx` to match your backend URL:
```jsx
const API_BASE = 'http://your-api-url/api/tasks';
```

## 📱 Usage

### Adding a Task
- Click **"Add Task"** in the header.
- Enter a title and select priority (1-5).
- Hit **"Create Task"** – it appears in the Pending section!

### Managing Tasks
- **Complete**: Click the ✅ icon on pending tasks.
- **Edit**: Click ✏️ to open the modal and update title/priority.
- **Delete**: Click 🗑️ and confirm – gone forever!
- Completed tasks move to the bottom section with strike-through styling.

### Theme Toggle
- Click the ☀️/🌙 icon in the header to switch modes.
- Preferences are saved locally.

<div align="center">
  <img src="https://via.placeholder.com/400x200/1f2937/ffffff?text=Light+Mode" alt="Light Mode" width="45%"/>
  <img src="https://via.placeholder.com/400x200/0f172a/ffffff?text=Dark+Mode" alt="Dark Mode" width="45%"/>
</div>

## 🧪 Testing

Run tests with:
```bash
npm test
# or
yarn test
```
*(Note: Add your test suite using Jest and React Testing Library for full coverage.)*

## 🔧 Customization

- **Colors/Themes**: Modify Tailwind config in `tailwind.config.js`.
- **API Endpoints**: Adapt fetch calls for your backend (supports POST, PUT, PATCH, DELETE).
- **Icons**: Swap Lucide icons easily.
- **Animations**: Add Framer Motion for extra flair.

## 🤝 Contributing

Contributions are welcome! Please:

1. Fork the project.
2. Create a feature branch (`git checkout -b feature/AmazingFeature`).
3. Commit changes (`git commit -m 'Add some AmazingFeature'`).
4. Push to the branch (`git push origin feature/AmazingFeature`).
5. Open a Pull Request.

See [CONTRIBUTING.md](CONTRIBUTING.md) for details.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Tailwind CSS** for the beautiful styling.
- **Lucide React** for intuitive icons.
- Inspired by modern Todo apps like Todoist and Microsoft To Do.

---

⭐ **Star this repo if it helps you!** Questions? Open an issue or tweet at [@yourusername](https://x.com/yourusername).

<div align="center">
  <sub>Made with ❤️ by Your Name | Built on September 15, 2025</sub>
</div>
