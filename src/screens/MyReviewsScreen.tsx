import React, {
  useEffect,
  useState,
} from 'react';

import AsyncStorage from '@react-native-async-storage/async-storage';

import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  FlatList,
  Image,
  TouchableOpacity,
  Alert,
} from 'react-native';

import { useTheme } from './context/ThemeContext';

const MyReviewsScreen = () => {

  const { theme } =
    useTheme();

  const styles =
    createStyles(theme);

  const [reviews,
    setReviews] =
    useState<any[]>([]);


  // =========================
  // LOAD REVIEWS
  // =========================
  useEffect(() => {

    loadReviews();

  }, []);

  const loadReviews =
    async () => {

      try {

        const data =
          await AsyncStorage.getItem(
            'myReviews',
          );

        if (data) {

          setReviews(
            JSON.parse(data),
          );

        }

      } catch (error) {

        console.log(error);

      }

    };


  // =========================
  // DELETE REVIEW
  // =========================
  const deleteReview =
    async (index: number) => {

      Alert.alert(

        'Delete Review',

        'Are you sure you want to delete this review?',

        [

          {
            text: 'Cancel',
            style: 'cancel',
          },

          {
            text: 'Delete',

            style:
              'destructive',

            onPress:
              async () => {

                try {

                  const updatedReviews =

                    reviews.filter(
                      (
                        _,
                        i,
                      ) =>
                        i !==
                        index,
                    );

                  setReviews(
                    updatedReviews,
                  );

                  await AsyncStorage.setItem(

                    'myReviews',

                    JSON.stringify(
                      updatedReviews,
                    ),

                  );

                } catch (error) {

                  console.log(error);

                }

              },

          },

        ],

      );

    };


  return (

    <SafeAreaView
      style={styles.container}
    >

      <Text style={styles.title}>
        My Reviews
      </Text>


      {reviews.length === 0 ? (

        <View
          style={
            styles.emptyContainer
          }
        >

          <Text
            style={
              styles.emptyText
            }
          >
            No reviews added yet
          </Text>

        </View>

      ) : (

        <FlatList
          data={reviews}
          keyExtractor={(
            item,
            index,
          ) =>
            index.toString()
          }
          showsVerticalScrollIndicator={
            false
          }
          renderItem={({
            item,
            index,
          }) => (

            <View
              style={styles.card}
            >

              <Image
                source={{
                  uri:
                    item.restaurantImage,
                }}
                style={styles.image}
              />

              <View
                style={
                  styles.content
                }
              >

                <Text
                  style={styles.name}
                >
                  {item.restaurantName}
                </Text>

                <Text
                  style={
                    styles.cuisine
                  }
                >
                  {item.cuisine}
                </Text>

                <Text
                  style={
                    styles.rating
                  }
                >
                  ⭐ {item.rating}
                </Text>

                <Text
                  style={
                    styles.review
                  }
                >
                  {item.review}
                </Text>


                {/* DELETE BUTTON */}
                <TouchableOpacity
                  style={
                    styles.deleteButton
                  }
                  onPress={() =>
                    deleteReview(
                      index,
                    )
                  }
                >

                  <Text
                    style={
                      styles.deleteText
                    }
                  >
                    Delete Review
                  </Text>

                </TouchableOpacity>

              </View>

            </View>

          )}
        />

      )}

    </SafeAreaView>

  );

};

export default
MyReviewsScreen;

const createStyles = (
  theme: any,
) =>

  StyleSheet.create({

    container: {
      flex: 1,
      backgroundColor:
        theme.background,
      paddingHorizontal: 20,
      paddingTop: 20,
    },

    title: {
      color: theme.text,
      fontSize: 30,
      fontWeight: 'bold',
      marginTop: 40,
      marginBottom: 25,
    },

    emptyContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },

    emptyText: {
      color: theme.subText,
      fontSize: 16,
    },

    card: {
      backgroundColor:
        theme.card,
      borderRadius: 22,
      overflow: 'hidden',
      marginBottom: 20,
      borderWidth: 1,
      borderColor:
        theme.border,
    },

    image: {
      width: '100%',
      height: 200,
    },

    content: {
      padding: 16,
    },

    name: {
      color: theme.text,
      fontSize: 22,
      fontWeight: 'bold',
    },

    cuisine: {
      color: theme.primary,
      marginTop: 8,
      fontWeight: '600',
    },

    rating: {
      color: theme.text,
      marginTop: 12,
      fontWeight: 'bold',
    },

    review: {
      color: theme.text,
      marginTop: 12,
      lineHeight: 24,
    },

    deleteButton: {
      backgroundColor:
        '#FF4D4D',
      height: 48,
      borderRadius: 14,
      justifyContent:
        'center',
      alignItems: 'center',
      marginTop: 18,
    },

    deleteText: {
      color: '#FFFFFF',
      fontWeight: 'bold',
      fontSize: 15,
    },

  });