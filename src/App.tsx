import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { NewsPortalPage } from "@/pages/NewsPortalPage";

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<NewsPortalPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
