import { createClient } from '@supabase/supabase-js';

const supabase=createClient(
 process.env.NEXT_PUBLIC_SUPABASE_URL!,
 process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function getCourses(){
 const {data,error}=await supabase.from('courses').select('*');
 if(error) throw error;
 return data;
}