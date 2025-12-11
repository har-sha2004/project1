import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { makePayment } from '../api/services';

export default function PaymentScreen({ route, navigation }) {
    const { customer } = route.params;
    const [amount, setAmount] = useState('');
    const [submitting, setSubmitting] = useState(false);

    const handlePayment = async () => {
        if (!amount || isNaN(amount) || parseFloat(amount) <= 0) {
            Alert.alert('Invalid Amount', 'Please enter a valid amount.');
            return;
        }

        setSubmitting(true);
        try {
            await makePayment(customer.account_number, amount);
            Alert.alert('Success', 'Payment processed successfully', [
                { 
                    text: 'View History', 
                    onPress: () => navigation.navigate('History', { customer }) 
                },
                {
                    text: 'OK',
                    onPress: () => navigation.goBack()
                }
            ]);
        } catch (error) {
            Alert.alert('Error', 'Payment failed. Please try again.');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <View style={styles.iconContainer}>
                    <Text style={styles.iconText}>{customer.name.charAt(0)}</Text>
                </View>
                <Text style={styles.title}>Payment for {customer.name.split(' ')[0]}</Text>
                <Text style={styles.subtitle}>Account: {customer.account_number}</Text>
            </View>

            <View style={styles.card}>
                <View style={styles.billRow}>
                    <Text style={styles.billLabel}>EMI Amount Due</Text>
                    <Text style={styles.billAmount}>${customer.emi_due_amount.toLocaleString()}</Text>
                </View>
                
                <View style={styles.divider} />

                <Text style={styles.inputLabel}>Enter Payment Amount</Text>
                <View style={styles.inputContainer}>
                    <Text style={styles.currencySymbol}>$</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="0.00"
                        keyboardType="numeric"
                        value={amount}
                        onChangeText={setAmount}
                        placeholderTextColor="#bdc3c7"
                    />
                </View>

                <TouchableOpacity 
                    style={[styles.button, submitting && styles.disabled]} 
                    onPress={handlePayment}
                    disabled={submitting}
                    activeOpacity={0.8}
                >
                    <Text style={styles.buttonText}>
                        {submitting ? 'Processing...' : 'Make Payment'}
                    </Text>
                </TouchableOpacity>
            </View>

            <TouchableOpacity 
                style={styles.historyLink} 
                onPress={() => navigation.navigate('History', { customer })}
            >
                <Text style={styles.linkText}>View Payment History</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { 
        flex: 1, 
        backgroundColor: '#f4f6f8' 
    },
    header: {
        backgroundColor: '#2c3e50',
        padding: 24,
        paddingBottom: 48,
        alignItems: 'center',
    },
    iconContainer: {
        width: 60,
        height: 60,
        backgroundColor: 'rgba(255,255,255,0.2)',
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 12,
    },
    iconText: {
        color: 'white',
        fontSize: 28,
        fontWeight: 'bold',
    },
    title: { 
        fontSize: 20, 
        fontWeight: 'bold', 
        color: 'white',
        marginBottom: 4 
    },
    subtitle: { 
        fontSize: 14, 
        color: 'rgba(255,255,255,0.7)' 
    },
    card: { 
        backgroundColor: 'white', 
        marginHorizontal: 20,
        marginTop: -32,
        borderRadius: 16,
        padding: 24,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.1,
        shadowRadius: 20,
        elevation: 8,
    },
    billRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    billLabel: {
        fontSize: 16,
        color: '#7f8c8d',
    },
    billAmount: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#2c3e50',
    },
    divider: {
        height: 1,
        backgroundColor: '#ecf0f1',
        marginVertical: 24,
    },
    inputLabel: {
        fontSize: 14,
        fontWeight: '600',
        color: '#95a5a6',
        marginBottom: 12,
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#ecf0f1',
        borderRadius: 12,
        paddingHorizontal: 16,
        marginBottom: 24,
        backgroundColor: '#f8f9fa',
    },
    currencySymbol: {
        fontSize: 24,
        color: '#2c3e50',
        marginRight: 8,
        fontWeight: '600',
    },
    input: {
        flex: 1,
        paddingVertical: 16,
        fontSize: 24,
        fontWeight: '600',
        color: '#2c3e50',
    },
    button: {
        backgroundColor: '#3498db',
        padding: 18,
        borderRadius: 12,
        alignItems: 'center',
        shadowColor: '#3498db',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 4,
    },
    disabled: { 
        backgroundColor: '#bdc3c7',
        shadowOpacity: 0,
    },
    buttonText: { 
        color: 'white', 
        fontSize: 18, 
        fontWeight: 'bold',
        letterSpacing: 0.5,
    },
    historyLink: { 
        marginTop: 24, 
        alignItems: 'center' 
    },
    linkText: { 
        color: '#3498db', 
        fontSize: 16,
        fontWeight: '600',
    }
});
