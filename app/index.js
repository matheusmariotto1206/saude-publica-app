import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function Home() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container}>
      <StatusBar style="light" />
      
      <View style={styles.header}>
        <Text style={styles.titulo}>🏥 Saúde Pública</Text>
        <Text style={styles.subtitulo}>Sistema de Agendamento</Text>
      </View>

      <View style={styles.cardBemVindo}>
        <Text style={styles.bemVindoTitulo}>Bem-vindo!</Text>
        <Text style={styles.bemVindoTexto}>
          Agende suas consultas e exames de forma rápida e fácil.
        </Text>
      </View>

      <View style={styles.areaBotoes}>
        <TouchableOpacity 
          style={styles.botao}
          onPress={() => router.push('/agendamento')}
        >
          <Text style={styles.icone}>📅</Text>
          <Text style={styles.textoBotao}>Agendar Consulta</Text>
          <Text style={styles.subtextoBotao}>Marque sua consulta médica</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.botao, styles.botaoRoxo]}
          onPress={() => router.push('/consultas')}
        >
          <Text style={styles.icone}>📋</Text>
          <Text style={styles.textoBotao}>Minhas Consultas</Text>
          <Text style={styles.subtextoBotao}>Veja suas consultas agendadas</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.botao, styles.botaoVerde]}
          onPress={() => router.push('/sobre')}
        >
          <Text style={styles.icone}>👥</Text>
          <Text style={styles.textoBotao}>Sobre o Projeto</Text>
          <Text style={styles.subtextoBotao}>Conheça o desenvolvedor</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.cardInfo}>
        <Text style={styles.tituloInfo}>ℹ️ Informações Importantes</Text>
        <Text style={styles.textoInfo}>• Atendimento: Segunda a Sexta, 8h às 17h</Text>
        <Text style={styles.textoInfo}>• Traga documento com foto</Text>
        <Text style={styles.textoInfo}>• Chegue 15 minutos antes</Text>
      </View>

      <View style={styles.rodape}>
        <Text style={styles.textoRodape}>Sistema Público de Saúde © 2024</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#2563eb',
    paddingTop: 60,
    paddingBottom: 30,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  titulo: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
  },
  subtitulo: {
    fontSize: 16,
    color: '#e0e7ff',
    textAlign: 'center',
    marginTop: 5,
  },
  cardBemVindo: {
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
  bemVindoTitulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e40af',
    marginBottom: 10,
  },
  bemVindoTexto: {
    fontSize: 16,
    color: '#64748b',
    lineHeight: 24,
  },
  areaBotoes: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  botao: {
    backgroundColor: '#2563eb',
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  botaoVerde: {
    backgroundColor: '#10b981',
  },
  botaoRoxo: {
    backgroundColor: '#8b5cf6',
  },
  icone: {
    fontSize: 40,
    textAlign: 'center',
    marginBottom: 10,
  },
  textoBotao: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 5,
  },
  subtextoBotao: {
    color: '#e0e7ff',
    fontSize: 14,
    textAlign: 'center',
  },
  cardInfo: {
    backgroundColor: '#fff',
    margin: 20,
    padding: 20,
    borderRadius: 15,
    borderLeftWidth: 5,
    borderLeftColor: '#fbbf24',
  },
  tituloInfo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#92400e',
    marginBottom: 15,
  },
  textoInfo: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 8,
    lineHeight: 20,
  },
  rodape: {
    padding: 20,
    alignItems: 'center',
  },
  textoRodape: {
    color: '#94a3b8',
    fontSize: 12,
  },
});