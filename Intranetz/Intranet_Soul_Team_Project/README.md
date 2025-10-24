# Soul Team Intranet

A modern, secure, and user-friendly intranet system built with React, TypeScript, and Tailwind CSS, powered by the innovative Soul Team methodology.

## 🌟 Features

### Soul Team Integration
- **System Architect (I-SYSTEM-001)**: Infrastructure & Security
- **UX Guardian (I-UX-001)**: User Experience & Interface Design
- **Content Sage (I-CONTENT-001)**: Content Management & Integration
- **Performance Strategist (I-PERFORMANCE-001)**: Performance & Innovation

### Core Functionality
- 🔐 **Secure Authentication** with JWT and MFA support
- 📱 **Responsive Design** with mobile-first approach
- 🎨 **Modern UI/UX** with accessibility compliance
- 📊 **Real-time Dashboard** with personalized widgets
- 📄 **Document Management** with version control
- 👥 **Team Collaboration** with user management
- 📅 **Calendar Integration** with meeting scheduling
- ⚙️ **Settings & Preferences** with customization options

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd intranet-soul-team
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
   Navigate to `http://localhost:3000`

### Demo Credentials
- **Email**: john@company.com
- **Password**: password

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Layout.tsx      # Main layout component
│   ├── SoulCard.tsx    # Soul team card component
│   └── SoulTeam.tsx    # Soul team management
├── pages/              # Page components
│   ├── Dashboard.tsx   # Main dashboard
│   ├── Documents.tsx   # Document management
│   ├── Projects.tsx    # Project tracking
│   ├── Team.tsx        # Team management
│   ├── Calendar.tsx    # Calendar & meetings
│   ├── Settings.tsx    # User settings
│   └── Login.tsx       # Authentication
├── souls/              # Soul team system
│   └── index.ts        # Soul definitions & logic
├── hooks/              # Custom React hooks
│   └── useAuth.ts      # Authentication hook
├── types/              # TypeScript definitions
│   └── index.ts        # Type definitions
├── App.tsx             # Main app component
├── main.tsx           # App entry point
└── index.css          # Global styles
```

## 🎨 Design System

### Soul Team Colors
- **System Architect**: `#1e293b` (Shadow)
- **UX Guardian**: `#f8fafc` (Light)
- **Content Sage**: `#10b981` (Nature)
- **Performance Strategist**: `#f59e0b` (Fire)

### Typography
- **Font Family**: Inter (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700

### Components
- **Soul Cards**: Interactive soul team management
- **Dashboard Widgets**: Personalized information display
- **Navigation**: Responsive sidebar and mobile navigation
- **Forms**: Accessible form components with validation

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues
- `npm run type-check` - Run TypeScript type checking

## 📱 Responsive Design

### Breakpoints
- **Mobile**: 320px - 767px
- **Tablet**: 768px - 1023px
- **Desktop**: 1024px+

### Mobile Features
- Bottom navigation for easy thumb access
- Touch-friendly interface elements
- Optimized layouts for small screens
- Progressive Web App (PWA) capabilities

## ♿ Accessibility

- **WCAG 2.1 AA** compliance
- **Screen reader** support
- **Keyboard navigation** friendly
- **High contrast** mode support
- **Focus management** for better UX

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel
```bash
npx vercel --prod
```

### Deploy to Netlify
```bash
npm run build
# Upload dist/ folder to Netlify
```

## 🔒 Security Features

- **JWT Authentication** with secure token handling
- **Role-based Access Control** (RBAC)
- **Input Validation** and sanitization
- **XSS Protection** built-in
- **CSRF Protection** implemented
- **Secure Headers** configured

## 📊 Performance

- **Lazy Loading** for optimal performance
- **Code Splitting** for faster initial load
- **Image Optimization** with lazy loading
- **Caching Strategies** implemented
- **Bundle Size** optimization

## 🧪 Testing

```bash
# Run tests (when implemented)
npm test

# Run tests in watch mode
npm test:watch

# Run tests with coverage
npm test:coverage
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Soul Team Methodology** for innovative approach
- **React** and **TypeScript** for robust development
- **Tailwind CSS** for beautiful styling
- **Framer Motion** for smooth animations
- **Lucide React** for beautiful icons

## 📞 Support

For support and questions:
- **Email**: support@soulteam.com
- **Documentation**: [docs.soulteam.com](https://docs.soulteam.com)
- **Issues**: [GitHub Issues](https://github.com/soulteam/intranet/issues)

---

**Built with ❤️ by the Soul Team Collective**




