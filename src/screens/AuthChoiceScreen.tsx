import React from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { useTheme } from './context/ThemeContext';

const AuthChoiceScreen = ({
  navigation,
}: any) => {

  const { theme, dark } =
    useTheme();

  const styles = createStyles(
    theme,
    dark,
  );

  return (

    <View style={styles.container}>

      {/* TOP BRAND */}
      <Text style={styles.brand}>

        Savory

        <Text style={styles.yellow}>
          Spot
        </Text>

      </Text>

      {/* TITLE */}
      <Text style={styles.welcome}>
        Welcome to
      </Text>

      <Text style={styles.bigBrand}>

        Savory

        <Text style={styles.yellow}>
          Spot
        </Text>

      </Text>

      <Text style={styles.subtitle}>
        Discover the best restaurants
        near you.
      </Text>

      {/* LOGIN BUTTON */}
      <TouchableOpacity
        style={styles.loginBtn}
        onPress={() =>
          navigation.navigate(
            'Login',
          )
        }
      >

        <Text style={styles.loginText}>
          Log In
        </Text>

      </TouchableOpacity>

      {/* SIGNUP BUTTON */}
      <TouchableOpacity
        style={styles.signupBtn}
        onPress={() =>
          navigation.navigate(
            'Signup',
          )
        }
      >

        <Text style={styles.signupText}>
          Sign Up
        </Text>

      </TouchableOpacity>

      {/* BOTTOM */}
      <View style={styles.bottom}>

        <Text style={styles.smallText}>
          By continuing, you agree to our
        </Text>

        <View
          style={styles.bottomRow}
        >

          <Text
            style={styles.link}
            onPress={() =>
              navigation.navigate(
                'TermsScreen',
              )
            }
          >
            Terms
          </Text>

          <Text style={styles.smallText}>
            {' '} & {' '}
          </Text>

          <Text
            style={styles.link}
            onPress={() =>
              navigation.navigate(
                'PrivacyScreen',
              )
            }
          >
            Privacy Policy
          </Text>

        </View>

      </View>

    </View>

  );
};

export default AuthChoiceScreen;

const createStyles = (
  theme: any,
  dark: boolean,
) =>

  StyleSheet.create({

    container: {
      flex: 1,
      backgroundColor:
        theme.background,
      padding: 20,
      justifyContent:
        'flex-start',
    },

    brand: {
      color: theme.text,
      fontSize: 45,
      fontWeight: 'bold',
      marginTop: 120,
      textAlign: 'center',
    },

    yellow: {
      color: theme.primary,
    },

    welcome: {
      color: theme.subText,
      fontSize: 30,
      marginTop: 120,
      textAlign: 'center',
    },

    bigBrand: {
      color: theme.text,
      fontSize: 35,
      fontWeight: 'bold',
      textAlign: 'center',
      marginTop: 0,
    },

    subtitle: {
      color: theme.subText,
      fontSize: 15,
      textAlign: 'center',
      marginTop: 10,
      marginBottom: 60,
      lineHeight: 24,
    },

    loginBtn: {
      backgroundColor:
        theme.primary,
      padding: 16,
      borderRadius: 12,
      alignItems: 'center',
      marginBottom: 15,
    },

    loginText: {
      color: dark
        ? '#000000'
        : '#FFFFFF',
      fontSize: 15,
      fontWeight: 'bold',
      textAlign: 'center',
    },

    signupBtn: {
      borderWidth: 1,
      borderColor:
        theme.primary,
      padding: 16,
      borderRadius: 12,
      alignItems: 'center',
      marginBottom: 15,
      backgroundColor:
        theme.card,
    },

    signupText: {
      color: theme.text,
      fontSize: 15,
      fontWeight: 'bold',
      textAlign: 'center',
    },

    bottom: {
      position: 'absolute',
      bottom: 60,
      width: '100%',
      alignItems: 'center',
      alignSelf: 'center',
    },

    bottomRow: {
      flexDirection: 'row',
      marginTop: 5,
    },

    smallText: {
      color: theme.subText,
      textAlign: 'center',
    },

    link: {
      color: theme.primary,
      fontWeight: '600',
    },

  });