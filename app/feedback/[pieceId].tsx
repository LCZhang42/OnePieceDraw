import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useAppStore } from '@/store/useAppStore';
import { Ionicons } from '@expo/vector-icons';

export default function FeedbackScreen() {
  const { pieceId } = useLocalSearchParams<{ pieceId: string }>();
  const router = useRouter();
  const { paintings } = useAppStore();

  const [paintingId] = pieceId?.split('_') || [];
  const painting = paintings.find((p) => p.id === paintingId);
  const piece = painting?.pieces.find((p) => p.id === pieceId);

  if (!painting || !piece || !piece.score || !piece.feedback) {
    return (
      <View className="flex-1 items-center justify-center bg-gray-50">
        <Text className="text-gray-600">Feedback not available</Text>
      </View>
    );
  }

  const scoreColor = piece.score >= 8 ? 'text-green-600' : piece.score >= 5 ? 'text-yellow-600' : 'text-orange-600';
  const scoreEmoji = piece.score >= 8 ? '🌟' : piece.score >= 5 ? '👍' : '💪';

  return (
    <ScrollView className="flex-1 bg-gray-50">
      <View className="p-6">
        <View className="bg-white rounded-2xl p-6 mb-4 shadow-sm items-center">
          <Text className="text-6xl mb-2">{scoreEmoji}</Text>
          <Text className={`text-5xl font-bold ${scoreColor} mb-2`}>
            {piece.score}/10
          </Text>
          <Text className="text-gray-600">
            {piece.score >= 8 ? 'Excellent work!' : piece.score >= 5 ? 'Good effort!' : 'Keep practicing!'}
          </Text>
        </View>

        <View className="bg-white rounded-2xl p-4 mb-4 shadow-sm">
          <Text className="font-bold text-gray-900 mb-3">AI Feedback</Text>
          <Text className="text-gray-700 leading-6">{piece.feedback}</Text>
        </View>

        <View className="bg-white rounded-2xl p-4 mb-4 shadow-sm">
          <Text className="font-bold text-gray-900 mb-3">Comparison</Text>
          <View className="flex-row gap-2">
            <View className="flex-1">
              <Text className="text-sm text-gray-600 mb-2 text-center">Your Drawing</Text>
              {piece.userImageUri && (
                <Image
                  source={{ uri: piece.userImageUri }}
                  className="w-full aspect-square rounded-lg"
                  resizeMode="cover"
                />
              )}
            </View>
            <View className="flex-1">
              <Text className="text-sm text-gray-600 mb-2 text-center">Original</Text>
              {piece.originalImageUri && (
                <Image
                  source={{ uri: piece.originalImageUri }}
                  className="w-full aspect-square rounded-lg"
                  resizeMode="cover"
                />
              )}
            </View>
          </View>
        </View>

        <TouchableOpacity
          className="bg-primary rounded-xl py-4 mb-3"
          onPress={() => router.push('/(tabs)')}
        >
          <Text className="text-white font-bold text-center">Back to Home</Text>
        </TouchableOpacity>

        <TouchableOpacity
          className="bg-gray-200 rounded-xl py-4"
          onPress={() => router.push('/(tabs)/gallery')}
        >
          <Text className="text-gray-700 font-semibold text-center">View Gallery</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
