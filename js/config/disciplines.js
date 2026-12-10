/** Registro curricular da Fase 2C. Planejado não significa publicado. */
const entry=(id,label,areas,modules,ready=false)=>Object.freeze({id,label,areas:Object.freeze(areas),modules,ready});
export const DISCIPLINES=Object.freeze([
 entry('adm','Administração e Direito Administrativo',['ADM','AP','DA'],27,true),
 entry('pt','Português e Redação Oficial',['POR','RED'],27),
 entry('mat','Matemática e Raciocínio Lógico',['MAT','RAC'],38),
 entry('inf','Informática',['INFO','INF'],26),
 entry('const','Direito Constitucional',['CONST'],23)
]);
export const DEFAULT_CONTEXT='adm';
export const ALL_CONTEXT='all';
export const getDiscipline=id=>DISCIPLINES.find(d=>d.id===id)||null;
export const normalizeContext=id=>id===ALL_CONTEXT||getDiscipline(id)?id:DEFAULT_CONTEXT;
export const availableDisciplines=()=>DISCIPLINES.filter(d=>d.ready);
export const getContext=id=>{
 const key=normalizeContext(id);
 if(key===ALL_CONTEXT)return {id:key,label:'Todas as disciplinas',ready:true,disciplines:availableDisciplines()};
 const d=getDiscipline(key);return {id:key,label:d.label,ready:d.ready,disciplines:d.ready?[d]:[]};
};
