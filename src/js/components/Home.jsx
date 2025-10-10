import React, { useEffect, useState } from "react";

import SecondsCounter from "./SecondsCounter";

//create your first component
const Home = () => {
	const [segundos, setSegundos] = useState(0)
	const [intervalId, setIntervalId] = useState()
	const [inputData, setInputData] = useState()

	useEffect(() => {
		const idIntervalo= funcIntervalo();
		return () => clearInterval(idIntervalo)
	}, [])


	const funcIntervalo = () => {
		clearInterval(intervalId);
		const intervalo = setInterval(() => {
			setSegundos(prevSegundos => prevSegundos + 1)
		}, 1000);
		setIntervalId(intervalo)

		return intervalo;
	}

	const cuentaAtras= ()=>{
		clearInterval(intervalId);
		setSegundos(inputData);
		const intervalo = setInterval(() => {
			setSegundos(prevSegundos =>{
				if (prevSegundos==0) {
				clearInterval(intervalo);
				alert("!TimeOut¡");
				setSegundos(0)
			} else return (prevSegundos - 1)})
			
		}, 1000);
		setIntervalId(intervalo)
	}

	const timer= ()=>{
		clearInterval(intervalId);
		setSegundos(0);
		const intervalo = setInterval(() => {
			setSegundos(prevSegundos =>{
				if (prevSegundos==inputData) {
				clearInterval(intervalo);
				alert("!Its time¡");
				setSegundos(0)
			} else return (prevSegundos + 1)})
			
		}, 1000);
		setIntervalId(intervalo)
	}



	return (

		<div className="w-100 m-auto">

			<SecondsCounter secs={segundos} />
			<div className="d-flex justify-content-center gap-2 mb-2 mt-2">
				<button className="rounded" onClick={() => clearInterval(intervalId)}>Pause</button>
				<button className="rounded" onClick={funcIntervalo}>Resume</button>
				<button className="rounded" onClick={() => setSegundos(0)}>Reset</button>
			</div>
			<div className="d-flex justify-content-center gap-2 mb-2">
				<label className="rounded" htmlFor="regresiva">Countdown</label>
				<input placeholder="Set a time in seconds" onChange={e=>e.target.value && e.target.value<=0? alert("Set a number higher than 0") : setInputData(parseInt(e.target.value))} className="rounded" id="regresiva" type="number" />
				<button onClick={cuentaAtras} className="rounded">Start</button>
			</div>
			<div className="d-flex justify-content-center gap-2 mb-2">
				<label className="rounded" htmlFor="temporizador">Timer</label>
				<input placeholder="Set a time in seconds" onChange={e=>e.target.value && e.target.value<=0? alert("Set a number higher than 0") : setInputData(parseInt(e.target.value))} className="rounded" id="temporizador" type="number" />
				<button onClick={timer} className="rounded">Start</button>
			</div>

		</div>
	);
};

export default Home;