// Importing the necessary modules 
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { useColorScheme } from 'react-native'; 
import 'react-native-reanimated';

// Working on the root layout component 
export default function RootLayout() {
  // 👈 GET the current color scheme (light or dark)
  const colorScheme = useColorScheme(); 

  // Rendering the compnent 
  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        
        {/* Your current screens */}
        <Stack.Screen name="index" options={{ title: "Home", headerShown: true }} />
        <Stack.Screen name="login/login" options={{ title: "Login", headerShown: true }} /> 
        <Stack.Screen name="register/register" options={{ title: "Register", headerShown: true }} />   

      </Stack>
    </ThemeProvider>
  );
}