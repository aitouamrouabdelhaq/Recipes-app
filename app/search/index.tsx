import { ScrollView, View, Text } from 'react-native';
import { useEffect, useState } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { Pressable } from 'react-native';
import { ScreenContainer } from '@/components/screen-container';
import { SearchBar } from '@/components/search-bar';
import { MealCard } from '@/components/meal-card';
import { LoadingSpinner } from '@/components/loading-spinner';
import { ErrorMessage } from '@/components/error-message';
import { useMeal } from '@/lib/meal-context';
import { useColors } from '@/hooks/use-colors';

export default function SearchScreen() {
  const router = useRouter();
  const { query } = useLocalSearchParams<{ query: string }>();
  const colors = useColors();
  const [searchText, setSearchText] = useState(query || '');
  const { meals, loading, error, searchMealByName, clearError } = useMeal();

  useEffect(() => {
    if (query) {
      searchMealByName(query);
    }
  }, [query]);

  const handleSearch = (text: string) => {
    setSearchText(text);
    if (text.trim()) {
      searchMealByName(text);
    }
  };

  const handleMealPress = (mealId: string) => {
    router.push({
      pathname: '/meal/[id]' as any,
      params: { id: mealId },
    });
  };

  if (loading && meals.length === 0) {
    return (
      <ScreenContainer>
        <LoadingSpinner />
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer className="p-4">
      <View className="flex-1">
        {/* Header with Back Button */}
        <View className="flex-row items-center mb-6 gap-3">
          <Pressable
            onPress={() => router.back()}
            style={({ pressed }) => [{ opacity: pressed ? 0.6 : 1 }]}
          >
            <MaterialIcons name="arrow-back" size={24} color={colors.foreground} />
          </Pressable>
          <Text className="text-2xl font-bold text-foreground">Search</Text>
        </View>

        {/* Search Bar */}
        <View className="mb-6">
          <SearchBar
            value={searchText}
            onChangeText={handleSearch}
            placeholder="Search for a recipe..."
          />
        </View>

        {/* Error Message */}
        {error && (
          <View className="mb-4">
            <ErrorMessage message={error} onDismiss={clearError} />
          </View>
        )}

        {/* Results Count */}
        {!loading && meals.length > 0 && (
          <Text className="text-sm text-muted mb-4">
            {meals.length} result{meals.length > 1 ? 's' : ''}
          </Text>
        )}

        {/* Meals Grid */}
        <ScrollView showsVerticalScrollIndicator={false} className="flex-1">
          <View className="gap-4 pb-4">
            {meals.map((meal, index) => (
              <View key={meal.idMeal} className={index % 2 === 0 ? 'flex-row gap-4' : 'flex-row gap-4'}>
                {meals[index] && (
                  <View className="flex-1">
                    <MealCard
                      id={meals[index].idMeal}
                      name={meals[index].strMeal}
                      image={meals[index].strMealThumb}
                      onPress={() => handleMealPress(meals[index].idMeal)}
                    />
                  </View>
                )}
                {meals[index + 1] && index % 2 === 0 && (
                  <View className="flex-1">
                    <MealCard
                      id={meals[index + 1].idMeal}
                      name={meals[index + 1].strMeal}
                      image={meals[index + 1].strMealThumb}
                      onPress={() => handleMealPress(meals[index + 1].idMeal)}
                    />
                  </View>
                )}
              </View>
            ))}
          </View>
        </ScrollView>

        {meals.length === 0 && !loading && searchText.trim() && (
          <View className="flex-1 items-center justify-center">
            <MaterialIcons name="search-off" size={48} color={colors.muted} />
            <Text className="text-lg text-muted mt-4">No recipes found</Text>
          </View>
        )}
      </View>
      <View className="border-t border-border pt-3 mt-3">
        <Pressable
          onPress={() => router.push('/')}
          style={({ pressed }) => [{ opacity: pressed ? 0.8 : 1 }]}
          className="rounded-full bg-surface px-5 py-3 items-center"
        >
          <Text className="text-foreground font-semibold">Home</Text>
        </Pressable>
      </View>
    </ScreenContainer>
  );
}
