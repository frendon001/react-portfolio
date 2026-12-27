import { notFound } from 'next/navigation'

import ProjectPage from '../../../components/pages/ProjectPage'
import myPortfolioData from '../../../components/data/myPortfolioData.json'

type ProjectPageProps = {
  params: Promise<{ id: string }>
}

export const dynamicParams = false

export function generateStaticParams() {
  return myPortfolioData.projects.map((_, index) => ({
    id: String(index),
  }))
}

export default async function Page({ params }: ProjectPageProps) {
  const { id } = await params

  if (!myPortfolioData.projects[Number(id)]) {
    notFound()
  }

  return <ProjectPage projectId={id} />
}
