import { StyleSheet } from 'react-native';

// ============================================
// ESTILOS GLOBALES (globalStyles.js)
// ============================================
export const globalStyles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f9fafb',
    },
});

// ============================================
// ESTILOS HOME SCREEN (homeStyles.js)
// ============================================
export const homeStyles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f9fafb',
    },
    header: {
        backgroundColor: 'white',
        padding: 20,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: '#e5e7eb',
    },
    greeting: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#1f2937',
    },
    subtitle: {
        fontSize: 14,
        color: '#6b7280',
        marginTop: 4,
    },
    weatherBadge: {
        backgroundColor: '#16a34a',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
    },
    weatherTemp: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    },
    analysisCard: {
        backgroundColor: 'white',
        margin: 16,
        padding: 16,
        borderRadius: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 3,
    },
    analysisHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 16,
    },
    analysisTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1f2937',
    },
    analysisGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
    },
    analysisItem: {
        backgroundColor: '#f0fdf4',
        padding: 12,
        borderRadius: 12,
        flex: 1,
        minWidth: '45%',
        alignItems: 'center',
    },
    analysisLabel: {
        fontSize: 12,
        color: '#6b7280',
        marginBottom: 4,
    },
    analysisValue: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#16a34a',
    },
    section: {
        padding: 16,
    },
    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 8,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#1f2937',
    },
    sectionSubtitle: {
        fontSize: 14,
        color: '#6b7280',
        marginBottom: 16,
    },
    recommendCard: {
        backgroundColor: 'white',
        borderRadius: 16,
        padding: 16,
        marginBottom: 12,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 3,
    },
    recommendRank: {
        backgroundColor: '#16a34a',
        width: 32,
        height: 32,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
    },
    rankNumber: {
        color: 'white',
        fontSize: 14,
        fontWeight: 'bold',
    },
    recommendEmoji: {
        fontSize: 40,
    },
    recommendInfo: {
        flex: 1,
    },
    recommendHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 4,
    },
    recommendName: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1f2937',
    },
    compatibilityBadge: {
        backgroundColor: '#16a34a',
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 12,
    },
    compatibilityText: {
        color: 'white',
        fontSize: 12,
        fontWeight: 'bold',
    },
    recommendReason: {
        fontSize: 13,
        color: '#16a34a',
        marginBottom: 4,
    },
    recommendDetails: {
        flexDirection: 'row',
        gap: 12,
    },
    detailText: {
        fontSize: 12,
        color: '#6b7280',
    },
    cropCard: {
        backgroundColor: 'white',
        borderRadius: 16,
        padding: 16,
        marginBottom: 12,
        borderLeftWidth: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 3,
    },
    cropHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    cropLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    cropEmoji: {
        fontSize: 40,
    },
    cropName: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#1f2937',
    },
    cropHealth: {
        fontSize: 12,
        color: '#6b7280',
        marginTop: 2,
    },
    waterInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 12,
    },
    waterText: {
        fontSize: 13,
        fontWeight: '500',
    },
    progressSection: {
        marginBottom: 12,
    },
    progressHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 6,
    },
    progressLabel: {
        fontSize: 12,
        color: '#6b7280',
    },
    progressValue: {
        fontSize: 12,
        fontWeight: '600',
        color: '#16a34a',
    },
    progressBar: {
        width: '100%',
        height: 8,
        backgroundColor: '#e5e7eb',
        borderRadius: 4,
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        borderRadius: 4,
    },
    urgentButton: {
        backgroundColor: '#ef4444',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        padding: 12,
        borderRadius: 12,
        marginTop: 8,
    },
    urgentButtonText: {
        color: 'white',
        fontSize: 14,
        fontWeight: 'bold',
    },
});

// ============================================
// ESTILOS RECOMMENDATIONS SCREEN
// ============================================
export const recommendationsStyles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f9fafb',
    },
    header: {
        backgroundColor: 'white',
        padding: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#e5e7eb',
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#1f2937',
    },
    headerSubtitle: {
        fontSize: 14,
        color: '#6b7280',
        marginTop: 4,
    },
    scrollView: {
        flex: 1,
        padding: 16,
    },
    cropCard: {
        backgroundColor: 'white',
        borderRadius: 16,
        padding: 16,
        marginBottom: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 4,
    },
    cropHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    cropLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        flex: 1,
    },
    medal: {
        width: 28,
        height: 28,
        borderRadius: 14,
        justifyContent: 'center',
        alignItems: 'center',
    },
    cropEmoji: {
        fontSize: 40,
    },
    cropName: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1f2937',
    },
    difficulty: {
        fontSize: 12,
        color: '#6b7280',
        marginTop: 2,
    },
    compatibilityBadge: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 12,
    },
    compatibilityText: {
        color: 'white',
        fontSize: 14,
        fontWeight: 'bold',
    },
    features: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
        marginBottom: 16,
    },
    feature: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        backgroundColor: '#f9fafb',
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 8,
    },
    featureText: {
        fontSize: 12,
        color: '#4b5563',
    },
    benefits: {
        backgroundColor: '#f0fdf4',
        padding: 12,
        borderRadius: 12,
        marginBottom: 12,
    },
    benefitsTitle: {
        fontSize: 13,
        fontWeight: '600',
        color: '#16a34a',
        marginBottom: 8,
    },
    benefitItem: {
        fontSize: 12,
        color: '#4b5563',
        marginBottom: 4,
        lineHeight: 18,
    },
    selectButton: {
        backgroundColor: '#16a34a',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        padding: 14,
        borderRadius: 12,
    },
    selectButtonText: {
        color: 'white',
        fontSize: 14,
        fontWeight: 'bold',
    },
});

