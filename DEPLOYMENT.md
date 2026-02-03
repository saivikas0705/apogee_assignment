# ActionFlow Deployment Guide

## Overview
ActionFlow is a full-stack app with:
- **Frontend:** React + Vite (port 5173 in dev)
- **Backend:** Express API (port 4000)
- **Storage:** File-based (server/tasks.json)

## Deployment Options

### **Option 1: Local/Self-Hosted (Easiest for Testing)**

#### Step 1: Build Frontend
```powershell
cd "C:\Users\Vikas\OneDrive\Desktop\App\actionflow"
npm run build
```
This creates a `dist/` folder with production-ready HTML/JS/CSS.

#### Step 2: Start API Server
In one terminal:
```powershell
cd "C:\Users\Vikas\OneDrive\Desktop\App\actionflow"
npm run start:api
```
The API will listen on `http://localhost:4000`

#### Step 3: Serve Frontend
In another terminal, serve the dist folder:
```powershell
cd "C:\Users\Vikas\OneDrive\Desktop\App\actionflow\dist"
npx http-server -p 3000
```
Open `http://localhost:3000` in your browser.

**Note:** Update the API URL in `src/services/taskService.js` if deploying to different machines:
```javascript
const API = 'http://your-server-ip:4000'  // Change to your server
```

---

### **Option 2: Docker (Cloud-Ready)**

#### Step 1: Create Dockerfile
Create `Dockerfile` in project root:
```dockerfile
FROM node:18-alpine

WORKDIR /app

# Copy everything
COPY . .

# Install deps
RUN npm install
RUN cd server && npm install

# Build frontend
RUN npm run build

# Expose ports
EXPOSE 4000 3000

# Start both API and serve dist
CMD ["sh", "-c", "npm run start:api & npx http-server -p 3000 dist"]
```

#### Step 2: Build Docker Image
```powershell
docker build -t actionflow:latest .
```

#### Step 3: Run Docker Container
```powershell
docker run -p 4000:4000 -p 3000:3000 actionflow:latest
```
Access at `http://localhost:3000`

---

### **Option 3: Heroku (Free/Paid Cloud)**

#### Step 1: Install Heroku CLI
Download from https://devcenter.heroku.com/articles/heroku-cli

#### Step 2: Create Procfile
Create `Procfile` in project root:
```
web: npm run start:api
```

#### Step 3: Update API URL
Edit `src/services/taskService.js`:
```javascript
const API = process.env.API_URL || 'http://localhost:4000'
```

#### Step 4: Deploy
```powershell
heroku login
heroku create actionflow-app
git push heroku main
```

#### Step 5: Set Environment Variables
```powershell
heroku config:set API_URL=https://actionflow-app.herokuapp.com
```

---

### **Option 4: AWS / Azure / DigitalOcean (Advanced)**

#### Step 1: Build Production Bundle
```powershell
npm run build
```

#### Step 2: Deploy Frontend to S3/Blob Storage
Upload `dist/` folder to cloud storage, then serve via CloudFront/CDN.

#### Step 3: Deploy Backend to EC2/App Service
- Upload `server/` folder
- Run `npm install && npm run start:api`
- Set environment variables for database/storage

#### Step 4: Update API URL in Frontend
Point to your backend domain before building.

---

## Pre-Deployment Checklist

- [ ] Update `src/services/taskService.js` with production API URL
- [ ] Run `npm run build` to generate optimized dist folder
- [ ] Test API endpoints: `curl http://localhost:4000/tasks`
- [ ] Clear old tasks from `server/tasks.json` if needed
- [ ] Add `.env` file for sensitive config (if using environment variables)
- [ ] Test adding/editing/deleting tasks in production

---

## Quick Production Setup (Recommended)

**Simplest way to deploy locally and share:**

1. Build the app:
```powershell
cd "C:\Users\Vikas\OneDrive\Desktop\App\actionflow"
npm run build
```

2. Start API (Terminal 1):
```powershell
npm run start:api
```

3. Serve frontend (Terminal 2):
```powershell
npm install -g http-server
http-server dist -p 3000
```

4. Open browser: `http://localhost:3000`

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| API returns 404 | Ensure API server is running on port 4000 |
| CORS errors | API has `cors()` enabled, check taskService API URL |
| Tasks not persisting | Check permissions on `server/tasks.json` |
| Build fails | Run `npm install` again, clear `node_modules` |

---

## Next Steps

- Add database (MongoDB/PostgreSQL) instead of file-based storage
- Add user authentication (JWT/OAuth)
- Add email notifications (Nodemailer/SendGrid)
- Deploy to production cloud platform
- Add SSL/HTTPS certificate
