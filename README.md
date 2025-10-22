# SaaS Project Management Tool

A modern, subscription-based project management solution built with the MERN stack (MongoDB, Express.js, React, Node.js). This application helps teams collaborate on projects, manage tasks, and track progress efficiently.

## ✨ Features

- **User Authentication**
  - Secure registration and login with JWT
  - Social login (Google, GitHub)
  - Password reset functionality
  - Role-based access control

- **Project Management**
  - Create and manage multiple projects
  - Task assignment and tracking
  - Real-time updates
  - File attachments

- **Subscription Management**
  - Multiple subscription tiers (Free, Pro, Enterprise)
  - Secure payment processing with Stripe
  - Usage analytics

- **Team Collaboration**
  - Invite team members
  - Real-time chat
  - Activity feeds
  - Notifications

## 🚀 Tech Stack

- **Frontend**: React, Redux, Material-UI
- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT, OAuth 2.0
- **Payments**: Stripe
- **Deployment**: Docker, AWS/GCP

## 🛠️ Prerequisites

- Node.js (v14 or later)
- npm or yarn
- MongoDB (local or Atlas)
- Git

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/saas-project-management.git
cd saas-project-management
```

### 2. Set Up Environment Variables

Create a `.env` file in both `client` and `server` directories with the following variables:

#### Server (`.env` in server directory)
```
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
JWT_EXPIRE=30d
STRIPE_SECRET_KEY=your_stripe_secret_key
```

#### Client (`.env` in client directory)
```
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_STRIPE_PUBLIC_KEY=your_stripe_public_key
```

### 3. Install Dependencies

#### Server
```bash
cd server
npm install
```

#### Client
```bash
cd ../client
npm install
```

### 4. Run the Application

#### Development Mode

1. Start the backend server:
```bash
cd server
npm run dev
```

2. In a new terminal, start the frontend:
```bash
cd client
npm start
```

The application will be available at `http://localhost:3000`

## 🧪 Testing

Run tests for both client and server:

```bash
# Server tests
cd server
npm test

# Client tests
cd ../client
npm test
```

## 🌐 Deployment

### Production Build

1. Build the React app:
```bash
cd client
npm run build
```

2. The server will serve the static files from `client/build` in production mode.

### Using Docker

```bash
docker-compose up --build
```

## 🤝 Contributing

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Material-UI](https://mui.com/)
- [Formik](https://formik.org/)
- [React Router](https://reactrouter.com/)
- [Stripe](https://stripe.com/)

---

Made with ❤️ by [Your Name]
