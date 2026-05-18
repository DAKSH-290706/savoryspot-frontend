import React from 'react';

import {
  SafeAreaView,
  StyleSheet,
  Text,
  ScrollView,
  View,
} from 'react-native';

import { useTheme } from './context/ThemeContext';

const FAQScreen = () => {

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
            FAQs
          </Text>

          <Text style={styles.subtitle}>
            Frequently Asked Questions
          </Text>

        </View>

        {/* FAQ ITEMS */}
        <View style={styles.sectionContainer}>

          <View style={styles.faqCard}>

            <Text style={styles.question}>
              How do I discover restaurants?
            </Text>

            <Text style={styles.answer}>
              Browse categories, search cuisines,
              and explore nearby restaurants
              using SavorySpot.
            </Text>

          </View>

          <View style={styles.faqCard}>

            <Text style={styles.question}>
              How do I save favorites?
            </Text>

            <Text style={styles.answer}>
              Tap the favorite icon on any
              restaurant to save it to your
              favorites list.
            </Text>

          </View>

          <View style={styles.faqCard}>

            <Text style={styles.question}>
              How do reviews work?
            </Text>

            <Text style={styles.answer}>
              Users can share ratings and reviews
              to help others discover great places.
            </Text>

          </View>

          <View style={styles.faqCard}>

            <Text style={styles.question}>
              How do I report incorrect details?
            </Text>

            <Text style={styles.answer}>
              Use the Report a Problem section
              inside Help & Feedback.
            </Text>

          </View>

          <View style={styles.faqCard}>

            <Text style={styles.question}>
              How do I search nearby restaurants?
            </Text>

            <Text style={styles.answer}>
              SavorySpot uses your location to
              help you discover restaurants and
              cafes around you.
            </Text>

          </View>

          <View style={styles.faqCard}>

            <Text style={styles.question}>
              Can I write my own reviews?
            </Text>

            <Text style={styles.answer}>
              Yes, users can share reviews and
              ratings to help the community
              discover quality places.
            </Text>

          </View>

          <View style={styles.faqCard}>

            <Text style={styles.question}>
              How often is restaurant data updated?
            </Text>

            <Text style={styles.answer}>
              Restaurant information is updated
              regularly to provide accurate
              details and ratings.
            </Text>

          </View>

          <View style={styles.faqCard}>

            <Text style={styles.question}>
              Is SavorySpot free to use?
            </Text>

            <Text style={styles.answer}>
              Yes, SavorySpot is completely free
              for users to explore and discover
              restaurants.
            </Text>

          </View>

          <View style={styles.faqCard}>

            <Text style={styles.question}>
              Why do some restaurants have ratings?
            </Text>

            <Text style={styles.answer}>
              Ratings are based on reviews shared
              by users who visited those places.
            </Text>

          </View>

          <View style={styles.faqCard}>

            <Text style={styles.question}>
              How do I contact support?
            </Text>

            <Text style={styles.answer}>
              Use the Contact Support option
              inside Help & Feedback to reach us.
            </Text>

          </View>

        </View>

      </ScrollView>

    </SafeAreaView>

  );
};

export default FAQScreen;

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

    faqCard: {
      backgroundColor: theme.card,
      borderRadius: 20,
      padding: 20,
      marginBottom: 18,
      borderWidth: 1,
      borderColor: theme.border,
    },

    question: {
      color: theme.text,
      fontSize: 17,
      fontWeight: '600',
    },

    answer: {
      color: theme.subText,
      fontSize: 14,
      lineHeight: 24,
      marginTop: 10,
    },

  });