# One Stop Society Event Planner

## Project Title & Description

**One Stop Society Event Planner** is a fun and easy-to-use website for students to explore, register, and manage events on campus. Imagine a one-stop shop where you can find all the exciting activities happening around school – from sports games to cultural festivals, Islamic events, and musical performances!

This project was built to solve the problem of students missing out on campus events because they didn't know about them or couldn't easily sign up. Now, everything is in one place, making it super simple to stay connected with your school community.

## Features

Here are the cool things you can do with this app:

- **Event Listing**: See all upcoming events with pictures, dates, times, and locations
- **User Authentication**: Create an account and log in to save your favorite events
- **Responsive Design**: Works perfectly on your phone, tablet, or computer
- **Event Categories**: Browse events by type like Sports, Cultural, Islamic, Musical, and Societies
- **Dashboard**: Keep track of events you've registered for
- **Notifications**: Get updates about events you're interested in
- **Feedback System**: Share your thoughts about events you've attended

## Project Structure

Let's take a tour of how the project is organized. Think of it like a well-organized closet where everything has its place!

```
src/
├── App.jsx          → The main brain of the app that connects everything
├── main.jsx         → The starting point that launches the app
├── Components/      → Reusable parts like building blocks
│   ├── Navbar.jsx   → The top menu bar with links to different pages
│   ├── Hero.jsx     → The big welcome banner on the homepage
│   ├── Footer.jsx   → The bottom part of every page with links
│   └── UpcomingEvents.jsx → Shows a list of upcoming events
├── Pages/           → Different screens you can visit
│   ├── Home.jsx     → The main page you see first
│   ├── Categories.jsx → Page to choose event types
│   ├── Sports.jsx   → Shows all sports events
│   ├── Cultural.jsx → Shows cultural events like festivals
│   ├── Islamic.jsx  → Shows Islamic events like lectures
│   ├── Musical.jsx  → Shows music and performance events
│   ├── Societies.jsx → Shows events from different student groups
│   ├── Login.jsx    → Page to sign in to your account
│   ├── Signup.jsx   → Page to create a new account
│   ├── Dashboard.jsx → Your personal page with registered events
│   ├── Notifications.jsx → Page for event updates
│   └── Feedback.jsx → Page to give feedback on events
└── assets/          → Pictures, icons, and styles for the app
```

## Tech Stack

This app is built using modern web technologies. Here's what makes it work:

- **React** → The main framework for building the user interface
- **Vite** → A fast tool for developing and building the app
- **Tailwind CSS** → For making everything look beautiful and responsive
- **React Router** → Helps navigate between different pages
- **Framer Motion** → Adds smooth animations and transitions
- **Lucide React & React Icons** → Provides nice icons throughout the app

## Installation & Setup (Step-by-Step)

Ready to run this app on your computer? Follow these simple steps:

### Step 1: Get the Code
First, download the project to your computer:
```
git clone https://github.com/your-username/one-stop-society-event-planner.git
cd one-stop-society-event-planner
```

### Step 2: Install Dependencies
Install all the tools the app needs:
```
npm install
```

### Step 3: Run the App
Start the app and see it in your browser:
```
npm run dev
```
Open your web browser and go to `http://localhost:5173` to see the app!

### Step 4: Build for Production (Optional)
When you're ready to share your app with others:
```
npm run build
```

## Usage Guide

Welcome to your campus event hub! Here's how to use the app like a pro:

### Getting Started
1. **Visit the Homepage**: You'll see a big welcome banner and upcoming events
2. **Browse Categories**: Click "Browse Events" to see different types of events
3. **Create an Account**: Click "Get Started" to sign up for free

### Navigating the App
- **Navbar**: The top bar helps you jump to different parts of the app
- **Hero Section**: The big banner on the homepage with the app title
- **Upcoming Events**: Small cards showing events with dates and locations
- **Footer**: Links at the bottom of every page

### Using Key Features
- **EventCard**: Each event is shown in a small box with:
  - Picture of the event
  - Title and description
  - Date, time, and location
  - Category tag (like "Sports" or "Cultural")

- **Dashboard**: After logging in, this is your personal space to:
  - See events you've registered for
  - Manage your account settings

- **Categories Page**: Choose from different event types:
  - Sports: Games and tournaments
  - Cultural: Festivals and celebrations
  - Islamic: Religious events and lectures
  - Musical: Concerts and performances
  - Societies: Events from student clubs

### Tips for Beginners
- Start by browsing events without an account
- Create an account to save your favorite events
- Check notifications for updates on events you're interested in
- Use the feedback page to share your experience after attending events

## Screenshots / Demo

Here are some pictures of the app in action:

![Home Page](./screenshots/home.png)
*This is what the homepage looks like with the welcome banner and upcoming events.*

![Categories Page](./screenshots/categories.png)
*Choose from different types of events here.*

![Event Details](./screenshots/event-details.png)
*See all the information about a specific event.*

*Note: Add your actual screenshots to a `screenshots/` folder in the project.*

## Contributing

Want to help make this app even better? We'd love your help! Here's how:

1. **Fork the Repository**: Click the "Fork" button on GitHub
2. **Create a New Branch**: Make your changes on a separate branch
   ```
   git checkout -b my-awesome-feature
   ```
3. **Make Your Changes**: Add new features or fix bugs
4. **Test Your Changes**: Make sure everything works
5. **Submit a Pull Request**: Send us your changes to review

Please follow these guidelines:
- Write clear commit messages
- Test your changes before submitting
- Follow the existing code style
- Add comments to explain complex code

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

Happy event planning! 🎉
