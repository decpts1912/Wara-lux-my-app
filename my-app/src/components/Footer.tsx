import React from 'react'

export default function Footer() {
  return (
    <div>
      <footer className="ftco-footer ftco-bg-dark ftco-section">
    <div className="container">
      <div className="row mb-5">
        <div className="col-md-6 col-lg-3">
          <div className="ftco-footer-widget mb-5">
            <h2 className="ftco-heading-2">ที่อยู่/ติดต่อ</h2>
            <div className="block-23 mb-3">
              <ul>
                <li>
                  <span className="icon icon-map-marker" />
                  <span className="text">
                    คณะศิลปศาสตร์และวิทยาการจัดการ มหาวิทยาลัยเกษตรศาสตร์ วิทยาเขตเฉลิมพระเกียรติ จังหวัดสกลนคร 59/6 หมู่ 1 ถนนวปรอ.366 ตำบลเชียงเครือ อำเภอเมือง จังหวัดสกลนคร 47000
                  </span>
                </li>
                <li>
                  <a href="#">
                    <span className="icon icon-phone" />
                    <span className="text">061-0287788</span>
                  </a>
                </li>
                <li>
                  <a href="#">
                    <span className="icon icon-envelope" />
                    <span className="text">info@yourdomain.com</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="col-md-6 col-lg-3">
          <div className="ftco-footer-widget mb-5 ml-md-4">
            <h2 className="ftco-heading-2">Links</h2>
            <ul className="list-unstyled">
              <li>
                <a href="#">
                  <span className="ion-ios-arrow-round-forward mr-2" />
                  Home
                </a>
              </li>
              <li>
                <a href="#">
                  <span className="ion-ios-arrow-round-forward mr-2" />
                  About
                </a>
              </li>
              <li>
                <a href="#">
                  <span className="ion-ios-arrow-round-forward mr-2" />
                  Services
                </a>
              </li>
              <li>
                <a href="#">
                  <span className="ion-ios-arrow-round-forward mr-2" />
                  Deparments
                </a>
              </li>
              <li>
                <a href="#">
                  <span className="ion-ios-arrow-round-forward mr-2" />
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="col-md-6 col-lg-3">
          <div className="ftco-footer-widget mb-5">
            <h2 className="ftco-heading-2">Subscribe Us!</h2>
            <form action="#" className="subscribe-form">
              <div className="form-group">
                <input
                  type="text"
                  className="form-control mb-2 text-center"
                  placeholder="Enter email address"
                />
                <input
                  type="submit"
                  defaultValue="Subscribe"
                  className="form-control submit px-3"
                />
              </div>
            </form>
          </div>
          <div className="ftco-footer-widget mb-5">
            <h2 className="ftco-heading-2 mb-0">Connect With Us</h2>
            <ul className="ftco-footer-social list-unstyled float-md-left float-lft mt-3">
              <li className="ftco-animate">
                <a href="#">
                  <span className="icon-twitter" />
                </a>
              </li>
              <li className="ftco-animate">
                <a href="#">
                  <span className="icon-facebook" />
                </a>
              </li>
              <li className="ftco-animate">
                <a href="#">
                  <span className="icon-instagram" />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="row">
        <div className="col-md-12 text-center">
          <p>
            {/* Link back to Colorlib can't be removed. Template is licensed under CC BY 3.0. */}
            Copyright © All rights reserved | This template is made with{" "}
            <i className="icon-heart" aria-hidden="true" /> by{" "}
            <a href="https://colorlib.com" target="_blank">
              Colorlib
            </a>
            {/* Link back to Colorlib can't be removed. Template is licensed under CC BY 3.0. */}
          </p>
        </div>
      </div>
    </div>
  </footer>
  
    </div>
  )
}
