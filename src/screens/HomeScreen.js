import React from 'react';
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
} from 'react-native';
import {
    Sparkles,
    TrendingUp,
    Droplets,
    AlertTriangle,
} from 'lucide-react-native';
import { homeStyles as styles } from '../styles/styles';

export default function HomeScreen() {
    // Datos simulados de análisis de suelo
    const soilAnalysis = {
        ph: 6.5,
        nitrogen: 'Medio',
        phosphorus: 'Alto',
        potassium: 'Medio',
        humidity: '65%',
        temperature: '22°C',
    };

    // Top 3 cultivos recomendados basados en "análisis"
    const recommendedCrops = [
        {
            id: 1,
            name: 'Maíz',
            emoji: '🌽',
            compatibility: 95,
            reason: 'Excelente para tu tipo de suelo',
            expectedYield: 'Alta producción',
            season: 'Todo el año'
        },
        {
            id: 2,
            name: 'Papa',
            emoji: '🥔',
            compatibility: 88,
            reason: 'Clima y pH ideales',
            expectedYield: 'Muy buena',
            season: 'Temporada actual'
        },
        {
            id: 3,
            name: 'Frijol',
            emoji: '🫘',
            compatibility: 82,
            reason: 'Buen complemento nutricional',
            expectedYield: 'Buena',
            season: 'Próxima temporada'
        },
    ];

    // Cultivos actuales del usuario
    const myCrops = [
        {
            id: 1,
            name: 'Tomate - Lote A',
            emoji: '🍅',
            status: 'warning',
            daysWithoutWater: 4,
            health: 'Necesita riego',
            progress: 60
        },
        {
            id: 2,
            name: 'Lechuga - Lote B',
            emoji: '🥬',
            status: 'healthy',
            daysWithoutWater: 1,
            health: 'Saludable',
            progress: 75
        },
        {
            id: 3,
            name: 'Zanahoria - Lote C',
            emoji: '🥕',
            status: 'critical',
            daysWithoutWater: 6,
            health: 'Riego urgente',
            progress: 45
        },
    ];

    const getStatusColor = (status) => {
        switch (status) {
            case 'healthy': return '#10b981';
            case 'warning': return '#f59e0b';
            case 'critical': return '#ef4444';
            default: return '#6b7280';
        }
    };

    return (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
            {/* Header */}
            <View style={styles.header}>
                <View>
                    <Text style={styles.greeting}>¡Hola Agricultor! 👋</Text>
                    <Text style={styles.subtitle}>Tunja, Boyacá</Text>
                </View>
                <View style={styles.weatherBadge}>
                    <Text style={styles.weatherTemp}>22°C</Text>
                </View>
            </View>

            {/* Análisis de Suelo Rápido */}
            <View style={styles.analysisCard}>
                <View style={styles.analysisHeader}>
                    <Sparkles color="#16a34a" size={24} />
                    <Text style={styles.analysisTitle}>Análisis de Suelo</Text>
                </View>
                <View style={styles.analysisGrid}>
                    <View style={styles.analysisItem}>
                        <Text style={styles.analysisLabel}>pH</Text>
                        <Text style={styles.analysisValue}>{soilAnalysis.ph}</Text>
                    </View>
                    <View style={styles.analysisItem}>
                        <Text style={styles.analysisLabel}>Nitrógeno</Text>
                        <Text style={styles.analysisValue}>{soilAnalysis.nitrogen}</Text>
                    </View>
                    <View style={styles.analysisItem}>
                        <Text style={styles.analysisLabel}>Fósforo</Text>
                        <Text style={styles.analysisValue}>{soilAnalysis.phosphorus}</Text>
                    </View>
                    <View style={styles.analysisItem}>
                        <Text style={styles.analysisLabel}>Potasio</Text>
                        <Text style={styles.analysisValue}>{soilAnalysis.potassium}</Text>
                    </View>
                </View>
            </View>

            {/* Top 3 Cultivos Recomendados */}
            <View style={styles.section}>
                <View style={styles.sectionHeader}>
                    <TrendingUp color="#16a34a" size={24} />
                    <Text style={styles.sectionTitle}>Top 3 Recomendados para Ti</Text>
                </View>
                <Text style={styles.sectionSubtitle}>
                    Basado en el análisis de tu suelo
                </Text>

                {recommendedCrops.map((crop, index) => (
                    <TouchableOpacity key={crop.id} style={styles.recommendCard}>
                        <View style={styles.recommendRank}>
                            <Text style={styles.rankNumber}>#{index + 1}</Text>
                        </View>
                        <Text style={styles.recommendEmoji}>{crop.emoji}</Text>
                        <View style={styles.recommendInfo}>
                            <View style={styles.recommendHeader}>
                                <Text style={styles.recommendName}>{crop.name}</Text>
                                <View style={styles.compatibilityBadge}>
                                    <Text style={styles.compatibilityText}>{crop.compatibility}%</Text>
                                </View>
                            </View>
                            <Text style={styles.recommendReason}>✓ {crop.reason}</Text>
                            <View style={styles.recommendDetails}>
                                <Text style={styles.detailText}>📊 {crop.expectedYield}</Text>
                                <Text style={styles.detailText}>📅 {crop.season}</Text>
                            </View>
                        </View>
                    </TouchableOpacity>
                ))}
            </View>

            {/* Mis Cultivos Actuales */}
            <View style={styles.section}>
                <View style={styles.sectionHeader}>
                    <Droplets color="#16a34a" size={24} />
                    <Text style={styles.sectionTitle}>Mis Cultivos Actuales</Text>
                </View>

                {myCrops.map((crop) => (
                    <View
                        key={crop.id}
                        style={[
                            styles.cropCard,
                            { borderLeftColor: getStatusColor(crop.status) }
                        ]}
                    >
                        <View style={styles.cropHeader}>
                            <View style={styles.cropLeft}>
                                <Text style={styles.cropEmoji}>{crop.emoji}</Text>
                                <View>
                                    <Text style={styles.cropName}>{crop.name}</Text>
                                    <Text style={styles.cropHealth}>{crop.health}</Text>
                                </View>
                            </View>
                            {crop.status !== 'healthy' && (
                                <AlertTriangle
                                    color={getStatusColor(crop.status)}
                                    size={24}
                                />
                            )}
                        </View>

                        {/* Días sin regar */}
                        <View style={styles.waterInfo}>
                            <Droplets
                                color={getStatusColor(crop.status)}
                                size={16}
                            />
                            <Text style={[
                                styles.waterText,
                                { color: getStatusColor(crop.status) }
                            ]}>
                                {crop.daysWithoutWater === 1
                                    ? 'Último riego: ayer'
                                    : `Sin regar: ${crop.daysWithoutWater} días`}
                            </Text>
                        </View>

                        {/* Barra de progreso */}
                        <View style={styles.progressSection}>
                            <View style={styles.progressHeader}>
                                <Text style={styles.progressLabel}>Crecimiento</Text>
                                <Text style={styles.progressValue}>{crop.progress}%</Text>
                            </View>
                            <View style={styles.progressBar}>
                                <View
                                    style={[
                                        styles.progressFill,
                                        {
                                            width: `${crop.progress}%`,
                                            backgroundColor: getStatusColor(crop.status)
                                        }
                                    ]}
                                />
                            </View>
                        </View>

                        {/* Alerta de riego */}
                        {crop.status === 'critical' && (
                            <TouchableOpacity style={styles.urgentButton}>
                                <Droplets color="white" size={16} />
                                <Text style={styles.urgentButtonText}>Regar Ahora</Text>
                            </TouchableOpacity>
                        )}
                    </View>
                ))}
            </View>

            {/* Espacio inferior para el navbar */}
            <View style={{ height: 20 }} />
        </ScrollView>
    );
}