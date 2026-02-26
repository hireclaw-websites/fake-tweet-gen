/**
 * FakeTweet Generator - JavaScript
 * Tweet generator with download and share functionality
 */

// DOM Elements
const elements = {
    // Inputs
    avatarInput: document.getElementById('avatarInput'),
    nameInput: document.getElementById('nameInput'),
    handleInput: document.getElementById('handleInput'),
    verifiedInput: document.getElementById('verifiedInput'),
    tweetInput: document.getElementById('tweetInput'),
    dateInput: document.getElementById('dateInput'),
    repliesInput: document.getElementById('repliesInput'),
    retweetsInput: document.getElementById('retweetsInput'),
    likesInput: document.getElementById('likesInput'),
    viewsInput: document.getElementById('viewsInput'),
    showViewsInput: document.getElementById('showViewsInput'),
    
    // Preview elements
    previewAvatar: document.getElementById('previewAvatar'),
    previewName: document.getElementById('previewName'),
    previewHandle: document.getElementById('previewHandle'),
    previewVerified: document.getElementById('previewVerified'),
    previewText: document.getElementById('previewText'),
    previewTime: document.getElementById('previewTime'),
    previewReplies: document.getElementById('previewReplies'),
    previewRetweets: document.getElementById('previewRetweets'),
    previewLikes: document.getElementById('previewLikes'),
    previewViews: document.getElementById('previewViews'),
    previewViewsItem: document.getElementById('previewViewsItem'),
    charCount: document.getElementById('charCount'),
    avatarFileName: document.getElementById('avatarFileName'),
    
    // Buttons
    themeToggle: document.getElementById('themeToggle'),
    randomBtn: document.getElementById('randomBtn'),
    resetBtn: document.getElementById('resetBtn'),
    downloadBtn: document.getElementById('downloadBtn'),
    shareBtn: document.getElementById('shareBtn'),
    
    // Container
    tweetContainer: document.getElementById('tweetContainer')
};

