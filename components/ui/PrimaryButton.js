
import { Text, Pressable, View, StyleSheet } from "react-native";
import Colors from "../../constants/colors";

function PrimaryButton({ children, onPress }) {



    return <Pressable onPress={onPress} android_ripple={{color: Colors.primary600}} style={({pressed})=> pressed ? [styles.buttonOuterContainer, styles.pressed]: styles.buttonOuterContainer}>
        <View style={styles.buttonInnerContainer}>
            <Text style={styles.buttonText}>{ children }</Text>
        </View>;    
    </Pressable>
}

export default PrimaryButton;

const styles = StyleSheet.create({
    buttonOuterContainer: {
        borderRadius: 28,
        margin: 4,
        overflow: 'hidden',
    },    
    buttonInnerContainer: {
        backgroundColor: Colors.primary500,
        paddingVertical: 8,
        paddingHorizontal: 16,
        elevation: 2,
    },
    buttonText: {
        color: 'white',
        textAlign: 'center',
    },
    pressed: {
        opacity: 0.25,
    }
})

