import React from 'react';

interface Props {
  children: React.ReactNode;
}

// components/DashboardLayout.tsx

const DashboardLayout: React.FC<Props> = ({ children }) => {
  return (
    <div style={{ display: 'flex', height: '100vh' }}>
      {/* Sidebar */}
      <div style={{
        width: 220,
        backgroundColor: '#001529',
        color: 'white',
        paddingTop: 20,
        display: 'flex',
        flexDirection: 'column',
        position: 'fixed',
        height:'100vh',
        left: 0,
        top:0,
      }}>
        <h3 style={{ textAlign: 'center', color: 'white' }}>Dashboard</h3>
        <a href="/student-form" style={linkStyle}>Student Master</a>
        <a href="/purchase-order" style={linkStyle}>Purchase Order Master</a>
      </div>

      {/* Main content wrapper */}
      <div 
      style={{
        flex: 1,
        // backgroundColor: '#f0f2f5',
        padding: 24,    // this is enough spacing
        width:'100%'
      }}
      >
        {children}
      </div>
    </div>
  );
};


const linkStyle: React.CSSProperties = {
  padding: '10px 20px',
  textDecoration: 'none',
  color: 'white',
  backgroundColor: '#1677ff',
  margin: '8px 16px',
  borderRadius: 4,
};

export default DashboardLayout;
