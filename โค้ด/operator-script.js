// JS สำหรับหน้า operator-dashboard.html
document.addEventListener('DOMContentLoaded', () => {
    const dateElement = document.getElementById('currentDate');
    const saveButton = document.getElementById('saveButton');
    const timeInput = document.getElementById('openingTime');

    function updateCurrentDate() {
        const now = new Date();
        const day = String(now.getDate()).padStart(2, '0');
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const year = now.getFullYear();
        dateElement.textContent = `${day} / ${month} / ${year}`;
    }

    updateCurrentDate();
    timeInput.value = '00:00:00'; 

    saveButton.addEventListener('click', () => {
        const selectedTime = timeInput.value;

        if (selectedTime) {
            alert(`✅ บันทึกระยะเวลาการเปิดเรียบร้อยแล้วเป็น ${selectedTime} \n\nสมาชิกและนักกีฬาสามารถเข้าสู่ระบบได้แล้ว`);
            // จำลองการเปิดระบบ และกลับสู่หน้าหลัก
            window.location.href = 'index.html';

        } else {
            alert('กรุณากำหนดระยะเวลาการเปิดก่อนบันทึก');
        }
    });
});