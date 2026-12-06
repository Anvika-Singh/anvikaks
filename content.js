// Replace these sample entries and image paths with your own content.
window.archive = {
  socials: {Email:'', LinkedIn:'', Instagram:'', GitHub:''}, // e.g. 'mailto:you@example.com' or full profile URL
  currently: [ ['building','a robotics project'], ['reading','a book'], ['writing','a short story'], ['drawing','character studies'], ['playing','a new game'] ],
  updates: [ {date:'JAN 18',text:'Added a new piece to the art gallery.'}, {date:'JAN 12',text:'Project update: robotics experiments.'}, {date:'JAN 05',text:'A new piece of writing.'} ],
  projects: [
    {id:'code-example',title:'Software experiments',category:'Code',image:'assets/images/projects.webp',description:'A place for software, tools, and experiments.',body:['Replace this sample with your project overview, implementation details, and what you learned.'],links:[]},
    {id:'robotics-example',title:'Robotics & research',category:'Research / Robotics',image:'assets/images/hero.webp',description:'Exploring how machines interact with the world.',body:['Add your research question, approach, results, and media here.'],links:[]},
    {id:'clockwork-example',title:'A study in clockwork',category:'Clockwork',image:'assets/images/projects.webp',description:'An archive for future mechanical builds.',body:['Document sketches, prototypes, and mechanical designs here.'],links:[]},
    {id:'experiments-example',title:'Other curiosities',category:'Experiments',image:'assets/images/games.webp',description:'Small ideas, prototypes, and unfinished things.',body:['Add an experiment here.'],links:[]}
  ],
  art: [{id:'still-life',title:'Still life',category:'Art',image:'assets/images/art.webp',description:'Placeholder artwork. Replace with your own.',body:['Add your artwork caption, medium, and date.']}],
  writing: ['Creative','Poetry','Essay','Commentary'].map((category,i)=>({id:'writing-'+i,title:category+' — sample entry',category,image:'assets/images/cathedral.webp',description:'A placeholder for your next piece.',body:['Replace this sample text with your own writing.']}))
};
