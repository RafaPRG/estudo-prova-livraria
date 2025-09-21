import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { ComponentButtonInterface } from "../components";
import { ImagemTypes } from "../navigations/ImagemStackNavigation";
import { dados, ILivro } from "../services/data";
import { colors } from "../styles/colors";

export function CameraScreen({ navigation }: ImagemTypes) {
  const renderItem = ({ item }: { item: ILivro }) => (
    <View style={styles.itemContainer}>
      <Text style={styles.itemTitle}>
        {item.titulo} - {item.user.name}{" "}
      </Text>
      <ComponentButtonInterface title="Detalhes" type="primary" onPress={() => navigation.navigate("Lista", item)} />
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={dados}
        renderItem={renderItem}
        keyExtractor={(i) => i.titulo}
        ListHeaderComponent={
        <View style={styles.headerBox}>
          <Text style={styles.headerTitle}>LIVROS DISPONÍVEIS</Text>
         </View>
        }
        ListEmptyComponent={<Text style={styles.headerTitle}>Nenhum livro registrado.</Text>}
      />
    </View>
  );
}
export const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10
  },
  itemContainer: {
    backgroundColor: colors.secondary,
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: colors.black,
  },
  headerTitle: {
    fontSize: 19,
    fontWeight:"bold",
    color: colors.white
  },
  headerBox: {
    padding: 5,
    backgroundColor: colors.diferente,
    marginBottom: 15,
    borderRadius: 10,
    alignSelf: "flex-start",
  },
  itemTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: colors.black,
    marginBottom: 5,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: colors.black,
    marginBottom: 20,
    textAlign: "center",
  },
  emptyText: {
    fontSize: 16,
    color: colors.black,
    textAlign: "center",
    marginTop: 50,
  },
});
