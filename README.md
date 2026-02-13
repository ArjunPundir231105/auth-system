# 🔐 OTP + JWT Authentication System

This project implements a complete authentication flow using:

- Login with Email & Password
- OTP Verification
- Session Cookie Handling
- JWT Token Generation
- Protected Route Access

---

## 🚀 Authentication Flow

1. **Login** → Generates OTP and loginSessionId  
2. **Verify OTP** → Sets session cookie  
3. **Get Token** → Issues JWT  
4. **Access Protected Route** → Returns success_flag  

---

# 🧪 Terminal Test Outputs

All terminal outputs are available in:

# 🔐 Authentication System

## Login
![Login Screenshot](screenshorts/login.png)

## Verify OTP
![Verify Screenshot](screenshorts/verify.png)

## Get Token
![Token Screenshot](screenshorts/token.png)

## Cookie
![Token Screenshot](screenshorts/cookie.png)

## Protected Route
![Protected Screenshot](screenshorts/protected.png)

🔧 Changes Made

Added require("dotenv").config() to load environment variables securely.

Added app.use(cookieParser()) to read cookies from requests.

Modified OTP log to include the actual OTP value for testing.

Stored OTP as string to prevent type mismatch during verification.

Retrieved session using req.cookies.session_token.

Added next() in middleware to allow request flow after JWT verification.

Ensured same secret is used in both jwt.sign() and jwt.verify().