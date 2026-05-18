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
  TextInput,
  Image,
  TouchableOpacity,
  ScrollView,
  FlatList,
  RefreshControl,
} from 'react-native';

import { useTheme } from './context/ThemeContext';

const HomeScreen = ({
  navigation,
}: any) => {

  const { theme } =
    useTheme();

  const styles =
    createStyles(theme);


  // =============================
  // STATES
  // =============================
  const [restaurants, setRestaurants] =
    useState<any[]>([]);

  const [search, setSearch] =
    useState('');

  const [selectedCategory,
    setSelectedCategory] =
    useState('');

  const [selectedFilter,
    setSelectedFilter] =
    useState('');

  const [refreshing,
    setRefreshing] =
    useState(false);


  // =============================
  // CATEGORIES
  // =============================
  const categories = [

    {
      id: '1',
      name: 'South Indian',
      image:
        'https://images.unsplash.com/photo-1589301760014-d929f3979dbc',
    },

    {
      id: '2',
      name: 'North Indian',
      image:
        'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398',
    },

    {
      id: '3',
      name: 'Pizza',
      image:
        'https://images.unsplash.com/photo-1513104890138-7c749659a591',
    },

    {
      id: '4',
      name: 'Chinese',
      image:
        'https://images.unsplash.com/photo-1563245372-f21724e3856d',
    },

    {
      id: '5',
      name: 'Burger',
      image:
        'https://images.unsplash.com/photo-1568901346375-23c9450c58cd',
    },

    {
      id: '6',
      name: 'Cafe',
      image:
        'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085',
    },

    {
      id: '7',
      name: 'Desserts',
      image:
        'https://images.unsplash.com/photo-1551024506-0bccd828d307',
    },

  ];


  // =============================
  // FILTERS + SORT
  // =============================
  const filters = [

    'Veg',
    'Both',
    'Rating 4+',
    'Highest Rated',
    'Lowest Rated',
    'Highest Reviews',
    'Lowest Reviews',
    'A-Z',
    'Z-A',

  ];


  // =============================
  // FETCH RESTAURANTS
  // =============================
  const fetchRestaurants =
    async () => {

      try {

        const response =
          await axios.get(
            'https://savoryspot-backend.onrender.com/api/restaurants'
          );

        setRestaurants(
          response.data,
        );

      } catch (error) {

        console.log(
          'FETCH ERROR:',
          error,
        );

      }

    };


  useEffect(() => {

    fetchRestaurants();

  }, []);


  // =============================
  // REFRESH
  // =============================
  const onRefresh =
    async () => {

      setRefreshing(true);

      await fetchRestaurants();

      setRefreshing(false);

    };


  // =============================
  // FILTERED RESTAURANTS
  // =============================
  let filteredRestaurants =
    restaurants.filter(
      (item: any) => {

        const matchesSearch =

          item.name
            ?.toLowerCase()
            .includes(
              search.toLowerCase()
            )

          ||

          item.cuisine
            ?.toLowerCase()
            .includes(
              search.toLowerCase()
            );

        const matchesCategory =

          selectedCategory === ''

          ||

          item.cuisine
            ?.toLowerCase()
            .includes(
              selectedCategory
                .toLowerCase()
            );

        let matchesFilter =
          true;


        // VEG
        if (
          selectedFilter ===
          'Veg'
        ) {

          matchesFilter =

            item.vegType
              ?.toLowerCase()
              .includes('veg');

        }


        // BOTH
        if (
          selectedFilter ===
          'Both'
        ) {

          matchesFilter =

            item.vegType
              ?.toLowerCase()
              .includes('both');

        }


        // RATING
        if (
          selectedFilter ===
          'Rating 4+'
        ) {

          matchesFilter =
            item.rating >= 4;

        }

        return (
          matchesSearch &&
          matchesCategory &&
          matchesFilter
        );

      }
    );


  // =============================
  // SORTING
  // =============================
  if (
    selectedFilter ===
    'Highest Rated'
  ) {

    filteredRestaurants =
      [...filteredRestaurants].sort(
        (a, b) =>
          b.rating -
          a.rating
      );

  }

  if (
    selectedFilter ===
    'Lowest Rated'
  ) {

    filteredRestaurants =
      [...filteredRestaurants].sort(
        (a, b) =>
          a.rating -
          b.rating
      );

  }

  if (
    selectedFilter ===
    'Highest Reviews'
  ) {

    filteredRestaurants =
      [...filteredRestaurants].sort(
        (a, b) =>
          b.reviews -
          a.reviews
      );

  }

  if (
    selectedFilter ===
    'Lowest Reviews'
  ) {

    filteredRestaurants =
      [...filteredRestaurants].sort(
        (a, b) =>
          a.reviews -
          b.reviews
      );

  }

  if (
    selectedFilter ===
    'A-Z'
  ) {

    filteredRestaurants =
      [...filteredRestaurants].sort(
        (a, b) =>
          a.name.localeCompare(
            b.name
          )
      );

  }

  if (
    selectedFilter ===
    'Z-A'
  ) {

    filteredRestaurants =
      [...filteredRestaurants].sort(
        (a, b) =>
          b.name.localeCompare(
            a.name
          )
      );

  }


  return (

    <SafeAreaView
      style={styles.container}
    >

      <ScrollView
        showsVerticalScrollIndicator={
          false
        }
        refreshControl={

          <RefreshControl
            refreshing={
              refreshing
            }
            onRefresh={
              onRefresh
            }
          />

        }
      >

        {/* HEADER */}
        <View style={styles.header}>

          <Text style={styles.logo}>
            SavorySpot
          </Text>

          <View
            style={
              styles.locationContainer
            }
          >

            <Image
              source={require('../assets/icons/location.png')}
              style={styles.locationIcon}
            />

            <Text
              style={styles.locationText}
            >
              Karnataka, India
            </Text>

          </View>

        </View>


        {/* SEARCH */}
        <View
          style={
            styles.searchContainer
          }
        >

          <Image
            source={require('../assets/icons/search.png')}
            style={styles.searchIcon}
          />

          <TextInput
            placeholder="Search restaurants or cuisines..."
            placeholderTextColor={
              theme.subText
            }
            value={search}
            onChangeText={setSearch}
            style={styles.searchInput}
          />

        </View>


        {/* DISCOVER */}
        <View
          style={styles.discoverBanner}
        >

          <View
            style={
              styles.discoverContent
            }
          >

            <Text
              style={
                styles.discoverTitle
              }
            >
              Discover
              {'\n'}
              Great Places
            </Text>

            <Text
              style={
                styles.discoverSubtitle
              }
            >
              Explore restaurants
              around Karnataka.
            </Text>

          </View>

          <Text
            style={
              styles.discoverEmoji
            }
          >
            🍜
          </Text>

        </View>


        {/* CATEGORY */}
        <View
          style={styles.sectionHeader}
        >

          <Text
            style={styles.sectionTitle}
          >
            Categories
          </Text>

        </View>


        <FlatList
          horizontal
          data={categories}
          keyExtractor={item => item.id}
          showsHorizontalScrollIndicator={
            false
          }
          renderItem={({ item }) => (

            <TouchableOpacity
              style={[

                styles.categoryCard,

                selectedCategory ===
                item.name && {

                  borderColor:
                    theme.primary,

                  borderWidth: 2,

                },

              ]}
              onPress={() =>

                setSelectedCategory(

                  selectedCategory ===
                  item.name

                    ? ''

                    : item.name

                )
              }
            >

              <Image
                source={{
                  uri: item.image,
                }}
                style={
                  styles.categoryImage
                }
              />

              <View
                style={
                  styles.categoryOverlay
                }
              >

                <Text
                  style={
                    styles.categoryName
                  }
                >
                  {item.name}
                </Text>

              </View>

            </TouchableOpacity>

          )}
        />


        {/* FILTERS */}
        <View
          style={styles.sectionHeader}
        >

          <Text
            style={styles.sectionTitle}
          >
            Filters & Sorting
          </Text>

        </View>


        <FlatList
          horizontal
          data={filters}
          keyExtractor={(
            item,
            index,
          ) =>
            index.toString()
          }
          showsHorizontalScrollIndicator={
            false
          }
          renderItem={({ item }) => (

            <TouchableOpacity
              style={[

                styles.filterButton,

                selectedFilter ===
                item && {

                  backgroundColor:
                    theme.primary,

                },

              ]}
              onPress={() =>

                setSelectedFilter(

                  selectedFilter ===
                  item

                    ? ''

                    : item

                )
              }
            >

              <Text
                style={[
                  styles.filterText,

                  selectedFilter ===
                  item && {

                    color:
                      '#FFFFFF',

                  },

                ]}
              >
                {item}
              </Text>

            </TouchableOpacity>

          )}
        />


        {/* RESTAURANTS */}
        <View
          style={styles.sectionHeader}
        >

          <Text
            style={styles.sectionTitle}
          >
            Nearby Restaurants
          </Text>

        </View>


        {/* NO RESULTS */}
        {filteredRestaurants.length ===
        0 ? (

          <View
            style={
              styles.noResultContainer
            }
          >

            <Text
              style={
                styles.noResultText
              }
            >
              No restaurants found
            </Text>

          </View>

        ) : (

          <FlatList
            data={filteredRestaurants}
            keyExtractor={(
              item,
              index,
            ) =>
              index.toString()
            }
            scrollEnabled={false}
            renderItem={({
              item,
            }: any) => (

              <TouchableOpacity
                style={
                  styles.restaurantCard
                }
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

                <Image
                  source={{
                    uri: item.image,
                  }}
                  style={
                    styles.restaurantImage
                  }
                />

                <View
                  style={
                    styles.restaurantContent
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
                      styles.restaurantCategory
                    }
                  >
                    {item.cuisine}
                  </Text>

                  <View
                    style={
                      styles.restaurantFooter
                    }
                  >

                    <Text
                      style={
                        styles.restaurantRating
                      }
                    >
                      ⭐ {item.rating}
                    </Text>

                    <Text
                      style={
                        styles.restaurantPlace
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

      </ScrollView>

    </SafeAreaView>

  );
};

export default HomeScreen;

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

    header: {
      marginTop: 35,
    },

    logo: {
      color: theme.primary,
      fontSize: 34,
      fontWeight: 'bold',
    },

    locationContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 8,
    },

    locationIcon: {
      width: 15,
      height: 15,
      tintColor: theme.subText,
      marginRight: 6,
    },

    locationText: {
      color: theme.subText,
      fontSize: 15,
    },

    searchContainer: {
      marginTop: 28,
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: theme.card,
      borderRadius: 20,
      paddingHorizontal: 15,
      height: 62,
      borderWidth: 1,
      borderColor: theme.border,
    },

    searchIcon: {
      width: 20,
      height: 20,
      tintColor: theme.subText,
      marginRight: 12,
    },

    searchInput: {
      flex: 1,
      color: theme.text,
      fontSize: 15,
    },

    discoverBanner: {
      marginTop: 30,
      backgroundColor:
        theme.primary,
      borderRadius: 30,
      padding: 24,
      flexDirection: 'row',
      justifyContent:
        'space-between',
      alignItems: 'center',
    },

    discoverContent: {
      flex: 1,
    },

    discoverTitle: {
      color: '#FFFFFF',
      fontSize: 30,
      fontWeight: 'bold',
      lineHeight: 40,
    },

    discoverSubtitle: {
      color: '#FFFFFF',
      marginTop: 10,
      fontSize: 15,
      lineHeight: 24,
    },

    discoverEmoji: {
      fontSize: 85,
    },

    sectionHeader: {
      marginTop: 35,
      marginBottom: 20,
    },

    sectionTitle: {
      color: theme.text,
      fontSize: 22,
      fontWeight: 'bold',
    },

    categoryCard: {
      width: 160,
      height: 170,
      borderRadius: 26,
      overflow: 'hidden',
      marginRight: 18,
      position: 'relative',
    },

    categoryImage: {
      width: '100%',
      height: '100%',
    },

    categoryOverlay: {
      position: 'absolute',
      bottom: 0,
      width: '100%',
      paddingVertical: 14,
      backgroundColor:
        'rgba(0,0,0,0.45)',
      alignItems: 'center',
    },

    categoryName: {
      color: '#FFFFFF',
      fontSize: 16,
      fontWeight: 'bold',
    },

    filterButton: {
      paddingHorizontal: 20,
      height: 45,
      borderRadius: 16,
      backgroundColor:
        theme.card,
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: 14,
      borderWidth: 1,
      borderColor:
        theme.border,
    },

    filterText: {
      color: theme.text,
      fontWeight: '600',
    },

    restaurantCard: {
      width: '100%',
      backgroundColor:
        theme.card,
      borderRadius: 28,
      overflow: 'hidden',
      borderWidth: 1,
      borderColor:
        theme.border,
      marginBottom: 24,
    },

    restaurantImage: {
      width: '100%',
      height: 220,
    },

    restaurantContent: {
      padding: 18,
    },

    restaurantName: {
      color: theme.text,
      fontSize: 22,
      fontWeight: 'bold',
    },

    restaurantCategory: {
      color: theme.subText,
      marginTop: 6,
      fontSize: 14,
    },

    restaurantFooter: {
      flexDirection: 'row',
      justifyContent:
        'space-between',
      marginTop: 18,
    },

    restaurantRating: {
      color: theme.text,
      fontWeight: '600',
    },

    restaurantPlace: {
      color: theme.primary,
      fontWeight: '600',
    },

    noResultContainer: {
      justifyContent: 'center',
      alignItems: 'center',
      paddingVertical: 50,
    },

    noResultText: {
      color: theme.subText,
      fontSize: 18,
      fontWeight: '600',
    },

  });