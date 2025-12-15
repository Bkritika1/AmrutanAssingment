

import React from "react";
import "./AppBanner.css";

export default function AppBanner() {
  return (
    <section className="app-banner">
   <div className="page-container">
         <div className="banner-inner">

        {/* LEFT SIDE */}
        <div className="banner-left">

          <h2 className="banner-title">
            Download Amrutam Ayurveda App Now
          </h2>

          <p className="banner-desc">
            The Amrutam Ayurveda App is your one-stop app for all things Ayurveda! 
            Apart from mimicking the website, the app has added benefits
          </p>

          <div className="benefits-grid">
            <div className="benefit-card">
              <img src="/image/message.png" alt="" />
              <p>Access To Prescriptions</p>
            </div>

            <div className="benefit-card">
              <img src="/image/message.png" alt="" />
              <p>Track Health Efficiently</p>
            </div>

            <div className="benefit-card">
              <img src="/image/message.png" alt="" />
              <p>Direct Chat With Doctors</p>
            </div>

            <div className="benefit-card">
              <img src="/image/message.png" alt="" />
              <p>In-App Reminders For Consultations</p>
            </div>
          </div>

          <div className="store-buttons">
            <img src="/image/dowload2.png" className="store-btn" />
            <img src="/image/download.png" className="store-btn" />
          </div>
        </div>

        {/* RIGHT SIDE — EXACT UI CLONE */}
        <div className="banner-right exact-ui">

          {/* Graph card */}
          <img src="/image/engagement.png" className="ui-graph" />

          {/* Arrow top */}
          <img src="/image/arrowup.png" className="ui-arrow-top" />

          {/* Phone with circle */}
          <div className="ui-phone-wrap">
            <img src="/image/phone.png" className="ui-phone" />
          </div>

          {/* Arrow bottom */}
          <img src="/image/arrowdown.png" className="ui-arrow-bottom" />

          {/* Downloads Box */}
          <img src="/image/10k.png" className="ui-downloads" />

        </div>

      </div>
   </div>
    </section>
  );
}
