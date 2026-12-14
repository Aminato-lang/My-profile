# My Profile Website

A responsive, multi-page personal profile and registration website built with semantic HTML, modular CSS, and vanilla JavaScript. The project demonstrates dynamic DOM manipulation, data-driven rendering, live filtering, and client-side form validation with zero console errors.

**Live Site:** [https://aminato-lang.github.io/My-profile/](https://aminato-lang.github.io/My-profile/)

---

## Features

### Profile Page (`index.html`)
- **Dynamic Greeting:** Updates the page greeting dynamically using JavaScript.
- **Data-Driven Rendering:** Populates the skills and projects sections directly from JavaScript arrays rather than hard-coding repetitive HTML.
- **Show More / Show Less Toggle:** Expands and collapses extra content smoothly using CSS utility classes.
- **Live Skill Search Filter:** Filters displayed skills in real time as the user types.

### Registration Page (`register.html`)
- **Structured Form Inputs:** Collects full name, contact details, department selection, and terms agreement.
- **Client-Side Validation (`js/register.js`):** Prevents empty or invalid submissions using custom validation logic (`novalidate` on the HTML form).
- **Clear User Feedback:** Displays styled error messages for invalid entries and a confirmation welcome message (plus automatic form reset) on successful submission.

### Responsive Design (`css/styles.css`)
- Built with a CSS reset, reusable custom properties (variables), and responsive layouts tested across desktop and mobile viewports.
- Includes dedicated UI states (`.hidden`, `.error`, and `.success`) for interactive feedback.

---

## Project Structure

```text
My-profile/
├── index.html          # Main profile page
├── register.html       # User registration page
├── profile.jpg.jpeg    # Hero section profile photo
├── README.md           # Project documentation
├── css/
│   └── styles.css      # Global styles, responsive layout, and status classes
└── js/
    ├── app.js          # Profile page interactivity (greeting, rendering, toggle, filter)
    └── register.js     # Registration form validation and status handling
