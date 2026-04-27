#!/bin/bash
echo "Starting Portfolio Website..."
echo ""
echo "Starting backend on http://localhost:5000"
cd backend && npm install --silent && npm start &
BACKEND_PID=$!
sleep 2
echo "Starting frontend on http://localhost:3000"
cd ../frontend && npm install --silent && npm start &
FRONTEND_PID=$!
echo ""
echo "✅ Both servers started!"
echo "   Frontend: http://localhost:3000"
echo "   Backend:  http://localhost:5000"
echo "   Login:    admin@portfolio.com / admin123"
echo ""
echo "Press Ctrl+C to stop both servers."
wait $BACKEND_PID $FRONTEND_PID
