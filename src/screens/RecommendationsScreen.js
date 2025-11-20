import React from 'react';
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
} from 'react-native';
import {
    Award,
    TrendingUp,
    Calendar,
    Droplets,
    Sun,
    DollarSign,
} from 'lucide-react-native';
import { recommendationsStyles as styles } from '../styles/styles';

export default function RecommendationsScreen() {
    const allRecommendations = [
        {
            id: 1,
            name: 'Maíz',
            emoji: '🌽',
            compatibility: 95,
            difficulty: 'Fácil',
            waterNeeds: 'Moderado',
            sunlight: 'Pleno sol',
            profitability: 'Alta',
            growthTime: '90-120 días',
            benefits: [
                'Excelente adaptación al clima local',
                'Alto rendimiento por hectárea',
                'Demanda constante en el mercado'
            ]
        },
        {
            id: 2,
            name: 'Papa',
            emoji: '🥔',
            compatibility: 88,
            difficulty: 'Fácil',
            waterNeeds: 'Moderado-Alto',
            sunlight: 'Sol parcial',
            profitability: 'Alta',
            growthTime: '70-120 días',
            benefits: [
                'pH del suelo ideal para papa',
                'Clima perfecto en Boyacá',
                'Excelente precio de venta'
            ]
        },
        {
            id: 3,
            name: 'Frijol',
            emoji: '🫘',
            compatibility: 82,
            difficulty: 'Fácil',
            waterNeeds: 'Bajo',
            sunlight: 'Pleno sol',
            profitability: 'Media',
            growthTime: '60-90 días',
            benefits: [
                'Enriquece el suelo con nitrógeno',
                'Bajo requerimiento de agua',
                'Cosecha rápida'
            ]
        },
        {
            id: 4,
            name: 'Tomate',
            emoji: '🍅',
            compatibility: 78,
            difficulty: 'Media',
            waterNeeds: 'Alto',
            sunlight: 'Pleno sol',
            profitability: 'Muy Alta',
            growthTime: '60-85 días',
            benefits: [
                'Excelente rentabilidad',
                'Demanda continua',
                'Múltiples cosechas al año'
            ]
        },
        {
            id: 5,
            name: 'Zanahoria',
            emoji: '🥕',
            compatibility: 75,
            difficulty: 'Fácil',
            waterNeeds: 'Moderado',
            sunlight: 'Sol parcial',
            profitability: 'Media',
            growthTime: '70-80 días',
            benefits: [
                'Fácil de cultivar',
                'Buen precio estable',
                'Larga vida útil post-cosecha'
            ]
        },
    ];

    const getCompatibilityColor = (score) => {
        if (score >= 85) return '#10b981';
        if (score >= 75) return '#84cc16';
        if (score >= 65) return '#eab308';
        return '#f59e0b';
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>🌱 Cultivos Recomendados</Text>
                <Text style={styles.headerSubtitle}>
                    Basado en análisis de tu suelo y clima
                </Text>
            </View>

            <ScrollView
                style={styles.scrollView}
                showsVerticalScrollIndicator={false}
            >
                {allRecommendations.map((crop, index) => (
                    <TouchableOpacity key={crop.id} style={styles.cropCard}>
                        {/* Header del cultivo */}
                        <View style={styles.cropHeader}>
                            <View style={styles.cropLeft}>
                                {index < 3 && (
                                    <View style={[
                                        styles.medal,
                                        {
                                            backgroundColor:
                                                index === 0 ? '#fbbf24' :
                                                    index === 1 ? '#d1d5db' :
                                                        '#f97316'
                                        }
                                    ]}>
                                        <Award color="white" size={16} />
                                    </View>
                                )}
                                <Text style={styles.cropEmoji}>{crop.emoji}</Text>
                                <View>
                                    <Text style={styles.cropName}>{crop.name}</Text>
                                    <Text style={styles.difficulty}>Dificultad: {crop.difficulty}</Text>
                                </View>
                            </View>
                            <View style={[
                                styles.compatibilityBadge,
                                { backgroundColor: getCompatibilityColor(crop.compatibility) }
                            ]}>
                                <Text style={styles.compatibilityText}>{crop.compatibility}%</Text>
                            </View>
                        </View>

                        {/* Características */}
                        <View style={styles.features}>
                            <View style={styles.feature}>
                                <Droplets color="#3b82f6" size={18} />
                                <Text style={styles.featureText}>{crop.waterNeeds}</Text>
                            </View>
                            <View style={styles.feature}>
                                <Sun color="#f59e0b" size={18} />
                                <Text style={styles.featureText}>{crop.sunlight}</Text>
                            </View>
                            <View style={styles.feature}>
                                <Calendar color="#8b5cf6" size={18} />
                                <Text style={styles.featureText}>{crop.growthTime}</Text>
                            </View>
                            <View style={styles.feature}>
                                <DollarSign color="#10b981" size={18} />
                                <Text style={styles.featureText}>{crop.profitability}</Text>
                            </View>
                        </View>

                        {/* Beneficios */}
                        <View style={styles.benefits}>
                            <Text style={styles.benefitsTitle}>Por qué es bueno para ti:</Text>
                            {crop.benefits.map((benefit, idx) => (
                                <Text key={idx} style={styles.benefitItem}>
                                    • {benefit}
                                </Text>
                            ))}
                        </View>

                        {/* Botón de acción */}
                        <TouchableOpacity style={styles.selectButton}>
                            <TrendingUp color="white" size={18} />
                            <Text style={styles.selectButtonText}>Comenzar a Cultivar</Text>
                        </TouchableOpacity>
                    </TouchableOpacity>
                ))}

                <View style={{ height: 20 }} />
            </ScrollView>
        </View>
    );
}