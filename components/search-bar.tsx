import { View, TextInput } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useColors } from '@/hooks/use-colors';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  onSubmitEditing?: () => void;
  placeholder?: string;
}

export function SearchBar({
  value,
  onChangeText,
  onSubmitEditing,
  placeholder = 'Search for a recipe...',
}: SearchBarProps) {
  const colors = useColors();

  return (
    <View className="flex-row items-center bg-surface rounded-full px-4 py-3 border border-border gap-2">
      <MaterialIcons name="search" size={20} color={colors.muted} />
      <TextInput
        className="flex-1 text-foreground text-base"
        placeholder={placeholder}
        placeholderTextColor={colors.muted}
        value={value}
        onChangeText={onChangeText}
        onSubmitEditing={() => onSubmitEditing?.()}
        returnKeyType="search"
      />
    </View>
  );
}
