# Kazi-Mtaa – Job and Services Platform

## Project Description

Kazi-Mtaa is a web-based job and services platform designed to connect job seekers, employers, and service providers.

The platform allows employers to publish job opportunities, applicants to browse and apply for jobs, and service providers to register and advertise their services.

The application provides a simple interface for users to manage their activities through personalized dashboards.

## Live Demo

**Live Website:** [Insert your Netlify website URL here]

## Features

### User Authentication
- User registration.
- User login.
- Firebase Authentication.

### Job Management
- Employers can post job opportunities.
- Users can browse available jobs.
- Users can view job descriptions and details.
- Applicants can submit job applications.

### Application Management
- Applicants can view their submitted applications.
- Employers can view applications received for their jobs.
- Application details include applicant information and application status.

### Services
- Service providers can register their services.
- Users can browse available services.
- Users can view service details.

### User Dashboard
- My Applications.
- Applications Received.
- My Registered Services.

### User Experience
- Responsive React interface.
- Navigation using React Router.
- Form validation.
- Loading and error feedback.
- Empty states when no records are available.

## Technologies Used

- React – Frontend development.
- Vite – Development server and build tool.
- JavaScript – Application functionality.
- Tailwind CSS – Styling.
- Firebase Authentication – User authentication.
- Cloud Firestore – Database.
- React Router – Page navigation.
- Lucide React – Icons.
- Git and GitHub – Version control.
- Netlify – Deployment.

## Project Structure

```text
kazi-mtaa/
├── public/
├── src/
│   ├── Firebase/
│   │   └── config.js
│   ├── components/
│   │   ├── JobCard.jsx
│   │   └── Navbar.jsx
│   ├── pages/
│   │   ├── Apply.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Home.jsx
│   │   ├── JobDetails.jsx
│   │   ├── Jobs.jsx
│   │   ├── Login.jsx
│   │   ├── PostJob.jsx
│   │   ├── PostService.jsx
│   │   ├── Register.jsx
│   │   ├── ServiceDetails.jsx
│   │   └── Services.jsx
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/markmwangi010806-prog/kazi-mtaa.git
```

### 2. Navigate into the project folder

```bash
cd kazi-mtaa
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure Firebase

Configure a Firebase project with Authentication and Cloud Firestore enabled.

Update the Firebase configuration in:

```text
src/Firebase/config.js
```

Use your own Firebase project configuration and configure appropriate Firestore security rules.

### 5. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal.

### 6. Build for production

```bash
npm run build
```

## Database

Kazi-Mtaa uses Firebase Cloud Firestore to store application data, including:

- User-related information.
- Job listings.
- Job applications.
- Registered services.

Firebase Authentication manages user accounts and login sessions.

## Deployment

The application is deployed using Netlify and connected to the GitHub repository.

GitHub Repository:

https://github.com/markmwangi010806-prog/kazi-mtaa

## Screenshots

Screenshots of the application can be added here to demonstrate:

- Homepage.
- Jobs listing.
- Job application form.
- User dashboard.
- Services listing.

## Author

**Mark Mwangi**

GitHub: https://github.com/markmwangi010806-prog

## License

This