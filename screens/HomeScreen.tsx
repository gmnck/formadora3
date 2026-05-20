import {
  useEffect,
  useState,
} from "react";

import {
  SafeAreaView,
  Text,
  StyleSheet,
  TouchableOpacity,
  View,
  TextInput,
  FlatList,
  Modal,
  Alert,
  ScrollView,
  useWindowDimensions,
} from "react-native";

import {
  collection,
  addDoc,
  onSnapshot,
  query,
  orderBy,
  deleteDoc,
  doc,
  updateDoc,
} from "firebase/firestore";

import {
  auth,
  db,
} from "../services/firebase";

import {
  PieChart,
} from "react-native-chart-kit";

interface Gasto {
  id: string;
  nome: string;
  valor: number;
  descricao: string;
  categoria: string;
  data: string;
  criadoEm: number;
}

interface Categoria {
  id: string;
  nome: string;
}

export default function HomeScreen() {
  const { width } =
    useWindowDimensions();

  const isDesktop =
    width >= 900;

  const [nome, setNome] =
    useState("");

  const [valor, setValor] =
    useState("");

  const [
    descricao,
    setDescricao,
  ] = useState("");

  const [
    categoria,
    setCategoria,
  ] = useState("");

  const [data, setData] =
    useState("");

  const [gastos, setGastos] =
    useState<Gasto[]>([]);

  const [
    categorias,
    setCategorias,
  ] = useState<Categoria[]>([]);

  const [
    modalVisible,
    setModalVisible,
  ] = useState(false);

  const [
    editandoId,
    setEditandoId,
  ] = useState<string | null>(
    null
  );

  const uid =
    auth.currentUser?.uid;

  useEffect(() => {
    if (!uid) return;

    const gastosRef =
      collection(
        db,
        "usuarios",
        uid,
        "gastos"
      );

    const q = query(
      gastosRef,
      orderBy("criadoEm", "desc")
    );

    const unsubscribe =
      onSnapshot(q, (snapshot) => {
        const lista: Gasto[] =
          [];

        snapshot.forEach((doc) => {
          lista.push({
            id: doc.id,
            ...doc.data(),
          } as Gasto);
        });

        setGastos(lista);
      });

    return unsubscribe;
  }, []);

  useEffect(() => {
    if (!uid) return;

    const categoriasRef =
      collection(
        db,
        "usuarios",
        uid,
        "categorias"
      );

    const unsubscribe =
      onSnapshot(
        categoriasRef,
        (snapshot) => {
          const lista:
            Categoria[] = [];

          snapshot.forEach((doc) => {
            lista.push({
              id: doc.id,
              ...doc.data(),
            } as Categoria);
          });

          setCategorias(lista);
        }
      );

    return unsubscribe;
  }, []);

  const total =
    gastos.reduce(
      (acc, gasto) =>
        acc + gasto.valor,
      0
    );

  const dadosGrafico =
    gastos.length > 0
      ? gastos.map((gasto) => ({
          name: gasto.categoria,
          population: gasto.valor,
          legendFontColor:
            "#fff",
          legendFontSize: 14,
        }))
      : [
          {
            name: "Sem gastos",
            population: 1,
            legendFontColor:
              "#fff",
            legendFontSize: 14,
          },
        ];
          async function salvarGasto() {
    if (
      !nome ||
      !valor ||
      !categoria ||
      !data
    ) {
      Alert.alert(
        "Erro",
        "Preencha todos os campos."
      );

      return;
    }

    try {
      const gastoData = {
        nome,
        valor: Number(valor),
        descricao,
        categoria,
        data,
        criadoEm: Date.now(),
      };

      if (editandoId) {
        await updateDoc(
          doc(
            db,
            "usuarios",
            uid!,
            "gastos",
            editandoId
          ),
          gastoData
        );

        Alert.alert(
          "Sucesso",
          "Gasto atualizado."
        );
      } else {
        await addDoc(
          collection(
            db,
            "usuarios",
            uid!,
            "gastos"
          ),
          gastoData
        );

        Alert.alert(
          "Sucesso",
          "Gasto adicionado."
        );
      }

      limparCampos();
    } catch {
      Alert.alert(
        "Erro",
        "Não foi possível salvar."
      );
    }
  }

  function limparCampos() {
    setNome("");
    setValor("");
    setDescricao("");
    setCategoria("");
    setData("");
    setEditandoId(null);
    setModalVisible(false);
  }

  async function excluirGasto(
    id: string
  ) {
    Alert.alert(
      "Excluir",
      "Deseja excluir esse gasto?",
      [
        {
          text: "Cancelar",
        },
        {
          text: "Excluir",
          style: "destructive",
          onPress: async () => {
            await deleteDoc(
              doc(
                db,
                "usuarios",
                uid!,
                "gastos",
                id
              )
            );
          },
        },
      ]
    );
  }

  function editarGasto(
    gasto: Gasto
  ) {
    setNome(gasto.nome);

    setValor(
      String(gasto.valor)
    );

    setDescricao(
      gasto.descricao
    );

    setCategoria(
      gasto.categoria
    );

    setData(gasto.data);

    setEditandoId(gasto.id);

    setModalVisible(true);
  }

  return (
    <SafeAreaView
      style={styles.container}
    >
      <ScrollView
        contentContainerStyle={{
          alignItems: "center",
        }}
      >
        <View
          style={[
            styles.content,
            isDesktop &&
              styles.desktopContent,
          ]}
        >
          <Text style={styles.title}>
            Olá 👋
          </Text>

          <View
            style={[
              styles.topArea,
              isDesktop &&
                styles.topAreaDesktop,
            ]}
          >
            <View
              style={styles.card}
            >
              <Text
                style={
                  styles.cardTitle
                }
              >
                Total do mês
              </Text>

              <Text
                style={
                  styles.value
                }
              >
                R${" "}
                {total.toLocaleString(
                  "pt-BR",
                  {
                    minimumFractionDigits: 2,
                  }
                )}
              </Text>
            </View>

            <View
              style={
                styles.chartContainer
              }
            >
              <PieChart
                data={dadosGrafico}
                width={
                  isDesktop
                    ? 420
                    : width - 60
                }
                height={220}
                chartConfig={{
                  color: () =>
                    "#fff",
                }}
                accessor="population"
                backgroundColor="transparent"
                paddingLeft="15"
                absolute
              />
            </View>
          </View>

          <TouchableOpacity
            style={styles.button}
            onPress={() =>
              setModalVisible(true)
            }
          >
            <Text
              style={
                styles.buttonText
              }
            >
              + Adicionar Gasto
            </Text>
          </TouchableOpacity>
                    <FlatList
            data={gastos}
            keyExtractor={(item) =>
              item.id
            }
            scrollEnabled={false}
            contentContainerStyle={{
              width: "100%",
            }}
            renderItem={({ item }) => (
              <View
                style={
                  styles.gastoCard
                }
              >
                <View>
                  <Text
                    style={
                      styles.gastoNome
                    }
                  >
                    {item.nome}
                  </Text>

                  <Text
                    style={
                      styles.gastoCategoria
                    }
                  >
                    {
                      item.categoria
                    }
                  </Text>

                  <Text
                    style={
                      styles.gastoData
                    }
                  >
                    {item.data}
                  </Text>

                  {!!item.descricao && (
                    <Text
                      style={
                        styles.descricao
                      }
                    >
                      {
                        item.descricao
                      }
                    </Text>
                  )}
                </View>

                <View>
                  <Text
                    style={
                      styles.gastoValor
                    }
                  >
                    R${" "}
                    {item.valor.toLocaleString(
                      "pt-BR",
                      {
                        minimumFractionDigits: 2,
                      }
                    )}
                  </Text>

                  <View
                    style={
                      styles.actions
                    }
                  >
                    <TouchableOpacity
                      onPress={() =>
                        editarGasto(
                          item
                        )
                      }
                    >
                      <Text
                        style={
                          styles.edit
                        }
                      >
                        Editar
                      </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      onPress={() =>
                        excluirGasto(
                          item.id
                        )
                      }
                    >
                      <Text
                        style={
                          styles.delete
                        }
                      >
                        Excluir
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            )}
          />
        </View>
      </ScrollView>

      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
      >
        <View
          style={
            styles.modalContainer
          }
        >
          <View
            style={[
              styles.modal,
              isDesktop &&
                styles.modalDesktop,
            ]}
          >
            <Text
              style={
                styles.modalTitle
              }
            >
              {editandoId
                ? "Editar gasto"
                : "Novo gasto"}
            </Text>

            <TextInput
              placeholder="Nome"
              placeholderTextColor="#888"
              style={styles.input}
              value={nome}
              onChangeText={setNome}
            />

            <TextInput
              placeholder="Valor"
              placeholderTextColor="#888"
              keyboardType="numeric"
              style={styles.input}
              value={valor}
              onChangeText={setValor}
            />

            <TextInput
              placeholder="Descrição"
              placeholderTextColor="#888"
              style={styles.input}
              value={descricao}
              onChangeText={
                setDescricao
              }
            />

            <TextInput
              placeholder="Categoria"
              placeholderTextColor="#888"
              style={styles.input}
              value={categoria}
              onChangeText={
                setCategoria
              }
            />
                        {categorias.length >
              0 && (
              <>
                <Text
                  style={
                    styles.label
                  }
                >
                  Categorias salvas
                </Text>

                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={
                    false
                  }
                  style={{
                    marginBottom: 15,
                  }}
                >
                  {categorias.map(
                    (cat) => (
                      <TouchableOpacity
                        key={cat.id}
                        style={[
                          styles.categoriaButton,
                          categoria ===
                            cat.nome &&
                            styles.categoriaSelecionada,
                        ]}
                        onPress={() =>
                          setCategoria(
                            cat.nome
                          )
                        }
                      >
                        <Text
                          style={
                            styles.categoriaTexto
                          }
                        >
                          {
                            cat.nome
                          }
                        </Text>
                      </TouchableOpacity>
                    )
                  )}
                </ScrollView>
              </>
            )}

            <TextInput
              placeholder="Data"
              placeholderTextColor="#888"
              style={styles.input}
              value={data}
              onChangeText={
                setData
              }
            />

            <TouchableOpacity
              style={styles.button}
              onPress={salvarGasto}
            >
              <Text
                style={
                  styles.buttonText
                }
              >
                {editandoId
                  ? "Salvar Alterações"
                  : "Adicionar"}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={
                limparCampos
              }
            >
              <Text
                style={
                  styles.cancel
                }
              >
                Cancelar
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles =
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor:
        "#121212",
    },

    content: {
      width: "100%",
      padding: 20,
    },

    desktopContent: {
      maxWidth: 1200,
    },

    title: {
      color: "#fff",
      fontSize: 34,
      fontWeight: "bold",
      marginTop: 20,
      marginBottom: 25,
    },

    topArea: {
      gap: 20,
    },

    topAreaDesktop: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent:
        "space-between",
    },

    card: {
      backgroundColor:
        "#1e1e1e",
      borderRadius: 20,
      padding: 25,
      flex: 1,
    },

    cardTitle: {
      color: "#aaa",
      fontSize: 16,
      marginBottom: 10,
    },

    value: {
      color: "#fff",
      fontSize: 34,
      fontWeight: "bold",
    },

    chartContainer: {
      backgroundColor:
        "#1e1e1e",
      borderRadius: 20,
      padding: 10,
      alignItems: "center",
      justifyContent:
        "center",
    },
        button: {
      backgroundColor:
        "#4f46e5",
      padding: 16,
      borderRadius: 14,
      alignItems: "center",
      marginVertical: 20,

      shadowColor: "#4f46e5",
      shadowOffset: {
        width: 0,
        height: 8,
      },
      shadowOpacity: 0.35,
      shadowRadius: 10,

      elevation: 8,
    },

    buttonText: {
      color: "#fff",
      fontWeight: "bold",
      fontSize: 16,
    },

    gastoCard: {
      backgroundColor:
        "#1e1e1e",
      borderRadius: 18,
      padding: 18,
      marginBottom: 14,
      flexDirection: "row",
      justifyContent:
        "space-between",
      alignItems: "center",

      shadowColor: "#000",
      shadowOffset: {
        width: 0,
        height: 4,
      },
      shadowOpacity: 0.25,
      shadowRadius: 6,

      elevation: 6,
    },

    gastoNome: {
      color: "#fff",
      fontSize: 18,
      fontWeight: "bold",
    },

    gastoCategoria: {
      color: "#60a5fa",
      marginTop: 5,
      fontWeight: "600",
    },

    gastoData: {
      color: "#888",
      marginTop: 5,
    },

    descricao: {
      color: "#aaa",
      marginTop: 8,
      maxWidth: 240,
    },

    gastoValor: {
      color: "#22c55e",
      fontSize: 20,
      fontWeight: "bold",
      textAlign: "right",
    },

    actions: {
      flexDirection: "row",
      gap: 15,
      marginTop: 10,
      justifyContent:
        "flex-end",
    },

    edit: {
      color: "#60a5fa",
      fontWeight: "bold",
    },

    delete: {
      color: "#ef4444",
      fontWeight: "bold",
    },

    modalContainer: {
      flex: 1,
      backgroundColor:
        "rgba(0,0,0,0.7)",
      justifyContent:
        "center",
      alignItems: "center",
      padding: 20,
    },

    modal: {
      backgroundColor:
        "#1e1e1e",
      width: "100%",
      borderRadius: 24,
      padding: 20,
    },

    modalDesktop: {
      maxWidth: 500,
    },

    modalTitle: {
      color: "#fff",
      fontSize: 28,
      fontWeight: "bold",
      marginBottom: 20,
    },

    input: {
      backgroundColor:
        "#121212",
      color: "#fff",
      borderRadius: 14,
      padding: 16,
      marginBottom: 14,
      fontSize: 16,
      borderWidth: 1,
      borderColor: "#2a2a2a",
    },

    label: {
      color: "#fff",
      marginBottom: 10,
      fontWeight: "bold",
    },

    categoriaButton: {
      backgroundColor:
        "#27272a",
      paddingVertical: 10,
      paddingHorizontal: 16,
      borderRadius: 12,
      marginRight: 10,
    },

    categoriaSelecionada: {
      backgroundColor:
        "#4f46e5",
    },

    categoriaTexto: {
      color: "#fff",
      fontWeight: "bold",
    },

    cancel: {
      color: "#ef4444",
      textAlign: "center",
      marginTop: 10,
      fontSize: 16,
      fontWeight: "bold",
    },
  });