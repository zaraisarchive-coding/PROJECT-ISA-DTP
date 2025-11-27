 function goToSearch() {
    window.location.href = "search.html";
}

function search() {
    // Aksi ketika tombol diklik
    alert("Menu Search Book terbuka!");
    // bisa diganti: window.location.href = "search.html";
}

function review() {
    alert("Menu Review Book terbuka!");
    // window.location.href = "review.html";
}

function wishlist() {
    alert("Menu Wishlist Book terbuka!");
    // window.location.href = "wishlist.html";
}

// ===========================
// 1. SEARCH FUNCTION
// ===========================
async function searchBooks() {
    const query = document.getElementById("searchInput").value.trim();

    if (!query) {
        alert("Masukkan kata kunci pencarian!");
        return;
    }

    const url = `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(query)}&langRestrict=id&maxResults=20`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        displayBooks(data.items);
    } catch (error) {
        console.error(error);
    }
}


// ===========================
// 2. RECOMMENDATION (FICTION BOOKS)
// ===========================
async function loadRecommendations() {
    const url =
        "https://www.googleapis.com/books/v1/volumes?q=subject:fiction&langRestrict=id&maxResults=20";

    try {
        const response = await fetch(url);
        const data = await response.json();

        displayBooks(data.items);
    } catch (error) {
        console.error(error);
    }
}


// ===========================
// 3. LOAD BOOK DETAIL
// ===========================
async function loadBookDetail(bookId) {
    const url = `https://www.googleapis.com/books/v1/volumes/${bookId}`;

    try {
        const response = await fetch(url);
        const book = await response.json();

        showDetailPopup(book);
    } catch (error) {
        console.error(error);
    }
}


// ===========================
// 4. TAMPILKAN HASIL BUKU
// ===========================
function displayBooks(books) {
    const resultContainer = document.getElementById("result");

    if (!resultContainer) {
        console.warn("DIV #result belum dibuat di HTML kamu.");
        return;
    }

    resultContainer.innerHTML = "";

    books.forEach(b => {
        const info = b.volumeInfo;

        const card = document.createElement("div");
        card.className = "book-card";

        card.innerHTML = `
            <img src="${info.imageLinks?.thumbnail || 'default.jpg'}" class="cover">
            <h3>${info.title}</h3>
            <p>${info.authors ? info.authors.join(", ") : "Unknown Author"}</p>
            <button onclick="loadBookDetail('${b.id}')">Detail</button>
        `;

        resultContainer.appendChild(card);
    });
}


// ===========================
// 5. POPUP DETAIL BUKU
// ===========================
function showDetailPopup(book) {
    const info = book.volumeInfo;

    const popup = document.createElement("div");
    popup.className = "popup";

    popup.innerHTML = `
        <div class="popup-content">
            <span class="close" onclick="this.parentElement.parentElement.remove()">×</span>
            <h2>${info.title}</h2>
            <img src="${info.imageLinks?.thumbnail || 'default.jpg'}" class="detail-cover">
            <p><strong>Penulis:</strong> ${info.authors ? info.authors.join(", ") : "Tidak ada"}</p>
            <p><strong>Penerbit:</strong> ${info.publisher || "Tidak ada"}</p>
            <p><strong>Deskripsi:</strong> ${info.description || "Tidak ada deskripsi"}</p>
        </div>
    `;

    document.body.appendChild(popup);
}


// ===========================
// AUTO LOAD RECOMMENDED BOOKS
// ===========================
window.onload = loadRecommendations;



