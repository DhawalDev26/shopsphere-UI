import React from 'react';
import { Box, Typography } from '@mui/material';
import { ads } from '../data/ads';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/autoplay';
import SwiperCore from 'swiper';
import { Autoplay } from 'swiper/modules';

SwiperCore.use([Autoplay]);

const Dashboard = () => {
  return (
    <Box sx={{ width: '100%', padding: 2 }}>
      <Typography variant="h4" gutterBottom>
        Dashboard
      </Typography>

      {/* Advertisement Slider */}
      <Swiper
        spaceBetween={20}
        slidesPerView={1}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        loop
      >
        {ads.map((ad) => (
          <SwiperSlide key={ad.id}>
            <Box
              sx={{
                position: 'relative',
                width: '100%',
                height: '400px',
                borderRadius: 2,
                overflow: 'hidden',
              }}
            >
              <Box
                component="img"
                src={ad.image}
                alt={ad.productName}
                sx={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                }}
              />
              <Box
                sx={{
                  position: 'absolute',
                  bottom: 16,
                  left: 16,
                  color: '#fff',
                  backgroundColor: 'rgba(0,0,0,0.5)',
                  padding: '10px 15px',
                  borderRadius: '6px',
                }}
              >
                <Typography variant="h6">{ad.productName}</Typography>
                <Typography variant="body2">{ad.description}</Typography>
              </Box>
            </Box>
          </SwiperSlide>
        ))}
      </Swiper>
    </Box>
  );
};

export default Dashboard;
