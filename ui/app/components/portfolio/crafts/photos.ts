/* The photographs the Carousel and Folder demos hold, from Unsplash
   (Unsplash licence), saved here at the size each demo draws them: the
   carousel's at twice its 136px tile, the folder's at 110px. Served from
   this site rather than images.unsplash.com, so the carousel's focused
   photo, its page's largest paint, costs no second connection on a slow
   phone. The files are Unsplash's own q=80 renditions, unchanged. */
export const PHOTOS = [1, 2, 3].map(n => `/portfolio/photos/carousel-${n}.jpg`);
export const FOLDER_PHOTOS = [1, 2, 3].map(n => `/portfolio/photos/folder-${n}.jpg`);
