import './index.css'; // Import global styles to apply across the entire application

// Import RouterProvider to provide routing context to the app
import { RouterProvider } from'react-router-dom';
import router from './router'; // Import routing configuration
import { Provider } from 'react-redux';
import store from './store';


// This code defines the root component App, whose core function is to provide routing functionality to the entire application via RouterProvider.
function App() {
  return (
    //
    <Provider store={store}> 
      {/*  */}
      <RouterProvider router={router} />
    </Provider>
  );
}

export default App;
