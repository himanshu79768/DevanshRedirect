import React from 'react';
import coverImg from '@/Icons/coverpage.png'; // correct Vite import

export const AppIconPlaceholder: React.FC<React.ImgHTMLAttributes<HTMLImageElement>> = (props) => (
  <img
    src={coverImg}
    alt="App Icon"
    style={{
      width: "100px",
      height: "100px",
      borderRadius: "22px",
      objectFit: "cover"
    }}
    {...props}
  />
);
