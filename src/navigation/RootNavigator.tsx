import React from 'react';

import {
  NavigationContainer,
} from '@react-navigation/native';

import {
  createNativeStackNavigator,
} from '@react-navigation/native-stack';

import SplashScreen from '../screens/SplashScreen';
import WelcomeScreen from '../screens/WelcomeScreen';
import AuthChoiceScreen from '../screens/AuthChoiceScreen';
import LoginScreen from '../screens/LoginScreen';
import SignUpScreen from '../screens/SignUpScreen';
import TermsScreen from '../screens/TermsScreen';
import PrivacyScreen from '../screens/PrivacyScreen';

import BottomTabNavigator from './BottomTabNavigator';

import SettingsScreen from '../screens/SettingsScreen';
import AppearanceScreen from '../screens/AppearanceScreen';
import HelpFeedbackScreen from '../screens/HelpFeedbackScreen';
import FAQScreen from '../screens/FAQScreen';
import ReportProblemScreen from '../screens/ReportProblemScreen';
import ContactSupportScreen from '../screens/ContactSupportScreen';
import RateAppScreen from '../screens/RateAppScreen';
import AboutSavorySpotScreen from '../screens/AboutSavorySpotScreen';
import AccountSettingsScreen from '../screens/AccountSettingsScreen';
import NotificationSettingsScreen from '../screens/NotificationSettingsScreen';
import PrivacySecurityScreen from '../screens/PrivacySecurityScreen';

import RestaurantDetailsScreen from '../screens/RestaurantDetailsScreen';

import ForgotPasswordScreen from '../screens/ForgotPasswordScreen';

import RecentlyViewedScreen from '../screens/RecentlyViewedScreen';

import MyReviewsScreen from '../screens/MyReviewsScreen';

const Stack =
  createNativeStackNavigator();

const RootNavigator = () => {

  return (

    <NavigationContainer>

      <Stack.Navigator screenOptions={{ headerShown: false,}}>

        <Stack.Screen name="Splash" component={SplashScreen} />

        <Stack.Screen name="Welcome" component={WelcomeScreen} />

        <Stack.Screen name="Auth" component={AuthChoiceScreen} />

        <Stack.Screen name="Login" component={LoginScreen} />

        <Stack.Screen name="Signup" component={SignUpScreen} />

        <Stack.Screen name="Terms" component={TermsScreen} />

        <Stack.Screen name="Privacy" component={PrivacyScreen} />

        <Stack.Screen name="Main" component={BottomTabNavigator} />

        <Stack.Screen name="SettingsScreen" component={SettingsScreen} />

        <Stack.Screen name="AppearanceScreen" component={AppearanceScreen} />

        <Stack.Screen name="HelpFeedbackScreen" component={HelpFeedbackScreen} />

        <Stack.Screen name="FAQScreen" component={FAQScreen} />

        <Stack.Screen name="ReportProblemScreen" component={ReportProblemScreen} />

        <Stack.Screen name="ContactSupportScreen" component={ContactSupportScreen} />

        <Stack.Screen name="RateAppScreen" component={RateAppScreen} />

        <Stack.Screen name="AboutSavorySpotScreen" component={AboutSavorySpotScreen} />

        <Stack.Screen name="AccountSettingsScreen" component={AccountSettingsScreen} />

        <Stack.Screen name="NotificationSettingsScreen" component={NotificationSettingsScreen} />

        <Stack.Screen name="PrivacySecurityScreen" component={PrivacySecurityScreen} />

        <Stack.Screen name="RestaurantDetails" component={RestaurantDetailsScreen} />

        <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />

        <Stack.Screen name="RecentlyViewedScreen" component={RecentlyViewedScreen} />

        <Stack.Screen name="MyReviewsScreen" component={MyReviewsScreen} />

      </Stack.Navigator>

    </NavigationContainer>

  );

};

export default RootNavigator;