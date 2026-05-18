import React from 'react';

import {
  Image,
  StyleSheet,
} from 'react-native';

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import HomeScreen from '../screens/HomeScreen';
import FavoritesScreen from '../screens/FavoritesScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();

const BottomTabNavigator = () => {
  return (

    <Tab.Navigator
      screenOptions={{
        headerShown: false,

        tabBarStyle: styles.tabBar,

        tabBarActiveTintColor: '#F5C542',
        tabBarInactiveTintColor: '#777',

        tabBarLabelStyle: {
          fontSize: 12,
          marginBottom: 6,
        },
      }}
    >

      {/* HOME */}
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <Image
              source={require('../assets/icons/home.png')}
              style={[
                styles.icon,
                {
                  tintColor: focused
                    ? '#F5C542'
                    : '#777',
                },
              ]}
            />
          ),
        }}
      />

      {/* FAVORITES */}
      <Tab.Screen
        name="Favorites"
        component={FavoritesScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <Image
              source={require('../assets/icons/favorite.png')}
              style={[
                styles.icon,
                {
                  tintColor: focused
                    ? '#F5C542'
                    : '#777',
                },
              ]}
            />
          ),
        }}
      />

      {/* PROFILE */}
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <Image
              source={require('../assets/icons/profile.png')}
              style={[
                styles.icon,
                {
                  tintColor: focused
                    ? '#F5C542'
                    : '#777',
                },
              ]}
            />
          ),
        }}
      />

    </Tab.Navigator>
  );
};

export default BottomTabNavigator;

const styles = StyleSheet.create({

  tabBar: {
    backgroundColor: '#111118',
    borderTopWidth: 0,
    height: 70,
    paddingTop: 8,
  },

  icon: {
    width: 22,
    height: 22,
  },

});