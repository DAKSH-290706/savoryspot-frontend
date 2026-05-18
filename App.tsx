import React from 'react';

import { ThemeProvider } from './src/screens/context/ThemeContext';

import RootNavigator from './src/navigation/RootNavigator';

const App = () => {

  return (

    <ThemeProvider>

      <RootNavigator />

    </ThemeProvider>

  );
};

export default App;