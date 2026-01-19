# E-Commerce Frontend

A modern e-commerce frontend application built with Angular 19, featuring authentication, product browsing, and user profiles. This project imitates the Nike webpage, and integration with the DummyJSON API.

## 🚀 Features

- **Authentication System**
  - JWT-based authentication with access and refresh tokens
  - Login and registration pages
  - Protected routes and auth guards
  - Persistent session management

- **User Profile**
  - Display user information
  - Dynamic interests extracted from user posts
  - Gradient card design with hover effects
  - Responsive layout

- **Product Management**
  - Product listing page
  - Product detail pages with image gallery
  - Product filtering and search capabilities
  - Responsive product cards

- **Modern UI/UX**
  - Clean, gradient-based design system
  - Smooth animations and transitions
  - Mobile-responsive layouts
  - Optimized images and performance

## 🛠️ Tech Stack

- **Framework:** Angular 19 (Standalone Components)
- **Language:** TypeScript
- **Styling:** SCSS with custom gradients
- **API:** DummyJSON REST API
- **State Management:** Angular Signals
- **HTTP Client:** Angular HttpClient with RxJS
- **Routing:** Angular Router with lazy loading
- **SSR:** Angular Universal (Server-Side Rendering)

## 📦 Installation

```bash
# Clone the repository
git clone <repository-url>

# Navigate to project directory
cd ecommerce-frontend

# Install dependencies
npm install
```

## 🏃 Development Server

To start a local development server, run:

```bash
npm start
# or
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## 🔐 Test Credentials

For testing the application, use these DummyJSON API credentials:

- **Username:** `emilys`
- **Password:** `emilyspass`

## 📁 Project Structure

```
src/
├── app/
│   ├── auth/                    # Authentication module
│   │   ├── pages/
│   │   │   ├── login-page/      # Login component
│   │   │   ├── register-page/   # Registration component
│   │   │   └── profile-page/    # User profile component
│   │   ├── services/
│   │   │   └── auth.service.ts  # Authentication service
│   │   └── types/
│   │       └── auth.ts          # Auth type definitions
│   ├── products/                # Products module
│   │   ├── pages/
│   │   │   ├── products-page/   # Product listing
│   │   │   └── product-detail-page/ # Product details
│   │   ├── services/
│   │   │   └── product.ts       # Product service
│   │   └── types/
│   │       └── product.ts       # Product type definitions
│   ├── shared/                  # Shared components
│   │   ├── nav/                 # Navigation component
│   │   └── breadcrumb/          # Breadcrumb component
│   ├── app.ts                   # Root component
│   ├── app.routes.ts            # Application routes
│   └── app.config.ts            # App configuration
├── styles.scss                  # Global styles
└── index.html                   # Main HTML file
```

## 🎨 Code Scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name --standalone
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## 🏗️ Building

To build the project for production, run:

```bash
npm run build
# or
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

### Build with SSR

```bash
npm run build:ssr
```

### Serve SSR Build

```bash
npm run serve:ssr
```

## 🧪 Running Unit Tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
npm test
# or
ng test
```

## 🔌 API Integration

This project uses the [DummyJSON API](https://dummyjson.com/) for backend services:

- **Authentication:** `https://dummyjson.com/auth/login`
- **Users:** `https://dummyjson.com/users`
- **Products:** `https://dummyjson.com/products`
- **Posts:** `https://dummyjson.com/posts`

## 🎯 Key Features Implementation

### Authentication Flow
- JWT tokens stored in localStorage
- Automatic token refresh
- Protected routes with auth guards
- Server-side rendering compatibility with `isPlatformBrowser` checks

### State Management
- Angular Signals for reactive state
- Computed signals for derived state (e.g., `isAuthenticated`)
- Efficient change detection

### Styling Approach
- Custom SCSS with CSS variables
- Gradient-based design system
- Mobile-first responsive design
- Smooth transitions and hover effects

## 🌐 Environment

The application uses platform checks for SSR compatibility:

```typescript
if (isPlatformBrowser(this.platformId)) {
  // Browser-only code (e.g., localStorage access)
}
```

## 📝 Additional Resources

- [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli)
- [Angular Documentation](https://angular.dev)
- [DummyJSON API Documentation](https://dummyjson.com/docs)
- [Angular Signals Guide](https://angular.dev/guide/signals)

## 📄 License

This project is open source and available under the MIT License.
