// import React from 'react';
// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// import './App.css';

// // Corrected import names
// import StudentTable from './student-form/table';
// import StudentForm from './student-form/form';

// const App: React.FC = () => {
//   return (
//     <Router>
//       <Routes>
//         {/* Redirect root to student-table */}
//         <Route path="/" element={<Navigate to="/student-table" replace />} />

//         {/* Actual Routes */}
//         <Route path="/student-form" element={<StudentForm />} />
//         <Route path="/student-table" element={<StudentTable />} />
//       </Routes>
//     </Router>
//   );
// };

// export default App;


// import React from 'react';
// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// import { Layout } from 'antd';

// import Sidebar from './components/sidebar';
// import StudentForm from './student-form/form';
// import StudentTable from './student-form/table';
// import PurchaseOrderForm from './purchase-order/purchase-order.form';

// const { Sider, Content, Header } = Layout;

// const App: React.FC = () => {
//   return (
//     <Router>
//       <Layout style={{ minHeight: '100vh' }}>
//         <Sider width={200} style={{ background: '#001529' }}>
//           <div
//             style={{
//               height: 64,
//               color: 'white',
//               textAlign: 'center',
//               fontSize: 20,
//               padding: 16,
//               backgroundColor: '#002140',
//             }}
//           >
//             Dashboard
//           </div>
//           <Sidebar />
//         </Sider>

//         <Layout style={{ padding: '0 24px 24px' }}>
//           <Header
//             style={{
//               background: '#fff',
//               padding: 0,
//               height: 64,
//               borderBottom: '1px solid #e8e8e8',
//               marginBottom: 16,
//             }}
//           />
//           <Content
//             style={{
//               background: '#fff',
//               padding: 24,
//               margin: 0,
//               minHeight: 280,
//             }}
//           >
//             <Routes>
//               <Route path="/" element={<Navigate to="/student-table" replace />} />
//               <Route path="/student-form" element={<StudentForm />} />
//               <Route path="/student-table" element={<StudentTable />} />
//               <Route path="/purchase-order" element={<PurchaseOrderForm />} />
//             </Routes>
//           </Content>
//         </Layout>
//       </Layout>
//     </Router>
//   );
// };



// export default App;
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';

import StudentForm from './student-form/form';
import StudentTable from './student-form/table';
import DashboardLayout from './components/dashboardLayout';
import PurchaseOrderForm from './purchase-order/purchase-order.form';
import PurchaseOrderTable from './purchase-order/purchase-order.grid';

const App: React.FC = () => {
  return (
    <Router>
      <DashboardLayout>
        <Routes>
          <Route path="/" element={<Navigate to="/student-form" replace />} />
          <Route path="/" element={<Navigate to="/purchase-order" />} />

          <Route path="student-form" element={<StudentForm />} />
          <Route path="/student-table" element={<StudentTable />} />
          <Route path="/purchase-order" element={<PurchaseOrderForm />} />
          <Route path="/purchase-order-view" element={<PurchaseOrderTable />} />

        </Routes>
      </DashboardLayout>
    </Router>
  );
};

export default App;
