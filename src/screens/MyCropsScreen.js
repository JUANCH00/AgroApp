import React from 'react';
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
} from 'react-native';
import {
    Plus,
    Droplets,
    AlertTriangle,
    CheckCircle,
    Calendar,
} from 'lucide-react-native';
import { cropsStyles as styles } from '../styles/styles';

export default function MyCropsScreen() {
    const crops = [
        {
            id: 1,
            name: 'Tomate',
            lote: 'Lote A',
            emoji: '🍅',
            status: 'warning',
            daysWithoutWater: 4,
            health: 'Necesita riego',
            progress: 60,
            plantedDate: '15 Ago 2024',
            expectedHarvest: '10 Nov 2024'
        },
        {
            id: 2,
            name: 'Lechuga',
            lote: 'Lote B',
            emoji: '🥬',
            status: 'healthy',
            daysWithoutWater: 1,
            health: 'Saludable',
            progress: 75,
            plantedDate: '1 Sep 2024',
            expectedHarvest: '20 Nov 2024'
        },
        {
            id: 3,
            name: 'Zanahoria',
            lote: 'Lote C',
            emoji: '🥕',
            status: 'critical',
            daysWithoutWater: 6,
            health: 'Riego urgente',
            progress: 45,
            plantedDate: '10 Ago 2024',
            expectedHarvest: '5 Nov 2024'
        },
        {
            id: 4,
            name: 'Maíz',
            lote: 'Lote D',
            emoji: '🌽',
            status: 'healthy',
            daysWithoutWater: 2,
            health: 'Excelente estado',
            progress: 85,
            plantedDate: '20 Jul 2024',
            expectedHarvest: '25 Oct 2024'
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

    const getStatusIcon = (status) => {
        switch (status) {
            case 'healthy':
                return <CheckCircle color="#10b981" size={24} />;
            case 'warning':
                return <AlertTriangle color="#f59e0b" size={24} />;
            case 'critical':
                return <AlertTriangle color="#ef4444" size={24} />;
            default:
                return <CheckCircle color="#6b7280" size={24} />;
        }
    };

    const criticalCrops = crops.filter(c => c.status === 'critical').length;
    const warningCrops = crops.filter(c => c.status === 'warning').length;

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <View>
                    <Text style={styles.headerTitle}>🌾 Mis Cultivos</Text>
                    <Text style={styles.headerSubtitle}>
                        {crops.length} cultivos activos
                    </Text>
                </View>
                <TouchableOpacity style={styles.addButton}>
                    <Plus color="white" size={24} />
                </TouchableOpacity>
            </View>

            {/* Alertas rápidas */}
            {(criticalCrops > 0 || warningCrops > 0) && (
                <View style={styles.alertsBar}>
                    {criticalCrops > 0 && (
                        <View style={[styles.alertBadge, styles.criticalBadge]}>
                            <AlertTriangle color="white" size={16} />
                            <Text style={styles.alertText}>
                                {criticalCrops} urgente{criticalCrops > 1 ? 's' : ''}
                            </Text>
                        </View>
                    )}
                    {warningCrops > 0 && (
                        <View style={[styles.alertBadge, styles.warningBadge]}>
                            <Droplets color="white" size={16} />
                            <Text style={styles.alertText}>
                                {warningCrops} necesita{warningCrops > 1 ? 'n' : ''} atención
                            </Text>
                        </View>
                    )}
                </View>
            )}

            <ScrollView
                style={styles.scrollView}
                showsVerticalScrollIndicator={false}
            >
                {/* Ordenar: críticos primero, luego warnings, luego healthy */}
                {[...crops]
                    .sort((a, b) => {
                        const order = { critical: 0, warning: 1, healthy: 2 };
                        return order[a.status] - order[b.status];
                    })
                    .map((crop) => (
                        <TouchableOpacity
                            key={crop.id}
                            style={[
                                styles.cropCard,
                                { borderLeftColor: getStatusColor(crop.status) }
                            ]}
                        >
                            {/* Header */}
                            <View style={styles.cropHeader}>
                                <View style={styles.cropLeft}>
                                    <Text style={styles.cropEmoji}>{crop.emoji}</Text>
                                    <View>
                                        <Text style={styles.cropName}>{crop.name}</Text>
                                        <Text style={styles.loteText}>{crop.lote}</Text>
                                    </View>
                                </View>
                                {getStatusIcon(crop.status)}
                            </View>

                            {/* Estado de salud */}
                            <View style={[
                                styles.healthBadge,
                                { backgroundColor: `${getStatusColor(crop.status)}15` }
                            ]}>
                                <Text style={[
                                    styles.healthText,
                                    { color: getStatusColor(crop.status) }
                                ]}>
                                    {crop.health}
                                </Text>
                            </View>

                            {/* Info de riego */}
                            <View style={styles.waterSection}>
                                <Droplets
                                    color={getStatusColor(crop.status)}
                                    size={18}
                                />
                                <Text style={[
                                    styles.waterText,
                                    { color: getStatusColor(crop.status) }
                                ]}>
                                    {crop.daysWithoutWater === 1
                                        ? 'Último riego: ayer'
                                        : crop.daysWithoutWater === 0
                                            ? 'Regado hoy'
                                            : `Sin regar: ${crop.daysWithoutWater} días`}
                                </Text>
                            </View>

                            {/* Progreso de crecimiento */}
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

                            {/* Fechas */}
                            <View style={styles.dates}>
                                <View style={styles.dateItem}>
                                    <Calendar color="#6b7280" size={14} />
                                    <Text style={styles.dateLabel}>Sembrado: </Text>
                                    <Text style={styles.dateValue}>{crop.plantedDate}</Text>
                                </View>
                                <View style={styles.dateItem}>
                                    <Calendar color="#16a34a" size={14} />
                                    <Text style={styles.dateLabel}>Cosecha: </Text>
                                    <Text style={styles.dateValue}>{crop.expectedHarvest}</Text>
                                </View>
                            </View>

                            {/* Botón de acción */}
                            {crop.status === 'critical' && (
                                <TouchableOpacity style={styles.urgentButton}>
                                    <Droplets color="white" size={18} />
                                    <Text style={styles.urgentButtonText}>Regar Ahora</Text>
                                </TouchableOpacity>
                            )}

                            {crop.status === 'warning' && (
                                <TouchableOpacity style={styles.warningButton}>
                                    <Droplets color="#f59e0b" size={18} />
                                    <Text style={styles.warningButtonText}>Programar Riego</Text>
                                </TouchableOpacity>
                            )}
                        </TouchableOpacity>
                    ))}

                <View style={{ height: 20 }} />
            </ScrollView>
        </View>
    );
}