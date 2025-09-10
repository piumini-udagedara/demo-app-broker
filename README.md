# DemoApp - Loan Management Dashboard

A comprehensive loan management dashboard built with React, TypeScript, and Tailwind CSS. This application demonstrates modern React development practices with a focus on responsive design and user experience.

## 🚀 Features

### Three-Panel Layout
- **Borrower Pipeline (Left)**: Tabbed interface with borrower filtering by status
- **Borrower Details (Center)**: Comprehensive borrower information and AI insights
- **Broker Overview (Right)**: Broker information, onboarding workflow, and AI assistant

### Key Functionality
- ✅ Functional tab navigation with status filtering
- ✅ Active borrower selection updates center panel
- ✅ Collapsible AI Explainability section with animations
- ✅ Responsive design (mobile-first approach)
- ✅ TypeScript throughout for type safety
- ✅ Consistent spacing and alignment with Tailwind utilities
- ✅ Accessible components with proper ARIA labels
- ✅ Clean component architecture with proper separation
- ✅ Real API integration with loading states and error handling
- ✅ Toast notifications for user feedback
- ✅ Async action handling with proper loading indicators

### Technologies Used
- **React 18** with functional components and hooks
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Radix UI** components for accessibility
- **Zustand** for state management
- **Lucide React** for icons
- **Custom API service** with mock data integration

## 🏗️ Project Structure

```
src/
├── components/
│   ├── layout/
│   │   ├── Header.tsx          # Application header with branding and actions
│   │   └── Layout.tsx          # Main layout wrapper with responsive grid
│   ├── borrower/
│   │   ├── BorrowerPipeline.tsx # Left panel with tabs and borrower list
│   │   └── BorrowerDetail.tsx   # Center panel with borrower information
│   ├── broker/
│   │   └── BrokerOverview.tsx   # Right panel with broker info and workflow
│   └── ui/                      # Reusable UI components (Radix-based)
├── services/
│   └── api.ts                  # API service with mock data integration
├── hooks/
│   └── useApi.ts               # Custom hooks for API calls and async actions
├── store/
│   └── appStore.ts             # Zustand store for global state
├── types/
│   ├── index.ts                # Core TypeScript type definitions
│   └── api.ts                  # API-specific type definitions
├── api/
│   └── sample-response.json    # API documentation and sample responses
└── lib/
    └── utils.ts                # Utility functions
```

## 🔌 API Integration

The application integrates with a comprehensive API structure:

### Available Endpoints
- `GET /api/borrowers/pipeline` - Fetch borrower pipeline data
- `GET /api/borrowers/{id}` - Get detailed borrower information
- `POST /api/borrowers/{id}/request-documents` - Request additional documents
- `POST /api/borrowers/{id}/send-valuer` - Send application to valuer
- `POST /api/borrowers/{id}/approve` - Approve loan application
- `POST /api/borrowers/{id}/escalate` - Escalate to credit committee
- `GET /api/broker/{id}` - Fetch broker information
- `GET /api/onboarding/workflow` - Get onboarding workflow steps

### Data Fetching Features
- **Loading States**: Proper loading indicators during API calls
- **Error Handling**: Comprehensive error handling with retry functionality
- **Toast Notifications**: User feedback for successful/failed actions
- **Async Actions**: Non-blocking UI with loading states for user actions
- **Mock API Service**: Simulates real API behavior with network delays and error scenarios

## 🎨 Design Features

### Responsive Design
- **Desktop (≥1024px)**: Three-column side-by-side layout
- **Tablet (768-1024px)**: Stacked panels with optimized spacing
- **Mobile (<768px)**: Full-width stacked panels

### Visual Elements
- Modern card-based design with subtle shadows
- Color-coded status badges and warning indicators
- Smooth accordion animations and hover states
- Professional typography hierarchy
- Consistent 8px spacing system
- Loading spinners and skeleton states
- Toast notifications with auto-dismiss

### Accessibility
- ARIA labels for screen readers
- Keyboard navigation support
- High contrast ratios for readability
- Touch-friendly interactive elements (44px minimum)

## 📱 Responsive Breakpoints

- **Mobile**: 320px - 767px (single column, touch-optimized)
- **Tablet**: 768px - 1023px (responsive grid)
- **Desktop**: 1024px+ (three-column layout)

## 🔧 Setup Instructions

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```

4. **Preview production build:**
   ```bash
   npm run preview
   ```

## 🧪 Testing

The application includes comprehensive interaction patterns that can be tested:

### Manual Testing Checklist
- [ ] Tab navigation filters borrowers correctly
- [ ] Clicking a borrower updates the center panel
- [ ] AI Explainability accordion expands/collapses smoothly
- [ ] All buttons and interactive elements respond properly
- [ ] Layout adapts correctly across screen sizes
- [ ] Status badges display appropriate colors
- [ ] Contact information formats correctly
- [ ] Loading states display during API calls
- [ ] Error states show with retry functionality
- [ ] Toast notifications appear for user actions
- [ ] Action buttons show loading indicators when processing

### Suggested Automated Tests
- Borrower selection functionality
- Tab filtering behavior
- Accordion expand/collapse
- Responsive layout validation
- Button interaction states
- API error handling
- Loading state management
- Toast notification system

## 🎯 Key Features Demonstrated

### State Management
- Global state with Zustand for active borrower and tab selection
- Proper component re-rendering optimization
- Clean separation of concerns

### Component Architecture
- Modular, reusable components
- Proper TypeScript typing throughout
- Clean import/export structure

### User Experience
- Intuitive navigation patterns
- Clear visual feedback for interactions
- Consistent loading and error states
- Professional visual design
- Real-time feedback with toast notifications
- Non-blocking UI during async operations

### Performance
- Optimized component rendering
- Efficient state updates
- Minimal bundle size with proper tree-shaking
- Proper async/await patterns
- Error boundary handling

### API Integration
- RESTful API design patterns
- Proper error handling and retry logic
- Loading states for better UX
- Type-safe API responses
- Mock service for development
## 🚀 Production Readiness

This application demonstrates production-ready practices:
- Type-safe development with TypeScript
- Accessible UI components
- Responsive design principles
- Clean code architecture
- Performance optimization
- Proper error boundaries (extensible)
- SEO-friendly structure
- Comprehensive API integration
- User feedback systems
- Loading and error state management

The codebase follows industry best practices and is ready for further development, testing, and deployment.# BorrowerDetail
# demo-app-broker