// Default avatar SVG
const defaultAvatar = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='50' fill='%23e1e8ed'/%3E%3Ccircle cx='50' cy='40' r='20' fill='%23667785'/%3E%3Cellipse cx='50' cy='85' rx='35' ry='25' fill='%23667785'/%3E%3C/svg%3E`;

// Sample data for randomization
const sampleData = {
    names: [
        'Elon Musk', 'Taylor Swift', 'Cristiano Ronaldo', 'Barack Obama', 
        'Katy Perry', 'Rihanna', 'Justin Bieber', 'Lady Gaga',
        'Narendra Modi', 'Donald Trump', 'Selena Gomez', 'Kim Kardashian',
        'Lionel Messi', 'Beyoncé', 'Neymar Jr', 'Kylie Jenner',
        'Ellen DeGeneres', 'Miley Cyrus', 'Jennifer Lopez', 'Oprah Winfrey'
    ],
    handles: [
        'elonmusk', 'taylorswift13', 'Cristiano', 'BarackObama',
        'katyperry', 'rihanna', 'justinbieber', 'ladygaga',
        'narendramodi', 'realDonaldTrump', 'selenagomez', 'KimKardashian',
        'WeAreMessi', 'Beyonce', 'neymarjr', 'KylieJenner',
        'TheEllenShow', 'MileyCyrus', 'JLo', 'Oprah'
    ],
    tweets: [
        'Just setting up my Twitter',
        'The future is going to be wild 🚀',
        'Love is the answer',
        'Make it happen. Shock everyone.',
        'Believe you can and you\'re halfway there.',
        'The only way to do great work is to love what you do.',
        'Success is not final, failure is not fatal: it is the courage to continue that counts.',
        'Don\'t watch the clock; do what it does. Keep going.',
        'Everything you\'ve ever wanted is on the other side of fear.',
        'Hard work beats talent when talent doesn\'t work hard.',
        'Dream big and dare to fail.',
        'It always seems impossible until it\'s done.',
        'The best time to plant a tree was 20 years ago. The second best time is now.',
        'Your limitation—it\'s only your imagination.',
        'Push yourself, because no one else is going to do it for you.',
        'Great things never come from comfort zones.',
        'Dream it. Wish it. Do it.',
        'Success doesn\'t just find you. You have to go out and get it.',
        'The harder you work for something, the greater you\'ll feel when you achieve it.',
        'Dream bigger. Do bigger.'
    ]
};

// State
let currentAvatar = defaultAvatar;

// Initialize
function init() {
    loadTheme();
    setDefaultDate();
    bindEvents();
    updatePreview();
}

// Theme management
function loadTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
}

// Set default date to now
function setDefaultDate() {
    const now = new Date();
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
    elements.dateInput.value = now.toISOString().slice(0, 16);
}

// Format number with K/M/B suffixes
function formatNumber(num) {
    if (num === 0) return '0';
    if (num >= 1000000000) {
        return (num / 1000000000).toFixed(1).replace(/\.0$/, '') + 'B';
    }
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
    }
    if (num >= 1000) {
        return (num / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
    }
    return num.toLocaleString();
}

// Format date for display
function formatDate(dateString) {
    if (!dateString) {
        const now = new Date();
        return formatDateObject(now);
    }
    const date = new Date(dateString);
    return formatDateObject(date);
}

function formatDateObject(date) {
    const hours = date.getHours();
    const minutes = date.getMinutes().toString().padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    const displayHours = hours % 12 || 12;
    
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const month = months[date.getMonth()];
    const day = date.getDate();
    const year = date.getFullYear();
    
    return `${displayHours}:${minutes} ${ampm} · ${month} ${day}, ${year}`;
}

// Update preview based on inputs
function updatePreview() {
    // Avatar
    elements.previewAvatar.src = currentAvatar;
    
    // Name
    elements.previewName.textContent = elements.nameInput.value || 'Display Name';
    
    // Handle
    const handle = elements.handleInput.value || 'handle';
    elements.previewHandle.textContent = '@' + handle.replace(/^@/, '');
    
    // Verified badge
    elements.previewVerified.style.display = elements.verifiedInput.checked ? 'block' : 'none';
    
    // Tweet text
    elements.previewText.textContent = elements.tweetInput.value || "What's happening?";
    
    // Character count
    elements.charCount.textContent = elements.tweetInput.value.length;
    
    // Date
    elements.previewTime.textContent = formatDate(elements.dateInput.value);
    
    // Stats
    elements.previewReplies.textContent = formatNumber(parseInt(elements.repliesInput.value) || 0);
    elements.previewRetweets.textContent = formatNumber(parseInt(elements.retweetsInput.value) || 0);
    elements.previewLikes.textContent = formatNumber(parseInt(elements.likesInput.value) || 0);
    elements.previewViews.textContent = formatNumber(parseInt(elements.viewsInput.value) || 0);
    
    // Show/hide views
    elements.previewViewsItem.style.display = elements.showViewsInput.checked ? 'flex' : 'none';
}

// Handle avatar upload
function handleAvatarUpload(e) {
    const file = e.target.files[0];
    if (!file) return;
    
    elements.avatarFileName.textContent = file.name;
    
    const reader = new FileReader();
    reader.onload = (event) => {
        currentAvatar = event.target.result;
        updatePreview();
    };
    reader.readAsDataURL(file);
}

// Randomize all fields
function randomize() {
    const randomIndex = Math.floor(Math.random() * sampleData.names.length);
    const tweetIndex = Math.floor(Math.random() * sampleData.tweets.length);
    
    elements.nameInput.value = sampleData.names[randomIndex];
    elements.handleInput.value = sampleData.handles[randomIndex];
    elements.verifiedInput.checked = Math.random() > 0.5;
    elements.tweetInput.value = sampleData.tweets[tweetIndex];
    
    // Random stats
    elements.repliesInput.value = Math.floor(Math.random() * 50000);
    elements.retweetsInput.value = Math.floor(Math.random() * 100000);
    elements.likesInput.value = Math.floor(Math.random() * 500000);
    elements.viewsInput.value = Math.floor(Math.random() * 10000000);
    
    // Random date within last year
    const now = new Date();
    const past = new Date(now.getTime() - Math.random() * 365 * 24 * 60 * 60 * 1000);
    past.setMinutes(past.getMinutes() - past.getTimezoneOffset());
    elements.dateInput.value = past.toISOString().slice(0, 16);
    
    updatePreview();
}

// Reset all fields
function reset() {
    elements.nameInput.value = '';
    elements.handleInput.value = '';
    elements.verifiedInput.checked = false;
    elements.tweetInput.value = '';
    elements.repliesInput.value = '';
    elements.retweetsInput.value = '';
    elements.likesInput.value = '';
    elements.viewsInput.value = '';
    elements.showViewsInput.checked = true;
    elements.avatarFileName.textContent = 'No file chosen';
    currentAvatar = defaultAvatar;
    setDefaultDate();
    updatePreview();
}

// Download tweet as image
async function downloadImage() {
    const tweet = document.querySelector('.tweet');
    
    try {
        elements.downloadBtn.disabled = true;
        elements.downloadBtn.innerHTML = `
            <svg viewBox="0 0 24 24" class="animate-spin">
                <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none" stroke-dasharray="60" stroke-dashoffset="20"/>
            </svg>
            Generating...
        `;
        
        const canvas = await html2canvas(tweet, {
            backgroundColor: null,
            scale: 2,
            useCORS: true,
            allowTaint: true,
            logging: false
        });
        
        const link = document.createElement('a');
        link.download = `tweet-${Date.now()}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
        
    } catch (error) {
        console.error('Error generating image:', error);
        alert('Failed to generate image. Please try again.');
    } finally {
        elements.downloadBtn.disabled = false;
        elements.downloadBtn.innerHTML = `
            <svg viewBox="0 0 24 24"><path d="M12 2.59l5.7 5.7-1.41 1.42L13 6.41V16h-2V6.41l-3.3 3.3-1.41-1.42 5.7-5.7zM21 15l-.02 3.51c0 1.38-1.12 2.49-2.5 2.49H5.5C4.11 21 3 19.88 3 18.5V15h2v3.5c0 .28.22.5.5.5h12.98c.28 0 .5-.22.5-.5L19 15h2z"/></svg>
            Download Image
        `;
    }
}

