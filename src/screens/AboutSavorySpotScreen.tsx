import React from 'react';

import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  ScrollView,
} from 'react-native';

import { useTheme } from './context/ThemeContext';

const AboutSavorySpotScreen = () => {

  const { theme, dark } = useTheme();

  const styles = createStyles(theme, dark);

  return (

    <SafeAreaView style={styles.container}>

      <ScrollView
        showsVerticalScrollIndicator={false}
      >

        {/* HEADER */}
        <View style={styles.header}>

          <Text style={styles.logo}>
            SavorySpot
          </Text>

          <Text style={styles.version}>
            Version 1.0.0
          </Text>

        </View>

        {/* ABOUT CARD */}
        <View style={styles.card}>

          <Text style={styles.cardTitle}>
            About SavorySpot
          </Text>

          <Text style={styles.description}>
            SavorySpot is a modern food
            discovery platform designed to
            help users explore restaurants,
            cuisines, trending food spots,
            and nearby dining experiences.
          </Text>

          <Text style={styles.description}>
            Our mission is to make food
            discovery simple, beautiful,
            and personalized for everyone.
          </Text>

        </View>

        {/* FEATURES CARD */}
        <View style={styles.card}>

          <Text style={styles.cardTitle}>
            Features
          </Text>

          <Text style={styles.feature}>
            • Discover nearby restaurants
          </Text>

          <Text style={styles.feature}>
            • Explore trending cuisines
          </Text>

          <Text style={styles.feature}>
            • Save favorite places
          </Text>

          <Text style={styles.feature}>
            • Smart search & filters
          </Text>

          <Text style={styles.feature}>
            • Ratings & reviews
          </Text>

          <Text style={styles.feature}>
            • Dark & light themes
          </Text>

        </View>

        {/* DEVELOPER CARD */}
        <View style={styles.card}>

          <Text style={styles.cardTitle}>
            Developer
          </Text>

          <Text style={styles.description}>
            Built with React Native,
            Node.js, MongoDB, and modern
            UI principles to create a
            professional mobile
            experience.
          </Text>

        </View>

      </ScrollView>

    </SafeAreaView>

  );
};

export default AboutSavorySpotScreen;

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
      alignItems: 'center',
      marginTop: 60,
      marginBottom: 35,
    },

    logo: {
      color: theme.primary,
      fontSize: 38,
      fontWeight: 'bold',
    },

    version: {
      color: theme.subText,
      fontSize: 15,
      marginTop: 8,
    },

    card: {
      backgroundColor: theme.card,
      borderRadius: 22,
      padding: 22,
      marginBottom: 20,
      borderWidth: 1,
      borderColor: theme.border,
    },

    cardTitle: {
      color: theme.text,
      fontSize: 20,
      fontWeight: 'bold',
      marginBottom: 16,
    },

    description: {
      color: theme.subText,
      fontSize: 15,
      lineHeight: 26,
      marginBottom: 14,
    },

    feature: {
      color: theme.text,
      fontSize: 15,
      marginBottom: 12,
    },

  });