import express from 'express'
import cors from 'cors';


const app = express();

app.use(express.json());
app.use(cors());

const PORT = 3000;



app.listen(PORT,()=>{
    console.log(`Server is live on port: ${PORT}`)
})

//#region //*============== Projects Data =================

const PROJECTS_DATA = [
    {
        id: 1,
        featured: false,
        tag: 'FULL STACK · INTERNSHIP',
        category: 'Full Stack',
        title: 'Ticket Management System',
        description:
        'Ticket management software built during my internship at Leaplooms Technologies, with REST APIs and automated testing.',
        tech: ['React', 'Node.js', 'REST APIs', 'Playwright'],
        liveUrl: 'https://support-complaint-ticket-system.vercel.app/',
        githubUrl: '#',
        screenshot: '/images/TicketsystemSupport.png', // Add imported image path when ready
    },
    {
        id: 2,
        featured: false,
        tag: 'ANDROID · FREELANCE',
        category: 'Android',
        title: 'SPPU Nation - Exam Papers',
        description:
        'Android apps for URSPLIT with Firebase and Google-based authentication.',
        tech: ['Java', 'Android', 'Firebase', 'Google Auth'],
        liveUrl: 'https://play.google.com/store/apps/details?id=com.sppunation.app',
        githubUrl: '#',
        screenshot: '/images/SPPU_NATION.png', // Add imported image path when ready
    },
    {
        id: 3,
        featured: false,
        tag: 'FRONTEND',
        category: 'Frontend',
        title: 'Portfolio Website',
        description:
        'This portfolio: responsive pages for About, Projects, Skills and Contact.',
        tech: ['React', 'Express', 'CSS'],
        liveUrl: 'https://portfolio-ashen-tau-62.vercel.app/',
        githubUrl: 'https://github.com/ChetanMhaske/portfolio',
        screenshot: '/images/Portfolio.png', // Add imported image path when ready
    },
    // {
    //     id: 4,
    //     featured: false,
    //     tag: '[CATEGORY]',
    //     category: '',
    //     title: '[Your Next Project]',
    //     description:
    //     '[Add a one-line summary of what it does and what you learned.]',
    //     tech: ['[Tech]', '[Tech]'],
    //     liveUrl: '#',
    //     githubUrl: '#',
    //     screenshot: '', // Add imported image path when ready
    // },
];




const MAIN_PROJECT_DATA = [
    {
        id: 1,
        featured: true,
        category: 'Full Stack',
        title: 'QuizNova',
        description:
        'A full-stack MERN quiz application with a responsive React interface, an Express and Node.js API, and MongoDB for data.',
        tech: ['React', 'Node.js', 'Express', 'MongoDB'],
        liveUrl: '#',
        githubUrl: '#',
        screenshot: '', // Add imported image path when ready
    },
];
//#endregion //*============== Data =================

//#region //*============== Skills Data =================
const SKILLS_DATA = [
  {
    id: 1,
    title: 'Frontend',
    description: 'Responsive, accessible interfaces built with React.',
    skills: ['HTML', 'CSS', 'JavaScript', 'React'],
  },
  {
    id: 2,
    title: 'Backend',
    description: 'APIs and authentication with Node and Express.',
    skills: ['Node.js', 'Express', 'REST APIs', 'Auth'],
  },
  {
    id: 3,
    title: 'Database',
    description: 'Data modelling, queries and storage.',
    skills: ['MongoDB'],
  },
  {
    id: 4,
    title: 'Android',
    description: 'Apps built in Java and published on Google Play.',
    skills: ['Java', 'Android', 'Firebase', 'Play Console'],
  },
  {
    id: 5,
    title: 'Tools & Testing',
    description: 'Version control, API testing and automated browser tests.',
    skills: ['Git', 'Postman', 'Playwright'],
  },
  {
    id: 6,
    title: 'Problem Solving',
    description: 'Data structures and algorithms practised on coding platforms.',
    skills: ['DSA', 'Java', 'JavaScript'],
  },
];
//#endregion //*============== Skills Data =================


//#region //*============== LEARNING DATA =================
const LEARNING = [
    "Express",
    "SQL/PostgreSQL",
    "MongoDB",
    "Node.js",
    "MVC Architecture"
]
//#endregion //*============== LEARNING DATA =================


//#region //*============== Contact Data =================
const CONTACT_DATA = [
  {
    id: 1,
    label: 'EMAIL',
    value: '[chetanmhaske451@email.com]',
    href: 'mailto:your@email.com',
  },
  {
    id: 2,
    label: 'LOCATION',
    value: 'Pune, India',
    href: null,
  },
  {
    id: 3,
    label: 'LINKEDIN',
    value: '[linkedin.com/in/chetan5]',
    href: 'https://www.linkedin.com/in/chetan5/',
  },
  {
    id: 4,
    label: 'GITHUB',
    value: '[github.com/ChetanMhaske]',
    href: 'https://github.com/ChetanMhaske',
  },
];
//#endregion //*============== Contact Data =================


//#region //*============== Projects.jsx =================
app.get("/api/projects",(req,res)=>{
    try{
        res.status(200).json({
            success:true,
            data:PROJECTS_DATA,
        })
    }catch(e){
        res.status(500).json({
            success:false,
            message:e.message
        })
    }
})
//#endregion //*============== Projects.jsx =================



//#region //*============== Skills.jsx =================
app.get("/api/skills",(req,res)=>{
    try{
        res.status(200).json({
            success:true,
            data:SKILLS_DATA
        })
    }catch(e){
        res.status(500).json({
            success:false,
            message:e.message,
        })
    }
})


app.get("/api/learning",(req,res)=>{
    try{
        res.status(200).json({
            success:true,
            data:LEARNING
        })
    }catch(e){
        res.status(500).json({
            success:false,
            message:e.message
        })
    }
})
//#endregion //*============== Skills.jsx =================



//#region //*============== Contact.jsx =================
app.get("/api/contact",(req,res)=>{
    try{
        return res.status(200).json({
            success:true,
            data:CONTACT_DATA,
        })
    }catch(e){
        return res.status(500).json({
            success:false,
            error: e.message
        })
    }
})
//#endregion //*============== Contact.jsx =================



//#region //*============== Send Email POST Request =================
app.post('/api/email',(req,res)=>{
    
    try{
        const {name,email,subject,msg} = req.body;
        console.log('Data Received From Client: ',{name,email,subject,msg})
        res.status(200).json({
            success:true,
            message:"Mail Sent Successfully!"
        })
    }catch(e){
        res.status(500).json({
            success:false,
            error:e.message
        })
    }
})
//#endregion //*============== Send Email POST Request =================


export default app;