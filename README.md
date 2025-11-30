# Employee Task Tracker - ProU Technology

A modern, responsive web application for managing and tracking employee tasks built with Next.js 15, TypeScript, and Tailwind CSS.

![Employee Task Tracker](https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&h=400&fit=crop)

## Live Vercel Project Link - https://employee-task-tracker-omega.vercel.app/ 

## 🚀 Features

### Core Functionality
- **📊 Dashboard Summary** - Real-time statistics showing:
  - Total tasks across all employees
  - Completion percentage with visual progress bar
  - Task breakdown by status (Pending, In Progress, Completed)
  - Team overview with employee count and average tasks

- **👥 Employee Management** - View all employees with:
  - Employee cards displaying name, role, and avatar
  - Task count badges
  - Individual task lists with status indicators

- **🔍 Task Filtering** - Filter tasks by status:
  - All Tasks (default view)
  - Pending tasks only
  - In Progress tasks only
  - Completed tasks only

- **➕ Add New Tasks** - Modal form with validation:
  - Select employee from dropdown
  - Enter task title (3-100 characters)
  - Choose task status
  - Form validation with error messages
  - Loading state during submission

- **💾 LocalStorage Persistence** - All data persists across page refreshes:
  - Automatic saving when data changes
  - Load saved data on page load
  - Reset functionality to restore default mock data

### UI/UX Features
- ✨ **Modern Design** - Clean, professional interface with shadcn/ui components
- 📱 **Fully Responsive** - Optimized for desktop, tablet, and mobile devices
- 🎨 **Smooth Animations** - Hover effects, transitions, and loading states
- 🌓 **Dark Mode Support** - Built-in dark mode compatibility
- 🎯 **Intuitive Navigation** - Easy-to-use interface with clear visual hierarchy
- 🔄 **Loading States** - Spinner during data loading and form submission
- 🎭 **Status Icons** - Visual indicators for task statuses
- 📈 **Interactive Cards** - Hover animations on cards for better UX

## 🛠️ Technologies Used

### Framework & Language
- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **React 19** - Latest React features

### UI Components & Styling
- **Tailwind CSS v4** - Utility-first CSS framework
- **shadcn/ui** - High-quality React components
- **Radix UI** - Accessible component primitives
- **Lucide React** - Beautiful icon library

### Form Management
- **React Hook Form** - Performant form validation

### State Management
- **React Hooks** - useState, useEffect for local state
- **LocalStorage API** - Client-side data persistence

## 📋 Project Structure

```
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout with metadata
│   │   ├── page.tsx            # Main page with state management
│   │   └── globals.css         # Global styles and theme
│   ├── components/
│   │   ├── Dashboard.tsx       # Dashboard with statistics
│   │   ├── EmployeeList.tsx    # Employee cards with tasks
│   │   ├── TaskFilter.tsx      # Status filter buttons
│   │   ├── AddTaskModal.tsx    # Add task form modal
│   │   └── ui/                 # shadcn/ui components
│   └── lib/
│       ├── types.ts            # TypeScript interfaces
│       ├── mockData.ts         # Initial employee data
│       ├── localStorage.ts     # LocalStorage utilities
│       └── utils.ts            # Utility functions
├── public/                     # Static assets
├── package.json                # Dependencies
└── README.md                   # This file
```

## 🚦 Getting Started

### Prerequisites
- Node.js 18+ or Bun runtime
- npm, yarn, pnpm, or bun package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd employee-task-tracker
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   bun install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   bun dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📱 Usage Guide

### Viewing the Dashboard
- The dashboard displays at the top with key metrics
- View total tasks, completion percentage, and status breakdown
- Monitor team performance at a glance

### Filtering Tasks
- Use the filter buttons below "Employees & Tasks" section
- Click "All Tasks" to view everything
- Click specific statuses to filter the view
- Employee cards update automatically based on the selected filter

### Adding a New Task
1. Click the "Add New Task" button in the header
2. Select an employee from the dropdown
3. Enter a task title (minimum 3 characters)
4. Choose the task status
5. Click "Add Task" to save

