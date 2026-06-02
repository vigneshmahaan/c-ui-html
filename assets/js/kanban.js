document.addEventListener('DOMContentLoaded', async () => {
    const tasks = await fetchMockData('tasks');
    
    if (tasks) {
        const todoList = document.getElementById('todo-list');
        const inprogressList = document.getElementById('inprogress-list');
        const doneList = document.getElementById('done-list');

        tasks.forEach(task => {
            const priorityColor = task.priority === 'High' ? 'red' : (task.priority === 'Medium' ? 'amber' : 'blue');
            const cardHtml = `
                <div class="bg-white p-4 rounded-xl shadow-sm border border-gray-200 cursor-move hover-lift relative group" draggable="true">
                    <div class="flex justify-between items-start mb-2">
                        <span class="bg-${priorityColor}-100 text-${priorityColor}-700 px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wide">${task.priority}</span>
                        <div class="opacity-0 group-hover:opacity-100 transition-opacity flex gap-2 text-gray-400">
                            <button class="hover:text-amber-500"><i class="fa-solid fa-pen text-xs"></i></button>
                        </div>
                    </div>
                    <h4 class="font-medium text-gray-900 mb-2 leading-tight">${task.title}</h4>
                    <div class="flex justify-between items-center mt-4 text-xs">
                        <div class="flex items-center gap-2 text-gray-500">
                            <img src="https://ui-avatars.com/api/?name=${task.assignee}&background=random&color=fff" class="w-6 h-6 rounded-full">
                            <span>${task.assignee}</span>
                        </div>
                        <span class="text-gray-400"><i class="fa-regular fa-clock mr-1"></i>${task.dueDate}</span>
                    </div>
                </div>
            `;

            if (task.status === 'todo') todoList.innerHTML += cardHtml;
            else if (task.status === 'in_progress') inprogressList.innerHTML += cardHtml;
            else if (task.status === 'done') doneList.innerHTML += cardHtml;
        });

        // Simple Drag and Drop mock implementation for visuals
        const cards = document.querySelectorAll('[draggable="true"]');
        const lists = [todoList, inprogressList, doneList];

        cards.forEach(card => {
            card.addEventListener('dragstart', () => card.classList.add('opacity-50'));
            card.addEventListener('dragend', () => card.classList.remove('opacity-50'));
        });

        lists.forEach(list => {
            list.addEventListener('dragover', e => {
                e.preventDefault();
                const dragging = document.querySelector('.opacity-50');
                if (dragging) list.appendChild(dragging);
            });
        });
    }
});
