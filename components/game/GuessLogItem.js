import { View, Text, StyleSheet } from "react-native";
import Colors from "../../constants/colors";

function GuessLogItem({ roundNumber, guess }) {
    return (
      <View style={styles.listContainer}>
        <Text>#{roundNumber}</Text>
        <Text>Guess: {guess}</Text>
      </View>
    );
  }

export default GuessLogItem;

const styles = StyleSheet.create({
    listContainer: {
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'space-between',
        borderRadius: 40,
        backgroundColor: Colors.accent500,
        padding: 12,
        borderColor: Colors.primary800,
        borderWidth: 1,
        marginVertical: 8,
        shadowColor: 'black',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.25,
        shadowRadius: 3,
        elevation: 4,
    }
})