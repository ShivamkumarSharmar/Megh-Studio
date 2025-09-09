'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import Link from 'next/link';

const products = new Array(10).fill({
  title: 'Ombre Saree In Ash Blue',
  price: '₹10,500.00',
  image: '/images/ombreBlue.png',
});

export default function Bestsellers() {
  return (
    <section className="bestsellers py-10">
      <div className="px-10 mx-auto px-4">
        <h2 className="text-2xl font-bold text-center mb-6">Our Bestsellers</h2>
        <Swiper
          modules={[Navigation, Autoplay]}
          spaceBetween={20}
          slidesPerView={4}
          navigation
          autoplay={{ delay: 3000 }}
          loop={true}
          breakpoints={{
            0: { slidesPerView: 1 },
            576: { slidesPerView: 2 },
            992: { slidesPerView: 3 },
            1200: { slidesPerView: 4 },
          }}
        >
          {products.map((product, i) => (   
            <SwiperSlide key={i}>
              <Link href="detail.html" className="block">
                <div className="card w-full mx-auto">   
                  <div className="card-image">
                    <img src={product.image} alt="product" />
                  </div>
                  <div className="card-body p-3">
                    <h4 className="font-semibold line-clamp-1" title={product.title}>
                      {product.title}
                    </h4>
                    <p className="text-sm text-gray-700">{product.price}</p>
                  </div>
                </div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="text-center mt-8">
          <a href="bestsellers.html" className="btn btn-primary btn-sm">View all</a>
        </div>
      </div>
    </section>
  );
}
