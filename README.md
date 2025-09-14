# Sentinel AI Web - Quantum Neural Penetration Testing Platform

A sophisticated cybersecurity dashboard built with React, TypeScript, and Three.js featuring advanced AI-powered penetration testing capabilities.

## Features

- **Quantum Core Dashboard**: Real-time system monitoring with 3D network visualization
- **AI Assistant Chat**: Interactive cybersecurity analysis and recommendations
- **Neural Scanner Engine**: Advanced port scanning with AI-powered analysis
- **Neural Terminal**: Command-line interface for penetration testing tools
- **Real-time Threat Intelligence**: Live threat feed with severity classification
- **System Monitoring**: CPU, GPU, memory, and network performance tracking

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS with custom cyber-themed animations
- **3D Graphics**: Three.js for network visualization
- **Icons**: Custom SVG icons for cybersecurity theme
- **Build Tool**: Vite for fast development and building

## Project Structure

```
src/
├── components/          # React components
│   ├── Dashboard.tsx    # Main dashboard with metrics and visualizations
│   ├── Chat.tsx         # AI assistant chat interface
│   ├── Scanner.tsx      # Port scanner with AI analysis
│   ├── Terminal.tsx     # Command-line terminal interface
│   ├── Sidebar.tsx      # Navigation sidebar
│   ├── MetricCard.tsx   # Reusable metric display card
│   ├── ThreatCard.tsx   # Threat information card
│   └── ThreatVisualization.tsx # 3D network visualization
├── icons/               # Custom SVG icons
│   └── index.tsx        # Icon components export
├── types/               # TypeScript type definitions
│   └── index.ts         # Interface definitions
├── App.tsx              # Main application component
├── main.tsx             # Application entry point
└── index.css            # Global styles and Tailwind imports
```

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd sentinel-ai-web
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

## Development

The application uses Vite for fast development with hot module replacement. The development server runs on `http://localhost:3000`.

### Key Features

- **Real-time Data Simulation**: Generates realistic cybersecurity metrics and threat data
- **3D Visualization**: Interactive Three.js network topology with animated nodes
- **Responsive Design**: Mobile-first design with collapsible sidebar
- **Type Safety**: Full TypeScript implementation with strict type checking
- **Modern React**: Uses React 18 with hooks and functional components

### Customization

- **Themes**: Modify colors in `tailwind.config.js` and `src/index.css`
- **Icons**: Add new icons in `src/icons/index.tsx`
- **Components**: Extend functionality by adding new components in `src/components/`
- **Types**: Add new interfaces in `src/types/index.ts`

## Security Note

This is a demonstration application for cybersecurity education and visualization purposes. The penetration testing features are simulated and should not be used for actual security testing without proper authorization.

## License

This project is for educational and demonstration purposes only.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## Support

For questions or issues, please open an issue in the repository.