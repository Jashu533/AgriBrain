
import React, { useState } from 'react';
import { Expense, UITranslations } from '../../types';
import useLocalStorage from '../../hooks/useLocalStorage';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

interface BudgetModalProps {
    onClose: () => void;
    translations: UITranslations;
}

const BudgetModal: React.FC<BudgetModalProps> = ({ onClose, translations }) => {
    const [expenses, setExpenses] = useLocalStorage<Expense[]>('farmer-budget', []);
    const [isEditing, setIsEditing] = useState<string | null>(null);
    const [currentEntry, setCurrentEntry] = useState<Omit<Expense, 'id'>>({
        type: 'expense',
        category: '',
        amount: 0,
        date: new Date().toISOString().split('T')[0],
    });
    const [pieType, setPieType] = useState<'budget' | 'expense' | 'balance'>('expense');

    const handleAddOrUpdate = () => {
        if (!currentEntry.category || currentEntry.amount <= 0) {
            alert('Please fill in all fields.');
            return;
        }

        if (isEditing) {
            setExpenses(expenses.map(exp => exp.id === isEditing ? { ...currentEntry, id: isEditing } : exp));
            setIsEditing(null);
        } else {
            setExpenses([...expenses, { ...currentEntry, id: new Date().toISOString() }]);
        }

        setCurrentEntry({
            type: 'expense',
            category: '',
            amount: 0,
            date: new Date().toISOString().split('T')[0],
        });
    };

    const handleEdit = (expense: Expense) => {
        setIsEditing(expense.id);
        setCurrentEntry(expense);
    };

    const handleDelete = (id: string) => {
        if (window.confirm(translations.deleteConfirm)) {
            setExpenses(expenses.filter(exp => exp.id !== id));
        }
    };

    const handleCancelEdit = () => {
        setIsEditing(null);
        setCurrentEntry({
            type: 'expense',
            category: '',
            amount: 0,
            date: new Date().toISOString().split('T')[0],
        });
    }

    const totalBudget = expenses.filter(e => e.type === 'budget').reduce((acc, curr) => acc + curr.amount, 0);
    const totalExpense = expenses.filter(e => e.type === 'expense').reduce((acc, curr) => acc + curr.amount, 0);
    const totalBalanceAdj = expenses.filter(e => e.type === 'balance').reduce((acc, curr) => acc + curr.amount, 0);
    const balance = totalBudget - totalExpense + totalBalanceAdj;

    const pieData = expenses.filter(e => e.type === pieType).map((exp, index) => ({
        category: exp.category,
        amount: exp.amount,
        fill: ['#FF8042', '#FFBB28', '#00C49F', '#0088FE', '#8884d8', '#82ca9d', '#ffc658', '#ff7c7c', '#00ff88', '#ff6b6b'][index % 10]
    }));


    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl animate-fade-in-up">
                <div className="p-6 border-b">
                    <h2 className="text-2xl font-bold text-green-800">{translations.budgetTracker}</h2>
                </div>

                <div className="p-6 grid md:grid-cols-4 gap-6">
                    {/* Form */}
                    <div className="md:col-span-1 bg-gray-50 p-4 rounded-lg">
                        <h3 className="text-lg font-semibold mb-4">{isEditing ? translations.edit : translations.addTransaction}</h3>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">{translations.type}</label>
                                <select value={currentEntry.type} onChange={e => setCurrentEntry({ ...currentEntry, type: e.target.value as 'budget' | 'expense' | 'balance' })} className="mt-1 block w-full p-2 border border-gray-300 rounded-md">
                                    <option value="budget">{translations.profit}</option>
                                    <option value="expense">{translations.loss}</option>
                                    <option value="balance">{translations.balance}</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">{translations.category}</label>
                                <input type="text" value={currentEntry.category} onChange={e => setCurrentEntry({ ...currentEntry, category: e.target.value })} placeholder="e.g., Seeds, Fertilizer" className="mt-1 block w-full p-2 border border-gray-300 rounded-md" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">{translations.amount}</label>
                                <input type="number" value={currentEntry.amount} onChange={e => setCurrentEntry({ ...currentEntry, amount: parseFloat(e.target.value) || 0 })} className="mt-1 block w-full p-2 border border-gray-300 rounded-md" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">{translations.date}</label>
                                <input type="date" value={currentEntry.date} onChange={e => setCurrentEntry({ ...currentEntry, date: e.target.value })} className="mt-1 block w-full p-2 border border-gray-300 rounded-md" />
                            </div>
                            <div className="flex space-x-2">
                                <button onClick={handleAddOrUpdate} className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">{isEditing ? translations.save : translations.add}</button>
                                {isEditing && <button onClick={handleCancelEdit} className="px-4 py-2 bg-gray-300 text-gray-800 rounded-lg hover:bg-gray-400">{translations.cancel}</button>}
                            </div>
                        </div>
                    </div>

                    {/* Table */}
                    <div className="md:col-span-2 max-h-[50vh] overflow-y-auto">
                        <div className="mb-4">
                            <label className="block text-sm font-medium text-gray-700">View Pie Chart for:</label>
                            <select value={pieType} onChange={e => setPieType(e.target.value as 'budget' | 'expense' | 'balance')} className="mt-1 block w-full p-2 border border-gray-300 rounded-md">
                                <option value="budget">Budget</option>
                                <option value="expense">Expense</option>
                                <option value="balance">Balance</option>
                            </select>
                        </div>
                        {pieData.length > 0 && (
                            <div className="mb-4">
                                <h3 className="text-lg font-semibold mb-2">{pieType.charAt(0).toUpperCase() + pieType.slice(1)} Breakdown</h3>
                                <ResponsiveContainer width="100%" height={200}>
                                    <PieChart>
                                        <Pie 
                                            data={pieData} 
                                            dataKey="amount" 
                                            nameKey="category" 
                                            cx="50%" 
                                            cy="50%" 
                                            outerRadius={60} 
                                            innerRadius={20}
                                            fill="#8884d8" 
                                            label={({ category, amount }) => `${category}: ₹${amount.toFixed(0)}`}
                                        >
                                            {pieData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={entry.fill} />
                                            ))}
                                        </Pie>
                                        <Tooltip 
                                            content={({ active, payload }) => {
                                                if (active && payload && payload.length) {
                                                    const data = payload[0];
                                                    return (
                                                        <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
                                                            <p className="font-semibold text-gray-800">{data.name}</p>
                                                            <p className="text-green-600 font-bold">₹{data.value.toFixed(2)}</p>
                                                            <p className="text-xs text-gray-500">
                                                                {pieType.charAt(0).toUpperCase() + pieType.slice(1)} Category
                                                            </p>
                                                        </div>
                                                    );
                                                }
                                                return null;
                                            }}
                                        />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>
                        )}
                        <div className="grid grid-cols-3 gap-4 mb-4 text-center">
                            <div className="bg-green-100 p-3 rounded-lg"><h4 className="font-semibold text-green-800">{translations.profit}</h4><p className="text-xl font-bold text-green-900">₹{totalBudget.toFixed(2)}</p></div>
                            <div className="bg-red-100 p-3 rounded-lg"><h4 className="font-semibold text-red-800">{translations.loss}</h4><p className="text-xl font-bold text-red-900">₹{totalExpense.toFixed(2)}</p></div>
                            <div className={`${balance >= 0 ? 'bg-blue-100' : 'bg-yellow-100'} p-3 rounded-lg`}><h4 className={`font-semibold ${balance >= 0 ? 'text-blue-800' : 'text-yellow-800'}`}>Balance</h4><p className={`text-xl font-bold ${balance >= 0 ? 'text-blue-900' : 'text-yellow-900'}`}>₹{balance.toFixed(2)}</p></div>
                        </div>
                        <table className="w-full text-left">
                            <thead className="bg-gray-100 sticky top-0">
                                <tr>
                                    <th className="p-3 font-semibold text-gray-700">{translations.date}</th>
                                    <th className="p-3 font-semibold text-gray-700">{translations.category}</th>
                                    <th className="p-3 font-semibold text-gray-700">{translations.amount}</th>
                                    <th className="p-3 font-semibold text-gray-700">{translations.actions}</th>
                                </tr>
                            </thead>
                            <tbody>
                                {expenses.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).map(exp => (
                                    <tr key={exp.id} className="border-b hover:bg-gray-50">
                                        <td className="p-3">{exp.date}</td>
                                        <td className="p-3">{exp.category}</td>
                                        <td className={`p-3 font-medium ${exp.type === 'budget' ? 'text-green-600' : exp.type === 'expense' ? 'text-red-600' : 'text-blue-600'}`}>₹{exp.amount.toFixed(2)}</td>
                                        <td className="p-3 space-x-2">
                                            <button onClick={() => handleEdit(exp)} className="text-blue-600 hover:underline text-sm">{translations.edit}</button>
                                            <button onClick={() => handleDelete(exp.id)} className="text-red-600 hover:underline text-sm">{translations.delete}</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        {expenses.length === 0 && <p className="text-center text-gray-500 mt-8">{translations.addTransaction} to get started.</p>}
                    </div>

                    {/* Financial Overview Pie Chart */}
                    <div className="md:col-span-1 bg-gray-50 p-4 rounded-lg">
                        <h3 className="text-lg font-semibold mb-4">Financial Overview</h3>
                        {(() => {
                            // Create balance vs expenses overview
                            const budgetTotal = expenses.filter(e => e.type === 'budget').reduce((acc, curr) => acc + curr.amount, 0);
                            const expenseTotal = expenses.filter(e => e.type === 'expense').reduce((acc, curr) => acc + curr.amount, 0);
                            const balance = budgetTotal - expenseTotal;
                            
                            const financialOverviewData = [
                                {
                                    name: 'Balance',
                                    value: balance,
                                    fill: balance >= 0 ? '#00C49F' : '#FF8042'
                                },
                                {
                                    name: 'Expenses',
                                    value: expenseTotal,
                                    fill: '#FF8042'
                                }
                            ];

                            // Custom tooltip component
                            const CustomTooltip = ({ active, payload }: any) => {
                                if (active && payload && payload.length) {
                                    const data = payload[0];
                                    return (
                                        <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
                                            <p className="font-semibold text-gray-800">{data.name}</p>
                                            <p className="text-green-600 font-bold">₹{data.value.toFixed(2)}</p>
                                            <p className="text-xs text-gray-500">
                                                {data.name === 'Balance' ? 'Available Balance' : 'Total Spent'}
                                            </p>
                                        </div>
                                    );
                                }
                                return null;
                            };

                            return (budgetTotal > 0 || expenseTotal > 0) ? (
                                <div>
                                    <ResponsiveContainer width="100%" height={200}>
                                        <PieChart>
                                            <Pie 
                                                data={financialOverviewData} 
                                                dataKey="value" 
                                                nameKey="name" 
                                                cx="50%" 
                                                cy="50%" 
                                                outerRadius={60} 
                                                innerRadius={20}
                                                label={({ name, value }) => `${name}: ₹${value.toFixed(0)}`}
                                            >
                                                {financialOverviewData.map((entry, index) => (
                                                    <Cell key={`cell-${index}`} fill={entry.fill} />
                                                ))}
                                            </Pie>
                                            <Tooltip content={<CustomTooltip />} />
                                        </PieChart>
                                    </ResponsiveContainer>
                                    <div className="mt-2 text-xs text-gray-600">
                                        <div className="flex items-center mb-1">
                                            <div className={`w-3 h-3 rounded-full mr-2 ${balance >= 0 ? 'bg-green-400' : 'bg-red-400'}`}></div>
                                            <span>Balance: ₹{balance.toFixed(2)}</span>
                                        </div>
                                        <div className="flex items-center mb-1">
                                            <div className="w-3 h-3 bg-red-400 rounded-full mr-2"></div>
                                            <span>Expenses: ₹{expenseTotal.toFixed(2)}</span>
                                        </div>
                                        <div className="flex items-center">
                                            <div className="w-3 h-3 bg-blue-400 rounded-full mr-2"></div>
                                            <span>Budget: ₹{budgetTotal.toFixed(2)}</span>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <p className="text-gray-500">No financial data available.</p>
                            );
                        })()}
                    </div>
                </div>

                <div className="p-4 bg-gray-50 text-right rounded-b-lg">
                    <button onClick={onClose} className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition">
                        {translations.close}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default BudgetModal;
