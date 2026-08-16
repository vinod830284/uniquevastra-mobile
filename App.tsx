import React, { useEffect } from 'react';
import { StatusBar, useColorScheme } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import { store } from './src/store';
import { initAuthThunk } from './src/features/auth/store/authThunks';
import { RootNavigator } from './src/app/navigation/RootNavigator';
import { QueryProvider } from './src/app/providers/QueryProvider';
import { useAuthStore } from './src/store';

import Toast from 'react-native-toast-message';
import { toastConfig } from './src/shared/components/AppToast/AppToast';

function AppContent(): React.JSX.Element {
  const isDarkMode = useColorScheme() === 'dark';

  useEffect(() => {
    store.dispatch(initAuthThunk());
    useAuthStore.getState().initAuth();
  }, []);

  return (
    <SafeAreaProvider>
      <QueryProvider>
        <NavigationContainer>
          <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
          <RootNavigator />
          <Toast config={toastConfig} />
        </NavigationContainer>
      </QueryProvider>
    </SafeAreaProvider>
  );
}

function App(): React.JSX.Element {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}

export default App;
