import PropTypes from "prop-types";

import cls from "./Information.module.css";

const InformationLayout = ({
	isDraw,
	isGameEnded,
	currentPlayer,
	countDraw,
	countX,
	countO,
}) => (
	<>
		<div className={cls.scoreBoard}>
			<div className={cls.scoreItem}>
				<div className={cls.scoreLabel}>Крестики</div>
				<div className={[cls.scoreValue, cls.scoreX].join(" ")}>
					{countX}
				</div>
			</div>
			<div className={cls.scoreItem}>
				<div className={cls.scoreLabel}>Ничья</div>
				<div className={[cls.scoreValue, cls.scoreDraw].join(" ")}>
					{countDraw}
				</div>
			</div>
			<div className={cls.scoreItem}>
				<div className={cls.scoreLabel}>Нолики</div>
				<div className={[cls.scoreValue, cls.scoreO].join(" ")}>
					{countO}
				</div>
			</div>
		</div>
		<div className={cls.gameStatus}>
			{isDraw && "Ничья"}
			{!isDraw && isGameEnded && `Победа: ${currentPlayer}`}
			{!isDraw && !isGameEnded && `Ходит: ${currentPlayer}`}
		</div>
	</>
);

const Information = ({
	isDraw,
	isGameEnded,
	currentPlayer,
	countDraw,
	countX,
	countO,
}) => {
	return (
		<InformationLayout
			isDraw={isDraw}
			isGameEnded={isGameEnded}
			currentPlayer={currentPlayer}
			countDraw={countDraw}
			countX={countX}
			countO={countO}
		/>
	);
};

Information.PropTypes = {
	isDraw: PropTypes.bool.isRequired,
	isGameEnded: PropTypes.bool.isRequired,
	currentPlayer: PropTypes.string.isRequired,
	countDraw: PropTypes.number.isRequired,
	countX: PropTypes.number.isRequired,
	countO: PropTypes.number.isRequired,
};

export default Information;
