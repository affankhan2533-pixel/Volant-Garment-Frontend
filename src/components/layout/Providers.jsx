'use client';
import { ThemeProvider } from 'next-themes';
import CartDrawer from '../common/CartDrawer.jsx';
import ToastContainer from '../common/ToastContainer.jsx';
import ScrollProgress from '../common/ScrollProgress.jsx';
import LoadingScreen from '../common/LoadingScreen.jsx';
import CustomCursor from '../common/CustomCursor.jsx';

export default function Providers({ children }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
      <LoadingScreen />
      <ScrollProgress />
      <CustomCursor />
      {children}
      <CartDrawer />
      <ToastContainer />
    </ThemeProvider>
  );
}
