import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { getPaymentHistory } from '../api/services';

export default function HistoryScreen({ route }) {
    const { customer } = route.params;
    const [history, setHistory] = useState([]);

    useEffect(() => {
        loadHistory();
    }, []);

    const loadHistory = async () => {
        try {
            const data = await getPaymentHistory(customer.account_number);
            setHistory(data);
        } catch (error) {
            console.log(error);
        }
    };

    const renderItem = ({ item }) => (
        <View style={styles.card}>
            <View style={styles.cardLeft}>
                <View style={styles.iconBox}>
                    <Text style={styles.icon}>$</Text>
                </View>
                <View>
                    <Text style={styles.amount}>${item.amount_paid.toLocaleString()}</Text>
                    <Text style={styles.date}>{new Date(item.payment_date).toLocaleDateString(undefined, {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric'
                    })}</Text>
                </View>
            </View>
            <View style={styles.statusBadge}>
                <Text style={styles.statusText}>Success</Text>
            </View>
        </View>
    );

    return (
        <View style={styles.container}>
            <Text style={styles.header}>Transactions</Text>
            <Text style={styles.subHeader}>Account: {customer.account_number}</Text>
            <FlatList
                data={history}
                keyExtractor={item => item.payment_id.toString()}
                renderItem={renderItem}
                ListEmptyComponent={<Text style={styles.empty}>No payments yet</Text>} 
                contentContainerStyle={styles.list}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { 
        flex: 1, 
        backgroundColor: '#f4f6f8',
        paddingTop: 20,
    },
    header: { 
        fontSize: 28, 
        fontWeight: 'bold', 
        color: '#2c3e50',
        paddingHorizontal: 20,
    },
    subHeader: {
        fontSize: 16,
        color: '#7f8c8d',
        paddingHorizontal: 20,
        marginBottom: 20,
    },
    list: {
        paddingHorizontal: 20,
        paddingBottom: 20,
    },
    card: {
        backgroundColor: 'white',
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    cardLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    iconBox: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: '#e8f8f5',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    icon: {
        fontSize: 20,
        color: '#2ecc71',
        fontWeight: 'bold',
    },
    amount: { 
        fontSize: 18, 
        fontWeight: 'bold',
        color: '#2c3e50',
    },
    date: { 
        fontSize: 14,
        color: '#95a5a6', 
        marginTop: 2,
    },
    statusBadge: {
        backgroundColor: '#e8f8f5',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 8,
    },
    statusText: { 
        color: '#2ecc71', 
        fontSize: 12,
        fontWeight: '600',
    },
    empty: { 
        textAlign: 'center', 
        marginTop: 40, 
        color: '#95a5a6',
        fontSize: 16,
    }
});
