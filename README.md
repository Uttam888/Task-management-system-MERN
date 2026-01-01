
# TaskMaster Pro AI

TaskMaster Pro is a high-performance, professional task management system built to streamline team workflows. I developed this application focusing on Role-Based Access Control (RBAC), intuitive visual organization, and the integration of modern AI to solve common productivity bottlenecks.

## 🚀 Core Features

- **Advanced Task Lifecycle**: Complete CRUD operations for tasks including creation, detailed viewing, inline editing, and deletion with safety confirmations.
- **Role-Based Workspace**:
  - **Admins**: Full visibility of the 'Global Workspace', user management capabilities, and the ability to assign tasks across the team.
  - **Users**: A focused 'Personal Board' view containing only their specifically assigned tasks.
- **Dual-View Management**:
  - **Kanban Board**: A visual priority-coded board for quick identification of Urgent, High, Medium, and Low tasks.
  - **Paginated List View**: A structured table view with simulated Ajax-style pagination for handling larger datasets efficiently.
- **Smart Task Enhancement**: Integrated Google Gemini 3 Flash to provide "AI Enhancement" for task descriptions, helping users draft professional documentation in seconds.
- **Persistent State**: Reliable data persistence using a localized storage service to maintain user and task data across sessions.

## 🛠️ Technical Approach

### Architecture
I followed a **Component-Driven Architecture** to ensure the codebase remains maintainable and scalable:
- **Services Layer**: Extracted data persistence logic (`storageService.ts`) and third-party integrations (`geminiService.ts`) to keep components clean.
- **Type Safety**: Utilized TypeScript strictly for all data models (Tasks, Users, Priorities) to prevent runtime errors.
- **State Management**: Used React's `useState` and `useCallback` hooks to manage a unified application state at the root level, ensuring data consistency between different views.

### Design Choices
- **Tailwind CSS**: Chosen for its utility-first approach, allowing for a highly responsive, custom-themed UI without the overhead of heavy CSS frameworks.
- **Inter Font Family**: Selected for maximum readability in data-heavy environments.
- **Iconography**: Custom SVG implementations for all UI actions to keep the bundle size small and the design sharp.

## 🚦 Getting Started

1. **Environment Setup**: Ensure you have an `API_KEY` configured in your environment to enable the AI Enhancement features.
2. **Demo Credentials**:
   - **Admin Access**: `admin@taskmaster.com` / `password`
   - **User Access**: `john@taskmaster.com` / `password`
3. **Running the App**: Open `index.html` in any modern web browser.

## 🧠 The AI Integration
The inclusion of AI was a deliberate choice to enhance user experience. Instead of just providing a text box, the "AI Enhance" feature acts as a collaborative partner. It uses the Gemini 3 Flash model to transform simple task titles into comprehensive, two-sentence professional summaries, saving time and maintaining quality across the team's documentation.

---
**Developed with focus on performance, aesthetics, and user productivity.**
