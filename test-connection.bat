@echo off
echo Testing Backend Connection...
echo.

echo Starting Backend Server...
start cmd /k "cd backend && npm run seed && npm run dev"

echo Waiting for backend to start...
timeout /t 5

echo Starting Frontend Server...
start cmd /k "cd college_event && npm run dev"

echo.
echo ✅ Servers are starting...
echo 🌐 Frontend: http://localhost:5173
echo 🔧 Backend: http://localhost:5000
echo.
echo 🔑 Test Login:
echo 👨💼 Admin: admin@college.edu / admin123
echo 👨🎓 Student: john@college.edu / student123
echo.
echo 📊 Features to Test:
echo - Login/Register
echo - Browse Events (20 events total)
echo - Category Pages (Hackathon, Workshop, etc.)
echo - Event Registration
echo - Real-time seat updates
echo - Admin Dashboard
echo.
pause