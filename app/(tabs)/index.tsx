import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { useAppStore } from '@/store/useAppStore';
import { Ionicons } from '@expo/vector-icons';

export default function HomeScreen() {
  const router = useRouter();
  const { paintings, getAvailablePieces } = useAppStore();
  const availablePieces = getAvailablePieces();

  const suggestedPiece = availablePieces[0];

  return (
    <ScrollView className="flex-1 bg-gray-50">
      <View className="p-6">
        <Text className="text-3xl font-bold text-gray-900 mb-2">
          Daily Drawing Challenge
        </Text>
        <Text className="text-gray-600 mb-6">
          Pick a piece from any painting and start drawing!
        </Text>

        {suggestedPiece ? (
          <View className="bg-white rounded-2xl p-6 shadow-sm mb-6">
            <Text className="text-sm text-primary font-semibold mb-2">
              TODAY'S SUGGESTION
            </Text>
            <Text className="text-xl font-bold text-gray-900 mb-4">
              {suggestedPiece.painting.title}
            </Text>
            <Text className="text-gray-600 mb-4">
              Piece {suggestedPiece.row + 1}×{suggestedPiece.col + 1} • {suggestedPiece.painting.artist}
            </Text>
            <TouchableOpacity
              className="bg-primary rounded-xl py-4 flex-row items-center justify-center"
              onPress={() => router.push(`/challenge/${suggestedPiece.id}`)}
            >
              <Ionicons name="brush" size={20} color="white" />
              <Text className="text-white font-semibold ml-2">Start Drawing</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View className="bg-white rounded-2xl p-6 shadow-sm mb-6">
            <Text className="text-center text-gray-600">
              🎉 You've completed all available pieces!
            </Text>
          </View>
        )}

        <Text className="text-lg font-bold text-gray-900 mb-4">
          All Available Pieces
        </Text>

        {paintings.map((painting) => {
          const pieces = painting.pieces.filter((p) => p.status === 'available');
          if (pieces.length === 0) return null;

          return (
            <View key={painting.id} className="bg-white rounded-2xl p-4 mb-4 shadow-sm">
              <Text className="font-bold text-gray-900 mb-1">{painting.title}</Text>
              <Text className="text-sm text-gray-600 mb-3">{painting.artist}</Text>
              <View className="flex-row flex-wrap gap-2">
                {pieces.map((piece) => (
                  <TouchableOpacity
                    key={piece.id}
                    className="bg-primary/10 rounded-lg px-3 py-2"
                    onPress={() => router.push(`/challenge/${piece.id}`)}
                  >
                    <Text className="text-primary font-medium">
                      {piece.row + 1}×{piece.col + 1}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          );
        })}

        <TouchableOpacity
          className="bg-gray-200 rounded-xl py-4 mt-4"
          onPress={() => router.push('/settings')}
        >
          <Text className="text-center text-gray-700 font-semibold">⚙️ Settings</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
