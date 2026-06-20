import React from 'react';
import MainLayout from '../components/MainLayout';

const Placeholder = ({ title }) => {
  return (
    <MainLayout>
      <section style={{ paddingTop: '150px', minHeight: '60vh', textAlign: 'center' }}>
        <div className="container">
          <h2>{title}</h2>
          <p>This page is currently being migrated to React.</p>
        </div>
      </section>
    </MainLayout>
  );
};

export default Placeholder;
