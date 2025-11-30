import { StyleSheet, Text } from "react-native";
import Colors from "../../constants/colors";

function instructionsText({ children, style }) {
    return <Text style={[styles.instructionsText, style]}>{children}</Text>;
}   

export default instructionsText;

const styles = StyleSheet.create({
    instructionsText: {
        fontSize: 24,
        color: Colors.accent500,    
    },
});