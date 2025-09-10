// Reminder System
const ReminderSystem = {
    // Initialize reminders
    init() {
        this.checkPermission();
        this.loadReminders();
        this.checkReminders();
        
        // Check reminders every minute
        setInterval(() => this.checkReminders(), 60000);
    },

    // Request notification permission
    async checkPermission() {
        if (!("Notification" in window)) {
            console.log("This browser does not support notifications");
            return;
        }

        if (Notification.permission === "default") {
            await Notification.requestPermission();
        }
    },

    // Set a new reminder
    setReminder(topic, time) {
        if (!topic || !time) return false;

        const reminders = this.getReminders();
        const newReminder = {
            id: Date.now(),
            topic,
            time,
            active: true
        };

        reminders.push(newReminder);
        this.saveReminders(reminders);

        showToast('✅ Reminder set successfully!', 'success');
        return true;
    },

    // Get all reminders from storage
    getReminders() {
        return JSON.parse(localStorage.getItem('physics_reminders') || '[]');
    },

    // Save reminders to storage
    saveReminders(reminders) {
        localStorage.setItem('physics_reminders', JSON.stringify(reminders));
    },

    // Load and display reminders
    loadReminders() {
        const reminders = this.getReminders();
        const remindersList = document.getElementById('remindersList');
        if (!remindersList) return;

        if (reminders.length === 0) {
            remindersList.innerHTML = '<p class="text-muted">No reminders set</p>';
            return;
        }

        const html = reminders.map(reminder => `
            <div class="reminder-item mb-2 p-2 bg-light rounded">
                <div class="d-flex justify-content-between align-items-center">
                    <div>
                        <strong>${reminder.topic}</strong>
                        <br>
                        <small class="text-muted">${new Date(reminder.time).toLocaleString()}</small>
                    </div>
                    <button class="btn btn-sm btn-outline-danger" onclick="ReminderSystem.deleteReminder(${reminder.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `).join('');

        remindersList.innerHTML = html;
    },

    // Delete a reminder
    deleteReminder(id) {
        let reminders = this.getReminders();
        reminders = reminders.filter(r => r.id !== id);
        this.saveReminders(reminders);
        this.loadReminders();
        showToast('🗑️ Reminder deleted', 'info');
    },

    // Check for due reminders
    checkReminders() {
        const reminders = this.getReminders();
        const now = new Date();

        reminders.forEach(reminder => {
            if (!reminder.active) return;

            const reminderTime = new Date(reminder.time);
            if (reminderTime <= now) {
                this.triggerReminder(reminder);
                reminder.active = false;
            }
        });

        this.saveReminders(reminders);
    },

    // Show reminder notification
    triggerReminder(reminder) {
        if (Notification.permission === "granted") {
            const notification = new Notification("Physics Study Reminder!", {
                body: `Time to study ${reminder.topic}`,
                icon: "/static/images/logo.png",
                badge: "/static/images/logo.png"
            });

            notification.onclick = () => {
                window.focus();
                notification.close();
            };
        }

        // Also show in-app notification
        showToast(`🔔 Time to study ${reminder.topic}!`, 'primary');
    }
};

// Function to show reminder dialog
function setReminder() {
    // Create modal if it doesn't exist
    let modal = document.getElementById('reminderModal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'reminderModal';
        modal.className = 'modal fade';
        modal.innerHTML = `
            <div class="modal-dialog">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">
                            <i class="fas fa-bell text-warning me-2"></i>Set Study Reminder
                        </h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <form id="reminderForm">
                            <div class="mb-3">
                                <label class="form-label">Topic to Study</label>
                                <select class="form-select" id="reminderTopic" required>
                                    <option value="">Select Topic</option>
                                    <option value="Light - Reflection & Refraction">Light - Reflection & Refraction</option>
                                    <option value="Human Eye & Colorful World">Human Eye & Colorful World</option>
                                    <option value="Electricity">Electricity</option>
                                    <option value="Magnetic Effects">Magnetic Effects</option>
                                </select>
                            </div>
                            <div class="mb-3">
                                <label class="form-label">Reminder Time</label>
                                <input type="datetime-local" class="form-control" id="reminderTime" required>
                            </div>
                        </form>
                        <div id="remindersList" class="mt-4">
                            Loading reminders...
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                        <button type="button" class="btn btn-primary" onclick="saveReminder()">
                            Set Reminder
                        </button>
                    </div>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
    }

    // Set minimum datetime to now
    const now = new Date();
    now.setMinutes(now.getMinutes() + 5); // Add 5 minutes to current time
    const defaultTime = now.toISOString().slice(0, 16);
    document.getElementById('reminderTime').min = defaultTime;
    document.getElementById('reminderTime').value = defaultTime;

    // Show modal
    const reminderModal = new bootstrap.Modal(modal);
    reminderModal.show();

    // Load existing reminders
    ReminderSystem.loadReminders();
}

// Function to save a new reminder
function saveReminder() {
    const topic = document.getElementById('reminderTopic').value;
    const time = document.getElementById('reminderTime').value;

    if (!topic || !time) {
        showToast('Please fill in all fields', 'warning');
        return;
    }

    const success = ReminderSystem.setReminder(topic, new Date(time));
    if (success) {
        const modal = bootstrap.Modal.getInstance(document.getElementById('reminderModal'));
        modal.hide();
        ReminderSystem.loadReminders();
    }
}

// Initialize reminder system
document.addEventListener('DOMContentLoaded', () => {
    ReminderSystem.init();
});
