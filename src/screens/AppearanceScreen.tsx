import React from 'react';

import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Alert,
} from 'react-native';

import {
  useTheme,
} from './context/ThemeContext';

const AppearanceScreen = () => {

  const {
    dark,
    toggleTheme,
  } = useTheme();

  return (

    <SafeAreaView
      style={[
        styles.container,
        {
          backgroundColor: dark
            ? '#0B0B0F'
            : '#FFFFFF',
        },
      ]}
    >

      {/* HEADER */}

      <View style={styles.header}>

        <Text
          style={[
            styles.title,
            {
              color: dark
                ? '#F5C542'
                : '#000000',
            },
          ]}
        >
          Appearance
        </Text>

      </View>

      {/* THEME BUTTON */}

      <TouchableOpacity
        style={[
          styles.themeButton,
          {
            backgroundColor: dark
              ? '#1A1A24'
              : '#F3F4F6',
          },
        ]}
        onPress={() => {

          toggleTheme();

          Alert.alert(
            'Theme Updated',
            dark
              ? 'Light Mode Enabled'
              : 'Dark Mode Enabled',
          );

        }}
      >

        <Text
          style={[
            styles.themeText,
            {
              color: dark
                ? '#FFFFFF'
                : '#000000',
            },
          ]}
        >

          {dark
            ? 'Switch to Light Mode'
            : 'Switch to Dark Mode'}

        </Text>

      </TouchableOpacity>

    </SafeAreaView>
  );
};

export default AppearanceScreen;

const styles = StyleSheet.create({

  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },

  header: {
    marginTop: 50,
  },

  title: {
    fontSize: 30,
    fontWeight: 'bold',
  },

  themeButton: {
    marginTop: 40,
    paddingVertical: 20,
    paddingHorizontal: 20,
    borderRadius: 18,
  },

  themeText: {
    fontSize: 16,
    fontWeight: '600',
  },

});