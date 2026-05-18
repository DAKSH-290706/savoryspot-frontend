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
  Image,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';

import { useTheme } from './context/ThemeContext';

const ProfileScreen = ({
  navigation,
}: any) => {

  const { theme, dark } =
    useTheme();

  const styles =
    createStyles(
      theme,
      dark,
    );

  // =========================
  // STATES
  // =========================
  const [name, setName] =
    useState('User');

  const [
    profileImage,
    setProfileImage,
  ] = useState<any>(null);


  // =========================
  // LOAD USER DATA
  // =========================
  useEffect(() => {

    const unsubscribe =
      navigation.addListener(
        'focus',
        () => {

          loadUserData();

        },
      );

    return unsubscribe;

  }, [navigation]);


  const loadUserData =
    async () => {

      try {

        const userData =
          await AsyncStorage.getItem(
            'user',
          );

        if (userData) {

          const parsedUser =
            JSON.parse(
              userData,
            );

          setName(
            parsedUser.name ||
              'User',
          );

          setProfileImage(
            parsedUser.profileImage ||
              null,
          );

        }

      } catch (error) {

        console.log(
          'PROFILE ERROR:',
          error,
        );

      }

    };


  // =========================
  // LOGOUT
  // =========================
  const handleLogout =
    () => {

      Alert.alert(
        'Logout',
        'Are you sure you want to logout?',
        [

          {
            text: 'Cancel',
            style: 'cancel',
          },

          {
            text: 'Logout',

            style:
              'destructive',

            onPress:
              async () => {

                try {

                  await AsyncStorage.removeItem(
                    'user',
                  );

                  navigation.replace(
                    'Login',
                  );

                } catch (error) {

                  console.log(
                    'LOGOUT ERROR:',
                    error,
                  );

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

      <ScrollView
        showsVerticalScrollIndicator={
          false
        }
      >

        {/* PROFILE */}
        <View
          style={
            styles.profileContainer
          }
        >

          <Image
            source={
              profileImage
                ? {
                    uri:
                      profileImage,
                  }
                : require('../assets/icons/profile.png')
            }
            style={
              styles.profileImage
            }
          />

          <Text
            style={styles.name}
          >
            {name}
          </Text>

        </View>


        {/* ACTIVITY */}
        <View
          style={
            styles.sectionContainer
          }
        >

          <Text
            style={
              styles.sectionTitle
            }
          >
            Activity
          </Text>

          {/* REVIEWS */}
          <TouchableOpacity
            style={
              styles.menuButton
            }
            onPress={() =>
              navigation.navigate(
                'MyReviewsScreen',
              )
            }
          >

            <Text
              style={
                styles.menuText
              }
            >
              My Reviews
            </Text>

          </TouchableOpacity>


          {/* FAVORITES */}
          <TouchableOpacity
            style={
              styles.menuButton
            }
            onPress={() =>
              navigation.navigate(
                'Favorites',
              )
            }
          >

            <Text
              style={
                styles.menuText
              }
            >
              Favorites
            </Text>

          </TouchableOpacity>


          {/* RECENT */}
          <TouchableOpacity
            style={
              styles.menuButton
            }
            onPress={() =>
              navigation.navigate(
                'RecentlyViewedScreen',
              )
            }
          >

            <Text
              style={
                styles.menuText
              }
            >
              Recently Viewed
            </Text>

          </TouchableOpacity>

        </View>


        {/* SETTINGS */}
        <View
          style={
            styles.sectionContainer
          }
        >

          <Text
            style={
              styles.sectionTitle
            }
          >
            Settings & Support
          </Text>


          {/* SETTINGS */}
          <TouchableOpacity
            style={
              styles.menuButton
            }
            onPress={() =>
              navigation.navigate(
                'SettingsScreen',
              )
            }
          >

            <Text
              style={
                styles.menuText
              }
            >
              Settings
            </Text>

          </TouchableOpacity>


          {/* HELP */}
          <TouchableOpacity
            style={
              styles.menuButton
            }
            onPress={() =>
              navigation.navigate(
                'HelpFeedbackScreen',
              )
            }
          >

            <Text
              style={
                styles.menuText
              }
            >
              Help & Feedback
            </Text>

          </TouchableOpacity>


          {/* PRIVACY */}
          <TouchableOpacity
            style={
              styles.menuButton
            }
            onPress={() =>
              navigation.navigate(
                'Privacy',
              )
            }
          >

            <Text
              style={
                styles.menuText
              }
            >
              Privacy Policy
            </Text>

          </TouchableOpacity>


          {/* TERMS */}
          <TouchableOpacity
            style={
              styles.menuButton
            }
            onPress={() =>
              navigation.navigate(
                'Terms',
              )
            }
          >

            <Text
              style={
                styles.menuText
              }
            >
              Terms & Conditions
            </Text>

          </TouchableOpacity>


          {/* ABOUT */}
          <TouchableOpacity
            style={
              styles.menuButton
            }
            onPress={() =>
              navigation.navigate(
                'AboutSavorySpotScreen',
              )
            }
          >

            <Text
              style={
                styles.menuText
              }
            >
              About SavorySpot
            </Text>

          </TouchableOpacity>

        </View>


        {/* LOGOUT */}
        <TouchableOpacity
          style={
            styles.logoutButton
          }
          onPress={
            handleLogout
          }
        >

          <Text
            style={
              styles.logoutText
            }
          >
            Logout
          </Text>

        </TouchableOpacity>

      </ScrollView>

    </SafeAreaView>

  );

};

export default
ProfileScreen;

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

    profileContainer: {
      alignItems: 'center',
      marginTop: 60,
    },

    profileImage: {
      width: 120,
      height: 120,
      borderRadius: 60,
      borderWidth: 3,
      borderColor:
        theme.primary,
    },

    name: {
      color: theme.text,
      fontSize: 28,
      fontWeight: 'bold',
      marginTop: 18,
    },

    sectionContainer: {
      marginTop: 30,
    },

    sectionTitle: {
      color: theme.primary,
      fontSize: 18,
      fontWeight: 'bold',
      marginBottom: 18,
    },

    menuButton: {
      backgroundColor:
        theme.card,
      paddingVertical: 18,
      paddingHorizontal: 20,
      borderRadius: 18,
      marginBottom: 16,
      borderWidth: 1,
      borderColor:
        theme.border,
    },

    menuText: {
      color: theme.text,
      fontSize: 16,
      fontWeight: '500',
    },

    logoutButton: {
      backgroundColor:
        '#FF4D4D',
      height: 58,
      borderRadius: 18,
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: 20,
      marginBottom: 40,
    },

    logoutText: {
      color: '#FFFFFF',
      fontSize: 17,
      fontWeight: 'bold',
    },

  });