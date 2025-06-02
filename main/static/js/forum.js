let forumPosts = JSON.parse(localStorage.getItem('legalForumPosts')) || [
    {
        id: 1,
        title: "Landlord won't return security deposit",
        content: "My landlord is refusing to return my $1500 security deposit, claiming there was damage to the apartment. However, I took pictures when I moved out showing the apartment was in good condition. What are my options?",
        category: "housing",
        author: "Tenant123",
        authorImg: "https://randomuser.me/api/portraits/women/33.jpg",
        date: "2023-05-15T14:30:00Z",
        replies: [
            {
                id: 101,
                content: "In most states, landlords have 30 days to return your deposit with an itemized list of deductions. If they don't, you can sue in small claims court.",
                author: "LegalEagle",
                authorImg: "https://randomuser.me/api/portraits/men/22.jpg",
                date: "2023-05-15T16:45:00Z"
            }
        ],
        upvotes: 5,
        views: 42
    },
    {
        id: 2,
        title: "Fired without warning",
        content: "I was fired from my job yesterday with no warning. I had worked there for 3 years with good performance reviews. Is this legal?",
        category: "employment",
        author: "Anonymous",
        authorImg: "https://randomuser.me/api/portraits/lego/6.jpg",
        date: "2023-05-10T09:15:00Z",
        replies: [],
        upvotes: 3,
        views: 28,
        anonymous: true
    }
];

// Initialize the forum
document.addEventListener('DOMContentLoaded', function() {
    renderForumPosts();
    setupEventListeners();
});

// Render all forum posts
function renderForumPosts(filter = 'all') {
    const container = document.getElementById('forum-container');
    container.innerHTML = '';

    const filteredPosts = filter === 'all' 
        ? forumPosts 
        : forumPosts.filter(post => post.category === filter);

    if (filteredPosts.length === 0) {
        container.innerHTML = '<div class="card"><p>No posts found in this category.</p></div>';
        return;
    }

    filteredPosts.forEach(post => {
        const postElement = document.createElement('div');
        postElement.className = 'forum-post card';
        postElement.innerHTML = `
            <div class="post-author">
                <img src="${post.authorImg}" alt="${post.author}">
                <div class="post-author-info">
                    <div class="post-author-name">${post.author}</div>
                    <div class="post-date">${formatDate(post.date)}</div>
                </div>
                <span class="tag ${post.category}">${getCategoryName(post.category)}</span>
                ${post.anonymous ? '<span class="tag anonymous-badge">Anonymous</span>' : ''}
            </div>
            <h3>${post.title}</h3>
            <div class="post-content">${post.content}</div>
            <div class="post-actions">
                <div class="post-action" onclick="upvotePost(${post.id})">
                    <span>▲</span> <span>${post.upvotes}</span>
                </div>
                <div class="post-action" onclick="toggleReplyForm(${post.id})">
                    <span>💬</span> <span>${post.replies.length}</span>
                </div>
            </div>
            <div class="reply-form" id="reply-form-${post.id}">
                <textarea id="reply-content-${post.id}" placeholder="Write your reply..."></textarea>
                <button class="btn" onclick="submitReply(${post.id})">Post Reply</button>
            </div>
            <div class="replies" id="replies-${post.id}">
                ${renderReplies(post.replies)}
            </div>
        `;
        container.appendChild(postElement);
    });
}

// Render replies for a post
function renderReplies(replies) {
    if (replies.length === 0) return '';
    
    return replies.map(reply => `
        <div class="forum-post card">
            <div class="post-author">
                <img src="${reply.authorImg}" alt="${reply.author}">
                <div class="post-author-info">
                    <div class="post-author-name">${reply.author}</div>
                    <div class="post-date">${formatDate(reply.date)}</div>
                </div>
            </div>
            <div class="post-content">${reply.content}</div>
        </div>
    `).join('');
}

// Format date for display
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString() + ' at ' + date.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
}

// Get category display name
function getCategoryName(category) {
    const categories = {
        'employment': 'Employment',
        'housing': 'Housing',
        'family': 'Family',
        'consumer': 'Consumer',
        'other': 'Other'
    };
    return categories[category] || 'General';
}

