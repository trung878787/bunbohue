document.getElementById('orderForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const data = {
        name: document.getElementById('name').value,
        phone: document.getElementById('phone').value,
        time: document.getElementById('time').value,
        food: document.getElementById('food').value,
        notes: document.getElementById('notes').value
    };

    console.log('--- ĐƠN HÀNG BÚN CHẢ ---');
    console.table(data);
    console.log('------------------------');
    
    alert('Đơn hàng bún chả của bạn đã được gửi. Quán sẽ chuẩn bị than hoa ngay!');
    this.reset();
});
