import { BrowserRouter, Routes, Route } from "react-router"
import { Toaster } from "@/components/ui/sonner"
import SizewisePage from "@/pages/SizewisePage"
import BrandDetailPage from "@/pages/BrandDetailPage"
import NotFound from "@/pages/NotFound"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<SizewisePage />} />
        <Route path="/sizewise/brand/:brandId" element={<BrandDetailPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Toaster />
    </BrowserRouter>
  )
}

export default App
