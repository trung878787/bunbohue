document.getElementById('orderForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    console.log('--- ĐƠN HÀNG CƠM TẤM ---');
    console.log('- Tên:', document.getElementById('name').value);
    console.log('- SĐT:', document.getElementById('phone').value);
    console.log('- Giờ đến:', document.getElementById('time').value);
    console.log('- Món:', document.getElementById('food').value);
    console.log('- Ghi chú:', document.getElementById('notes').value);
    console.log('------------------------');
    
    alert('Cơm tấm sườn nướng đang lên dĩa! Cảm ơn bạn đã đặt món.');
    this.reset();
});
