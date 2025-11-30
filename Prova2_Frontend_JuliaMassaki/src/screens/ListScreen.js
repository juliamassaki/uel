import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, Alert, FlatList, RefreshControl, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import api from '../services/api';

export default function ListScreen({ navigation, route }) {
  const [atletas, setAtletas] = useState([]);
  const [busca, setBusca] = useState('');
  const [loading, setLoading] = useState(false);
  const [filtroGenero, setFiltroGenero] = useState('TODOS'); // MASCULINA, FEMININA, TODOS
  const [filtroStatus, setFiltroStatus] = useState('TODOS'); // OLIMPICOS, NAO_OLIMPICOS, TODOS

  useEffect(() => {
    if (route.params?.filtroInicial) {
        if (route.params.filtroInicial === 'OLIMPICOS') {
            setFiltroStatus('OLIMPICOS');
            setFiltroGenero('TODOS'); 
        }
        navigation.setParams({ filtroInicial: null });
    }
  }, [route.params]);

  useFocusEffect(
    useCallback(() => {
      carregarAtletas();
    }, [])
  );

  const carregarAtletas = async () => {
    setLoading(true);
    try {
      const endpoint = busca.trim() ? `/buscar?nome=${busca}` : '';
      const response = await api.get(endpoint);
      setAtletas(response.data);
    } catch (error) {
      Alert.alert('Erro', 'Falha ao carregar atletas');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const limparBusca = () => {
    setBusca('');
    carregarAtletas();
  };

  const toggleGenero = (genero) => {
    setFiltroGenero(current => current === genero ? 'TODOS' : genero);
  };

  const toggleStatus = (status) => {
    setFiltroStatus(current => current === status ? 'TODOS' : status);
  };

  const resetarFiltros = () => {
    setFiltroGenero('TODOS');
    setFiltroStatus('TODOS');
  };

  const dadosFiltrados = atletas.filter(atleta => {
    const passaGenero = filtroGenero === 'TODOS' || atleta.categoria === filtroGenero;

    let passaStatus = true;
    if (filtroStatus === 'OLIMPICOS') passaStatus = atleta.olimpiadas === true;
    if (filtroStatus === 'NAO_OLIMPICOS') passaStatus = atleta.olimpiadas === false;

    return passaGenero && passaStatus;
  });

  const deletarAtleta = (id) => {
    Alert.alert('Confirmar', 'Deseja excluir este atleta?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Sim', onPress: async () => {
          try {
            await api.delete(`/${id}`);
            Alert.alert('Sucesso', 'Atleta removido!');
            carregarAtletas();
          } catch (error) {
            Alert.alert('Erro', 'Não foi possível remover.');
          }
        }},
    ]);
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View>
        <Text style={styles.nome}>{item.nome}</Text>
        <Text style={styles.info}>
            {item.esporte} - {item.categoria} 
            {item.olimpiadas && ' 🏅'}
        </Text>
      </View>
      <View style={styles.actions}>
        <TouchableOpacity style={styles.btnEdit} onPress={() => navigation.navigate('Form', { atleta: item })}>
          <Text style={styles.btnText}>Editar</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btnDelete} onPress={() => deletarAtleta(item.id)}>
          <Text style={styles.btnText}>X</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.input}
          placeholder="Pesquisar por nome..."
          value={busca}
          onChangeText={setBusca}
        />
        <TouchableOpacity style={styles.btnSearch} onPress={carregarAtletas}>
          <Text style={styles.btnText}>Buscar</Text>
        </TouchableOpacity>
        {busca.length > 0 && (
            <TouchableOpacity style={styles.btnClear} onPress={limparBusca}>
                <Text style={styles.btnText}>X</Text>
            </TouchableOpacity>
        )}
      </View>

      <View style={{ height: 50, marginBottom: 10 }}>
        <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false} 
            contentContainerStyle={styles.chipsScrollContent}
        >
            
            {/* Chip TODOS */}
            <TouchableOpacity
                style={[
                    styles.chip, 
                    (filtroGenero === 'TODOS' && filtroStatus === 'TODOS') && styles.chipSelectedTodos, 
                    { borderColor: '#007bff', borderWidth: 1 }
                ]}
                onPress={resetarFiltros}
            >
                <Text style={[
                    styles.chipText, 
                    (filtroGenero === 'TODOS' && filtroStatus === 'TODOS') && styles.chipTextSelected
                ]}>Todos</Text>
            </TouchableOpacity>

            {/* Chip OLÍMPICOS */}
            <TouchableOpacity
                style={[
                    styles.chip, 
                    filtroStatus === 'OLIMPICOS' && styles.chipSelectedOlimpicos, 
                    { borderColor: '#28a745', borderWidth: 1 }
                ]}
                onPress={() => toggleStatus('OLIMPICOS')}
            >
                <Text style={[
                    styles.chipText, 
                    filtroStatus === 'OLIMPICOS' && styles.chipTextSelected
                ]}>Olímpicos</Text>
            </TouchableOpacity>

            {/* Chip NÃO OLÍMPICOS */}
            <TouchableOpacity
                style={[
                    styles.chip, 
                    filtroStatus === 'NAO_OLIMPICOS' && styles.chipSelectedNaoOlimpicos, 
                    { borderColor: '#9aa728ff', borderWidth: 1 }
                ]}
                onPress={() => toggleStatus('NAO_OLIMPICOS')}
            >
                <Text style={[
                    styles.chipText, 
                    filtroStatus === 'NAO_OLIMPICOS' && styles.chipTextSelected
                ]}>Não Olímpicos</Text>
            </TouchableOpacity>

            {/* Chip MASCULINO */}
            <TouchableOpacity
                style={[
                    styles.chip, 
                    filtroGenero === 'MASCULINA' && styles.chipSelectedMasculino, 
                    { borderColor: '#2883a7ff', borderWidth: 1 }
                ]}
                onPress={() => toggleGenero('MASCULINA')}
            >
                <Text style={[
                    styles.chipText, 
                    filtroGenero === 'MASCULINA' && styles.chipTextSelected
                ]}>Masculino</Text>
            </TouchableOpacity>

            {/* Chip FEMININO */}
            <TouchableOpacity
                style={[
                    styles.chip, 
                    filtroGenero === 'FEMININA' && styles.chipSelectedFeminino, 
                    { borderColor: '#d13eacff', borderWidth: 1 }
                ]}
                onPress={() => toggleGenero('FEMININA')}
            >
                <Text style={[
                    styles.chipText, 
                    filtroGenero === 'FEMININA' && styles.chipTextSelected
                ]}>Feminino</Text>
            </TouchableOpacity>

        </ScrollView>
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="#007bff" style={{ marginTop: 20 }} />
      ) : (
        <FlatList
          data={dadosFiltrados}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          style={{ flex: 1, width: '100%' }} 
          
          contentContainerStyle={{ paddingBottom: 100 }}
          refreshControl={<RefreshControl refreshing={loading} onRefresh={carregarAtletas} />}
          ListEmptyComponent={<Text style={styles.emptyText}>Nenhum atleta encontrado.</Text>}
        />
      )}

      <TouchableOpacity style={styles.fab} onPress={() => navigation.navigate('Form')}>
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', padding: 10 },
  searchContainer: { flexDirection: 'row', marginBottom: 10 },
  input: { flex: 1, backgroundColor: '#fff', padding: 10, borderRadius: 5, marginRight: 5, borderWidth: 1, borderColor: '#ddd' },
  btnSearch: { backgroundColor: '#007bff', justifyContent: 'center', padding: 10, borderRadius: 5, marginRight: 5 },
  btnClear: { backgroundColor: '#6c757d', justifyContent: 'center', padding: 10, borderRadius: 5, width: 40, alignItems: 'center' },
  
  chipsScrollContent: { paddingHorizontal: 5, gap: 10, alignItems: 'center' },
  chip: { 
    paddingVertical: 8, paddingHorizontal: 16, borderRadius: 20, 
    backgroundColor: '#f5f5f5',
    elevation: 1, height: 35, justifyContent: 'center' 
  },
  chipSelectedTodos: { backgroundColor: '#007bff' },
  chipSelectedNaoOlimpicos: ({ backgroundColor: '#9aa728ff' }),
  chipSelectedOlimpicos: { backgroundColor: '#28a745' },
  chipSelectedMasculino: { backgroundColor: '#2883a7ff' },
  chipSelectedFeminino: { backgroundColor: '#d13eacff' },
  chipText: { color: '#333', fontWeight: '500', fontSize: 12 },
  chipTextSelected: { color: '#fff', fontWeight: 'bold' },

  card: { backgroundColor: '#fff', padding: 15, marginBottom: 10, borderRadius: 8, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', elevation: 2 },
  nome: { fontSize: 18, fontWeight: 'bold' },
  info: { color: '#666' },
  actions: { flexDirection: 'row' },
  btnEdit: { backgroundColor: '#ffc107', padding: 8, borderRadius: 5, marginRight: 5 },
  btnDelete: { backgroundColor: '#dc3545', padding: 8, borderRadius: 5 },
  btnText: { color: '#fff', fontWeight: 'bold' },
  fab: { position: 'absolute', bottom: 20, right: 20, backgroundColor: '#28a745', width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center', elevation: 5 },
  fabText: { fontSize: 30, color: '#fff' },
  emptyText: { textAlign: 'center', marginTop: 20, color: '#888', fontSize: 16 }
});