import { View, Text, Pressable } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useColors } from '@/hooks/use-colors';

interface ErrorMessageProps {
  message: string;
  onDismiss?: () => void;
}

export function ErrorMessage({ message, onDismiss }: ErrorMessageProps) {
  const colors = useColors();

  return (
    <View className="bg-error/10 border border-error rounded-lg p-4 flex-row items-center gap-3">
      <MaterialIcons name="error-outline" size={24} color={colors.error} />
      <View className="flex-1">
        <Text className="text-sm font-medium text-error">
          {message}
        </Text>
      </View>
      {onDismiss && (
        <Pressable onPress={onDismiss}>
          <MaterialIcons name="close" size={20} color={colors.error} />
        </Pressable>
      )}
    </View>
  );
}
