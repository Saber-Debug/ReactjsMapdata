import React, { useState, useEffect } from "react";
import { ShoppingCart, ShoppingBag, User, Award, Mail } from "lucide-react";
import UserCard from "./components/UserCard.jsx";
import "./App.css";

const ProductCard = ({ product, onAddToCart, index }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, index * 100);
    return () => clearTimeout(timer);
  }, [index]);

  return (
    <div
      className={`card bg-dark border-secondary h-100 shadow-lg product-card ${
        isVisible ? "visible" : ""
      }`}
      style={{
        borderRadius: "1rem",
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(30px)",
        transition: "all 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
      }}
    >
      <div
        className="position-relative overflow-hidden"
        style={{ borderRadius: "1rem 1rem 0 0" }}
      >
        <img
          src={product.image}
          alt={product.name}
          className="card-img-top product-image"
          style={{
            height: "200px",
            objectFit: "cover",
            transition: "transform 0.5s ease",
          }}
        />
        <span
          className="position-absolute top-0 start-0 m-3 badge bg-secondary text-light product-tag"
          style={{ borderRadius: "1rem" }}
        >
          {product.tag}
        </span>
      </div>

      <div className="card-body d-flex flex-column">
        <h5 className="card-title text-white mb-2">{product.name}</h5>
        <p
          className="card-text text-white small mb-3 product-description-text"
          style={{ height: "48px", overflow: "hidden" }}
        >
          {product.description}
        </p>

        <div className="mt-auto d-flex justify-content-between align-items-center">
          <span className="text-primary fs-4 fw-bold price-tag">
            ฿{product.price.toLocaleString()}
          </span>
          <button
            onClick={() => onAddToCart(product)}
            className="btn btn-primary d-flex align-items-center gap-2 add-to-cart-btn"
          >
            <ShoppingCart size={18} /> Add
          </button>
        </div>
      </div>
    </div>
  );
};

