// Arrays for images, captions, and descriptions
var photos = [
  "images/gallery/photo1.jpg",
  "images/gallery/photo2.jpg",
  "images/gallery/photo3.jpg",
  "images/gallery/photo4.jpg",
  "images/gallery/photo5.jpg",
  "images/gallery/photo6.jpg",
  "images/gallery/photo7.jpg",
  "images/gallery/photo8.jpg",
  "images/gallery/photo9.jpg",
  "images/gallery/photo10.jpg"
];

var captions = [
  "Sunrise over cliffs",
  "Forest hiking trail",
  "River bend view",
  "Sea cliff panorama",
  "Mountain range",
  "Camping adventure",
  "Wildflower valley",
  "Bridge crossing",
  "Canyon lookout",
  "Evening coastline"
];

var descriptions = [
  "A calm sunrise over the rocky cliffs.",
  "A trail winding through tall green trees.",
  "A wide river turning sharply at the cliffs.",
  "The ocean smashing against the cliff walls.",
  "Snowy mountain peaks in the distance.",
  "Camp set up with tents and firewood.",
  "Colorful flowers covering the valley floor.",
  "A suspension bridge across the gorge.",
  "Looking down into a deep canyon.",
  "The coastline glowing at sunset."
];

// Build gallery dynamically
var gallery = document.getElementById("gallery");

for (var i = 0; i < photos.length; i++) {
  var li = document.createElement("li");
  li.setAttribute("id", "photo" + (i + 1));

  var img = document.createElement("img");
  img.src = photos[i];
  img.alt = captions[i];

  var caption = document.createElement("div");
  caption.className = "caption";
  caption.textContent = captions[i];

  var desc = document.createElement("div");
  desc.className = "description";
  desc.textContent = descriptions[i];

  li.appendChild(img);
  li.appendChild(caption);
  li.appendChild(desc);

  gallery.appendChild(li);
}
