const KEY = "kyc_sessions_v1";

export function readSessions(){
  try{
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  }catch(e){
    return [];
  }
}

export function saveSession(sess){
  const all = readSessions();
  all.unshift(sess); // newest first
  localStorage.setItem(KEY, JSON.stringify(all));
}

export function updateSession(id, patch){
  const all = readSessions();
  const idx = all.findIndex(s=>s.id===id);
  if(idx>=0){
    all[idx] = {...all[idx], ...patch, updatedAt: new Date().toISOString()};
    localStorage.setItem(KEY, JSON.stringify(all));
  }
}

export function removeSession(id){
  const all = readSessions().filter(s=>s.id!==id);
  localStorage.setItem(KEY, JSON.stringify(all));
}
