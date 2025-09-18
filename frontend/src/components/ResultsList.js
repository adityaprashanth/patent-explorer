import React from 'react';

import { BsCardText, BsFileEarmark, BsGeoAlt, BsCalendar, BsHash } from 'react-icons/bs';

const ResultsList = ({ patents }) => {
  return (
    <div className="results-container">
      {patents.map((patent, index) => (
        <div key={index} className="patent-card">
          <h3>{patent.TITLE_OF_INVENTION}</h3>
          <p><BsCardText /> <strong>Field:</strong> {patent.FIELD_OF_INVENTION}</p>
          <p><BsFileEarmark /> <strong>Publication ID:</strong> {patent.PUBLICATION_NUMBER}</p>
          {/* ADD THIS LINE BACK IN */}
          <p><BsHash /> <strong>Application Number:</strong> {patent.APPLICATION_NUMBER}</p>
          <p><BsGeoAlt /> <strong>Location:</strong> {patent.IPO_LOCATION}</p>
          <p><BsCalendar /> <strong>Date of Filing:</strong> {patent.DATE_OF_FILING}</p>
        </div>
      ))}
    </div>
  );
};

export default ResultsList;