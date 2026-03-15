const { getData } = require("./match_json.js");
getData().then(getCleanData)

function getCleanData(data){
    // console.log(data);
    const insights=generateAdvancedInsights(data);
    // insight=JSON.stringify(insights,null,2);
    // console.log(insights);
    return insights
    
}

function generateAdvancedInsights(input) {

  const analysis = input.data.getGameDetailedAnalysis;
  const game = analysis.game;
  const questions = analysis.questions;
//   console.log(questions);
  
  const leaderboard = game.leaderBoard;

  const players = {};
  const operationStats = {};
  const questionDetails = [];

  function avg(arr){
    return arr.reduce((a,b)=>a+b,0)/arr.length;
  }

  function median(arr){
    const sorted=[...arr].sort((a,b)=>a-b);
    const mid=Math.floor(sorted.length/2);
    return sorted.length%2!==0
      ? sorted[mid]
      : (sorted[mid-1]+sorted[mid])/2;
  }

  function std(arr){
    const m=avg(arr);
    return Math.sqrt(avg(arr.map(x=>(x-m)**2)));
  }

  leaderboard.forEach(p=>{
    players[p.userId]={
      times:[],
      global:[],
      ops:{}
    };
  });

  questions.forEach(q=>{
    // console.log('The question start: ');
    // console.log(q);
    // console.log('The question end: ');
    
    const expression=q.question.expression.join(" ");
    const type=q.question.presetIdentifier.split("_")[0];

    const record={
      expression,
      type,
      playerTimes:{},
      globalAvg:q.globalAvgTime
    };

    q.avgTimes.forEach(t=>{

      const uid=t.userId;

      players[uid].times.push(t.questionAvgTime);
      players[uid].global.push(q.globalAvgTime);

      if(!players[uid].ops[type]) players[uid].ops[type]=[];

      players[uid].ops[type].push(t.questionAvgTime);

      record.playerTimes[uid]=t.questionAvgTime;
    });

    const entries=Object.entries(record.playerTimes);

    if(entries.length>1){
      const fastest=entries.sort((a,b)=>a[1]-b[1])[0][0];
      record.fasterPlayer=fastest;
    }

    const diffRatio=avg(entries.map(e=>e[1]))/q.globalAvgTime;

    if(diffRatio<0.7) record.difficulty="EASY";
    else if(diffRatio<1.2) record.difficulty="MEDIUM";
    else record.difficulty="HARD";

    questionDetails.push(record);

  });

  const playerInsights={};

  for(const uid in players){

    const p=players[uid];

    const avgTime=avg(p.times);
    const medTime=median(p.times);
    const consistency=std(p.times);

    let fasterCount=0;

    p.times.forEach((t,i)=>{
      if(t<p.global[i]) fasterCount++;
    });

    const fasterPercent=(fasterCount/p.times.length)*100;

    const opAvg={};

    for(const op in p.ops){
      opAvg[op]=avg(p.ops[op]);
    }

    let strongest=null;
    let weakest=null;

    let best=Infinity;
    let worst=-Infinity;

    for(const op in opAvg){
      if(opAvg[op]<best){
        best=opAvg[op];
        strongest=op;
      }
      if(opAvg[op]>worst){
        worst=opAvg[op];
        weakest=op;
      }
    }

    const firstHalf=avg(p.times.slice(0,10));
    const lastHalf=avg(p.times.slice(-10));

    playerInsights[uid]={
      avgResponseTime:Math.round(avgTime),
      medianResponseTime:Math.round(medTime),
      consistency:Math.round(consistency),
      fasterThanGlobalPercent:Math.round(fasterPercent),
      strongestOperation:strongest,
      weakestOperation:weakest,
      clutchPerformance:{
        last10Avg:Math.round(lastHalf),
        improvementPercent:Math.round(((firstHalf-lastHalf)/firstHalf)*100)
      }
    };
  }

  const winner=leaderboard.find(p=>p.rank===1);
  const loser=leaderboard.find(p=>p.rank===2);

  return {
    gameSummary:{
      gameId:game._id,
      mode:game.gameMode,
      category:game.gameCategory,
      durationSeconds:(new Date(game.endTime)-new Date(game.startTime))/1000,
      totalQuestions:questionDetails.length,
      winner:winner.userId,
      loser:loser.userId,
      score:`${winner.correct} - ${loser.correct}`
    },
    players:playerInsights,
    questions:questionDetails
  };

}

module.exports={getCleanData}