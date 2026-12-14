import Card from './Card'
import Button from './Button'

export default function ErrorState({ message = 'Something went wrong while loading data.', onRetry }) {
  return (
    <Card className='text-center'>
      <p className='mb-3 text-red-600'>{message}</p>
      {onRetry && <Button onClick={onRetry}>Retry</Button>}
    </Card>
  )
}
