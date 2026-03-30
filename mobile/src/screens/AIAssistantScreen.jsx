import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, FlatList, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useSelector } from 'react-redux';
import { colors } from '../theme/colors';
import { Ionicons } from '@expo/vector-icons';
import { useAIAgent } from '../hooks/useAIAgent';

export default function AIAssistantScreen() {
  const { user, patientId } = useSelector(state => state.auth);
  const { messages, loading, sendMessage } = useAIAgent();
  const [inputText, setInputText] = useState('');
  const flatListRef = useRef(null);

  const handleSend = () => {
    if (inputText.trim()) {
      sendMessage(user?.id || 'mock-user', patientId, inputText);
      setInputText('');
    }
  };

  const renderMessage = ({ item }) => {
    const isUser = item.sender === 'user';
    return (
      <View style={[styles.messageBubble, isUser ? styles.userBubble : styles.aiBubble]}>
        {!isUser && <Ionicons name="medical" size={16} color={colors.primary} style={styles.aiIcon} />}
        <Text style={[styles.messageText, isUser ? styles.userText : styles.aiText]}>{item.text}</Text>
      </View>
    );
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>HeartGuard AI</Text>
        <Text style={styles.headerSubtitle}>Healthcare Assistant</Text>
      </View>

      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={item => item.id}
        renderItem={renderMessage}
        contentContainerStyle={styles.chatContainer}
        onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
      />

      {loading && (
        <View style={styles.typingIndicator}>
          <Text style={styles.typingText}>AI is typing...</Text>
        </View>
      )}

      <View style={styles.quickPrompts}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {["How is his heart today?", "Any symptoms?", "Diet tips?"].map((prompt, i) => (
            <TouchableOpacity key={i} style={styles.promptBtn} onPress={() => setInputText(prompt)}>
              <Text style={styles.promptText}>{prompt}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Ask about health..."
          value={inputText}
          onChangeText={setInputText}
          multiline
        />
        <TouchableOpacity style={styles.sendBtn} onPress={handleSend} disabled={loading || !inputText.trim()}>
          <Ionicons name="send" size={20} color={colors.surface} />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { backgroundColor: colors.primary, padding: 20, paddingTop: 60, paddingBottom: 20, alignItems: 'center' },
  headerTitle: { color: colors.surface, fontSize: 20, fontWeight: 'bold' },
  headerSubtitle: { color: colors.surface, fontSize: 14, opacity: 0.8, marginTop: 4 },
  chatContainer: { padding: 20, paddingBottom: 10 },
  messageBubble: { maxWidth: '80%', padding: 15, borderRadius: 20, marginBottom: 15 },
  userBubble: { backgroundColor: colors.primary, alignSelf: 'flex-end', borderBottomRightRadius: 5 },
  aiBubble: { backgroundColor: colors.surface, alignSelf: 'flex-start', borderBottomLeftRadius: 5, shadowColor: colors.cardShadow, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 2, flexDirection: 'row' },
  aiIcon: { marginRight: 8, marginTop: 2 },
  messageText: { fontSize: 16, lineHeight: 22 },
  userText: { color: colors.surface },
  aiText: { color: colors.textPrimary, flex: 1 },
  typingIndicator: { paddingHorizontal: 20, paddingBottom: 10 },
  typingText: { color: colors.textSecondary, fontStyle: 'italic' },
  quickPrompts: { paddingHorizontal: 15, paddingBottom: 10 },
  promptBtn: { backgroundColor: '#E3F2FD', paddingHorizontal: 15, paddingVertical: 8, borderRadius: 20, marginRight: 10 },
  promptText: { color: '#1976D2', fontSize: 14, fontWeight: '500' },
  inputContainer: { flexDirection: 'row', padding: 15, backgroundColor: colors.surface, borderTopWidth: 1, borderTopColor: '#F3F4F6', alignItems: 'center' },
  input: { flex: 1, backgroundColor: '#F3F4F6', borderRadius: 20, paddingHorizontal: 15, paddingTop: 12, paddingBottom: 12, fontSize: 16, maxHeight: 100 },
  sendBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: colors.primary, justifyContent: 'center', alignItems: 'center', marginLeft: 10 },
});
