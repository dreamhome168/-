import React, { useState } from 'react';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchTerm, setSearchTerm] = useState('');
  
  // 範例資料
  const [properties, setProperties] = useState([
    { id: 1, name: '日落公寓 101', address: '台北市中山區民生東路123號', type: '公寓', rent: 25000, status: '已出租', tenantId: 1 },
    { id: 2, name: '市中心大廈 5B', address: '台北市信義區忠孝東路456號', type: '大廈', rent: 35000, status: '已出租', tenantId: 2 },
    { id: 3, name: '花園別墅', address: '台中市西屯區文心路789號', type: '透天厝', rent: 45000, status: '空置', tenantId: null },
  ]);

  const [tenants, setTenants] = useState([
    { id: 1, name: '陳偉', email: 'chen.wei@email.com', phone: '0912-345-678', propertyId: 1, leaseStart: '2024-01-01', leaseEnd: '2025-01-01' },
    { id: 2, name: '林美玲', email: 'lin.meiling@email.com', phone: '0923-456-789', propertyId: 2, leaseStart: '2024-03-01', leaseEnd: '2025-03-01' },
  ]);

  const [payments, setPayments] = useState([
    { id: 1, tenantId: 1, propertyId: 1, amount: 25000, date: '2024-02-01', status: '已付款', method: '銀行轉帳', prevReading: 1500, currentReading: 1650, electricityCost: 450 },
    { id: 2, tenantId: 2, propertyId: 2, amount: 35000, date: '2024-02-01', status: '已付款', method: '現金', prevReading: 2100, currentReading: 2280, electricityCost: 540 },
    { id: 3, tenantId: 1, propertyId: 1, amount: 25000, date: '2024-03-01', status: '待付款', method: '銀行轉帳', prevReading: 1650, currentReading: 1800, electricityCost: 450 },
  ]);

  const [maintenance, setMaintenance] = useState([
    { id: 1, propertyId: 1, title: '修理水龍頭漏水', description: '廚房水槽滴水', status: '處理中', priority: '中', date: '2024-02-10', cost: 1500 },
    { id: 2, propertyId: 2, title: '冷氣維護', description: '年度冷氣檢查', status: '已完成', priority: '低', date: '2024-01-20', cost: 3000 },
    { id: 3, propertyId: 1, title: '更換門鎖', description: '大門門鎖損壞', status: '待處理', priority: '高', date: '2024-02-11', cost: 2500 },
  ]);

  const [contracts, setContracts] = useState([
    { id: 1, propertyId: 1, tenantId: 1, startDate: '2024-01-01', endDate: '2025-01-01', rent: 25000, deposit: 50000, status: '有效' },
    { id: 2, propertyId: 2, tenantId: 2, startDate: '2024-03-01', endDate: '2025-03-01', rent: 35000, deposit: 70000, status: '有效' },
  ]);

  // 彈窗狀態
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('');
  const [editingItem, setEditingItem] = useState(null);

  // 表單資料
  const [formData, setFormData] = useState({});

  const openModal = (type, item = null) => {
    setModalType(type);
    setEditingItem(item);
    setFormData(item || {});
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setModalType('');
    setEditingItem(null);
    setFormData({});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (modalType === 'property') {
      if (editingItem) {
        setProperties(properties.map(p => p.id === editingItem.id ? { ...formData, id: editingItem.id } : p));
      } else {
        setProperties([...properties, { ...formData, id: Date.now() }]);
      }
    } else if (modalType === 'tenant') {
      if (editingItem) {
        setTenants(tenants.map(t => t.id === editingItem.id ? { ...formData, id: editingItem.id } : t));
      } else {
        setTenants([...tenants, { ...formData, id: Date.now() }]);
      }
    } else if (modalType === 'payment') {
      if (editingItem) {
        setPayments(payments.map(p => p.id === editingItem.id ? { ...formData, id: editingItem.id } : p));
      } else {
        setPayments([...payments, { ...formData, id: Date.now() }]);
      }
    } else if (modalType === 'maintenance') {
      if (editingItem) {
        setMaintenance(maintenance.map(m => m.id === editingItem.id ? { ...formData, id: editingItem.id } : m));
      } else {
        setMaintenance([...maintenance, { ...formData, id: Date.now() }]);
      }
    } else if (modalType === 'contract') {
      if (editingItem) {
        setContracts(contracts.map(c => c.id === editingItem.id ? { ...formData, id: editingItem.id } : c));
      } else {
        setContracts([...contracts, { ...formData, id: Date.now() }]);
      }
    }
    
    closeModal();
  };

  const handleDelete = (type, id) => {
    if (window.confirm('確定要刪除此項目嗎？')) {
      if (type === 'property') setProperties(properties.filter(p => p.id !== id));
      if (type === 'tenant') setTenants(tenants.filter(t => t.id !== id));
      if (type === 'payment') setPayments(payments.filter(p => p.id !== id));
      if (type === 'maintenance') setMaintenance(maintenance.filter(m => m.id !== id));
      if (type === 'contract') setContracts(contracts.filter(c => c.id !== id));
    }
  };

  const getTenantName = (tenantId) => {
    const tenant = tenants.find(t => t.id === tenantId);
    return tenant ? tenant.name : '無';
  };

  const getPropertyName = (propertyId) => {
    const property = properties.find(p => p.id === propertyId);
    return property ? property.name : '無';
  };

  const generateReport = () => {
    const totalProperties = properties.length;
    const occupiedProperties = properties.filter(p => p.status === '已出租').length;
    const totalRent = properties.filter(p => p.status === '已出租').reduce((sum, p) => sum + p.rent, 0);
    const pendingPayments = payments.filter(p => p.status === '待付款').length;
    const totalPendingAmount = payments.filter(p => p.status === '待付款').reduce((sum, p) => sum + p.amount, 0);
    const activeMaintenance = maintenance.filter(m => m.status !== '已完成').length;

    alert(`物業管理報告\n\n總物業數: ${totalProperties}\n已出租: ${occupiedProperties}\n空置: ${totalProperties - occupiedProperties}\n\n每月租金收入: NT$${totalRent.toLocaleString()}\n待付款項: ${pendingPayments} (NT$${totalPendingAmount.toLocaleString()})\n待處理維修請求: ${activeMaintenance}`);
  };

  const DashboardTab = () => (
    <div>
      <div className="mb-6 flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">儀表板總覽</h2>
        <button onClick={generateReport} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          <span>📊</span>
          產生報告
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-6 rounded-xl text-white shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-4xl">🏢</span>
            <span className="text-3xl font-bold">{properties.length}</span>
          </div>
          <p className="text-blue-100">總物業數</p>
          <p className="text-sm mt-2">已出租: {properties.filter(p => p.status === '已出租').length}</p>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 p-6 rounded-xl text-white shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-4xl">👥</span>
            <span className="text-3xl font-bold">{tenants.length}</span>
          </div>
          <p className="text-green-100">活躍租戶</p>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 p-6 rounded-xl text-white shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-4xl">💰</span>
            <span className="text-3xl font-bold">{payments.filter(p => p.status === '待付款').length}</span>
          </div>
          <p className="text-purple-100">待收款項</p>
          <p className="text-sm mt-2">NT${payments.filter(p => p.status === '待付款').reduce((sum, p) => sum + p.amount, 0).toLocaleString()}</p>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-orange-600 p-6 rounded-xl text-white shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-4xl">🔧</span>
            <span className="text-3xl font-bold">{maintenance.filter(m => m.status !== '已完成').length}</span>
          </div>
          <p className="text-orange-100">待處理維修</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-md">
          <h3 className="text-lg font-semibold mb-4">最近付款記錄</h3>
          <div className="space-y-3">
            {payments.slice(0, 5).map(payment => (
              <div key={payment.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium">{getTenantName(payment.tenantId)}</p>
                  <p className="text-sm text-gray-600">{payment.date}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold">NT${payment.amount.toLocaleString()}</p>
                  <span className={`text-xs px-2 py-1 rounded-full ${payment.status === '已付款' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                    {payment.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md">
          <h3 className="text-lg font-semibold mb-4">維修請求</h3>
          <div className="space-y-3">
            {maintenance.slice(0, 5).map(item => (
              <div key={item.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium">{item.title}</p>
                  <p className="text-sm text-gray-600">{getPropertyName(item.propertyId)}</p>
                </div>
                <div className="text-right">
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    item.priority === '高' ? 'bg-red-100 text-red-700' : 
                    item.priority === '中' ? 'bg-yellow-100 text-yellow-700' : 
                    'bg-green-100 text-green-700'
                  }`}>
                    {item.priority}
                  </span>
                  <p className="text-xs text-gray-600 mt-1">{item.status}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const PropertiesTab = () => (
    <div>
      <div className="mb-6 flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">物業管理</h2>
        <button onClick={() => openModal('property')} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          <span>➕</span>
          新增物業
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">名稱</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">地址</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">類型</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">租金</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">狀態</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {properties.map(property => (
              <tr key={property.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm font-medium text-gray-900">{property.name}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{property.address}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{property.type}</td>
                <td className="px-6 py-4 text-sm text-gray-900">NT${property.rent.toLocaleString()}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 text-xs rounded-full ${property.status === '已出租' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}`}>
                    {property.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm">
                  <div className="flex gap-2">
                    <button onClick={() => openModal('property', property)} className="text-blue-600 hover:text-blue-800">
                      ✏️
                    </button>
                    <button onClick={() => handleDelete('property', property.id)} className="text-red-600 hover:text-red-800">
                      🗑️
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const TenantsTab = () => (
    <div>
      <div className="mb-6 flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">租戶管理</h2>
        <button onClick={() => openModal('tenant')} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          <span>➕</span>
          新增租戶
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">姓名</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">電子郵件</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">電話</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">物業</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">租約期間</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {tenants.map(tenant => (
              <tr key={tenant.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm font-medium text-gray-900">{tenant.name}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{tenant.email}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{tenant.phone}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{getPropertyName(tenant.propertyId)}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{tenant.leaseStart} ~ {tenant.leaseEnd}</td>
                <td className="px-6 py-4 text-sm">
                  <div className="flex gap-2">
                    <button onClick={() => openModal('tenant', tenant)} className="text-blue-600 hover:text-blue-800">
                      ✏️
                    </button>
                    <button onClick={() => handleDelete('tenant', tenant.id)} className="text-red-600 hover:text-red-800">
                      🗑️
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const PaymentsTab = () => (
    <div>
      <div className="mb-6 flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">付款記錄</h2>
        <button onClick={() => openModal('payment')} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          <span>➕</span>
          記錄付款
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-md overflow-hidden overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">日期</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">租戶</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">物業</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">租金</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">前期度數</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">本期度數</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">電費</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">總計</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">付款方式</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">狀態</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {payments.map(payment => {
              const totalAmount = payment.amount + (payment.electricityCost || 0);
              const usage = (payment.currentReading || 0) - (payment.prevReading || 0);
              return (
                <tr key={payment.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm text-gray-900">{payment.date}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{getTenantName(payment.tenantId)}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{getPropertyName(payment.propertyId)}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">NT${payment.amount.toLocaleString()}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{payment.prevReading || '-'}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{payment.currentReading || '-'}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {payment.electricityCost ? (
                      <div>
                        <div className="font-medium">NT${payment.electricityCost.toLocaleString()}</div>
                        <div className="text-xs text-gray-500">{usage} 度</div>
                      </div>
                    ) : '-'}
                  </td>
                  <td className="px-6 py-4 text-sm font-bold text-gray-900">NT${totalAmount.toLocaleString()}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{payment.method}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 text-xs rounded-full ${payment.status === '已付款' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                      {payment.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <div className="flex gap-2">
                      <button onClick={() => openModal('payment', payment)} className="text-blue-600 hover:text-blue-800">
                        ✏️
                      </button>
                      <button onClick={() => handleDelete('payment', payment.id)} className="text-red-600 hover:text-red-800">
                        🗑️
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );

  const MaintenanceTab = () => (
    <div>
      <div className="mb-6 flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">維修管理</h2>
        <button onClick={() => openModal('maintenance')} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          <span>➕</span>
          新增維修
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">日期</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">物業</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">標題</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">優先級</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">狀態</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">費用</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {maintenance.map(item => (
              <tr key={item.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm text-gray-900">{item.date}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{getPropertyName(item.propertyId)}</td>
                <td className="px-6 py-4 text-sm font-medium text-gray-900">{item.title}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    item.priority === '高' ? 'bg-red-100 text-red-700' : 
                    item.priority === '中' ? 'bg-yellow-100 text-yellow-700' : 
                    'bg-green-100 text-green-700'
                  }`}>
                    {item.priority}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    item.status === '已完成' ? 'bg-green-100 text-green-700' : 
                    item.status === '處理中' ? 'bg-blue-100 text-blue-700' : 
                    'bg-gray-100 text-gray-700'
                  }`}>
                    {item.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-900">NT${item.cost.toLocaleString()}</td>
                <td className="px-6 py-4 text-sm">
                  <div className="flex gap-2">
                    <button onClick={() => openModal('maintenance', item)} className="text-blue-600 hover:text-blue-800">
                      ✏️
                    </button>
                    <button onClick={() => handleDelete('maintenance', item.id)} className="text-red-600 hover:text-red-800">
                      🗑️
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const ContractsTab = () => (
    <div>
      <div className="mb-6 flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">合約管理</h2>
        <button onClick={() => openModal('contract')} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          <span>➕</span>
          新增合約
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">物業</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">租戶</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">開始日期</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">結束日期</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">租金</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">押金</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">狀態</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {contracts.map(contract => (
              <tr key={contract.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm text-gray-600">{getPropertyName(contract.propertyId)}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{getTenantName(contract.tenantId)}</td>
                <td className="px-6 py-4 text-sm text-gray-900">{contract.startDate}</td>
                <td className="px-6 py-4 text-sm text-gray-900">{contract.endDate}</td>
                <td className="px-6 py-4 text-sm font-medium text-gray-900">NT${contract.rent.toLocaleString()}</td>
                <td className="px-6 py-4 text-sm text-gray-900">NT${contract.deposit.toLocaleString()}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 text-xs rounded-full ${contract.status === '有效' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}`}>
                    {contract.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm">
                  <div className="flex gap-2">
                    <button onClick={() => openModal('contract', contract)} className="text-blue-600 hover:text-blue-800">
                      ✏️
                    </button>
                    <button onClick={() => handleDelete('contract', contract.id)} className="text-red-600 hover:text-red-800">
                      🗑️
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderModal = () => {
    if (!showModal) return null;

    const modalTitles = {
      property: '物業',
      tenant: '租戶',
      payment: '付款',
      maintenance: '維修',
      contract: '合約'
    };

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          <h3 className="text-xl font-bold mb-4">
            {editingItem ? '編輯' : '新增'}{modalTitles[modalType]}
          </h3>
          
          <form onSubmit={handleSubmit}>
            {modalType === 'property' && (
              <>
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-1">物業名稱</label>
                  <input type="text" value={formData.name || ''} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full p-2 border rounded-lg" required />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-1">地址</label>
                  <input type="text" value={formData.address || ''} onChange={(e) => setFormData({...formData, address: e.target.value})} className="w-full p-2 border rounded-lg" required />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-1">類型</label>
                  <select value={formData.type || ''} onChange={(e) => setFormData({...formData, type: e.target.value})} className="w-full p-2 border rounded-lg" required>
                    <option value="">選擇類型</option>
                    <option value="公寓">公寓</option>
                    <option value="大廈">大廈</option>
                    <option value="透天厝">透天厝</option>
                    <option value="套房">套房</option>
                  </select>
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-1">每月租金 (NT$)</label>
                  <input type="number" value={formData.rent || ''} onChange={(e) => setFormData({...formData, rent: parseInt(e.target.value)})} className="w-full p-2 border rounded-lg" required />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-1">狀態</label>
                  <select value={formData.status || ''} onChange={(e) => setFormData({...formData, status: e.target.value})} className="w-full p-2 border rounded-lg" required>
                    <option value="">選擇狀態</option>
                    <option value="空置">空置</option>
                    <option value="已出租">已出租</option>
                  </select>
                </div>
              </>
            )}

            {modalType === 'tenant' && (
              <>
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-1">姓名</label>
                  <input type="text" value={formData.name || ''} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full p-2 border rounded-lg" required />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-1">電子郵件</label>
                  <input type="email" value={formData.email || ''} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full p-2 border rounded-lg" required />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-1">電話</label>
                  <input type="tel" value={formData.phone || ''} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="w-full p-2 border rounded-lg" required />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-1">物業</label>
                  <select value={formData.propertyId || ''} onChange={(e) => setFormData({...formData, propertyId: parseInt(e.target.value)})} className="w-full p-2 border rounded-lg" required>
                    <option value="">選擇物業</option>
                    {properties.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                  </select>
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-1">租約開始日期</label>
                  <input type="date" value={formData.leaseStart || ''} onChange={(e) => setFormData({...formData, leaseStart: e.target.value})} className="w-full p-2 border rounded-lg" required />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-1">租約結束日期</label>
                  <input type="date" value={formData.leaseEnd || ''} onChange={(e) => setFormData({...formData, leaseEnd: e.target.value})} className="w-full p-2 border rounded-lg" required />
                </div>
              </>
            )}

            {modalType === 'payment' && (
              <>
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-1">租戶</label>
                  <select value={formData.tenantId || ''} onChange={(e) => setFormData({...formData, tenantId: parseInt(e.target.value)})} className="w-full p-2 border rounded-lg" required>
                    <option value="">選擇租戶</option>
                    {tenants.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                  </select>
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-1">物業</label>
                  <select value={formData.propertyId || ''} onChange={(e) => setFormData({...formData, propertyId: parseInt(e.target.value)})} className="w-full p-2 border rounded-lg" required>
                    <option value="">選擇物業</option>
                    {properties.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                  </select>
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-1">租金金額 (NT$)</label>
                  <input type="number" value={formData.amount || ''} onChange={(e) => setFormData({...formData, amount: parseInt(e.target.value)})} className="w-full p-2 border rounded-lg" required />
                </div>
                
                <div className="bg-blue-50 p-4 rounded-lg mb-4">
                  <h4 className="font-semibold text-sm mb-3 text-blue-900">⚡ 電費計算</h4>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-medium mb-1">前期度數</label>
                      <input 
                        type="number" 
                        value={formData.prevReading || ''} 
                        onChange={(e) => {
                          const prev = parseInt(e.target.value) || 0;
                          const current = formData.currentReading || 0;
                          const usage = Math.max(0, current - prev);
                          const cost = usage * 3;
                          setFormData({...formData, prevReading: prev, electricityCost: cost});
                        }} 
                        className="w-full p-2 border rounded-lg" 
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">本期度數</label>
                      <input 
                        type="number" 
                        value={formData.currentReading || ''} 
                        onChange={(e) => {
                          const current = parseInt(e.target.value) || 0;
                          const prev = formData.prevReading || 0;
                          const usage = Math.max(0, current - prev);
                          const cost = usage * 3;
                          setFormData({...formData, currentReading: current, electricityCost: cost});
                        }} 
                        className="w-full p-2 border rounded-lg" 
                      />
                    </div>
                  </div>
                  {formData.prevReading && formData.currentReading && (
                    <div className="mt-3 p-2 bg-white rounded border border-blue-200">
                      <div className="text-sm text-gray-600">用電量: <span className="font-semibold">{(formData.currentReading || 0) - (formData.prevReading || 0)} 度</span></div>
                      <div className="text-sm text-gray-600">電費: <span className="font-semibold text-blue-700">NT${(formData.electricityCost || 0).toLocaleString()}</span></div>
                      <div className="text-sm font-bold text-gray-900 mt-1">總付款金額: NT${((formData.amount || 0) + (formData.electricityCost || 0)).toLocaleString()}</div>
                    </div>
                  )}
                </div>
                
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-1">付款日期</label>
                  <input type="date" value={formData.date || ''} onChange={(e) => setFormData({...formData, date: e.target.value})} className="w-full p-2 border rounded-lg" required />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-1">付款方式</label>
                  <select value={formData.method || ''} onChange={(e) => setFormData({...formData, method: e.target.value})} className="w-full p-2 border rounded-lg" required>
                    <option value="">選擇方式</option>
                    <option value="銀行轉帳">銀行轉帳</option>
                    <option value="現金">現金</option>
                    <option value="支票">支票</option>
                    <option value="信用卡">信用卡</option>
                  </select>
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-1">狀態</label>
                  <select value={formData.status || ''} onChange={(e) => setFormData({...formData, status: e.target.value})} className="w-full p-2 border rounded-lg" required>
                    <option value="">選擇狀態</option>
                    <option value="待付款">待付款</option>
                    <option value="已付款">已付款</option>
                  </select>
                </div>
              </>
            )}

            {modalType === 'maintenance' && (
              <>
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-1">物業</label>
                  <select value={formData.propertyId || ''} onChange={(e) => setFormData({...formData, propertyId: parseInt(e.target.value)})} className="w-full p-2 border rounded-lg" required>
                    <option value="">選擇物業</option>
                    {properties.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                  </select>
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-1">標題</label>
                  <input type="text" value={formData.title || ''} onChange={(e) => setFormData({...formData, title: e.target.value})} className="w-full p-2 border rounded-lg" required />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-1">描述</label>
                  <textarea value={formData.description || ''} onChange={(e) => setFormData({...formData, description: e.target.value})} className="w-full p-2 border rounded-lg" rows="3" required />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-1">優先級</label>
                  <select value={formData.priority || ''} onChange={(e) => setFormData({...formData, priority: e.target.value})} className="w-full p-2 border rounded-lg" required>
                    <option value="">選擇優先級</option>
                    <option value="低">低</option>
                    <option value="中">中</option>
                    <option value="高">高</option>
                  </select>
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-1">狀態</label>
                  <select value={formData.status || ''} onChange={(e) => setFormData({...formData, status: e.target.value})} className="w-full p-2 border rounded-lg" required>
                    <option value="">選擇狀態</option>
                    <option value="待處理">待處理</option>
                    <option value="處理中">處理中</option>
                    <option value="已完成">已完成</option>
                  </select>
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-1">日期</label>
                  <input type="date" value={formData.date || ''} onChange={(e) => setFormData({...formData, date: e.target.value})} className="w-full p-2 border rounded-lg" required />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-1">費用 (NT$)</label>
                  <input type="number" value={formData.cost || ''} onChange={(e) => setFormData({...formData, cost: parseInt(e.target.value)})} className="w-full p-2 border rounded-lg" required />
                </div>
              </>
            )}

            {modalType === 'contract' && (
              <>
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-1">物業</label>
                  <select value={formData.propertyId || ''} onChange={(e) => setFormData({...formData, propertyId: parseInt(e.target.value)})} className="w-full p-2 border rounded-lg" required>
                    <option value="">選擇物業</option>
                    {properties.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                  </select>
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-1">租戶</label>
                  <select value={formData.tenantId || ''} onChange={(e) => setFormData({...formData, tenantId: parseInt(e.target.value)})} className="w-full p-2 border rounded-lg" required>
                    <option value="">選擇租戶</option>
                    {tenants.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                  </select>
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-1">開始日期</label>
                  <input type="date" value={formData.startDate || ''} onChange={(e) => setFormData({...formData, startDate: e.target.value})} className="w-full p-2 border rounded-lg" required />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-1">結束日期</label>
                  <input type="date" value={formData.endDate || ''} onChange={(e) => setFormData({...formData, endDate: e.target.value})} className="w-full p-2 border rounded-lg" required />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-1">每月租金 (NT$)</label>
                  <input type="number" value={formData.rent || ''} onChange={(e) => setFormData({...formData, rent: parseInt(e.target.value)})} className="w-full p-2 border rounded-lg" required />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-1">押金 (NT$)</label>
                  <input type="number" value={formData.deposit || ''} onChange={(e) => setFormData({...formData, deposit: parseInt(e.target.value)})} className="w-full p-2 border rounded-lg" required />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-1">狀態</label>
                  <select value={formData.status || ''} onChange={(e) => setFormData({...formData, status: e.target.value})} className="w-full p-2 border rounded-lg" required>
                    <option value="">選擇狀態</option>
                    <option value="有效">有效</option>
                    <option value="已過期">已過期</option>
                    <option value="已終止">已終止</option>
                  </select>
                </div>
              </>
            )}

            <div className="flex gap-3 mt-6">
              <button type="submit" className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                {editingItem ? '更新' : '新增'}
              </button>
              <button type="button" onClick={closeModal} className="flex-1 px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300">
                取消
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* 標題列 */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-4xl">🏢</span>
              <h1 className="text-2xl font-bold text-gray-900">包租代管後台系統</h1>
            </div>
            <div className="text-sm text-gray-600">
              管理員儀表板
            </div>
          </div>
        </div>
      </div>

      {/* 導航選單 */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex gap-1 overflow-x-auto">
            {[
              { id: 'dashboard', label: '儀表板', icon: '📊' },
              { id: 'properties', label: '物業', icon: '🏢' },
              { id: 'tenants', label: '租戶', icon: '👥' },
              { id: 'payments', label: '付款', icon: '💰' },
              { id: 'maintenance', label: '維修', icon: '🔧' },
              { id: 'contracts', label: '合約', icon: '📄' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-3 border-b-2 transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'border-blue-600 text-blue-600 font-medium'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                <span>{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 主要內容 */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {activeTab === 'dashboard' && <DashboardTab />}
        {activeTab === 'properties' && <PropertiesTab />}
        {activeTab === 'tenants' && <TenantsTab />}
        {activeTab === 'payments' && <PaymentsTab />}
        {activeTab === 'maintenance' && <MaintenanceTab />}
        {activeTab === 'contracts' && <ContractsTab />}
      </div>

      {/* 彈窗 */}
      {renderModal()}
    </div>
  );
}
