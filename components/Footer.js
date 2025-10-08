export default function Footer(){
  return (
    <footer className="border-t mt-8 py-6 bg-white">
      <div className="container mx-auto px-4 sm:px-6 text-center text-sm text-gray-600">
        © {new Date().getFullYear()} BizLookup — Built with ❤️
      </div>
    </footer>
  )
}
