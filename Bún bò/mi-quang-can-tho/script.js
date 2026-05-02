document.getElementById('orderForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    console.log('--- ĐƠN HÀNG MÌ QUẢNG ---');
    console.log('- Tên:', document.getElementById('name').value);
    console.log('- SĐT:', document.getElementById('phone').value);
    console.log('- Giờ đến:', document.getElementById('time').value);
    console.log('- Món:', document.getElementById('food').value);
    console.log('- Ghi chú:', document.getElementById('notes').value);
    console.log('-------------------------');
    
    alert('Đơn hàng đã được gửi đi! Hẹn gặp bạn ở Cần Thơ.');
    this.reset();
});
