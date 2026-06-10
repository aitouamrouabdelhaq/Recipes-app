import { ScrollView, View, Text, Image } from 'react-native';
import { useEffect } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { Pressable } from 'react-native';
import { ScreenContainer } from '@/components/screen-container';
import { IngredientItem } from '@/components/ingredient-item';
import { LoadingSpinner } from '@/components/loading-spinner';
import { ErrorMessage } from '@/components/error-message';
import { useMeal } from '@/lib/meal-context';
import { useColors } from '@/hooks/use-colors';

export default function MealDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const colors = useColors();
  const { selectedMeal, loading, error, fetchMealDetail, clearError } = useMeal();

  useEffect(() => {
    if (id) {
      fetchMealDetail(id);
    }
  }, [id]);

  if (loading) {
    return (
      <ScreenContainer>
        <LoadingSpinner />
      </ScreenContainer>
    );
  }

  if (!selectedMeal) {
    return (
      <ScreenContainer className="p-4">
        <View className="flex-row items-center mb-6 gap-3">
          <Pressable
            onPress={() => router.back()}
            style={({ pressed }) => [{ opacity: pressed ? 0.6 : 1 }]}
          >
            <MaterialIcons name="arrow-back" size={24} color={colors.foreground} />
          </Pressable>
          <Text className="text-2xl font-bold text-foreground">Recipe</Text>
        </View>
        <Text className="text-center text-muted">Recipe not found</Text>
      </ScreenContainer>
    );
  }

  // Extract ingredients and measures
  const ingredients: Array<{ ingredient: string; measure: string }> = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = selectedMeal[`strIngredient${i}`];
    const measure = selectedMeal[`strMeasure${i}`];
    if (ingredient && ingredient.trim()) {
      ingredients.push({
        ingredient: ingredient.trim(),
        measure: measure ? measure.trim() : 'To taste',
      });
    }
  }

  return (
    <ScreenContainer className="p-4">
      <View className="flex-1">
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Header with Back Button */}
          <View className="flex-row items-center mb-6 gap-3">
            <Pressable
              onPress={() => router.back()}
              style={({ pressed }) => [{ opacity: pressed ? 0.6 : 1 }]}
            >
              <MaterialIcons name="arrow-back" size={24} color={colors.foreground} />
            </Pressable>
            <Text className="text-2xl font-bold text-foreground flex-1" numberOfLines={1}>
              Go back
            </Text>
          </View>

          {/* Error Message */}
          {error && (
            <View className="mb-4">
              <ErrorMessage message={error} onDismiss={clearError} />
            </View>
          )}

          {/* YouTube Video Display */}
          {selectedMeal.strYoutube && (
            <View className="bg-black rounded-2xl mb-6 overflow-hidden">
              <Pressable
                style={({ pressed }) => [
                  {
                    width: '100%',
                    aspectRatio: 16 / 9,
                    justifyContent: 'center',
                    alignItems: 'center',
                    backgroundColor: '#000',
                    opacity: pressed ? 0.8 : 1,
                  },
                ]}
              >
                <Image
                  source={{ uri: selectedMeal.strMealThumb }}
                  className="w-full h-full absolute"
                  resizeMode="cover"
                />
                <View className="absolute w-full h-full bg-black/40 justify-center items-center">
                  <MaterialIcons name="play-circle-fill" size={80} color="#FF0000" />
                </View>
                <Text className="absolute bottom-4 right-4 text-white font-semibold flex-row items-center gap-2">
                  Watch on
                </Text>
              </Pressable>
            </View>
          )}

          {/* Meal Image */}
          <Image
            source={{ uri: selectedMeal.strMealThumb }}
            className="w-full h-64 rounded-2xl mb-6"
            resizeMode="cover"
          />

          {/* Meal Title */}
          <Text className="text-3xl font-bold text-foreground mb-2">
            {selectedMeal.strMeal}
          </Text>

          {/* Category and Area */}
          <View className="flex-row gap-2 mb-6">
            <View className="bg-primary/10 rounded-full px-4 py-2">
              <Text className="text-sm font-semibold text-primary">
                {selectedMeal.strCategory}
              </Text>
            </View>
            {selectedMeal.strArea && (
              <View className="bg-primary/10 rounded-full px-4 py-2">
                <Text className="text-sm font-semibold text-primary">
                  {selectedMeal.strArea}
                </Text>
              </View>
            )}
          </View>

          {/* Ingredients Section */}
          <View className="mb-6">
            <Text className="text-2xl font-bold text-foreground mb-4">Ingredients</Text>
            <View className="gap-3">
              {ingredients.map((item, index) => (
                <IngredientItem
                  key={index}
                  ingredient={item.ingredient}
                  measure={item.measure}
                />
              ))}
            </View>
          </View>

          {/* Instructions Section */}
          <View className="mb-6">
            <Text className="text-2xl font-bold text-foreground mb-4">Instructions</Text>
            <View className="bg-surface rounded-lg p-4 border border-border">
              <Text className="text-base leading-relaxed text-foreground">
                {selectedMeal.strInstructions}
              </Text>
            </View>
          </View>

          {/* Tags Section */}
          {selectedMeal.strTags && (
            <View className="mb-6">
              <Text className="text-lg font-bold text-foreground mb-3">Tags</Text>
              <View className="flex-row flex-wrap gap-2">
                {selectedMeal.strTags.split(',').map((tag, index) => (
                  <View key={index} className="bg-surface rounded-full px-3 py-1 border border-border">
                    <Text className="text-xs text-muted">{tag.trim()}</Text>
                  </View>
                ))}
              </View>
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
