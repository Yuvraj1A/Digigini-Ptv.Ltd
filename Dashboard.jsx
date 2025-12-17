import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import StatCard from '../components/StatCard';
import ReferralPie from './ReferralPie'; 
import EarningsGraph from './EarningsGraph'; 


const initialReferralsData = [
  { id: 1, name: 'Rahul Sharma', email: 'rahul@gmail.com', status: 'Joined' },
  { id: 2, name: 'Amit Verma', email: 'amit@gmail.com', status: 'Pending' },
  { id: 3, name: 'Neha Singh', email: 'neha@gmail.com', status: 'Joined' },
  { id: 4, name: 'Priya Patel', email: 'priya@gmail.com', status: 'Pending' },
  { id: 5, name: 'Vikram Singh', email: 'vikram@gmail.com', status: 'Joined' },
];


export default function Dashboard() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(false);
  
  const referrals = initialReferralsData; 


  
  const filteredReferrals = useMemo(() => {
    return referrals.filter(ref =>
      ref.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ref.email.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm, referrals]); // '

  const handleSearch = (event) => {
    setSearchTerm(event.target.value);
  };

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  const dynamicStyles = getDynamicStyles(isDarkMode);

  return (
    <div style={{ display: 'flex' }}>
      <Sidebar isDarkMode={isDarkMode} /> 

      <div style={dynamicStyles.main}>
        <header style={dynamicStyles.header}>
          <img src="/logo.png" alt="Company Logo" style={dynamicStyles.logo} />
          <h1 style={dynamicStyles.title}>Welcome to DigiGini 🚀</h1>
          
          <button onClick={toggleDarkMode} style={dynamicStyles.darkModeButton}>
            {isDarkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
          </button>
        </header>

        {/* TOP STATS */}
        <div style={dynamicStyles.statsGrid}>
          <StatCard title="Users" value={43} isDarkMode={isDarkMode} />
          <StatCard title="Referrals" value={17} isDarkMode={isDarkMode} />
          <StatCard title="Earnings" value="₹27.3k" isDarkMode={isDarkMode} />
          <StatCard title="Pending" value="₹95" isDarkMode={isDarkMode} />
        </div>

        {/* GRAPHS/CHARTS SECTION */}
        <div style={dynamicStyles.chartSectionGrid}>
            <ReferralPie data={referrals} isDarkMode={isDarkMode} />
            <EarningsGraph isDarkMode={isDarkMode} />
        </div>

        {/* CLICKABLE FEATURE CARDS */}
        <div style={dynamicStyles.cardGrid}>
          <Card title="Referrals" icon="👥" onClick={() => navigate('/referrals')} isDarkMode={isDarkMode} />
          <Card title="Earnings" icon="💰" onClick={() => navigate('/earnings')} isDarkMode={isDarkMode} />
          <Card title="Media" icon="🎬" onClick={() => navigate('/media')} isDarkMode={isDarkMode} />
          <Card title="Profile" icon="👤" onClick={() => navigate('/profile')} isDarkMode={isDarkMode} />
        </div>

        {/* REFERRAL TABLE */}
        <div style={dynamicStyles.box}>
          <div style={dynamicStyles.tableHeaderSection}>
            <h3 style={dynamicStyles.tableTitle}>Recent Referrals</h3>
            <SearchBar searchTerm={searchTerm} handleSearch={handleSearch} isDarkMode={isDarkMode} />
          </div>

          <table style={dynamicStyles.table}>
            <thead>
              <tr style={dynamicStyles.tableHead}>
                <th style={dynamicStyles.th}>Name</th>
                <th style={dynamicStyles.th}>Email</th>
                <th style={dynamicStyles.th}>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredReferrals.map(ref => (
                <tr key={ref.id}>
                  <td style={dynamicStyles.td}>{ref.name}</td>
                  <td style={dynamicStyles.td}>{ref.email}</td>
                  <td
                    style={{
                      ...dynamicStyles.td,
                      color: ref.status === 'Joined' ? 'green' : 'orange',
                      fontWeight: 600
                    }}
                  >
                    {ref.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredReferrals.length === 0 && (
            <p style={dynamicStyles.noResults}>No matching referrals found.</p>
          )}
        </div>
      </div>
    </div>
  );
}

// ... (Card, SearchBar, and getDynamicStyles functions remain the same as before) ...

/* REUSABLE CARD Component */
function Card({ title, icon, onClick, isDarkMode }) {
    const dynamicStyles = getDynamicStyles(isDarkMode);
    return (
      <div style={dynamicStyles.card} onClick={onClick}>
        <div style={dynamicStyles.cardIcon}>{icon}</div>
        {title}
      </div>
    );
}
  
/* SEARCH BAR Component */
function SearchBar({ searchTerm, handleSearch, isDarkMode }) {
    const dynamicStyles = getDynamicStyles(isDarkMode);
    return (
        <input
            type="text"
            placeholder="Search referrals by name or email..."
            value={searchTerm}
            onChange={handleSearch}
            style={dynamicStyles.searchInput}
        />
    );
}
  
  
/* DYNAMIC STYLES Function */
const getDynamicStyles = (isDarkMode) => {
    return {
      main: {
        flex: 1,
        padding: '30px',
        background: isDarkMode ? '#111827' : '#f3f4f6',
        minHeight: '100vh',
        fontFamily: 'Arial, sans-serif',
        color: isDarkMode ? '#e5e7eb' : '#111827',
        transition: 'background-color 0.3s, color 0.3s',
      },
      header: {
        display: 'flex',
        alignItems: 'center',
        gap: '15px',
        marginBottom: '30px',
        justifyContent: 'space-between',
      },
      logo: {
        width: '55px',
        height: '55px',
        objectFit: 'contain',
      },
      title: {
        fontSize: '26px',
        color: isDarkMode ? '#fff' : '#111827',
      },
      darkModeButton: {
        padding: '10px 15px',
        borderRadius: '8px',
        cursor: 'pointer',
        background: isDarkMode ? '#374151' : '#fff',
        color: isDarkMode ? '#fff' : '#111827',
        border: 'none',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      },
      
      statsGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', 
        gap: '15px', 
        marginBottom: '25px',
      },
      chartSectionGrid: { 
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '20px',
          marginBottom: '30px',
      },
      cardGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
        gap: '20px',
        marginBottom: '30px',
      },
      
      card: {
        background: isDarkMode ? '#1f2937' : '#fff',
        padding: '18px', 
        borderRadius: '12px',
        boxShadow: isDarkMode ? '0 4px 15px rgba(0,0,0,0.5)' : '0 4px 12px rgba(0,0,0,0.08)',
        textAlign: 'center',
        fontSize: '14px', 
        fontWeight: 600,
        cursor: 'pointer',
        transition: 'background-color 0.3s, box-shadow 0.3s',
      },
      cardIcon: {
        fontSize: '25px', // आइकॉन साइज़ भी थोड़ा कम किया
        marginBottom: '8px',
      },
      box: {
        background: isDarkMode ? '#1f2937' : '#fff',
        padding: '20px', 
        borderRadius: '12px',
        boxShadow: isDarkMode ? '0 4px 15px rgba(0,0,0,0.5)' : '0 4px 12px rgba(0,0,0,0.08)',
        transition: 'background-color 0.3s, box-shadow 0.3s',
      },
      tableHeaderSection: {
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '15px',
          flexWrap: 'wrap',
          gap: '15px',
      },
      searchInput: {
          padding: '10px 14px',
          borderRadius: '8px',
          border: isDarkMode ? '1px solid #4b5563' : '1px solid #d1d5db',
          background: isDarkMode ? '#374151' : '#fff',
          color: isDarkMode ? '#fff' : '#111827',
          width: '300px',
          boxSizing: 'border-box',
      },
      table: {
        width: '100%',
        borderCollapse: 'collapse',
      },
      tableHead: {
        background: isDarkMode ? '#374151' : '#f9fafb',
      },
      th: {
        padding: '12px', 
        borderBottom: isDarkMode ? '1px solid #4b5563' : '1px solid #e5e7eb',
        textAlign: 'left',
      },
      td: {
        padding: '12px', 
        borderBottom: isDarkMode ? '1px solid #4b5563' : '1px solid #e5e7eb',
      },
      noResults: {
          textAlign: 'center',
          padding: '20px',
          color: isDarkMode ? '#9ca3af' : '#6b7280',
      }
    };
};
