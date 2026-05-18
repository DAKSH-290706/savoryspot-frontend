import React, {
  useEffect,
  useState,
} from 'react';

import axios from 'axios';

import AsyncStorage from '@react-native-async-storage/async-storage';

import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
  TouchableOpacity,
  Alert,
  TextInput,
} from 'react-native';

import { useTheme } from './context/ThemeContext';

const RestaurantDetailsScreen = ({
  route,
  navigation,
}: any) => {

  const { restaurant } =
    route.params;

  const { theme } =
    useTheme();

  const styles =
    createStyles(theme);

  // =============================
  // STATES
  // =============================
  const [rating, setRating] =
    useState('');

  const [review, setReview] =
    useState('');


  // =============================
  // SAVE RECENTLY VIEWED
  // =============================
  useEffect(() => {

    saveRecentRestaurant();

  }, []);

  const saveRecentRestaurant =
    async () => {

      try {

        const existingData =

          await AsyncStorage.getItem(
            'recentRestaurants',
          );

        let restaurants =

          existingData

            ? JSON.parse(
                existingData,
              )

            : [];

        restaurants =
          restaurants.filter(
            (item: any) =>

              item.name !==
              restaurant.name,
          );

        restaurants.unshift(
          restaurant,
        );

        await AsyncStorage.setItem(

          'recentRestaurants',

          JSON.stringify(
            restaurants.slice(
              0,
              20,
            ),
          ),

        );

      } catch (error) {

        console.log(error);

      }

    };


  // =============================
  // FAVORITES
  // =============================
  const addToFavorites =
    async () => {

      try {

        await axios.post(
          'https://savoryspot-backend.onrender.com/api/favorites',
          {

            restaurantId:

              restaurant._id?.toString()

              ||

              restaurant.name,

            name:
              restaurant.name,

            image:
              restaurant.image,

            cuisine:
              restaurant.cuisine,

            rating:
              restaurant.rating,

            city:
              restaurant.city,

          }
        );

        Alert.alert(
          'Success',
          'Added to favorites ❤️'
        );

      } catch (error) {

        console.log(error);

        Alert.alert(
          'Error',
          'Something went wrong',
        );

      }

    };


  // =============================
  // SAVE REVIEW
  // =============================
  const saveReview =
    async () => {

      if (
        !rating ||
        !review
      ) {

        Alert.alert(
          'Please enter rating and review',
        );

        return;
      }

      try {

        const existingReviews =

          await AsyncStorage.getItem(
            'myReviews',
          );

        let reviews =

          existingReviews

            ? JSON.parse(
                existingReviews,
              )

            : [];

        reviews.unshift({

          restaurantName:
            restaurant.name,

          restaurantImage:
            restaurant.image,

          cuisine:
            restaurant.cuisine,

          rating,

          review,

        });

        await AsyncStorage.setItem(

          'myReviews',

          JSON.stringify(
            reviews,
          ),

        );

        Alert.alert(
          'Success',
          'Review added successfully',
        );

        setRating('');

        setReview('');

      } catch (error) {

        console.log(error);

      }

    };


  return (

    <SafeAreaView
      style={styles.container}
    >

      <ScrollView
        showsVerticalScrollIndicator={
          false
        }
      >

        {/* IMAGE */}
        <Image
          source={{
            uri:
              restaurant.image,
          }}
          style={styles.image}
        />


        {/* BACK */}
        <TouchableOpacity
          style={styles.backButton}
          onPress={() =>
            navigation.goBack()
          }
        >

          <Text
            style={styles.backText}
          >
            ←
          </Text>

        </TouchableOpacity>


        {/* CONTENT */}
        <View style={styles.content}>


          {/* TOP */}
          <View
            style={styles.topRow}
          >

            <View
              style={{ flex: 1 }}
            >

              <Text
                style={styles.name}
              >
                {restaurant.name}
              </Text>

              <Text
                style={
                  styles.category
                }
              >
                {restaurant.cuisine}
              </Text>

            </View>


            {/* FAVORITE */}
            <TouchableOpacity
              style={
                styles.favoriteButton
              }
              onPress={
                addToFavorites
              }
            >

              <Image
                source={require('../assets/icons/favorite.png')}
                style={
                  styles.favoriteIcon
                }
              />

            </TouchableOpacity>

          </View>


          {/* RATINGS */}
          <View
            style={styles.infoCard}
          >

            <Text
              style={
                styles.infoTitle
              }
            >
              Ratings
            </Text>

            <Text
              style={
                styles.infoText
              }
            >
              ⭐ {restaurant.rating}
            </Text>

            <Text
              style={
                styles.infoText
              }
            >
              📝 {restaurant.reviews} Reviews
            </Text>

          </View>


          {/* FOOD TYPE */}
          <View
            style={styles.infoCard}
          >

            <Text
              style={
                styles.infoTitle
              }
            >
              Food Type
            </Text>

            <Text
              style={
                styles.infoText
              }
            >
              🍽️ {restaurant.vegType}
            </Text>

          </View>


          {/* LOCATION */}
          <View
            style={styles.infoCard}
          >

            <Text
              style={
                styles.infoTitle
              }
            >
              Location
            </Text>

            <Text
              style={
                styles.infoText
              }
            >
              📍 {restaurant.city}
            </Text>

          </View>


          {/* ADDRESS */}
          <View
            style={styles.infoCard}
          >

            <Text
              style={
                styles.infoTitle
              }
            >
              Address
            </Text>

            <Text
              style={
                styles.infoText
              }
            >
              {restaurant.address}
            </Text>

          </View>


          {/* ABOUT */}
          <View
            style={styles.infoCard}
          >

            <Text
              style={
                styles.infoTitle
              }
            >
              About
            </Text>

            <Text
              style={
                styles.infoText
              }
            >
              {restaurant.description}
            </Text>

          </View>


          {/* REVIEWS */}
          <View
            style={styles.infoCard}
          >

            <Text
              style={
                styles.infoTitle
              }
            >
              Customer Reviews
            </Text>

            <Text
              style={
                styles.reviewText
              }
            >
              💬 {restaurant.review1}
            </Text>

            <Text
              style={
                styles.reviewText
              }
            >
              💬 {restaurant.review2}
            </Text>

            <Text
              style={
                styles.reviewText
              }
            >
              💬 {restaurant.review3}
            </Text>

          </View>


          {/* ADD REVIEW */}
          <View
            style={styles.infoCard}
          >

            <Text
              style={
                styles.infoTitle
              }
            >
              Add Your Review
            </Text>

            <TextInput
              placeholder="Enter Rating (1-5)"
              placeholderTextColor={
                theme.subText
              }
              value={rating}
              onChangeText={
                setRating
              }
              keyboardType="numeric"
              style={styles.input}
            />

            <TextInput
              placeholder="Write your review..."
              placeholderTextColor={
                theme.subText
              }
              value={review}
              onChangeText={
                setReview
              }
              multiline
              style={
                styles.reviewInput
              }
            />

            <TouchableOpacity
              style={
                styles.submitButton
              }
              onPress={
                saveReview
              }
            >

              <Text
                style={
                  styles.submitText
                }
              >
                Submit Review
              </Text>

            </TouchableOpacity>

          </View>

        </View>

      </ScrollView>

    </SafeAreaView>

  );

};

