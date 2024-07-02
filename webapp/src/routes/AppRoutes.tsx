// src/routes/AppRoutes.tsx

import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Home from '../pages/Home/Home';
import Questions from '../pages/Questionnaire/Questionnaire';
import Result from '../pages/Result/Result';
import PreQuestionnaire from '../pages/PreQuestionnaire/PreQuestionnaire';


const AppRoutes: React.FC = () => {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/introduction" element={<PreQuestionnaire />} />
                
                <Route path="/questions/:questionId" element={<Questions />} />
                <Route path="/result" element={<Result />} />
            </Routes>
        </Router>
    );
};

export default AppRoutes;
