import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function StatusBarCustom() {
    return (
        <View style={styles.statusBar}>
            <Text style={styles.statusBarText}>9:41</Text>
            <Text style={styles.statusBarText}>AgroApp</Text>
            <Text style={styles.statusBarText}>📶 🔋</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    statusBar: {
        backgroundColor: '#15803d',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 8,
    },
    statusBarText: {
        color: 'white',
        fontSize: 12,
    },
});