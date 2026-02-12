// app/index.tsx
import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, FlatList, KeyboardAvoidingView, Platform, SafeAreaView } from 'react-native';
import axios from 'axios';
import { StatusBar } from 'expo-status-bar';

export default function ChatScreen() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    { id: '1', text: "Hello! I am your Finance Buddy. How can I help?", sender: "bot" }
  ]);

  // ⚠️ CRITICAL: Replace '192.168.x.x' with your PC's actual IP Address.
  // Run 'ipconfig' (Windows) or 'ifconfig' (Mac) to find it.
  const API_URL = "http://192.168.10.156:8000/chat/test"; 

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMsg = { id: Date.now().toString(), text: input, sender: "user" };
    setMessages(prev => [...prev, userMsg]);
    setInput("");

    try {
      // Send to FastAPI Backend
      const res = await axios.post(`${API_URL}?user_input=${input}`);
      
      const botMsg = { id: (Date.now() + 1).toString(), text: res.data.response, sender: "bot" };
      setMessages(prev => [...prev, botMsg]);
    } catch (error) {
      console.error("API Error:", error);
      const errorMsg = { id: (Date.now() + 1).toString(), text: "Error: Cannot connect to PC. Check IP!", sender: "bot" };
      setMessages(prev => [...prev, errorMsg]);
    }
  };

  const renderItem = ({ item }: { item: any }) => (
    <View style={[
      styles.messageBubble, 
      item.sender === 'user' ? styles.userBubble : styles.botBubble
    ]}>
      <Text style={[
        styles.messageText, 
        item.sender === 'user' ? styles.userText : styles.botText
      ]}>
        {item.text}
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Finance Buddy</Text>
      </View>

      {/* Chat Area */}
      <FlatList
        data={messages}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.chatContainer}
      />

      {/* Input Area */}
      <KeyboardAvoidingView 
        behavior={Platform.OS === "ios" ? "padding" : "height"} 
        keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 0}
        style={styles.inputWrapper}
      >
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            value={input}
            onChangeText={setInput}
            placeholder="Type a message..."
            placeholderTextColor="#888"
          />
          <TouchableOpacity onPress={sendMessage} style={styles.sendButton}>
            <Text style={styles.sendButtonText}>Send</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  header: { 
    paddingTop: 50, // Space for notch/status bar
    paddingBottom: 15, 
    backgroundColor: 'white', 
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    elevation: 2 
  },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  chatContainer: { padding: 15, paddingBottom: 20 },
  messageBubble: { 
    padding: 12, 
    borderRadius: 20, 
    marginVertical: 5, 
    maxWidth: '80%' 
  },
  userBubble: { 
    alignSelf: 'flex-end', 
    backgroundColor: '#007AFF',
    borderBottomRightRadius: 2
  },
  botBubble: { 
    alignSelf: 'flex-start', 
    backgroundColor: '#E5E5EA',
    borderBottomLeftRadius: 2
  },
  messageText: { fontSize: 16 },
  userText: { color: 'white' },
  botText: { color: '#333' },
  inputWrapper: { backgroundColor: 'white' },
  inputContainer: { 
    flexDirection: 'row', 
    padding: 10, 
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0'
  },
  input: { 
    flex: 1, 
    padding: 12, 
    backgroundColor: '#f9f9f9', 
    borderRadius: 25, 
    marginRight: 10,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#eee'
  },
  sendButton: { 
    backgroundColor: '#007AFF', 
    paddingVertical: 12, 
    paddingHorizontal: 20, 
    borderRadius: 25 
  },
  sendButtonText: { color: 'white', fontWeight: 'bold' }
});