// JS สำหรับหน้า user-dashboard.html
document.addEventListener('DOMContentLoaded', () => {
    const distanceButtons = document.querySelectorAll('.distance-grid .select-button');
    const setButtons = document.querySelectorAll('.set-grid .select-button');
    const titleElement = document.getElementById('userRoleTitle');
    
    // ตั้งค่า Title ให้ตรงกับ Role ที่เข้าสู่ระบบ
    const userRole = sessionStorage.getItem('loggedInUserRole') || 'นักกีฬา';
    titleElement.textContent = userRole;

    function handleSelection(buttons, selectedButton) {
        buttons.forEach(button => {
            button.classList.remove('selected');
        });

        selectedButton.classList.add('selected');
        
        const selectedDistance = document.querySelector('.distance-grid .selected');
        const selectedSets = document.querySelector('.set-grid .selected');
        
        if (selectedDistance && selectedSets) {
            const distance = selectedDistance.dataset.distance;
            const sets = selectedSets.dataset.sets;
            
            // เมื่อเลือกครบทั้งสองอย่าง ให้ลิงก์ไปหน้าบันทึกคะแนน
            window.location.href = `score-input.html?distance=${distance}&sets=${sets}`;
        }
    }

    distanceButtons.forEach(button => {
        button.addEventListener('click', () => {
            handleSelection(distanceButtons, button);
        });
    });

    setButtons.forEach(button => {
        button.addEventListener('click', () => {
            handleSelection(setButtons, button);
        });
    });
});