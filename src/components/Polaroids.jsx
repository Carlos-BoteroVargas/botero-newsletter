import React from 'react';
import './Polaroids.css';

const Polaroids = () => {
  const photos = [
    {
      id: 1,
      src: "https://res.cloudinary.com/dhuaoanpn/image/upload/f_auto,q_auto,c_fill,g_center,w_600,h_600/v1798390355/IMG-20261007-WA0002_hsh7ij.jpg", // f_auto,q_auto,c_fill,g_center,w_600,h_600/
      // v1767123638/Julianna_fvigmz.jpg
      caption: "Our baby girl's 1st year",
      rotation: "-2deg"
    },
    {
      id: 2,
      src: 'https://res.cloudinary.com/dhuaoanpn/image/upload/f_auto,q_auto,c_fill,g_center,w_600,h_600/v1798390592/PXL_20260628_111108685_f4cfbu.jpg',
      // src: "https://res.cloudinary.com/dhuaoanpn/image/upload/f_auto,q_auto,c_fill,g_center,w_600,h_600/v1767297225/MAP_b0wftw.png",
      caption: "Summer: from Nice to Paris",
      rotation: "3deg"
    },
    {
      id: 4,
      src: "https://res.cloudinary.com/dhuaoanpn/image/upload/f_auto,q_auto,c_fill,g_center,w_600,h_600/v1798390776/gallery-front-By2ku7WY_b1njjx.webp",
      caption: "Welcome to Glenwood",
      rotation: "-1deg"
    },
    // {
    //   id: 3,
    //   src: "https://res.cloudinary.com/dhuaoanpn/image/upload/f_auto,q_auto,c_fill,g_center,w_600,h_600/v1766519623/March2_sdjyga.jpg",
    //   caption: "26.2 miles in October",
    //   rotation: "-1deg"
    // }
  ];

  return (
    <div className="photo-grid-container">
      {photos.map((photo) => (
        <div 
          key={photo.id} 
          className="polaroid-wrapper" 
          style={{ transform: `rotate(${photo.rotation})` }}
        >
          <div className="polaroid-image-container">
            <img src={photo.src} alt={photo.caption} className="polaroid-img" />
          </div>
          <p className="polaroid-caption">{photo.caption}</p>
        </div>
      ))}
    </div>
  );
};

export default Polaroids;