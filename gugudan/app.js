document.addEventListener('DOMContentLoaded', () => {
  const buttonContainer = document.getElementById('button-container');
  const currentDanTitle = document.getElementById('current-dan-title');
  const outputBoard = document.getElementById('output-board');

  // 유치찬란한 원색 계열 색상 배열
  const colors = [
    '#ff4757', // 2단 빨강
    '#ffa502', // 3단 오렌지
    '#eccc68', // 4단 노랑 (좀 더 진한)
    '#2ed573', // 5단 초록
    '#1e90ff', // 6단 파랑
    '#3742fa', // 7단 남색
    '#9b59b6', // 8단 보라
    '#ff6b81'  // 9단 분홍
  ];

  // 단수 버튼 동적으로 생성하기 (2단 ~ 9단)
  for (let i = 2; i <= 9; i++) {
    const btn = document.createElement('button');
    btn.className = 'gugu-btn';
    btn.textContent = i + '단';
    // 버튼마다 다른 색상 적용
    btn.style.backgroundColor = colors[i - 2];
    
    // 버튼 클릭 이벤트 바인딩
    btn.addEventListener('click', () => {
      renderGugudan(i, colors[i - 2]);
    });

    buttonContainer.appendChild(btn);
  }

  // 구구단 렌더링 함수
  function renderGugudan(dan, color) {
    // 버튼 누를 때 작은 폭죽 터뜨리기
    confetti({
      particleCount: 40,
      spread: 60,
      origin: { y: 0.8 },
      colors: [color, '#ffffff']
    });

    // 화면 초기화
    outputBoard.innerHTML = '';
    
    // 제목 변경 및 강조 효과
    currentDanTitle.textContent = `🌟 ${dan}단 변신! 🌟`;
    currentDanTitle.style.color = color;
    currentDanTitle.classList.remove('celebrate-text');
    // 리플로우를 강제로 발생시켜 애니메이션 다시 시작
    void currentDanTitle.offsetWidth; 
    currentDanTitle.classList.add('celebrate-text');

    // 1부터 9까지 시간차를 두고 뿅 튀어나오게 만들기
    for (let i = 1; i <= 9; i++) {
      // 클로저나 타이머를 활용하여 순차적으로 화면에 추가합니다.
      setTimeout(() => {
        const row = document.createElement('div');
        row.className = 'row-item';
        // 보더 색상을 단 버튼 색상과 맞춤
        row.style.borderLeft = `8px solid ${color}`;
        
        row.innerHTML = `
          <span class="number">${dan}</span> 
          <span class="operator">×</span> 
          <span class="number">${i}</span> 
          <span class="operator">=</span> 
          <span class="result" style="color: ${color}">${dan * i}</span>
        `;
        
        outputBoard.appendChild(row);

        // 마지막 줄이 출력되면 화려한 메인 폭죽을 터뜨립니다!
        if (i === 9) {
          setTimeout(showBigConfetti, 500);
        }
      }, i * 300); // 0.3초 간격
    }
  }

  // 거대한 폭죽 효과
  function showBigConfetti() {
    var duration = 2000; // 2초간 폭죽
    var animationEnd = Date.now() + duration;
    var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function randomInRange(min, max) {
      return Math.random() * (max - min) + min;
    }

    var interval = setInterval(function() {
      var timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      var particleCount = 50 * (timeLeft / duration);
      // 화면 양쪽에서 발사
      confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
      confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
    }, 250);
  }
});
