# TODO: Implement Admin/Student Authentication System

## Backend Changes
- [x] Update schema.sql to add isadmin BOOLEAN DEFAULT FALSE to users table
- [x] Update User.js model to include isadmin in createUser, findUserByEmail, findUserById functions
- [x] Update authController.js to set isadmin=false on signup, include isadmin in JWT token on login
- [x] Update setup.js to manually insert one admin user with isadmin=true

## Frontend Changes
- [x] Update Login.jsx to remove role select dropdown and hardcoded logic, add API call to /api/auth/login
- [x] Update Signup.jsx to add API call to /api/auth/signup
- [x] Update App.jsx to handle login/signup with API responses and proper redirection based on isadmin
- [x] Update Dashboard.jsx to check user.isadmin instead of user.role

## Testing
- [ ] Test signup creates user with isadmin=false
- [ ] Test admin user login redirects to admin dashboard
- [ ] Test student user login redirects to student dashboard
