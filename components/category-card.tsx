import { Pressable, View, Text, Image } from 'react-native';
import { cn } from '@/lib/utils';

interface CategoryCardProps {
  id: string;
  name: string;
  image: string;
  onPress: () => void;
  selected?: boolean;
  compact?: boolean;
  className?: string;
}

export function CategoryCard({
  id,
  name,
  image,
  onPress,
  selected = false,
  compact = false,
  className,
}: CategoryCardProps) {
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
      <View
        className={cn(
          'overflow-hidden border rounded-3xl bg-surface',
          selected ? 'border-black bg-white' : 'border-border',
          compact ? 'w-36' : 'w-full',
          className,
        )}
      >
        <Image
          source={{ uri: image }}
          className={cn('w-full', compact ? 'h-24' : 'h-32')}
          resizeMode="cover"
        />
        <View
          className={cn(
            'px-2 py-2',
            selected ? 'bg-white' : compact ? 'bg-white' : 'bg-surface',
          )}
        >
          <Text
            className={cn(
              'text-center font-semibold',
              'text-blue-600',
              compact ? 'text-sm' : 'text-base',
            )}
            numberOfLines={2}
          >
            {name}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}
