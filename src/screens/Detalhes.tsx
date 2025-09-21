import { StyleSheet, Text, View, Image } from "react-native";
import { ImagemTypes } from "../navigations/ImagemStackNavigation";
import { useRoute } from "@react-navigation/native";
import { ComponentButtonInterface } from "../components";
import { ILivro } from "../services/data";
import { colors } from "../styles/colors";


export function ListaScreen({ navigation }: ImagemTypes) {
    const route = useRoute()
    const livro = route.params as ILivro
    return (
        <View style={styles.container}>
            <Text style={{ fontSize: 20, fontWeight: "bold", marginBottom: 10, color: colors.primary, padding: 12}}>LIVROS</Text>
            <Text style={{ fontSize: 20, fontWeight: "bold", marginBottom: 10}}>Titulo: {livro.titulo}</Text>
            <Image
                source={livro.imagemlivro}
                style={{ width: 150, height: 200, resizeMode: "contain" }}
            />
            <Text style={{ fontSize: 12, fontWeight: "bold", marginTop: 5}}>Autor: {livro.autor}</Text>
            <Text style={{ fontSize: 12, fontWeight: "bold", marginTop: 5}} >Ano: {livro.ano}</Text>
            <Text style={{ fontSize: 12, fontWeight: "bold", marginTop: 5}} >Páginas: {livro.paginas}</Text>
            <Text style={{ fontSize: 12, fontWeight: "bold", marginTop: 5}} >Proprietário: {livro.user.name}</Text>
            <Text style={{ fontSize: 12, fontWeight: "bold", marginTop: 5, marginBottom: 10}} >Disponível: {livro.user.disponivel? "Sim" : "Não"}</Text>
            <ComponentButtonInterface style={{ borderRadius: 13, backgroundColor: colors.primary }} type="primary" title="Voltar"
                onPress={() => navigation.navigate("Camera")}
            />
        </View>
    )
}
export const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center"
    }
})