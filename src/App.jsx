import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import TextToSign from './pages/TextToSign';
import SignToText from './pages/SignToText';
import AnnouncementDiff from './pages/AnnouncementDiff';
import AdaptiveDisplay from './pages/AdaptiveDisplay';
import ClarificationDemo from './pages/ClarificationDemo';
import HistoryPage from './pages/HistoryPage';
import AboutProject from './pages/AboutProject';

function PageRouter() {
  const { activePage } = useApp();

  switch (activePage) {
    case 'text-to-sign':
      return <TextToSign />;
    case 'sign-to-text':
      return <SignToText />;
    case 'announcement':
      return <AnnouncementDiff />;
    case 'adaptive':
      return <AdaptiveDisplay />;
    case 'clarification':
      return <ClarificationDemo />;
    case 'history':
      return <HistoryPage />;
    case 'about':
      return <AboutProject />;
    case 'dashboard':
    default:
      return <Dashboard />;
  }
}

export default function App() {
  return (
    <AppProvider>
      <Layout>
        <PageRouter />
      </Layout>
    </AppProvider>
  );
}
