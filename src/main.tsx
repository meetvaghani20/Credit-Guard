import { createRoot } from "react-dom/client";
import { StrictMode } from "react";
import { AuthProvider } from "./contexts/AuthContext";
import "./index.css";

// Render the app with error handling
const rootElement = document.getElementById("root");
if (!rootElement) {
  throw new Error("Root element '#root' not found in index.html");
}

async function renderApp() {
  const isAdmin = window.location.pathname.startsWith('/admin');
  const App = isAdmin
    ? (await import('./admin/App')).default
    : (await import('./customer/App')).default;

  try {
    createRoot(rootElement).render(
      <StrictMode>
        <AuthProvider>
          <App />
        </AuthProvider>
      </StrictMode>
    );
    console.log("App rendered successfully");
  } catch (error) {
    console.error("Failed to render app:", error);
    rootElement.innerHTML = `
      <div style="padding: 20px; font-family: Arial, sans-serif;">
        <h1>Error Loading Application</h1>
        <p>There was an error loading the application. Please check the console for details.</p>
        <p>Error: ${error instanceof Error ? error.message : String(error)}</p>
        <button onclick="window.location.reload()">Reload Page</button>
      </div>
    `;
  }
}

renderApp();
