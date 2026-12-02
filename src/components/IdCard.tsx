import React from 'react';
import blair3d from '../assets/blair-3d.png';

// The card hangs from its lanyard and sways with its shadow. It does not flip.
export function IdCard() {
  return (
    <div className="lan rv">
      <div className="card">
        <div className="face front">
          <div className="ph"><img src={blair3d} alt="Blair Yousry, 3D cartoon" /></div>
          <h4>Blair Yousry</h4><p>Junior Web Developer</p><div className="bar" />
        </div>
      </div>
    </div>
  );
}
