React Vite Registration Form
Project Overview

This project is a modern registration form built using React with Vite as the build tool. It demonstrates real-time form validation, user-friendly UI/UX, and dynamic interactions such as show/hide password. The form is fully frontend-focused but can be extended to integrate with a backend API for storing user registrations.

Features

Form Fields:

Name: Required; cannot be empty.

Email: Must be in a valid email format.

Password: Minimum 6 characters; can toggle visibility.

Real-Time Validation:

Displays validation messages instantly as users type.

Ensures all fields are valid before enabling the Register button.

Dynamic Submit Button:

Disabled until all fields are valid.

Gradient background for active state and semi-transparent gray when disabled.

Password Show/Hide Toggle:

Users can switch between hidden and visible password.

Modern UI:

Glassmorphism-style card with blur effect.

Transparent, visually appealing input fields.

Background image imported locally (bgImage.jpg) for a polished look.

Responsive Layout:

Centered vertically and horizontally using flexbox.

Clean spacing and padding for all fields.

Technologies Used

Frontend: React (Functional Components, Hooks)

Build Tool: Vite

Styling: Inline CSS (single file, no separate CSS)

State Management: React useState & useEffect

Validation: JavaScript (Regular Expressions for email)

How It Works

User enters Name, Email, and Password.

Form validates inputs in real-time:

Shows errors for empty name, invalid email, or short password.

The Register button remains disabled until all fields are valid.

Password visibility can be toggled using the SHOW/HIDE button.

On successful submission, an alert confirms registration, and the form resets.