export default
RestaurantDetailsScreen;

const createStyles = (
  theme: any,
) =>

  StyleSheet.create({

    container: {
      flex: 1,
      backgroundColor:
        theme.background,
    },

    image: {
      width: '100%',
      height: 320,
    },

    backButton: {
      position: 'absolute',
      top: 50,
      left: 20,
      width: 45,
      height: 45,
      borderRadius: 22,
      backgroundColor:
        '#FFFFFF',
      justifyContent:
        'center',
      alignItems: 'center',
    },

    backText: {
      fontSize: 24,
      color: '#000000',
      fontWeight: 'bold',
    },

    content: {
      padding: 24,
    },

    topRow: {
      flexDirection: 'row',
      justifyContent:
        'space-between',
      alignItems: 'center',
    },

    name: {
      color: theme.text,
      fontSize: 30,
      fontWeight: 'bold',
    },

    category: {
      color: theme.primary,
      fontSize: 17,
      marginTop: 8,
      fontWeight: '600',
    },

    favoriteButton: {
      width: 52,
      height: 52,
      borderRadius: 26,
      backgroundColor:
        theme.card,
      justifyContent:
        'center',
      alignItems: 'center',
      borderWidth: 1,
      borderColor:
        theme.border,
    },

    favoriteIcon: {
      width: 24,
      height: 24,
      tintColor:
        '#FF4D6D',
    },

    infoCard: {
      backgroundColor:
        theme.card,
      borderRadius: 22,
      padding: 20,
      marginTop: 20,
      borderWidth: 1,
      borderColor:
        theme.border,
    },

    infoTitle: {
      color: theme.primary,
      fontSize: 20,
      fontWeight: 'bold',
      marginBottom: 14,
    },

    infoText: {
      color: theme.text,
      fontSize: 15,
      lineHeight: 26,
      marginBottom: 8,
    },

    reviewText: {
      color: theme.text,
      fontSize: 15,
      lineHeight: 26,
      marginBottom: 12,
    },

    input: {
      backgroundColor:
        theme.background,
      borderRadius: 14,
      paddingHorizontal: 15,
      height: 55,
      color: theme.text,
      borderWidth: 1,
      borderColor:
        theme.border,
      marginBottom: 15,
    },

    reviewInput: {
      backgroundColor:
        theme.background,
      borderRadius: 14,
      paddingHorizontal: 15,
      paddingTop: 15,
      height: 120,
      color: theme.text,
      borderWidth: 1,
      borderColor:
        theme.border,
      textAlignVertical:
        'top',
    },

    submitButton: {
      backgroundColor:
        theme.primary,
      height: 55,
      borderRadius: 16,
      justifyContent:
        'center',
      alignItems: 'center',
      marginTop: 18,
    },

    submitText: {
      color: '#FFFFFF',
      fontSize: 16,
      fontWeight: 'bold',
    },

  });