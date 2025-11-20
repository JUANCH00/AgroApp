import React from 'react';
import {
    View,
    TouchableOpacity,
    Text,
    StyleSheet,
} from 'react-native';
import {
    Home,
    TrendingUp,
    Sprout,
    Settings,
} from 'lucide-react-native';

export default function BottomNavigation({ activeScreen, setActiveScreen }) {
    return (
        <View style={styles.bottomNav}>
            <TouchableOpacity
                style={styles.navItem}
                onPress={() => setActiveScreen('home')}
            >
                <Home
                    color={activeScreen === 'home' ? '#16a34a' : '#9ca3af'}
                    size={24}
                />
                <Text
                    style={[
                        styles.navLabel,
                        activeScreen === 'home' && styles.navLabelActive,
                    ]}
                >
                    Inicio
                </Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.navItem}
                onPress={() => setActiveScreen('recommendations')}
            >
                <TrendingUp
                    color={activeScreen === 'recommendations' ? '#16a34a' : '#9ca3af'}
                    size={24}
                />
                <Text
                    style={[
                        styles.navLabel,
                        activeScreen === 'recommendations' && styles.navLabelActive,
                    ]}
                >
                    Recomendados
                </Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.navItem}
                onPress={() => setActiveScreen('crops')}
            >
                <Sprout
                    color={activeScreen === 'crops' ? '#16a34a' : '#9ca3af'}
                    size={24}
                />
                <Text
                    style={[
                        styles.navLabel,
                        activeScreen === 'crops' && styles.navLabelActive,
                    ]}
                >
                    Mis Cultivos
                </Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.navItem}
                onPress={() => setActiveScreen('settings')}
            >
                <Settings
                    color={activeScreen === 'settings' ? '#16a34a' : '#9ca3af'}
                    size={24}
                />
                <Text
                    style={[
                        styles.navLabel,
                        activeScreen === 'settings' && styles.navLabelActive,
                    ]}
                >
                    Ajustes
                </Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    bottomNav: {
        flexDirection: 'row',
        backgroundColor: 'white',
        borderTopWidth: 1,
        borderTopColor: '#e5e7eb',
        paddingVertical: 8,
        paddingHorizontal: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 10,
    },
    navItem: {
        flex: 1,
        alignItems: 'center',
        paddingVertical: 4,
    },
    navLabel: {
        fontSize: 10,
        fontWeight: '500',
        color: '#9ca3af',
        marginTop: 4,
    },
    navLabelActive: {
        color: '#16a34a',
    },
});