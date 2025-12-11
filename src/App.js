// Danh sách giả lập để lưu trữ sự kiện/nhiệm vụ
let events = [];

// Hàm khởi tạo sau khi DOM được tải
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('event-form');
    // Bắt sự kiện khi form được submit
    form.addEventListener('submit', handleFormSubmit);

    // Hiển thị các sự kiện đã có khi khởi động
    renderCalendar();
});

// Xử lý Form Submission (Công việc 2)
function handleFormSubmit(event) {
    event.preventDefault(); // Ngăn chặn form reload trang

    const title = document.getElementById('title').value;
    const description = document.getElementById('description').value;
    const startTime = document.getElementById('startTime').value;
    const endTime = document.getElementById('endTime').value;
    const location = document.getElementById('location').value;

    const newEvent = {
        id: Date.now(), // ID duy nhất
        title,
        description,
        startTime: new Date(startTime),
        endTime: endTime ? new Date(endTime) : null,
        location
    };

    events.push(newEvent); // Thêm sự kiện mới vào danh sách
    
    // Đặt lại form và cập nhật giao diện
    const form = document.getElementById('event-form');
    form.reset();
    renderCalendar();

    console.log('Sự kiện mới được tạo:', newEvent);
    // TODO: Tích hợp thông báo ở đây (Công việc 5)
}

// Hàm hiển thị Lịch (Công việc 3)
function renderCalendar() {
    const calendarView = document.getElementById('calendar-view');
    // Xóa nội dung cũ, giữ lại tiêu đề
    calendarView.innerHTML = '<h2>Lịch Làm Việc (Các Sự kiện đã tạo)</h2>';

    if (events.length === 0) {
        calendarView.innerHTML += '<p>Chưa có sự kiện nào được thêm.</p>';
        return;
    }

    // Tạo danh sách các sự kiện
    const eventList = document.createElement('ul');
    events.forEach(event => {
        const listItem = document.createElement('li');
        
        // Định dạng thời gian hiển thị
        let displayTime = event.startTime.toLocaleString('vi-VN', { 
            dateStyle: 'short', 
            timeStyle: 'short' 
        });

        listItem.innerHTML = `
            <strong>${event.title}</strong> (${displayTime}) - ${event.location || 'Không có địa điểm'}<br>
            <small>${event.description || 'Không mô tả'}</small>
            <div class="actions">
                <button onclick="deleteEvent(${event.id})">Xóa</button> </div>
        `;
        eventList.appendChild(listItem);
    });

    calendarView.appendChild(eventList);
}

// Hàm Xóa Sự kiện (Công việc 4)
function deleteEvent(id) {
    events = events.filter(event => event.id !== id);
    renderCalendar(); // Cập nhật lại giao diện sau khi xóa
    console.log('Đã xóa sự kiện ID:', id);
}