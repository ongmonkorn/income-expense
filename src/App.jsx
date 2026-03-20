import { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';

function App() {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('transactions');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (transaction) => {
    setTransactions([transaction, ...transactions]);
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  return (
    <div className="min-h-screen p-4 md:p-8 flex justify-center">
      <div className="w-full max-w-3xl space-y-6">
        <header className="text-center py-8">
          <h1 className="text-4xl font-bold tracking-tight text-white mb-2 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
            บันทึกรายรับ-รายจ่าย
          </h1>
          <p className="text-slate-400">จัดการการเงินของคุณได้อย่างง่ายดาย สวยงาม และเป็นระเบียบ</p>
        </header>

        <main className="space-y-6">
          <Dashboard transactions={transactions} />
          
          <div className="grid md:grid-cols-5 gap-6">
            <div className="md:col-span-2">
              <TransactionForm onAdd={addTransaction} />
            </div>
            <div className="md:col-span-3">
              <TransactionList 
                transactions={transactions} 
                onDelete={deleteTransaction} 
              />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
