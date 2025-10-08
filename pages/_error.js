export default function Error({statusCode}){
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold">500</h1>
        <p className="mt-2 text-gray-600">An unexpected error occurred</p>
      </div>
    </div>
  )
}
