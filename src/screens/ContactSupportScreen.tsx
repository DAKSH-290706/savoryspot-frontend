import React, { useState } from 'react';

import axios from 'axios';

import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';

import { useTheme } from './context/ThemeContext';

const ContactSupportScreen = () => {

  const { theme, dark } = useTheme();

  const styles = createStyles(theme, dark);

  const [email, setEmail] =
    useState('');

  const [message, setMessage] =
    useState('');

  const handleSend = async () => {

    if (!email || !message) {

      Alert.alert(
        'Error',
        'Please fill all fields.',
      );

      return;
    }

    try {

      console.log(
        'SENDING SUPPORT MESSAGE'
      );

      const response = await axios.post(
        'https://savoryspot-backend.onrender.com/api/support',
        {
          email,
          message,
        },
        {
          headers: {
            'Content-Type':
              'application/json',
          },
        }
      );

      console.log(
        'RESPONSE:',
        response.data,
      );

      Alert.alert(
        'Success',
        response.data.msg,
      );

      setEmail('');
      setMessage('');

    } catch (error: any) {

      console.log(
        'SUPPORT ERROR:',
        error?.response?.data || error?.message,
      );

      Alert.alert(
        'Error',
        'Could not send message',
      );

    }

  };

  return (

    <SafeAreaView style={styles.container}>

      <ScrollView
        showsVerticalScrollIndicator={false}
      >

        {/* HEADER */}
        <View style={styles.header}>

          <Text style={styles.title}>
            Contact Support
          </Text>

          <Text style={styles.subtitle}>
            We are here to help you
          </Text>

        </View>

        {/* FORM */}
        <View style={styles.sectionContainer}>

          {/* EMAIL */}
          <Text style={styles.label}>
            Email Address
          </Text>

          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="Enter your email"
            placeholderTextColor={
              theme.subText
            }
            keyboardType="email-address"
            autoCapitalize="none"
            style={styles.input}
          />

          {/* MESSAGE */}
          <Text style={styles.label}>
            Message
          </Text>

          <TextInput
            value={message}
            onChangeText={setMessage}
            placeholder="Write your message..."
            placeholderTextColor={
              theme.subText
            }
            multiline
            style={styles.messageInput}
          />

          {/* BUTTON */}
          <TouchableOpacity
            style={styles.button}
            onPress={handleSend}
          >

            <Text style={styles.buttonText}>
              Send Message
            </Text>

          </TouchableOpacity>

        </View>

      </ScrollView>

    </SafeAreaView>

  );
};

export default ContactSupportScreen;

const createStyles = (
  theme: any,
  dark: boolean,
) =>

  StyleSheet.create({

    container: {
      flex: 1,
      backgroundColor: theme.background,
      paddingHorizontal: 20,
      paddingTop: 20,
    },

    header: {
      marginTop: 50,
    },

    title: {
      color: theme.primary,
      fontSize: 30,
      fontWeight: 'bold',
    },

    subtitle: {
      color: theme.subText,
      fontSize: 15,
      marginTop: 8,
    },

    sectionContainer: {
      marginTop: 35,
      paddingBottom: 40,
    },

    label: {
      color: theme.text,
      fontSize: 16,
      fontWeight: '600',
      marginBottom: 12,
      marginTop: 18,
    },

    input: {
      backgroundColor: theme.card,
      borderRadius: 18,
      borderWidth: 1,
      borderColor: theme.border,
      paddingHorizontal: 18,
      height: 58,
      color: theme.text,
      fontSize: 15,
    },

    messageInput: {
      backgroundColor: theme.card,
      borderRadius: 18,
      borderWidth: 1,
      borderColor: theme.border,
      padding: 18,
      color: theme.text,
      fontSize: 15,
      height: 180,
      textAlignVertical: 'top',
    },

    button: {
      backgroundColor: theme.primary,
      height: 58,
      borderRadius: 18,
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: 30,
    },

    buttonText: {
      color: dark
        ? '#000000'
        : '#FFFFFF',
      fontSize: 16,
      fontWeight: 'bold',
    },

  });