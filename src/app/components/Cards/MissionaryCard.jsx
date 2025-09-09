// components/MissionarySection.jsx

import Image from "next/image";
import Link from "next/link";

const products = [
  [
    {
      title: "Sarees",
      href: "/saree",
      image: "/images/sarees.png",
    },
    {
      title: "Men’s wear",
      href: "/saree",
      image: "/images/kurta.png",
    },
  ],
  [
    {
      title: "Lehengas",
      href: "/saree",
      image: "/images/lehengas.png",
    },
    {
      title: "Ready to ship",
      href: "/ready-to-ship",
      image: "/images/ready.png",
    },
  ],
  [
    {
      title: "Let’s twin",
      href: "/saree",
      image: "/images/twin.png",
    },
    {
      title: "Suit sets",
      href: "/saree",
      image: "/images/suit.png",
    },
  ],
];

export default function MissionarySection() {
  return (
    <section className="missionary">
      <div className="container-full w-full px-0">
        {products.map((row, rowIndex) => (
          <div
            key={rowIndex}
            className={`flex flex-wrap md:flex-nowrap gap-1 mb-1 w-full ${
              rowIndex === 1 ? "md:flex-row-reverse" : ""
            }`}
          >
            {row.map((product, colIndex) => (
              <div
                key={colIndex}
                className={`w-full overflow-hidden ${
                  colIndex === 0 ? "md:w-[60%]" : "md:w-[40%]"
                }`}
              >
                <figure className="figure w-full relative h-full">
                  <Image
                    src={product.image}
                    alt={`${product.title} image`}
                    width={800}
                    height={600}
                    className="w-full h-full"
                  />
                  <figcaption className="figure-caption text-center mt-2">
                    <Link
                      className="btn btn-primary min-w-[190px] no-underline"
                      href={product.href}
                    >
                      {product.title}
                    </Link>
                  </figcaption>
                </figure>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
