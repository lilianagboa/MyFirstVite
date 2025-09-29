// Monitor the state of the game, distinguishing between active play and the end of the game. Conclude the game with a status of win, loss, or draw, determined by comparing health points.
import React from 'react';

function GameStatus ({playerHealth = 100, enemyHealth = 100}) {
    let statusMessage = "Initiate Combat.";

    if (playerHealth <= 0 && enemyHealth <= 0) {
        statusMessage = "It's a Draw!";
    } else if (playerHealth <= 0) {
        statusMessage = "YOU LOSE!";
    } else if (enemyHealth <= 0) {
        statusMessage = "YOU WIN!";
    }

    return (
        <div>
            <h3 className='game-status'> {statusMessage} </h3>
        </div>
    )

}

export default GameStatus;