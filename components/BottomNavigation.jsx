import React from 'react';
import { View, Pressable, Text } from 'react-native';

export default function BottomNavigation({ currentScreen, onHomePress, onMealsPress }) {
    return (
        <View className="flex-row items-center justify-around bg-white border-t border-gray-200 px-4 py-3">
            <Pressable 
                onPress={onHomePress}
                className="flex-1 items-center py-2"
            >
                <Text 
                    className={`text-2xl ${currentScreen === 'Home' ? 'text-orange-500' : 'text-gray-400'}`}
                >
                    🏠
                </Text>
                <Text className={`text-xs mt-1 ${currentScreen === 'Home' ? 'text-orange-500 font-bold' : 'text-gray-400'}`}>
                    Home
                </Text>
            </Pressable>

            <Pressable 
                onPress={onMealsPress}
                className="flex-1 items-center py-2"
            >
                <Text 
                    className={`text-2xl ${currentScreen === 'Meals' ? 'text-orange-500' : 'text-gray-400'}`}
                >
                    ☰
                </Text>
                <Text className={`text-xs mt-1 ${currentScreen === 'Meals' ? 'text-orange-500 font-bold' : 'text-gray-400'}`}>
                    Menu
                </Text>
            </Pressable>

            <Pressable 
                className="flex-1 items-center py-2"
            >
                <Text className="text-2xl text-gray-400">👤</Text>
                <Text className="text-xs mt-1 text-gray-400">Profile</Text>
            </Pressable>
        </View>
    );
}
