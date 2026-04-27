document.addEventListener('DOMContentLoaded', () => {
    const memoInput = document.getElementById('memo-input');
    const addBtn = document.getElementById('add-btn');
    const memosContainer = document.getElementById('memos-container');

    // Load memos from local storage
    let memos = JSON.parse(localStorage.getItem('memos')) || [];

    // Initialize UI
    renderMemos();

    // Add memo event
    addBtn.addEventListener('click', addMemo);

    // Allow adding with Ctrl+Enter
    memoInput.addEventListener('keydown', (e) => {
        if (e.ctrlKey && e.key === 'Enter') {
            addMemo();
        }
    });

    function addMemo() {
        const content = memoInput.value.trim();
        
        if (!content) {
            // Optional: Add visual shake or feedback for empty input
            memoInput.focus();
            return;
        }

        const newMemo = {
            id: Date.now().toString(),
            content: content,
            createdAt: new Date().toISOString()
        };

        memos.unshift(newMemo);
        saveMemos();
        
        // Render new list
        renderMemos();
        
        // Clear input
        memoInput.value = '';
        memoInput.focus();
    }

    function deleteMemo(id, element) {
        // Add removing class for animation
        element.classList.add('removing');
        
        // Wait for animation to finish before removing from DOM and state
        setTimeout(() => {
            memos = memos.filter(memo => memo.id !== id);
            saveMemos();
            renderMemos();
        }, 300); // Matches CSS transition duration
    }

    function saveMemos() {
        localStorage.setItem('memos', JSON.stringify(memos));
    }

    function renderMemos() {
        memosContainer.innerHTML = '';

        if (memos.length === 0) {
            memosContainer.innerHTML = '<div class="empty-state">No memos yet. Add your first thought above!</div>';
            return;
        }

        memos.forEach(memo => {
            const memoEl = document.createElement('div');
            memoEl.className = 'memo-item glass-panel';
            memoEl.dataset.id = memo.id;

            const contentEl = document.createElement('div');
            contentEl.className = 'memo-content';
            contentEl.textContent = memo.content; // Use textContent to prevent XSS

            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'delete-btn';
            deleteBtn.textContent = 'Delete';
            deleteBtn.addEventListener('click', () => deleteMemo(memo.id, memoEl));

            memoEl.appendChild(contentEl);
            memoEl.appendChild(deleteBtn);

            memosContainer.appendChild(memoEl);
        });
    }
});
