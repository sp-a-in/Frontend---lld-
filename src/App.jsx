import { RouterProvider } from 'react-router-dom';
import { router } from './router';

export default function App() {
  // One provider to rule them all
  return <RouterProvider router={router} />;
}