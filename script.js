document.addEventListener('DOMContentLoaded', () => {
    const todoInput = document.querySelector('.todo-input');
    const addButton = document.querySelector('.add-button');
    const todoList = document.querySelector('.todo-list');

    // タスク追加関数
    const addTask = (taskText) => {
        const li = document.createElement('li');
        li.className = 'todo-item';
        li.innerHTML = `
            <div class="check-box"></div>
            <span class="task-text">${taskText}</span>
        `;
        
        li.addEventListener('click', () => {
            li.classList.add('completed');
            setTimeout(() => li.remove(), 300);
        });

        todoList.appendChild(li);
    };

    // イベントリスナー
    addButton.addEventListener('click', () => {
        const taskText = todoInput.value.trim();
        if (taskText) {
            addTask(taskText);
            todoInput.value = '';
        }
    });

    todoInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const taskText = todoInput.value.trim();
            if (taskText) {
                addTask(taskText);
                todoInput.value = '';
            }
        }
    });

    // フォーカス時のアニメーション
    todoInput.addEventListener('focus', () => {
        todoInput.style.borderColor = 'var(--primary-color)';
        todoInput.style.boxShadow = '0 0 20px rgba(0, 255, 255, 0.3)';
    });

    todoInput.addEventListener('blur', () => {
        todoInput.style.borderColor = 'transparent';
        todoInput.style.boxShadow = 'none';
    });
});
