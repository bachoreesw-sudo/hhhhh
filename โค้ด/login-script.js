// ข้อมูลผู้ใช้งานและรหัสผ่าน (ตอนนี้เราใช้แค่ชื่อและ Role)
const USERS = {
    'ยี': { password: '1234', role: 'ผู้เปิดระบบ' }, 'อัฟนาน': { password: '1234', role: 'ผู้เปิดระบบ' },
    'ฟัรฮาน่า': { password: '1234', role: 'ผู้เปิดระบบ' }, 'นัจมีย์': { password: '1234', role: 'ผู้เปิดระบบ' },
    'ยัสนี้': { password: '1234', role: 'ผู้เปิดระบบ' }, 'อาบีกีตอ': { password: '1234', role: 'ผู้เปิดระบบ' },
    'คอรี': { password: '456', role: 'นักกีฬา' }, 'ลิลลี่': { password: '456', role: 'นักกีฬา' },
    'ตะ': { password: '789', role: 'สมาชิก' }, 'มู่': { password: '789', role: 'สมาชิก' }
};

document.addEventListener('DOMContentLoaded', () => {
    const playerSelectionList = document.getElementById('playerSelectionList');
    // const errorMessage = document.getElementById('errorMessage'); // หากต้องการใช้แสดงข้อผิดพลาด

    // 1. ฟังก์ชันจัดการการเข้าสู่ระบบ/เปลี่ยนหน้า
    function handleLogin(username) {
        const user = USERS[username];
        let nextPage = '';

        // บันทึกชื่อผู้ใช้และ Role ลงใน Session Storage ก่อนเปลี่ยนหน้า
        sessionStorage.setItem('loggedInUsername', username);
        sessionStorage.setItem('loggedInUserRole', user.role);

        if (user.role === 'ผู้เปิดระบบ') {
            nextPage = 'operator-dashboard.html'; 
        } else if (user.role === 'นักกีฬา' || user.role === 'สมาชิก') {
            nextPage = 'user-dashboard.html'; 
        }
        
        console.log(`ผู้เล่นที่เลือก: ${username} (Role: ${user.role})`);
        window.location.href = nextPage; // เปลี่ยนหน้า
    }

    // 2. ฟังก์ชันสร้างรายการปุ่มผู้เล่น
    function populatePlayerButtons() {
        // ดึงชื่อผู้ใช้ทั้งหมดและเรียงตามตัวอักษร
        const usernames = Object.keys(USERS).sort(); 

        usernames.forEach(username => {
            const playerButton = document.createElement('button');
            playerButton.classList.add('player-button');
            
            // เพิ่ม class แยกตาม Role เพื่อให้ CSS สามารถใส่สีแยกได้
            const roleClass = USERS[username].role === 'ผู้เปิดระบบ' ? 'role-operator' : 'role-player';
            playerButton.classList.add(roleClass); 

            playerButton.textContent = username; 
            playerButton.value = username; 

            // เมื่อคลิกปุ่ม ให้เรียกฟังก์ชัน handleLogin ทันที
            playerButton.addEventListener('click', () => {
                handleLogin(username);
            });

            playerSelectionList.appendChild(playerButton);
        });
    }

    populatePlayerButtons(); // เรียกใช้เพื่อสร้างปุ่มเมื่อหน้าโหลด
});