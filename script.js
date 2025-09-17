// Sample lead data
const leads = [
    { id: 1, name: 'Raj Kumar', phone: '9876543210', email: 'raj@email.com', source: 'Facebook', status: 'New', lastContact: '-', budget: '15L', carPref: 'Sedan', priority: 'High', notes: [], history: ['Called 16/09: Interested in SUV'] },
    { id: 2, name: 'Priya Sharma', phone: '9876543211', email: 'priya@gmail.com', source: 'Website', status: 'Contacted', lastContact: '16/09/2025', budget: '20L', carPref: 'SUV', priority: 'Medium', notes: [], history: ['Email sent 15/09'] },
    { id: 3, name: 'Amit Verma', phone: '9876543212', email: 'amit@yahoo.com', source: 'Event', status: 'Not Interested', lastContact: '15/09/2025', budget: '10L', carPref: 'Hatchback', priority: 'Low', notes: [], history: [] }
];
let currentLeadId = 1;

// Debounce function for search
function debounce(func, delay) {
    let timeoutId;
    return function (...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func.apply(this, args), delay);
    };
}

// Initialize charts
let sourceChart, statusChart;
function initCharts() {
    try {
        const sourceCtx = document.getElementById('sourceChart');
        const statusCtx = document.getElementById('statusChart');
        if (!sourceCtx || !statusCtx) {
            console.error('Chart canvases not found');
            showToast('Error loading charts. Please try again.');
            return;
        }
        sourceChart = new Chart(sourceCtx, {
            type: 'pie',
            data: {
                labels: ['Facebook', 'Website', 'Event', 'Others'],
                datasets: [{
                    data: [40, 30, 20, 10],
                    backgroundColor: ['#007BFF', '#28A745', '#FFC107', '#6C757D'],
                    borderColor: '#FFFFFF',
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { position: 'bottom' } }
            }
        });
        statusChart = new Chart(statusCtx, {
            type: 'bar',
            data: {
                labels: ['New', 'Contacted', 'Qualified', 'Deal Closed', 'Not Interested'],
                datasets: [{
                    label: 'Leads',
                    data: [45, 60, 15, 12, 33],
                    backgroundColor: ['#FFC107', '#28A745', '#007BFF', '#6f42c1', '#DC3545'],
                    borderColor: ['#FFB107', '#218838', '#0056b3', '#5a32a3', '#c82333'],
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                scales: {
                    y: { beginAtZero: true, title: { display: true, text: 'Number of Leads' } }
                },
                plugins: { legend: { display: false } }
            }
        });
        console.log('Charts initialized successfully');
    } catch (error) {
        console.error('Error initializing charts:', error);
        showToast('Error loading charts. Please try again.');
    }
}

// Show screen with animation
function showScreen(screenId) {
    try {
        document.querySelectorAll('.screen').forEach(s => s.classList.remove('active', 'animate__fadeIn'));
        const screen = document.getElementById(screenId);
        if (!screen) {
            console.error(`Screen ${screenId} not found`);
            showToast('Screen not found!');
            return;
        }
        screen.classList.add('active', 'animate__animated', 'animate__fadeIn');
        if (screenId === 'details' || screenId === 'management') loadLeadDetails(currentLeadId);
        if (screenId === 'dashboard') initCharts();
        console.log(`Switched to screen: ${screenId}`);
    } catch (error) {
        console.error('Error showing screen:', error);
        showToast('Error switching screens!');
    }
}

// Show toast notification
function showToast(message) {
    try {
        const toastEl = document.getElementById('toastNotification');
        if (!toastEl) {
            console.error('Toast element not found');
            return;
        }
        const toastBody = document.getElementById('toastMessage');
        toastBody.textContent = message;
        const toast = new bootstrap.Toast(toastEl, { delay: 3000 });
        toast.show();
        console.log(`Toast shown: ${message}`);
    } catch (error) {
        console.error('Error showing toast:', error);
    }
}

// Populate leads table
function populateLeads() {
    try {
        const tbody = document.getElementById('leadsTableBody');
        if (!tbody) {
            console.error('Leads table body not found');
            showToast('Error loading leads!');
            return;
        }
        tbody.innerHTML = leads.map(lead => `
            <tr onclick="selectLead(${lead.id})" style="cursor: pointer;" class="animate__animated animate__fadeIn">
                <td>${lead.name}</td>
                <td>${lead.phone}</td>
                <td>${lead.email}</td>
                <td>${lead.source}</td>
                <td><span class="badge status-${lead.status.toLowerCase().replace(' ', '-')}" style="padding: 8px 12px">${lead.status}</span></td>
                <td>${lead.lastContact}</td>
                <td>${lead.priority}</td>
                <td><button class="btn btn-sm btn-outline-primary" onclick="event.stopPropagation(); selectLead(${lead.id})">View</button></td>
            </tr>
        `).join('');
        document.getElementById('leadsCount').textContent = `Showing 1-${Math.min(10, leads.length)} of ${leads.length} leads`;
        console.log('Leads populated successfully');
    } catch (error) {
        console.error('Error populating leads:', error);
        showToast('Error loading leads!');
    }
}

// Filter leads
function filterLeads() {
    try {
        const search = document.getElementById('searchInput')?.value.toLowerCase() || '';
        const status = document.getElementById('statusFilter')?.value || '';
        const filtered = leads.filter(lead =>
            (lead.name.toLowerCase().includes(search) || lead.phone.includes(search)) &&
            (!status || lead.status === status)
        );
        const tbody = document.getElementById('leadsTableBody');
        if (!tbody) {
            console.error('Leads table body not found');
            showToast('Error filtering leads!');
            return;
        }
        tbody.innerHTML = filtered.map(lead => `
            <tr onclick="selectLead(${lead.id})" style="cursor: pointer;" class="animate__animated animate__fadeIn">
                <td>${lead.name}</td>
                <td>${lead.phone}</td>
                <td>${lead.email}</td>
                <td>${lead.source}</td>
                <td><span class="badge status-${lead.status.toLowerCase().replace(' ', '-')}" style="padding: 8px 12px">${lead.status}</span></td>
                <td>${lead.lastContact}</td>
                <td>${lead.priority}</td>
                <td><button class="btn btn-sm btn-outline-primary" onclick="event.stopPropagation(); selectLead(${lead.id})">View</button></td>
            </tr>
        `).join('');
        document.getElementById('leadsCount').textContent = `Showing 1-${Math.min(10, filtered.length)} of ${filtered.length} leads`;
        console.log(`Filtered leads: ${filtered.length}`);
    } catch (error) {
        console.error('Error filtering leads:', error);
        showToast('Error filtering leads!');
    }
}

// Select lead
function selectLead(id) {
    try {
        currentLeadId = id;
        showScreen('details');
        console.log(`Selected lead ID: ${id}`);
    } catch (error) {
        console.error('Error selecting lead:', error);
        showToast('Error selecting lead!');
    }
}

// Load lead details
function loadLeadDetails(id) {
    try {
        const lead = leads.find(l => l.id === id);
        if (!lead) {
            console.error(`Lead with ID ${id} not found`);
            showToast('Lead not found!');
            return;
        }
        document.getElementById('detailName').textContent = lead.name;
        document.getElementById('manageName').textContent = lead.name;
        document.getElementById('detailPhone').textContent = lead.phone;
        document.getElementById('detailEmail').textContent = lead.email;
        document.getElementById('detailSource').textContent = lead.source;
        document.getElementById('detailBudget').textContent = lead.budget;
        document.getElementById('detailCarPref').textContent = lead.carPref;
        document.getElementById('detailPriority').textContent = lead.priority;
        document.getElementById('detailStatus').value = lead.status;
        const commHistory = document.getElementById('commHistory');
        const activityHistory = document.getElementById('activityHistory');
        if (!commHistory || !activityHistory) {
            console.error('History elements not found');
            showToast('Error loading history!');
            return;
        }
        commHistory.innerHTML = lead.history.length
            ? lead.history.map(h => `<li class="animate__animated animate__fadeIn">${h}</li>`).join('')
            : '<li>No history yet</li>';
        activityHistory.innerHTML = lead.history.length
            ? lead.history.map(h => `<li class="animate__animated animate__fadeIn">${h}</li>`).join('')
            : '<li>No activities logged</li>';
        console.log(`Loaded details for lead ID: ${id}`);
    } catch (error) {
        console.error('Error loading lead details:', error);
        showToast('Error loading lead details!');
    }
}

// Update status
function updateStatus(status) {
    try {
        const lead = leads.find(l => l.id === currentLeadId);
        if (!lead) {
            console.error(`Lead with ID ${currentLeadId} not found`);
            showToast('Lead not found!');
            return;
        }
        lead.status = status;
        lead.lastContact = new Date().toLocaleDateString('en-GB');
        populateLeads();
        showToast(`Status updated to ${status}!`);
        // Automation: Send welcome email on Qualified
        if (status === 'Qualified') {
            showToast('Welcome email sent to lead (simulated)!');
        }
        console.log(`Updated status for lead ID ${currentLeadId} to ${status}`);
    } catch (error) {
        console.error('Error updating status:', error);
        showToast('Error updating status!');
    }
}

// Save notes
function saveNotes() {
    try {
        const notes = document.getElementById('detailNotes')?.value.trim();
        if (!notes) {
            showToast('Please enter a note!');
            return;
        }
        const lead = leads.find(l => l.id === currentLeadId);
        if (!lead) {
            console.error(`Lead with ID ${currentLeadId} not found`);
            showToast('Lead not found!');
            return;
        }
        lead.history.push(`Note added ${new Date().toLocaleDateString('en-GB')}: ${notes}`);
        loadLeadDetails(currentLeadId);
        document.getElementById('detailNotes').value = '';
        showToast('Note saved successfully!');
        console.log(`Saved note for lead ID ${currentLeadId}`);
    } catch (error) {
        console.error('Error saving notes:', error);
        showToast('Error saving notes!');
    }
}

// Schedule reminder
function scheduleReminder() {
    try {
        const lead = leads.find(l => l.id === currentLeadId);
        if (!lead) {
            console.error(`Lead with ID ${currentLeadId} not found`);
            showToast('Lead not found!');
            return;
        }
        const date = new Date().toLocaleDateString('en-GB');
        lead.history.push(`Reminder scheduled for ${date}`);
        loadLeadDetails(currentLeadId);
        showToast('Follow-up reminder scheduled!');
        console.log(`Scheduled reminder for lead ID ${currentLeadId}`);
    } catch (error) {
        console.error('Error scheduling reminder:', error);
        showToast('Error scheduling reminder!');
    }
}

// Add new lead
function addNewLead() {
    try {
        const name = prompt('Enter lead name:');
        if (!name) {
            showToast('Lead name is required!');
            return;
        }
        const budget = prompt('Enter budget (e.g., 15L):') || 'Unknown';
        const carPref = prompt('Enter car preference (e.g., Sedan):') || 'Unknown';
        const newId = leads.length + 1;
        const budgetValue = parseFloat(budget.replace('L', '')) || 0;
        const priority = budgetValue > 20 ? 'High' : budgetValue > 10 ? 'Medium' : 'Low'; // Auto-priority
        leads.push({
            id: newId,
            name,
            phone: '987654' + (3210 + newId),
            email: `${name.toLowerCase().replace(' ', '.')}@email.com`,
            source: 'Manual',
            status: 'New',
            lastContact: new Date().toLocaleDateString('en-GB'),
            budget,
            carPref,
            priority,
            notes: [],
            history: []
        });
        populateLeads();
        filterLeads();
        showToast('New lead added!');
        console.log(`Added new lead: ${name}`);
    } catch (error) {
        console.error('Error adding new lead:', error);
        showToast('Error adding lead!');
    }
}

// Apply status (management)
function applyStatus() {
    try {
        const status = document.getElementById('manageStatus')?.value;
        if (!status) {
            console.error('Status not selected');
            showToast('Please select a status!');
            return;
        }
        updateStatus(status);
        console.log(`Applied status ${status} for lead ID ${currentLeadId}`);
    } catch (error) {
        console.error('Error applying status:', error);
        showToast('Error applying status!');
    }
}

// Assign lead
function assignLead() {
    try {
        const rep = document.getElementById('assignTo')?.value;
        if (!rep) {
            console.error('Assignee not selected');
            showToast('Please select an assignee!');
            return;
        }
        const lead = leads.find(l => l.id === currentLeadId);
        if (!lead) {
            console.error(`Lead with ID ${currentLeadId} not found`);
            showToast('Lead not found!');
            return;
        }
        lead.history.push(`Assigned to ${rep} on ${new Date().toLocaleDateString('en-GB')}`);
        loadLeadDetails(currentLeadId);
        showToast(`Lead assigned to ${rep}!`);
        console.log(`Assigned lead ID ${currentLeadId} to ${rep}`);
    } catch (error) {
        console.error('Error assigning lead:', error);
        showToast('Error assigning lead!');
    }
}

// Set reminder
function setReminder() {
    try {
        const date = document.getElementById('followUpDate')?.value;
        if (!date) {
            showToast('Please select a follow-up date!');
            return;
        }
        const lead = leads.find(l => l.id === currentLeadId);
        if (!lead) {
            console.error(`Lead with ID ${currentLeadId} not found`);
            showToast('Lead not found!');
            return;
        }
        lead.history.push(`Reminder set for ${date}`);
        loadLeadDetails(currentLeadId);
        document.getElementById('followUpDate').value = '';
        showToast(`Reminder set for ${date}!`);
        console.log(`Set reminder for lead ID ${currentLeadId} on ${date}`);
    } catch (error) {
        console.error('Error setting reminder:', error);
        showToast('Error setting reminder!');
    }
}

// Log activity
function logActivity() {
    try {
        const type = document.getElementById('activityType')?.value;
        const notes = document.getElementById('activityNotes')?.value.trim();
        if (!notes) {
            showToast('Please enter activity notes!');
            return;
        }
        const lead = leads.find(l => l.id === currentLeadId);
        if (!lead) {
            console.error(`Lead with ID ${currentLeadId} not found`);
            showToast('Lead not found!');
            return;
        }
        lead.history.push(`${type} on ${new Date().toLocaleDateString('en-GB')}: ${notes}`);
        loadLeadDetails(currentLeadId);
        document.getElementById('activityNotes').value = '';
        showToast('Activity logged!');
        console.log(`Logged activity for lead ID ${currentLeadId}: ${type}`);
    } catch (error) {
        console.error('Error logging activity:', error);
        showToast('Error logging activity!');
    }
}

// Merge duplicate (automation)
function mergeDuplicate() {
    try {
        const lead = leads.find(l => l.id === currentLeadId);
        if (!lead) {
            console.error(`Lead with ID ${currentLeadId} not found`);
            showToast('Lead not found!');
            return;
        }
        // Simulate duplicate detection
        const duplicates = leads.filter(l => l.id !== lead.id && (l.email === lead.email || l.phone === lead.phone));
        if (duplicates.length > 0) {
            showToast(`Found ${duplicates.length} potential duplicate(s) for ${lead.name}. Merging not implemented (simulated).`);
        } else {
            showToast(`No duplicates found for ${lead.name}!`);
        }
        console.log(`Checked duplicates for lead ID ${currentLeadId}`);
    } catch (error) {
        console.error('Error merging duplicate:', error);
        showToast('Error checking duplicates!');
    }
}

// Update dashboard
function updateDashboard() {
    try {
        const filter = document.getElementById('dateFilter')?.value;
        if (!filter) {
            console.error('Date filter not selected');
            showToast('Please select a date filter!');
            return;
        }
        document.querySelectorAll('.card').forEach(card => {
            card.classList.add('animate__animated', 'animate__pulse');
            setTimeout(() => card.classList.remove('animate__pulse'), 500);
        });
        showToast(`Dashboard updated for ${filter}!`);
        // Simulate data update
        document.getElementById('totalLeads').textContent = filter === 'week' ? '150' : '450';
        document.getElementById('newLeads').textContent = filter === 'week' ? '45' : '120';
        document.getElementById('convertedLeads').textContent = filter === 'week' ? '12' : '35';
        document.getElementById('lostLeads').textContent = filter === 'week' ? '20' : '60';
        if (sourceChart && statusChart) {
            sourceChart.data.datasets[0].data = filter === 'week' ? [40, 30, 20, 10] : [50, 25, 15, 10];
            statusChart.data.datasets[0].data = filter === 'week' ? [45, 60, 15, 12, 33] : [120, 150, 40, 35, 105];
            sourceChart.update();
            statusChart.update();
        }
        console.log(`Updated dashboard for ${filter}`);
    } catch (error) {
        console.error('Error updating dashboard:', error);
        showToast('Error updating dashboard!');
    }
}

// Export report
function exportReport() {
    try {
        showToast('Report exported as CSV (simulated)!');
        console.log('Exported report (simulated)');
    } catch (error) {
        console.error('Error exporting report:', error);
        showToast('Error exporting report!');
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    try {
        populateLeads();
        showScreen('leads');
        console.log('App initialized successfully');
    } catch (error) {
        console.error('Error during initialization:', error);
        showToast('Error initializing app!');
    }
});