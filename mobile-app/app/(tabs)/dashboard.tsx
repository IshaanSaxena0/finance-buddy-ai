import React, { useState, useCallback } from 'react';
import { StyleSheet, Text, View, ScrollView, RefreshControl } from 'react-native';
import axios from 'axios';
import { useFocusEffect } from '@react-navigation/native';

export default function DashboardScreen() {
  const [data, setData] = useState<{ total: number; breakdown: Record<string, number>; budget_limit: number }>({ total: 0, breakdown: {}, budget_limit: 5000 });
  const [refreshing, setRefreshing] = useState(false);

  // ⚠️ REPLACE WITH YOUR PC IP
  const API_URL = "http://192.168.10.156:8000/analytics"; 

  const fetchData = async () => {
    try {
      const res = await axios.get(API_URL);
      setData(res.data);
    } catch (error) {
      console.error("Error fetching analytics:", error);
    }
  };

  // Auto-refresh when opening the tab
  useFocusEffect(
    useCallback(() => {
      fetchData();
    }, [])
  );

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchData();
    setRefreshing(false);
  };

  // Simple progress calculation
  const percentage = Math.min((data.total / data.budget_limit) * 100, 100);

  return (
    <ScrollView 
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 50 }}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Analytics</Text>
      </View>

      {/* Total Spent Card */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Total Spent</Text>
        <Text style={styles.bigNumber}>₹{data.total}</Text>
        
        {/* Progress Bar */}
        <View style={styles.progressBarBackground}>
          <View style={[styles.progressBarFill, { width: `${percentage}%` }]} />
        </View>
        <Text style={styles.budgetText}>
          ₹{data.budget_limit - data.total} remaining of ₹{data.budget_limit}
        </Text>
      </View>

      {/* Breakdown List */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Where did it go?</Text>
        {Object.keys(data.breakdown).length === 0 ? (
          <Text style={styles.emptyText}>No expenses logged yet.</Text>
        ) : (
          Object.entries(data.breakdown).map(([category, amount]) => (
            <View key={category} style={styles.row}>
              <Text style={styles.categoryText}>{category}</Text>
              <Text style={styles.amountText}>₹{amount}</Text>
            </View>
          ))
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  header: { 
    paddingTop: 60, paddingBottom: 20, backgroundColor: 'white', 
    alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#eee' 
  },
  headerTitle: { fontSize: 20, fontWeight: 'bold' },
  card: {
    backgroundColor: 'white', margin: 15, padding: 20, borderRadius: 15,
    shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 5, elevation: 2
  },
  cardTitle: { fontSize: 16, color: '#666', marginBottom: 10 },
  bigNumber: { fontSize: 32, fontWeight: 'bold', color: '#333', marginBottom: 15 },
  progressBarBackground: { height: 10, backgroundColor: '#eee', borderRadius: 5, overflow: 'hidden' },
  progressBarFill: { height: '100%', backgroundColor: '#007AFF', borderRadius: 5 },
  budgetText: { marginTop: 10, color: '#888', fontSize: 12 },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#f9f9f9' },
  categoryText: { fontSize: 16, color: '#333' },
  amountText: { fontSize: 16, fontWeight: 'bold', color: '#333' },
  emptyText: { color: '#aaa', fontStyle: 'italic', marginTop: 10 }
});