// src/components/shared/EventCarousel.jsx
import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';
import EventCard from './EventCard';

const EventCarousel = ({ title, events, onCardClick }) => {
  if (!events || events.length === 0) return null;

  return (
    <div className="my-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">{title}</h2>
      <Swiper
        modules={[Navigation]}
        spaceBetween={24}
        slidesPerView={1.5}
        navigation
        breakpoints={{
          640: { slidesPerView: 2.5 },
          768: { slidesPerView: 3.5 },
          1024: { slidesPerView: 4.5 },
        }}
        className="!p-2"
      >
        {events.map(event => (
          <SwiperSlide key={event.id}>
            <EventCard event={event} onDetailsClick={() => onCardClick(event)} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default EventCarousel;