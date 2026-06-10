import { View, Text } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useColors } from '@/hooks/use-colors';

interface IngredientItemProps {
  ingredient: string;
  measure: string;
}

export function IngredientItem({ ingredient, measure }: IngredientItemProps) {
  const colors = useColors();

  return (
    <View className="flex-row items-center gap-3 py-2 px-3 bg-surface rounded-lg border border-border">
      <MaterialIcons name="check-circle" size={20} color={colors.primary} />
      <View className="flex-1">
        <Text className="text-sm font-medium text-foreground">
          {ingredient}
        </Text>
        <Text className="text-xs text-muted">
          {measure}
        </Text>
      </View>
    </View>
  );
}
