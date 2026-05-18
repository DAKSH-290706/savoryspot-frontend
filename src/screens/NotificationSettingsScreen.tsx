import React, {
  useState,
} from 'react';

import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  Switch,
  ScrollView,
} from 'react-native';

import {
  useTheme,
} from './context/ThemeContext';

const NotificationSettingsScreen = () => {

  const { theme } =
    useTheme();

  const styles =
    createStyles(theme);

  // =========================
  // STATES
  // =========================
  const [
    appNotifications,
    setAppNotifications,
  ] = useState(true);

  const [
    nearbyRestaurants,
    setNearbyRestaurants,
  ] = useState(true);

  const [
    restaurantUpdates,
    setRestaurantUpdates,
  ] = useState(false);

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

          <Text style={styles.title}>
            Notifications
          </Text>

          <Text style={styles.subTitle}>
            Manage discovery related notifications
          </Text>

        </View>

        {/* APP NOTIFICATIONS */}
        <View style={styles.card}>

          <View style={styles.row}>

            <View style={styles.textContainer}>

              <Text style={styles.heading}>
                App Notifications
              </Text>

              <Text style={styles.subText}>
                Receive important updates from SavorySpot
              </Text>

            </View>

            <Switch
              value={
                appNotifications
              }
              onValueChange={
                setAppNotifications
              }
              trackColor={{
                false: '#767577',
                true: theme.primary,
              }}
              thumbColor="#FFFFFF"
            />

          </View>

        </View>

        {/* NEARBY RESTAURANTS */}
        <View style={styles.card}>

          <View style={styles.row}>

            <View style={styles.textContainer}>

              <Text style={styles.heading}>
                Nearby Restaurants
              </Text>

              <Text style={styles.subText}>
                Discover restaurants near your location
              </Text>

            </View>

            <Switch
              value={
                nearbyRestaurants
              }
              onValueChange={
                setNearbyRestaurants
              }
              trackColor={{
                false: '#767577',
                true: theme.primary,
              }}
              thumbColor="#FFFFFF"
            />

          </View>

        </View>

        {/* RESTAURANT UPDATES */}
        <View style={styles.card}>

          <View style={styles.row}>

            <View style={styles.textContainer}>

              <Text style={styles.heading}>
                Restaurant Updates
              </Text>

              <Text style={styles.subText}>
                Get notified when new restaurants are added
              </Text>

            </View>

            <Switch
              value={
                restaurantUpdates
              }
              onValueChange={
                setRestaurantUpdates
              }
              trackColor={{
                false: '#767577',
                true: theme.primary,
              }}
              thumbColor="#FFFFFF"
            />

          </View>

        </View>

      </ScrollView>

    </SafeAreaView>

  );

};

export default
NotificationSettingsScreen;

const createStyles =
  (theme: any) =>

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

      title: {
        color: theme.primary,
        fontSize: 32,
        fontWeight: 'bold',
      },

      subTitle: {
        color: theme.subText,
        fontSize: 14,
        marginTop: 8,
      },

      card: {
        backgroundColor:
          theme.card,

        borderRadius: 22,

        padding: 18,

        marginBottom: 18,

        borderWidth: 1,

        borderColor:
          theme.border,
      },

      row: {
        flexDirection: 'row',

        justifyContent:
          'space-between',

        alignItems: 'center',
      },

      textContainer: {
        flex: 1,
        paddingRight: 15,
      },

      heading: {
        color: theme.text,
        fontSize: 16,
        fontWeight: '700',
      },

      subText: {
        color: theme.subText,
        fontSize: 13,
        marginTop: 6,
        lineHeight: 18,
      },

    });