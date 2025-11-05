import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { useConsultas } from './ConsultasContext';

export default function Agendamento() {
  const router = useRouter();
  const { adicionarConsulta } = useConsultas();
  const [nome, setNome] = useState('');
  const [especialidade, setEspecialidade] = useState('');
  const [data, setData] = useState('');

  const listaEspecialidades = [
    '🩺 Clínico Geral',
    '❤️ Cardiologia',
    '🦴 Ortopedia',
    '👶 Pediatria',
    '🧠 Neurologia',
    '👁️ Oftalmologia',
  ];

  const confirmarAgendamento = () => {
    if (!nome || !especialidade || !data) {
      Alert.alert('Atenção', 'Por favor, preencha todos os campos!');
      return;
    }

    adicionarConsulta({
      nome,
      especialidade,
      data
    });

    Alert.alert(
      'Agendamento Confirmado! ✅',
      `Olá ${nome}!\n\nSua consulta de ${especialidade} foi agendada para ${data}.\n\nVocê receberá uma confirmação por SMS.`,
      [
        { 
          text: 'Ver Consultas',
          onPress: () => router.push('/consultas')
        },
        { 
          text: 'OK',
          onPress: () => {
            setNome('');
            setEspecialidade('');
            setData('');
          }
        }
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <StatusBar style="light" />
      
      <View style={styles.cabecalho}>
        <TouchableOpacity 
          style={styles.botaoVoltar}
          onPress={() => router.back()}
        >
          <Text style={styles.textoVoltar}>← Voltar</Text>
        </TouchableOpacity>
        <Text style={styles.tituloPagina}>📅 Agendar Consulta</Text>
        <Text style={styles.subtituloPagina}>Preencha os dados abaixo</Text>
      </View>

      <View style={styles.areaFormulario}>
        <View style={styles.campo}>
          <Text style={styles.rotulo}>👤 Nome Completo</Text>
          <TextInput
            style={styles.caixaTexto}
            placeholder="Digite seu nome completo"
            value={nome}
            onChangeText={setNome}
          />
        </View>

        <View style={styles.campo}>
          <Text style={styles.rotulo}>📅 Data Preferida</Text>
          <TextInput
            style={styles.caixaTexto}
            placeholder="Ex: 15/12/2024"
            value={data}
            onChangeText={setData}
          />
        </View>

        <View style={styles.campo}>
          <Text style={styles.rotulo}>🏥 Escolha a Especialidade</Text>
        </View>

        <View style={styles.listaEspecialidades}>
          {listaEspecialidades.map((item, indice) => (
            <TouchableOpacity
              key={indice}
              style={[
                styles.itemEspecialidade,
                especialidade === item && styles.itemSelecionado
              ]}
              onPress={() => setEspecialidade(item)}
            >
              <Text style={[
                styles.textoEspecialidade,
                especialidade === item && styles.textoSelecionado
              ]}>
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={styles.botaoConfirmar} onPress={confirmarAgendamento}>
          <Text style={styles.textoBotaoConfirmar}>✓ Confirmar Agendamento</Text>
        </TouchableOpacity>

        <View style={styles.caixaAviso}>
          <Text style={styles.textoAviso}>
            ⚠️ Após o agendamento, você receberá uma confirmação por SMS com o horário exato da consulta.
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  cabecalho: {
    backgroundColor: '#2563eb',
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
    color: '#e0e7ff',
    textAlign: 'center',
    marginTop: 5,
  },
  areaFormulario: {
    padding: 20,
  },
  campo: {
    marginBottom: 20,
  },
  rotulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1e40af',
    marginBottom: 8,
  },
  caixaTexto: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  listaEspecialidades: {
    marginBottom: 20,
  },
  itemEspecialidade: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    borderWidth: 2,
    borderColor: '#e2e8f0',
  },
  itemSelecionado: {
    borderColor: '#2563eb',
    backgroundColor: '#eff6ff',
  },
  textoEspecialidade: {
    fontSize: 16,
    color: '#64748b',
    fontWeight: '500',
  },
  textoSelecionado: {
    color: '#2563eb',
    fontWeight: 'bold',
  },
  botaoConfirmar: {
    backgroundColor: '#10b981',
    padding: 18,
    borderRadius: 12,
    marginTop: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  textoBotaoConfirmar: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  caixaAviso: {
    backgroundColor: '#fef3c7',
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#fbbf24',
  },
  textoAviso: {
    color: '#92400e',
    fontSize: 13,
    lineHeight: 20,
  },
});