import React, {
  useEffect,
  useState,
} from 'react';

import axios from 'axios';

import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  Image,
  FlatList,
  TouchableOpacity,
  Alert,
} from 'react-native';

import {
  useTheme,
} from './context/ThemeContext';

import {
  useFocusEffect,
} from '@react-navigation/native';

const FavoritesScreen = ({
  navigation,
}: any) => {

  const { theme, dark } =
    useTheme();

  const styles =
    createStyles(theme, dark);

  const [favorites, setFavorites] =
    useState([]);


  // =============================
  // FETCH FAVORITES
  // =============================
  const fetchFavorites =
    async () => {

      try {

        const response =
          await axios.get(
            'https://savoryspot-backend.onrender.com/api/favorites',
          );

        setFavorites(
          response.data,
        );

      } catch (error) {

        console.log(
          'FETCH ERROR:',
          error,
        );

      }

    };


  // =============================
  // REMOVE FAVORITE
  // =============================
  const removeFavorite =
    async (id: string) => {

      try {

        await axios.delete(
          `https://savoryspot-backend.onrender.com/api/favorites/${id}`,
        );

        fetchFavorites();

        Alert.alert(
          'Removed from favorites'
        );

      } catch (error) {

        console.log(
          'DELETE ERROR:',
          error,
        );

      }

    };


  // =============================
  // REFRESH SCREEN
  // =============================
  useFocusEffect(
    React.useCallback(() => {

      fetchFavorites();

    }, [])
  );


  useEffect(() => {

    fetchFavorites();

  }, []);


  return (

    <SafeAreaView
      style={styles.container}
    >

      {/* HEADER */}
      <View style={styles.header}>

        <Text style={styles.title}>
          Favorites
        </Text>

      </View>

      {/* EMPTY */}
      {favorites.length === 0 ? (

        <View
          style={styles.emptyContainer}
        >

          <Text
            style={styles.emptyText}
          >
            No favorites yet
          </Text>

          <Text
            style={styles.subText}
          >
            Save restaurants you love
          </Text>

        </View>

      ) : (

        <FlatList
          data={favorites}
          keyExtractor={(
            item: any,
          ) => item._id}
          showsVerticalScrollIndicator={
            false
          }
          renderItem={({
            item,
          }: any) => (

            <TouchableOpacity
              style={styles.card}
              activeOpacity={0.9}
            >

              {/* IMAGE */}
              <Image
                source={{
                  uri: item.image,
                }}
                style={styles.image}
              />

              {/* REMOVE BUTTON */}
              <TouchableOpacity
                style={
                  styles.removeButton
                }
                onPress={() =>
                  removeFavorite(
                    item._id,
                  )
                }
              >

                <Text
                  style={
                    styles.removeText
                  }
                >
                  ♥
                </Text>

              </TouchableOpacity>

              {/* CONTENT */}
              <View
                style={
                  styles.cardContent
                }
              >

                <Text
                  style={
                    styles.restaurantName
                  }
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

export default FavoritesScreen;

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
      marginTop: 40,
      marginBottom: 20,
    },

    title: {
      color: theme.text,
      fontSize: 30,
      fontWeight: 'bold',
    },

    emptyContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },

    emptyText: {
      color: theme.text,
      fontSize: 22,
      fontWeight: '600',
    },

    subText: {
      color: theme.subText,
      fontSize: 15,
      marginTop: 8,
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
      height: 200,
    },

    removeButton: {
      position: 'absolute',
      top: 15,
      right: 15,
      width: 42,
      height: 42,
      borderRadius: 21,
      backgroundColor:
        '#FFFFFF',
      justifyContent:
        'center',
      alignItems: 'center',
      zIndex: 10,
    },

    removeText: {
      color: '#FF4D6D',
      fontSize: 24,
      fontWeight: 'bold',
    },

    cardContent: {
      padding: 18,
    },

    restaurantName: {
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
      marginTop: 18,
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