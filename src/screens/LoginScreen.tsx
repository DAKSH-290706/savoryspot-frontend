import React, {
  useState,
} from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  Alert,
} from 'react-native';

import axios from 'axios';

import AsyncStorage from '@react-native-async-storage/async-storage';

import { useTheme } from './context/ThemeContext';

const LoginScreen = ({
  navigation,
}: any) => {

  const { theme, dark } =
    useTheme();

  const styles =
    createStyles(
      theme,
      dark,
    );

  const [email, setEmail] =
    useState('');

  const [password, setPassword] =
    useState('');


  // =============================
  // LOGIN
  // =============================
  const handleLogin =
    async () => {

      const formattedEmail =
        email.trim().toLowerCase();

      if (
        !formattedEmail ||
        !password.trim()
      ) {

        Alert.alert(
          'Enter email and password',
        );

        return;
      }

      try {

        const res =
          await axios.post(
            'https://savoryspot-backend.onrender.com/api/auth/login',
            {
              email:
                formattedEmail,

              password:
                password.trim(),
            }
          );

        console.log(
          'LOGIN SUCCESS:',
          res.data,
        );

        // SAVE USER
        await AsyncStorage.setItem(
          'user',
          JSON.stringify(
            res.data.user,
          ),
        );

        Alert.alert(
          res.data.msg,
        );

        navigation.replace(
          'Main',
        );

      } catch (error: any) {

        console.log(
          'LOGIN ERROR:',
          error,
        );

        if (
          error.response
        ) {

          Alert.alert(
            error.response.data.msg,
          );

        } else {

          Alert.alert(
            'Network Error',
          );

        }

      }

    };

  return (

    <View style={styles.container}>

      {/* BRAND */}
      <Text style={styles.brand}>

        Savory

        <Text style={styles.yellow}>
          Spot
        </Text>

      </Text>


      {/* TITLE */}
      <Text style={styles.title}>
        Log In
      </Text>


      {/* EMAIL */}
      <Text style={styles.label}>
        Email Address
      </Text>

      <View style={styles.inputBox}>

        <Image
          source={require('../assets/email.png')}
          style={styles.icon}
        />

        <TextInput
          placeholder="Enter your email"
          placeholderTextColor={
            theme.subText
          }
          value={email}
          onChangeText={(
            text,
          ) =>
            setEmail(
              text.toLowerCase(),
            )
          }
          style={styles.input}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          textContentType="username"
          autoComplete="email"
        />

      </View>


      {/* PASSWORD */}
      <View style={styles.passwordRow}>

        <Text style={styles.label}>
          Password
        </Text>

        <Text
          style={styles.forgot}
          onPress={() =>
            navigation.navigate(
              'ForgotPassword',
            )
          }
        >
          Forgot Password?
        </Text>

      </View>


      <View style={styles.inputBox}>

        <Image
          source={require('../assets/lock.png')}
          style={styles.icon}
        />

        <TextInput
          placeholder="Enter your password"
          placeholderTextColor={
            theme.subText
          }
          secureTextEntry
          value={password}
          onChangeText={
            setPassword
          }
          style={styles.input}
          textContentType="password"
          autoComplete="password"
        />

      </View>


      {/* LOGIN BUTTON */}
      <TouchableOpacity
        style={styles.button}
        onPress={handleLogin}
      >

        <Text style={styles.buttonText}>
          Log In
        </Text>

      </TouchableOpacity>


      {/* SIGNUP */}
      <Text style={styles.bottom}>

        Don’t have an account?{' '}

        <Text
          style={styles.signup}
          onPress={() =>
            navigation.navigate(
              'Signup',
            )
          }
        >
          Sign Up
        </Text>

      </Text>

    </View>

  );
};

export default LoginScreen;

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
    },

    brand: {
      color: theme.text,
      fontSize: 36,
      marginTop: 40,
      fontWeight: 'bold',
      textAlign: 'center',
    },

    yellow: {
      color: theme.primary,
    },

    title: {
      color: theme.text,
      fontSize: 28,
      textAlign: 'center',
      marginTop: 40,
      marginBottom: 30,
      fontWeight: 'bold',
    },

    label: {
      color: theme.subText,
      marginBottom: 6,
      fontSize: 13,
    },

    inputBox: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor:
        theme.card,
      borderRadius: 12,
      paddingHorizontal: 12,
      height: 55,
      marginBottom: 20,
      borderWidth: 1,
      borderColor:
        theme.border,
    },

    icon: {
      width: 20,
      height: 20,
      marginRight: 10,
      tintColor:
        theme.subText,
    },

    input: {
      flex: 1,
      color: theme.text,
      fontSize: 14,
    },

    passwordRow: {
      flexDirection: 'row',
      justifyContent:
        'space-between',
      alignItems: 'center',
      marginBottom: 6,
    },

    forgot: {
      color: theme.primary,
      fontSize: 12,
      fontWeight: '600',
    },

    button: {
      backgroundColor:
        theme.primary,
      padding: 16,
      borderRadius: 12,
      alignItems: 'center',
      marginTop: 10,
    },

    buttonText: {
      color: dark
        ? '#000000'
        : '#FFFFFF',
      fontWeight: 'bold',
      fontSize: 16,
    },

    bottom: {
      color: theme.subText,
      textAlign: 'center',
      marginTop: 50,
    },

    signup: {
      color: theme.primary,
      fontWeight: 'bold',
    },

  });