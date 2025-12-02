// Existing list helper (guarded in case elements are not present)
document.addEventListener('DOMContentLoaded', () => {
    const addBtn = document.getElementById('addItem');
    if (addBtn) {
        addBtn.addEventListener('click', function () {
            const userInput = document.getElementById('userInput');
            const newItem = userInput.value;
            if (newItem) {
                const li = document.createElement('li');
                li.textContent = newItem;
                const list = document.getElementById('myList');
                if (list) list.appendChild(li);
                userInput.value = '';
            }
        });
    }

    // AI Generate Challenge button handler
    const genBtn = document.getElementById('generateChallengeBtn');
    const modal = document.getElementById('aiModal');
    const modalClose = document.getElementById('aiModalClose');
    const modalContent = document.getElementById('aiModalContent');

    function openModal(text) {
        if (modalContent) modalContent.textContent = text;
        if (modal) {
            modal.style.display = 'flex';
            modal.setAttribute('aria-hidden', 'false');
        }
    }

    function closeModal() {
        if (modal) {
            modal.style.display = 'none';
            modal.setAttribute('aria-hidden', 'true');
        }
    }

    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (modal) modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });

    if (genBtn) {
        genBtn.addEventListener('click', async () => {
            genBtn.disabled = true;
            const original = genBtn.textContent;
            genBtn.textContent = 'Generating…';
            try {
                // POST to backend; expects server at same origin or proxied
                const res = await axios.post('/ai/generateChallenge', { difficulty: 'easy' });
                const body = res.data;
                const text = (body && (body.result || JSON.stringify(body, null, 2))) || 'No response';
                openModal(text);
            } catch (err) {
                const msg = err && err.response && err.response.data ? JSON.stringify(err.response.data) : String(err.message || err);
                openModal('Error: ' + msg);
            } finally {
                genBtn.disabled = false;
                genBtn.textContent = original;
            }
        });
    }
});