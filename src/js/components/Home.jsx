import React, { useEffect, useState } from "react";

//include images into your bundle
import rigoImage from "../../img/rigo-baby.jpg";
import SecondsCounter from "./SecondsCounter";

//create your first component
const Home = () => {
	const [segundos,setSegundos]= useState(0)


	
	
useEffect(()=>{setInterval(() => {
		setSegundos( (sec)=> sec+1 )
		console.log(segundos)
	}, 1000);}, [])
	return (
		<SecondsCounter secs={segundos} />
	);
};

export default Home;