// import "./global.css";
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
    Text,
    View,
    FlatList,
    TextInput,
    ActivityIndicator,
    Pressable, 
} from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import MealCard from 'components/MealCard';

export default function MealsScreen({ onBackToHome, onMealPress }) {
    const [loading, setLoading] = useState(true);
    const [meals, setMeals] = useState([]);
    const [filteredMeals, setFilteredMeals] = useState([]);
    const [searchText, setSearchText] = useState('');

    useEffect(() => {
        axios.get('https://www.themealdb.com/api/json/v1/1/search.php?f=c')
            .then((res) => {
                setMeals(res.data.meals);
                setFilteredMeals(res.data.meals);
                setLoading(false);
            })
            .catch((err) => console.log("Error fetching:", err));
    }, []);


    const handleSearch = (text) => {
        setSearchText(text);
        const results = meals.filter((item) =>
            item.strMeal.toLowerCase().includes(text.toLowerCase())
        );
        setFilteredMeals(results);
    };

    const renderItem = ({ item }) => (
        <MealCard item={item} onPress={onMealPress} />
    );

    return (
        <SafeAreaView className="flex-1 bg-gray-50">
            <View className="flex-row items-center px-4 py-3 bg-white border-b border-gray-200">
                <Pressable 
                    onPress={onBackToHome} 
                    className="flex-row items-center"
                >
                    <Text className="text-xl">← Back</Text>
                </Pressable>
                <Text className="ml-4 text-lg font-bold">All Meals</Text>
            </View>

            <View className="p-4 mt-2">
                <View className="flex-row items-center bg-white px-4 py-2 rounded-2xl border border-gray-100 shadow-sm">
                    <Text className="mr-2">🔍</Text>
                    <TextInput
                        placeholder="Search for a meal..."
                        className="flex-1 h-10"
                        value={searchText}
                        onChangeText={handleSearch}
                    />
                </View>
            </View>

            {loading ? (
                <View className="flex-1 justify-center">
                    <ActivityIndicator size="large" color="#f97316" />
                </View>
            ) : (
                <FlatList
                    data={filteredMeals}
                    keyExtractor={(item) => item.idMeal}
                    renderItem={renderItem}
                    numColumns={2}
                    contentContainerStyle={{ paddingHorizontal: 10, paddingTop: 40 }}
                />
            )}
        </SafeAreaView>
    );
}