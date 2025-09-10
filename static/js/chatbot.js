class ChatBot {
    constructor() {
        this.messageHistory = [];
        this.init();
    }

    init() {
        this.sendBtn = document.getElementById('send-btn');
        this.userInput = document.getElementById('user-input');
        this.chatMessages = document.getElementById('chat-messages');
        this.clearBtn = document.querySelector('.clear-btn');

        this.sendBtn.addEventListener('click', () => this.handleSend());
        this.userInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.handleSend();
        });
        
        // Add clear chat functionality
        if (this.clearBtn) {
            this.clearBtn.addEventListener('click', () => this.clearChat());
        }
        
        // Add topic click handlers
        document.querySelectorAll('.topic-chip').forEach(chip => {
            chip.addEventListener('click', () => this.insertTopic(chip.textContent.trim()));
        });

        // Add initial greeting
        this.addMessage('bot', 'Hi! I\'m your AI learning assistant. How can I help you today?');
    }

    async handleSend() {
        const message = this.userInput.value.trim();
        if (!message) return;

        // Add user message
        this.addMessage('user', message);
        this.userInput.value = '';

        // Show typing indicator
        this.showTypingIndicator();

        try {
            const response = await this.getBotResponse(message);
            this.hideTypingIndicator();
            this.addMessage('bot', response);
        } catch (error) {
            console.error('Error:', error);
            this.hideTypingIndicator();
            this.addMessage('bot', 'Sorry, I encountered an error. Please try again.');
        }
    }

    async getBotResponse(message) {
        try {
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    message: message,
                    history: this.messageHistory
                })
            });

            if (!response.ok) {
                throw new Error('Network response was not ok');
            }

            const data = await response.json();
            return data.response;
        } catch (error) {
            console.error('Error:', error);
            throw error;
        }
    }

    addMessage(sender, content) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message', `${sender}-message`);
        
        // Create a container for the message content
        const contentDiv = document.createElement('div');
        contentDiv.classList.add('message-content');
        
        // Set the HTML content
        contentDiv.innerHTML = content;
        
        // Add message content to the message container
        messageDiv.appendChild(contentDiv);
        
        // Add to chat container
        this.chatMessages.appendChild(messageDiv);
        this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
        
        // Store in history
        this.messageHistory.push({
            role: sender === 'user' ? 'user' : 'assistant',
            content: content
        });
    }

    showTypingIndicator() {
        const typingDiv = document.createElement('div');
        typingDiv.classList.add('message', 'bot-message', 'typing-indicator');
        typingDiv.innerHTML = 'Typing...';
        typingDiv.id = 'typing-indicator';
        this.chatMessages.appendChild(typingDiv);
        this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
    }

    hideTypingIndicator() {
        const typingIndicator = document.getElementById('typing-indicator');
        if (typingIndicator) {
            typingIndicator.remove();
        }
    }

    clearChat() {
        // Keep only the welcome message
        const welcomeMessage = this.chatMessages.querySelector('.welcome-message');
        this.chatMessages.innerHTML = '';
        if (welcomeMessage) {
            this.chatMessages.appendChild(welcomeMessage);
        }
        this.messageHistory = [];
    }

    insertTopic(topic) {
        this.userInput.value = `Tell me about ${topic}`;
        this.handleSend();
    }
}

// Initialize chatbot when document is ready
document.addEventListener('DOMContentLoaded', () => {
    new ChatBot();
});
