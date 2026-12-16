import React from 'react';

// Original RawYogaOlivia mark from the site's introduction.
const markPath = 'm259 8 21-4 18 10 5 20-10 21-22 14-22-5-8-22 5-20zM77 128 93 98l35-22 47-8 39 5 45 21 24 30 7 28-14 25-43 27 66 6 65 21 47 28 16 24-2 17-70-2 11-18-73-9-64-18-46-27-13-24 28-32 31-20-45-18-45-4zM139 135l-11 45-16 46-4 33-27 19-64 4-6-9 24-21 6-37 28-42 34-28z';

export default function RawYogaCover() {
  return <span className="rawyoga-cover" role="img" aria-label="RawYogaOlivia introduction with the yoga symbol and name">
    <img src="/images/covers/rawyogaolivia-intro.jpg" alt="" draggable="false" />
    <span className="rawyoga-cover-name" aria-hidden="true">RAWYOGAOLIVIA</span>
    <svg className="rawyoga-cover-mark" viewBox="0 0 450 310" aria-hidden="true">
      <path d={markPath} />
    </svg>
  </span>;
}
