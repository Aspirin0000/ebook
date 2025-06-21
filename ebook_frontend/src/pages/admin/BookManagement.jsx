import React, { useState, useEffect, useRef } from 'react';
import { Table, Button, Input, Popconfirm, message, Card, Space, DatePicker, Form, Modal, Spin, Upload } from 'antd';
import { SearchOutlined, PlusOutlined, EditOutlined, DeleteOutlined, UploadOutlined } from '@ant-design/icons';
import { getAllBooks, createBook, updateBook, deleteBook, updateCover } from '../../service/book';
const { RangePicker } = DatePicker;

const BookManagement = () => {
  const [books, setBooks] = useState([]);
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 10,
    total: 0,
  });
  const [messageApi, contextHolder] = message.useMessage();
  const [loading, setLoading] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [selectedDate, setSelectedDate] = useState(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [currentBook, setCurrentBook] = useState(null);
  const [coverFile, setCoverFile] = useState(null);
  const [coverLoading, setCoverLoading] = useState(false);
  const [form] = Form.useForm();
  const fileInputRef = useRef(null);
  
  const fetchBooks = async (page = pagination.current, size = pagination.pageSize) => {
    setLoading(true);
    try {
      const pageIndex = page - 1;
      const res = await getAllBooks(searchText, pageIndex, size);
      
      if (res) {
        // 直接使用API返回的数据结构
        const booksData = res.books || res.content || [];
        const total = res.total || res.totalElements || 0;
        
        setBooks(booksData);
        setPagination({
          current: page,
          pageSize: size,
          total: total,
          showTotal: total => `共 ${total} 条`,
          showSizeChanger: true
        });
      } else {
        setBooks([]);
        setPagination({
          ...pagination,
          total: 0
        });
      }
    } catch (error) {
      console.error('获取书籍失败:', error);
      messageApi.error('获取书籍失败');
      setBooks([]);
      setPagination({
        ...pagination,
        total: 0
      });
    } finally {
      setLoading(false);
    }
  };
  
  useEffect(() => {
    fetchBooks();
  }, [searchText]);
  
  const handleSearch = (value) => {
    setSearchText(value);
  };
  
  const handleDateChange = (dates) => {
    setSelectedDate(dates);
  };
  
  const handleAddBook = () => {
    setCurrentBook(null);
    form.resetFields();
    setIsModalVisible(true);
  };
  
  const handleEditBook = (book) => {
    setCurrentBook(book);
    setCoverFile(null); // 重置封面文件
    form.setFieldsValue({
      ...book,
      amount: book.amount
    });
    setIsModalVisible(true);
  };
  
  const handleCoverChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
      setCoverFile(file);
    } else {
      messageApi.warning('请选择图片文件');
    }
  };
  
  const handleCoverUpload = async () => {
    if (!coverFile) {
      messageApi.warning('请先选择封面图片');
      return;
    }
    
    if (!currentBook || !currentBook.id) {
      messageApi.error('无法获取书籍ID');
      return;
    }
    
    setCoverLoading(true);
    try {
      const res = await updateCover(currentBook.id, coverFile);
      if (res) {
        messageApi.success('封面更新成功');
        // 刷新书籍列表
        fetchBooks();
      } else {
        messageApi.error(res?.message || '封面更新失败');
      }
    } catch (error) {
      console.error('封面更新失败:', error);
      messageApi.error('封面更新失败');
    } finally {
      setCoverLoading(false);
    }
  };
  
  const handleDeleteBook = async (id) => {
    try {
      const res = await deleteBook(id);
      if (res && res.success) {
        messageApi.success('书籍已删除');
        fetchBooks();
      } else {
        messageApi.error(res?.message || '删除书籍失败');
      }
    } catch (error) {
      console.error(`删除书籍失败 (ID: ${id}):`, error);
      messageApi.error('删除书籍失败');
    }
  };
  
  const handleSaveBook = async () => {
    try {
      const values = await form.validateFields();
      values.stock = values.amount;
      delete values.amount;
      if (currentBook) {
        // 更新书籍
        const res = await updateBook(currentBook.id, values);
      if (res ) {
        await messageApi.success('书籍更新成功',0.5);
        window.location.href = window.location.href;
      } else {
        messageApi.error(res?.message || '更新书籍失败');
      }
      } else {
        // 添加新书籍
        const res = await createBook(values);
        if (res) {
          await messageApi.success('书籍添加成功',0.5);
            window.location.href = window.location.href;
        } else {
          messageApi.error(res?.message || '添加书籍失败');
        }
      }
      setIsModalVisible(false);
    } catch (error) {
      console.log('验证失败:', error);
    }
  };

  
  const columns = [
    {
      title: '书籍ID',
      dataIndex: 'id',
      key: 'id',
      sorter: (a, b) => a.id - b.id,
    },
    {
      title: 'ISBN',
      dataIndex: 'isbn',
      key: 'isbn',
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
      title: '价格',
      dataIndex: 'price',
      key: 'price',
      render: (price) => `¥${(price/100).toFixed(2)}`,
      align: 'right',
    },
    {
      title: '库存',
      dataIndex: 'amount',
      key: 'amount',
      align: 'right',
    },
    {
      title: '操作',
      key: 'action',
      render: (_, record) => (
        <Space size="small">
          <Button 
            type="link" 
            icon={<EditOutlined />}
            onClick={() => handleEditBook(record)}
          >
            编辑
          </Button>
          <Popconfirm 
            title="确定要删除此书籍吗?" 
            onConfirm={() => handleDeleteBook(record.id)}
            okText="是" 
            cancelText="否"
          >
            <Button type="link" danger icon={<DeleteOutlined />}>删除</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];
  
  return (
   
    <div style={{ padding: '24px' }}>
      <h2>书籍管理</h2>
      
      <Card style={{ marginBottom: 24 }}>
        <Space>
          <Input.Search 
            placeholder="搜索书名或作者"
            prefix={<SearchOutlined />}
            style={{ width: 300 }}
            onSearch={value => setSearchText(value)}
          />

          <Button 
            type="primary" 
            icon={<PlusOutlined />}
            onClick={handleAddBook}
        >
          添加书籍
        </Button>
      </Space>
    </Card>
    
    {/* 文件输入隐藏元素 */}
    <input 
      type="file" 
      ref={fileInputRef}
      style={{ display: 'none' }} 
      accept="image/*"
      onChange={handleCoverChange}
    />
       {contextHolder}
      <Spin spinning={loading}>
        <Table 
          columns={columns} 
          dataSource={books} 
          rowKey="id"
          pagination={pagination}
          onChange={(pagination, filters, sorter) => {
            fetchBooks(pagination.current, pagination.pageSize);
          }}
          locale={{
            emptyText: '暂无书籍数据'
          }}
        />
      </Spin>
      
      <Modal
        title={currentBook ? "编辑书籍" : "添加书籍"}
        visible={isModalVisible}
        onOk={handleSaveBook}
        onCancel={() => setIsModalVisible(false)}
        okText="保存"
        cancelText="取消"
      >
        <Form
          form={form}
          layout="vertical"
          initialValues={currentBook || { price: 0, amount: 0 }}
        >
          <Form.Item 
            name="title" 
            label="书名"
            rules={[{ required: true, message: '请输入书名' }]}
          >
            <Input placeholder="书名" />
          </Form.Item>
          
          <Form.Item 
            name="author" 
            label="作者"
            rules={[{ required: true, message: '请输入作者' }]}
          >
            <Input placeholder="作者" />
          </Form.Item>
          
          <Form.Item 
            name="description" 
            label="描述"
          >
            <Input.TextArea 
              placeholder="书籍描述" 
              autoSize={{ minRows: 3, maxRows: 6 }} 
            />
          </Form.Item>
          
          <Form.Item 
            name="price" 
            label="价格"
            rules={[{ required: true, message: '请输入价格' }]}
          >
            <Input type="number" placeholder="价格" addonAfter="分" />
          </Form.Item>
          
          <Form.Item 
            name="isbn" 
            label="ISBN"
            rules={[{ required: true, message: '请输入ISBN' }]}
          >
            <Input placeholder="ISBN" />
          </Form.Item>
          
          <Form.Item 
            name="amount" 
            label="库存数量"
            rules={[{ required: true, message: '请输入库存数量' }]}
          >
            <Input type="number" placeholder="库存数量" />
          </Form.Item>
          
          {/* 封面更新区域 */}
          <Form.Item label="封面">
            {currentBook?.cover && (
              <div style={{ marginBottom: 10 }}>
                <img 
                  src={currentBook.cover} 
                  alt="当前封面" 
                  style={{ maxWidth: 200, maxHeight: 200, border: '1px solid #eee' }}
                />
              </div>
            )}
            
            <Space>
              <Button
                icon={<UploadOutlined />}
                onClick={() => fileInputRef.current.click()}
              >
                选择封面图片
              </Button>
              
              <Button
                type="primary"
                onClick={handleCoverUpload}
                loading={coverLoading}
                disabled={!coverFile}
              >
                上传封面
              </Button>
            </Space>
            
            {coverFile && (
              <div style={{ marginTop: 8 }}>
                已选择: {coverFile.name} 
                <Button 
                  type="link" 
                  size="small"
                  onClick={() => setCoverFile(null)}
                >
                  取消选择
                </Button>
              </div>
            )}
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default BookManagement;
