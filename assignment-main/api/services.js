// import api from './api';

// Mock Data
const MOCK_CUSTOMERS = [
    {
        _id: '1',
        name: 'John Doe',
        email: 'john@example.com',
        account_number: 'ACC001',
        total_loan: 5000,
        amount_paid: 2000,
        outstanding_amount: 3000,
        emi_due_amount: 500,
        tenure: 12,
        interest_rate: 10
    },
    {
        _id: '2',
        name: 'Jane Smith',
        email: 'jane@example.com',
        account_number: 'ACC002',
        total_loan: 10000,
        amount_paid: 1000,
        outstanding_amount: 9000,
        emi_due_amount: 1000,
        tenure: 24,
        interest_rate: 12
    },
    {
        _id: '3',
        name: 'Bob Johnson',
        email: 'bob@example.com',
        account_number: 'ACC003',
        total_loan: 7500,
        amount_paid: 7500,
        outstanding_amount: 0,
        emi_due_amount: 0,
        tenure: 12,
        interest_rate: 8
    }
];

const MOCK_HISTORY = {
    'ACC001': [
        { _id: 'h1', date: '2023-10-01', amount_paid: 1000 },
        { _id: 'h2', date: '2023-10-15', amount_paid: 1000 }
    ],
    'ACC002': [
        { _id: 'h3', date: '2023-10-05', amount_paid: 500 },
        { _id: 'h4', date: '2023-10-20', amount_paid: 500 }
    ],
    'ACC003': [
        { _id: 'h5', date: '2023-09-01', amount_paid: 7500 }
    ]
};

export const getCustomers = async () => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    return MOCK_CUSTOMERS;
};

export const makePayment = async (account_number, amount_paid) => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log(`Mock Payment: ${amount_paid} for ${account_number}`);
    
    // In a real mock, we might update the behavior, but for now just return success
    return { success: true, message: "Payment successful (Mock)" };
};

export const getPaymentHistory = async (account_number) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return MOCK_HISTORY[account_number] || [];
};
