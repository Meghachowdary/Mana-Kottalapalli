import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import "./App.css";

function App() {
  const [language, setLanguage] = useState("en");
  const [showDonationForm, setShowDonationForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    amount: "",
    phone: "",
    transactionId: "",
  });

  const content = {
    en: {
      home: "Home",
      event: "Event",
      donate: "Donate",
      donors: "Donors",
      contact: "Contact",
      language: "తెలుగు",

      title: "Sapta Bhajana",
      village: "Mana Kottalapalli",

      subtitle:
        "Let us pray together for good rains, green fields and happiness for our farmers.",

      donateNow: "❤️ Donate Now",
      viewEvent: "View Event",

      eventTitle: "Event Details",
      eventDescription:
        "Sapta Bhajana program organized for the welfare of our village and farmers.",

      dates: "Program Dates",
      daily: "Daily Abhishekam",
      kumbha: "Purna Kumbha",

      everyDay: "Every day at",
      abhishekam: "Shiva Abhishekam",

      processDate: "07 September 2026",
      processTime: "4:00 AM",
      processName: "Kalasha Procession",

      support: "❤️ Your Support Matters",
      supportTitle: "Support Our Sapta Bhajana",

      supportText:
        "You can contribute according to your ability. Your support will help us conduct this sacred village program.",

      money: "💰 Money",
      rice: "🌾 Rice",
      sugar: "🍚 Sugar",
      jaggery: "🍯 Jaggery",
      milk: "🥛 Milk",
      vegetables: "🥬 Vegetables",

      onlineDonate: "💳 Donate Online",

      statistics: "Donation Statistics",
      total: "Total Donations",
      totalDonors: "Total Donors",
      highest: "Highest Donation",

      ourDonors: "Our Donors",
      donorDescription:
        "Every contribution matters. Thank you for supporting our village.",

      noDonations: "No donations yet",
      verified: "Verified donors will appear here.",

      contactTitle: "📞 Contact Us",

      footer:
        "May our village receive good rains and our fields become green.",
    },

    te: {
      home: "హోమ్",
      event: "కార్యక్రమం",
      donate: "విరాళం",
      donors: "దాతలు",
      contact: "సంప్రదించండి",
      language: "English",

      title: "సప్త భజన",
      village: "మన కొట్టాలపల్లి",

      subtitle:
        "మంచి వర్షాలు కురిసి, పొలాలు పచ్చగా మారి, మన రైతుల కష్టాలు తీరాలని కలిసి ప్రార్థిద్దాం.",

      donateNow: "❤️ విరాళం ఇవ్వండి",
      viewEvent: "కార్యక్రమ వివరాలు",

      eventTitle: "కార్యక్రమ వివరాలు",

      eventDescription:
        "మన గ్రామం మరియు రైతుల సంక్షేమం కోసం నిర్వహిస్తున్న పవిత్ర సప్త భజన కార్యక్రమం.",

      dates: "కార్యక్రమ తేదీలు",
      daily: "ప్రతిరోజూ అభిషేకం",
      kumbha: "పూర్ణ కుంభ కలశాల ఊరేగింపు",

      everyDay: "ప్రతి రోజు",
      abhishekam: "శివునికి అభిషేకం",

      processDate: "07 సెప్టెంబర్ 2026",
      processTime: "ఉదయం 4:00",
      processName: "కలశాల ఊరేగింపు",

      support: "❤️ మీ సహాయం ఎంతో విలువైనది",
      supportTitle: "సప్త భజన కార్యక్రమానికి సహాయం చేయండి",

      supportText:
        "మీకు తోచిన విధంగా ఈ పవిత్ర కార్యక్రమానికి మీ వంతు సహాయం అందించండి.",

      money: "💰 డబ్బులు",
      rice: "🌾 బియ్యం",
      sugar: "🍚 చక్కెర",
      jaggery: "🍯 బెల్లం",
      milk: "🥛 పాలు",
      vegetables: "🥬 కూరగాయలు",

      onlineDonate: "💳 ఆన్‌లైన్ ద్వారా విరాళం",

      statistics: "విరాళాల వివరాలు",
      total: "మొత్తం విరాళాలు",
      totalDonors: "మొత్తం దాతలు",
      highest: "అత్యధిక విరాళం",

      ourDonors: "మన దాతలు",

      donorDescription:
        "ప్రతి ఒక్కరి సహాయం ఎంతో విలువైనది. మన గ్రామానికి సహాయం చేస్తున్న ప్రతి ఒక్కరికీ ధన్యవాదాలు.",

      noDonations: "ఇంకా విరాళాలు లేవు",
      verified: "వెరిఫై చేసిన దాతలు ఇక్కడ కనిపిస్తారు.",

      contactTitle: "📞 సంప్రదించండి",

      footer:
        "మన గ్రామంలో మంచి వర్షాలు కురిసి, మన పొలాలు పచ్చగా మారాలని కోరుకుంటున్నాము.",
    },
  };

  const t = content[language];

  // =========================
  // FORM CHANGE
  // =========================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // =========================
  // UPI QR
  // =========================

  const upiLink =
    "upi://pay?pa=9492553629@ybl&pn=Mana%20Kottalapalli&cu=INR";

  // =========================
  // SUBMIT DONATION
  // =========================

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.amount ||
      !formData.phone ||
      !formData.transactionId
    ) {
      alert("Please fill all required fields.");
      return;
    }

    try {
      setSubmitting(true);

      const response = await fetch(
        "http://localhost:5000/api/donations",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: formData.name,
            phone: formData.phone,
            amount: Number(formData.amount),
            transactionId: formData.transactionId,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Donation failed"
        );
      }

      alert(
        "Donation submitted successfully! ❤️\nAdmin will verify your payment."
      );

      setFormData({
        name: "",
        amount: "",
        phone: "",
        transactionId: "",
      });

      setShowDonationForm(false);
    } catch (error) {
      console.error("Donation error:", error);

      alert(
        "Donation could not be submitted.\nPlease try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="app">

      {/* ================= NAVBAR ================= */}

      <nav className="navbar">

        <div className="logo">
          🙏 Mana Kottalapalli
        </div>

        <div className="nav-links">

          <a href="#home">
            {t.home}
          </a>

          <a href="#event">
            {t.event}
          </a>

          <a href="#donate">
            {t.donate}
          </a>

          <a href="#donors">
            {t.donors}
          </a>

          <a href="#contact">
            {t.contact}
          </a>

        </div>

        <button
          className="language-btn"
          onClick={() =>
            setLanguage(
              language === "en" ? "te" : "en"
            )
          }
        >
          {t.language}
        </button>

      </nav>


      {/* ================= HERO ================= */}

      <section
        id="home"
        className="hero"
      >

        <div className="hero-content">

          <p className="om">
            ॐ నమః శివాయ
          </p>

          <h1>
            {t.title}
          </h1>

          <h2>
            {t.village}
          </h2>

          <p className="hero-description">
            {t.subtitle}
          </p>

          <div className="hero-buttons">

            <button
              className="primary-btn"
              onClick={() =>
                setShowDonationForm(true)
              }
            >
              {t.donateNow}
            </button>

            <a
              href="#event"
              className="secondary-btn"
            >
              {t.viewEvent}
            </a>

          </div>

        </div>

      </section>


      {/* ================= EVENT ================= */}

      <section
        id="event"
        className="section"
      >

        <div className="section-heading">

          <span>
            🙏
          </span>

          <h2>
            {t.eventTitle}
          </h2>

          <p>
            {t.eventDescription}
          </p>

        </div>

        <div className="event-grid">

          <div className="event-card">

            <div className="event-icon">
              📅
            </div>

            <h3>
              {t.dates}
            </h3>

            <p>
              31 August 2026
            </p>

            <p>
              to
            </p>

            <p>
              07 September 2026
            </p>

          </div>


          <div className="event-card">

            <div className="event-icon">
              🕔
            </div>

            <h3>
              {t.daily}
            </h3>

            <p>
              {t.everyDay}
            </p>

            <strong>
              5:00 AM
            </strong>

            <p>
              {t.abhishekam}
            </p>

          </div>


          <div className="event-card">

            <div className="event-icon">
              🏺
            </div>

            <h3>
              {t.kumbha}
            </h3>

            <p>
              {t.processDate}
            </p>

            <strong>
              {t.processTime}
            </strong>

            <p>
              {t.processName}
            </p>

          </div>

        </div>

      </section>


      {/* ================= DONATION ================= */}

      <section
        id="donate"
        className="donation-section"
      >

        <div className="donation-content">

          <span className="section-small">
            {t.support}
          </span>

          <h2>
            {t.supportTitle}
          </h2>

          <p>
            {t.supportText}
          </p>

          <div className="donation-items">

            <span>
              {t.money}
            </span>

            <span>
              {t.rice}
            </span>

            <span>
              {t.sugar}
            </span>

            <span>
              {t.jaggery}
            </span>

            <span>
              {t.milk}
            </span>

            <span>
              {t.vegetables}
            </span>

          </div>

          <button
            className="primary-btn"
            onClick={() =>
              setShowDonationForm(true)
            }
          >
            {t.onlineDonate}
          </button>

        </div>

      </section>


      {/* ================= STATISTICS ================= */}

      <section className="section">

        <div className="section-heading">

          <span>
            📊
          </span>

          <h2>
            {t.statistics}
          </h2>

        </div>

        <div className="stats-grid">

          <div className="stat-card">

            <span>
              💰
            </span>

            <h3>
              ₹0
            </h3>

            <p>
              {t.total}
            </p>

          </div>


          <div className="stat-card">

            <span>
              👥
            </span>

            <h3>
              0
            </h3>

            <p>
              {t.totalDonors}
            </p>

          </div>


          <div className="stat-card">

            <span>
              🏆
            </span>

            <h3>
              ₹0
            </h3>

            <p>
              {t.highest}
            </p>

          </div>

        </div>

      </section>


      {/* ================= DONORS ================= */}

      <section
        id="donors"
        className="section donors-section"
      >

        <div className="section-heading">

          <span>
            🏆
          </span>

          <h2>
            {t.ourDonors}
          </h2>

          <p>
            {t.donorDescription}
          </p>

        </div>

        <div className="donor-empty">

          <div>
            🙏
          </div>

          <h3>
            {t.noDonations}
          </h3>

          <p>
            {t.verified}
          </p>

        </div>

      </section>


      {/* ================= CONTACT ================= */}

      <section
        id="contact"
        className="contact-section"
      >

        <h2>
          {t.contactTitle}
        </h2>

        <div className="contacts">

          <div className="contact-card">

            <h3>
              M. Ram Subbaiah
            </h3>

            <a href="tel:9492425236">
              📞 9492425236
            </a>

          </div>


          <div className="contact-card">

            <h3>
              MP Sreenivasulu
            </h3>

            <a href="tel:9492553629">
              📞 9492553629
            </a>

          </div>

        </div>

      </section>


      {/* ================= FOOTER ================= */}

      <footer>

        <h3>
          🙏 ॐ నమః శివాయ 🙏
        </h3>

        <p>
          Mana Kottalapalli · Sapta Bhajana 2026
        </p>

        <p>
          {t.footer} 🌧️🌾
        </p>

      </footer>


      {/* ================= DONATION MODAL ================= */}

      {showDonationForm && (

        <div
          className="modal-overlay"
          onClick={() =>
            setShowDonationForm(false)
          }
        >

          <div
            className="donation-modal"
            onClick={(e) =>
              e.stopPropagation()
            }
          >

            <button
              className="close-modal"
              onClick={() =>
                setShowDonationForm(false)
              }
            >
              ✕
            </button>


            {/* HEADER */}

            <div className="modal-header">

              <span>
                🙏
              </span>

              <h2>
                Make a Donation
              </h2>

              <p>
                Support Mana Kottalapalli
              </p>

            </div>


            {/* ================= UPI ================= */}

            <div className="upi-section">

              <h3>
                📱 Scan & Pay
              </h3>

              <div className="qr-placeholder">

                <QRCodeSVG
                  value={upiLink}
                  size={220}
                  bgColor="#ffffff"
                  fgColor="#000000"
                  level="H"
                />

              </div>

              <p className="upi-label">
                UPI ID
              </p>

              <div className="upi-id">
                9492553629@ybl
              </div>

              <button
                type="button"
                className="copy-upi"
                onClick={() => {

                  navigator.clipboard.writeText(
                    "9492553629@ybl"
                  );

                  alert(
                    "UPI ID copied!"
                  );

                }}
              >
                📋 Copy UPI ID
              </button>

              <p className="payment-note">

                {formData.amount
                  ? `Please pay ₹${formData.amount} using the QR code.`
                  : "Enter the amount below and pay using the UPI ID or QR code."}

              </p>

            </div>


            {/* ================= FORM ================= */}

            <form
              className="donation-form"
              onSubmit={handleSubmit}
            >

              <div className="form-group">

                <label>
                  Donor Name *
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                />

              </div>


              <div className="form-group">

                <label>
                  Donation Amount *
                </label>

                <input
                  type="number"
                  name="amount"
                  value={formData.amount}
                  onChange={handleChange}
                  placeholder="Enter amount"
                  min="1"
                  required
                />

              </div>


              <div className="form-group">

                <label>
                  Phone Number *
                </label>

                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter phone number"
                  required
                />

              </div>


              <div className="form-group">

                <label>
                  UPI Transaction ID *
                </label>

                <input
                  type="text"
                  name="transactionId"
                  value={formData.transactionId}
                  onChange={handleChange}
                  placeholder="Enter transaction/reference ID"
                  required
                />

                <small>
                  Enter the transaction ID shown after
                  your UPI payment.
                </small>

              </div>


              <button
                type="submit"
                className="submit-donation"
                disabled={submitting}
              >
                {submitting
                  ? "⏳ Submitting..."
                  : "📤 I Have Paid"}
              </button>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}

export default App;
