import React from 'react';

import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
} from 'react-native';

import {
  useTheme,
} from './context/ThemeContext';

const SettingsScreen = ({
  navigation,
}: any) => {

  const { theme, dark } =
    useTheme();

  const styles =
    createStyles(
      theme,
      dark,
    );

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
            Settings
          </Text>

          <Text style={styles.subTitle}>
            Manage your app preferences
          </Text>

        </View>

        {/* SETTINGS OPTIONS */}
        <View style={styles.sectionContainer}>

          {/* ACCOUNT SETTINGS */}
          <TouchableOpacity
            style={styles.menuButton}
            onPress={() =>
              navigation.navigate(
                'AccountSettingsScreen',
              )
            }
          >

            <Text style={styles.menuText}>
              Account Settings
            </Text>

          </TouchableOpacity>

          {/* NOTIFICATIONS */}
          <TouchableOpacity
            style={styles.menuButton}
            onPress={() =>
              navigation.navigate(
                'NotificationSettingsScreen',
              )
            }
          >

            <Text style={styles.menuText}>
              Notifications
            </Text>

          </TouchableOpacity>

          {/* APPEARANCE */}
          <TouchableOpacity
            style={styles.menuButton}
            onPress={() =>
              navigation.navigate(
                'AppearanceScreen',
              )
            }
          >

            <Text style={styles.menuText}>
              Appearance
            </Text>

          </TouchableOpacity>

          {/* PRIVACY */}
          <TouchableOpacity
            style={styles.menuButton}
            onPress={() =>
              navigation.navigate(
                'PrivacySecurityScreen',
              )
            }
          >

            <Text style={styles.menuText}>
              Privacy & Security
            </Text>

          </TouchableOpacity>

        </View>

      </ScrollView>

    </SafeAreaView>

  );

};

export default SettingsScreen;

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
      marginTop: 55,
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

    sectionContainer: {
      marginTop: 40,
    },

    menuButton: {
      backgroundColor:
        theme.card,

      paddingVertical: 20,

      paddingHorizontal: 20,

      borderRadius: 20,

      marginBottom: 18,

      borderWidth: 1,

      borderColor:
        theme.border,
    },

    menuText: {
      color: theme.text,
      fontSize: 16,
      fontWeight: '600',
    },

  });