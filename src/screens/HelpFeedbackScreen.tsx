import React from 'react';

import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

import { useTheme } from './context/ThemeContext';

const HelpFeedbackScreen = ({
  navigation,
}: any) => {

  const { theme, dark } = useTheme();

  const styles = createStyles(theme, dark);

  return (

    <SafeAreaView style={styles.container}>

      <ScrollView
        showsVerticalScrollIndicator={false}
      >

        {/* HEADER */}
        <View style={styles.header}>

          <Text style={styles.title}>
            Help & Feedback
          </Text>

          <Text style={styles.subtitle}>
            We're here to help you
          </Text>

        </View>

        {/* SUPPORT OPTIONS */}
        <View style={styles.sectionContainer}>

          {/* CONTACT SUPPORT */}
          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              navigation.navigate(
                'ContactSupportScreen',
              )
            }
          >

            <Text style={styles.cardTitle}>
              Contact Support
            </Text>

            <Text style={styles.cardText}>
              Reach out for help and assistance
            </Text>

          </TouchableOpacity>

          {/* REPORT PROBLEM */}
          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              navigation.navigate(
                'ReportProblemScreen',
              )
            }
          >

            <Text style={styles.cardTitle}>
              Report a Problem
            </Text>

            <Text style={styles.cardText}>
              Tell us about bugs or issues
            </Text>

          </TouchableOpacity>

          {/* FAQS */}
          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              navigation.navigate(
                'FAQScreen',
              )
            }
          >

            <Text style={styles.cardTitle}>
              FAQs
            </Text>

            <Text style={styles.cardText}>
              Find answers to common questions
            </Text>

          </TouchableOpacity>

          {/* RATE APP */}
          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              navigation.navigate(
                'RateAppScreen',
              )
            }
          >

            <Text style={styles.cardTitle}>
              Rate Our App
            </Text>

            <Text style={styles.cardText}>
              Share your experience with SavorySpot
            </Text>

          </TouchableOpacity>

        </View>

      </ScrollView>

    </SafeAreaView>

  );
};

export default HelpFeedbackScreen;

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

    card: {
      backgroundColor: theme.card,
      borderRadius: 20,
      padding: 20,
      marginBottom: 18,
      borderWidth: 1,
      borderColor: theme.border,
    },

    cardTitle: {
      color: theme.text,
      fontSize: 18,
      fontWeight: '600',
    },

    cardText: {
      color: theme.subText,
      fontSize: 14,
      marginTop: 8,
      lineHeight: 22,
    },

  });