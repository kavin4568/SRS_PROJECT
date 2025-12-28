import React from 'react';
import { AppProvider } from './context/AppContext';
import Main from './components/Main';

function App() {
  return (
    <AppProvider>
      <Main />
    </AppProvider>
  );
}

export default App;
