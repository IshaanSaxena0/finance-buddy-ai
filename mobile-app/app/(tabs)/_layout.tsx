import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons'; // Built-in icons!

export default function TabLayout() {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: '#007AFF' }}>
      <Tabs.Screen 
        name="index" 
        options={{
          title: 'Chat',
          headerShown: false, // We have our own custom header in the file
          tabBarIcon: ({ color }) => <Ionicons name="chatbubble" size={24} color={color} />,
        }} 
      />
      <Tabs.Screen 
        name="dashboard" 
        options={{
          title: 'Analytics',
          headerShown: false,
          tabBarIcon: ({ color }) => <Ionicons name="stats-chart" size={24} color={color} />,
        }} 
      />
    </Tabs>
  );
}