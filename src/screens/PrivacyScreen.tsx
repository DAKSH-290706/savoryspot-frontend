import React from 'react';

import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  ScrollView,
} from 'react-native';

import { useTheme } from './context/ThemeContext';

const PrivacyScreen = () => {

  const { theme, dark } = useTheme();

  const styles = createStyles(
    theme,
    dark,
  );

  return (

    <SafeAreaView style={styles.container}>

      <ScrollView
        showsVerticalScrollIndicator={
          false
        }
      >

        {/* HEADER */}
        <View style={styles.header}>

          <Text style={styles.title}>
            Privacy Policy
          </Text>

          <Text style={styles.subtitle}>
            Your privacy matters to us
          </Text>

        </View>

        {/* SECTION */}
        <View style={styles.card}>

          <Text style={styles.sectionTitle}>
            Information Collection
          </Text>

          <Text style={styles.description}>
            SavorySpot may collect
            account information, app
            preferences, and user
            interactions to improve
            platform experience and
            personalization.
          </Text>

        </View>

        {/* SECTION */}
        <View style={styles.card}>

          <Text style={styles.sectionTitle}>
            How We Use Data
          </Text>

          <Text style={styles.description}>
            User data helps us provide
            better restaurant discovery,
            recommendations, search
            functionality, and support
            services inside the app.
          </Text>

        </View>

        {/* SECTION */}
        <View style={styles.card}>

          <Text style={styles.sectionTitle}>
            Data Protection
          </Text>

          <Text style={styles.description}>
            We apply modern security
            practices to help safeguard
            personal information and
            maintain data confidentiality.
          </Text>

        </View>

        {/* SECTION */}
        <View style={styles.card}>

          <Text style={styles.sectionTitle}>
            Third-Party Services
          </Text>

          <Text style={styles.description}>
            SavorySpot may integrate
            location, analytics, and
            mapping services to improve
            app functionality and user
            experience.
          </Text>

        </View>

      </ScrollView>

    </SafeAreaView>

  );
};

export default PrivacyScreen;

const createStyles = (
  theme: any,
  dark: boolean,
) =>

  StyleSheet.create({

    container: {
      flex: 1,
      backgroundColor:
        theme.background,
      paddingHorizontal: 20,
      paddingTop: 20,
    },

    header: {
      marginTop: 55,
      marginBottom: 30,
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

    card: {
      backgroundColor:
        theme.card,
      borderRadius: 22,
      padding: 22,
      marginBottom: 20,
      borderWidth: 1,
      borderColor:
        theme.border,
    },

    sectionTitle: {
      color: theme.text,
      fontSize: 18,
      fontWeight: 'bold',
      marginBottom: 14,
    },

    description: {
      color: theme.subText,
      fontSize: 15,
      lineHeight: 26,
    },

  });