import { useState } from "react";
import Field from "./components/Field/Field";
import Information from "./components/Information/Information";
import PropTypes from "prop-types";

import cls from "./app.module.css";

const AppLayout = ({
	field,
	setField,
	isDraw,
	setIsDraw,
	isGameEnded,
	currentPlayer,
	setCurrentPlayer,
	WIN_PATTERNS,
	setIsGameEnded,
	handlerRestartGame,
	setCountDraw,
	countDraw,
	setCountX,
	countX,
	setCountO,
	countO,
}) => {
	return (
		<div className={cls.gameContainer}>
			<h1 className={cls.gameTitle}>Крестики-Нолики</h1>
			<p className={cls.gameSubtitle}>Классическая игра 3×3</p>

			<Information
				isDraw={isDraw}
				isGameEnded={isGameEnded}
				currentPlayer={currentPlayer}
				countDraw={countDraw}
				countX={countX}
				countO={countO}
			/>
			<Field
				field={field}
				setField={setField}
				currentPlayer={currentPlayer}
				isGameEnded={isGameEnded}
				setIsDraw={setIsDraw}
				setCurrentPlayer={setCurrentPlayer}
				WIN_PATTERNS={WIN_PATTERNS}
				setIsGameEnded={setIsGameEnded}
				setCountDraw={setCountDraw}
				setCountX={setCountX}
				setCountO={setCountO}
			/>

			<button
				className={cls.restartButton}
				id="restart-button"
				onClick={handlerRestartGame}
			>
				🔄 Начать заново
			</button>
		</div>
	);
};

const App = () => {
	const WIN_PATTERNS = [
		[0, 1, 2],
		[3, 4, 5],
		[6, 7, 8], // Варианты побед по горизонтали
		[0, 3, 6],
		[1, 4, 7],
		[2, 5, 8], // Варианты побед по вертикали
		[0, 4, 8],
		[2, 4, 6], // Варианты побед по диагонали
	];

	const [field, setField] = useState(["", "", "", "", "", "", "", "", ""]);
	const [currentPlayer, setCurrentPlayer] = useState("X");
	const [isGameEnded, setIsGameEnded] = useState(false);
	const [isDraw, setIsDraw] = useState(false);

	const [countDraw, setCountDraw] = useState(0);
	const [countX, setCountX] = useState(0);
	const [countO, setCountO] = useState(0);

	const handlerRestartGame = () => {
		setCurrentPlayer("X");
		setField(["", "", "", "", "", "", "", "", ""]);
		setIsGameEnded(false);
	};

	return (
		<AppLayout
			field={field}
			setField={setField}
			isDraw={isDraw}
			setIsDraw={setIsDraw}
			isGameEnded={isGameEnded}
			currentPlayer={currentPlayer}
			setCurrentPlayer={setCurrentPlayer}
			WIN_PATTERNS={WIN_PATTERNS}
			setIsGameEnded={setIsGameEnded}
			handlerRestartGame={handlerRestartGame}
			setCountDraw={setCountDraw}
			countDraw={countDraw}
			setCountX={setCountX}
			countX={countX}
			setCountO={setCountO}
			countO={countO}
		/>
	);
};

AppLayout.PropTypes = {
	field: PropTypes.arrayOf(PropTypes.string).isRequired,
	setField: PropTypes.func.isRequired,
	isDraw: PropTypes.bool.isRequired,
	setIsDraw: PropTypes.func.isRequired,
	isGameEnded: PropTypes.bool.isRequired,
	currentPlayer: PropTypes.string.isRequired,
	setCurrentPlayer: PropTypes.func.isRequired,
	WIN_PATTERNS: PropTypes.arrayOf(PropTypes.arrayOf(PropTypes.number))
		.isRequired,
	setIsGameEnded: PropTypes.func.isRequired,
	handlerRestartGame: PropTypes.func.isRequired,
	setCountDraw: PropTypes.func.isRequired,
	countDraw: PropTypes.number.isRequired,
	setCountX: PropTypes.func.isRequired,
	countX: PropTypes.number.isRequired,
	setCountO: PropTypes.func.isRequired,
	countO: PropTypes.number.isRequired,
};

export default App;
