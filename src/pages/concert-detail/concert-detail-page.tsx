import { useParams } from 'react-router'

export const ConcertDetailPage = () => {
  const { concertId } = useParams()

  return <h1>공연 상세 {concertId}</h1>
}
