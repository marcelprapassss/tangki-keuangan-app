import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Droplets, Wallet, TrendingDown, AlertCircle, Waves } from 'lucide-react';

const App = () => {
  // State untuk data keuangan
  const [income, setIncome] = useState(5000000); // Default gaji 5 juta
  const [expenses, setExpenses] = useState([]);
  const [newExpenseName, setNewExpenseName] = useState('');
  const [newExpenseAmount, setNewExpenseAmount] = useState('');

  // Perhitungan Keuangan
  const totalExpenses = expenses.reduce((acc, curr) => acc + curr.amount, 0);
  const remainingBalance = income - totalExpenses;
  
  // Perhitungan Persentase Air (Clamp antara 0 dan 100)
  const waterLevel = Math.max(0, Math.min(100, (remainingBalance / income) * 100));

  // Format Rupiah
  const formatRupiah = (number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(number);
  };

  // Tambah Pengeluaran
  const handleAddExpense = (e) => {
    e.preventDefault();
    if (!newExpenseName || !newExpenseAmount) return;

    const expense = {
      id: Date.now(),
      name: newExpenseName,
      amount: parseFloat(newExpenseAmount),
      date: new Date().toLocaleDateString('id-ID'),
    };

    setExpenses([expense, ...expenses]);
    setNewExpenseName('');
    setNewExpenseAmount('');
  };

  // Hapus Pengeluaran
  const handleDeleteExpense = (id) => {
    setExpenses(expenses.filter((exp) => exp.id !== id));
  };

  // Tentukan warna air berdasarkan level
  const getWaterColor = () => {
    if (waterLevel > 50) return 'from-cyan-400 to-blue-500'; // Aman
    if (waterLevel > 20) return 'from-yellow-400 to-orange-500'; // Waspada
    return 'from-red-400 to-red-600'; // Kritis
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <header className="mb-8 text-center md:text-left">
          <h1 className="text-3xl font-bold text-slate-900 flex items-center justify-center md:justify-start gap-2">
            <Droplets className="text-blue-500" />
            Tangki Keuangan
          </h1>
          <p className="text-slate-500 mt-1">Visualisasikan aliran uang Anda seperti air.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* KOLOM KIRI: Input & List (5 Columns) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Kartu Input Gaji */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <label className="block text-sm font-medium text-slate-500 mb-2 flex items-center gap-2">
                <Wallet size={16} />
                Total Pemasukan (Kapasitas Tangki)
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-semibold">Rp</span>
                <input
                  type="number"
                  value={income}
                  onChange={(e) => setIncome(parseFloat(e.target.value) || 0)}
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none font-bold text-lg text-slate-700 transition-all"
                />
              </div>
            </div>

            {/* Kartu Input Pengeluaran */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
                <TrendingDown size={18} className="text-red-500" />
                Catat Pengeluaran (Kuras Air)
              </h3>
              <form onSubmit={handleAddExpense} className="space-y-4">
                <div>
                  <input
                    type="text"
                    placeholder="Nama Pengeluaran"
                    value={newExpenseName}
                    onChange={(e) => setNewExpenseName(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-red-400 focus:outline-none"
                  />
                </div>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-semibold">Rp</span>
                    <input
                      type="number"
                      placeholder="0"
                      value={newExpenseAmount}
                      onChange={(e) => setNewExpenseAmount(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-red-400 focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="bg-slate-900 hover:bg-slate-800 text-white px-6 py-3 rounded-xl font-medium transition-colors flex items-center justify-center"
                  >
                    <Plus size={20} />
                  </button>
                </div>
              </form>
            </div>

            {/* List Pengeluaran */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 max-h-[400px] overflow-y-auto">
              <h3 className="font-semibold text-slate-800 mb-4 text-sm uppercase tracking-wider text-slate-400">Riwayat Kebocoran</h3>
              {expenses.length === 0 ? (
                <div className="text-center py-8 text-slate-400 italic">
                  Belum ada air yang terpakai.
                </div>
              ) : (
                <div className="space-y-3">
                  {expenses.map((expense) => (
                    <div key={expense.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl group hover:bg-red-50 transition-colors border border-transparent hover:border-red-100">
                      <div>
                        <p className="font-medium text-slate-700">{expense.name}</p>
                        <p className="text-xs text-slate-400">{expense.date}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-bold text-red-500">-{formatRupiah(expense.amount)}</span>
                        <button
                          onClick={() => handleDeleteExpense(expense.id)}
                          className="text-slate-300 hover:text-red-500 transition-colors p-1"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* KOLOM KANAN: Visualisasi Tangki (7 Columns) */}
          <div className="lg:col-span-7 flex flex-col h-full">
            <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 flex-1 relative overflow-hidden flex flex-col items-center justify-center min-h-[500px]">
              
              {/* Statistik Absolut di Atas */}
              <div className="absolute top-6 left-6 right-6 flex justify-between z-20">
                <div>
                   <p className="text-slate-400 text-sm font-medium uppercase tracking-wide">Sisa Saldo</p>
                   <h2 className={`text-3xl font-bold ${waterLevel < 20 ? 'text-red-600' : 'text-slate-800'}`}>
                     {formatRupiah(remainingBalance)}
                   </h2>
                </div>
                <div className="text-right">
                   <p className="text-slate-400 text-sm font-medium uppercase tracking-wide">Terpakai</p>
                   <h2 className="text-2xl font-bold text-red-500">
                     {formatRupiah(totalExpenses)}
                   </h2>
                </div>
              </div>

              {/* TANGKI AIR VISUAL */}
              <div className="relative w-64 md:w-80 h-96 border-4 border-slate-200 rounded-[2rem] bg-slate-50 overflow-hidden shadow-inner z-10 mt-12">
                
                {/* Garis Ukur */}
                <div className="absolute right-0 top-0 bottom-0 w-full h-full flex flex-col justify-between py-4 px-2 z-20 pointer-events-none opacity-30">
                   {[100, 75, 50, 25, 0].map((mark) => (
                     <div key={mark} className="w-full border-t border-slate-400 flex justify-end">
                       <span className="text-[10px] pr-1">{mark}%</span>
                     </div>
                   ))}
                </div>

                {/* Air */}
                <div 
                  className={`absolute bottom-0 w-full transition-all duration-1000 ease-in-out bg-gradient-to-t ${getWaterColor()} opacity-90`}
                  style={{ height: `${waterLevel}%` }}
                >
                   {/* Efek Gelombang CSS sederhana */}
                   <div className="absolute w-[200%] h-10 bg-white opacity-20 top-0 animate-wave rounded-[100%]"></div>
                   
                   {/* Gelembung (Hiasan) */}
                   {waterLevel > 10 && (
                     <>
                        <div className="absolute bottom-4 left-1/4 w-3 h-3 bg-white rounded-full opacity-30 animate-bounce delay-75"></div>
                        <div className="absolute bottom-10 left-1/2 w-2 h-2 bg-white rounded-full opacity-40 animate-bounce delay-300"></div>
                        <div className="absolute bottom-6 right-1/3 w-4 h-4 bg-white rounded-full opacity-20 animate-bounce delay-700"></div>
                     </>
                   )}
                </div>

                {/* Pesan Status di tengah Tangki */}
                {waterLevel === 0 && (
                  <div className="absolute inset-0 flex items-center justify-center bg-red-50/50 z-30 backdrop-blur-[1px]">
                     <div className="bg-white px-4 py-2 rounded-lg shadow-lg flex items-center gap-2 text-red-600 font-bold border border-red-100">
                        <AlertCircle size={20} />
                        Tangki Kosong!
                     </div>
                  </div>
                )}
              </div>

              {/* Keterangan Bawah */}
              <div className="mt-8 z-20 text-center">
                 <p className="text-slate-500 mb-2">Status Volume Air</p>
                 <div className="inline-flex bg-slate-100 rounded-full p-1">
                    <div className="px-4 py-1 rounded-full text-sm font-medium bg-white shadow-sm text-slate-700">
                       {waterLevel.toFixed(1)}% Terisi
                    </div>
                 </div>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Custom Keyframes for Wave (Inline Style for simplicity in single file) */}
      <style>{`
        @keyframes wave {
          0% { transform: translateX(-50%) translateY(0); }
          50% { transform: translateX(0%) translateY(-5px); }
          100% { transform: translateX(-50%) translateY(0); }
        }
        .animate-wave {
          animation: wave 4s infinite linear;
        }
      `}</style>
    </div>
  );
};

export default App;