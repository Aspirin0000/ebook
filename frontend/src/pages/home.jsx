import React from 'react';
import { Layout, Breadcrumb, theme } from 'antd';
import LayoutSider from '../components/LayoutSider';
import BookList from '../components/BookList';

const { Header, Content, Footer } = Layout;

const HomePage = () => {
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <LayoutSider />
      <Layout>
        <Header style={{ padding: 0, background: colorBgContainer }} />
        <Content style={{ margin: '0 16px' }}>
          <Breadcrumb style={{ margin: '16px 0' }} 
            items={[{ title: '首页' }, { title: '书籍列表' }]} 
          />
          <div
            style={{
              padding: 24,
              minHeight: 360,
              background: colorBgContainer,
              borderRadius: borderRadiusLG,
            }}
          >
            <BookList />
          </div>
        </Content>
        <Footer style={{ textAlign: 'center' }}>
          eBook ©AspirinZ {new Date().getFullYear()} 
        </Footer>
      </Layout>
    </Layout>
  );
};

export default HomePage;
