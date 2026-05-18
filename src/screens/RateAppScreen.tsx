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

const RateAppScreen = () => {

  const { theme, dark } = useTheme();

  const styles = createStyles(theme, dark);

  const [rating, setRating] =
    useState(0);

  const [review, setReview] =
    useState('');

  
  const handleSubmit = async () => {

    if (!rating || !review) {

      Alert.alert(
        'Error',
        'Please complete all fields.',
      );

      return;
    }

    try {

      const response = await axios.post(
        'https://savoryspot-backend.onrender.com/api/rating',
        {
          rating,
          review,
        },
        {
          headers: {
            'Content-Type':
              'application/json',
          },
        }
      );

      Alert.alert(
        'Success',
        response.data.msg,
      );

      setRating(0);
      setReview('');

    } catch (error) {

      console.log(error);

      Alert.alert(
        'Error',
        'Could not submit rating',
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
            Rate Our App
          </Text>

          <Text style={styles.subtitle}>
            Share your experience
          </Text>

        </View>

        {/* STARS */}
        <View style={styles.starContainer}>

          {[1, 2, 3, 4, 5].map((item) => (

            <TouchableOpacity
              key={item}
              onPress={() =>
                setRating(item)
              }
            >

              <Text
                style={[
                  styles.star,
                  {
                    color:
                      item <= rating
                        ? '#FFD700'
                        : theme.subText,
                  },
                ]}
              >
                ★
              </Text>

            </TouchableOpacity>

          ))}

        </View>

        {/* REVIEW INPUT */}
        <TextInput
          value={review}
          onChangeText={setReview}
          placeholder="Write your review..."
          placeholderTextColor={
            theme.subText
          }
          multiline
          style={styles.input}
        />

        {/* BUTTON */}
        <TouchableOpacity
          style={styles.button}
          onPress={handleSubmit}
        >

          <Text style={styles.buttonText}>
            Submit Review
          </Text>

        </TouchableOpacity>

      </ScrollView>

    </SafeAreaView>

  );
};

export default RateAppScreen;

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

    starContainer: {
      flexDirection: 'row',
      marginTop: 40,
      justifyContent: 'center',
    },

    star: {
      fontSize: 42,
      marginHorizontal: 6,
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
      marginTop: 40,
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
      color:
        dark
          ? '#000000'
          : '#FFFFFF',
      fontSize: 16,
      fontWeight: 'bold',
    },

  });