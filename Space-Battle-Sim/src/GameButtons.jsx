// Display a "Fire" button for players to use during the game. Replace it with a "Restart" button once the game concludes.

// With each press of the "Fire" button:
//     - Determine random damage amounts for both the player and the enemy, sticking to a range provided via props. Ensure these props have default values.
//     - Deduct the appropriate damage from each party's health.
//     - Check if this round of attacks ends the game, either by reducing one party's health to 0 or both, and then update the game's status accordingly (win, loss, or draw).
import {useState} from 'react';
import getRandomDamage from './RandomPlayerDamage';
import GameStatus from './GameStatus';
import './Buttons.css';

function Fire ({playerMin = 0, playerMax = 100, enemyMin = 0, enemyMax = 100, playerStartHealth = 100,
    enemyStartHealth = 100}) { 
    // const playerDamage = getRandomDamage(playerMin, playerMax);
    // const enemyDamage = getRandomDamage(enemyMin, enemyMax);
    const [playerHealth, setPlayerHealth] = useState(playerStartHealth);
    const [enemyHealth, setEnemyHealth] = useState(enemyStartHealth);
    const [gameOver, setGameOver] = useState(false);


    const battle = () => {
        const playerDamage = getRandomDamage(playerMin, playerMax);
        const enemyDamage = getRandomDamage(enemyMin, enemyMax);
        setEnemyHealth(prev => {
            const newHealth = Math.max(prev - playerDamage, 0);
            if (newHealth === 0) setGameOver(true);
            return newHealth;
          });
      
          setPlayerHealth(prev => {
            const newHealth = Math.max(prev - enemyDamage, 0);
            if (newHealth === 0) setGameOver(true);
            return newHealth;
          });
     };
     const restart = () => {
        setPlayerHealth(playerStartHealth);
        setEnemyHealth(enemyStartHealth);
        setGameOver(false);
      };
      
      return (
        <>
          <GameStatus playerHealth={playerHealth} enemyHealth={enemyHealth} />
      
          <h3 className="player-health"> Player Health: {playerHealth} </h3> 
          <h3 className="enemy-health"> Enemy Health: {enemyHealth} </h3>
      
          {gameOver ? (
            <button className="restart-button" onClick={restart}>
              Restart Battle
            </button>
          ) : (
        <button className='fire-button' onClick={battle}> FIRE </button>
        )}
    </>
    );
}

export default Fire;