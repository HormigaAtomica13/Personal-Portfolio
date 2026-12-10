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
    title: "Films and filmmaking",
    intro: "Stop-motion and short films I animated, directed and edited.",
    items: [
      { img: "", title: "Film title", text: "Year · stop-motion short", link: "VIDEO_LINK" },
      { img: "", title: "Film title", text: "Year · short film", link: "VIDEO_LINK" },
      { img: "", title: "Film title", text: "Year · animation test", link: "" }
    ]
  },
  miniatures: {
    title: "Miniatures and sets",
    intro: "Hand-built worlds, props and puppets for stop-motion.",
    items: [
      { img: "", title: "Set or miniature", text: "Made for: film title", link: "" },
      { img: "", title: "Puppet or prop", text: "Made for: film title", link: "" },
      { img: "", title: "Work in progress", text: "Behind the scenes", link: "" }
    ]
  },
  covers: {
    title: "Book covers",
    intro: "Freelance cover design.",
    items: [
      { img: "", title: "Book title", text: "Author · publisher", link: "" },
      { img: "", title: "Book title", text: "Author · publisher", link: "" }
    ]
  },
  logos: {
    title: "Logos",
    intro: "Freelance identity design.",
    items: [
      { img: "", title: "Brand name", text: "What the brand does", link: "" },
      { img: "", title: "Brand name", text: "What the brand does", link: "" }
    ]
  }
};
