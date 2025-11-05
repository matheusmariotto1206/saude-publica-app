import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useConsultas } from './ConsultasContext';

export default function Consultas() {
  const router = useRouter();
  const { consultas, removerConsulta } = useConsultas();

  const confirmarCancelamento = (id, nome) => {
    Alert.alert(
      'Cancelar Consulta',
      `Tem certeza que deseja cancelar a consulta de ${nome}?`,
      [
        { text: 'Não', style: 'cancel' },
        { 
          text: 'Sim, cancelar',
          style: 'destructive',
          onPress: () => {
            removerConsulta(id);
            Alert.alert('Consulta Cancelada', 'Sua consulta foi cancelada com sucesso.');
          }
        }
      ]
    );
  };

  const ConsultaCard = ({ item }) => (
    <View style={styles.cardConsulta}>
      <View style={styles.topoCard}>
        <Text style={styles.especialidadeCard}>{item.especialidade}</Text>
        <View style={styles.badgeConfirmada}>
          <Text style={styles.textoBadge}>{item.status}</Text>
        </View>
      </View>
      
      <View style={styles.infoConsulta}>
        <Text style={styles.nomeConsulta}>Paciente: {item.nome}</Text>
        <Text style={styles.dataConsulta}>📅 {item.data} às {item.horario}</Text>
      </View>
      
      <TouchableOpacity 
        style={styles.botaoCancelar}
        onPress={() => confirmarCancelamento(item.id, item.nome)}
      >
        <Text style={styles.textoCancelar}>❌ Cancelar consulta</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      
      <View style={styles.cabecalho}>
        <TouchableOpacity 
          style={styles.botaoVoltar}
          onPress={() => router.back()}
        >
          <Text style={styles.textoVoltar}>← Voltar</Text>
        </TouchableOpacity>
        <Text style={styles.tituloPagina}>📋 Minhas Consultas</Text>
        <Text style={styles.subtituloPagina}>
          {consultas.length > 0 
            ? `Você tem ${consultas.length} ${consultas.length === 1 ? 'consulta' : 'consultas'}`
            : 'Nenhuma consulta agendada'
          }
        </Text>
      </View>

      <ScrollView style={styles.conteudo}>
        {consultas.length > 0 ? (
          <View style={styles.listaConsultas}>
            {consultas.map((consulta) => (
              <ConsultaCard key={consulta.id} item={consulta} />
            ))}
          </View>
        ) : (
          <View style={styles.semConsultas}>
            <Text style={styles.iconeVazio}>📭</Text>
            <Text style={styles.textoVazio}>Nenhuma consulta agendada</Text>
            <Text style={styles.subtextoVazio}>Agende sua primeira consulta!</Text>
            
            <TouchableOpacity 
              style={styles.botaoAgendar}
              onPress={() => router.push('/agendamento')}
            >
              <Text style={styles.textoBotaoAgendar}>+ Agendar Consulta</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  cabecalho: {
    backgroundColor: '#8b5cf6',
    paddingTop: 60,
    paddingBottom: 30,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  botaoVoltar: {
    marginBottom: 15,
  },
  textoVoltar: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  tituloPagina: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
  },
  subtituloPagina: {
    fontSize: 14,
    color: '#e9d5ff',
    textAlign: 'center',
    marginTop: 5,
  },
  conteudo: {
    flex: 1,
    padding: 20,
  },
  listaConsultas: {
    gap: 15,
  },
  cardConsulta: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 20,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  topoCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  especialidadeCard: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e40af',
  },
  badgeConfirmada: {
    backgroundColor: '#d1fae5',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  textoBadge: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#047857',
  },
  infoConsulta: {
    marginBottom: 15,
  },
  nomeConsulta: {
    fontSize: 16,
    color: '#1e293b',
    marginBottom: 8,
    fontWeight: '600',
  },
  dataConsulta: {
    fontSize: 14,
    color: '#64748b',
  },
  botaoCancelar: {
    backgroundColor: '#fee2e2',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  textoCancelar: {
    color: '#dc2626',
    fontSize: 14,
    fontWeight: '600',
  },
  semConsultas: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 60,
  },
  iconeVazio: {
    fontSize: 80,
    marginBottom: 20,
  },
  textoVazio: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 8,
  },
  subtextoVazio: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 30,
  },
  botaoAgendar: {
    backgroundColor: '#8b5cf6',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 12,
  },
  textoBotaoAgendar: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});