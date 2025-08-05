# 🏏 Cricket Scorer - Professional Cricket Scoring Web Application

A modern, fully responsive cricket scoring web application built with React, TypeScript, and Tailwind CSS. Features a beautiful glassmorphism UI with comprehensive cricket scoring functionality.

## ✨ Features

### 🎯 Core Functionality
- **Complete Match Setup**: T20, ODI, and Test match support
- **Real-time Scoring**: Track runs, wickets, overs, and extras
- **Player Management**: Monitor batsmen and bowler statistics
- **Extras Handling**: Wide, No-ball, Bye, and Leg Bye support
- **Dismissal Tracking**: Comprehensive wicket recording
- **Over Management**: Automatic over progression and history
- **Strike Rotation**: Automatic and manual strike rotation
- **Undo/Edit**: Modify last ball or undo actions

### 🎨 UI/UX Features
- **Glassmorphism Design**: Modern dark theme with glass effects
- **Fully Responsive**: Works on mobile, tablet, and desktop
- **Sticky Scoreboard**: Always visible match information
- **Floating Action Buttons**: Easy access to scoring controls
- **Toast Notifications**: Real-time feedback for actions
- **Smooth Animations**: Professional transitions and effects

### 📊 Advanced Features
- **Run Rate Calculations**: Current and required run rates
- **Player Statistics**: Detailed batting and bowling stats
- **Over History**: Visual ball-by-ball over tracking
- **Match Persistence**: Local storage for match data
- **Keyboard Shortcuts**: Quick scoring with number keys
- **Auto-complete Overs**: Automatic over progression

## 🚀 Tech Stack

- **Frontend**: React 19 + TypeScript + Vite
- **Styling**: Tailwind CSS with custom glassmorphism
- **State Management**: Zustand with persistence
- **Icons**: React Icons (Feather Icons)
- **Notifications**: React Hot Toast
- **Build Tool**: Vite

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd cricket-scorer
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:5173`

## 🎮 How to Use

### 1. Match Setup
- Select match type (T20/ODI/Test)
- Enter team names
- Choose toss winner and batting first team
- Mock players are automatically generated

### 2. Scoring Interface
- **Run Buttons**: Click 0-6 to score runs
- **Wicket Button**: Record dismissals with details
- **Extras Panel**: Handle wides, no-balls, byes, leg byes
- **Rotate Strike**: Manual strike rotation
- **Undo**: Remove last ball
- **Next Over**: Complete current over

### 3. Player Tracking
- **Striker Stats**: Runs, balls, strike rate, boundaries
- **Non-Striker Stats**: Same batting statistics
- **Bowler Stats**: Overs, runs, wickets, economy

### 4. Over Management
- **Current Over**: Visual 6-ball display
- **Over History**: Complete match over tracking
- **Ball Details**: Color-coded ball results

## 🏗️ Project Structure

```
src/
├── components/
│   ├── MatchSetup.tsx      # Initial match configuration
│   ├── Scoreboard.tsx      # Sticky header with match info
│   ├── PlayerCard.tsx      # Current players display
│   ├── Controls.tsx        # Main scoring controls
│   ├── ExtrasPanel.tsx     # Extras handling
│   └── OverHistory.tsx     # Over tracking and history
├── store/
│   └── useScoreStore.ts    # Zustand state management
├── types/
│   └── cricket.ts         # TypeScript interfaces
├── utils/
│   └── cricketLogic.ts    # Cricket calculation utilities
└── App.tsx                # Main application component
```

## 🎯 Cricket Logic Implementation

### Scoring Rules
- **Runs**: 0-6 runs with automatic strike rotation for odd runs
- **Extras**: Wide, No-ball, Bye, Leg Bye with additional runs
- **Dismissals**: 10 different dismissal types supported
- **Overs**: 6 legal balls per over (extras don't count except Bye/Leg Bye)

### Calculations
- **Strike Rate**: (Runs / Balls) × 100
- **Economy Rate**: (Runs / Overs) × 10
- **Current Run Rate**: (Total Runs / Total Overs)
- **Required Run Rate**: (Remaining Runs / Remaining Overs)

### Match Flow
1. **First Innings**: Batting team scores
2. **Innings Break**: Automatic transition
3. **Second Innings**: Chasing team bats
4. **Match End**: Winner determination

## 🎨 Design System

### Color Palette
- **Primary**: Blue to Purple gradient
- **Success**: Green for runs and boundaries
- **Warning**: Orange for extras
- **Error**: Red for wickets
- **Neutral**: Gray for inactive elements

### Glassmorphism Effects
```css
.glass {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
}
```

### Responsive Design
- **Mobile**: Single column layout with touch-friendly buttons
- **Tablet**: Two-column layout for controls
- **Desktop**: Full three-column layout with detailed stats

## 🔧 Development

### Available Scripts
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

### State Management
The application uses Zustand for state management with persistence:

```typescript
interface ScoreStore {
  // Match state
  match: Match | null;
  isMatchSetup: boolean;
  
  // Current state
  totalRuns: number;
  totalWickets: number;
  currentOver: number;
  
  // Actions
  addRun: (runs: number) => void;
  addWicket: (type: DismissalType, player: Player) => void;
  addExtra: (type: ExtraType, runs: number) => void;
}
```

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel/Netlify
1. Push code to GitHub
2. Connect repository to Vercel/Netlify
3. Deploy automatically

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Cricket scoring rules and terminology
- React and TypeScript communities
- Tailwind CSS for styling
- Zustand for state management
- React Icons for beautiful icons

---

**Built with ❤️ for cricket enthusiasts and scorers worldwide!**
