import { StyleSheet } from 'react-native';
import { colors } from '../../styles/colors';
export const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        justifyContent: "space-around"
    },
    name: {
        fontSize: 30,
        fontWeight: "bold",
        textAlign: "center"
    },
    sociais: {
        backgroundColor: colors.secondary,
        marginBottom: 20,
        flexDirection: "row",
        padding: 10,
        borderRadius: 12
    },
    sociaisText: {
        marginLeft: 5
    },
    imagemhome:{
        
    },
    maintext: {
        fontSize: 22,
        fontWeight: "bold",
        textAlign: "center"
    },
})
