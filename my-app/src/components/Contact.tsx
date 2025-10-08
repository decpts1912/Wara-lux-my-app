import React from 'react'

export default function Contact() {
  return (
    <div>
      <>
  <section
    className="hero-wrap hero-wrap-2"
    style={{ backgroundImage: 'url("images/bg_2.jpg")' }}
  >
    <div className="overlay" />
    <div className="container">
      <div className="row no-gutters slider-text align-items-center justify-content-center">
        <div className="col-md-9 ftco-animate text-center">
          <h1 className="mb-2 bread">ติดต่อ</h1>
          <p className="breadcrumbs">
            <span className="mr-2">
              <a href=" /">
                Home <i className="ion-ios-arrow-forward" />
              </a>
            </span>{" "}
            <span>
              Contact <i className="ion-ios-arrow-forward" />
            </span>
          </p>
        </div>
      </div>
    </div>
  </section>
  <section className="ftco-section contact-section">
    <div className="container">
      <div className="row d-flex mb-5 contact-info">
        <div className="col-md-3 d-flex">
          <div className="bg-light align-self-stretch box p-4 text-center">
            <h3 className="mb-4">ที่อยู่</h3>
            <p>อาคารสังคมศาสตร์และวิทยาศาสตร์สุขภาพ (อาคาร 20) คณะศิลปศาสตร์และวิทยาการจัดการ59/6 หมู่ 1  ถนนวปรอ.366 ตำบลเชียงเครือ อำเภอเมืองสกลนคร จังหวัดสกลนคร 47000</p>
          </div>
        </div>
        <div className="col-md-3 d-flex">
          <div className="bg-light align-self-stretch box p-4 text-center">
            <h3 className="mb-4">เบอร์ติดต่อ</h3>
            <p>
              <a href="tel://1234567920"><p>โทรสาร 042-725040</p><p>โทร: 042-725039, 081-7391377</p></a>
            </p>
          </div>
        </div>
        <div className="col-md-3 d-flex">
          <div className="bg-light align-self-stretch box p-4 text-center">
            <h3 className="mb-4">Email Address</h3>
            <p>
              <a href="mailto:info@yoursite.com">info@yoursite.com</a>
            </p>
          </div>
        </div>
        <div className="col-md-3 d-flex">
          <div className="bg-light align-self-stretch box p-4 text-center">
            <h3 className="mb-4">Website</h3>
            <p>
              <a href="#">http://fam.csc.ku.ac.th</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
  <section className="ftco-section ftco-no-pt ftco-no-pb contact-section">
    <div className="container">
      <div className="row d-flex align-items-stretch no-gutters">
        <div className="col-md-6 p-4 p-md-5 order-md-last bg-light">
          <form action="#">
            <div className="form-group">
              <input
                type="text"
                className="form-control"
                placeholder="Your Name"
              />
            </div>
            <div className="form-group">
              <input
                type="text"
                className="form-control"
                placeholder="Your Email"
              />
            </div>
            <div className="form-group">
              <input
                type="text"
                className="form-control"
                placeholder="Subject"
              />
            </div>
            <div className="form-group">
              <textarea
                name=""
                id=""
                cols={30}
                rows={7}
                className="form-control"
                placeholder="Message"
                defaultValue={""}
              />
            </div>
            <div className="form-group">
              <input
                type="submit"
                defaultValue="Send Message"
                className="btn btn-primary py-3 px-5"
              />
            </div>
          </form>
        </div>
        <div className="col-md-6 d-flex align-items-stretch">
          <div id="map" />
        </div>
      </div>
    </div>
  </section>
</>

    </div>
  )
}
