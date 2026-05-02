document.getElementById('orderForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Thu thập dữ liệu
    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const time = document.getElementById('time').value;
    const food = document.getElementById('food').value;
    const notes = document.getElementById('notes').value;

    console.log('--- ĐƠN HÀNG BÁNH XÈO ---');
    console.log('- Tên:', name);
    console.log('- SĐT:', phone);
    console.log('- Giờ đến:', time);
    console.log('- Món:', food);
    console.log('- Ghi chú:', notes);
    console.log('-------------------------');
    
    alert('Đơn đã gửi thành công! Cảm ơn bạn đã ủng hộ Bánh Xèo Tôm Nhảy Miền Tây.');
    this.reset();
});
