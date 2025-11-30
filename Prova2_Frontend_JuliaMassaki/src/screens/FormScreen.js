import { Picker } from '@react-native-picker/picker';
import { useEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Switch, Text, TextInput, TouchableOpacity, View } from 'react-native';
import api from '../services/api';

export default function FormScreen({ route, navigation }) {
  const atletaParaEditar = route.params?.atleta;

  const [nome, setNome] = useState('');
  const [idade, setIdade] = useState('');
  const [esporte, setEsporte] = useState('');
  const [categoria, setCategoria] = useState('MASCULINA');
  const [tipoOlimpico, setTipoOlimpico] = useState('NONE');
  const [profissional, setProfissional] = useState(false);
  const [olimpiadas, setOlimpiadas] = useState(false);

  useEffect(() => {
    if (atletaParaEditar) {
      setNome(atletaParaEditar.nome);
      setIdade(atletaParaEditar.idade.toString());
      setEsporte(atletaParaEditar.esporte);
      
      if (!atletaParaEditar.categoria || atletaParaEditar.categoria === 'NONE') {
          setCategoria('MASCULINA'); 
      } else {
          setCategoria(atletaParaEditar.categoria);
      }

      if (!atletaParaEditar.tipoOlimpico || atletaParaEditar.tipoOlimpico === 'NONE') {
         setTipoOlimpico('NONE');
      } else {
         setTipoOlimpico(atletaParaEditar.tipoOlimpico);
      }
      
      setProfissional(atletaParaEditar.profissional);
      setOlimpiadas(atletaParaEditar.olimpiadas);
      navigation.setOptions({ title: 'Editar Atleta' });
    } else {
        navigation.setOptions({ title: 'Novo Atleta' });
        setCategoria('MASCULINA');
        setTipoOlimpico('NONE');
    }
  }, [atletaParaEditar]);

  const salvar = async () => {
    if (!nome || !idade || !esporte) {
      Alert.alert('Atenção', 'Preencha os campos obrigatórios');
      return;
    }

    const payload = {
      nome,
      idade: parseInt(idade),
      esporte,
      categoria,
      tipoOlimpico,
      profissional,
      olimpiadas
    };

    try {
      if (atletaParaEditar) {
        await api.put(`/${atletaParaEditar.id}`, payload);
        Alert.alert('Sucesso', 'Atleta atualizado!');
      } else {
        await api.post('', payload);
        Alert.alert('Sucesso', 'Atleta cadastrado!');
      }
      navigation.goBack();
    } catch (error) {
      console.log(error);
      Alert.alert('Erro', 'Não foi possível salvar os dados.');
    }
  };

  return (
    <ScrollView 
        style={{ flex: 1, backgroundColor: '#f5f5f5' }}
        contentContainerStyle={{ padding: 20, paddingBottom: 100 }}
        >
      <Text style={styles.label}>Nome *</Text>
      <TextInput style={styles.input} value={nome} onChangeText={setNome} placeholder="Ex: Ana Silva" />

      <Text style={styles.label}>Idade *</Text>
      <TextInput 
        style={styles.input} 
        value={idade} 
        onChangeText={setIdade} 
        keyboardType="numeric" 
        placeholder="Ex: 25"
      />

      <Text style={styles.label}>Esporte *</Text>
      <TextInput style={styles.input} value={esporte} onChangeText={setEsporte} placeholder="Ex: Natação" />

      <Text style={styles.label}>Categoria</Text>
      <View style={styles.pickerContainer}>
        <Picker
            selectedValue={categoria}
            onValueChange={(itemValue) => setCategoria(itemValue)}
            style={{ height: 150 }}
            itemStyle={{ color: '#000000', fontSize: 18 }}
        >
            <Picker.Item label="Feminina" value="FEMININA" />
            <Picker.Item label="Masculina" value="MASCULINA" />
        </Picker>
      </View>

      <Text style={styles.label}>Tipo Olímpico</Text>
      <View style={styles.pickerContainer}>
        <Picker
            selectedValue={tipoOlimpico}
            onValueChange={(itemValue) => setTipoOlimpico(itemValue)}
            style={{ height: 150 }}
            itemStyle={{ color: '#000000', fontSize: 18 }}
        >
            <Picker.Item label="Nenhum" value="NONE" />
            <Picker.Item label="Olímpico" value="OLYMPIC" />
            <Picker.Item label="Paralímpico" value="PARALYMPIC" />
        </Picker>
      </View>

      <View style={styles.switchContainer}>
        <Text style={styles.label}>Profissional?</Text>
        <Switch value={profissional} onValueChange={setProfissional} />
      </View>

      <View style={styles.switchContainer}>
        <Text style={styles.label}>Já foi às Olimpíadas?</Text>
        <Switch value={olimpiadas} onValueChange={setOlimpiadas} />
      </View>

      <TouchableOpacity style={styles.btnSave} onPress={salvar}>
        <Text style={styles.btnText}>SALVAR</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f5f5f5' },
  label: { fontWeight: 'bold', marginTop: 15, marginBottom: 5, fontSize: 16 },
  input: { backgroundColor: '#fff', padding: 12, borderRadius: 8, borderWidth: 1, borderColor: '#ddd', fontSize: 16 },
  pickerContainer: { backgroundColor: '#fff', borderRadius: 8, borderWidth: 1, borderColor: '#ddd', overflow: 'hidden' },
  switchContainer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 20, backgroundColor: '#fff', padding: 10, borderRadius: 8 },
  btnSave: { backgroundColor: '#28a745', padding: 15, borderRadius: 8, alignItems: 'center', marginTop: 30, marginBottom: 50 },
  btnText: { color: '#fff', fontWeight: 'bold', fontSize: 18 }
});