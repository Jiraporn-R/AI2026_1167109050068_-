document.addEventListener('DOMContentLoaded', () => {

  // --- Feature 1: ระบบเลือกแท็บด้านบน (Top Navigation Tabs) ---
  const tabButtons = document.querySelectorAll('.tab-btn');
  const cvSections = document.querySelectorAll('.cv-section');

  tabButtons.forEach(tab => {
    tab.addEventListener('click', () => {
      tabButtons.forEach(btn => btn.classList.remove('active'));
      tab.classList.add('active');

      const target = tab.getAttribute('data-target');

      cvSections.forEach(section => {
        if (target === 'all' || section.getAttribute('data-section') === target) {
          section.classList.remove('hidden');
        } else {
          section.classList.add('hidden');
        }
      });
    });
  });

  // --- Feature 2 (ส่วนที่ 1): ปุ่ม Print / PDF มุมขวาบน ---
  const printBtn = document.getElementById('printBtn');
  printBtn.addEventListener('click', () => {
    window.print();
  });

  // --- Feature 2 (ส่วนที่ 2): คลิกคัดลอกข้อมูลติดต่อ ---
  const copyItems = document.querySelectorAll('.copy-item');
  const toast = document.getElementById('toast');
  let toastTimeout;

  copyItems.forEach(item => {
    item.addEventListener('click', () => {
      const textToCopy = item.getAttribute('data-copy');
      
      navigator.clipboard.writeText(textToCopy).then(() => {
        toast.textContent = `คัดลอก "${textToCopy}" เรียบร้อยแล้ว`;
        toast.classList.add('show');

        clearTimeout(toastTimeout);
        toastTimeout = setTimeout(() => {
          toast.classList.remove('show');
        }, 2500);
      });
    });
  });

});