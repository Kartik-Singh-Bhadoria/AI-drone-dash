# AI Drone Dashboard

A cutting-edge hybrid-electric UAV propulsion optimization system dashboard built for the IIT Indore × HAL Challenge. This project combines real-time visualization, AI-powered assistance, and advanced 3D rendering to provide comprehensive insights into drone propulsion systems.

## 🚀 Features

- **Real-Time Monitoring**: Live dashboard with dynamic charts and metrics
- **AI-Powered Assistant**: Gemini-powered propulsion design advisor with natural language queries
- **3D Visualization**: Three.js-powered interactive 3D rendering of drone systems
- **Interactive Analytics**: Recharts-based data visualization for performance metrics
- **Modern UI**: Beautiful, responsive design built with React and Tailwind CSS
- **Smooth Animations**: Framer Motion for fluid, professional animations
- **Dark Mode**: Optimized for extended viewing sessions with dark theme

## 📋 Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Gemini API Key (for AI assistant features)

## 🛠️ Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/Kartik-Singh-Bhadoria/AI-drone-dash.git
   cd AI-drone-dash
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   ```bash
   cp .env.example .env.local
   ```
   
   Add your Gemini API key:
   ```
   VITE_GEMINI_API_KEY=your_api_key_here
   ```

## 🎯 Usage

### Development

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### API Server

In a separate terminal, start the Express backend server for AI assistant:

```bash
npm run serve:api
```

The API will run on `http://localhost:3000`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm preview
```

### Lint Code

```bash
npm run lint
```

## 📦 Tech Stack

- **Frontend Framework**: React 19.2 with TypeScript
- **Build Tool**: Vite 8.1
- **Styling**: Tailwind CSS 4.3 with Tailwind Merge
- **3D Graphics**: Three.js 0.185
- **Data Visualization**: Recharts 3.10
- **Animations**: Framer Motion 12.42
- **UI Components**: Lucide React Icons
- **Effects**: Canvas Confetti
- **Backend**: Express 5.2
- **Linting**: Oxlint 1.71

## 📂 Project Structure

```
AI-drone-dash/
├── src/
│   ├── main.tsx              # React entry point
│   ├── App.tsx               # Main application component
│   ├── components/           # React components
│   ├── styles/              # CSS modules and styles
│   └── lib/                 # Utility functions
├── public/                   # Static assets
├── index.html               # HTML template
├── server.js                # Express backend server
├── vite.config.ts          # Vite configuration
├── tailwind.config.ts      # Tailwind CSS config
├── tsconfig.json           # TypeScript configuration
└── package.json            # Project dependencies
```

## 🤖 AI Assistant

The dashboard includes an integrated AI assistant powered by Gemini 3.1 Flash Lite. The assistant can help with:

- Propulsion system design recommendations
- Engineering problem-solving
- Performance optimization suggestions
- Real-time technical guidance

**How it works**:
1. User submits a question through the dashboard UI
2. Frontend sends request to Express backend (`/api/assistant`)
3. Backend forwards to Gemini API with context
4. Response is streamed back and displayed in the UI

## 🌐 API Endpoints

### POST `/api/assistant`

Send a prompt to the AI assistant.

**Request**:
```json
{
  "prompt": "How do I optimize hybrid propulsion efficiency?"
}
```

**Response**:
```json
{
  "reply": "To optimize hybrid propulsion efficiency..."
}
```

## 🎨 Customization

### Environment Variables

Create a `.env.local` file in the root directory:

```env
VITE_GEMINI_API_KEY=your_gemini_api_key
VITE_API_BASE_URL=http://localhost:3000
PORT=3000
```

### Tailwind CSS

Customize the design system in `tailwind.config.ts`. The project uses a dark theme with cyan accents.

### 3D Visualization

Modify 3D models and visualization in the components that use Three.js (typically in the visualization components).

## 📊 Performance Metrics

The dashboard tracks and displays:

- Power consumption
- Efficiency ratings
- Flight duration
- Motor performance
- Battery status
- Temperature monitoring
- System health indicators

## 🔒 Security

- API keys are managed through environment variables
- Sensitive data is never exposed in client-side code
- All API calls are proxied through the backend server

## 🚀 Deployment

### Building for Production

```bash
npm run build
```

This creates an optimized build in the `dist/` directory.

### Deployment Options

The project can be deployed to:

- **Vercel**: Zero-config deployment for the frontend
- **Heroku/Railway**: For backend API server
- **Docker**: Create a containerized deployment
- **AWS/Google Cloud**: Traditional cloud deployment

## 📝 Configuration Files

- **`vite.config.ts`**: Build tool configuration
- **`tsconfig.json`**: TypeScript compiler options
- **`tailwind.config.ts`**: Tailwind CSS customization
- **`.oxlintrc.json`**: Linting rules
- **`.env.example`**: Environment variable template

## 🐛 Troubleshooting

### Issue: AI Assistant not responding

- Check that Gemini API key is correctly set in `.env.local`
- Ensure backend server is running on port 3000
- Check browser console for CORS errors

### Issue: 3D visualization not loading

- Ensure WebGL is enabled in your browser
- Check for any console errors related to Three.js
- Verify VRAM availability for large 3D models

### Issue: Build fails

- Clear `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Ensure you're using Node.js v18 or higher
- Check for TypeScript compilation errors: `npm run build`

## 📄 License

This project is part of the IIT Indore × HAL Challenge. Please refer to the project guidelines for licensing information.

## 👨‍💻 Author

- **Kartik Singh Bhadoria** - [GitHub Profile](https://github.com/Kartik-Singh-Bhadoria)

## 🙏 Acknowledgments

- IIT Indore & HAL for the challenge framework
- Google Gemini for AI capabilities
- The open-source community for amazing libraries and tools

## 📞 Support

For issues, questions, or suggestions, please open an issue on the [GitHub repository](https://github.com/Kartik-Singh-Bhadoria/AI-drone-dash/issues).

---

**Made with ❤️ for the future of drone technology**
