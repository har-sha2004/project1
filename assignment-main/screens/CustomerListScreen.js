import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { getCustomers } from '../api/services';

export default function CustomerListScreen({ navigation }) {
    const [customers, setCustomers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadCustomers();
    }, []);

    const loadCustomers = async () => {
        try {
            const data = await getCustomers();
            setCustomers(data);
        } catch (error) {
            alert('Failed to load customers');
        } finally {
            setLoading(false);
        }
    };

    const renderItem = ({ item }) => (
        <TouchableOpacity 
            style={styles.card}
            onPress={() => navigation.navigate('Payment', { customer: item })}
            activeOpacity={0.7}
        >
            <View style={styles.cardHeader}>
                <View>
                    <Text style={styles.name}>{item.name}</Text>
                    <Text style={styles.account}>Acct: {item.account_number}</Text>
                </View>
                <View style={styles.badge}>
                    <Text style={styles.badgeText}>Active</Text>
                </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.detailsGrid}>
                <View style={styles.detailItem}>
                    <Text style={styles.detailLabel}>Total Loan</Text>
                    <Text style={styles.detailValue}>${item.total_loan.toLocaleString()}</Text>
                </View>
                <View style={styles.detailItem}>
                    <Text style={styles.detailLabel}>EMI Due</Text>
                    <Text style={[styles.detailValue, { color: '#e74c3c' }]}>${item.emi_due_amount.toLocaleString()}</Text>
                </View>
                <View style={styles.detailItem}>
                    <Text style={styles.detailLabel}>Tenure</Text>
                    <Text style={styles.detailValue}>{item.tenure}m</Text>
                </View>
                <View style={styles.detailItem}>
                    <Text style={styles.detailLabel}>Rate</Text>
                    <Text style={styles.detailValue}>{item.interest_rate}%</Text>
                </View>
            </View>
        </TouchableOpacity>
    );

    if (loading) return <ActivityIndicator size="large" color="#2c3e50" style={styles.center} />;

    return (
        <View style={styles.container}>
            <FlatList
                data={customers}
                keyExtractor={item => item.account_number}
                renderItem={renderItem}
                contentContainerStyle={styles.list}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { 
        flex: 1, 
        backgroundColor: '#f4f6f8' 
    },
    center: { 
        flex: 1, 
        justifyContent: 'center', 
        alignItems: 'center' 
    },
    list: { 
        padding: 16 
    },
    card: {
        backgroundColor: 'white',
        borderRadius: 12,
        marginBottom: 16,
        padding: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 4,
        borderWidth: 1,
        borderColor: '#e1e4e8',
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 12,
    },
    name: { 
        fontSize: 18, 
        fontWeight: '700', 
        color: '#2c3e50',
        marginBottom: 4 
    },
    account: { 
        fontSize: 14, 
        color: '#7f8c8d' 
    },
    badge: {
        backgroundColor: '#e8f8f5',
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#2ecc71',
    },
    badgeText: {
        color: '#2ecc71',
        fontSize: 12,
        fontWeight: '600',
    },
    divider: {
        height: 1,
        backgroundColor: '#ecf0f1',
        marginVertical: 12,
    },
    detailsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    detailItem: {
        width: '48%',
        marginBottom: 12,
    },
    detailLabel: {
        fontSize: 12,
        color: '#95a5a6',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
        marginBottom: 4,
    },
    detailValue: {
        fontSize: 16,
        fontWeight: '600',
        color: '#34495e',
    },
});
