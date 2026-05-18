import React, {
  useState,
  useEffect,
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
  TextInput,
  Alert,
  Platform,
  PermissionsAndroid,
} from 'react-native';

import DateTimePicker from '@react-native-community/datetimepicker';

import { Picker } from '@react-native-picker/picker';

import {
  launchCamera,
  launchImageLibrary,
} from 'react-native-image-picker';

import {
  useTheme,
} from './context/ThemeContext';

const AccountSettingsScreen = ({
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
    useState('');

  const [email, setEmail] =
    useState('');

  const [phone, setPhone] =
    useState('');

  const [dob, setDob] =
    useState('');

  const [gender, setGender] =
    useState('');

  const [
    profileImage,
    setProfileImage,
  ] = useState<any>(null);

  const [
    showDatePicker,
    setShowDatePicker,
  ] = useState(false);

  const [date, setDate] =
    useState(new Date());

  // =========================
  // LOAD USER DATA
  // =========================
  useEffect(() => {

    loadUserData();

  }, []);

  const loadUserData =
    async () => {

      try {

        const userData =
          await AsyncStorage.getItem(
            'user',
          );

        if (userData) {

          const parsedUser =
            JSON.parse(userData);

          setName(
            parsedUser.name || '',
          );

          setEmail(
            parsedUser.email || '',
          );

          setPhone(
            parsedUser.phone || '',
          );

          setDob(
            parsedUser.dob || '',
          );

          setGender(
            parsedUser.gender || '',
          );

          setProfileImage(
            parsedUser.profileImage || null,
          );

        }

      } catch (error) {

        console.log(
          'LOAD ERROR:',
          error,
        );

      }

    };

  // =========================
  // OPEN CAMERA
  // =========================
  const openCamera =
    async () => {

      try {

        if (
          Platform.OS ===
          'android'
        ) {

          const granted =
            await PermissionsAndroid.request(
              PermissionsAndroid.PERMISSIONS.CAMERA,
            );

          if (
            granted !==
            PermissionsAndroid.RESULTS.GRANTED
          ) {

            Alert.alert(
              'Permission Denied',
              'Camera permission denied',
            );

            return;

          }

        }

        const result =
          await launchCamera({

            mediaType:
              'photo',

            quality: 0.8,

            saveToPhotos: true,

          });

        if (
          !result.didCancel &&
          result.assets
        ) {

          setProfileImage(
            result.assets[0].uri,
          );

        }

      } catch (error) {

        console.log(
          'CAMERA ERROR:',
          error,
        );

      }

    };

  // =========================
  // OPEN GALLERY
  // =========================
  const openGallery =
    async () => {

      try {

        const result =
          await launchImageLibrary({

            mediaType:
              'photo',

            quality: 0.8,

          });

        if (
          !result.didCancel &&
          result.assets
        ) {

          setProfileImage(
            result.assets[0].uri,
          );

        }

      } catch (error) {

        console.log(
          'GALLERY ERROR:',
          error,
        );

      }

    };

  // =========================
  // REMOVE PHOTO
  // =========================
  const removePhoto =
    () => {

      Alert.alert(
        'Remove Photo',
        'Do you want to remove profile photo?',
        [
          {
            text: 'Cancel',
            style: 'cancel',
          },

          {
            text: 'Remove',

            style:
              'destructive',

            onPress: () =>
              setProfileImage(null),
          },
        ],
      );

    };

  // =========================
  // SAVE USER DATA
  // =========================
  const saveUserData =
    async () => {

      try {

        const updatedUser = {

          name,
          email,
          phone,
          dob,
          gender,
          profileImage,

        };

        await AsyncStorage.setItem(
          'user',
          JSON.stringify(
            updatedUser,
          ),
        );

        Alert.alert(
          'Success',
          'Profile Updated Successfully',
          [
            {
              text: 'OK',

              onPress: () =>
                navigation.goBack(),
            },
          ],
        );

      } catch (error) {

        console.log(
          'SAVE ERROR:',
          error,
        );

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

        {/* HEADER */}
        <View style={styles.header}>

          <Text style={styles.title}>
            Account Settings
          </Text>

        </View>

        {/* PROFILE IMAGE */}
        <View
          style={styles.profileSection}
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
            style={styles.profileImage}
          />

          {/* BUTTONS */}
          <View
            style={styles.photoRow}
          >

            <TouchableOpacity
              style={styles.smallButton}
              onPress={openCamera}
            >

              <Text
                style={styles.smallButtonText}
              >
                Camera
              </Text>

            </TouchableOpacity>

            <TouchableOpacity
              style={styles.smallButton}
              onPress={openGallery}
            >

              <Text
                style={styles.smallButtonText}
              >
                Gallery
              </Text>

            </TouchableOpacity>

          </View>

          {/* REMOVE PHOTO */}
          <TouchableOpacity
            onPress={removePhoto}
          >

            <Text
              style={styles.removeText}
            >
              Remove Photo
            </Text>

          </TouchableOpacity>

        </View>

        {/* FORM */}
        <View
          style={styles.inputSection}
        >

          {/* NAME */}
          <Text style={styles.label}>
            Full Name
          </Text>

          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="Your name"
            placeholderTextColor={
              theme.subText
            }
            style={styles.input}
          />

          {/* EMAIL */}
          <Text style={styles.label}>
            Email Address
          </Text>

          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="Your email"
            placeholderTextColor={
              theme.subText
            }
            keyboardType="email-address"
            style={styles.input}
          />

          {/* PHONE */}
          <Text style={styles.label}>
            Phone Number
          </Text>

          <View
            style={styles.phoneContainer}
          >

            <View
              style={styles.countryCode}
            >

              <Text
                style={styles.countryText}
              >
                +91
              </Text>

            </View>

            <TextInput
              value={phone}
              onChangeText={(text) => {

                const cleaned =
                  text.replace(
                    /[^0-9]/g,
                    '',
                  );

                if (
                  cleaned.length <= 10
                ) {

                  setPhone(
                    cleaned,
                  );

                }

              }}
              keyboardType="number-pad"
              maxLength={10}
              style={styles.phoneInput}
            />

          </View>

          {/* DOB */}
          <Text style={styles.label}>
            Date of Birth
          </Text>

          <TouchableOpacity
            style={styles.input}
            onPress={() =>
              setShowDatePicker(
                true,
              )
            }
          >

            <Text
              style={{
                color: dob
                  ? theme.text
                  : theme.subText,

                fontSize: 15,
              }}
            >
              {dob || 'Select Date'}
            </Text>

          </TouchableOpacity>

          {showDatePicker && (

            <DateTimePicker
              value={date}
              mode="date"
              display={
                Platform.OS === 'ios'
                  ? 'spinner'
                  : 'default'
              }
              maximumDate={
                new Date()
              }
              onChange={(
                event,
                selectedDate,
              ) => {

                setShowDatePicker(
                  false,
                );

                if (
                  selectedDate
                ) {

                  setDate(
                    selectedDate,
                  );

                  const day =
                    selectedDate.getDate();

                  const month =
                    selectedDate.getMonth() + 1;

                  const year =
                    selectedDate.getFullYear();

                  setDob(
                    `${day}/${month}/${year}`,
                  );

                }

              }}
            />

          )}

          {/* GENDER */}
          <Text style={styles.label}>
            Gender
          </Text>

          <View
            style={styles.pickerContainer}
          >

            <Picker
              selectedValue={gender}
              onValueChange={(
                itemValue,
              ) =>
                setGender(
                  itemValue,
                )
              }
              dropdownIconColor={
                theme.text
              }
              style={{
                color:
                  theme.text,
              }}
            >

              <Picker.Item
                label="Select Gender"
                value=""
              />

              <Picker.Item
                label="Male"
                value="Male"
              />

              <Picker.Item
                label="Female"
                value="Female"
              />

              <Picker.Item
                label="Other"
                value="Other"
              />

              <Picker.Item
                label="Prefer not to say"
                value="Prefer not to say"
              />

            </Picker>

          </View>

          {/* SAVE BUTTON */}
          <TouchableOpacity
            style={styles.saveButton}
            onPress={saveUserData}
          >

            <Text
              style={styles.saveText}
            >
              Save Changes
            </Text>

          </TouchableOpacity>

        </View>

      </ScrollView>

    </SafeAreaView>

  );

};

export default
AccountSettingsScreen;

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
      fontSize: 30,
      fontWeight: 'bold',
    },

    profileSection: {
      alignItems: 'center',
      marginTop: 40,
    },

    profileImage: {
      width: 120,
      height: 120,
      borderRadius: 60,
    },

    photoRow: {
      flexDirection: 'row',
      marginTop: 20,
    },

    smallButton: {
      backgroundColor:
        theme.primary,
      paddingHorizontal: 18,
      paddingVertical: 10,
      borderRadius: 12,
      marginHorizontal: 5,
    },

    smallButtonText: {
      color: dark
        ? '#000000'
        : '#FFFFFF',
      fontWeight: 'bold',
    },

    removeText: {
      color: '#FF4D4D',
      marginTop: 16,
      fontSize: 15,
      fontWeight: '600',
    },

    inputSection: {
      marginTop: 40,
      paddingBottom: 40,
    },

    label: {
      color: theme.text,
      fontSize: 15,
      fontWeight: '600',
      marginBottom: 10,
      marginTop: 18,
    },

    input: {
      backgroundColor:
        theme.card,
      borderRadius: 18,
      borderWidth: 1,
      borderColor:
        theme.border,
      height: 58,
      paddingHorizontal: 18,
      color: theme.text,
      fontSize: 15,
      justifyContent: 'center',
    },

    phoneContainer: {
      flexDirection: 'row',
      alignItems: 'center',
    },

    countryCode: {
      width: 70,
      height: 58,
      borderRadius: 18,
      backgroundColor:
        theme.card,
      borderWidth: 1,
      borderColor:
        theme.border,
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: 10,
    },

    countryText: {
      color: theme.text,
      fontSize: 15,
      fontWeight: '600',
    },

    phoneInput: {
      flex: 1,
      backgroundColor:
        theme.card,
      borderRadius: 18,
      borderWidth: 1,
      borderColor:
        theme.border,
      height: 58,
      paddingHorizontal: 18,
      color: theme.text,
      fontSize: 15,
    },

    pickerContainer: {
      backgroundColor:
        theme.card,
      borderRadius: 18,
      borderWidth: 1,
      borderColor:
        theme.border,
      overflow: 'hidden',
    },

    saveButton: {
      backgroundColor:
        theme.primary,
      height: 58,
      borderRadius: 18,
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: 35,
    },

    saveText: {
      color: dark
        ? '#000000'
        : '#FFFFFF',
      fontSize: 16,
      fontWeight: 'bold',
    },

  });