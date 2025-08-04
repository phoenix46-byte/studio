# AstroWarriors - A Firebase Studio Project

This is a Next.js starter project created in Firebase Studio. It's a sci-fi themed game lobby UI that uses Genkit and Google's Gemini models to power AI-based map and character generation.

## Getting Started on Your Local Machine

Follow these instructions to get the project running on your local computer for development and testing.

### Prerequisites

- **Node.js**: Make sure you have Node.js (version 18 or higher) installed. You can download it from [nodejs.org](https://nodejs.org/).
- **npm**: npm is the package manager for Node.js and is included with your Node.js installation.

### 1. Set Up Environment Variables

This project requires an API key for the Google AI services that power the map and character generation.

1.  **Get a Gemini API Key**: Obtain a free API key from [Google AI Studio](https://aistudio.google.com/app/apikey).
2.  **Create an Environment File**: In the root directory of the project, create a new file named `.env`.
3.  **Add the API Key**: Open the `.env` file and add your Gemini API key as follows:

    ```
    GEMINI_API_KEY=YOUR_API_KEY_HERE
    ```
    Replace `YOUR_API_KEY_HERE` with the actual key you obtained.

### 2. Install Dependencies

Open a terminal in the root directory of the project and run the following command to install all the necessary packages:

```bash
npm install
```

### 3. Run the Development Servers

This project requires two development servers to be running simultaneously in two separate terminals: one for the Next.js frontend and one for the Genkit AI flows.

**Terminal 1: Start the Next.js Frontend**

```bash
npm run dev
```

This will start the main application. You can usually access it at `http://localhost:9002`.

**Terminal 2: Start the Genkit AI Server**

```bash
npm run genkit:watch
```

This server handles all the AI-powered generation requests. It will watch for any changes you make to the AI flows.

### 4. Access the Application

Once both servers are running, open your web browser and navigate to `http://localhost:9002`. You should see the AstroWarriors login page.

That's it! You now have the full application running locally.