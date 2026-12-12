import { HashRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import RecipesPage from "./pages/RecipesPage";
import PortfolioPage from "./pages/PortfolioPage";
import OnlineTestsPage from "./pages/OnlineTestsPage";
import WarmupsPage from "./pages/WarmupsPage";
import WorksheetsPage from "./pages/WorksheetsPage";
import RecipeCardsPage from "./pages/RecipeCardsPage";
import LiteraryExcerptsPage from "./pages/LiteraryExcerptsPage";
import TastyWorksheetsPage from "./pages/TastyWorksheetsPage";
import "./App.css";

function App() {
    return (
        <HashRouter>
            <Routes>
                <Route path="/" element={<Layout />}>
                    <Route index element={<HomePage />} />
                    <Route path="recipes" element={<RecipesPage />} />
                    <Route path="portfolio" element={<PortfolioPage />} />
                    <Route path="online-tests" element={<OnlineTestsPage />} />
                    <Route path="warmups" element={<WarmupsPage />} />
                    <Route path="worksheets" element={<WorksheetsPage />} />
                    <Route path="recipe-cards" element={<RecipeCardsPage />} />
                    <Route
                        path="literary-excerpts"
                        element={<LiteraryExcerptsPage />}
                    />
                    <Route
                        path="tasty-worksheets"
                        element={<TastyWorksheetsPage />}
                    />
                </Route>
            </Routes>
        </HashRouter>
    );
}

export default App;
