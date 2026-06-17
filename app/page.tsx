import { getCourses } from '@/lib/getCourses';

export default async function Home(){
 const courses=await getCourses();
 return <main>{JSON.stringify(courses)}</main>
}