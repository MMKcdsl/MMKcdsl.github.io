document.addEventListener('DOMContentLoaded', () => {
    const danmuContainer = document.getElementById('danmu-container');
    const danmuInput = document.getElementById('danmu-input');
    const sendButton = document.getElementById('send-danmu');
    const colorPicker = document.getElementById('danmu-color');
    const video = document.getElementById('main-video');
    
    // 发送弹幕功能
    function sendDanmu() {
        const text = danmuInput.value.trim();
        if (!text) return;
        
        // 创建弹幕元素
        const danmu = document.createElement('div');
        danmu.className = 'danmu';
        danmu.textContent = text;
        danmu.style.color = colorPicker.value;
        
        // 随机高度位置（避免遮挡视频内容）
        const topPos = Math.floor(Math.random() * 70) + 15;
        danmu.style.top = `${topPos}%`;
        
        // 设置字体大小
        const fontSize = Math.floor(Math.random() * 6) + 18;
        danmu.style.fontSize = `${fontSize}px`;
        
        // 添加到容器
        danmuContainer.appendChild(danmu);
        
        // 设置动画
        const duration = Math.max(5000, text.length * 500);
        danmu.style.animation = `danmu-move ${duration}ms linear forwards`;
        
        // 动画结束后移除元素
        setTimeout(() => {
            danmu.remove();
        }, duration);
        
        // 清空输入框
        danmuInput.value = '';
    }
    
    // 事件监听
    sendButton.addEventListener('click', sendDanmu);
    danmuInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendDanmu();
    });
    
    // 示例弹幕（演示用）
    const sampleDanmus = [
        "这个视频真不错!",
        "博主讲得太好了",
        "前端开发很有趣",
        "弹幕效果很酷",
        "扁平化设计真棒",
        "求更多教程"
    ];
    
    // 初始加载时显示一些示例弹幕
    setTimeout(() => {
        sampleDanmus.forEach((text, index) => {
            setTimeout(() => {
                const tempColor = `hsl(${Math.random() * 360}, 70%, 60%)`;
                colorPicker.value = tempColor;
                danmuInput.value = text;
                sendDanmu();
            }, index * 1500);
        });
    }, 2000);
});