document.addEventListener('DOMContentLoaded', () => {
  const opts = Array.from(document.querySelectorAll('.option'));
  const btn = document.getElementById('drawBtn');
  const result = document.getElementById('result');
  let running = false;
  let selectedIndex = null;
  let winningNumber = null;

  function setActive(i) {
    opts.forEach((o, idx) => o.classList.toggle('active', idx === i));
  }

  // 读取权重输入值
  function getWeights() {
    return opts.map((_, idx) => {
      const inp = document.getElementById('w' + idx);
      const v = inp ? parseFloat(inp.value) : 0;
      return Math.max(0, isNaN(v) ? 0 : v);
    });
  }

  // 给定权重数组, 返回随机索引
  function weightedRandom(weights) {
    const total = weights.reduce((a, b) => a + b, 0);
    if (total <= 0) {
      return Math.floor(Math.random() * weights.length);
    }
    let r = Math.random() * total;
    for (let i = 0; i < weights.length; i++) {
      if (r < weights[i]) return i;
      r -= weights[i];
    }
    return weights.length - 1;
  }

  // 初始化：显示每个选项的序号（1-3）并清除数据
  function initNumbers() {
    opts.forEach((o, idx) => {
      o.dataset.number = idx + 1;
      const numEl = o.querySelector('.num');
      if (numEl) numEl.textContent = idx + 1;
    });
  }

  // 点击选项以选择（仅选择，不立即判断）
  opts.forEach((o, idx) => {
    o.addEventListener('click', () => {
      if (running) return;
      selectedIndex = idx;
      opts.forEach((x, i) => x.classList.toggle('selected', i === idx));
      result.textContent = '已选择：选项 ' + (idx + 1);
    });
  });

  btn.addEventListener('click', () => {
    if (running) return;
    running = true;
    btn.disabled = true;
    result.textContent = '';

    // 检查用户是否已选择
    if (selectedIndex === null) {
      result.textContent = '请先选择一个选项，然后再抽奖。';
      running = false;
      btn.disabled = false;
      return;
    }

    // 随机决定最终获胜项（独立于用户选择），使用权重
    const rounds = Math.floor(Math.random() * 3) + 4;
    const weights = getWeights();
    const target = weightedRandom(weights);
    let steps = rounds * opts.length + target;

    let current = 0;
    let delay = 80;

    function step() {
      setActive(current % opts.length);
      if (steps <= 0) {
        finish(current % opts.length);
        return;
      }
      steps--;
      current++;
      delay = Math.min(450, delay * 1.07);
      setTimeout(step, delay);
    }

    function finish(index) {
      running = false;
      btn.disabled = false;
      setActive(index);
      if (selectedIndex === index) {
        // 用户所选即为中奖项，跳转中奖页
        window.location.href = 'win.html';
      } else {
        // 未中奖跳转到未中奖页面
        window.location.href = 'lose.html';
        return;
      }
      // 重置用户选择以便下一轮
      selectedIndex = null;
      opts.forEach(o => o.classList.remove('selected'));
      setTimeout(initNumbers, 800);
    }

    step();
  });

  initNumbers();
});
