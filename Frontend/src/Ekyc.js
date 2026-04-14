import React from "react";
import "./Ekyc.css";

const Ekyc = () => {
  return (
    <div>
      <div className="headersec">
        <img className="logo" src="/images/chirag.png" alt="ccs" />
        <p className="text-area">
          <h1>WELCOME TO ANANT NIDHI PRIVATE LIMITED</h1>
          235, 2nd Floor Opposite Sector - 13 Entrance, Modal Town Hisar Haryana
          - 125001
          <br />
          Contact: 9015702702 Email: infopb77@gmail.com <br />
          CIN NO.: U65999HR2018PLC077024
        </p>
      </div>
      <div>
        <div className="leftcontainerwithimg">
          <i class="fa-solid fa-circle-left"></i>
          <img className="client" src="/images/male.jpg" alt="" />

          <p className="parag">
            Lorem ipsum dolor sit amet, <br />
            consectectur adipiscing elit, <br />
            sed do eiusmod tempor <br />
            incididunt ut labore et dolore <br />
            magna aliqua. Ut enim ad <br />
            minim veniam.
            <br />
            <br />
            <b> Priyanka Chaudhary</b>
            <br />
            <span>UI UX</span>
          </p>
        </div>
      </div>
      <div className="Rightcontainer">
        <div className="midcontainer">
          <div>
            <strong className="strong">Become a member</strong>
            <br />
            <button className="twobtn">E-kyc</button>
            <button className="twobtn">Manunal-kyc</button>
            <br />
            <p className="paraa">Enter Aadhar no.</p> <br />
            <input className="input"
              type="text"
              inputMode="numeric"
              pattern="[0-9]"
              placeholder="Aadhar Card"
            />
            <br />
            <button className="otp">Get OTP</button>
          </div>
        </div>
      </div>

      <div className="footer">
        <fc>
        Company <br />
About Us <br />
Blog <br />
Careers <br />

        </fc>
        <fc>Support <br />
Help Center<br />
Safety Center<br />
Community Guidelines <br />
</fc>
<fc>Legal<br />
Cookies Policy<br />
Privacy Policy<br />
Term of Service<br />
Law Enforcement <br />
</fc>
<fc>Install App</fc><fc />


      </div>
    </div>
  );
};

export default Ekyc;
