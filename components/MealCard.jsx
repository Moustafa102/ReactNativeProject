import React from 'react';
import { Text, View, Image, Pressable } from 'react-native';

export default function MealCard({ item, onPress }) {
    return (
        <Pressable 
            onPress={() => {
                onPress(item); 
            }}
            className="flex-1 m-2"
        >
            {({ pressed }) => (
                <View className={`bg-white p-4 rounded-3xl items-center shadow-md ${pressed ? 'bg-gray-100' : ''}`}>
                    <Image
                        source={{ uri: item.strMealThumb }}
                        className="w-24 h-24 rounded-full -mt-10 border-4 border-white"
                    />

                    <Text className="font-bold text-gray-800 mt-2 text-center" numberOfLines={1}>
                        {item.strMeal}
                    </Text>

                    <Text className="text-gray-400 text-xs mb-2">
                        {item.strCategory} Restaurant
                    </Text>

                    <View className="flex-row justify-between items-center w-full px-1">
                        <Text className="font-bold text-gray-900">$25.00</Text>
                        <View className="bg-orange-500 w-8 h-8 rounded-full items-center justify-center">
                            <Text className="text-white font-bold text-xl">+</Text>
                        </View>
                    </View>
                </View>
            )}
        </Pressable>
    );
}