const App = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [cart, setCart] = useState([]);
  const [showNotification, setShowNotification] = useState(false);
  const [lastAddedProduct, setLastAddedProduct] = useState(null);
  const [isHeaderVisible, setIsHeaderVisible] = useState(false);

  useEffect(() => {
    setIsHeaderVisible(true);
  }, []);

  const categories = ["All", "Protein", "Energy", "Recovery", "Vitamins"];

  const products = [
    {
      id: 1,
      name: "Whey Protein Isolate (วนิลา)",
      description: "โปรตีนสูง บริสุทธิ์ ดูดซึมไว สร้างกล้ามเนื้อ",
      price: 2890,
      category: "Protein",
      tag: "Protein",
      image:
        "https://vitals.co.th/_next/image?url=https%3A%2F%2Fvitals-prod.s3.amazonaws.com%2Fproducts%2Fmain%2Fno-id%2F1755144544796-Product_info__-_2025-08-14T110818.644.jpg&w=640&q=75",
    },
    {
      id: 2,
      name: "Plant-Based Protein (ช็อกโกแลต)",
      description: "โปรตีนจากพืช เหมาะสำหรับผู้ที่แพ้นมวัว",
      price: 1950,
      category: "Protein",
      tag: "Protein",
      image:
        "https://vitals.co.th/_next/image?url=https%3A%2F%2Fvitals-prod.s3.amazonaws.com%2Fproducts%2Fmain%2Fno-id%2F1757317545840-image_(2).jpeg&w=640&q=75",
    },
    {
      id: 3,
      name: "Mass Gainer 5KG",
      description: "เพิ่มน้ำหนักและมวลกล้ามเนื้ออย่างรวดเร็ว",
      price: 3590,
      category: "Protein",
      tag: "Protein",
      image:
        "https://vitals.co.th/_next/image?url=https%3A%2F%2Fvitals-prod.s3.amazonaws.com%2Fproducts%2Fmain%2Fno-id%2F1716199466549-260.jpg&w=640&q=75",
    },
    {
      id: 4,
      name: "Casein Protein (ทานก่อนนอน)",
      description: "โปรตีนดูดซึมช้า เหมาะสำหรับทานก่อนนอน",
      price: 2400,
      category: "Protein",
      tag: "Protein",
      image:
        "https://bucket.fitwhey.com/ProductType/e9f89341446777589603391152aec4cf.webp",
    },
    {
      id: 5,
      name: "Protein Water (รสผลไม้)",
      description: "น้ำโปรตีนใส ดับกระหายหลังออกกำลังกาย",
      price: 65,
      category: "Protein",
      tag: "Protein",
      image:
        "https://media-stark.gourmetmarketthailand.com/products/cover/8854561002674-1.webp",
    },

    {
      id: 6,
      name: "Pre-Workout Formula (ผลไม้รวม)",
      description: "เพิ่มพลังงานและความตื่นตัวก่อนออกกำลังกาย",
      price: 1290,
      category: "Energy",
      tag: "Energy",
      image:
        "https://mysupplementstore.com.au/cdn/shop/products/optimum-nutrition-gold-standard-pre-workout-55-serves-watermelon_2000x.jpg?v=1625131748",
    },
    {
      id: 7,
      name: "Creatine Monohydrate Powder",
      description: "เพิ่มพละกำลังสูงสุดและความทนทานของกล้ามเนื้อ",
      price: 990,
      category: "Energy",
      tag: "Energy",
      image:
        "https://cloudinary.images-iherb.com/image/upload/f_auto,q_auto:eco/images/opn/opn02385/g/53.jpg",
    },
    {
      id: 8,
      name: "Beta-Alanine Powder",
      description: "ช่วยเพิ่มความทนทานของกล้ามเนื้อขณะฝึก",
      price: 790,
      category: "Energy",
      tag: "Energy",
      image:
        "https://cloudinary.images-iherb.com/image/upload/f_auto,q_auto:eco/images/pmf/pmf02061/l/8.jpg",
    },
    {
      id: 9,
      name: "Energy Gel (Electrolytes)",
      description: "เจลพลังงานพร้อมเกลือแร่ สำหรับกิจกรรมที่ยาวนาน",
      price: 80,
      category: "Energy",
      tag: "Energy",
      image:
        "https://www.nutri-bay.com/cdn/shop/products/High5-Energy-Gel-Electrolyte-60g-Raspberry_grande.jpg?v=1654507398",
    },
    {
      id: 10,
      name: "Caffeine Pills (200mg)",
      description: "ช่วยเพิ่มสมาธิและความกระปรี้กระเปร่า",
      price: 390,
      category: "Energy",
      tag: "Energy",
      image:
        "https://cloudinary.images-iherb.com/image/upload/f_auto,q_auto:eco/images/sre/sre01226/g/80.jpg",
    },

    {
      id: 11,
      name: "BCAA 2:1:1 (กรดอะมิโน)",
      description: "ลดการสลายตัวของกล้ามเนื้อ และช่วยฟื้นฟู",
      price: 1150,
      category: "Recovery",
      tag: "Recovery",
      image:
        "https://vitals.co.th/_next/image?url=https%3A%2F%2Fvitals-prod.s3.amazonaws.com%2Fproducts%2Fmain%2Fno-id%2F1756971444986-Product_info__-_2025-09-04T143647.536.jpg&w=640&q=75",
    },
    {
      id: 12,
      name: "EAA Essential Amino Acids",
      description: "กรดอะมิโนจำเป็นครบถ้วนสำหรับการซ่อมแซม",
      price: 1350,
      category: "Recovery",
      tag: "Recovery",
      image:
        "https://image.makewebcdn.com/makeweb/r_409x409/k7p5FZEpV/DefaultData/Untitled_1_125.jpg?v=202405291424",
    },
    {
      id: 13,
      name: "Glutamine Powder",
      description: "ช่วยลดอาการปวดเมื่อยหลังออกกำลังกาย",
      price: 690,
      category: "Recovery",
      tag: "Recovery",
      image:
        "https://cloudinary.images-iherb.com/image/upload/f_auto,q_auto:eco/images/opn/opn02910/l/73.jpg",
    },
    {
      id: 14,
      name: "Magnesium Glycinate",
      description: "ช่วยให้กล้ามเนื้อผ่อนคลายและนอนหลับดีขึ้น",
      price: 550,
      category: "Recovery",
      tag: "Recovery",
      image:
        "https://cloudinary.images-iherb.com/image/upload/f_auto,q_auto:eco/images/cal/cal39022/l/48.jpg",
    },
    {
      id: 15,
      name: "Joint Support Complex",
      description: "รวมสารอาหารบำรุงข้อต่ออย่างเข้มข้น",
      price: 950,
      category: "Recovery",
      tag: "Recovery",
      image:
        "https://www.hsnstore.eu/media/catalog/product/j/o/joint-support-complex-graltabs-front-vitaminalia_1.webp",
    },

    {
      id: 16,
      name: "Mega Vitamin C 1000mg",
      description: "เสริมภูมิคุ้มกัน บำรุงผิวพรรณ",
      price: 450,
      category: "Vitamins",
      tag: "Vitamins",
      image:
        "https://www.megawecare.co.th/wp-content/uploads/2023/09/NAT-C-150c.jpg",
    },
    {
      id: 17,
      name: "Vitamin D3 + K2",
      description: "ช่วยการดูดซึมแคลเซียม บำรุงกระดูก",
      price: 790,
      category: "Vitamins",
      tag: "Vitamins",
      image:
        "https://cloudinary.images-iherb.com/image/upload/f_auto,q_auto:eco/images/nap/nap01043/l/97.jpg",
    },
    {
      id: 18,
      name: "Multi-Vitamin (Men’s Health)",
      description: "วิตามินรวมและแร่ธาตุสำหรับผู้ชาย",
      price: 590,
      category: "Vitamins",
      tag: "Vitamins",
      image:
        "https://cloudinary.images-iherb.com/image/upload/f_auto,q_auto:eco/images/oad/oad08014/l/61.jpg",
    },
    {
      id: 19,
      name: "Iron & Folic Acid",
      description: "บำรุงเลือดและลดภาวะโลหิตจาง",
      price: 350,
      category: "Vitamins",
      tag: "Vitamins",
      image:
        "https://www.bioxent.com/cdn/shop/files/iron_FolicAcidwithZincSulphateTabletbox1.png?v=1737371221&width=1445",
    },
    {
      id: 20,
      name: "Zinc Picolinate",
      description: "ช่วยเสริมภูมิคุ้มกันและบำรุงฮอร์โมน",
      price: 420,
      category: "Vitamins",
      tag: "Vitamins",
      image:
        "https://cloudinary.images-iherb.com/image/upload/f_auto,q_auto:eco/images/sol/sol03725/y/75.jpg",
    },
  ];

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  const handleAddToCart = (product) => {
    setCart([...cart, product]);
    setLastAddedProduct(product);
    setShowNotification(true);
    setTimeout(() => {
      setShowNotification(false);
    }, 3000);
  };

  return (
    <>
      <link
        href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css"
        rel="stylesheet"
        crossOrigin="anonymous"
      />

      <div className="min-vh-100 bg-dark text-light app-container">
        <div className="container-fluid py-5" style={{ maxWidth: "1400px" }}>
          <div
            className="text-center mb-5"
            style={{
              opacity: isHeaderVisible ? 1 : 0,
              transform: isHeaderVisible
                ? "translateY(0)"
                : "translateY(-30px)",
              transition: "all 0.8s cubic-bezier(0.4, 0, 0.2, 1)",
            }}
          >
            <div className="d-flex justify-content-center align-items-center gap-3 mb-3">
              <ShoppingBag className="text-primary header-icon" size={48} />
              <h1 className="display-3 fw-bold text-primary mb-0 header-title">
                Weerapat Products
              </h1>
            </div>
            <div className="d-flex justify-content-center mt-4 mb-5">
              <UserCard
                user={{
                  name: "คุณวีรภัทร",
                  email: "user@weerapat.dev",
                  membershipLevel: "Premium Member",
                  orders: 42,
                  lifetimeSpend: 15750,
                  profileImage: 'https://i.pinimg.com/736x/06/6d/9e/066d9e44c37d6650c98daee777c7330e.jpg',
                }}
              />
            </div>
          </div>

          <div
            className="d-flex flex-wrap gap-3 justify-content-center mb-5"
            style={{
              opacity: isHeaderVisible ? 1 : 0,
              transform: isHeaderVisible ? "translateY(0)" : "translateY(20px)",
              transition: "all 0.8s cubic-bezier(0.4, 0, 0.2, 1) 0.2s",
            }}
          >
            {categories.map((category, index) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`btn category-btn ${
                  selectedCategory === category
                    ? "btn-primary active"
                    : "btn-outline-secondary"
                } px-4 py-2`}
                style={{
                  borderRadius: "2rem",
                  transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                }}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="row g-4 justify-content-center">
            {filteredProducts.map((product, index) => (
              <div
                key={product.id}
                className="col-12 col-sm-6 col-lg-4"
                style={{ maxWidth: "400px" }}
              >
                <ProductCard
                  product={product}
                  onAddToCart={handleAddToCart}
                  index={index}
                />
              </div>
            ))}
          </div>

          {cart.length > 0 && (
            <div
              className="position-fixed bottom-0 end-0 m-4 cart-badge"
              style={{ zIndex: 1000 }}
            >
              <button className="btn btn-primary rounded-circle p-3 shadow-lg position-relative">
                <ShoppingCart size={24} />
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger cart-count">
                  {cart.length}
                </span>
              </button>
            </div>
          )}

          {showNotification && lastAddedProduct && (
            <div
              className="position-fixed top-0 end-0 m-4 notification-toast"
              style={{ zIndex: 1050 }}
            >
              <div className="toast show bg-success text-white" role="alert">
                <div className="toast-body d-flex align-items-center gap-3">
                  <ShoppingCart size={20} />
                  <div>
                    <strong>เพิ่มสินค้าแล้ว!</strong>
                    <p className="mb-0 small">{lastAddedProduct.name}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="text-center text-white mt-5 pt-4 border-top border-secondary footer-section">
            <p className="mb-0">Happy Coding! 🚀</p>
            <p className="small text-white mt-2">
              © 2025 Product Shop. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default App;