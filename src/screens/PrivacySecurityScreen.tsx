import React from 'react';

import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

import {
  useNavigation,
} from '@react-navigation/native';

import {
  useTheme,
} from './context/ThemeContext';

const PrivacySecurityScreen = () => {

  const navigation: any =
    useNavigation();

  const { theme, dark } =
    useTheme();

  const styles =
    createStyles(
      theme,
      dark,
    );

  return (

    <SafeAreaView
      style={styles.container}
    >

      <ScrollView
        showsVerticalScrollIndicator={
          false
        }
      >

        {/* HEADER */}
        <View style={styles.header}>

          <TouchableOpacity
            onPress={() =>
              navigation.goBack()
            }
          >

            <Text style={styles.backText}>
              ← Back
            </Text>

          </TouchableOpacity>

          <Text style={styles.title}>
            Privacy & Security
          </Text>

          <Text style={styles.subTitle}>
            Learn how SavorySpot handles your information
          </Text>

        </View>

        {/* INFORMATION WE COLLECT */}
        <View style={styles.card}>

          <Text style={styles.heading}>
            Information We Collect
          </Text>

          <Text style={styles.description}>
            We collect basic information such as your name,
            email address, phone number, and location to
            improve your app experience.
          </Text>

        </View>

        {/* HOW WE USE DATA */}
        <View style={styles.card}>

          <Text style={styles.heading}>
            How We Use Your Data
          </Text>

          <Text style={styles.description}>
            Your data is used to personalize restaurant
            recommendations, improve app functionality,
            and enhance user experience.
          </Text>

        </View>

        {/* DATA SHARING */}
        <View style={styles.card}>

          <Text style={styles.heading}>
            Data Sharing
          </Text>

          <Text style={styles.description}>
            SavorySpot does not sell or share your personal
            information with third parties.
          </Text>

        </View>

        {/* LOCATION ACCESS */}
        <View style={styles.card}>

          <Text style={styles.heading}>
            Location Access
          </Text>

          <Text style={styles.description}>
            Your location is used only to show nearby
            restaurants and improve food recommendations.
          </Text>

        </View>

        {/* USER CONSENT */}
        <View style={styles.card}>

          <Text style={styles.heading}>
            User Consent
          </Text>

          <Text style={styles.description}>
            By using SavorySpot, you agree to our privacy
            practices and app terms & conditions.
          </Text>

        </View>

      </ScrollView>

    </SafeAreaView>

  );

};

export default
PrivacySecurityScreen;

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

    backText: {
      color: theme.primary,
      fontSize: 16,
      fontWeight: '600',
      marginBottom: 20,
    },

    title: {
      color: theme.primary,
      fontSize: 30,
      fontWeight: 'bold',
    },

    subTitle: {
      color: theme.subText,
      fontSize: 14,
      marginTop: 8,
      lineHeight: 20,
    },

    card: {
      backgroundColor:
        theme.card,

      borderRadius: 20,

      padding: 20,

      marginBottom: 18,

      borderWidth: 1,

      borderColor:
        theme.border,
    },

    heading: {
      color: theme.text,
      fontSize: 17,
      fontWeight: '700',
      marginBottom: 10,
    },

    description: {
      color: theme.subText,
      fontSize: 14,
      lineHeight: 22,
    },

  });