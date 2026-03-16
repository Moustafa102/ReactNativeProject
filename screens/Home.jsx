import {
    View,
    Text,
    StyleSheet,
    Image,
    TextInput,
    ScrollView,
    Pressable, 
} from "react-native";

export default function Home({ onNavigateToMeals, onNavigateToCart }) {
    return (
        <ScrollView style={styles.container}>
            <View style={styles.header}>
                <View style={styles.leftHeader}>
                    <Text style={styles.icon}>☰</Text>
                    <View>
                        <Text style={styles.deliver}>DELIVER TO</Text>
                        <Text style={styles.location}>Halal Lab office</Text>
                    </View>
                </View>

                <Pressable onPress={onNavigateToCart}>
                    <Text style={styles.icon}>🛒</Text>
                </Pressable>
            </View>



            <Text style={styles.greeting}>
                Hey Moustafa, Good Afternoon!
            </Text>

            <TextInput
                style={styles.search}
                placeholder="🔍 Search dishes"
            />

            <View style={styles.categories}>
                <Pressable 
                    style={styles.category}
                    onPress={onNavigateToMeals} 
                >
                    <Text>🔥 All</Text>
                </Pressable>

                <View style={styles.category}>
                    <Text>🌭 Hot Dog</Text>
                </View>

                <View style={styles.category}>
                    <Text>🍔 Burger</Text>
                </View>
            </View>



            <View style={styles.card}>
                <Image
                    source={{
                        uri: "https://images.unsplash.com/photo-1498837167922-ddd27525d352"
                    }}
                    style={styles.image}
                />

                <Text style={styles.title}>
                    Shokry Restaurant
                </Text>

                <Text style={styles.subtitle}>
                    Burger • Chicken • Wings
                </Text>

                <Text style={styles.info}>
                    ⭐ 4.7   🚚 Free   ⏱ 20 min
                </Text>
            </View>


            <View style={styles.card}>
                <Image
                    source={{
                        uri: "https://images.unsplash.com/photo-1498837167922-ddd27525d352"
                    }}
                    style={styles.image}
                />

                <Text style={styles.title}>
                    Shokry Restaurant
                </Text>

                <Text style={styles.subtitle}>
                    Burger • Chicken • Wings
                </Text>

                <Text style={styles.info}>
                    ⭐ 4.7   🚚 Free   ⏱ 20 min
                </Text>
            </View>


            <View style={styles.card}>
                <Image
                    source={{
                        uri: "https://images.unsplash.com/photo-1498837167922-ddd27525d352"
                    }}
                    style={styles.image}
                />

                <Text style={styles.title}>
                    Shokry Restaurant
                </Text>

                <Text style={styles.subtitle}>
                    Burger • Chicken • Wings
                </Text>

                <Text style={styles.info}>
                    ⭐ 4.7   🚚 Free   ⏱ 20 min
                </Text>
            </View>


            <View style={styles.card}>
                <Image
                    source={{
                        uri: "https://images.unsplash.com/photo-1498837167922-ddd27525d352"
                    }}
                    style={styles.image}
                />

                <Text style={styles.title}>
                    Shokry Restaurant
                </Text>

                <Text style={styles.subtitle}>
                    Burger • Chicken • Wings
                </Text>

                <Text style={styles.info}>
                    ⭐ 4.7   🚚 Free   ⏱ 20 min
                </Text>
            </View>



        </ScrollView>
    );
}

const styles = StyleSheet.create({

    container: {
        padding: 20,
        backgroundColor: "#fff"
    },

    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: 40,
        marginBottom: 20
    },

    leftHeader: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10
    },

    icon: {
        fontSize: 20
    },

    deliver: {
        fontSize: 10,
        color: "gray"
    },

    location: {
        fontWeight: "bold"
    },

    greeting: {
        fontSize: 20,
        fontWeight: "bold",
        marginTop: 20
    },

    search: {
        marginTop: 15,
        padding: 10,
        borderWidth: 1,
        borderColor: "#ddd",
        borderRadius: 10
    },

    categories: {
        flexDirection: "row",
        marginTop: 20,
        gap: 10
    },

    category: {
        backgroundColor: "#f2f2f2",
        paddingVertical: 10,
        paddingHorizontal: 16,
        borderRadius: 25,
        marginRight: 10
    },

    card: {
        marginTop: 30
    },

    image: {
        width: "100%",
        height: 180,
        borderRadius: 15
    },

    title: {
        fontSize: 18,
        fontWeight: "bold",
        marginTop: 10
    },

    subtitle: {
        color: "gray"
    },

    info: {
        marginTop: 5
    }

});