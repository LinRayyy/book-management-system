// Book Management System - Frontend JavaScript

const API_BASE_URL = 'http://localhost:3000/api';

// DOM Elements
const bookTableBody = document.getElementById('bookTableBody');
const noBooksRow = document.getElementById('noBooksRow');
const totalBooksSpan = document.getElementById('totalBooks');
const addBookForm = document.getElementById('addBookForm');
const searchInput = document.getElementById('searchInput');
const searchButton = document.getElementById('searchButton');
const clearSearchButton = document.getElementById('clearSearch');
const refreshButton = document.getElementById('refreshButton');
const deleteModal = document.getElementById('deleteModal');
const cancelDelete = document.getElementById('cancelDelete');
const confirmDelete = document.getElementById('confirmDelete');

// State
let currentBookIdToDelete = null;
let isSearching = false;
let currentSearchQuery = '';

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadBooks();
    setupEventListeners();
});

// Event Listeners
function setupEventListeners() {
    addBookForm.addEventListener('submit', handleAddBook);
    searchButton.addEventListener('click', handleSearch);
    searchInput.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') handleSearch();
    });
    clearSearchButton.addEventListener('click', clearSearch);
    refreshButton.addEventListener('click', loadBooks);
    cancelDelete.addEventListener('click', hideDeleteModal);
    confirmDelete.addEventListener('click', confirmDeleteBook);
}

// Load books from API
async function loadBooks() {
    showLoading();
    let url = `${API_BASE_URL}/books`;
    if (isSearching && currentSearchQuery) {
        url = `${API_BASE_URL}/books/search?q=${encodeURIComponent(currentSearchQuery)}`;
    }

    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        const books = await response.json();
        renderBooks(books);
        updateBookCount(books.length);
    } catch (error) {
        console.error('Error loading books:', error);
        showMessage('error', '加载图书失败。请检查后端服务器是否正在运行。');
        renderBooks([]);
    } finally {
        hideLoading();
    }
}

// Render books in table
function renderBooks(books) {
    if (books.length === 0) {
        bookTableBody.innerHTML = `
            <tr id="noBooksRow">
                <td colspan="6" class="px-6 py-12 text-center text-gray-500">
                    <i class="fas fa-book-open text-4xl mb-4 block"></i>
                    <p class="text-lg">${isSearching ? '未找到匹配搜索条件的图书。' : '您的图书库还没有图书。添加第一本图书！'}</p>
                </td>
            </tr>
        `;
        return;
    }

    bookTableBody.innerHTML = books.map(book => `
        <tr class="hover:bg-gray-50" data-id="${book.id}">
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">${book.id}</td>
            <td class="px-6 py-4 text-sm text-gray-800 font-semibold">${escapeHtml(book.title)}</td>
            <td class="px-6 py-4 text-sm text-gray-700">${escapeHtml(book.author)}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                <span class="bg-gray-100 px-3 py-1 rounded-full font-mono">${escapeHtml(book.isbn)}</span>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                ${formatDate(book.created_at)}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                <button class="delete-btn text-red-600 hover:text-red-900 transition-colors" data-id="${book.id}">
                    <i class="fas fa-trash mr-1"></i> 删除
                </button>
            </td>
        </tr>
    `).join('');

    // Attach delete event listeners
    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = e.target.closest('.delete-btn').getAttribute('data-id');
            showDeleteModal(id);
        });
    });
}

// Add new book
async function handleAddBook(e) {
    e.preventDefault();

    const title = document.getElementById('title').value.trim();
    const author = document.getElementById('author').value.trim();
    const isbn = document.getElementById('isbn').value.trim();

    if (!title || !author || !isbn) {
        showMessage('error', '请填写所有字段');
        return;
    }

    const bookData = { title, author, isbn };

    try {
        const response = await fetch(`${API_BASE_URL}/books`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(bookData)
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
        }

        const newBook = await response.json();
        showMessage('success', `图书 "${title}" 添加成功！`);
        addBookForm.reset();
        loadBooks();
    } catch (error) {
        console.error('Error adding book:', error);
        showMessage('error', `添加图书失败：${error.message}`);
    }
}

// Search books
function handleSearch() {
    const query = searchInput.value.trim();
    if (query === '') {
        clearSearch();
        return;
    }

    isSearching = true;
    currentSearchQuery = query;
    loadBooks();
}

// Clear search
function clearSearch() {
    isSearching = false;
    currentSearchQuery = '';
    searchInput.value = '';
    loadBooks();
}

// Delete book
function showDeleteModal(bookId) {
    currentBookIdToDelete = bookId;
    deleteModal.classList.remove('hidden');
}

function hideDeleteModal() {
    deleteModal.classList.add('hidden');
    currentBookIdToDelete = null;
}

async function confirmDeleteBook() {
    if (!currentBookIdToDelete) return;

    try {
        const response = await fetch(`${API_BASE_URL}/books/${currentBookIdToDelete}`, {
            method: 'DELETE'
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
        }

        showMessage('success', '图书删除成功！');
        hideDeleteModal();
        loadBooks();
    } catch (error) {
        console.error('Error deleting book:', error);
        showMessage('error', `删除图书失败：${error.message}`);
        hideDeleteModal();
    }
}

// Helper functions
function showLoading() {
    if (!document.querySelector('.spinner')) {
        const spinner = document.createElement('div');
        spinner.className = 'spinner';
        bookTableBody.innerHTML = '';
        bookTableBody.appendChild(spinner);
    }
}

function hideLoading() {
    const spinner = document.querySelector('.spinner');
    if (spinner) spinner.remove();
}

function showMessage(type, text) {
    // Remove existing messages
    const existingMsg = document.querySelector('.message');
    if (existingMsg) existingMsg.remove();

    const message = document.createElement('div');
    message.className = `message message-${type}`;
    message.innerHTML = `
        <span>${escapeHtml(text)}</span>
        <button class="close-message">&times;</button>
    `;

    // Insert after header
    const header = document.querySelector('header');
    header.parentNode.insertBefore(message, header.nextSibling);

    // Close button event
    message.querySelector('.close-message').addEventListener('click', () => {
        message.remove();
    });

    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (message.parentNode) message.remove();
    }, 5000);
}

function updateBookCount(count) {
    totalBooksSpan.textContent = count;
}

function formatDate(dateString) {
    if (!dateString) return '暂无';
    const date = new Date(dateString);
    return date.toLocaleDateString('zh-CN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}