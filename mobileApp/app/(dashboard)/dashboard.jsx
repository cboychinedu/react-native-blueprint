// Importing the necessary modules 
import SafeArea from "../../components/safeAreaView";
import { Pressable, ScrollView, View, Text } from "react-native";

// Creating the Dashboard component 
const Dashboard = () => {
    // Rendering the jsx 
    return(
        <SafeArea> 
            <ScrollView> 
                <View> 
                    <Text> Dashboard Component </Text>
                    <Text> Mbonu Chinedum, welcome!... </Text>
                </View>
                <View> 
                    <Pressable> 
                        <Text> Check Video Frames </Text>
                    </Pressable>
                </View>
            </ScrollView>
        </SafeArea>

    )
}

// Exporting the dashbaord page 
export default Dashboard; 