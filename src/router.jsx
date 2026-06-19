import { createBrowserRouter } from 'react-router-dom';
import { MainLayout } from './layouts/MainLayout';
import { HomePage } from './pages/HomePage';
import { SettingsPage } from './pages/SettingsPage';
import { RandomPage } from './pages/RandomPage';
import { DetailedPostPage } from './pages/DetailedPostPage';
import { ImageSlider } from './components/ImageSlider';
import { PaginationPage } from './pages/PaginationPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />, // The structural frame
    children: [
      {
        index: true, // This means the default path state ( '/' )
        element: <HomePage />
      },
      {
        path: 'settings', // Maps to '/settings'
        element: <SettingsPage />
      },
      {
        path: 'random',
        element: <RandomPage />
      },
      {
        path: 'post',
        element: <DetailedPostPage />
      },
      {
        path: "/image-slider",
        element: <ImageSlider />
      },
      {
        path: "/pagination",
        element: <PaginationPage />
      }
    ]
  }
]);