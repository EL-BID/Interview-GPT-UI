import React, { useCallback, useContext } from "react";
import { createContext, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { RootState } from "../store/store";
import { useLocation, useParams, useSearchParams } from "react-router-dom";

import { callAPI } from "../services/interview.service";
import { IResponse } from "../models/IQuestion";
import { QuestionStore } from "./questionContext";
import { IAnswerData } from "../models/IAnswer";

export const responseStore = createContext<{
    responses: Record<string, any>;
    loading: boolean, 
    updateAnswer:(questionId: number, newAnswer: IAnswerData) => Promise<void>;
}>({
    responses: {},
    loading: false, 
    updateAnswer: async() => {}
});

responseStore.displayName = "ResponseContext";

function ResponseContext({ children }: { children: React.ReactNode }) {

    const [responses, setResponses] = useState<Record<string, any>>({});
    const [loading, setLoading] = useState<boolean>(false);



    const [searchParams] = useSearchParams();

    const invitationCode = searchParams.get("invitationCode");
    const endpoint = "https://fa-np-tl-interviewai-staging.azurewebsites.net/api";
    const location = useLocation();



    const {
        sessionId,
    } = useContext(QuestionStore);

    const questionNumMatch = location.pathname.match(/\/questions\/(\d+)/);
    const questionId = questionNumMatch ? questionNumMatch[1] : "Number not found";



    useEffect(() => {
        const fetchResponses = async () => {

            setLoading(true);
            const response = await callAPI({
                method: "GET",
                endpoint: `${endpoint}/public/responses?InvitationCode=${invitationCode}&SessionId=${sessionId}`,
            });
            if (response) {
                const listAnswersByQuestionId: any = response.reduce((acc: any, ans: any) => {
                    acc[ans.InterviewQuestionId] = ans;
                    return acc;
                }, {});
                console.log("listAnswersByQuestionId", listAnswersByQuestionId);
                setResponses(listAnswersByQuestionId);
                setLoading(false);
            }

        }
        if (sessionId) {
            fetchResponses();
        }

    }, [sessionId, questionId]);


    const updateAnswer = useCallback(async (questionId: number, newAnswer: IAnswerData) => {
        try {
            // Optimistic update
            setResponses(prev => ({
                ...prev,
                [questionId]: newAnswer
            }));

            const response = callAPI({
                method: "PUT",
                endpoint: `${endpoint}/public/response`,
                body: newAnswer})

            if (!response) {
                throw new Error('Failed to update response');
            }

        } catch (error) {
            // Revert on error
            setResponses(prev => {
                const updated = { ...prev };
                delete updated[questionId];
                return updated;
            });
            console.error('Error updating response:', error);
            throw error;
        }
    }, []);

    return (
        <responseStore.Provider value={{ responses, loading, updateAnswer }}>
            {children}
        </responseStore.Provider>
    )
}

export default ResponseContext;
