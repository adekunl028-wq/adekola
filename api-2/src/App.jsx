import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Home from "./page/Home"
function App() {
    return(
        <div>
          <Router>
            {/* <Header /> */}
            <Routes>
                <Route path="/" element={<Home />} />
            </Routes>
          </Router>
        </div>
    )
}
export default App;