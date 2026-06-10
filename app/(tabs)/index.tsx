import { ScrollView, View, Text, Pressable } from 'react-native';
import { useEffect, useState } from 'react';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { ScreenContainer } from '@/components/screen-container';
import { SearchBar } from '@/components/search-bar';
import { CategoryCard } from '@/components/category-card';
import { LoadingSpinner } from '@/components/loading-spinner';
import { ErrorMessage } from '@/components/error-message';
import { useMeal } from '@/lib/meal-context';
import { useThemeContext } from '@/lib/theme-provider';
import { useColors } from '@/hooks/use-colors';

export default function HomeScreen() {
  const router = useRouter();
  const { categories, loading, error, fetchCategories, clearError } = useMeal();
  const { colorScheme, setColorScheme } = useThemeContext();
  const colors = useColors();
  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleCategoryPress = (categoryName: string) => {
    setSelectedCategory(categoryName);
    router.push({
      pathname: '/category/[name]' as any,
      params: { name: categoryName },
    });
  };

  const handleSearchPress = () => {
    if (searchText.trim()) {
      router.push({
        pathname: '/search' as any,
        params: { query: searchText },
      });
    }
  };

  if (loading && categories.length === 0) {
    return (
      <ScreenContainer>
        <LoadingSpinner />
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer className="p-4">
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="flex-row items-center justify-between mb-6">
          <View>
            <Text className="text-4xl font-bold text-foreground mb-2">Recipes</Text>
            <Text className="text-base text-muted">Discover delicious recipes</Text>
          </View>
          <Pressable
            onPress={() => setColorScheme(colorScheme === 'dark' ? 'light' : 'dark')}
            style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
            className="rounded-full bg-surface p-3 border border-border"
          >
            <MaterialIcons
              name={colorScheme === 'dark' ? 'light-mode' : 'dark-mode'}
              size={24}
              color={colors.foreground}
            />
          </Pressable>
        </View>

        {/* Error Message */}
        {error && (
          <View className="mb-4">
            <ErrorMessage message={error} onDismiss={clearError} />
          </View>
        )}

        {/* Search Bar */}
        <View className="mb-6">
          <SearchBar
            value={searchText}
            onChangeText={setSearchText}
            onSubmitEditing={handleSearchPress}
            placeholder="Search for a recipe..."
          />
          {searchText.trim() && (
            <Text
              className="text-primary font-semibold mt-2 text-center"
              onPress={handleSearchPress}
            >
              Search
            </Text>
          )}
        </View>

        {/* Categories Title */}
        <Text className="text-2xl font-bold text-foreground mb-2">Categories</Text>

        {/* Categories Row */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="pb-2">
          <View className="flex-row gap-3">
            {categories.map((category) => (
              <CategoryCard
                key={category.idCategory}
                id={category.idCategory}
                name={category.strCategory}
                image={category.strCategoryThumb}
                onPress={() => handleCategoryPress(category.strCategory)}
                compact
                selected={selectedCategory === category.strCategory}
              />
            ))}
          </View>
        </ScrollView>

        {/* Active category title on Home */}
        {selectedCategory ? (
          <Text className="text-xl font-bold text-foreground mb-4">Dishes in category: {selectedCategory}</Text>
        ) : null}
      </ScrollView>
    </ScreenContainer>
  );
}
