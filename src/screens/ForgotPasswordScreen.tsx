import React, {
  useState,
} from 'react';

import axios from 'axios';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';

import { useTheme } from './context/ThemeContext';

const ForgotPasswordScreen = ({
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

  const [newPassword,
    setNewPassword] =
    useState('');


  const handleResetPassword =
    async () => {

      if (
        !email ||
        !newPassword
      ) {

        Alert.alert(
          'Please fill all fields',
        );

        return;
      }

      try {

        const res =
          await axios.put(
            'https://savoryspot-backend.onrender.com/api/auth/forgot-password',
            {
              email,
              newPassword,
            },
          );

        Alert.alert(
          res.data.msg,
        );

        navigation.goBack();

      } catch (error: any) {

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

      <Text style={styles.title}>
        Reset Password
      </Text>

      <TextInput
        placeholder="Enter Email"
        placeholderTextColor={
          theme.subText
        }
        value={email}
        onChangeText={setEmail}
        style={styles.input}
      />

      <TextInput
        placeholder="Enter New Password"
        placeholderTextColor={
          theme.subText
        }
        value={newPassword}
        onChangeText={
          setNewPassword
        }
        secureTextEntry
        style={styles.input}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={
          handleResetPassword
        }
      >

        <Text style={styles.buttonText}>
          Update Password
        </Text>

      </TouchableOpacity>

    </View>

  );
};

export default
  ForgotPasswordScreen;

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
      justifyContent: 'center',
    },

    title: {
      color: theme.text,
      fontSize: 30,
      fontWeight: 'bold',
      marginBottom: 40,
      textAlign: 'center',
    },

    input: {
      height: 55,
      backgroundColor:
        theme.card,
      borderRadius: 12,
      paddingHorizontal: 15,
      marginBottom: 20,
      color: theme.text,
      borderWidth: 1,
      borderColor:
        theme.border,
    },

    button: {
      backgroundColor:
        theme.primary,
      height: 55,
      borderRadius: 12,
      justifyContent: 'center',
      alignItems: 'center',
    },

    buttonText: {
      color: dark
        ? '#000'
        : '#FFF',
      fontWeight: 'bold',
      fontSize: 16,
    },

  });