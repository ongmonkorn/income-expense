// นำเข้าเครื่องมือที่ชื่อ useState สำหรับจัดการตัวแปรข้อมูลที่เวลาเปลี่ยนหน้าเว็บจะต้องถูกวาดใหม่
import { useState } from 'react';

// ประกาศสร้างคอมโพเนนต์ TransactionForm 
// รับ onAdd ที่แนบมาจากบรรทัด 56 ของ App.jsx มาใช้เป็นฟังก์ชันข้างใน 
export default function TransactionForm({ onAdd }) {
  
  // state หลัก 3 ตัว ควบคุมแบบฟอร์ม: ชนิดการจ่าย, ยอดเงิน, ข้อความคอมเมนต์ตามลำดับ
  const [type, setType] = useState('expense'); // ให้เริ่มหน้ามาด้วยเป็นสถานะ 'รายจ่าย' ก่อนเสมอ
  const [amount, setAmount] = useState('');    // ค่าเริ่มต้นของช่องใส่เงินคือว่างๆ
  const [note, setNote] = useState('');        // กล่องโน้ตประวัติ ค่าเริ่มต้นคือว่างตึ๊บ

  // เมื่อผู้ใช้งานกดปุ่มบันทึก (หรือกด Enterprise Enter ใส่ตัวฟอร์ม) ระบบจะเรียกใช้ฟังก์ชัน handleSubmit
  const handleSubmit = (e) => {
    // ต้องกันไม่ให้เว็บบราวเซอร์กดรีโหลดข้ามช่อง (พฤติกรรมดั้งเดิมของ form)
    e.preventDefault(); 
    
    // ดักไว้ก่อน: ถ้าไม่มีช่องยอดเงิน (amount), หรือเงินไม่ใช่ตัวเลขแท้ร้อยเปอร์เซนต์, หรือจำนวนเงินติดลบ ให้หยุดเบรกแค่นี้
    if (!amount || isNaN(amount) || amount <= 0) return;
    
    // ถ้าข้อมูลกรอกมาครบ ให้ส่งข้อมูล Object รวมเป็นก้อนเข้าไปในฟังก์ชัน onAdd
    onAdd({
      id: Date.now().toString(), // สุ่มรหัสมั่วขึ้นมาจากตัวเลขเสี้ยววินาทีเพื่อสร้างบัตรประชาชนไม่ให้ซ้ำกัน
      type, // นำยอดประเภท (income, expense) ยัดเข้าไปด้วยเช่นกัน 
      amount: parseFloat(amount),// แปรงข้อความสตริงที่เราพิมพ์ให้เป็นทศนิยมเพื่อคำนวณเงินง่ายขึ้น
      
      // ส่วนของข้อความ. ถ้าคนลืมกรอก (note.trim() กลายเป็นค่าว่าง) จะใส่ประโยคอัตโนมัติทดแทนไปให้
      note: note.trim() || (type === 'income' ? 'รับเงินเข้า' : 'จ่ายเงินออก'), 
      
      date: new Date().toISOString() // ลงชื่อปั๊มวันและเวลาที่เป็นฟอร์แมตมาตรฐานเก็บไว้
    });
    
    // เมื่อกดเซฟเข้าระบบเสร็จแล้ว ก็ต้องทำความสะอาดกล่องพิมพ์ 2 ช่องให้กลับกลายเป็นว่างๆ ให้กรอกใหม่
    setAmount('');
    setNote('');
  };

  return (
    <div className="glass rounded-3xl p-6 relative">
      <h2 className="text-lg font-semibold mb-5 text-slate-100 flex items-center space-x-2">
        {/* ไอคอนกระดานฟอร์มเล็กๆ ข้างหูหัวข้อเพื่อความสวยงาม */}
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="text-indigo-400" viewBox="0 0 16 16">
          <path d="M14 1a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1h12zM2 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2H2z"/>
          <path d="M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4z"/>
        </svg>
        <span>เพิ่มรายการ</span>
      </h2>
      
      {/* แท็ก <form> เป็นส่วนคลุมเอาไว้ สั่งว่าถ้ากดยืนยัน (Submit) ให้กระโดดไปตามเรียก handleSubmit ทันที */}
      <form onSubmit={handleSubmit} className="space-y-5">
        
        {/* --- โซน 1: กล่มปุ่มสวิตซ์รายรับรายจ่าย --- */}
        <div className="grid grid-cols-2 gap-2 p-1 bg-slate-900/60 rounded-xl">
          {/* ปุ่ม รายจ่าย */}
          <button
            type="button" // สั่งเป็น button ป้องกันการที่เผลอกดนี่แล้วเด้งบันทึก 
            onClick={() => setType('expense')} // พอโดนจิ้มระบบจำไว้ว่านี่เปลี่ยนเป็นจ่าย
            // เช็คว่าถ้าตอนนี้เลือกตัวนี้อยู่ (type === 'expense') ก็ให้สว่างวาบเป็นสีแดงกะว่ากดแล้วได้ แต่ถ้าไม่ก็มืดๆไว้เฉยๆ
            className={`py-2 rounded-lg transition-all duration-300 text-sm font-semibold flex items-center justify-center space-x-1 ${type === 'expense' ? 'bg-rose-500/20 text-rose-400 shadow-[0_0_15px_rgba(244,63,94,0.2)]' : 'text-slate-400 hover:text-slate-200'}`}
          >
            <span>รายจ่าย</span>
          </button>
          
          {/* ปุ่ม รายรับ */}
          <button
            type="button"
            onClick={() => setType('income')}
            className={`py-2 rounded-lg transition-all duration-300 text-sm font-semibold flex items-center justify-center space-x-1 ${type === 'income' ? 'bg-emerald-500/20 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.2)]' : 'text-slate-400 hover:text-slate-200'}`}
          >
            <span>รายรับ</span>
          </button>
        </div>

        {/* --- โซน 2: กล่องกรอกจำนวนเงิน (จำนวนเงินบาทตกแต่งโลโก้สกุล ฿ ให้ติดซ้าย) --- */}
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1.5 ml-1">จำนวนเงิน</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <span className="text-slate-400 font-medium">฿</span>
            </div>
            <input 
              type="number" // รัดตัวเลขให้คนบนมือถือกดแล้วพิมพ์แต่แป้นคีย์บอร์ดเลข
              value={amount}   // ให้ข้อมูลตรงนี้เชื่อมกับตัวแปร state
              onChange={(e) => setAmount(e.target.value)} // เมื่อพิมพ์ ระบบจะรีแพลนข้อมูลและไปเก็บใน amount อัตโนมัติ
              className="w-full bg-slate-900/60 border border-slate-700/50 rounded-xl pl-10 pr-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all font-medium"
              placeholder="0.00" // ข้อความตัวเลขลางๆ บอกใบ้
              required // แปะนี่เพื่อให้เบราว์เซอร์ล๊อคดักว่าถ้าไม่เขียนกล่องนี้ ห้ามกดพุ่งไป (Submit form)
            />
          </div>
        </div>

        {/* --- โซน 3: กล่องคอมเมนต์รายละเอียดอธิบายว่าจ่ายเงินทอนค่าอะไรบ้าง --- */}
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1.5 ml-1">บันทึกรายละเอียด</label>
          <input 
            type="text" 
            value={note}
            onChange={(e) => setNote(e.target.value)}
            className="w-full bg-slate-900/60 border border-slate-700/50 rounded-xl px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all"
            placeholder="เช่น ค่ารถ, เงินเดือน"
          />
        </div>

        {/* --- โซน 4: ปุ่มบันทึกข้อมูลทิ้งไว้ล่างสุด --- */}
        <button 
          type="submit" // ตัวนี้จะเชื่อมตรงเข้า handleSubmit ทันที 
          className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold py-3 rounded-xl shadow-lg shadow-indigo-500/25 active:scale-95 transition-all duration-200"
        >
          บันทึกข้อมูล
        </button>
      </form>
    </div>
  );
}
