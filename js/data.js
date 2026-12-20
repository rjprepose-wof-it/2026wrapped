/**
 * 2026 WRAPPED - edit here.
 * Photos are listed per month (file names inside photos/<folder>/).
 * Add a photo: copy the file into its folder, then add its file name to that month's `photos`.
 * `contain` = photos that should be shown whole instead of cropped (e.g. slides with text).
 */
window.WRAPPED = {
  site: {
    title: '2026 Wrapped',
    subtitle: 'My personal year in review - the annual report nobody asked for',
    author: 'Renz',
    barkada: 'Barkada Edition'
  },
  months: [
    { folder: '01-jan', abbr: 'JAN', name: 'January', color: '#FF4D94',
      photos: ['01-jan-1.jpg', '01-jan-2.jpg', '01-jan-3.jpg'] },
    { folder: '02-feb', abbr: 'FEB', name: 'February', color: '#C8F135',
      photos: ['02-feb-1.jpg', '02-feb-2.jpg', '02-feb-3.jpg'] },
    { folder: '03-mar', abbr: 'MAR', name: 'March', color: '#FF9F45',
      photos: ['03-mar-1.jpg'] },
    { folder: '04-apr', abbr: 'APR', name: 'April', color: '#B69CFF',
      photos: ['04-apr-1.jpg', '04-apr-2.jpg'] },
    { folder: '05-may', abbr: 'MAY', name: 'May', color: '#38E0E0',
      photos: ['05-may-1.jpg', '05-may-2.jpg'] },
    { folder: '06-jun', abbr: 'JUN', name: 'June', color: '#FFD84D',
      photos: ['06-jun-1.jpg', '06-jun-2.jpg'] },
    { folder: '07-jul', abbr: 'JUL', name: 'July', color: '#FF4D94',
      photos: ['07-jul-1.jpg'] },
    { folder: '08-aug', abbr: 'AUG', name: 'August', color: '#C8F135',
      photos: ['08-aug-1.jpg', '08-aug-2.jpg', '08-aug-3.jpg', '08-aug-4.jpg'] },
    { folder: '09-sep', abbr: 'SEP', name: 'September', color: '#FF9F45',
      photos: ['09-sep-1.jpg', '09-sep-2.jpg', '09-sep-3.jpg'] },
    { folder: '10-oct', abbr: 'OCT', name: 'October', color: '#B69CFF',
      photos: ['10-oct-1.jpg', '10-oct-2.jpg', '10-oct-3.jpg'] },
    { folder: '11-nov', abbr: 'NOV', name: 'November', color: '#38E0E0',
      photos: ['11-nov-1.jpg', '11-nov-2.jpg', '11-nov-3.jpg', '11-nov-4.jpg', '11-nov-5.jpg', '11-nov-6.jpg', '11-nov-7.jpg'] },
    { folder: '12-dec', abbr: 'DEC', name: 'December', color: '#FFD84D',
      photos: ['12-dec-1.jpg', '12-dec-2.jpg'] }
  ],
  contain: ['11-nov-2.jpg']
};
