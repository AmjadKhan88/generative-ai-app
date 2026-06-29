# 🚀 Generative - AI Free

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Node.js Version](https://img.shields.io/badge/Node.js-18.x-339933?logo=node.js)](https://nodejs.org/)
[![Express.js Version](https://img.shields.io/badge/Express.js-5.x-000000?logo=express)](https://expressjs.com/)
[![MongoDB Version](https://img.shields.io/badge/MongoDB-6.x-47A248?logo=mongodb)](https://mongodb.com/)

> A modern, AI-powered application.

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Usage](#usage)
- [Project Structure](#project-structure)
- [API Documentation](#api-documentation)
- [Contributing](#contributing)
- [License](#license)
- [Contact](#contact)

## 🎯 Overview

**AI powred Generator** is a sophisticated web application that leverages AI technology to help content creators, marketers, and professionals generate compelling blog titles and images optimized for LinkedIn engagement. The application provides a seamless user experience with a modern glass-morphism design and real-time AI-powered content generation.

### Key Benefits

- **Save Time:** Generate engaging blog content in seconds
- **Increase Engagement:** AI-optimized titles and images for LinkedIn
- **Professional Quality:** Premium glass-morphism UI design
- **Scalable Architecture:** Built with modern Node.js and MongoDB

## ✨ Features

### Core Features
- 🤖 **AI-Powered Generation:** Generate blog titles and content using advanced AI
- 💎 **Modern UI:** Glass-morphism design with smooth animations
- 📱 **Responsive:** Fully responsive across all devices
- 🎯 **Real-time Generation:** Instant AI response streaming

### Technical Features
- 🔐 **Authentication:** JWT-based user authentication
- 📊 **Database:** MongoDB integration for data persistence
- 🚀 **API:** RESTful API architecture
- 🛡️ **Security:** Cookie-based sessions, CORS configured
- 📝 **Templating:** EJS templating with layouts
- 🎨 **CSS:** Modern CSS with custom properties and animations

## 🛠️ Technology Stack

### Backend
- [Node.js](https://nodejs.org/) - JavaScript runtime
- [Express.js](https://expressjs.com/) - Web framework
- [MongoDB](https://mongodb.com/) - Database
- [Mongoose](https://mongoosejs.com/) - MongoDB ODM
- [JSON Web Token](https://jwt.io/) - Authentication
- [CORS](https://github.com/expressjs/cors) - Cross-origin resource sharing

### Frontend
- [EJS](https://ejs.co/) - Templating engine
- [Font Awesome](https://fontawesome.com/) - Icons
- [Google Fonts](https://fonts.google.com/) - Plus Jakarta Sans & Inter
- [Marked](https://marked.js.org/) - Markdown parsing

### Development Tools
- [Nodemon](https://nodemon.io/) - Development auto-reload
- [Dotenv](https://github.com/motdotla/dotenv) - Environment variables

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

```bash
# Check Node.js version
node --version  # v18.x or higher

# Check npm version
npm --version   # v9.x or higher

# Check MongoDB
mongod --version  # v6.x or higher

🗂️ Project Structure


├── public/
│   ├── css/
│   │   └── style.css      # Main stylesheet
│   └── js/
│       └── script.js      # Client-side JavaScript
├── routes/
│   └── user.routes.js     # User routes
├── views/
│   ├── layouts/
│   │   └── main.ejs       # Main layout
│   ├── partials/
│   │   ├── header.ejs     # Header component
│   │   └── footer.ejs     # Footer component
│   ├── pages/
│   │   ├── generater.ejs  # AI generation page
│   │   └── login.ejs      # Login page
│   └── index.ejs          # Home page
├── package.json
├── server.js              # Main server file
└── README.md

