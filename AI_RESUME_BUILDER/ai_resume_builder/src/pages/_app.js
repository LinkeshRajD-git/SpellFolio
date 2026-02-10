import '@/styles/globals.css';
import { AuthProvider } from '@/context/AuthContext';
import { ResumeProvider } from '@/context/ResumeContext';
import Sidebar from '@/components/Layout/Sidebar';
import { Toaster } from 'react-hot-toast';
import { useRouter } from 'next/router';

// Pages that should NOT show sidebar (auth pages)
const noSidebarPages = ['/login', '/signup', '/verify-otp'];

export default function App({ Component, pageProps }) {
  const router = useRouter();
  const showSidebar = !noSidebarPages.includes(router.pathname);

  return (
    <AuthProvider>
      <ResumeProvider>
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: {
              borderRadius: '10px',
              background: '#333',
              color: '#fff',
            },
          }}
        />
        {showSidebar && <Sidebar />}
        <main className={showSidebar ? 'lg:pl-60 min-h-screen transition-all duration-300' : 'min-h-screen'}>
          <Component {...pageProps} />
        </main>
      </ResumeProvider>
    </AuthProvider>
  );
}
