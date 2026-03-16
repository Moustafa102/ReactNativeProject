import React from 'react';
import {
    View,
    Text,
    Image,
    ScrollView,
    Pressable,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function MealDetailsScreen({ meal, onBackToMeals, onAddToCart }) {

    return (
        <SafeAreaView className="flex-1 bg-gray-50">
            <View className="flex-row items-center px-4 py-3 bg-white border-b border-gray-200">
                <Pressable
                    onPress={onBackToMeals}
                    className="flex-row items-center"
                >
                    <Text className="text-xl">← Back</Text>
                </Pressable>
            </View>

            <ScrollView className="flex-1">
                <Image
                    source={{ uri: meal.strMealThumb }}
                    className="w-full h-64 bg-gray-200"
                />

                <View className="p-4">
                    <Text className="text-2xl font-bold text-gray-800 mb-2">
                        {meal.strMeal}
                    </Text>

                    <View className="flex-row gap-2 mb-4">
                        <View className="bg-orange-100 px-3 py-1 rounded-full">
                            <Text className="text-orange-600 font-semibold">
                                {meal.strCategory}
                            </Text>
                        </View>
                        <View className="bg-blue-100 px-3 py-1 rounded-full">
                            <Text className="text-blue-600 font-semibold">
                                {meal.strArea}
                            </Text>
                        </View>
                    </View>

                    {meal.strTags && (
                        <View className="mb-4">
                            <Text className="text-sm text-gray-600">
                                Tags: {meal.strTags}
                            </Text>
                        </View>
                    )}

                    <View className="bg-white p-4 rounded-lg mb-4">
                        <Text className="text-lg font-bold text-gray-800 mb-2">
                            Instructions
                        </Text>
                        <Text className="text-gray-600 leading-6">
                            {meal.strInstructions}
                        </Text>
                    </View>

                    <View className="bg-white p-4 rounded-lg mb-4">
                        <Text className="text-lg font-bold text-gray-800 mb-3">
                            Ingredients
                        </Text>
                        <View>
                            {Array.from({ length: 20 }).map((_, i) => {
                                const ingredientKey = `strIngredient${i + 1}`;
                                const measureKey = `strMeasure${i + 1}`;

                                if (meal[ingredientKey]) {
                                    return (
                                        <View key={i} className="flex-row mb-2 pb-2 border-b border-gray-100">
                                            <Text className="flex-1 text-gray-700">
                                                {meal[ingredientKey]}
                                            </Text>
                                            <Text className="text-gray-500 ml-2">
                                                {meal[measureKey]}
                                            </Text>
                                        </View>
                                    );
                                }
                                return null;
                            })}
                        </View>
                    </View>

                    <View className="flex-row items-center justify-between mb-6">
                        <Text className="text-2xl font-bold text-gray-900">$25.00</Text>
                        <Pressable
                            className="bg-orange-500 px-4 py-2 rounded-lg"
                            onPress={() => onAddToCart(meal)}
                        >
                            <Text className="text-white font-bold text-lg">Add to Cart</Text>
                        </Pressable>

                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
