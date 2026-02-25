import '@/app/i18n';
import { useAuthInitialization } from '@/app/hooks/useAuthInitialization';
import { AppRouter } from '@/app/routes/AppRouter';
import { StoreProvider } from '@/app/providers/StoreProvider';
import { useThemeLanguageSync } from '@/app/hooks/useThemeLanguageSync';
import { selectIsAuthInitialized } from '@/entities/user';
import { useAppSelector } from '@/shared/hooks/useAppSelector';
import { ErrorBoundary } from '@/shared/ui/error-boundary';
import { Spinner } from '@/shared/ui/spinner';

const AppContent = (): JSX.Element => {
  useThemeLanguageSync();
  useAuthInitialization();

  const initialized = useAppSelector(selectIsAuthInitialized);

  if (!initialized) {
    return (
      <main className="app-fallback">
        <Spinner />
      </main>
    );
  }

  return <AppRouter />;
};

export const App = (): JSX.Element => (
  <ErrorBoundary>
    <StoreProvider>
      <AppContent />
    </StoreProvider>
  </ErrorBoundary>
);
