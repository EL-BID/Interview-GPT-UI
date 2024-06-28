// src/routes/AppRoutes.tsx

import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Home from '../components/Home/Home';
import Questions from '../components/Questionnaire/Questionnaire';
import Result from '../components/Result/Result';


const AppRoutes: React.FC = () => {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/questions/:questionId" element={<Questions />} />
                <Route path="/result" element={<Result />} />
            </Routes>
        </Router>
    );
};

export default AppRoutes;
