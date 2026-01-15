// components/MainHeader.tsx
import Link from 'next/link';
import Image from 'next/image';
import "../../styles/globals.css"
import "../../public/css/styles.css"

export default function MainHeader() {
  return (
    <header id="header" className ="header-default line-bt">
            <div className ="container">
                <div className ="row wrapper-header align-items-center">
                    <div className ="col-md-4 col-3 d-xl-none mobile-logo">
                        <a href="#mobileMenu" className ="mobile-menu" data-bs-toggle="offcanvas" aria-controls="mobileMenu">
                            <i className ="icon icon-categories1"></i>
                        </a>
                    </div>
                    <div className ="col-xl-2 col-md-4 col-6 logo-wrapper">
                        <a href="index.html" className ="logo-header">
                            <Image src="/img/eves24.png" width={200} height={10} alt="logo" className ="logo" /> 
                        </a>
                    </div>
                    <div className ="col-xl-8 d-none d-xl-block hidden md:flex">
                        <nav className ="box-navigation text-center">
                            <ul className ="box-nav-menu">
                                <li className ="menu-item">
                                    <a href="#" className ="item-link montserrat">Home<i className ="icon icon-arr-down"></i></a>
                                    
                                </li>
                                <li className ="menu-item">
                                    <a href="#" className ="item-link montserrat">Shop<i className ="icon icon-arr-down"></i></a>
                                   
                                </li>
                                <li className ="menu-item">
                                    <a href="#" className ="item-link montserrat">Products<i className ="icon icon-arr-down"></i></a>
                                    
                                </li>
                                <li className ="menu-item position-relative">
                                    <a href="#" className ="item-link montserrat">Pages<i className ="icon icon-arr-down"></i></a>
                                    
                                </li>
                                <li className ="menu-item position-relative">
                                    <a href="#" className ="item-link montserrat">Blog<i className ="icon icon-arr-down"></i></a>
                                    

                                </li>
                            </ul>
                        </nav>
                    </div>

                </div>
            </div>
        </header> 
  );
}
