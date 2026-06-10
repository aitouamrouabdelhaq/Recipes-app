import React, { createContext, useContext, useState, useCallback } from 'react';
import axios from 'axios';

const API_BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

export interface Category {
  idCategory: string;
  strCategory: string;
  strCategoryThumb: string;
  strCategoryDescription: string;
}

export interface Meal {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
  strCategory?: string;
}

export interface MealDetail extends Meal {
  strArea: string;
  strInstructions: string;
  strTags?: string;
  strYoutube?: string;
  [key: string]: any;
}

interface MealContextType {
  categories: Category[];
  meals: Meal[];
  selectedMeal: MealDetail | null;
  loading: boolean;
  error: string | null;
  
  // Actions
  fetchCategories: () => Promise<void>;
  fetchMealsByCategory: (category: string) => Promise<void>;
  searchMealByName: (name: string) => Promise<void>;
  fetchMealDetail: (id: string) => Promise<void>;
  clearError: () => void;
}

const MealContext = createContext<MealContextType | undefined>(undefined);

export function MealProvider({ children }: { children: React.ReactNode }) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [meals, setMeals] = useState<Meal[]>([]);
  const [selectedMeal, setSelectedMeal] = useState<MealDetail | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const fetchCategories = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await axios.get(`${API_BASE_URL}/categories.php`);
      setCategories(response.data.categories || []);
    } catch (err) {
      setError('Error loading categories');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchMealsByCategory = useCallback(async (category: string) => {
    try {
      setLoading(true);
      setError(null);
      const response = await axios.get(`${API_BASE_URL}/filter.php?c=${category}`);
      setMeals(response.data.meals || []);
    } catch (err) {
      setError('Error loading meals');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  const searchMealByName = useCallback(async (name: string) => {
    try {
      setLoading(true);
      setError(null);
      if (!name.trim()) {
        setMeals([]);
        return;
      }
      const response = await axios.get(`${API_BASE_URL}/search.php?s=${name}`);
      setMeals(response.data.meals || []);
    } catch (err) {
      setError('Error searching recipes');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchMealDetail = useCallback(async (id: string) => {
    try {
      setLoading(true);
      setError(null);
      const response = await axios.get(`${API_BASE_URL}/lookup.php?i=${id}`);
      if (response.data.meals && response.data.meals[0]) {
        setSelectedMeal(response.data.meals[0]);
      }
    } catch (err) {
      setError('Error loading details');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  const value: MealContextType = {
    categories,
    meals,
    selectedMeal,
    loading,
    error,
    fetchCategories,
    fetchMealsByCategory,
    searchMealByName,
    fetchMealDetail,
    clearError,
  };

  return (
    <MealContext.Provider value={value}>
      {children}
    </MealContext.Provider>
  );
}

export function useMeal() {
  const context = useContext(MealContext);
  if (!context) {
    throw new Error('useMeal must be used within MealProvider');
  }
  return context;
}
