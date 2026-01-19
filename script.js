// 1. 处理进度条动态增加
let currentVideos = 4;
const totalGoal = 10;

function updateProgress() {
    currentVideos = Math.min(currentVideos + 1, totalGoal);
    const percentage = (currentVideos / totalGoal) * 100;
    
    // 更新进度条宽度
    document.querySelector('.progress').style.width = percentage + '%';
    // 更新文本描述
    document.querySelector('.slice-card p:last-child').innerText = `进度: ${currentVideos}/10 (5070 Ti 加速中)`;
    
    if (currentVideos === 10) {
        alert("恭喜！今日 10 条视频剪辑任务已完成，5000元目标更近一步！");
    }
}

// 2. 模拟实时行情刷新
function fetchSOLPrice() {
    const btn = document.querySelector('.btn');
    btn.innerText = "查询中...";
    
    // 模拟网络延迟
    setTimeout(() => {
        // 这里的 134.78 是我们助理之前搜到的 2026年1月19日 实时价格
        const mockPrice = (130 + Math.random() * 10).toFixed(2);
        alert(`最新实时行情：SOL/USDT 当前价格约为 $${mockPrice}`);
        btn.innerText = "查看实时行情";
    }, 1000);
}

// 3. 绑定点击事件
document.addEventListener('DOMContentLoaded', () => {
    // 点击进度条区域模拟完成一个视频
    document.querySelector('.slice-card').addEventListener('click', updateProgress);
    // 点击按钮查询行情
    document.querySelector('.btn').addEventListener('click', fetchSOLPrice);
});