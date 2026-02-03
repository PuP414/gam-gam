/**
 * ระบบจัดการข้อมูลพนักงาน 500 คน
 * ฟังก์ชันหลัก: สร้างข้อมูล, เรียงลำดับ Staff_1 - 500, และระบบ Pagination
 */

// 1. สร้างฐานข้อมูลจำลอง 500 รายการ
function createDatabase() {
    const depts = ["Sales", "Marketing", "IT", "Finance", "HR"];
    const db = [];

    for (let i = 1; i <= 500; i++) {
        const randomDept = depts[Math.floor(Math.random() * depts.length)];
        const baseSalary = Math.floor(Math.random() * 80000) + 30000;
        const randomScore = (Math.random() * 9 + 1).toFixed(2);
        
        db.push({
            id: 1000 + i,
            staffNumber: i, // เก็บตัวเลขไว้สำหรับ Sorting ที่ถูกต้อง
            name: `Staff_${i}`,
            age: Math.floor(Math.random() * 38) + 22,
            department: randomDept,
            salary: baseSalary.toLocaleString(),
            score: randomScore,
            joinDate: `2020-${String(Math.floor(Math.random() * 12) + 1).padStart(2, '0')}-${String(Math.floor(Math.random() * 28) + 1).padStart(2, '0')}`
        });
    }
    
    // เรียงลำดับจาก Staff_1 ไป Staff_500 เสมอ
    return db.sort((a, b) => a.staffNumber - b.staffNumber);
}

// 2. ตัวแปรควบคุมระบบ
const allEmployees = createDatabase();
let filteredData = [...allEmployees];
let currentPage = 1;
const rowsPerPage = 15;

// 3. ฟังก์ชันแสดงผลตาราง
function renderDashboard() {
    const tableBody = document.getElementById('tableBody');
    const start = (currentPage - 1) * rowsPerPage;
    const end = start + rowsPerPage;
    const pageItems = filteredData.slice(start, end);

    // สร้างแถวข้อมูลในตาราง
    tableBody.innerHTML = pageItems.map(emp => `
        <tr>
            <td>${emp.id}</td>
            <td style="font-weight: bold; color: #2563eb;">${emp.name}</td>
            <td>${emp.age}</td>
            <td><span class="badge ${emp.department}">${emp.department}</span></td>
            <td>${emp.salary}</td>
            <td>${emp.score}</td>
            <td>${emp.joinDate}</td>
        </tr>
    `).join('');

    updateUI();
}

// 4. อัปเดตข้อมูล UI สรุปผล
function updateUI() {
    const totalPages = Math.ceil(filteredData.length / rowsPerPage);
    
    // อัปเดตตัวเลขหน้า
    document.getElementById('pageInfo').innerText = `หน้า ${currentPage} จาก ${totalPages || 1} (รวม ${filteredData.length} รายการ)`;
    
    // อัปเดตสถานะปุ่ม
    document.getElementById('prevBtn').disabled = currentPage === 1;
    document.getElementById('nextBtn').disabled = (currentPage === totalPages || totalPages === 0);

    // คำนวณค่าสถิติ
    const totalEmployees = filteredData.length;
    const avgSalary = totalEmployees > 0 
        ? filteredData.reduce((sum, emp) => sum + parseInt(emp.salary.replace(/,/g, '')), 0) / totalEmployees 
        : 0;
    const avgScore = totalEmployees > 0 
        ? filteredData.reduce((sum, emp) => sum + parseFloat(emp.score), 0) / totalEmployees 
        : 0;

    document.getElementById('totalEmployees').innerText = totalEmployees.toLocaleString();
    document.getElementById('avgSalary').innerText = Math.round(avgSalary).toLocaleString() + " ฿";
    document.getElementById('avgScore').innerText = avgScore.toFixed(2);
}

// 5. ระบบการกรองและค้นหา
function filterEmployees() {
    const searchTxt = document.getElementById('searchInput').value.toLowerCase();
    const deptVal = document.getElementById('deptFilter').value;

    filteredData = allEmployees.filter(emp => {
        const matchesName = emp.name.toLowerCase().includes(searchTxt);
        const matchesDept = deptVal === 'all' || emp.department === deptVal;
        return matchesName && matchesDept;
    });

    currentPage = 1; // รีเซ็ตไปหน้าแรกทุกครั้งที่ค้นหา
    renderDashboard();
}

// 6. Event Listeners สำหรับปุ่ม
document.getElementById('prevBtn').addEventListener('click', () => {
    if (currentPage > 1) {
        currentPage--;
        renderDashboard();
    }
});

document.getElementById('nextBtn').addEventListener('click', () => {
    const totalPages = Math.ceil(filteredData.length / rowsPerPage);
    if (currentPage < totalPages) {
        currentPage++;
        renderDashboard();
    }
});

document.getElementById('searchInput').addEventListener('input', filterEmployees);
document.getElementById('deptFilter').addEventListener('change', filterEmployees);

// 7. เริ่มทำงานครั้งแรก
renderDashboard();