const ticketList = document.getElementById('ticket-list');

const priorityClasses = {
    "Alta": "badge--high",
    "Média": "badge--medium",
    "Baixa": "badge--low"
};

const statusClasses = {
    "Aberto": "status--open",
    "Em Andamento": "status--in-progress",
    "Concluído": "status--closed"
};

function renderTickets(tickets) {
    ticketList.innerHTML = '';

    tickets.forEach((ticket) => {
        const row = document.createElement('tr');
     
        const idCell = document.createElement('td');
        idCell.textContent = ticket.id;
        row.appendChild(idCell);

        const clientCell = document.createElement('td');
        clientCell.textContent = ticket.client;
        row.appendChild(clientCell);

        const titleCell = document.createElement('td');
        titleCell.textContent = ticket.title;
        row.appendChild(titleCell);

        const statusCell = document.createElement('td');
        const statusBadge = document.createElement('span');
        statusBadge.textContent = ticket.status;
        statusBadge.classList.add('status-badge', statusClasses[ticket.status]);
        statusCell.appendChild(statusBadge);
        row.appendChild(statusCell);

        const priorityCell = document.createElement('td');
        const priorityBadge = document.createElement('span');
        priorityBadge.textContent = ticket.priority;
        priorityBadge.classList.add('priority-badge', priorityClasses[ticket.priority]);
        priorityCell.appendChild(priorityBadge);
        row.appendChild(priorityCell);

        ticketList.appendChild(row);
    });
}

renderTickets(initialTickets);