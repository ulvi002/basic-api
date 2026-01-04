# Basic Auth + CRUD API

This project is a backend REST API built to understand
how authentication and authorization work in real-world applications.

The main goal of this project is to practice backend fundamentals
such as JWT authentication, user management, and CRUD operations.

---

## 📌 Project Purpose

This project was created for learning and portfolio purposes.

It demonstrates:
- How user authentication works
- How JWT is used to protect routes
- How users and products are managed
- How access control is applied in backend systems

---

## ⚙️ What This API Does

- Users can register and log in
- Logged-in users receive a JWT token
- Only authenticated users can create products
- Users can update or delete only their own products

This behavior simulates a real backend system.

---

## 🔐 Authentication

JWT (JSON Web Token) is used to identify users after login.

The token must be sent in the `Authorization` header
to access protected routes.

This approach allows the server to stay stateless
while still being secure.

---

## 🛡 Authorization Logic

Each product belongs to a user.

Only the owner of a product can update or delete it.
This prevents unauthorized access and ensures data integrity.

---

## 🧰 Technologies Used

- Node.js
- Express.js
- PostgreSQL
- Prisma ORM
- JWT
- bcrypt

---

## 📌 Final Notes

This project reflects the core concepts of backend development
and was built to gain hands-on experience with real API logic.
