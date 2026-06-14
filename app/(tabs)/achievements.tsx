import { View, Text, ScrollView } from 'react-native';
import { useAppStore } from '@/store/useAppStore';
import { Ionicons } from '@expo/vector-icons';

export default function AchievementsScreen() {
  const { userStats, paintings } = useAppStore();

  const completedPaintings = paintings.filter((p) => 
    p.pieces.every((piece) => piece.status === 'completed')
  );

  return (
    <ScrollView className="flex-1 bg-gray-50">
      <View className="p-6">
        <Text className="text-3xl font-bold text-gray-900 mb-2">
          Achievements
        </Text>
        <Text className="text-gray-600 mb-6">
          Track your artistic journey
        </Text>

        <View className="bg-white rounded-2xl p-6 mb-4 shadow-sm">
          <View className="flex-row items-center mb-4">
            <View className="bg-primary/10 rounded-full p-3 mr-4">
              <Ionicons name="brush" size={24} color="#6366f1" />
            </View>
            <View className="flex-1">
              <Text className="text-2xl font-bold text-gray-900">
                {userStats.totalPiecesCompleted}
              </Text>
              <Text className="text-gray-600">Pieces Completed</Text>
            </View>
          </View>
        </View>

        <View className="bg-white rounded-2xl p-6 mb-4 shadow-sm">
          <View className="flex-row items-center mb-4">
            <View className="bg-secondary/10 rounded-full p-3 mr-4">
              <Ionicons name="flame" size={24} color="#8b5cf6" />
            </View>
            <View className="flex-1">
              <Text className="text-2xl font-bold text-gray-900">
                {userStats.streakDays}
              </Text>
              <Text className="text-gray-600">Day Streak</Text>
            </View>
          </View>
        </View>

        <View className="bg-white rounded-2xl p-6 mb-4 shadow-sm">
          <View className="flex-row items-center mb-4">
            <View className="bg-accent/10 rounded-full p-3 mr-4">
              <Ionicons name="trophy" size={24} color="#ec4899" />
            </View>
            <View className="flex-1">
              <Text className="text-2xl font-bold text-gray-900">
                {completedPaintings.length}
              </Text>
              <Text className="text-gray-600">Paintings Completed</Text>
            </View>
          </View>
        </View>

        {userStats.milestonesAchieved.length > 0 && (
          <>
            <Text className="text-lg font-bold text-gray-900 mb-4 mt-4">
              Milestones
            </Text>
            {userStats.milestonesAchieved.map((milestone, index) => (
              <View key={index} className="bg-white rounded-2xl p-4 mb-3 shadow-sm">
                <View className="flex-row items-center">
                  <Text className="text-2xl mr-3">🎨</Text>
                  <View className="flex-1">
                    <Text className="font-bold text-gray-900">{milestone.title}</Text>
                    <Text className="text-sm text-gray-600">{milestone.artist}</Text>
                    <Text className="text-xs text-gray-400 mt-1">
                      {new Date(milestone.date).toLocaleDateString()}
                    </Text>
                  </View>
                </View>
              </View>
            ))}
          </>
        )}
      </View>
    </ScrollView>
  );
}
