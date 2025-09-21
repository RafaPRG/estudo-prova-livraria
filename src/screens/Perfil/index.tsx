import { View, Text, Image } from "react-native";
import { styles } from "./styles";
import { FontAwesome5 } from "@expo/vector-icons";
import { ComponentButtonInterface } from "../../components";
import { useAuth } from "../../context/auth";

export function PerfilScreen() {
    const {setLogin} = useAuth()
    return (
        <View style={styles.container}>
            <View>
                <Text style={styles.name}>Seja bem vindo ao LivrosTech!</Text>
            </View>
            <View style={styles.imagemhome}>
                <Image
                    source={require("../../assets/livrostech.png")}
                    style={{ width: 140, height: 140, resizeMode: "contain", marginTop: 15}} 
                />
            </View>
            <View>
                <Text style={styles.maintext} >Nosso aplicativo é focado em mostrar livros disponíveis no nosso sebo</Text>
            </View>            
            <View>
                <View style={styles.sociais}>
                    <FontAwesome5 name="facebook" size={24} color="black" />
                    <Text style={styles.sociaisText}>https://www.facebook.com/</Text>
                </View>
            </View>
            <ComponentButtonInterface title="Sair" type="primary" onPress={() => setLogin(false)} />
        </View>
    )
}
