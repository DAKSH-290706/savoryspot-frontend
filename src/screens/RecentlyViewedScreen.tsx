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
} from 'react-native';

import { useTheme } from './context/ThemeContext';

const RecentlyViewedScreen = ({
  navigation,
}: any) => {

  const { theme } =
    useTheme();

  const styles =
    createStyles(theme);

  // =========================
  // STATES
  // =========================
  const [restaurants,
    setRestaurants] =
    useState<any[]>([]);


  // =========================
  // LOAD RECENT RESTAURANTS
  // =========================
  useEffect(() => {

    const unsubscribe =
      navigation.addListener(
        'focus',
        () => {

          loadRecentRestaurants();

        },
      );

    return unsubscribe;

  }, [navigation]);


  const loadRecentRestaurants =
    async () => {

      try {

        const data =
          await AsyncStorage.getItem(
            'recentRestaurants',
          );

        if (data) {

          setRestaurants(
            JSON.parse(data),
          );

        } else {

          setRestaurants([]);

        }

      } catch (error) {

        console.log(
          'RECENT ERROR:',
          error,
        );

      }

    };


  return (

    <SafeAreaView
      style={styles.container}
    >

      {/* TITLE */}
      <Text style={styles.title}>
        Recently Viewed
      </Text>


      {/* EMPTY */}
      {restaurants.length === 0 ? (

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
            No recently viewed restaurants
          </Text>

        </View>

      ) : (

        <FlatList
          data={restaurants}
          keyExtractor={(
            item,
            index,
          ) =>
            index.toString()
          }
          showsVerticalScrollIndicator={
            false
          }
          renderItem={({ item }) => (

            <TouchableOpacity
              style={styles.card}
              activeOpacity={0.9}
              onPress={() =>
                navigation.navigate(
                  'RestaurantDetails',
                  {
                    restaurant:
                      item,
                  },
                )
              }
            >

              {/* IMAGE */}
              <Image
                source={{
                  uri: item.image,
                }}
                style={styles.image}
              />


              {/* CONTENT */}
              <View
                style={
                  styles.content
                }
              >

                <Text
                  style={styles.name}
                >
                  {item.name}
                </Text>

                <Text
                  style={
                    styles.cuisine
                  }
                >
                  {item.cuisine}
                </Text>

                <View
                  style={
                    styles.footer
                  }
                >

                  <Text
                    style={
                      styles.rating
                    }
                  >
                    ⭐ {item.rating}
                  </Text>

                  <Text
                    style={
                      styles.city
                    }
                  >
                    📍 {item.city}
                  </Text>

                </View>

              </View>

            </TouchableOpacity>

          )}
        />

      )}

    </SafeAreaView>

  );

};

export default
RecentlyViewedScreen;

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
      textAlign: 'center',
    },

    card: {
      backgroundColor:
        theme.card,
      borderRadius: 24,
      overflow: 'hidden',
      marginBottom: 20,
      borderWidth: 1,
      borderColor:
        theme.border,
    },

    image: {
      width: '100%',
      height: 210,
    },

    content: {
      padding: 18,
    },

    name: {
      color: theme.text,
      fontSize: 22,
      fontWeight: 'bold',
    },

    cuisine: {
      color: theme.primary,
      fontSize: 15,
      marginTop: 8,
      fontWeight: '600',
    },

    footer: {
      flexDirection: 'row',
      justifyContent:
        'space-between',
      marginTop: 16,
    },

    rating: {
      color: theme.text,
      fontWeight: '600',
    },

    city: {
      color: theme.primary,
      fontWeight: '600',
    },

  });