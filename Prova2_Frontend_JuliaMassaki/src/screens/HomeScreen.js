import { MaterialIcons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useState } from 'react';
import { Platform, SafeAreaView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import api from '../services/api';

export default function HomeScreen({ navigation }) {
  const [totalAtletas, setTotalAtletas] = useState(0);
  const [totalOlimpicos, setTotalOlimpicos] = useState(0);

  useFocusEffect(
    useCallback(() => {
      async function loadStats() {
        try {
            const response = await api.get(''); 
            const lista = response.data;
            setTotalAtletas(lista.length);
            setTotalOlimpicos(lista.filter(a => a.olimpiadas).length);
        } catch(e) {
            console.log(e);
        }
      }
      loadStats();
    }, [])
  );

  return (
    <SafeAreaView style={styles.container}>
        <View style={styles.content}>
            <View style={styles.header}>
                <Text style={styles.title}>Gerenciamento de Atletas</Text>
                <Text style={styles.subtitle}>Home</Text>
            </View>

            <View style={styles.statsContainer}>
                {/* Card Total */}
                <View style={styles.cardStat}>
                    <Text style={styles.statNumber}>{totalAtletas}</Text>
                    <Text style={styles.statLabel}>Total</Text>
                </View>

                {/* Card Olímpicos */}
                <TouchableOpacity 
                    style={[styles.cardStat, { backgroundColor: '#e8f5e9' }]}
                    onPress={() => navigation.navigate('List', { filtroInicial: 'OLIMPICOS' })}
                >
                    <Text style={[styles.statNumber, { color: '#2e7d32' }]}>{totalOlimpicos}</Text>
                    <Text style={styles.statLabel}>Olímpicos ➔</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.menuContainer}>
                
                <TouchableOpacity 
                    style={styles.menuButton} 
                    onPress={() => navigation.navigate('List')}
                >
                    <MaterialIcons name="list" size={32} color="#007bff" />
                    <Text style={styles.menuText}>Ver Lista de Atletas</Text>
                    <MaterialIcons name="chevron-right" size={24} color="#ccc" />
                </TouchableOpacity>

                <TouchableOpacity 
                    style={styles.menuButton} 
                    onPress={() => navigation.navigate('Form')}
                >
                    <MaterialIcons name="person-add" size={32} color="#28a745" />
                    <Text style={styles.menuText}>Cadastrar Novo Atleta</Text>
                    <MaterialIcons name="chevron-right" size={24} color="#ccc" />
                </TouchableOpacity>

            </View>
        </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f2f5', padding: 20, paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight + 20 : 0 },
  content: { paddingVertical: 20, paddingHorizontal: 35, flex: 1},
  header: { marginBottom: 30, marginTop: 5 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#1a1a1a' },
  subtitle: { fontSize: 16, color: '#666' },
  
  statsContainer: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 30 },
  cardStat: { 
    width: '48%', backgroundColor: '#fff', padding: 20, borderRadius: 15, 
    alignItems: 'center', elevation: 3, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 5 
  },
  statNumber: { fontSize: 32, fontWeight: 'bold', color: '#007bff' },
  statLabel: { fontSize: 14, color: '#666', marginTop: 5 },

  menuContainer: { gap: 15 },
  menuButton: { 
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', 
    padding: 20, borderRadius: 15, elevation: 2 
  },
  menuText: { flex: 1, marginLeft: 15, fontSize: 18, fontWeight: '500', color: '#333' }
});