/* Editable prototype exercise library, not personalised training advice. */
(function(root){
 const exercises=[
  {id:'warmup',name:'Easy warm-up',group:'Warm-up',equipment:'No equipment',pattern:'Preparation',sets:1,reps:'5 min',load:'Comfortable pace',rest:0,cue:'Use the warm-up agreed with your trainer. Check how you feel before starting.'},
  {id:'db-press',name:'Seated dumbbell press',group:'Main work',equipment:'Dumbbells',pattern:'Push',sets:3,reps:'8–10',load:'PT to confirm',rest:90,cue:'Use the range and load agreed with your trainer. Keep each repetition controlled.'},
  {id:'row',name:'Seated cable row',group:'Main work',equipment:'Cable machine',pattern:'Pull',sets:3,reps:'10–12',load:'PT to confirm',rest:75,cue:'Keep the movement controlled and avoid rushing the return.'},
  {id:'floor-press',name:'Dumbbell floor press',group:'Main work',equipment:'Dumbbells',pattern:'Push',sets:3,reps:'8–10',load:'PT to confirm',rest:90,cue:'Follow the setup demonstrated by your trainer.'},
  {id:'band-row',name:'Resistance band row',group:'Main work',equipment:'Resistance band',pattern:'Pull',sets:3,reps:'10–12',load:'PT to confirm',rest:60,cue:'Check the band and anchor before starting. Use a controlled tempo.'},
  {id:'squat',name:'Goblet squat',group:'Main work',equipment:'Dumbbells',pattern:'Squat',sets:3,reps:'8–10',load:'PT to confirm',rest:90,cue:'Follow your individually agreed depth and setup.'},
  {id:'hinge',name:'Dumbbell Romanian deadlift',group:'Main work',equipment:'Dumbbells',pattern:'Hinge',sets:3,reps:'8–10',load:'PT to confirm',rest:90,cue:'Use the technique and range agreed during coaching.'},
  {id:'curl',name:'Dumbbell biceps curl',group:'Main work',equipment:'Dumbbells',pattern:'Pull',sets:2,reps:'10–12',load:'PT to confirm',rest:60,cue:'Keep the movement controlled. Record the load used.'},
  {id:'walk',name:'Easy walk',group:'Cool-down',equipment:'No equipment',pattern:'Recovery',sets:1,reps:'5 min',load:'Comfortable pace',rest:0,cue:'Finish at a comfortable pace and record how the session felt.'},
  {id:'mobility',name:'Agreed mobility routine',group:'Cool-down',equipment:'No equipment',pattern:'Recovery',sets:1,reps:'5 min',load:'As agreed',rest:0,cue:'Only use the mobility movements agreed with your trainer.'}
 ];
 root.ShiftSessionLibrary={exercises,templates:[
  {id:'upper',name:'Upper-body foundations',goal:'Practise consistent upper-body technique',duration:40,equipment:'Dumbbells and cable machine',items:['warmup','db-press','row','curl','walk']},
  {id:'home',name:'Home strength',goal:'Build a repeatable home routine',duration:30,equipment:'Dumbbells and resistance band',items:['warmup','floor-press','band-row','mobility']},
  {id:'blank',name:'Blank session',goal:'',duration:45,equipment:'',items:[]}
 ]};
})(window);
