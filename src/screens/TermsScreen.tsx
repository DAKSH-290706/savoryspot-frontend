import React from 'react';

import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  ScrollView,
} from 'react-native';

import { useTheme } from './context/ThemeContext';

const TermsScreen = () => {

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
            Terms & Conditions
          </Text>

          <Text style={styles.subtitle}>
            Please read carefully
          </Text>

        </View>

        {/* SECTION */}
        <View style={styles.card}>

          <Text style={styles.sectionTitle}>
            Acceptance of Terms
          </Text>

          <Text style={styles.description}>
            By using SavorySpot, users
            agree to follow all terms,
            policies, and platform
            guidelines mentioned within
            the application.
          </Text>

        </View>

        {/* SECTION */}
        <View style={styles.card}>

          <Text style={styles.sectionTitle}>
            User Responsibility
          </Text>

          <Text style={styles.description}>
            Users are responsible for
            maintaining accurate account
            information and using the
            platform respectfully and
            lawfully.
          </Text>

        </View>

        {/* SECTION */}
        <View style={styles.card}>

          <Text style={styles.sectionTitle}>
            Content & Reviews
          </Text>

          <Text style={styles.description}>
            SavorySpot may allow users to
            submit reviews, ratings, and
            feedback. Offensive or harmful
            content is not permitted.
          </Text>

        </View>

        {/* SECTION */}
        <View style={styles.card}>

          <Text style={styles.sectionTitle}>
            Platform Updates
          </Text>

          <Text style={styles.description}>
            Features, services, and
            policies may evolve over time
            to improve user experience and
            platform performance.
          </Text>

        </View>

      </ScrollView>

    </SafeAreaView>

  );
};

export default TermsScreen;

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