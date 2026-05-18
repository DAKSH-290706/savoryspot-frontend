import React, {
  createContext,
  useState,
  useEffect,
  ReactNode,
  useContext,
} from 'react';

import AsyncStorage from '@react-native-async-storage/async-storage';

const lightTheme = {
  background: '#FFFFFF',
  card: '#F5F5F5',
  text: '#000000',
  subText: '#666666',
  border: '#E5E5E5',
  primary: '#FF6B00',
};

const darkTheme = {
  background: '#121212',
  card: '#1E1E1E',
  text: '#FFFFFF',
  subText: '#AAAAAA',
  border: '#333333',
  primary: '#FF6B00',
};

type ThemeType = typeof lightTheme;

type ThemeContextType = {
  dark: boolean;
  theme: ThemeType;
  toggleTheme: () => void;
};

export const ThemeContext =
  createContext<ThemeContextType>({
    dark: true,
    theme: darkTheme,
    toggleTheme: () => {},
  });

export const ThemeProvider = ({
  children,
}: {
  children: ReactNode;
}) => {

  const [dark, setDark] =
    useState<boolean>(true);

  useEffect(() => {
    loadTheme();
  }, []);

  const loadTheme = async () => {

    try {

      const savedTheme =
        await AsyncStorage.getItem('THEME');

      if (savedTheme !== null) {

        setDark(JSON.parse(savedTheme));

      }

    } catch (error) {

      console.log('Error loading theme');

    }

  };

  const toggleTheme = async () => {

    try {

      const newTheme = !dark;

      setDark(newTheme);

      await AsyncStorage.setItem(
        'THEME',
        JSON.stringify(newTheme),
      );

    } catch (error) {

      console.log('Error saving theme');

    }

  };

  return (

    <ThemeContext.Provider
      value={{
        dark,
        theme: dark
          ? darkTheme
          : lightTheme,
        toggleTheme,
      }}
    >

      {children}

    </ThemeContext.Provider>

  );
};

export const useTheme = () => {
  return useContext(ThemeContext);
};