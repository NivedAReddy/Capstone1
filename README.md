# Collegiate

Collegiate is a platform designed to help incoming college students manage their college applications. Key features include:
- Tracking application deadlines
- Allowing students to mark their progress in the application process
- Pulling college data using the College Scorecard API

# Setting Up Your Development Environment

Follow these steps to set up the project locally:

### 1. Install Node.js and npm
If you don't already have `npm` installed, you'll need to install **Node.js**, which includes `npm`. Here's how:
- **Download Node.js**: Go to the [official Node.js website](https://nodejs.org/) and download the latest LTS (Long Term Support) version for your operating system.
- **Verify Installation**: After installation, verify that Node.js and npm are installed by running the following commands in your terminal:
```
node -v
npm -v
```
These should return the installed versions of Node.js and npm.

### 2. Clone the Repository
Clone the Collegiate repository to your local machine

### 3. Install Dependencies
Install the project dependencies using npm:
```
npm install
```

## 4. Set Up the API Key
Obtain the College Scorecard API key and create a `.env` file in the **api** directory:
```
COLLEGE_SCORECARD_API_KEY=your_api_key_here
```

## 5. Start the Development Server
Return to the home directory and start the development server using `npm`.
```
cd ../
npm run dev
```
The frontend should now be running at `https://locahost:3000`.

# GitHub Workflow
To contribute to the project, follow these steps:
1. **Create a Feature Branch**:
    - Never push directly to the `main` branch.
    - Create a new branch for your feature or bug fix:
        ```
        git checkout -b feature/your-feature-name 
        ```
2. **Commit Your Changes**:
    - Make your changes and commit them with a clear message:
        ```
        git add .
        git commit -m "Add your commit message here"
        ```
3. **Push Your Branch**:
    ```
    git push origin feature/your-feature-name
    ```
4. **Open a Pull Request (PR)**:
    - Go to the GitHub repository and open a PR for your branch
    - Wait for your code to be reviewed and merged
5. **Task Management**:
    - Use the **Jira board** to track tasks and progress
    - Link your PRs to the corresponding Jira tickets using the ticket number in the PR name

# Deployment
Pushing to the `main` branch triggers an automatic deployment to production. Pleasure ensure that all changes are thoroughly tested before merging into `main`.

# Getting Help
If you have any questions or need assistance:
    Reach out or open an issue