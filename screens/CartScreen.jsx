import { View, Text, FlatList, Button } from 'react-native';

export default function CartScreen({ cartItems, onBackToHome }) {
    return (
        <View className="flex-1 p-4 bg-white">
            <Text className="text-2xl font-bold mb-6 mt-10">Your Cart</Text>
            
            {cartItems.length === 0 ? (
                <View className="flex-1 justify-center items-center">
                    <Text className="text-gray-400">Your cart is empty</Text>
                </View>
            ) : (
                <FlatList
                    data={cartItems}
                    keyExtractor={(item, index) => item.idMeal + index} 
                    renderItem={({ item }) => (
                        <View className="flex-row justify-between p-4 border-b border-gray-100">
                            <Text className="font-semibold">{item.strMeal}</Text>
                            <Text className="text-orange-500 font-bold">$25.00</Text>
                        </View>
                    )}
                />
            )}
            
            <View className="mt-4">
                <Button title="Back to Home" color="#f97316" onPress={onBackToHome} />
            </View>
        </View>
    );
}