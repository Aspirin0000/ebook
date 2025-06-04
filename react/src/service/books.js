// 基础 URL
const API_BASE_URL = '/api/books';
const COVER_BASE_URL = '/covers/'; // 封面基础 URL

// 获取书籍列表并添加封面 URL
export const fetchBookList = async () => {
    try {
        const response = await fetch(`${API_BASE_URL}`);
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const books = await response.json();

        // 为每本书添加封面 URL
        const booksWithCovers = books.map(book => {
            return {
                ...book,
                cover: `${COVER_BASE_URL}${book.id}.png`
            };
        });

        return { books: booksWithCovers };
    } catch (error) {
        console.error('Error fetching book list:', error);
        throw error;
    }
};