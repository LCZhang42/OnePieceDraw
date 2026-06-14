import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { useAppStore } from '@/store/useAppStore';

export default function GalleryScreen() {
  const { paintings } = useAppStore();

  return (
    <ScrollView className="flex-1 bg-gray-50">
      <View className="p-6">
        <Text className="text-3xl font-bold text-gray-900 mb-2">
          Your Gallery
        </Text>
        <Text className="text-gray-600 mb-6">
          Watch your collection grow piece by piece
        </Text>

        {paintings.map((painting) => {
          const completedCount = painting.pieces.filter((p) => p.status === 'completed').length;
          const totalPieces = painting.pieces.length;
          const progress = (completedCount / totalPieces) * 100;

          return (
            <View key={painting.id} className="bg-white rounded-2xl p-4 mb-4 shadow-sm">
              <Text className="font-bold text-gray-900 text-lg mb-1">
                {painting.title}
              </Text>
              <Text className="text-sm text-gray-600 mb-3">{painting.artist}</Text>
              
              <View className="mb-3">
                <View className="flex-row justify-between mb-1">
                  <Text className="text-sm text-gray-600">Progress</Text>
                  <Text className="text-sm font-semibold text-primary">
                    {completedCount}/{totalPieces} pieces
                  </Text>
                </View>
                <View className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <View 
                    className="h-full bg-primary rounded-full"
                    style={{ width: `${progress}%` }}
                  />
                </View>
              </View>

              <View 
                className="border border-gray-200 rounded-lg overflow-hidden"
                style={{ 
                  aspectRatio: 1,
                  display: 'flex',
                  flexDirection: 'row',
                  flexWrap: 'wrap'
                }}
              >
                {painting.pieces.map((piece) => (
                  <View
                    key={piece.id}
                    className="border border-gray-100"
                    style={{
                      width: `${100 / painting.gridSize}%`,
                      height: `${100 / painting.gridSize}%`,
                      backgroundColor: piece.status === 'completed' ? '#f0fdf4' : '#f3f4f6',
                    }}
                  >
                    {piece.status === 'completed' && piece.userImageUri && (
                      <Image
                        source={{ uri: piece.userImageUri }}
                        style={{ width: '100%', height: '100%' }}
                        resizeMode="cover"
                      />
                    )}
                    {piece.status !== 'completed' && (
                      <View className="flex-1 items-center justify-center">
                        <Text className="text-xs text-gray-400">
                          {piece.row + 1},{piece.col + 1}
                        </Text>
                      </View>
                    )}
                  </View>
                ))}
              </View>

              {progress === 100 && (
                <View className="mt-3 bg-green-50 rounded-lg p-3">
                  <Text className="text-center text-green-700 font-semibold">
                    🎉 Completed!
                  </Text>
                </View>
              )}
            </View>
          );
        })}
      </View>
    </ScrollView>
  );
}
