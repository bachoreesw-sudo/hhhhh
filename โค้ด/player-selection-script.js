// ในไฟล์ player-selection-script.js

document.addEventListener('DOMContentLoaded', () => {
    // ⭐️ ดึงข้อมูลเวลาและสถานะจาก Local Storage
    const systemStatus = localStorage.getItem('systemStatus');
    const endTimeString = localStorage.getItem('competitionEndTime');
    
    let isSystemOpen = false;
    
    if (systemStatus === 'OPEN' && endTimeString) {
        const endTime = parseInt(endTimeString);
        const currentTime = Date.now();
        
       D');
        }
    }
    
    if (!isSystemOpen) {
        alert('🚫 ระบบปิดให้บริการ (หมดเวลา หรือ ผู้เปิดระบบยังไม่เปิดระบบ) กรุณาติดต่อผู้จัด');
        // ลบข้อมูลผู้เล่นที่อาจถูกบันทึกไว้จากการล็อกอินครั้งก่อน (ถ้ามี)
        sessionStorage.removeItem('loggedInUserRole');
        sessionStorage.removeItem('loggedInUsername');
        window.location.href = 'index.html'; // ส่งกลับไปหน้าหลัก
        return; // หยุดการทำงาน
    }

    // หากระบบเปิดและยังไม่หมดเวลา ให้ดำเนินการต่อไป...
    
    
    // รายชื่อผู้เล่นที่อนุญาตให้เลือก
    const USERS_FOR_SELECTION = ['คอรี', 'ลิลลี่', 'ตะ', 'มู่'];
    
    USERS_FOR_SELECTION.forEach(name => {
        const button = document.createElement('button');
        button.classList.add('select-button', 'player-button');
        button.textContent = name;
        button.dataset.username = name;
        
        button.addEventListener('click', (event) => {
            const selectedPlayerName = event.target.dataset.username;
            
            sessionStorage.setItem('currentPlayerName', selectedPlayerName);
            window.location.href = 'user-dashboard.html';
        });
        
        playerListDiv.appendChild(button);
    });

    playerListDiv.style.gridTemplateColumns = `repeat(auto-fit, minmax(120px, 1fr))`;
    playerListDiv.style.gap = '20px';
});