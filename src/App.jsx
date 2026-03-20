// ไฟล์นี้นำเข้า Hook พื้นฐานของ React
import { useState, useEffect } from 'react';

// นำเข้าคอมโพเนนต์ย่อยต่างๆ ที่เราสร้างแยกไว้ในโฟลเดอร์ components
import Dashboard from './components/Dashboard';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';

function App() {
  // สร้างตัวแปร state ชื่อ transactions เพื่อเก็บรายการรับ-จ่ายทั้งหมด
  // โดยค่าเริ่มต้น จะดึงข้อมูลจาก localStorage มาก่อน (ข้อมูลจากที่เคยกรอกไว้)
  // ถ้ามี ก็แปลงกลับเป็น Array (JSON.parse) แต่ถ้าไม่มี ก็เริ่มที่ Array ว่างๆ []
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('transactions');
    return saved ? JSON.parse(saved) : [];
  });

  // useEffect ทำหน้าที่คอยเฝ้าดู หาก transactions มีการเปลี่ยนแปลงเมื่อไร
  // ก็ให้นำข้อมูลใหม่ไปเซฟทับใน localStorage เพื่อกันข้อมูลหายตอนรีโหลดหน้าจอ
  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);

  // ฟังก์ชันสำหรับเพิ่มรายการใหม่ รับข้อมูล (transaction) เข้ามา 
  // แล้วเอาไปต่ออัปเดต state ตัวใหม่ โดยแทรกไว้ "ด้านหน้าสุด" หน้าข้อมูลเก่า (...transactions)
  const addTransaction = (transaction) => {
    setTransactions([transaction, ...transactions]);
  };

  // ฟังก์ชันลบรายการทิ้งเมื่อกดปุ่มถังขยะ
  // ใช้ filter คัดเฉพาะไอเทมที่ไอดี (id) ไม่ตรงกับที่ส่งมา (ก็คือลบตัวที่ไอดีตรงกันทิ้งไป)
  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  // ส่วนของการแรนเดอร์หน้าเว็บ คลุมด้วย div จัดวางให้อยู่ตรงกลางจอ (flex justify-center)
  return (
    <div className="min-h-screen p-4 md:p-8 flex justify-center">
      
      {/* วางความกว้างสูงสุดอยู่ที่ max-w-3xl และเว้นช่องไฟระหว่างบนกล่อง (space-y-6) */}
      <div className="w-full max-w-3xl space-y-6">
        
        {/* ส่วนหัวของเว็บไซต์ (Header) */}
        <header className="text-center py-8">
          <h1 className="text-4xl font-bold tracking-tight text-white mb-2 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
            บันทึกรายรับ-รายจ่าย
          </h1>
          <p className="text-slate-400">จัดการการเงินของคุณได้อย่างง่ายดาย สวยงาม และเป็นระเบียบ</p>
        </header>

        {/* เนื้อหาหลักของโปรเจกต์ */}
        <main className="space-y-6">
          
          {/* โยนข้อมูล transactions เข้าไปยังคอมโพเนนต์ย่อย Dashboard ให้ไปบวกลบคำนวณเงินกันเอาเองเลยในนั้น */}
          <Dashboard transactions={transactions} />
          
          {/* จัดเลย์เอาต์ระบบริด 5 คอลัมน์ (กรณีจอใหญ่ md:grid-cols-5) */}
          <div className="grid md:grid-cols-5 gap-6">
            
            {/* กล่องซ้าย - ส่วนฟอร์มเพิ่มรายการ ใช้พื้นที่ 2 ใน 5 ส่วน */}
            {/* โยนฟังก์ชัน addTransaction แนบเข้าไปให้ใช้ด้วยตอนเซฟข้อมูลเสร็จ */}
            <div className="md:col-span-2">
              <TransactionForm onAdd={addTransaction} />
            </div>
            
            {/* กล่องขวา - ส่วนแสดงรายการย้อนหลังทั้งหมด ใช้พื้นที่ 3 ใน 5 ส่วน */}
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
