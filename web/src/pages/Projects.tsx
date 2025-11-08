import { useQuery } from '@apollo/client'
import { GET_PROJECTS } from '../graphql/queries'
export default function Projects(){
    const { data, loading } = useQuery(GET_PROJECTS)
    if (loading) return <div>Loading…</div>
    return <div>{data.projects.map((p:any)=> <div key={p.id}>{p.title}</div>)}</div>
}
