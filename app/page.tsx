"use client";

import Image from "next/image";
import { FaCertificate, FaSyncAlt, FaGem, FaStore } from "react-icons/fa";
import "../styles/globals.css"
import React from "react";
import { useEffect, useState } from "react";
import Slider from "react-slick"
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { CustomArrowProps } from "react-slick";
import ArrowBackIosNewRoundedIcon from '@mui/icons-material/ArrowBackIosNewRounded';
import ArrowForwardIosRoundedIcon from '@mui/icons-material/ArrowForwardIosRounded';
import StarRoundedIcon from '@mui/icons-material/StarRounded';
import { earring, ring, necklace } from "./product/page";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

export default function Home() {

  const [scrollPos, setScrollPos] = useState(0);
  const [currentProduct, setCurrentProduct] = useState<Array<any>>(necklace);
  const [activeCategory, setActiveCategory] = useState("necklaces");


  const handleCurrentProduct = (category: string) => {
    setActiveCategory(category); // set active tab

    if (category === "earrings") {
      setCurrentProduct(earring);
    } else if (category === "rings") {
      setCurrentProduct(ring);
    } else if (category === "necklaces") {
      setCurrentProduct(necklace);
    }
  };

  useEffect(() => {
    function handleScroll() {
      setScrollPos(window.scrollY);
    }
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Calculate translateY values based on scroll position
  // Adjust the multiplier to control speed of parallax effect
  const rightTranslate = scrollPos * 0.1;  // moves down as scroll increases
  const leftTranslate = scrollPos * -0.1; // moves up as scroll increases

  const testimonials = [
    {
      id: 1,
      name: "Vineta P",
      product: "Woven Shoulder Bag",
      review: "Beautifully made and even more stunning in person. The handmade quality adds such a special touch — you can tell it was made with love.",
      image: "/img/about-section.jpg"
    },
    {
      id: 2,
      name: "Themesflat",
      product: "Loose Fit Bag",
      review: "I was pleasantly surprised by how fast my order arrived. The customer service team was helpful and responsive. Great shopping experience!",
      image: "/img/about-section.jpg"
    }
  ];

  const testimonialSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    centerPadding: '30px', // adds spacing around each slide
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    autoplay: true,
    autoplaySpeed: 5000
  };

  const products = [
    {
      id: 1,
      name: "Diamond necklace",
      price: "$390",
      discount: "$59",
      image: "/img/daimond_necklace_luxury.png",
    },
    {
      id: 2,
      name: "Diamond necklace 1",
      price: "$390",
      discount: "$59",
      image: "/img/diamond-necklace-4.png",
    },
    {
      id: 3,
      name: "Diamond necklace",
      price: "$390",
      discount: "$59",
      image: "/img/diamond-necklace-2.png",
    },
    {
      id: 4,
      name: "Diamond necklace",
      price: "$390",
      discount: "$59",
      image: "/img/diamond-necklace-3.png",
    },
    {
      id: 5,
      name: "Diamond necklace",
      price: "$390",
      discount: "$59",
      image: "/img/diamond-necklace-4.png",
    },
    // Add more product objects here...
  ];

  const NextArrow = ({ className, style, onClick }: CustomArrowProps) => {
    return (
      <div
        className={`${className} custom-slick-arrow custom-next`}
        style={{ ...style }}
        onClick={onClick}
      >
        <i className="fal fa-arrow-right" />
      </div>
    );
  };

  const PrevArrow = ({ className, style, onClick }: CustomArrowProps) => {
    return (
      <div
        className={`${className} custom-slick-arrow custom-prev`}
        style={{ ...style }}
        onClick={onClick}
      >
        <i className="fal fa-arrow-left" />
      </div>
    );
  };

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    arrows: true,
    // nextArrow: <div className="slick-arrow next-arrow"><i className="fal fa-arrow-right" /></div>,
    // prevArrow: <div className="slick-arrow prev-arrow"><i className="fal fa-arrow-left" /></div>,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    responsive: [
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 576,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <div className="font-sans text-gray-800">

      {/* Video Banner */}
      <section className="relative h-screen w-full overflow-hidden">
        <video
          className="absolute top-0 left-0 w-full h-full object-cover"
          autoPlay
          muted
          loop
        >
          <source src="/video/jewellery-video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-opacity-40 flex items-center justify-center">
          <h3 className="text-white text-4xl md:text-6xl prata max-w-[900px]">Endless & Intricate
            Natural Diamond Jewellery Designs
          </h3>
        </div>
      </section>

      {/* About Us Section */}
      <section className="about-section style-2 pt-20 pb-20 md:pt-28 md:pb-28">
        <div className="container-about mx-auto overflow-hidden">
          <div className="flex flex-col md:flex-row items-start gap-12">

            {/* Left Column */}
            <div
              className="md:w-1/2 wow fadeInLeft"
              data-wow-delay=".3s"
              style={{ transform: `translateY(${rightTranslate}px)` }}
            >
              <div className="mt-0 md:mt-0"> {/* Start higher */}
                <Image
                  src="/img/left-parallax.png"
                  width={600}
                  height={400}
                  className="w-full rounded-md mb-20"
                  alt="About K Raheja Realty"
                  priority
                />
                <p className="text-grey-3 montserrat  text-md">
                  Eves24 offers not just IGI Certified diamond Jewelry but we are pioneer in India to offer diamond jewelry Certified & SEALED by IGI in a temper proof pack.
                </p>
                <p className="text-grey-3 montserrat  text-md">
                  As soon as the sealed package is opened, the SEAL becomes VOID. So you are ensured that the package is opened only by you, after the certification is done by IGI.
                </p>
              </div>
            </div>

            {/* Right Column */}
            <div
              className="md:w-1/2 wow fadeInRight"
              data-wow-delay=".3s"
              style={{ transform: `translateY(${leftTranslate + 50}px)` }} // Add 50px extra shift
            >
              <div className="mt-12 md:mt-24 right-parallax-image"> {/* Start lower */}
                <div className="section-title mb-4">
                  <span className="text-sm uppercase tracking-wider text-gray-500 mb-10">about us</span>
                  <h3 className="text-3xl md:text-4xl font-serif prata mb-20">The most Authentic Diamond Jewellery</h3>
                </div>

                <p className="text-grey-3 montserrat  text-md">
                  As soon as the sealed package is opened, the SEAL becomes VOID. So you are ensured that the package is opened only by you, after the certification is done by IGI.
                </p>
                <p className="text-grey-3 montserrat  text-md">
                  IGI (International Gemological Institute) is the world’s most trusted and reputed organization for checking the authenticity of diamond jewellery.
                </p>

                <Image
                  src="/img/right-parallax.png"
                  width={600}
                  height={400}
                  className="w-full rounded-md mb-20 mt-20"
                  alt="Jewellery Showcase"
                />

                <p className="text-grey-3 montserrat  text-md">
                  You can find IGI certificate number engraved on every piece of Jewellery & the authenticity of jewellery can be cross verified on IGI’s website (www.igi.org)
                </p>
                <p className="text-grey-3 montserrat  text-md">
                  Most important, IGI also certifies the Diamonds used in the jewellery to be NATURAL. Beware of man-made laboratory grown CVD diamonds that have flooded the markets.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="flat-spacing-26">
        <div className="container">
          <div className="flat-wrapper-iconbox">
            <h3 className="title letter-0 font-7 fw-semibold">Why Shop With Us?</h3>
            <div
              className="swiper swiper-initialized swiper-horizontal tf-swiper wow fadeInUp swiper-backface-hidden"
              dir="ltr"
              style={{ visibility: "visible", animationName: "fadeInUp" }}
            >
              <div className="flex flex-col md:flex-row gap-12 md:gap-1 mt-20">
                <div
                  className="swiper-slide swiper-slide-active"
                  style={{ width: "269.5px", marginRight: "80px" }}
                >
                  <div className="tf-icon-box style-3 justify-content-center justify-content-lg-start">
                    <div className="box-icon bg-amber-950">
                      <img src="/assects/hallmark-gold.svg" alt="Payment Icon" style={{ width: 40, height: 40 }} />
                    </div>
                    <div className="content">
                      <div className="title fw-bold font-7">Quality trees</div>
                      <p className="text-main-3 text-md">Always the best</p>
                    </div>
                  </div>
                </div>

                <div
                  className="swiper-slide swiper-slide-next"
                  style={{ width: "269.5px", marginRight: "80px" }}
                >
                  <div className="tf-icon-box style-3 justify-content-center justify-content-lg-start">
                    <div className="box-icon bg-amber-950">
                      <img src="/assects/hallmark-gold.svg" alt="Payment Icon" style={{ width: 40, height: 40 }} />
                    </div>
                    <div className="content">
                      <div className="title fw-bold font-7">Eco-Friendly</div>
                      <p className="text-main-3 text-md">Expect more by default</p>
                    </div>
                  </div>
                </div>

                <div
                  className="swiper-slide"
                  style={{ width: "269.5px", marginRight: "80px" }}
                >
                  <div className="tf-icon-box style-3 justify-content-center justify-content-lg-start">
                    <div className="box-icon bg-amber-950">
                      <img src="/assects/hallmark-gold.svg" alt="Payment Icon" style={{ width: 40, height: 40 }} />
                    </div>
                    <div className="content">
                      <div className="title fw-bold font-7">Great support</div>
                      <p className="text-main-3 text-md">We’re here to help</p>
                    </div>
                  </div>
                </div>

                <div
                  className="swiper-slide"
                  style={{ width: "269.5px", marginRight: "80px" }}
                >
                  <div className="tf-icon-box style-3 justify-content-center justify-content-lg-start">
                    <div className="box-icon bg-amber-950">
                      <img src="/assects/hallmark-gold.svg" alt="Payment Icon" style={{ width: 40, height: 40 }} />
                    </div>
                    <div className="content">
                      <div className="title fw-bold font-7">Expert Care</div>
                      <p className="text-main-3 text-md">Ready to impress</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>


      <div className="line-top line-bt flat-spacing-5">
        <div className="container">
          <div className=" mx-auto">
            <div dir="ltr" className="swiper tf-swiper" data-swiper='{
                          "slidesPerView": 1,
                          "spaceBetween": 12,
                          "speed": 800,
                          "preventInteractionOnTransition": false, 
                          "touchStartPreventDefault": false,
                          "pagination": { "el": ".sw-pagination-iconbox", "clickable": true },
                          "breakpoints": {
                              "575": { "slidesPerView": 2, "spaceBetween": 12, "slidesPerGroup": 2}, 
                              "768": { "slidesPerView": 3, "spaceBetween": 24, "slidesPerGroup": 2},
                              "1200": { "slidesPerView": 4, "spaceBetween": 42, "slidesPerGroup": 2}
                          }
                      }'>
              <div className="  justify-center items-center gap-40 wow fadeInUp">
                <div className="mb-50">
                  <h4 className="letter-0 text-center fw-normal prata">
                    Hallmarked, IGI Certified & Sealed
                    Available at Wholesale Rates
                  </h4>
                </div>
                <div className="flex flex-col md:flex-row gap-12 mt-20">
                  <div className="">
                    <div className="tf-icon-box style-2">
                      <div className="box-icon bg-brown-17">
                        <img src="/assects/hallmark-gold.svg" alt="Payment Icon" style={{ width: 40, height: 40 }} />
                      </div>
                      <div className="content">
                        <div className="title ">HALLMARK GOLD</div>
                        <p className="desc text-wrap font-2 montserrat">The Gold is Hallmark stamped and Unique Identification is generated as per the guidelines of BIS.</p>
                      </div>
                    </div>
                  </div>
                  <div className="">
                    <div className="tf-icon-box style-2">
                      <div className="box-icon bg-brown-17">
                        <img src="/assects/IGC.svg" alt="Payment Icon" style={{ width: 40, height: 40 }} />
                      </div>
                      <div className="content">
                        <div className="title ">IGC CERTIFIED SEALED</div>
                        <p className="desc font-2 montserrat">International Gemological Institute (IGI) is the most reputed laboratory worldwide for Diamond Jewelry Certification.</p>
                      </div>
                    </div>
                  </div>
                  <div className="">
                    <div className="tf-icon-box style-2">
                      <div className="box-icon bg-brown-17">
                        <img src="/assects/exchange.svg" alt="Payment Icon" style={{ width: 40, height: 40 }} />
                      </div>
                      <div className="content">
                        <div className="title ">EXCHANGE & BUYBACK</div>
                        <p className="desc font-2 montserrat">Upgrade to new Jewelry with Exchange or Sell it back to us with Buyback Services.</p>
                      </div>
                    </div>
                  </div>
                  <div className="">
                    <div className="tf-icon-box style-2">
                      <div className="box-icon bg-brown-17">
                        <img src="/assects/wholesale-rate.svg" alt="Payment Icon" style={{ width: 40, height: 40 }} />
                      </div>
                      <div className="content">
                        <div className="title ">WHOLESALE RATES</div>
                        <p className="desc font-2 montserrat">Our Jewelry are at least 20 - 50% lower priced than other retail brands</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="d-flex d-xl-none sw-dot-default sw-pagination-iconbox justify-content-center"></div>
            </div>
          </div>
        </div>
      </div>

      <section className="h-20 text-center bg-white">
      </section>

      <section className="flat-spacing s-banner-with-text banner-text-skincare">
        <div className="container">
          <div className=" block md:flex">
            <div className="col-md-6 col-lg-5">
              <div className="hover-shine hover-img flex justify-center items-center">
                <div
                  className="image-banner shine-item radius-20 img-style w-[300px] md:w-[500px] ld:w-[500px] xl:w-[500px]"
                >
                  <Image
                    src="/img/diamond-necklace-5.png"
                    width={2000}
                    height={500}
                    alt=""
                    className="lazyload"
                  />
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-7">
              <div className="content-banner wow fadeInRight">
                <div className="box-title-banner">
                  <h3 className="letter-0 fw-normal prata ">
                    Handmade with Heart
                  </h3>
                  <p className="text-grey-3 montserrat  text-md">
                    Eves24 offers not just IGI Certified diamond Jewelry but we are pioneer in India to offer diamond jewelry Certified & SEALED by IGI in a temper proof pack.
                  </p>
                  <p className="text-grey-3 montserrat  text-md">
                    As soon as the sealed package is opened, the SEAL becomes VOID. So you are ensured that the package is opened only by you, after the certification is done by IGI.
                  </p>
                  <p className="text-grey-3 montserrat  text-md">
                    IGI (International Gemological Institute) is the world’s most trusted and reputed organization for checking the authenticity of diamond jewellery.
                  </p>
                  <p className="text-grey-3 montserrat  text-md">
                    You can find IGI certificate number engraved on every piece of Jewellery & the authenticity of jewellery can be cross verified on IGI’s website (www.igi.org)
                  </p>
                  <p className="text-grey-3 montserrat  text-md">
                    Most important, IGI also certifies the Diamonds used in the jewellery to be NATURAL. Beware of man-made laboratory grown CVD diamonds that have flooded the markets.
                  </p>
                </div>
                <div className="box-btn-banner">
                  <a href="about-us.html" className="tf-btn montserrat animate-btn btn-lg bg-brown-14 border-0">
                    MORE ABOUT US
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="h-20 text-center bg-white">
      </section>

      {/* Highlights Section */}
      {/* <section className="restaurant-tab-area bg-white pt-115 pb-85">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 col-md-8 col-sm-7 border-2 border-b-yellow-600">
              <div className="section-title border-2 border-b-yellow-600">
                <h2 >Diamond</h2>
              </div>
            </div>
            <div className="col-lg-6 col-md-4 col-sm-5 d-none d-sm-block text-right">
            </div>
          </div>

          <Slider {...settings} className="shop-post-slider mt-80 -mx-[10px]">
            
            {products.map((product, idx) => (
              <div className="px-10">
              <div key={idx} className="px-10" style={{paddingLeft: 10, paddingRight: 10}}> 
                <div className="food-box bg-gray-100 shop-box">
                  <div className="thumb">
                    <img src={product.image} alt={product.name} />
                    <div className="badges bg-gray-100"  style={{paddingLeft: 10, paddingRight: 10}}>
                      <span className="price">Sale</span>
                      <span className="price discounted">-15%</span>
                    </div>
                  </div>
                  <div className="desc bg-gray-100" style={{paddingLeft: 10, paddingRight: 10, paddingBottom: 10}}>
                    <h6><a href="#">{product.name}</a></h6>
                    <span className="price">{product.price} <span>{product.discount}</span></span>
                    <a className="link" href="#"><i className="fal fa-arrow-right" /></a>
                  </div>
                </div>
              </div>
              </div>
            ))}
            
          </Slider>
        </div>
      </section> */}

      <section className="flat-spacing-2 bg-yellow-6">
        <div className="container">
          <div className="flat-animate-tab flat-controltab-nav">
            <h3 className="letter-0 fw-normal prata ">
              Latest Designs & Trends
            </h3>
            <p className="text-grey-3 montserrat  text-md mb-20">
              Explore and shop for wide selection of real diamond jewellery from Eves24
            </p>
            <div className="flat-title">
              <ul className="menu-tab-line style-lg3 type-active-1" role="tablist">
                <li className="nav-tab-item" role="presentation">
                  <span onClick={() => handleCurrentProduct("necklaces")} className={`fw-normal prata tab-link cursor-pointer ${activeCategory === "necklaces" ? "active" : ""}`} role="tab">Diamond Necklace</span>
                </li>
                <li className="nav-tab-item md:flex hidden" role="presentation">
                  <span onClick={() => handleCurrentProduct("earrings")} className={`fw-normal prata tab-link cursor-pointer ${activeCategory === "earrings" ? "active" : ""}`} role="tab">Diamond Earring</span>
                </li>
                <li className="nav-tab-item md:flex hidden" role="presentation">
                  <span onClick={() => handleCurrentProduct("rings")} className={`fw-normal prata tab-link cursor-pointer ${activeCategory === "rings" ? "active" : ""}`} role="tab">Diamond Ring</span>
                </li>
              </ul>
            </div>

            <div className="tab-content">
              <div className="tab-pane active show" id="arrivals" role="tabpanel">
                <Slider {...settings} className="shop-post-slider mt-80 -mx-[10px]">
                  {currentProduct.map((product, idx) => (
                    <div className="px-10">
                      <div key={idx} className="px-10" style={{ paddingLeft: 10, paddingRight: 10 }}> {/* Adjust this value for your gap */}
                        <div className="food-box bg-white rounded-2xl shop-box">

                          {/* <div className="thumb hover-shine hover-img">
                            <img src={product.image} className=" object-fill rounded-2xl  shine-item"/>

                          </div> */}

                          <div className="hover-shine hover-img">
                            <div className="image-banner shine-item radius-20 img-style" style={{ maxWidth: 350 }}>
                              <Image src={product.image} width={600} height={400} data-src={product.image} alt=""
                                className="lazyload" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </Slider>

                {/* Navigation Buttons */}
                {/* <div className="box-nav-swiper mt-4">
                  <div className="swiper-button-prev nav-swiper nav-prev-arrival">
                    <ArrowBackIosNewRoundedIcon />
                  </div>
                  <div className="swiper-button-next nav-swiper nav-next-arrival">
                    <ArrowForwardIosRoundedIcon />
                  </div>
                </div> */}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Sliders */}
      {/* <section className   Name="px-6 py-12 bg-gray-500">
        <h2 className   Name="text-3xl font-bold text-center mb-8">Our Collections</h2>
        <div className   Name="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[1, 2, 3, 4].map((slider) => (
            <Carousel key={slider} showThumbs={false} infiniteLoop autoPlay>
              {["/prod1.jpg", "/prod2.jpg", "/prod3.jpg"].map((img, idx) => (
                <div key={idx}>
                  <Image src={img} alt={`Product ${idx + 1}`} width={500} height={500} className   Name="rounded-xl" />
                </div>
              ))}
            </Carousel>
          ))}
        </div> 
      </section> */}

      <div className="flat-spacing-2 bg-yellow-6">
        <div className="container position-relative">
          <div className="flex flex-col justify-content-center">
            <Slider {...testimonialSettings} className="testimonial-slider mt-20">
              {testimonials.map((item, idx) => (
                <div className=" px-20">
                  <div className="flat-wrapper-testimonial bg-brown-17">
                    <img
                      className="img-item-1 absolute"
                      alt=""
                      width="220"
                      height="234"
                      src="/images/cls-categories/plant/leaf.png"
                    />
                    <img
                      className="img-item-2 absolute"
                      alt=""
                      width="192"
                      height="200"
                      src="/images/cls-categories/plant/leaf-2.png"
                    />

                    <div
                      className="flex justify-center"
                    >
                      <div
                        className="mx-4"
                      >
                        {/* Slide 1 */}
                        <div className="" style={{ width: '100%', marginRight: '24px' }}>
                          <div className="wg-testimonial-3 w-full text-center wow fadeInUp" style={{ visibility: 'visible', animationName: 'fadeInUp' }}>
                            <div className="box-top">
                              <i className="icon icon-leaf text-white fs-42" />
                              <p className="text-md text-white">HAPPY CUSTOMERS</p>
                            </div>
                            <div className="box-title-desc">
                              <h3 className="title-review text-white font-7 fw-semibold">“Beautiful, Healthy Plants!”</h3>
                              <p className="text-review montserrat text-white text-center text-wrap">
                                I ordered a few indoor plants, and they arrived in perfect condition. They’ve added so much life to
                                my living room! I’ll definitely be back for more.
                              </p>
                            </div>
                            <div className="box-author">
                              <p className="text-md fw-medium text-white">Vineta</p>
                              <p className="text-xs text-white">
                                Item purchased: <span className="text-sm">Olive Tree</span>
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </Slider>
          </div>
        </div>
      </div>

      <div className="flat-spacing-2 bg-yellow-6">
        <div className="container position-relative">
          <div className="flex flex-col justify-content-center">
            <Slider {...testimonialSettings} className="testimonial-slider mt-20">
              {testimonials.map((item, idx) => (
                <div key={idx} className="px-4">
                  <div className="flex w-full justify-around items-center bg-yellow-6 rounded-xl p-6 md:p-10 text-center mx-auto">
                    <div className="col-md-6 col-lg-5 md:flex hidden">
                      <div className="hover-shine hover-img">
                        <div className="image-banner shine-item radius-20 img-style" style={{ width: 500 }}>
                          <Image src={item.image} width={2000} height={500} data-src={item.image} alt={`Testimonial ${item.id}`}
                            className="lazyload" />
                        </div>
                      </div>
                    </div>

                    <div className="box-left  bg-yellow-6 wow fadeInUp flex justify-center items-center px-auto" style={{ visibility: "visible", animationName: "fadeInUp" }}>
                      <div dir="ltr" className="mx-auto swiper tf-tes-main swiper-initialized swiper-horizontal swiper-backface-hidden" data-space-lg="24" data-space="12">
                        <div className="swiper-wrapper" id="swiper-wrapper-44af85160d810e7eb" aria-live="polite" style={{ transitionDuration: "0ms", transform: "translate3d(0px, 0px, 0px)", transitionDelay: "0ms" }}>
                          <div className="swiper-slide swiper-slide-active" role="group" aria-label="1 / 2" style={{ maxWidth: "555px", marginRight: "24px" }}>
                            <div className="box-testimonial-main  text-center">
                              <span className="quote">
                                <svg width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                                  <g clipPath="url(#clip0_7300_4125)">
                                    <path d="M21.4285 56.6429H0.5V14.7858H42.3571V57.0248L28.2623 85.2141H7.95176L21.8758 57.3665L22.2376 56.6429H21.4285Z" stroke="#252525"></path>
                                    <path d="M78.5731 56.6429H57.6445V14.7858H99.5016V57.0248L85.4068 85.2141H65.0963L79.0203 57.3665L79.3821 56.6429H78.5731Z" stroke="#252525"></path>
                                  </g>
                                  <defs>
                                    <clipPath id="clip0_7300_4125">
                                      <rect width="100" height="100" fill="white"></rect>
                                    </clipPath>
                                  </defs>
                                </svg>
                              </span>
                              <div className="content">
                                <div className="list-star-default justify-content-center">
                                  <i className="icon-star"><StarRoundedIcon /></i>
                                  <i className="icon-star"><StarRoundedIcon /></i>
                                  <i className="icon-star"><StarRoundedIcon /></i>
                                  <i className="icon-star"><StarRoundedIcon /></i>
                                  <i className="icon-star"><StarRoundedIcon /></i>
                                </div>
                                <p className="text-review montserrat text-wrap">"Beautifully made and even more stunning in
                                  person. The handmade quality adds such a special touch — you can
                                  tell it was made with love."</p>
                                <div>
                                  <div className="name text-md font-bold montserrat mb_8">Vineta P</div>
                                  <p className="name-item text-md fs-14 d-flex align-items-center justify-content-center">
                                    <span className="montserrat text-main">Product purchased: &nbsp;</span>
                                    <a href="product-detail.html" className="montserrat fw-medium text-sm link text-line-clamp-1"> {item.name}</a>
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <span className="swiper-notification" aria-live="assertive" aria-atomic="true"></span></div>
                    </div>
                  </div>
                </div>
              ))}
            </Slider>
          </div>
        </div>
      </div>

      {/* Visit Us */}
      <section className="line-top mx-6 pt-20 text-center bg-white">

        <section className="h-20 text-center bg-white">
        </section>

        <div className="container ">
          <h2 className="text-3xl font-bold mb-30 montserrat">Visit Us At</h2>
          <p className="text-lg montserrat mb-30">Andheri East-Factory Outlet
            Bandra West-Designer Studio
            BKC-BDB-Wholesale unit
          </p>
          <div className="box-btn-banner">
            <a href="about-us.html" className="tf-btn animate-btn btn-lg bg-brown-14 border-0 montserrat">
              MAKE AN APPOINTMENT
            </a>
          </div>
        </div>
      </section>


      <section className="h-20 text-center bg-white">
      </section>
    </div>
  );
}
