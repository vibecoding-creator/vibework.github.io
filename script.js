// DOM Elements
const form = document.getElementById('memo-form');
const listContainer = document.getElementById('memo-list');
const countSpan = document.getElementById('memo-count');

// State Management
let memos = JSON.parse(localStorage.getItem('memos')) || [];

// Initialize
renderMemos();

// Event Listeners
form.addEventListener('submit', (e) => {
    e.preventDefault(); // Prevent page reload

    const titleInput = document.getElementById('memo-title');
    const contentInput = document.getElementById('memo-content');

    const newMemo = {
        id: Date.now(), // Unique ID
        title: titleInput.value,
        content: contentInput.value,
        date: new Date().toLocaleString()
    };

    // Add to array
    memos.unshift(newMemo); // Add to beginning

    // Save to LocalStorage
    saveMemos();

    // Update UI
    renderMemos();

    // Reset Form properly
    form.reset();
    titleInput.focus();
});

// Functions
function saveMemos() {
    localStorage.setItem('memos', JSON.stringify(memos));
}

function deleteMemo(id) {
    if (confirm('정말로 이 메모를 삭제하시겠습니까?')) {
        memos = memos.filter(memo => memo.id !== id);
        saveMemos();
        renderMemos();
    }
}

function renderMemos() {
    // Update Count
    countSpan.textContent = `(${memos.length}개)`;

    // Clear list
    listContainer.innerHTML = '';

    if (memos.length === 0) {
        listContainer.innerHTML = '<div class="empty-message">작성된 메모가 없습니다.</div>';
        return;
    }

    // Render Items
    memos.forEach(memo => {
        const item = document.createElement('div');
        item.className = 'memo-item';
        item.innerHTML = `
            <div class="memo-header">
                <span class="memo-subject">${escapeHtml(memo.title)}</span>
                <button class="delete-btn" onclick="deleteMemo(${memo.id})" title="삭제">&times;</button>
            </div>
            <div class="memo-date">${memo.date}</div>
            <div class="memo-body">${escapeHtml(memo.content)}</div>
        `;
        listContainer.appendChild(item);
    });
}

// XSS Prevention helper
function escapeHtml(text) {
    if (!text) return '';
    return text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}
