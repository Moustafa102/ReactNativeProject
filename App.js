import "./global.css";
import Home from './screens/Home';
import MealsScreen from './screens/MealsScreen';
import MealDetailsScreen from './screens/MealDetailsScreen';
import CartScreen from './screens/CartScreen'; 
import BottomNavigation from './components/BottomNavigation';
import { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { View } from 'react-native';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('Home');
  const [selectedMeal, setSelectedMeal] = useState(null);
  const [cartItems, setCartItems] = useState([]);

  function handleAddToCart(meal) {
    setCartItems([...cartItems, meal]);
  }

  const renderScreen = () => {
    switch (currentScreen) {
      case 'Home':
        return (
          <Home 
            onNavigateToMeals={() => setCurrentScreen('Meals')} 
            onNavigateToCart={() => setCurrentScreen('Cart')}
          />
        );
      case 'Meals':
        return (
          <MealsScreen
            onBackToHome={() => setCurrentScreen('Home')}
            onMealPress={(meal) => {
              setSelectedMeal(meal);
              setCurrentScreen('MealDetails');
            }}
          />
        );
      case 'MealDetails':
        return (
          <MealDetailsScreen
            meal={selectedMeal}
            onBackToMeals={() => setCurrentScreen('Meals')}
            onAddToCart={handleAddToCart} 
          />
        );
      case 'Cart':
        return (
          <CartScreen 
            cartItems={cartItems} 
            onBackToHome={() => setCurrentScreen('Home')} 
          />
        );
      default:
        return <Home onNavigateToMeals={() => setCurrentScreen('Meals')} />;
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-1">
        {renderScreen()}
      </View>
      
      <BottomNavigation
        currentScreen={currentScreen}
        onHomePress={() => setCurrentScreen('Home')}
        onMealsPress={() => setCurrentScreen('Meals')}
      />
    </SafeAreaView>
  );
}