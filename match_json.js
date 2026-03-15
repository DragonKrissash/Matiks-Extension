const url = "https://server.matiks.com/api";

const headers = {
  "content-type": "application/json",
  "authorization": "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJhdWQiOiJ1c2VyIiwiZXhwIjoxODA1MDA0MzY5LCJpYXQiOjE3NzM0NjgzNjksImlkIjoiNjg2NjMwYTdkNGZjYTQ0ZDc5NjAyMzI5IiwianRpIjoiZTg1YTFjOTdiZTgxYmYwNTRkMDZhOWEzYjU1MzIwMDIifQ.PnPikIMYVYMIY6YM-KcdV_uE4PBs174PX2fZQ19mEVg"
};

const payload = {"operationName":"GetGameDetailedAnalysis","variables":{"gameId":"69b5915299910d24c80c53a3"},"query":"fragment CoreGameFields on Game {\n  _id\n  players {\n    userId\n    rating\n    statikCoins\n    status\n    timeLeft\n    playerGameStatus\n    __typename\n  }\n  gameStatus\n  gameMode\n  gameCategory\n  rematchRequestedBy\n  gameType\n  gameMechanics\n  createdBy\n  config {\n    timeLimit\n    numPlayers\n    isRated\n    maxTimePerQuestion\n    categorySpecificConfig {\n      category\n      blitz {\n        timeLimit\n        __typename\n      }\n      classical {\n        timeLimit\n        __typename\n      }\n      memory {\n        timeLimit\n        __typename\n      }\n      puzzle {\n        timeLimit\n        __typename\n      }\n      __typename\n    }\n    gameTypeSpecificConfig {\n      type\n      __typename\n    }\n    modeSpecificConfig {\n      mode\n      onlineChallenge {\n        numPlayers\n        __typename\n      }\n      onlineSearch {\n        numPlayers\n        __typename\n      }\n      groupPlay {\n        difficultyLevel\n        maxPlayers\n        numPlayers\n        maxTimePerQuestion\n        maxGapBwGame\n        numOfQuestions\n        maxGapBwQuestions\n        questionTags\n        minPlayers\n        __typename\n      }\n      practice {\n        numPlayers\n        __typename\n      }\n      playViaLink {\n        numPlayers\n        __typename\n      }\n      asyncChallenge {\n        numPlayers\n        playersStartTime {\n          startTime\n          userId\n          __typename\n        }\n        __typename\n      }\n      __typename\n    }\n    mechanicsSpecificConfig {\n      mechanics\n      timeBank {\n        increaseDuration\n        deductionDuration\n        __typename\n      }\n      __typename\n    }\n    __typename\n  }\n  minifiedQuestions\n  encryptedQuestions\n  leaderBoard {\n    userId\n    correct\n    incorrect\n    incorrectAttempts\n    totalPoints\n    ratingChange\n    statikCoinsEarned\n    earnedXPInfo {\n      xpEarned\n      xpBoosterInfo {\n        multiplier\n        __typename\n      }\n      __typename\n    }\n    rank\n    __typename\n  }\n  startTime\n  endTime\n  seriesId\n  showdownId\n  showdownGameConfig {\n    isRoundEnded\n    hasOpponentNotShown\n    nextGameId\n    round\n    nextGameStartsAt\n    totalGamesPlayed\n    showdownGamePlayer {\n      isTie\n      isWinner\n      userId\n      wins\n      score\n      __typename\n    }\n    numOfGames\n    __typename\n  }\n  additional {\n    currentQuestionId\n    modeSpecificAdditionalInfo {\n      mode\n      groupPlay {\n        gameResponse\n        __typename\n      }\n      __typename\n    }\n    roomCodeTTL\n    __typename\n  }\n  roomCode\n  createdAt\n  __typename\n}\n\nquery GetGameDetailedAnalysis($gameId: ID) {\n  getGameDetailedAnalysis(gameId: $gameId) {\n    game {\n      ...CoreGameFields\n      __typename\n    }\n    questions {\n      question {\n        presetIdentifier\n        expression\n        __typename\n      }\n      avgTimes {\n        userId\n        questionAvgTime\n        presetAvgTime\n        presetBestTime\n        __typename\n      }\n      globalAvgTime\n      globalBestTime\n      __typename\n    }\n    __typename\n  }\n}"}
const fs=require('fs')


async function getData() {
  const response = await fetch(url, {
    method: "POST",
    headers: headers,
    body: JSON.stringify(payload)
  });

  const data = await response.json();
  // console.log(data);
  
  fs.writeFileSync('./data.json',JSON.stringify(data,null,2));
  return data;
}
getData();
module.exports={getData}