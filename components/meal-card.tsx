import { Pressable, View, Text, Image } from 'react-native';

interface MealCardProps {
  id: string;
  name: string;
  image: string;
  onPress: () => void;
}

export function MealCard({ id, name, image, onPress }: MealCardProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        {
          opacity: pressed ? 0.8 : 1,
          transform: [{ scale: pressed ? 0.97 : 1 }],
        },
      ]}
    >
      <View className="bg-surface rounded-3xl overflow-hidden border border-border">
        <Image
          source={{ uri: image }}
          className="w-full h-44"
          resizeMode="cover"
        />
        <View className="p-3 bg-surface">
          <Text className="text-base font-semibold text-foreground" numberOfLines={2}>
            {name}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}
