@echo off
echo Installing MERN College Event Management System...
echo.

echo Installing Backend Dependencies...
cd backend
call npm install
echo Backend dependencies installed!
echo.

echo Installing Frontend Dependencies...
cd ..\college_event
call npm install
echo Frontend dependencies installed!
echo.

echo Setup Complete!
echo.
echo To run the project:
echo 1. Start MongoDB service
echo 2. Run: cd backend && npm run seed (to add sample data)
echo 3. Run: cd backend && npm run dev (in one terminal)
echo 4. Run: cd college_event && npm run dev (in another terminal)
echo.
pause