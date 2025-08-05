import PropTypes from "prop-types";

import cls from "./Field.module.css";

const FieldLayout = ({ field, handlerCell }) => (
	<div className={cls.gameBoard}>
		{field.map((item, index) => (
			<button
				key={index}
				className={cls.gameCell}
				data-cell={index}
				onClick={() => handlerCell(index)}
			>
				{item}
			</button>
		))}
	</div>
);

const Field = ({
	field,
	currentPlayer,
	setField,
	isGameEnded,
	setIsDraw,
	setCurrentPlayer,
	WIN_PATTERNS,
	setIsGameEnded,
	setCountDraw,
	setCountX,
	setCountO,
}) => {
	const handlerCell = (index) => {
		// Если игра закончена или поле занято - ничего не делаем
		if (isGameEnded || field[index]) {
			return;
		}

		// если поле пустое, то ставим крестик или нолик
		if (!field[index]) {
			// Обновляем поле
			const newField = [...field];
			newField[index] = currentPlayer;
			setField(newField);

			// Проверка на победу
			let isWin = false;
			for (const pattern of WIN_PATTERNS) {
				const [a, b, c] = pattern;
				if (
					newField[a] &&
					newField[a] === newField[b] &&
					newField[b] === newField[c]
				) {
					setIsGameEnded(true);
					isWin = true;

					currentPlayer === "X"
						? setCountX((prev) => prev + 1)
						: setCountO((prev) => prev + 1);
				}
			}

			// Если игра не закончена
			if (!isWin) {
				// Проверяем на ничью (все поля заполнены)
				if (newField.every((cell) => cell !== "")) {
					setIsDraw(true);
					setCountDraw((prev) => prev + 1);
				} else {
					// Меняем игрока только если игра продолжается
					setCurrentPlayer((prev) => (prev === "X" ? "O" : "X"));
				}
			}

			// проверка на победу
			// WIN_PATTERNS.map((item) => {
			// 	if (
			// 		currentFields[item[0]] !== "" &&
			// 		currentFields[item[0]] === currentFields[item[1]] &&
			// 		currentFields[item[0]] === currentFields[item[2]]
			// 	) {
			// 		console.log("win");
			// 		// setCurrentPlayer((prev) => {
			// 		// 	return prev === "X" ? "O" : "X";
			// 		// });
			// 		setIsGameEnded(true);
			// 	}
			// });
		}
	};

	return <FieldLayout field={field} handlerCell={handlerCell} />;
};

Field.PropTypes = {
	field: PropTypes.arrayOf(PropTypes.string).isRequired,
	setField: PropTypes.func.isRequired,
	currentPlayer: PropTypes.string.isRequired,
	isGameEnded: PropTypes.bool.isRequired,
	setIsGameEnded: PropTypes.func.isRequired,
	setIsDraw: PropTypes.func.isRequired,
	setCurrentPlayer: PropTypes.func.isRequired,
	WIN_PATTERNS: PropTypes.arrayOf(PropTypes.arrayOf(PropTypes.number)),
	setCountDraw: PropTypes.func.isRequired,
	setCountX: PropTypes.func.isRequired,
	setCountO: PropTypes.func.isRequired,
};

export default Field;
