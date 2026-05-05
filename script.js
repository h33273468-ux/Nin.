const btn = document.getElementById('mainBtn');

btn.onclick = function() {
    // مصفوفة ألوان عشوائية
    const colors = ['#FF5733', '#33FF57', '#3357FF', '#F333FF', '#ff6600'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    
    document.body.style.backgroundColor = randomColor;
    alert("تم تغيير لون الخلفية بنجاح!");
};
