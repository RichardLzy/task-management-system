import { StrictMode } from'react';
// Import createRoot from react-dom/client: React 18+'s method to create a root container for rendering React components into the DOM.
import { createRoot } from'react-dom/client'; 
import App from './App'; // Import the root component App: the top-level component that organizes the entire app's structure

/* 
main.jsx (entry file) → Calls root.render(<App />) → Triggers React to parse the App component
↓
App component → Returns <RouterProvider router={router} /> → React parses RouterProvider and renders the page corresponding to the route
↓
Finally, all component content is integrated by React and rendered into the #root node in HTML via root
*/
const root = createRoot(document.getElementById('root'));
root.render(
  <StrictMode>
    <App />
  </StrictMode>
);