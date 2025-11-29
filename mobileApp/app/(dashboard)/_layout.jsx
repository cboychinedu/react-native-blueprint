// Importing the necessary modules 
import { Tabs } from "expo-router";
import { useColorScheme } from "react-native";
import Colors from "../../constants/Colors"; 
import { Ionicons } from "@expo/vector-icons";

// Creating the layout 
const DashboardLayout = () => {
    const colorScheme = useColorScheme()
    const theme = Colors[colorScheme] ?? Colors.light
    return (
        <Tabs 
            screenOptions={{
                headerShown: true, 
                tabBarBadgeStyle: {
                    backgroundColor: theme.secodaryButton, 
                    paddingTop: 10, 
                    height: 90
                }, 
                tabBarStyle: {
                    backgroundColor: "#e6e5e5ff", 
                    paddingTop: 10, 
                    height: 70,
                }, 
                tabBarActiveTintColor: theme.tabIconDefault, 
                tabBarInactiveTintColor: theme.tabIconDefault
            }}
        >
            <Tabs.Screen 
                name="profile"
                options={{ title: "Profile", tabBarIcon: ({ focused }) => (
                    <Ionicons
                        size={24}
                        name={ focused ? "person" : "person-outline" }
                        color={ focused ? "#1D3557" : "#667486ff" }
                    /> 
                ) }}
            /> 
             <Tabs.Screen 
                name="dashboard"
                options={{ title: "Dashboard", tabBarIcon: ({focused}) => (
                    <Ionicons
                        size={24}
                        name={focused ? "accessibility" : "accessibility"}
                        color={focused ? "#1D3557" : "#667486ff" }
                    />
                )}}
            /> 
        </Tabs> 
    )
}

// Exporting the dashbaord layout 
export default DashboardLayout; 