// Share tweet
async function shareTweet() {
    const tweetText = elements.tweetInput.value || "What's happening?";
    const name = elements.nameInput.value || 'Display Name';
    const handle = elements.handleInput.value || 'handle';
    
    const shareData = {
        title: 'FakeTweet Generator',
        text: `Check out this fake tweet from @${handle}: "${tweetText.substring(0, 100)}${tweetText.length > 100 ? '...' : ''}"`,
        url: window.location.href
    };
    
    try {
        if (navigator.share) {
            await navigator.share(shareData);
        } else {
            // Fallback: copy to clipboard
            const textToCopy = `${shareData.text}\n${shareData.url}`;
            await navigator.clipboard.writeText(textToCopy);
            alert('Tweet info copied to clipboard!');
        }
    } catch (error) {
        console.error('Error sharing:', error);
    }
}

// Bind all events
function bindEvents() {
    // Theme toggle
    elements.themeToggle.addEventListener('click', toggleTheme);
    
    // Avatar upload
    elements.avatarInput.addEventListener('change', handleAvatarUpload);
    
    // Input changes
    elements.nameInput.addEventListener('input', updatePreview);
    elements.handleInput.addEventListener('input', updatePreview);
    elements.verifiedInput.addEventListener('change', updatePreview);
    elements.tweetInput.addEventListener('input', updatePreview);
    elements.dateInput.addEventListener('change', updatePreview);
    elements.repliesInput.addEventListener('input', updatePreview);
    elements.retweetsInput.addEventListener('input', updatePreview);
    elements.likesInput.addEventListener('input', updatePreview);
    elements.viewsInput.addEventListener('input', updatePreview);
    elements.showViewsInput.addEventListener('change', updatePreview);
    
    // Buttons
    elements.randomBtn.addEventListener('click', randomize);
    elements.resetBtn.addEventListener('click', reset);
    elements.downloadBtn.addEventListener('click', downloadImage);
    elements.shareBtn.addEventListener('click', shareTweet);
}

// Start the app
document.addEventListener('DOMContentLoaded', init);
