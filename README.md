# Pinterest Clone

A full-stack Pinterest clone built with Node.js, Express, MongoDB, and EJS. This project demonstrates core social media functionalities including user authentication, image uploading, post creation, and a global feed.

## 🚀 Features

*   **User Authentication:** Secure signup, login, and logout functionality using `passport-local-mongoose`.
*   **Profile Management:** Users can view their profile and upload/update their profile picture.
*   **Create Pins (Posts):** Users can upload images with titles and descriptions to create new pins.
*   **Global Feed:** A feed displaying pins from all users.
*   **User-Specific Boards/Pins:** A dedicated page to view only the pins uploaded by the currently logged-in user.
*   **Secure Routing:** Protected routes that ensure only authenticated users can access the feed, profile, and post creation pages.

## 🛠️ Tech Stack

*   **Backend:** Node.js, Express.js
*   **Database:** MongoDB, Mongoose
*   **Authentication:** Passport.js, express-session
*   **File Uploads:** Multer (with UUID for unique filenames)
*   **Frontend:** EJS (Embedded JavaScript templates), Tailwind CSS (via CDN), Remix Icons

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
*   [Node.js](https://nodejs.org/)
*   [MongoDB](https://www.mongodb.com/try/download/community) (Running locally or via MongoDB Atlas)

## ⚙️ Installation & Setup

1.  **Clone the repository** (if applicable):
    ```bash
    git clone <your-repo-url>
    cd <your-project-folder>
    ```
    *(If you followed the tutorial from scratch using `express-generator`, navigate to your generated app folder).*

2.  **Install dependencies:**
    ```bash
    npm install
    ```
    Ensure the following core packages are in your `package.json`:
    ```bash
    npm install mongoose passport passport-local passport-local-mongoose express-session multer uuid
    ```

3.  **Start MongoDB:**
    Make sure your local MongoDB server is running. The default connection string in the code is `mongodb://127.0.0.1:27017/pin`.

4.  **Run the application:**
    ```bash
    npx nodemon
    ```
    *or*
    ```bash
    npm start
    ```

5.  **Open in Browser:**
    Navigate to `http://localhost:3000` to see the app running.

## 📂 Folder Structure

```text
├── public/
│   ├── images/
│   │   └── uploads/    # Uploaded pins and profile pictures are stored here
│   └── stylesheets/
│       └── style.css   # Custom CSS overrides
├── routes/
│   ├── index.js        # Main routing and logic (Auth, Feed, Post creation)
│   ├── post.js         # Mongoose schema for Posts (Pins)
│   ├── users.js        # Mongoose schema for Users
│   └── multer.js       # Multer configuration for file uploads
├── views/
│   ├── partials/
│   │   ├── header.ejs  # Top navigation and CDN links
│   │   └── footer.ejs  # Closing HTML tags
│   ├── index.ejs       # Login page
│   ├── register.ejs    # Signup page
│   ├── profile.ejs     # User profile page
│   ├── feed.ejs        # Global feed
│   ├── add.ejs         # Create new post page
│   └── show.ejs        # Show specific user's posts
├── app.js              # Express app entry point & Passport config
└── package.json
```

## 📝 Usage Guide

1.  **Sign Up:** Create a new account on the `/register` page.
2.  **Profile Image:** Click the pencil icon on your profile page to upload a profile picture.
3.  **Create Pin:** Click "Add New Post", select an image, write a title and description, and submit.
4.  **View Feed:** Go to the Feed to see pins uploaded by you and other users.

## 🤝 Acknowledgments
*   Icons provided by [Remix Icon](https://remixicon.com/).
*   Styling by [Tailwind CSS](https://tailwindcss.com/).
