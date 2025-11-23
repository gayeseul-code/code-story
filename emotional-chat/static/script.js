// HTML 요소를 가져옵니다 (입력창과 메시지 출력 영역)
const userInput = document.getElementById('user-input');
const messagesContainer = document.getElementById('messages');

/*
 * sendMessage 함수:
 * - 사용자가 메시지를 전송하면 호출됩니다.
 * - 입력된 메시지를 읽어와 채팅창에 표시한 후,
 *   Flask 백엔드에 POST 요청으로 전송합니다.
 * - '생각 중...'이라는 임시 텍스트로 로딩 상태를 표시했다가,
 *   백엔드 응답이 오면 실제 응답 텍스트로 교체합니다.
 */
function sendMessage() {
    // 입력창에서 메시지를 읽고, 앞뒤 공백을 제거
    const messageText = userInput.value.trim();
    // 빈 메시지인 경우 함수 종료
    if (messageText === '') {
        return;
    }

    // --- 사용자 메시지 표시 ---
    const userMessage = document.createElement('div');
    userMessage.className = 'user-message';           // (선택) 스타일링을 위한 클래스
    userMessage.textContent = messageText;            // 사용자가 입력한 메시지 내용
    messagesContainer.appendChild(userMessage);       // 메시지 출력 영역에 추가

    // 입력창 비우기
    userInput.value = '';

    // --- 봇의 임시 메시지 표시 ('생각 중...') ---
    const botMessage = document.createElement('div');
    botMessage.className = 'bot-message';             // (선택) 스타일링을 위한 클래스
    botMessage.textContent = '생각 중...';            // 로딩 중을 나타내는 텍스트
    messagesContainer.appendChild(botMessage);

    // 메시지 추가 후 스크롤을 맨 아래로 이동
    messagesContainer.scrollTop = messagesContainer.scrollHeight;

    // --- Flask 백엔드에 메시지 전송 ---
    // 예시: '/chat' 엔드포인트에 JSON 형식으로 POST 요청
    fetch('/generate', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ text: messageText })
    })
    .then(response => {
        if (!response.ok) throw new Error('Server error: ' + response.status);
        return response.json();
    })
    .then(data => {
        // --- 백엔드로부터 응답이 오면 '생각 중...'을 실제 응답으로 교체 ---
        // 여기서는 백엔드가 { reply: '...' } 형태의 JSON을 반환한다고 가정
        botMessage.textContent = data.result;
        // 응답 후에도 스크롤을 맨 아래로 이동
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    })
    .catch(error => {
        console.error('Error:', error);
        botMessage.textContent = '오류가 발생했습니다.';  // 에러 시 표시
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    });
}

// --- Enter 키를 누르면 sendMessage 함수 호출 ---
userInput.addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
});