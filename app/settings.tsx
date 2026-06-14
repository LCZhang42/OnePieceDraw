import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import { useAppStore } from '@/store/useAppStore';
import { Ionicons } from '@expo/vector-icons';

export default function SettingsScreen() {
  const router = useRouter();
  const { geminiApiKey, setGeminiApiKey } = useAppStore();
  const [apiKey, setApiKey] = useState(geminiApiKey);

  const handleSave = () => {
    setGeminiApiKey(apiKey);
    Alert.alert('Success', 'API key saved successfully!');
    router.back();
  };

  return (
    <ScrollView className="flex-1 bg-gray-50">
      <View className="p-6">
        <View className="bg-white rounded-2xl p-6 mb-4 shadow-sm">
          <View className="flex-row items-center mb-4">
            <Ionicons name="key" size={24} color="#6366f1" />
            <Text className="text-xl font-bold text-gray-900 ml-3">
              Gemini API Key
            </Text>
          </View>
          
          <Text className="text-gray-600 mb-4 leading-6">
            To use AI-powered feedback, you need a free Gemini API key from Google.
          </Text>

          <View className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
            <Text className="text-sm text-blue-900 font-semibold mb-2">
              How to get your API key:
            </Text>
            <Text className="text-sm text-blue-800 leading-5">
              1. Visit: https://aistudio.google.com/app/apikey{'\n'}
              2. Sign in with your Google account{'\n'}
              3. Click "Create API Key"{'\n'}
              4. Copy and paste it below
            </Text>
          </View>

          <Text className="text-sm font-semibold text-gray-700 mb-2">
            API Key
          </Text>
          <TextInput
            className="bg-gray-100 rounded-lg px-4 py-3 text-gray-900 mb-4"
            placeholder="AIza..."
            value={apiKey}
            onChangeText={setApiKey}
            secureTextEntry
            autoCapitalize="none"
            autoCorrect={false}
          />

          <TouchableOpacity
            className="bg-primary rounded-xl py-4"
            onPress={handleSave}
          >
            <Text className="text-white font-bold text-center">Save API Key</Text>
          </TouchableOpacity>
        </View>

        <View className="bg-white rounded-2xl p-6 shadow-sm">
          <Text className="text-lg font-bold text-gray-900 mb-3">
            About OnePieceDraw
          </Text>
          <Text className="text-gray-600 leading-6 mb-3">
            OnePieceDraw helps you improve your drawing skills one piece at a time. 
            Draw individual pieces from famous paintings and get AI-powered feedback 
            to track your progress.
          </Text>
          <Text className="text-sm text-gray-500">
            Version 1.0.0
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}
