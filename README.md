
# AI Chatbot

A clean, minimal AI chatbot application powered by OpenAI's GPT models. This application provides a simple and elegant interface to interact with an AI assistant.

## Features

- Clean and minimal user interface
- Text input with send button
- Chat bubbles showing user and AI messages
- Loading indicator while waiting for AI responses
- Message history that persists during the session
- Local storage for API key

## Getting Started

These instructions will get your copy of the project up and running on your local machine.

### Prerequisites

- Node.js (v14 or newer)
- npm or yarn
- An OpenAI API key (get one at [https://platform.openai.com/account/api-keys](https://platform.openai.com/account/api-keys))

### Installation

1. Clone the repository

```bash
git clone <your-repo-url>
cd ai-chatbot
```

2. Install dependencies

```bash
npm install
# or
yarn install
```

3. Start the development server

```bash
npm run dev
# or
yarn dev
```

4. Open your browser and navigate to `http://localhost:8080`

### Using the Application

1. Enter your OpenAI API key in the configuration section at the top
2. Click "Save" to store your API key locally
3. Type your message in the input box and press Enter or click the Send button
4. Wait for the AI to respond

## Security Note

Your OpenAI API key is stored locally in your browser's localStorage and is never sent to our servers. It's used only for making direct API calls to OpenAI from your browser.

## Built With

- [React](https://reactjs.org/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [OpenAI API](https://platform.openai.com/)

## License

This project is licensed under the MIT License.