### Resetting Data
- Click "Reset Data" button in the header
- Confirm the action in the dialog
- Application reloads with default mock data

## 🎯 Key Components

### Dashboard Component
Displays aggregate statistics with animated cards showing:
- Total tasks with blue theme
- Completed tasks with green theme and percentage badge
- In progress tasks with yellow theme
- Pending tasks with orange theme
- Team overview section with progress bar

### EmployeeList Component
Shows employee cards with:
- Avatar with initials
- Name and role
- Task count badge
- List of tasks with status indicators
- Hover effects for better interactivity

### TaskFilter Component
Provides filtering options:
- "All Tasks" - Shows everything
- "Pending" - Shows only pending tasks
- "In Progress" - Shows only in-progress tasks
- "Completed" - Shows only completed tasks
- Visual indicators with colored dots

### AddTaskModal Component
Modal dialog with form:
- Employee selection dropdown
- Task title input with validation
- Status selection
- Form validation messages
- Submit and cancel buttons
- Loading state during submission

## 💡 Design Decisions & Assumptions

### State Management
- Used React hooks (useState, useEffect) for local state management
- No external state management library needed for this scope
- Data flows from parent (page.tsx) to child components via props

### Data Persistence
- LocalStorage chosen for simplicity and no backend requirement
- Data automatically saves on every change
- Graceful fallback to mock data if localStorage fails
- SSR-safe implementation with client-side checks

### Form Validation
- react-hook-form for performant validation
- Client-side validation only (no backend)
- User-friendly error messages
- Required field indicators with asterisks

### Component Structure
- Modular, reusable components
- Each component has a single responsibility
- Props-based communication between components
- TypeScript interfaces for type safety

### UI/UX Decisions
- Mobile-first responsive design
- Consistent color scheme for task statuses
- Smooth animations for better user experience
- Loading states to indicate async operations
- Confirmation dialog for destructive actions

## 🎨 Mock Data

The application includes 5 employees with various roles:
- **Alice Johnson** - Frontend Developer (3 tasks)
- **Bob Smith** - Backend Developer (3 tasks)
- **Carol Martinez** - UI/UX Designer (2 tasks)
- **David Chen** - Full Stack Developer (4 tasks)
- **Emma Wilson** - DevOps Engineer (2 tasks)

Total: 14 initial tasks across 5 employees

## 🧪 Testing the Application

### Manual Testing Checklist
- ✅ Dashboard shows correct statistics
- ✅ All employees display with their tasks
- ✅ Filtering works for each status
- ✅ Adding a new task updates the UI
- ✅ Data persists after page refresh
- ✅ Reset data functionality works
- ✅ Form validation prevents invalid submissions
- ✅ Responsive design works on mobile
- ✅ Dark mode displays correctly
- ✅ Animations and hover effects function

## 📝 Future Enhancements

Potential features for future development:
- 🔐 User authentication
- 🗄️ Backend API integration
- ✏️ Edit/delete task functionality
- 🔄 Drag-and-drop task status updates
- 📊 Advanced analytics and charts
- 🔔 Notifications for task updates
- 👤 User profile management
- 🔍 Search functionality
- 📅 Due dates and calendar view
- 🏷️ Task tags and categories

## 🤝 Contributing

This is an internship assignment project. For contributions:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is created as part of the ProU Technology Frontend Development Internship Assignment.

## 👨‍💻 Development Notes

### Code Quality
- Consistent naming conventions
- Comprehensive TypeScript types
- Clean, readable code structure
- Comments where needed
- Proper error handling

### Performance
- Efficient re-renders with React hooks
- Optimized component structure
- Minimal bundle size
- Fast load times

### Accessibility
- Semantic HTML
- ARIA labels from Radix UI
- Keyboard navigation support
- Screen reader friendly

## 📞 Support

For questions or issues, please create an issue in the repository or contact the development team.

---

**Built with ❤️ for ProU Technology Frontend Internship Challenge**
