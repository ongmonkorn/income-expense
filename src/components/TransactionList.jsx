import { useEffect, useRef } from 'react';

export default function TransactionList({ transactions, onDelete }) {
  const scrollRef = useRef(null);

  // Auto-scroll to top when a new transaction is added
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [transactions.length]);

  return (
    <div className="glass rounded-3xl p-6 h-full flex flex-col min-h-[400px]">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-lg font-semibold text-slate-100 flex items-center space-x-2">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="text-indigo-400" viewBox="0 0 16 16">
            <path d="M10.854 7.146a.5.5 0 0 1 0 .708l-3 3a.5.5 0 0 1-.708 0l-1.5-1.5a.5.5 0 1 1 .708-.708L7.5 9.793l2.646-2.647a.5.5 0 0 1 .708 0z"/>
            <path d="M3.5 0a2.5 2.5 0 0 0-2.5 2.5V14a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V2.5A2.5 2.5 0 0 0 11.5 0h-8zM2 2.5A1.5 1.5 0 0 1 3.5 1h8A1.5 1.5 0 0 1 13 2.5V14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V2.5z"/>
          </svg>
          <span>ประวัติรายรับ-รายจ่าย</span>
        </h2>
        <span className="text-xs font-medium px-2.5 py-1 bg-slate-800 text-slate-300 rounded-full">
          {transactions.length} รายการ
        </span>
      </div>
      
      {transactions.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-slate-500 space-y-3 pb-8">
          <div className="w-16 h-16 rounded-full bg-slate-900/50 flex items-center justify-center text-slate-600 mb-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <p className="font-medium text-slate-400">ยังไม่มีรายการบันทึก</p>
          <p className="text-sm">เพิ่มรายรับหรือรายจ่ายแรกของคุณเลย!</p>
        </div>
      ) : (
        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto pr-2 space-y-3 pb-2 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-slate-700/50 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-slate-600 transition-colors"
          style={{ maxHeight: '100%' }}
        >
          {transactions.map((t) => (
            <div 
              key={t.id} 
              className="flex items-center justify-between p-4 rounded-2xl bg-slate-900/40 border border-slate-800/80 hover:bg-slate-800/60 hover:border-slate-700/80 transition-all duration-200 group"
            >
              <div className="flex items-center space-x-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${t.type === 'income' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}`}>
                  {t.type === 'income' ? (
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                  ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                    </svg>
                  )}
                </div>
                <div>
                  <p className="text-slate-200 font-medium">{t.note}</p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {new Date(t.date).toLocaleDateString('th-TH', { 
                      day: 'numeric', 
                      month: 'short', 
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <span className={`font-bold ${t.type === 'income' ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {t.type === 'income' ? '+' : '-'}฿{t.amount.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 2 })}
                </span>
                <button 
                  onClick={() => onDelete(t.id)}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-slate-600 hover:bg-rose-500/10 hover:text-rose-400 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-all"
                  title="ลบรายการ"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0V6z"/>
                    <path fillRule="evenodd" d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1v1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4H4.118zM2.5 3V2h11v1h-11z"/>
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
