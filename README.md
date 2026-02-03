# 🎯 ActionFlow - Task & Action Management App

A modern, full-stack web application for managing tasks and executing actions. Built with **React**, **Vite**, **Tailwind CSS**, and **Express**, ActionFlow provides a seamless experience for tracking and managing your daily actions.

![GitHub](https://img.shields.io/badge/GitHub-saivikas0705-blue)
![License](https://img.shields.io/badge/License-MIT-green)
![Status](https://img.shields.io/badge/Status-Active-brightgreen)

---

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Usage](#usage)
- [API Documentation](#api-documentation)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [Troubleshooting](#troubleshooting)
- [License](#license)

---

## ✨ Features

### Core Features
- ✅ **Create Tasks** - Add new tasks with custom types (Reminder, Email, Calendar, Prioritise)
- ✅ **Task Management** - View, edit, mark complete, and delete tasks
- ✅ **Task Execution** - Execute tasks and track execution timestamps
- ✅ **Persistent Storage** - Tasks saved to file-based database (JSON)
- ✅ **Offline Support** - localStorage fallback when API is unavailable
- ✅ **Responsive Design** - Works seamlessly on desktop and mobile
- ✅ **Real-time Updates** - Instant task list updates after actions

### User Interface
- Clean, intuitive Tailwind CSS design
- Task status indicators (completed/pending)
- Action type badges (Reminder, Email, Calendar, Prioritise)
- Quick action buttons (Execute, Remove)
- Empty state messaging

### Backend Features
- RESTful API endpoints for CRUD operations
- CORS enabled for cross-origin requests
- File-based persistent storage
- JSON data format for easy access
- Error handling and validation

---

## 🛠️ Tech Stack

### Frontend
| Technology | Version | Purpose |
|-----------|---------|---------|
| React | 18.2.0 | UI library |
| Vite | 5.4.21 | Build tool & dev server |
| Tailwind CSS | 3.4.19 | Utility-first CSS framework |
| PostCSS | 8.5.6 | CSS transformation |
| Autoprefixer | 10.4.24 | CSS vendor prefixing |

### Backend
| Technology | Version | Purpose |
|-----------|---------|---------|
| Node.js | 18+ | JavaScript runtime |
| Express | 4.18.2 | Web framework |
| CORS | 2.8.5 | Cross-origin resource sharing |

### Development Tools
- npm (Package management)
- Git (Version control)
- PowerShell (Command execution)

---

## 📁 Project Structure

```
actionflow/
├── src/                          # Frontend source code
│   ├── main.jsx                  # React app entry point
│   ├── App.jsx                   # Main app component
│   ├── index.css                 # Global styles & Tailwind directives
│   ├── components/               # React components
│   │   ├── TaskForm.jsx          # Task creation form
│   │   ├── TaskList.jsx          # Task list container
│   │   └── TaskItem.jsx          # Individual task component
│   ├── hooks/                    # Custom React hooks
│   │   └── useTasks.js           # Task state management
│   └── services/                 # API integration
│       └── taskService.js        # API fetch wrapper & localStorage fallback
├── server/                       # Backend source code
│   ├── index.js                  # Express server & API routes
│   └── tasks.json                # File-based task database
├── public/                       # Static assets
│   └── vite.svg                  # Favicon
├── dist/                         # Production build (generated)
├── package.json                  # Frontend dependencies
├── vite.config.mjs               # Vite configuration
├── tailwind.config.js            # Tailwind configuration
├── postcss.config.mjs            # PostCSS configuration
├── .gitignore                    # Git ignore rules
├── DEPLOYMENT.md                 # Deployment guide
└── README.md                     # This file
```

---

## 🚀 Installation

### Prerequisites
- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Git** - [Download](https://git-scm.com/)

### Step 1: Clone the Repository

```bash
git clone https://github.com/saivikas0705/apogee_assignment.git
cd actionflow
```

### Step 2: Install Dependencies

```bash
# Install frontend dependencies
npm install

# Install backend dependencies (if needed)
cd server
npm install
cd ..
```

### Step 3: Verify Installation

Check if everything is installed correctly:
```bash
npm --version
node --version
```

---

## 💻 Usage

### Development Mode

#### Terminal 1 - Start Frontend Dev Server
```bash
npm run dev
```
Frontend runs on: **http://localhost:5173**

#### Terminal 2 - Start API Server
```bash
npm run start:api
```
API runs on: **http://localhost:4000**

### Production Mode

#### Build Frontend
```bash
npm run build
```
Creates optimized `dist/` folder.

#### Serve Production Build
```bash
npx http-server dist -p 3000
```
App runs on: **http://localhost:3000**

#### Start API Server
```bash
npm run start:api
```

---

## 🔌 API Documentation

### Base URL
```
http://localhost:4000
```

### Endpoints

#### 1. Get All Tasks
```http
GET /tasks
```
**Response:**
```json
[
  {
    "id": 1770095708548,
    "title": "Complete project",
    "done": false,
    "type": "reminder",
    "executedAt": null
  }
]
```

#### 2. Create Task
```http
POST /tasks
```
**Request Body:**
```json
{
  "title": "New task",
  "type": "email"
}
```
**Response:** Created task object with auto-generated `id`

#### 3. Update Task
```http
PUT /tasks/:id
```
**Request Body:**
```json
{
  "title": "Updated title",
  "done": true,
  "type": "calendar"
}
```
**Response:** Updated task object

#### 4. Delete Task
```http
DELETE /tasks/:id
```
**Response:** Success message

#### 5. Execute Task
```http
POST /tasks/:id/execute
```
**Response:**
```json
{
  "message": "Task executed",
  "executedAt": "2026-02-03T10:30:00Z"
}
```

### Task Object Schema
```json
{
  "id": "number",
  "title": "string (required)",
  "done": "boolean",
  "type": "string (reminder | email | calendar | prioritise)",
  "executedAt": "ISO string or null"
}
```

### Error Responses
```json
{
  "error": "Task not found"
}
```

---

## 📦 Deployment

### Option 1: Local Production (Recommended for Testing)
```bash
npm run build
npm run start:api
npx http-server dist -p 3000
```

### Option 2: Docker
```bash
docker build -t actionflow:latest .
docker run -p 4000:4000 -p 3000:3000 actionflow:latest
```

### Option 3: Heroku
1. Create `Procfile`:
   ```
   web: npm run start:api
   ```
2. Deploy:
   ```bash
   heroku create
   git push heroku main
   ```

### Option 4: Vercel (Frontend Only)
```bash
npm install -g vercel
vercel
```

For detailed deployment instructions, see [DEPLOYMENT.md](DEPLOYMENT.md)

---

## 🔧 Configuration

### API URL Configuration
Edit `src/services/taskService.js` to change API endpoint:
```javascript
const API = 'http://your-api-url:4000'  // Change this line
```

### Tailwind CSS Customization
Modify `tailwind.config.js` to customize colors, fonts, and more.

### Express Server Port
Edit `server/index.js`:
```javascript
const PORT = process.env.PORT || 4000  // Change port here
```

---

## 📝 Available Scripts

### Frontend Scripts
| Script | Command | Description |
|--------|---------|-------------|
| Dev Server | `npm run dev` | Start Vite dev server |
| Build | `npm run build` | Create production bundle |
| Preview | `npm run preview` | Preview production build |

### Backend Scripts
| Script | Command | Description |
|--------|---------|-------------|
| Start API | `npm run start:api` | Start Express server |

---

## 🐛 Troubleshooting

### Issue: Port Already in Use
**Solution:**
```bash
# Kill process on port 5173 (Windows PowerShell)
Get-Process | Where-Object { $_.Port -eq 5173 } | Stop-Process -Force

# Or use different port
npm run dev -- --port 5174
```

### Issue: API Returns 404
**Check:**
1. Ensure API server is running: `npm run start:api`
2. Verify port is 4000
3. Check API URL in `taskService.js`

### Issue: CORS Errors
**Solution:** API already has CORS enabled. If issues persist:
```javascript
// In server/index.js
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE']
}))
```

### Issue: Tasks Not Persisting
**Check:**
1. Ensure `server/tasks.json` exists
2. Verify file permissions
3. Check API response for errors

### Issue: Build Fails
**Solution:**
```bash
# Clear cache
rm -r node_modules
npm install
npm run build
```

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. **Fork** the repository
2. **Create** a feature branch: `git checkout -b feature/YourFeature`
3. **Commit** changes: `git commit -m 'Add YourFeature'`
4. **Push** to branch: `git push origin feature/YourFeature`
5. **Open** a Pull Request

### Code Style
- Use ES6+ syntax
- Follow existing code structure
- Add comments for complex logic
- Test changes before submitting PR

---

## 📚 Learning Resources

- [React Documentation](https://react.dev)
- [Vite Guide](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Express.js](https://expressjs.com)
- [Node.js](https://nodejs.org/docs/)

---

## 📄 License

This project is licensed under the **MIT License** - see [LICENSE](LICENSE) file for details.

---

## 👤 Author

**Vikas Sai**
- GitHub: [@saivikas0705](https://github.com/saivikas0705)
- Email: [your-email@example.com]

---

## 🙏 Support

If you found this project helpful, please:
- ⭐ Star the repository
- 📢 Share with others
- 🐛 Report bugs via Issues
- 💡 Suggest features via Discussions

---

## 📞 Contact & Feedback

For questions, suggestions, or feedback:
- Open an [Issue](https://github.com/saivikas0705/apogee_assignment/issues)
- Check existing [Discussions](https://github.com/saivikas0705/apogee_assignment/discussions)
- Email: [your-email@example.com]

---

## 🎯 Roadmap

Future enhancements:
- [ ] User authentication (JWT/OAuth)
- [ ] MongoDB database integration
- [ ] Email notifications
- [ ] Task categories/tags
- [ ] Task search & filtering
- [ ] Due dates & reminders
- [ ] Team collaboration
- [ ] Mobile app (React Native)
- [ ] Dark mode UI
- [ ] Advanced analytics dashboard

---

## 📊 Stats

- **Repository:** https://github.com/saivikas0705/apogee_assignment
- **Last Updated:** February 2026
- **Node Version Required:** 18+
- **Package Count:** 15+ dependencies

---

## ✅ Changelog

### v1.0.0 (Initial Release)
- ✨ Core task management features
- 🎨 Responsive UI with Tailwind CSS
- 🔌 RESTful API with Express
- 💾 File-based persistent storage
- 📱 Offline support with localStorage

---

**Made with ❤️ by Vikas Sai**
