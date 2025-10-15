import '@/index.css'; // Import global styles to apply across the entire application

// Import RouterProvider to provide routing context to the app
import { RouterProvider } from'react-router-dom';
import appRouter from '@/router'; // Import routing configuration
import { Provider } from 'react-redux';
import appReduxStore from '@/store';


// This code defines the root component App, whose core function is to provide routing functionality to the entire application via RouterProvider.
function App() {
  return (
    /* 
    Wrap the entire app with Redux Provider component
    Purpose: Make the Redux store (appReduxStore) accessible to all child components in the app
    Child components can use hooks like useSelector (to get state) and useDispatch (to send actions) only if wrapped by this Provider
    */
     <Provider store={appReduxStore}> 
      {/* Enable client-side routing using the pre-configured router */}
      <RouterProvider router={appRouter} />
    </Provider>
  );
}

export default App;
