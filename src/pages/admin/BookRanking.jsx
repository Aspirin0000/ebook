import React, { useState, useEffect } from 'react';
import { Card, Table, DatePicker, Button, Spin, message ,Input, Space} from 'antd';
import { getTopBooks } from '../../service/rank';
import moment from 'moment';

const { RangePicker } = DatePicker;

const BookRanking = () => {
  const [loading, setLoading] = useState(false);
  const [topBooks, setTopBooks] = useState([]);
  const [dateRange, setDateRange] = useState([]);
  const [topNumber, setTopNumber] = useState(10);
  
  const fetchTopBooks = async () => {
    if (!dateRange || dateRange.length < 2) {
      message.warning('请选择日期范围');
      return;
    }
    
    setLoading(true);
    try {
      const startTime = dateRange[0].format('YYYY-MM-DD') + 'T00:00:00';
      const endTime = dateRange[1].format('YYYY-MM-DD') + 'T23:59:59';
      
      console.log("调用getTopBooks API参数:", { startTime, endTime, topNumber });
      const data = await getTopBooks(startTime, endTime, topNumber);
      console.log("getTopBooks API返回数据:", data);
      // 后端直接返回数据数组，没有success/data包装
      if (Array.isArray(data)) {
        setTopBooks(data);
      } else {
        message.error('获取图书排行失败');
        setTopBooks([]);
      }
    } catch (error) {
      console.error('获取图书排行失败:', error);
      message.error('获取图书排行失败');
      setTopBooks([]);
    } finally {
      setLoading(false);
    }
  };
  
  const handleDateChange = (dates) => {
    setDateRange(dates);
  };
  
  const handleTopNumberChange = (e) => {
    const value = parseInt(e.target.value);
    if (!isNaN(value) && value > 0) {
      setTopNumber(value);
    }
  };
  
  const columns = [
    {
      title: '排名',
      key: 'rank',
      render: (_, __, index) => index + 1,
    },
    {
      title: '书名',
      dataIndex: 'title',
      key: 'title',
    },
    {
      title: '销量',
      dataIndex: 'sales',
      key: 'sales',
      align: 'right',
    },
  ];
  
  return (
    <Card 
      title="图书销量排行" 
      extra={
        <Button 
          type="primary" 
          onClick={fetchTopBooks}
          disabled={!dateRange || dateRange.length < 2}
        >
          查询
        </Button>
      }
    >
      <div style={{ marginBottom: 16 }}>
        <Space>
          <span>选择日期范围：</span>
          <RangePicker 
            onChange={handleDateChange}
            disabledDate={(current) => current && current > moment().endOf('day')}
          />
          
          <span>显示数量：</span>
          <Input 
            type="number" 
            value={topNumber} 
            onChange={handleTopNumberChange}
            min={1}
            max={100}
            style={{ width: 80 }}
          />
        </Space>
      </div>
      
      <Spin spinning={loading}>
        <Table 
          columns={columns}
          dataSource={topBooks}
          rowKey={(record, index) => index}
          pagination={false}
          locale={{
            emptyText: dateRange && dateRange.length >= 2 
              ? '该时间段内无销售数据' 
              : '请选择日期范围并点击查询按钮'
          }}
        />
      </Spin>
    </Card>
  );
};

export default BookRanking;
