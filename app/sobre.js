import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function Sobre() {
  const router = useRouter();
  
  const equipe = [
    {
      nome: 'Matheus Barbosa Mariotto',
      rm: 'RM560276',
      funcao: 'Desenvolvedor Full Stack',
      foto: require('../assets/matheus.jpg')
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <StatusBar style="light" />
      
      <View style={styles.topo}>
        <TouchableOpacity 
          style={styles.btnVoltar}
          onPress={() => router.back()}
        >
          <Text style={styles.txtVoltar}>← Voltar</Text>
        </TouchableOpacity>
        <Text style={styles.titulo}>👥 Sobre o Projeto</Text>
        <Text style={styles.subtitulo}>Conheça o desenvolvedor</Text>
      </View>

      <View style={styles.cardProjeto}>
        <Text style={styles.nomeProjeto}>🏥 Saúde Pública App</Text>
        <Text style={styles.descricao}>
          Sistema de agendamento de consultas médicas para facilitar o acesso da população aos serviços de saúde pública.
        </Text>
        
        <View style={styles.areaFuncionalidades}>
          <Text style={styles.tituloFuncionalidades}>✨ Funcionalidades:</Text>
          <Text style={styles.itemFuncionalidade}>• Agendamento rápido de consultas</Text>
          <Text style={styles.itemFuncionalidade}>• Escolha de especialidades médicas</Text>
          <Text style={styles.itemFuncionalidade}>• Visualização de consultas agendadas</Text>
          <Text style={styles.itemFuncionalidade}>• Interface intuitiva e acessível</Text>
        </View>
      </View>

      <View style={styles.secaoEquipe}>
        <Text style={styles.tituloEquipe}>👨‍💻 Desenvolvedor</Text>
      </View>

      {equipe.map((membro, idx) => (
        <View key={idx} style={styles.cardMembro}>
          <View style={styles.containerFoto}>
            <Image 
              source={membro.foto}
              style={styles.fotoMembro}
            />
          </View>
          <View style={styles.infoMembro}>
            <Text style={styles.nomeMembro}>{membro.nome}</Text>
            <Text style={styles.rmMembro}>{membro.rm}</Text>
            <Text style={styles.funcaoMembro}>{membro.funcao}</Text>
          </View>
        </View>
      ))}

      <View style={styles.cardTecnologias}>
        <Text style={styles.tituloTec}>🛠️ Tecnologias Utilizadas</Text>
        <View style={styles.listaTecnologias}>
          <View style={styles.etiqueta}>
            <Text style={styles.textoEtiqueta}>React Native</Text>
          </View>
          <View style={styles.etiqueta}>
            <Text style={styles.textoEtiqueta}>Expo Router</Text>
          </View>
          <View style={styles.etiqueta}>
            <Text style={styles.textoEtiqueta}>JavaScript</Text>
          </View>
        </View>
      </View>

      <View style={styles.rodape}>
        <Text style={styles.textoRodape}>Projeto desenvolvido para fins educacionais</Text>
        <Text style={styles.anoRodape}>© 2024 - Todos os direitos reservados</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  topo: {
    backgroundColor: '#10b981',
    paddingTop: 60,
    paddingBottom: 30,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  btnVoltar: {
    marginBottom: 15,
  },
  txtVoltar: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
  },
  subtitulo: {
    fontSize: 14,
    color: '#d1fae5',
    textAlign: 'center',
    marginTop: 5,
  },
  cardProjeto: {
    backgroundColor: '#fff',
    margin: 20,
    padding: 20,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  nomeProjeto: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#059669',
    marginBottom: 10,
  },
  descricao: {
    fontSize: 15,
    color: '#64748b',
    lineHeight: 22,
    marginBottom: 15,
  },
  areaFuncionalidades: {
    backgroundColor: '#f0fdf4',
    padding: 15,
    borderRadius: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#10b981',
  },
  tituloFuncionalidades: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#059669',
    marginBottom: 10,
  },
  itemFuncionalidade: {
    fontSize: 14,
    color: '#047857',
    marginBottom: 5,
    lineHeight: 20,
  },
  secaoEquipe: {
    paddingHorizontal: 20,
    marginBottom: 15,
  },
  tituloEquipe: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1e40af',
  },
  cardMembro: {
    backgroundColor: '#fff',
    marginHorizontal: 20,
    marginBottom: 15,
    padding: 20,
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  containerFoto: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#eff6ff',
    overflow: 'hidden',
    marginRight: 15,
    borderWidth: 3,
    borderColor: '#2563eb',
  },
  fotoMembro: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  infoMembro: {
    flex: 1,
  },
  nomeMembro: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 5,
  },
  rmMembro: {
    fontSize: 14,
    color: '#2563eb',
    fontWeight: '600',
    marginBottom: 5,
  },
  funcaoMembro: {
    fontSize: 14,
    color: '#64748b',
  },
  cardTecnologias: {
    backgroundColor: '#fff',
    margin: 20,
    padding: 20,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  tituloTec: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e40af',
    marginBottom: 15,
  },
  listaTecnologias: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  etiqueta: {
    backgroundColor: '#eff6ff',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#bfdbfe',
  },
  textoEtiqueta: {
    color: '#2563eb',
    fontSize: 14,
    fontWeight: '600',
  },
  rodape: {
    padding: 30,
    alignItems: 'center',
  },
  textoRodape: {
    color: '#94a3b8',
    fontSize: 13,
    marginBottom: 5,
  },
  anoRodape: {
    color: '#cbd5e1',
    fontSize: 12,
  },
});