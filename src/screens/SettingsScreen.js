import React, { useState } from 'react';
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    Switch,
} from 'react-native';
import {
    User,
    MapPin,
    Bell,
    HelpCircle,
    Settings as SettingsIcon,
    LogOut,
    ChevronRight,
    Database,
} from 'lucide-react-native';
import { settingsStyles as styles } from '../styles/styles';

export default function SettingsScreen() {
    const [notificationsEnabled, setNotificationsEnabled] = useState(true);
    const [autoAnalysis, setAutoAnalysis] = useState(false);

    return (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>⚙️ Ajustes</Text>
            </View>

            {/* Perfil */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Perfil</Text>
                <TouchableOpacity style={styles.settingCard}>
                    <View style={styles.settingLeft}>
                        <User color="#16a34a" size={24} />
                        <View style={styles.settingInfo}>
                            <Text style={styles.settingTitle}>Juan Pérez</Text>
                            <Text style={styles.settingSubtitle}>Agricultor</Text>
                        </View>
                    </View>
                    <ChevronRight color="#9ca3af" size={20} />
                </TouchableOpacity>

                <TouchableOpacity style={styles.settingCard}>
                    <View style={styles.settingLeft}>
                        <MapPin color="#16a34a" size={24} />
                        <View style={styles.settingInfo}>
                            <Text style={styles.settingTitle}>Ubicación de finca</Text>
                            <Text style={styles.settingSubtitle}>Tunja, Boyacá</Text>
                        </View>
                    </View>
                    <ChevronRight color="#9ca3af" size={20} />
                </TouchableOpacity>
            </View>

            {/* Análisis de Suelo */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Análisis de Datos</Text>
                <View style={styles.settingCard}>
                    <View style={styles.settingLeft}>
                        <Database color="#16a34a" size={24} />
                        <View style={styles.settingInfo}>
                            <Text style={styles.settingTitle}>Análisis automático</Text>
                            <Text style={styles.settingSubtitle}>Actualizar recomendaciones</Text>
                        </View>
                    </View>
                    <Switch
                        value={autoAnalysis}
                        onValueChange={setAutoAnalysis}
                        trackColor={{ false: '#d1d5db', true: '#86efac' }}
                        thumbColor={autoAnalysis ? '#16a34a' : '#f4f3f4'}
                    />
                </View>

                <TouchableOpacity style={styles.settingCard}>
                    <View style={styles.settingLeft}>
                        <Database color="#16a34a" size={24} />
                        <View style={styles.settingInfo}>
                            <Text style={styles.settingTitle}>Historial de análisis</Text>
                            <Text style={styles.settingSubtitle}>Ver datos anteriores</Text>
                        </View>
                    </View>
                    <ChevronRight color="#9ca3af" size={20} />
                </TouchableOpacity>
            </View>

            {/* Notificaciones */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Notificaciones</Text>
                <View style={styles.settingCard}>
                    <View style={styles.settingLeft}>
                        <Bell color="#16a34a" size={24} />
                        <View style={styles.settingInfo}>
                            <Text style={styles.settingTitle}>Activar notificaciones</Text>
                            <Text style={styles.settingSubtitle}>Alertas de riego y cultivos</Text>
                        </View>
                    </View>
                    <Switch
                        value={notificationsEnabled}
                        onValueChange={setNotificationsEnabled}
                        trackColor={{ false: '#d1d5db', true: '#86efac' }}
                        thumbColor={notificationsEnabled ? '#16a34a' : '#f4f3f4'}
                    />
                </View>
            </View>

            {/* App */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Aplicación</Text>
                <TouchableOpacity style={styles.settingCard}>
                    <View style={styles.settingLeft}>
                        <HelpCircle color="#16a34a" size={24} />
                        <Text style={styles.settingTitle}>Ayuda y soporte</Text>
                    </View>
                    <ChevronRight color="#9ca3af" size={20} />
                </TouchableOpacity>

                <TouchableOpacity style={styles.settingCard}>
                    <View style={styles.settingLeft}>
                        <SettingsIcon color="#16a34a" size={24} />
                        <Text style={styles.settingTitle}>Acerca de AgroApp</Text>
                    </View>
                    <ChevronRight color="#9ca3af" size={20} />
                </TouchableOpacity>
            </View>

            {/* Cerrar sesión */}
            <View style={styles.section}>
                <TouchableOpacity style={[styles.settingCard, styles.logoutCard]}>
                    <View style={styles.settingLeft}>
                        <LogOut color="#ef4444" size={24} />
                        <Text style={[styles.settingTitle, styles.logoutText]}>Cerrar sesión</Text>
                    </View>
                </TouchableOpacity>
            </View>

            <View style={styles.versionInfo}>
                <Text style={styles.versionText}>AgroApp v1.0.0</Text>
                <Text style={styles.versionSubtext}>Sistema de recomendación de cultivos</Text>
            </View>

            <View style={{ height: 20 }} />
        </ScrollView>
    );
}