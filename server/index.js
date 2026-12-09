import express from 'express'
import cors from 'cors';


const app = express();

app.use(cors());

const PORT = 3000;



app.listen(PORT,()=>{
    console.log(`Server is live on port: ${PORT}`)
})

//#region //*============== Data =================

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



app.get("/api/projects",(req,res)=>{
    res.status(200).json({
        success:true,
        data:PROJECTS_DATA,
    })
})




export default app;