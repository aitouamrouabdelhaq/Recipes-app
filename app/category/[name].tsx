import { ScrollView, View, Text } from 'react-native';
import { useEffect } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { Pressable } from 'react-native';
import { ScreenContainer } from '@/components/screen-container';
import { CategoryCard } from '@/components/category-card';
import { MealCard } from '@/components/meal-card';
import { LoadingSpinner } from '@/components/loading-spinner';
import { ErrorMessage } from '@/components/error-message';
import { useMeal } from '@/lib/meal-context';
import { useColors } from '@/hooks/use-colors';

export default function CategoryScreen() {
  const router = useRouter();
  const { name } = useLocalSearchParams<{ name: string }>();
  const colors = useColors();
  const {
    categories,
    meals,
    loading,
    error,
    fetchMealsByCategory,
    fetchCategories,
    clearError,
  } = useMeal();

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    if (name) {
      fetchMealsByCategory(name);
    }
  }, [name]);

  const handleMealPress = (mealId: string) => {
    router.push({
      pathname: '/meal/[id]' as any,
      params: { id: mealId },
    });
  };

  const handleCategoryPress = (categoryName: string) => {
    router.push({
      pathname: '/category/[name]' as any,
      params: { name: categoryName },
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
        <ScrollView showsVerticalScrollIndicator={false}>
          <Text className="text-sm font-semibold text-muted mb-2">Category selection</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-4">
            <View className="flex-row gap-3">
              {categories.map((category) => (
                <CategoryCard
                  key={category.idCategory}
                  id={category.idCategory}
                  name={category.strCategory}
                  image={category.strCategoryThumb}
                  onPress={() => handleCategoryPress(category.strCategory)}
                  compact
                  selected={category.strCategory === name}
                />
              ))}
            </View>
          </ScrollView>

          {/* Header with Back Button */}
          <View className="flex-row items-center mb-4 gap-3">
            <Pressable
              onPress={() => router.back()}
              style={({ pressed }) => [{ opacity: pressed ? 0.6 : 1 }]}
            >
              <MaterialIcons name="arrow-back" size={24} color={colors.foreground} />
            </Pressable>
            <View className="flex-1">
              <Text className="text-sm font-semibold text-muted">Selected category</Text>
              <Text className="text-3xl font-bold text-foreground" numberOfLines={2}>
                {name}
              </Text>
            </View>
          </View>

          {/* Error Message */}
          {error && (
            <View className="mb-4">
              <ErrorMessage message={error} onDismiss={clearError} />
            </View>
          )}

          {/* Meals Grid */}
          <View className="flex-row flex-wrap justify-between gap-4 pb-4">
            {meals.map((meal) => (
              <View key={meal.idMeal} style={{ width: '48%' }}>
                <MealCard
                  id={meal.idMeal}
                  name={meal.strMeal}
                  image={meal.strMealThumb}
                  onPress={() => handleMealPress(meal.idMeal)}
                />
              </View>
            ))}
          </View>

          {meals.length === 0 && !loading && (
            <View className="flex-1 items-center justify-center">
              <Text className="text-lg text-muted">No recipes found</Text>
            </View>
          )}
        </ScrollView>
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
