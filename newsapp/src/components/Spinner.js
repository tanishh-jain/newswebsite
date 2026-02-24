import React from 'react';
import loading from './loading.gif'; // Ensure the path is correct

const Spinner = () => {
  return (
    <div className="text-center" style={{ height: '100px' }}>
      <img src={loading} style={{ width: '50px' }} alt="Loading..." />
    </div>
  );
}

export default Spinner;
