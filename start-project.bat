@echo off
echo Starting MERN College Event Management System...
echo.

echo Step 1: Starting Backend Server...
start cmd /k "cd backend && npm run seed && npm run dev"

timeout /t 3

echo Step 2: Starting Frontend Server...
start cmd /k "cd college_event && npm run dev"

echo.
echo ✅ Both servers are starting...
echo 🌐 Frontend: http://localhost:5173
echo 🔧 Backend: http://localhost:5000
echo.
echo 🔑 Login Credentials:
echo 👨‍💼 Admin: admin@college.edu / admin123
echo 👨‍🎓 Student: john@college.edu / student123
echo.
pause