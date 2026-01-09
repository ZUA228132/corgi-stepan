import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

try {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
} catch (error) {
  // Emergency UI if the app crashes completely
  console.error("CRITICAL APP ERROR:", error);
  rootElement.innerHTML = `
    <div style="
      height: 100vh; 
      display: flex; 
      flex-direction: column; 
      justify-content: center; 
      align-items: center; 
      background: #000; 
      color: #ff4d00; 
      font-family: monospace; 
      text-align: center;
      padding: 20px;
    ">
      <h1 style="font-size: 24px; margin-bottom: 20px;">SYSTEM MALFUNCTION</h1>
      <p style="color: white; margin-bottom: 20px;">The interface failed to load.</p>
      <pre style="background: #111; padding: 20px; border: 1px solid #333; border-radius: 8px; max-width: 800px; overflow: auto; color: #ff7337;">
        ${error instanceof Error ? error.message : JSON.stringify(error)}
      </pre>
    </div>
  `;
}