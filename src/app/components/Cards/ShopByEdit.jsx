// components/ShopByEdit.jsx
import Image from 'next/image'
import Link from 'next/link'

export default function ShopByEdit() {
  const items = [
    { label: 'Sarees', image: '/images/haldi.png', link: '/saree' },
    { label: 'Mehendi edit', image: '/images/mehendi.png', link: '/saree' },
    { label: 'Bridesmaid edit', image: '/images/bridesmaid.png', link: '/saree' },
    { label: 'Category', image: '/images/category.png', link: '/saree' },
  ]

  return (
    <section className="py-12 bg-white shop-by-edit">
      <div className="container-full mx-auto px-10 lg:px-10">
        <h2 className="text-4xl font-semibold text-center mb-8">Shop by edit</h2> 
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
          {items.map(({ label, image, link }, index) => (
            <div key={index} className="relative group overflow-hidden rounded-xl shadow-md">
              <Image
                src={image}
                alt={`${label} image`}
                width={500}
                height={500}
                className="w-full h-auto object-cover"
              />
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
                <Link
                  href={link}
                  className="bg-primary text-white text-sm font-medium py-2 px-5 rounded-full shadow hover:bg-primary-dark transition-all"
                >
                  {label}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
