// Partner image data
const partners = [
  { src: "images/partners/partner-bustour.png", alt: "Partner Bus Tours" },
  { src: "images/partners/partner-cabinrental.png", alt: "Partner Cabin Rental" },
  { src: "images/partners/partner-campingadv.png", alt: "Partner Camping Adventure" },
  { src: "images/partners/partner-collegetours.png", alt: "Partner College Tours" },
  { src: "images/partners/partner-rentalbike.png", alt: "Partner Bike Rentals" },
  { src: "images/partners/partner-tourgroup.png", alt: "Partner Tour Group" }
];

// Get UL element
const partnersList = document.getElementById("partners");

// Build list dynamically
partners.forEach(p => {
  const li = document.createElement("li");
  li.className = "partner";
  const img = document.createElement("img");
  img.src = p.src;
  img.alt = p.alt;
  li.appendChild(img);
  partnersList.appendChild(li);
});