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

const ReportProblemScreen = () => {

  const { theme, dark } = useTheme();

  const styles = createStyles(theme, dark);

  const [problem, setProblem] =
    useState('');

  // =============================
  // 🚨 SUBMIT REPORT
  // =============================
  const handleSubmit = async () => {

    if (!problem.trim()) {

      Alert.alert(
        'Error',
        'Please describe the issue.',
      );

      return;
    }

    try {

      console.log('🚀 SENDING REPORT');

      const response = await axios.post(
        'https://savoryspot-backend.onrender.com/api/report',
        {
          message: problem,
        },
        {
          headers: {
            'Content-Type':
              'application/json',
          },
        }
      );

      console.log(
        '✅ RESPONSE:',
        response.data,
      );

      Alert.alert(
        'Success',
        response.data.msg,
      );

      setProblem('');

    } catch (error: any) {

      console.log(
        '🔥 REPORT ERROR:',
        error?.message,
      );

      Alert.alert(
        'Error',
        'Could not submit report',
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
            Report a Problem
          </Text>

          <Text style={styles.subtitle}>
            Help us improve SavorySpot
          </Text>

        </View>

        {/* INPUT SECTION */}
        <View style={styles.sectionContainer}>

          <Text style={styles.label}>
            Describe the issue
          </Text>

          <TextInput
            value={problem}
            onChangeText={setProblem}
            placeholder="Write your issue here..."
            placeholderTextColor={
              theme.subText
            }
            multiline
            style={styles.input}
          />

          {/* SUBMIT BUTTON */}
          <TouchableOpacity
            style={styles.button}
            onPress={handleSubmit}
          >

            <Text style={styles.buttonText}>
              Submit Report
            </Text>

          </TouchableOpacity>

        </View>

      </ScrollView>

    </SafeAreaView>

  );
};

export default ReportProblemScreen;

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
    },

    input: {
      backgroundColor: theme.card,
      borderRadius: 20,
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
      marginTop: 25,
    },

    buttonText: {
      color: dark
        ? '#000000'
        : '#FFFFFF',
      fontSize: 16,
      fontWeight: 'bold',
    },

  });