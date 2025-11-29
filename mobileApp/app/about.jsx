import React, { useState } from 'react';
import { Button, StyleSheet, Text, View, Alert } from 'react-native';
// 💡 IMPORTANT: Use Video from 'expo-av' for Expo projects
import { Video } from 'expo-av'; 
import * as Location from 'expo-location'; 

// Getting the local video 
// 💡 Ensure this path is correct relative to the file: e.g., if this file is in 'src/components', the video needs to be in 'src/videos'
const localVideo = require("../videos/video.mp4"); 

const GeolocationExample = () => {
  const [location, setLocation] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);

  const getDeviceLocation = async () => {
    // 1. Reset state on new request
    setLocation(null);
    setErrorMsg(null);

    // 2. Request foreground permission from the user
    let { status } = await Location.requestForegroundPermissionsAsync();
    
    // Check if permission was granted
    if (status !== 'granted') {
      setErrorMsg('Permission to access location was denied 🚫');
      Alert.alert('Location Access Denied', 'Please enable location services in your phone settings.');
      return;
    }

    // 3. Get the current location data
    try {
      // 💡 Added `accuracy: 6` option for potentially faster/more accurate results
      let locationData = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Highest });
      
      // 4. Update state with coordinates
      setLocation({
        latitude: locationData.coords.latitude,
        longitude: locationData.coords.longitude,
        accuracy: locationData.coords.accuracy,
      });

    } catch (error) {
      console.error('Error fetching location:', error);
      setErrorMsg('Failed to get location. Try again. 😞');
      Alert.alert('Error', 'Could not fetch location data.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Geolocation Finder (Expo)</Text>
      
      <Button 
        title="Get Current Location 📍" 
        onPress={getDeviceLocation} 
        color="#1c1584ff"
      />

      {/* Display Location Status */}
      <View style={styles.resultBox}>
        <Text style={styles.label}>Location Status:</Text>
        {errorMsg && <Text style={styles.errorText}>{errorMsg}</Text>}
        
        {location ? (
          <>
            <Text style={styles.coordText}>Lat: {location.latitude.toFixed(6)}</Text>
            <Text style={styles.coordText}>Lon: {location.longitude.toFixed(6)}</Text>
            <Text style={styles.infoText}>Accuracy: ±{location.accuracy.toFixed(1)}m</Text>
          </>
        ) : (
          <Text style={styles.infoText}>Press the button to retrieve coordinates.</Text>
        )}
      </View>

      {/* Adding videos */}
      <View style={styles.videoContainer}> 
          {/* 💡 Video component requires sizing styles */}
          <Video 
            source={localVideo}
            style={styles.videoPlayer} // Apply the new style
            useNativeControls={true} // Recommended prop for controls
            shouldPlay={false} // Start paused, let user press play
            resizeMode="cover"
            isLooping={true} // Optional: loop the video
          /> 
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#333',
  },
  resultBox: {
    marginTop: 30,
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 10,
    width: '100%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
    color: '#1c1584ff',
  },
  coordText: {
    fontSize: 18,
    color: '#000',
    marginBottom: 5,
  },
  infoText: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  errorText: {
    fontSize: 16,
    color: 'red',
    marginBottom: 10,
  },
  // --- New/Corrected Styles for Video ---
  videoContainer: {
      width: '100%',
      marginTop: 20,
      alignItems: 'center', // Center the video player if it's smaller than 100% width
  },
  videoPlayer: {
      marginTop: 10,
      padding: 20, 
      width: 350, // Explicit width
      height: 200, // Explicit height
      backgroundColor: '#000', // To show the container while loading
  },
  // ------------------------------------
});

export default GeolocationExample;