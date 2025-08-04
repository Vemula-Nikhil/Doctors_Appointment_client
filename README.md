Tools / Libraries Used:
Frontend (React.js): React.js – For building dynamic UI components 
React Router DOM – Routing between pages like doctor list and booking form 
React Icons – For adding visually appealing icons 
CSS – Custom styling for components 
Fetch API – To handle API requests from frontend to backend

Backend (Node.js + Express): 
Node.js – Runtime for building backend logic 
Express.js – Web framework to define API endpoints 
SQLite3 – Lightweight relational database for storing doctors, availability, and appointments

Deployment: Render – For deploying both frontend and backend

Improvements with More Time User: 
Authentication: Allow patients to sign up and manage bookings Doctor 
Login Portal: Allow doctors to manage their availability or see appointments 
Email Notifications: Send confirmation emails for booked appointments 
Calendar UI: Display available dates and times in a calendar view 
Search Filters: Filter doctors by specialization, location, availability, etc.

Challenge: Doctor availability not matching selected date Cause: Mismatch between weekday string ("monday", "tuesday") and selected date Solution: Mapped JS date to weekday string using .getDay() and daysMap[]