// Set up event listeners
function setupEventListeners() {
    // New post button
    document.getElementById('new-post-btn').addEventListener('click', function() {
        document.getElementById('post-form').style.display = 'block';
        this.style.display = 'none';
    });

    // Cancel post button
    document.getElementById('cancel-post').addEventListener('click', function() {
        document.getElementById('post-form').style.display = 'none';
        document.getElementById('new-post-btn').style.display = 'inline-block';
        document.getElementById('post-title').value = '';
        document.getElementById('post-content').value = '';
    });

    // Submit post button
    document.getElementById('submit-post').addEventListener('click', submitPost);

    // Tab switching
    document.querySelectorAll('.forum-tab').forEach(tab => {
        tab.addEventListener('click', function() {
            document.querySelectorAll('.forum-tab').forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            renderForumPosts(this.dataset.tab);
        });
    });
}

// Submit a new post
function submitPost() {
    const title = document.getElementById('post-title').value.trim();
    const content = document.getElementById('post-content').value.trim();
    const category = document.getElementById('post-category').value;
    const isAnonymous = document.getElementById('post-anonymous').checked;

    if (!title || !content || !category) {
        alert('Please fill in all fields');
        return;
    }

    const newPost = {
        id: Date.now(),
        title,
        content,
        category,
        author: isAnonymous ? 'Anonymous' : 'User' + Math.floor(Math.random() * 1000),
        authorImg: isAnonymous ? 'https://randomuser.me/api/portraits/lego/' + Math.floor(Math.random() * 8) + '.jpg' 
                              : 'https://randomuser.me/api/portraits/' + (Math.random() > 0.5 ? 'men' : 'women') + '/' + Math.floor(Math.random() * 99) + '.jpg',
        date: new Date().toISOString(),
        replies: [],
        upvotes: 0,
        views: 0,
        anonymous: isAnonymous
    };

    forumPosts.unshift(newPost);
    savePostsToLocalStorage();
    
    // Reset form and UI
    document.getElementById('post-form').style.display = 'none';
    document.getElementById('new-post-btn').style.display = 'inline-block';
    document.getElementById('post-title').value = '';
    document.getElementById('post-content').value = '';
    document.getElementById('post-category').value = '';
    document.getElementById('post-anonymous').checked = false;

    // Refresh posts display
    const activeTab = document.querySelector('.forum-tab.active').dataset.tab;
    renderForumPosts(activeTab);
}

// Toggle reply form visibility
function toggleReplyForm(postId) {
    const replyForm = document.getElementById(`reply-form-${postId}`);
    replyForm.classList.toggle('active');
}

// Submit a reply
function submitReply(postId) {
    const content = document.getElementById(`reply-content-${postId}`).value.trim();
    
    if (!content) {
        alert('Please write a reply');
        return;
    }

    const post = forumPosts.find(p => p.id === postId);
    if (post) {
        post.replies.push({
            id: Date.now(),
            content,
            author: 'LegalHelper' + Math.floor(Math.random() * 100),
            authorImg: 'https://randomuser.me/api/portraits/' + (Math.random() > 0.5 ? 'men' : 'women') + '/' + Math.floor(Math.random() * 99) + '.jpg',
            date: new Date().toISOString()
        });

        savePostsToLocalStorage();
        document.getElementById(`reply-content-${postId}`).value = '';
        document.getElementById(`reply-form-${postId}`).classList.remove('active');
        
        // Refresh replies display
        document.getElementById(`replies-${postId}`).innerHTML = renderReplies(post.replies);
    }
}

// Upvote a post
function upvotePost(postId) {
    const post = forumPosts.find(p => p.id === postId);
    if (post) {
        post.upvotes++;
        savePostsToLocalStorage();
        
        // Update the display
        const activeTab = document.querySelector('.forum-tab.active').dataset.tab;
        renderForumPosts(activeTab);
    }
}

// Save posts to localStorage
function savePostsToLocalStorage() {
    localStorage.setItem('legalForumPosts', JSON.stringify(forumPosts));
}