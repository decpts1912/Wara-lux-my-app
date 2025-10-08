import Script from 'next/script'
import React from 'react'

export default function Navbar() {
  return (
    <div>
      <>
  <title>Kiddos - Free Bootstrap 4 Template by Colorlib</title>
  <meta charSet="utf-8" />
  <meta
    name="viewport"
    content="width=device-width, initial-scale=1, shrink-to-fit=no"
  />
  <link
    href="https://fonts.googleapis.com/css?family=Work+Sans:100,200,300,400,500,600,700,800,900"
    rel="stylesheet"
  />
  <link
    href="https://fonts.googleapis.com/css?family=Fredericka+the+Great"
    rel="stylesheet"
  />
  <link rel="stylesheet" href="css/open-iconic-bootstrap.min.css" />
  <link rel="stylesheet" href="css/animate.css" />
  <link rel="stylesheet" href="css/owl.carousel.min.css" />
  <link rel="stylesheet" href="css/owl.theme.default.min.css" />
  <link rel="stylesheet" href="css/magnific-popup.css" />
  <link rel="stylesheet" href="css/aos.css" />
  <link rel="stylesheet" href="css/ionicons.min.css" />
  <link rel="stylesheet" href="css/flaticon.css" />
  <link rel="stylesheet" href="css/icomoon.css" />
  <link rel="stylesheet" href="css/style.css" />
  <div className="py-2 bg-primary">
    <div className="container">
      <div className="row no-gutters d-flex align-items-start align-items-center px-3 px-md-0">
        <div className="col-lg-12 d-block">
          <div className="row d-flex">
            <div className="col-md-5 pr-4 d-flex topper align-items-center">
              <div className="icon bg-fifth mr-2 d-flex justify-content-center align-items-center">
                <span className="icon-map" />
              </div>
              <span className="text">
                198 West 21th Street, Suite 721 New York NY 10016
              </span>
            </div>
            <div className="col-md pr-4 d-flex topper align-items-center">
              <div className="icon bg-secondary mr-2 d-flex justify-content-center align-items-center">
                <span className="icon-paper-plane" />
              </div>
              <span className="text">youremail@email.com</span>
            </div>
            <div className="col-md pr-4 d-flex topper align-items-center">
              <div className="icon bg-tertiary mr-2 d-flex justify-content-center align-items-center">
                <span className="icon-phone2" />
              </div>
              <span className="text">+ 1235 2355 98</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <nav
    className="navbar navbar-expand-lg navbar-dark bg-dark ftco_navbar ftco-navbar-light"
    id="ftco-navbar"
  >
    <div className="container d-flex align-items-center">
      <a className="navbar-brand" href="index.html">
        Kiddos
      </a>
      <button
        className="navbar-toggler"
        type="button"
        data-toggle="collapse"
        data-target="#ftco-nav"
        aria-controls="ftco-nav"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span className="oi oi-menu" /> Menu
      </button>
      <div className=" navbar-collapse" id="ftco-nav">
        <ul className="navbar-nav ml-auto">
          <li className="nav-item active">
            <a href=" /" className="nav-link pl-0">
              หน้าหลัก
            </a>
          </li>
          <li className="nav-item">
            <a href="/about" className="nav-link">
             ความสำคัญ
            </a>
          </li>
          <li className="nav-item">
            <a href="/teacher" className="nav-link">
               วิสัยทัศน์
            </a>
          </li>
          <li className="nav-item">
            <a href="/courses" className="nav-link">
              พันธกิจและเป้าหมาย
            </a>
          </li>
          <li className="nav-item">
            <a href="/contact" className="nav-link">
              ติดต่อ
            </a>
          </li>
        </ul>
      </div>
    </div>
  </nav>
  {/* END nav */}
  {/* loader */}
  <div id="ftco-loader" className="show fullscreen"><svg className="circular" width="48px" height="48px"><circle className="path-bg" cx="24" cy="24" r="22" fill="none" stroke-width="4" stroke="#eeeeee"/><circle className="path" cx="24" cy="24" r="22" fill="none" stroke-width="4" stroke-miterlimit="10" stroke="#F96D00"/></svg></div>


  <Script src="js/jquery.min.js"></Script>
  <Script src="js/jquery-migrate-3.0.1.min.js"></Script>
  <Script src="js/popper.min.js"></Script>
  <Script src="js/bootstrap.min.js"></Script>
  <Script src="js/jquery.easing.1.3.js"></Script>
  <Script src="js/jquery.waypoints.min.js"></Script>
  <Script src="js/jquery.stellar.min.js"></Script>
  <Script src="js/owl.carousel.min.js"></Script>
  <Script src="js/jquery.magnific-popup.min.js"></Script>
  <Script src="js/aos.js"></Script>
  <Script src="js/jquery.animateNumber.min.js"></Script>
  <Script src="js/scrollax.min.js"></Script>
  <Script src="https://maps.googleapis.com/maps/api/js?key=AIzaSyBVWaKrjvy3MaE7SQ74_uJiULgl1JY0H2s&sensor=false"></Script>
  <Script src="js/google-map.js"></Script>
  <Script src="js/main.js"></Script>
    
  
</>

    </div>
  )
}
