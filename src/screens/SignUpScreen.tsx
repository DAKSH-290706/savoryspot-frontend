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
  ScrollView,
  Alert,
} from 'react-native';

import axios from 'axios';

import { useTheme } from './context/ThemeContext';

const SignUpScreen = ({
  navigation,
}: any) => {

  const { theme, dark } =
    useTheme();

  const styles = createStyles(
    theme,
    dark,
  );

  const [name, setName] =
    useState('');

  const [email, setEmail] =
    useState('');

  const [password, setPassword] =
    useState('');

  // 👁 SHOW / HIDE PASSWORD
  const [showPassword,
    setShowPassword] =
    useState(false);

  // ⏳ LOADING
  const [loading,
    setLoading] =
    useState(false);

  const handleSignup =
    async () => {

      const formattedEmail =
        email.trim().toLowerCase();

      const passwordRegex =
        /^(?=.*[0-9!@#$%^&*])[A-Za-z0-9!@#$%^&*]{6,}$/;

      if (
        !name.trim() ||
        !formattedEmail ||
        !password.trim()
      ) {

        Alert.alert(
          'Please fill all fields',
        );

        return;
      }

      // PASSWORD VALIDATION
      if (
        !passwordRegex.test(
          password,
        )
      ) {

        Alert.alert(
          'Password must contain at least 6 characters and include a number or special character',
        );

        return;
      }

      try {

        setLoading(true);

        const res =
          await axios.post(
            'https://savoryspot-backend.onrender.com/api/auth/signup',
            {
              name:
                name.trim(),
              email:
                formattedEmail,
              password:
                password.trim(),
            }
          );

        console.log(
          'SUCCESS:',
          res.data,
        );

        Alert.alert(
          res.data.msg,
        );

        navigation.navigate(
          'Main',
        );

      } catch (error: any) {

        console.log(
          'ERROR:',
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
            'Network error',
          );

        }

      } finally {

        setLoading(false);

      }

    };

  return (

    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={
        false
      }
    >

      {/* BRAND */}
      <Text style={styles.brand}>

        Savory

        <Text
          style={styles.highlight}
        >
          Spot
        </Text>

      </Text>

      {/* TITLE */}
      <Text style={styles.title}>
        Create Account
      </Text>

      <Text style={styles.subtitle}>
        Join SavorySpot and start
        discovering the best
        restaurants.
      </Text>

      {/* FULL NAME */}
      <Text style={styles.label}>
        Full Name
      </Text>

      <View style={styles.inputBox}>

        <Image
          source={require('../assets/icons/profile.png')}
          style={styles.icon}
        />

        <TextInput
          placeholder="Enter your full name"
          placeholderTextColor={
            theme.subText
          }
          style={styles.input}
          value={name}
          onChangeText={
            setName
          }
        />

      </View>

      {/* EMAIL */}
      <Text style={styles.label}>
        Email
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
          style={styles.input}
          value={email}
          onChangeText={(
            text,
          ) =>
            setEmail(
              text.toLowerCase(),
            )
          }
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          textContentType="emailAddress"
          autoComplete="email"
        />

      </View>

      {/* PASSWORD */}
      <Text style={styles.label}>
        Password
      </Text>

      <View style={styles.inputBox}>

        <Image
          source={require('../assets/lock.png')}
          style={styles.icon}
        />

        <TextInput
          placeholder="Create a password"
          placeholderTextColor={
            theme.subText
          }
          style={styles.input}
          secureTextEntry={
            !showPassword
          }
          value={password}
          onChangeText={
            setPassword
          }
          textContentType="newPassword"
          autoComplete="password-new"
        />

        {/* 👁 TOGGLE */}
        <TouchableOpacity
          onPress={() =>
            setShowPassword(
              !showPassword,
            )
          }
        >

          <Text style={styles.eye}>
            {showPassword
              ? '🙈'
              : '👁'}
          </Text>

        </TouchableOpacity>

      </View>

      {/* RULES */}
      <View style={styles.rules}>

        <Text style={styles.rule}>
          ✔ At least 6 characters
        </Text>

        <Text style={styles.rule}>
          ✔ Includes a number or special character
        </Text>

        <Text style={styles.rule}>
          ✔ Email always in lowercase
        </Text>

      </View>

      {/* BUTTON */}
      <TouchableOpacity
        style={styles.signupBtn}
        onPress={handleSignup}
      >

        <Text style={styles.signupText}>

          {loading
            ? 'Creating Account...'
            : 'Sign Up'}

        </Text>

      </TouchableOpacity>

      {/* LOGIN */}
      <Text style={styles.bottomText}>

        Already have an account?{' '}

        <Text
          style={styles.link}
          onPress={() =>
            navigation.navigate(
              'Login',
            )
          }
        >
          Log In
        </Text>

      </Text>

    </ScrollView>

  );
};

export default SignUpScreen;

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
      fontWeight: 'bold',
      marginTop: 40,
      textAlign: 'center',
    },

    highlight: {
      color: theme.primary,
    },

    title: {
      color: theme.text,
      fontSize: 28,
      fontWeight: 'bold',
      marginTop: 25,
      textAlign: 'center',
    },

    subtitle: {
      color: theme.subText,
      fontSize: 14,
      marginTop: 5,
      marginBottom: 20,
      textAlign: 'center',
      lineHeight: 22,
    },

    label: {
      color: theme.subText,
      marginTop: 12,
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
      marginBottom: 10,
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

    eye: {
      fontSize: 18,
      marginLeft: 10,
    },

    rules: {
      marginTop: 10,
    },

    rule: {
      color: '#4CAF50',
      fontSize: 12,
      marginTop: 3,
    },

    signupBtn: {
      backgroundColor:
        theme.primary,
      padding: 16,
      borderRadius: 12,
      marginTop: 20,
      alignItems: 'center',
    },

    signupText: {
      color: dark
        ? '#000000'
        : '#FFFFFF',
      fontWeight: 'bold',
      fontSize: 16,
    },

    bottomText: {
      color: theme.subText,
      textAlign: 'center',
      marginTop: 40,
      marginBottom: 30,
    },

    link: {
      color: theme.primary,
      fontWeight: 'bold',
    },

  });