// ============================================
// ESTILOS MY CROPS SCREEN
// ============================================
export const cropsStyles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f9fafb',
    },
    header: {
        backgroundColor: 'white',
        padding: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#e5e7eb',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#1f2937',
    },
    headerSubtitle: {
        fontSize: 14,
        color: '#6b7280',
        marginTop: 4,
    },
    addButton: {
        backgroundColor: '#16a34a',
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    alertsBar: {
        backgroundColor: 'white',
        padding: 12,
        flexDirection: 'row',
        gap: 8,
        borderBottomWidth: 1,
        borderBottomColor: '#e5e7eb',
    },
    alertBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 12,
    },
    criticalBadge: {
        backgroundColor: '#ef4444',
    },
    warningBadge: {
        backgroundColor: '#f59e0b',
    },
    alertText: {
        color: 'white',
        fontSize: 12,
        fontWeight: '600',
    },
    scrollView: {
        flex: 1,
        padding: 16,
    },
    cropCard: {
        backgroundColor: 'white',
        borderRadius: 16,
        padding: 16,
        marginBottom: 16,
        borderLeftWidth: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 4,
    },
    cropHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    cropLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    cropEmoji: {
        fontSize: 40,
    },
    cropName: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1f2937',
    },
    loteText: {
        fontSize: 13,
        color: '#6b7280',
        marginTop: 2,
    },
    healthBadge: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 8,
        marginBottom: 12,
    },
    healthText: {
        fontSize: 13,
        fontWeight: '600',
        textAlign: 'center',
    },
    waterSection: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 12,
    },
    waterText: {
        fontSize: 13,
        fontWeight: '500',
    },
    progressSection: {
        marginBottom: 12,
    },
    progressHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 6,
    },
    progressLabel: {
        fontSize: 12,
        color: '#6b7280',
    },
    progressValue: {
        fontSize: 12,
        fontWeight: '600',
        color: '#16a34a',
    },
    progressBar: {
        width: '100%',
        height: 8,
        backgroundColor: '#e5e7eb',
        borderRadius: 4,
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        borderRadius: 4,
    },
    dates: {
        gap: 8,
        marginBottom: 12,
    },
    dateItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    dateLabel: {
        fontSize: 12,
        color: '#6b7280',
    },
    dateValue: {
        fontSize: 12,
        color: '#1f2937',
        fontWeight: '500',
    },
    urgentButton: {
        backgroundColor: '#ef4444',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        padding: 14,
        borderRadius: 12,
    },
    urgentButtonText: {
        color: 'white',
        fontSize: 14,
        fontWeight: 'bold',
    },
    warningButton: {
        backgroundColor: 'white',
        borderWidth: 2,
        borderColor: '#f59e0b',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        padding: 14,
        borderRadius: 12,
    },
    warningButtonText: {
        color: '#f59e0b',
        fontSize: 14,
        fontWeight: 'bold',
    },
});

// ============================================
// ESTILOS SETTINGS SCREEN
// ============================================
export const settingsStyles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f9fafb',
    },
    header: {
        backgroundColor: 'white',
        padding: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#e5e7eb',
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#1f2937',
    },
    section: {
        padding: 16,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#1f2937',
        marginBottom: 12,
    },
    settingCard: {
        backgroundColor: 'white',
        borderRadius: 12,
        padding: 16,
        marginBottom: 8,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    settingLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        flex: 1,
    },
    settingInfo: {
        flex: 1,
    },
    settingTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#1f2937',
    },
    settingSubtitle: {
        fontSize: 13,
        color: '#6b7280',
        marginTop: 2,
    },
    logoutCard: {
        borderWidth: 1,
        borderColor: '#fee2e2',
        backgroundColor: '#fef2f2',
    },
    logoutText: {
        color: '#ef4444',
    },
    versionInfo: {
        alignItems: 'center',
        padding: 20,
    },
    versionText: {
        fontSize: 14,
        color: '#9ca3af',
        fontWeight: '600',
    },
    versionSubtext: {
        fontSize: 12,
        color: '#9ca3af',
        marginTop: 4,
    },
});