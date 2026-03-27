import { StyleSheet, View, Text } from 'react-native';


export default function MessageScreen() {
    return (
        <View style={styles.container}>
            <Text style={styles.text}>Tela de Mensagens</Text>
        </View>
    );
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
    },
    text: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 20,
    },
});
