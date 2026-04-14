# Loan Matrix - Advanced Loan Default Prediction Platform

A comprehensive AI-powered platform for loan default prediction and risk analysis using advanced machine learning techniques including LDA (Latent Dirichlet Allocation) topic modeling.

## Features

- **AI-Powered Predictions**: Advanced machine learning models for accurate loan default risk assessment
- **Topic Modeling**: LDA-based analysis to discover hidden patterns in loan applications
- **Interactive Dashboard**: Real-time visualizations and analytics
- **Power BI Integration**: Embed Power BI dashboards directly in your application
- **3D Data Visualization**: Immersive charts for better data understanding
- **PWA Support**: Installable web app
- **Dark Mode**: Modern UI with theme switching
- **AI Chatbot**: Intelligent assistant for loan-related queries
- **Multi-language Support**: Ready for internationalization
- **Accessibility**: WCAG compliant design
- **Performance Optimized**: Fast loading with code splitting

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **UI**: Tailwind CSS, ShadCN UI, Radix UI
- **3D Graphics**: Three.js, React Three Fiber
- **State Management**: React Query, Context API
- **Routing**: React Router
- **Forms**: React Hook Form, Zod validation
- **Charts**: Recharts
- **SEO**: React Helmet Async
- **Analytics**: Google Analytics 4
- **PWA**: Service Worker, Web App Manifest

## Getting Started

1. Clone the repository
2. Install dependencies: `npm install`
3. (Optional) Configure Power BI integration - see [POWERBI_SETUP.md](./POWERBI_SETUP.md)
4. Start development server: `npm run dev`
5. Open [http://localhost:8080](http://localhost:8080)

## Power BI Integration

This project includes Power BI dashboard embedding capabilities. To connect your Power BI dashboard:

1. See the detailed setup guide: [POWERBI_SETUP.md](./POWERBI_SETUP.md)
2. Publish your `bank loan dashboard.pbix` file to Power BI Service
3. Configure environment variables in `.env` file
4. The dashboard will appear automatically on the Dashboard page

## Build for Production

```bash
npm run build
```

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/38c93a15-3268-4827-97b5-f819f82b2e0c) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/features/custom-domain#custom-domain)
