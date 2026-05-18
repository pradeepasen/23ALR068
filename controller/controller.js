const optimizeTasks = async(req,res)=>{

try{

const tasks=req.body.tasks;

const availableHours=
req.body.availableHours;

const n=tasks.length;

let dp=Array(n+1)
.fill()
.map(()=>Array(
availableHours+1
).fill(0));


for(let i=1;i<=n;i++){

for(
let h=0;
h<=availableHours;
h++
){

if(
tasks[i-1].hours<=h
){

dp[i][h]=Math.max(

tasks[i-1].importance +

dp[
i-1
][
h-tasks[i-1].hours
],

dp[i-1][h]

);

}
else{

dp[i][h]=
dp[i-1][h];

}

}

}

res.json({

maxImportance:
dp[n][availableHours]

});

}
catch(err){

res.status(500).json({
message:err.message
});

}

}

module.exports={
optimizeTasks
};