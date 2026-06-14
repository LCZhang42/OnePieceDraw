import { View, Text, TouchableOpacity, Image, Alert, ActivityIndicator } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState, useEffect } from 'react';
import * as ImagePicker from 'expo-image-picker';
import { useAppStore } from '@/store/useAppStore';
import { assessDrawing } from '@/services/geminiAssess';
import { slicePaintingPiece } from '@/utils/slicePainting';
import { Ionicons } from '@expo/vector-icons';

export default function ChallengeScreen() {
  const { pieceId } = useLocalSearchParams<{ pieceId: string }>();
  const router = useRouter();
  const { paintings, geminiApiKey } = useAppStore();
  
  const [userImage, setUserImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [originalPieceUri, setOriginalPieceUri] = useState<string | null>(null);

  const [paintingId, row, col] = pieceId?.split('_') || [];
  const painting = paintings.find((p) => p.id === paintingId);
  const piece = painting?.pieces.find((p) => p.id === pieceId);

  if (!painting || !piece) {
    return (
      <View className="flex-1 items-center justify-center bg-gray-50">
        <Text className="text-gray-600">Piece not found</Text>
      </View>
    );
  }

  const loadOriginalPiece = async () => {
    if (originalPieceUri) return;
    
    try {
      const uri = await slicePaintingPiece(
        painting.wikimediaUrl,
        painting.gridSize,
        piece.row,
        piece.col
      );
      setOriginalPieceUri(uri);
    } catch (error) {
      console.error('Failed to load original piece:', error);
    }
  };

  useEffect(() => {
    loadOriginalPiece();
  }, []);

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    
    if (status !== 'granted') {
      Alert.alert('Permission needed', 'Please grant photo library access to upload your drawing.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      setUserImage(result.assets[0].uri);
    }
  };

  const takePhoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    
    if (status !== 'granted') {
      Alert.alert('Permission needed', 'Please grant camera access to photograph your drawing.');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      setUserImage(result.assets[0].uri);
    }
  };

  const handleSubmit = async () => {
    if (!userImage) {
      Alert.alert('No image', 'Please upload or take a photo of your drawing first.');
      return;
    }

    if (!geminiApiKey) {
      Alert.alert(
        'API Key Required',
        'Please set your Gemini API key in Settings before submitting.',
        [{ text: 'Go to Settings', onPress: () => router.push('/settings') }]
      );
      return;
    }

    if (!originalPieceUri) {
      Alert.alert('Error', 'Original piece not loaded yet. Please wait and try again.');
      return;
    }

    setLoading(true);

    try {
      const result = await assessDrawing(geminiApiKey, originalPieceUri, userImage);
      
      useAppStore.getState().completePiece(
        painting.id,
        piece.id,
        userImage,
        result.score,
        result.feedback
      );

      router.replace(`/feedback/${pieceId}`);
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to assess drawing. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View className="flex-1 bg-gray-50">
      <View className="p-6">
        <Text className="text-2xl font-bold text-gray-900 mb-2">
          {painting.title}
        </Text>
        <Text className="text-gray-600 mb-1">{painting.artist}</Text>
        <Text className="text-sm text-primary font-semibold mb-6">
          Piece {piece.row + 1}×{piece.col + 1}
        </Text>

        <View className="bg-white rounded-2xl p-4 mb-4 shadow-sm">
          <Text className="font-semibold text-gray-900 mb-3">Original Piece</Text>
          {originalPieceUri ? (
            <Image
              source={{ uri: originalPieceUri }}
              className="w-full aspect-square rounded-lg"
              resizeMode="cover"
            />
          ) : (
            <View className="w-full aspect-square bg-gray-100 rounded-lg items-center justify-center">
              <ActivityIndicator size="large" color="#6366f1" />
              <Text className="text-gray-500 mt-2">Loading...</Text>
            </View>
          )}
        </View>

        <View className="bg-white rounded-2xl p-4 mb-4 shadow-sm">
          <Text className="font-semibold text-gray-900 mb-3">Your Drawing</Text>
          {userImage ? (
            <Image
              source={{ uri: userImage }}
              className="w-full aspect-square rounded-lg mb-3"
              resizeMode="cover"
            />
          ) : (
            <View className="w-full aspect-square bg-gray-100 rounded-lg items-center justify-center mb-3">
              <Ionicons name="image-outline" size={48} color="#9ca3af" />
              <Text className="text-gray-500 mt-2">No image yet</Text>
            </View>
          )}

          <View className="flex-row gap-2">
            <TouchableOpacity
              className="flex-1 bg-gray-200 rounded-xl py-3 flex-row items-center justify-center"
              onPress={pickImage}
            >
              <Ionicons name="images" size={20} color="#374151" />
              <Text className="text-gray-700 font-semibold ml-2">Gallery</Text>
            </TouchableOpacity>
            <TouchableOpacity
              className="flex-1 bg-gray-200 rounded-xl py-3 flex-row items-center justify-center"
              onPress={takePhoto}
            >
              <Ionicons name="camera" size={20} color="#374151" />
              <Text className="text-gray-700 font-semibold ml-2">Camera</Text>
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity
          className={`rounded-xl py-4 flex-row items-center justify-center ${
            loading || !userImage ? 'bg-gray-300' : 'bg-primary'
          }`}
          onPress={handleSubmit}
          disabled={loading || !userImage}
        >
          {loading ? (
            <>
              <ActivityIndicator color="white" />
              <Text className="text-white font-bold ml-2">Assessing...</Text>
            </>
          ) : (
            <>
              <Ionicons name="checkmark-circle" size={20} color="white" />
              <Text className="text-white font-bold ml-2">Submit for Feedback</Text>
            </>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
}
