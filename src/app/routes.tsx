import { createBrowserRouter, Navigate } from 'react-router-dom';
import { RootLayout } from './layout/RootLayout';
import { HomePage } from '../pages/Home/HomePage';
import { TestPage } from '../pages/Test/TestPage';
import { ResultsPage } from '../pages/Results/ResultsPage';
import { ResourcesPage } from '../pages/Resources/ResourcesPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'introduction', element: <Navigate to="/test" replace /> }, // old link: the disclaimer now opens over the test
      { path: 'test', element: <TestPage /> },
      { path: 'results', element: <ResultsPage /> },
      { path: 'resources', element: <ResourcesPage /> },
    ],
  },
]);
