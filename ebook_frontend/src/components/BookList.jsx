import React, { useState, useEffect } from 'react';
import { Input, Table, Image, Spin, Modal, Button, message } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import { getAllActiveBooks } from '../service/book';
import { addItemToCart } from '../service/cart';


const { Search } = Input;

const BookList = () => {

  const [books, setBooks] = useState([]);
  const [filteredBooks, setFilteredBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchText, setSearchText] = useState('');
  const [pagination, setPagination] = useState({ 
    current: 1, 
    pageSize: 10,
    showSizeChanger: true,
    showTotal: (total) => `共 ${total} 条记录`
  });
  const [selectedBook, setSelectedBook] = useState(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [messageApi, contextHolder] = message.useMessage();
  
  const handleAddToCart = async (bookId) => {
 
    try {
      const response = await addItemToCart(bookId, 1);
      if (response) {
        messageApi.success('书籍已成功添加到购物车');
      } else {
        messageApi.error(response?.message || '添加失败');
      }
    } catch (error) {
      console.error('添加到购物车失败', error);
      messageApi.error('添加到购物车失败');
    }
  };

  useEffect(() => {
    fetchBooks();
  }, [pagination.current, pagination.pageSize]);

  const fetchBooks = async () => {
    setLoading(true);
    try {
      const { current, pageSize } = pagination;
      const pageIndex = current - 1;
      const response = await getAllActiveBooks('', pageIndex, pageSize);
      const books = response?.books || [];
      setBooks(books);
      setFilteredBooks(books);
      
      // 更新分页总数
      setPagination(prev => ({
        ...prev,
        total: response?.total || books.length
      }));
    } catch (error) {
      console.error('获取书籍列表失败', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (value) => {
    setSearchText(value);
    if (!value.trim()) {
      setFilteredBooks(books);
      return;
    }
    
    const filtered = books.filter(book => 
      book.title.toLowerCase().includes(value.toLowerCase())
    );
    setFilteredBooks(filtered);
  };

  const handleTableChange = (pagination) => {
    setPagination(pagination);
  };

  const handleRowClick = (record) => {
    setSelectedBook(record);
    setIsModalVisible(true);
  };

  const handleModalClose = () => {
    setIsModalVisible(false);
    setSelectedBook(null);
  };

  const columns = [
    {
      title: '封面',
      dataIndex: 'cover',
      key: 'cover',
      render: (cover) => (
        <Image 
          src={cover} 
          width={60} 
          height={80}
          style={{ objectFit: 'cover' }}
          fallback="/default-book.png"
        />
      ),
    },
    {
      title: '书名',
      dataIndex: 'title',
      key: 'title',
    },
    {
      title: '作者',
      dataIndex: 'author',
      key: 'author',
    },
    {
      title: 'ISBN',
      dataIndex: 'isbn',
      key: 'isbn',
    },
    {
      title: '价格',
      dataIndex: 'price',
      key: 'price',
      align: 'right',
      render: (price) => `¥${(price / 100).toFixed(2)}`
    },
    {
      title: '库存量',
      dataIndex: 'amount',
      key: 'amount',
      align: 'right',
    },
    {
      title: '操作',
      key: 'action',
      align: 'center',
      render: (_, record) => (
        <Button 
          type="primary" 
          onClick={(e) => {
            e.stopPropagation();
            handleAddToCart(record.id);
          }}
        >
          加入购物车
        </Button>
      ),
    },
  ];

  return (
    <div>
      {contextHolder}
      <div style={{ marginBottom: 24 }}>
        <Search
          placeholder="输入书名搜索"
          allowClear
          enterButton={<span><SearchOutlined /> 搜索</span>}
          size="large"
          onSearch={handleSearch}
          onChange={(e) => setSearchText(e.target.value)}
          value={searchText}
          style={{ width: 400 }}
        />
      </div>
      
      <Spin spinning={loading}>
        <Table 
          columns={columns} 
          dataSource={filteredBooks} 
          rowKey="id"
          pagination={pagination}
          onChange={handleTableChange}
          onRow={(record) => ({
            onClick: () => handleRowClick(record)
          })}
        />
        
        <Modal
          title={selectedBook ? selectedBook.title : '书籍详情'}
          open={isModalVisible}
          onCancel={handleModalClose}
          footer={null}
        >
          {selectedBook && (
            <div>
              <p style={{ marginBottom: 16 }}>
                <strong>简介：</strong> {selectedBook.description || '暂无简介'}
              </p>
              <p><strong>作者：</strong> {selectedBook.author}</p>
              <p><strong>价格：</strong> ¥{(selectedBook.price / 100).toFixed(2)}</p>
              <p><strong>库存：</strong> {selectedBook.amount}</p>
            </div>
          )}
        </Modal>
      </Spin>
    </div>
  );
};

export default BookList;
