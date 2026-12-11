/*
  OTHER WORK GALLERIES
  ====================
  This is the only file you need to edit to add pictures to "Other work".

  For each picture, add one line inside "items":
    { img: "images/my-picture.jpg", title: "Name of the work", text: "Year · a short line", link: "https://youtube.com/..." },

  - img:   the picture's file name in the images folder. Leave it "" to show an empty box.
  - title: shown under the picture.
  - text:  a short extra line (optional).
  - link:  a YouTube, Vimeo or Instagram link (optional). If you add one, the picture shows a play button and opens the video.

  The first picture in each list is also the cover of its tile on the home page.
*/
window.GALLERY = {
  stopmotion: {
    title: "Animations",
    intro: "Stop-motion and short films I animated,scripted, directed and edited.",
    items: [
      { img: "images/Rojo.png", title: "Ojala sólo fuera un sueño", text: "2021 · Short film", link: "https://www.youtube.com/watch?v=ZxnDwT7UDhA" },
      { img: "images/Barba.png", title: "Cuarentena", text: "2020 · Short film", link: "https://youtu.be/W_I2qDEvgvs?si=PSqF18BmVD55b-Sh" },
      { img: "images/NotYet.png", title: "Not Yet", text: "2018 · Short film", link: "https://www.facebook.com/reel/448867572254173" },
      { img: "images/Rio.png", title: "Rio Azul", text: "2018 · Advertisement", link: "https://youtu.be/yOkUzW1PKOU" },
      { img: "images/Cancer.png", title: "Cancer de piel", text: "2018 · Skin cancer campaign", link: "https://youtu.be/7k4KRVT_kmE" },
      { img: "images/Bob.png", title: "Mezcla perfecta", text: "2018 · animation test", link: "https://youtu.be/KDVInbRXQ8w" }
    ]
  },
  
  covers: {
    title: "Book covers",
    intro: "Freelance cover design.",
    items: [
      { img: "images/Cover1.png", title: "From clinic to living room: Wearable sensors for home-based upper extremity stroke rehabilitation", text: "Nienja Langerak · Thesis" },
      { img: "images/Cover2.png", title: "Standing for the pelvic floor. From anatomy to function in pelvic organ prolapse", text: "Irina de Alba Álvarez · Thesis"}
    ]
  },
  logos: {
    title: "Logos",
    intro: "Freelance identity design.",
    items: [
      { img: "images/Queso.jpg", title: "Satebushi", text: "Cheese products"},
      { img: "images/Estudio.jpg", title: "Estudio 651", text: "Filmmaking studio" }
    ]
  }
};
