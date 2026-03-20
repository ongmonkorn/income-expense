export default function Dashboard({ transactions }) {
  // คำนวณรายรับทั้งหมด: คัดมาเฉพาะรายการที่มี type เป็น 'income' 
  // จากนั้นใช้ reduce บวกเลขแต่ละรายการทบต้นกันไปเรื่อยๆ โดยเริ่มต้นที่ 0
  const income = transactions.filter(t => t.type === 'income').reduce((acc, t) => acc + t.amount, 0);
  
  // คำนวณรายจ่ายทั้งหมด: ทำตรรกะเหมือนกันแต่เปลี่ยน type เป็น 'expense'
  const expense = transactions.filter(t => t.type === 'expense').reduce((acc, t) => acc + t.amount, 0);
  
  // ส่วนของยอดเงินคงเหลือ ได้จากการนำรายรับลบรายจ่าย
  const balance = income - expense;

  return (
    // การตกแต่งสไตล์หลักของกล่อง: ใช้คลาส "glass" ที่ผสมกับกระจกเบลอๆ ในไฟล์ css มาใช้
    <div className="glass rounded-3xl p-6 md:p-8 relative overflow-hidden">
      
      {/* Background decoration elements: จุดแสงเทียมเพื่อให้แผ่นโชว์ดูมีมิติ */}
      {/* แสงสีม่วงคราม (indigo) มุมขวาบน */}
      <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl"></div>
      {/* แสงสีเขียวมรกต (emerald) มุมซ้ายล่าง */}
      <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-64 h-64 bg-emerald-500/20 rounded-full blur-3xl"></div>
      
      {/* โซนที่ 1: สรุปยอดเงินคงเหลือปัจจุบัน */}
      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between mb-8">
        <div>
          <h2 className="text-lg font-medium text-slate-300">ยอดเงินคงเหลือ</h2>
          
          {/* แสดงบิล: ถ้า balance ไม่ติดลบ (>=0) จะให้เป็นสีม่วง indigo-400, ถ้าติดลบจะกลายเป็นสีแดง rose-400 
              คำสั่ง toLocaleString ใช้คอมม่าคั่นตัวเลข และบังคับแสดงทศนิยม 2 ตําแหน่งเพื่อความเป็นระเบียบ (เช่น 0.00)
          */}
          <p className={`text-5xl font-bold mt-1 tracking-tight ${balance >= 0 ? 'text-indigo-400' : 'text-rose-400'}`}>
            ฿{balance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
        </div>
      </div>

      {/* โซนที่ 2: กริดช่องซ้าย-ขวา สำหรับแยกโชว์รวมรายรับกับรวมรายจ่าย */}
      <div className="relative z-10 grid grid-cols-2 gap-4">
        
        {/* กล่องสรุปรวมฝั่งรายรับ (โทนสีเขียว emerald) */}
        <div className="p-5 bg-slate-900/40 rounded-2xl flex items-center space-x-4 border border-slate-700/30">
          <div className="w-12 h-12 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
            {/* ไอคอนรูปลูกศรเฉียงขวาลง แปะไว้ให้ดูมี graphic */}
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
          <div>
            <p className="text-sm font-medium text-slate-400">รายรับรวม</p>
            {/* แสดงค่า income ที่เตรียมมาตั้งแต่ต้นไฟล์ ผนึกกับคอมม่า */}
            <p className="text-xl font-bold text-emerald-400">฿{income.toLocaleString()}</p>
          </div>
        </div>

        {/* กล่องสรุปรวมฝั่งรายจ่าย (โทนสีแดงดอกกุหลาบ rose) */}
        <div className="p-5 bg-slate-900/40 rounded-2xl flex items-center space-x-4 border border-slate-700/30">
          <div className="w-12 h-12 rounded-xl bg-rose-500/20 text-rose-400 flex items-center justify-center">
            {/* ไอคอนลูกศรเฉียงขวาขึ้น */}
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          </div>
          <div>
            <p className="text-sm font-medium text-slate-400">รายจ่ายรวม</p>
            {/* แสดงค่า expense */}
            <p className="text-xl font-bold text-rose-400">฿{expense.toLocaleString()}</p>
          </div>
        </div>
        
      </div>
    </div>
  );
}
