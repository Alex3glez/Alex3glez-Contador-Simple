import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClock } from "@fortawesome/free-regular-svg-icons";

const SecondsCounter = ({ secs }) => {

    

    const splitSecs= secs.toString().split("").reverse();

    const digit1= parseInt(splitSecs[0]);
    const digit2= parseInt(splitSecs[1]) || 0;
    const digit3= parseInt(splitSecs[2]) || 0;
    const digit4= parseInt(splitSecs[3]) || 0;



  return (
    <div className="container bg-secondary w-25 d-flex rounded">
      <div className="ratio ratio-1x1 bg-dark w-25 m-1 rounded text-light">
        <FontAwesomeIcon
          icon={faClock}
        />
      </div>
      <div className="ratio ratio-1x1 bg-dark w-25 m-1 rounded text-light fs-1 fw-bold d-flex justify-content-center alighn-items-center">{digit4}</div>
      <div className="ratio ratio-1x1 bg-dark w-25 m-1 rounded text-light fs-1 fw-bold d-flex justify-content-center alighn-items-center">{digit3}</div>
      <div className="ratio ratio-1x1 bg-dark w-25 m-1 rounded text-light fs-1 fw-bold d-flex justify-content-center alighn-items-center">{digit2}</div>
      <div className="ratio ratio-1x1 bg-dark w-25 m-1 rounded text-light fs-1 fw-bold d-flex justify-content-center alighn-items-center">{digit1}</div>
    </div>
  );
};

export default SecondsCounter;