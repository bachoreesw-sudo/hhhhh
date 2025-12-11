// JS สำหรับหน้า score-input.html
document.addEventListener('DOMContentLoaded', () => {
    // ⭐️ ดึงชื่อผู้เล่นที่ถูกเลือกมาใช้เป็น Username ปัจจุบัน
    const CURRENT_USERNAME = sessionStorage.getItem('currentPlayerName') || 'Guest Player'; 
    
    // ดึงค่า Distance และ Sets จาก URL Parameters
    const urlParams = new URLSearchParams(window.location.search);
    const maxArrowsPerSet = parseInt(urlParams.get('sets')) || 3; 
    const distance = urlParams.get('distance') || '18m';
    const maxSets = 10; 
    
    // ตั้งค่า Title
    document.querySelector('.top-bar h1').textContent = `บันทึกคะแนน (${distance} - ${CURRENT_USERNAME})`;

    // Mock Data สำหรับเปรียบเทียบอันดับ 
    const mockLeaderboard = [
        { name: 'คอรี', totalScore: 0, totalX: 0 },
        { name: 'ลิลลี่', totalScore: 0, totalX: 0 },
        { name: 'ตะ', totalScore: 0, totalX: 0 },
        { name: 'มู่', totalScore: 0, totalX: 0 } 
    ];

    // ฟังก์ชันสำหรับเปรียบเทียบผู้เล่น (คะแนนรวม -> X มากกว่า)
    function comparePlayers(a, b) {
        if (b.totalScore !== a.totalScore) {
            return b.totalScore - a.totalScore;
        }
        return b.totalX - a.totalX;
    }

    let currentSet = 1;
    let currentArrow = 1;
    let totalScore = 0;
    let totalX = 0;
    let arrowScores = {}; 

    const scoreTableBody = document.querySelector('#scoreTable tbody');
    const scoreSummary = document.getElementById('scoreSummary');
    const userTotalScore = document.getElementById('sessionTotalScore');
    const userLevel = document.getElementById('userLevel');
    const finishButton = document.getElementById('finishButton');
    const keyButtons = document.querySelectorAll('.score-key');
    const backspaceKey = document.querySelector('.backspace-key');
    const nextEndKey = document.querySelector('.next-end-key');
    
    // --- ฟังก์ชันสร้างตาราง ---
    function initializeScoreTable() {
        scoreTableBody.innerHTML = '';
        const scoreTableHead = document.querySelector('#scoreTable thead th[colspan]');
        if (scoreTableHead) {
            scoreTableHead.setAttribute('colspan', maxArrowsPerSet);
            scoreTableHead.textContent = `ลูกที่ 1 - ${maxArrowsPerSet}`;
        }
        
        for (let i = 1; i <= maxSets; i++) {
            const row = scoreTableBody.insertRow();
            row.id = `setRow-${i}`;
            
            let cell = row.insertCell();
            cell.textContent = i;
            cell.classList.add('set-col');

            for (let j = 1; j <= maxArrowsPerSet; j++) {
                cell = row.insertCell();
                cell.id = `scoreCell-${i}-${j}`;
            }

            cell = row.insertCell();
            cell.id = `setTotal-${i}`;
            cell.classList.add('total-col');
            cell.textContent = '';
            
            arrowScores[i] = [];
        }
        
        updateCurrentCellHighlight();
    }
    
    // --- ฟังก์ชันอัปเดตช่องที่กำลังกรอก ---
    function updateCurrentCellHighlight() {
        document.querySelectorAll('.current-input-cell').forEach(cell => {
            cell.classList.remove('current-input-cell');
        });
        
        const cellId = `scoreCell-${currentSet}-${currentArrow}`;
        const currentCell = document.getElementById(cellId);
        if (currentCell) {
            currentCell.classList.add('current-input-cell');
        }
    }

    // --- ฟังก์ชันคำนวณและอัปเดตอันดับ (Leaderboard) ---
    function updateLeaderboard(currentPlayerScore, currentPlayerX) {
        const leaderScoreElement = document.getElementById('leaderScore');
        const userRankElement = document.getElementById('userRank');
        
        // กรองชื่อของเราออกจาก Mock Data ก่อน แล้วค่อยรวมเข้าไป
        const otherPlayers = mockLeaderboard.filter(p => p.name !== CURRENT_USERNAME);
        
        const allPlayers = [
            ...otherPlayers,
            { name: CURRENT_USERNAME, totalScore: currentPlayerScore, totalX: currentPlayerX } 
        ];
        
        allPlayers.sort(comparePlayers);

        // ⭐️ บันทึกข้อมูลอันดับทั้งหมด (สูงสุด 5 คน) ลงใน Session Storage
        const top5Players = allPlayers.slice(0, 5);
        sessionStorage.setItem('archeryRanking', JSON.stringify(top5Players));
        
        // --- หาอันดับ 1 และอันดับของเรา ---
        const rank1 = allPlayers[0];
        leaderScoreElement.innerHTML = `${rank1.name}<br>(${rank1.totalScore} | X:${rank1.totalX})`;
        
        let userRank = 0;
        for (let i = 0; i < allPlayers.length; i++) {
            if (allPlayers[i].name === CURRENT_USERNAME) { 
                userRank = i + 1;
                break;
            }
        }
        userRankElement.textContent = `อันดับที่ ${userRank}`;
    }

    // --- ฟังก์ชันประเมินระดับ ---
    function updateUserLevel(currentTotalScore, currentTotalArrows) {
        if (currentTotalArrows === 0) {
             userLevel.textContent = 'Beginner';
             return;
        }
        
        const maxPossibleScore = currentTotalArrows * 10;
        const percentage = (currentTotalScore / maxPossibleScore) * 100;
        
        let level = 'Beginner';
        
        if (percentage > 30 && percentage <= 50) {
            level = 'Archery'; 
        } else if (percentage > 50 && percentage <= 80) {
            level = 'Pro'; 
        } else if (percentage > 80) {
            level = 'Master'; 
        }

        userLevel.textContent = level;
    }
    
    // --- ฟังก์ชันคำนวณและอัปเดตคะแนนทั้งหมด ---
    function updateScores() {
        totalScore = 0;
        totalX = 0;
        let totalArrowsShot = 0;

        for (const set in arrowScores) {
            let setTotal = 0;
            arrowScores[set].forEach(scoreChar => {
                let scoreValue = 0;
                if (scoreChar === 'X') {
                    scoreValue = 10;
                    totalX++;
                } else if (scoreChar !== 'M') {
                    scoreValue = parseInt(scoreChar) || 0;
                }
                setTotal += scoreValue;
                totalArrowsShot++;
            });
            
            const setTotalElement = document.getElementById(`setTotal-${set}`);
            if (setTotalElement) {
                setTotalElement.textContent = setTotal > 0 ? setTotal : '';
            }
            totalScore += setTotal;
        }

        const average = totalArrowsShot > 0 ? (totalScore / totalArrowsShot) : 0;
        
        scoreSummary.innerHTML = `Average: ${average.toFixed(2)} | Total: ${totalScore} (X:${totalX})`;
        userTotalScore.textContent = totalScore;
        
        updateUserLevel(totalScore, totalArrowsShot);
        updateLeaderboard(totalScore, totalX); 
    }

    // --- ฟังก์ชันจัดการการกดปุ่มคะแนน ---
    function handleScoreInput(scoreChar) {
        if (currentSet > maxSets) {
            alert('จบการแข่งขันแล้ว กรุณากด "บันทึกจบการแข่งขัน"');
            return;
        }
        
        arrowScores[currentSet].push(scoreChar);
        
        const currentCell = document.getElementById(`scoreCell-${currentSet}-${currentArrow}`);
        if (currentCell) {
            const scoreDisplay = document.createElement('div');
            scoreDisplay.classList.add('score-display', `score-${scoreChar}`);
            scoreDisplay.textContent = scoreChar;
            currentCell.innerHTML = '';
            currentCell.appendChild(scoreDisplay);
        }

        currentArrow++;
        
        if (currentArrow > maxArrowsPerSet) {
            updateScores(); 
            currentSet++;
            currentArrow = 1;
            
            if (currentSet > maxSets) {
                alert('จบการแข่งขันทั้งหมดแล้ว! โปรดกด "บันทึกจบการแข่งขัน"');
            }
        }

        updateCurrentCellHighlight();
        updateScores();
    }
    
    // --- Event Listeners สำหรับแป้นพิมพ์และปุ่ม ---
    keyButtons.forEach(button => {
        button.addEventListener('click', () => {
            handleScoreInput(button.dataset.score);
        });
    });
    
    backspaceKey.addEventListener('click', () => {
        if (currentArrow === 1 && currentSet > 1) {
            currentSet--;
            currentArrow = maxArrowsPerSet;
        } else if (currentArrow > 1) {
            currentArrow--;
        } else {
             return;
        }
        arrowScores[currentSet].pop();
        const currentCell = document.getElementById(`scoreCell-${currentSet}-${currentArrow}`);
        if (currentCell) {
            currentCell.innerHTML = '';
        }
        updateCurrentCellHighlight();
        updateScores();
    });
    
    nextEndKey.addEventListener('click', () => {
        if (currentArrow <= maxArrowsPerSet && arrowScores[currentSet].length < maxArrowsPerSet) {
             alert('กรุณากรอกคะแนนให้ครบเซตก่อน');
             return;
        }
        if (currentSet <= maxSets) {
            currentSet++;
            currentArrow = 1;
            updateCurrentCellHighlight();
        } else {
            alert('จบการแข่งขันแล้ว');
        }
    });

    finishButton.addEventListener('click', () => {
        updateScores(); // คำนวณและบันทึกอันดับสุดท้าย
        window.location.href = 'ranking.html'; 
    });
    
    document.getElementById('exitButton').addEventListener('click', () => {
        if(confirm('คุณต้องการออกจากหน้าบันทึกคะแนนหรือไม่? (คะแนนที่ยังไม่บันทึกอาจสูญหาย)')){
            window.location.href = 'index.html';
        }
    });

    // --- เริ่มต้นระบบ ---
    initializeScoreTable();
    updateScores(); 
});