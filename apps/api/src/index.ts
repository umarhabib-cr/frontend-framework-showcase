import express from 'express';
import cors from 'cors';
import { randomUUID } from 'node:crypto';
import type { CreateProjectInput, Project } from '@showcase/contracts';
const app=express(); const port=Number(process.env.PORT??4000);
app.use(cors({origin:true})); app.use(express.json({limit:'32kb'}));
let projects:Project[]=[
{id:'prj-101',name:'Customer portal redesign',description:'Refresh the customer workspace and improve onboarding.',status:'In progress',priority:'High',owner:'Olivia Chen',dueDate:'2026-12-28',createdAt:'2026-12-02T09:00:00.000Z'},
{id:'prj-102',name:'Analytics foundation',description:'Create a reliable reporting layer for product metrics.',status:'Planning',priority:'Medium',owner:'Noah Williams',dueDate:'2027-01-12',createdAt:'2026-12-04T09:00:00.000Z'},
{id:'prj-103',name:'Design system v2',description:'Standardise components, tokens and accessibility patterns.',status:'Completed',priority:'Low',owner:'Ava Patel',dueDate:'2026-12-10',createdAt:'2026-11-20T09:00:00.000Z'},
{id:'prj-104',name:'API observability',description:'Add service health visibility and actionable alerts.',status:'In progress',priority:'High',owner:'Liam Garcia',dueDate:'2027-01-05',createdAt:'2026-12-07T09:00:00.000Z'}];
const statuses=['Planning','In progress','Completed']; const priorities=['Low','Medium','High'];
app.get('/api/health',(_req,res)=>res.json({status:'ok',service:'framework-showcase-api',timestamp:new Date().toISOString()}));
app.get('/api/stats',(_req,res)=>res.json({data:{total:projects.length,inProgress:projects.filter(p=>p.status==='In progress').length,completed:projects.filter(p=>p.status==='Completed').length,planning:projects.filter(p=>p.status==='Planning').length}}));
app.get('/api/projects',(req,res)=>{const q=String(req.query.search??'').toLowerCase();const status=String(req.query.status??'');const data=projects.filter(p=>(!q||[p.name,p.owner,p.description].join(' ').toLowerCase().includes(q))&&(!status||p.status===status));res.json({data});});
app.post('/api/projects',(req,res)=>{const body=req.body as Partial<CreateProjectInput>;if(typeof body.name!=='string'||body.name.trim().length<3||typeof body.owner!=='string'||!body.owner.trim()||typeof body.dueDate!=='string'||!/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(body.dueDate)||!statuses.includes(body.status??'')||!priorities.includes(body.priority??'')){res.status(400).json({message:'Invalid project input. Check name, owner, date, status and priority.'});return}const item:Project={id:`prj-${randomUUID().slice(0,8)}`,name:body.name.trim(),description:typeof body.description==='string'?body.description.trim():'',status:body.status!,priority:body.priority!,owner:body.owner.trim(),dueDate:body.dueDate,createdAt:new Date().toISOString()};projects=[item,...projects];res.status(201).json({data:item});});
app.patch('/api/projects/:id/status',(req,res)=>{const status=req.body?.status as string;if(!statuses.includes(status)){res.status(400).json({message:'Invalid project status.'});return}const index=projects.findIndex(p=>p.id===req.params.id);if(index<0){res.status(404).json({message:'Project not found.'});return}projects[index]={...projects[index],status:status as Project['status']};res.json({data:projects[index]});});
app.delete('/api/projects/:id',(req,res)=>{const before=projects.length;projects=projects.filter(p=>p.id!==req.params.id);if(before===projects.length){res.status(404).json({message:'Project not found.'});return}res.status(204).send();});
app.use((err:unknown,_req:express.Request,res:express.Response,_next:express.NextFunction)=>{console.error(err);res.status(500).json({message:'Unexpected server error.'});});
app.listen(port,()=>console.log(`Framework Showcase API listening on http://localhost:${port}`));