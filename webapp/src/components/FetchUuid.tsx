
import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { fetchQuestions } from '../store/slices/questionsSlice';
import { setUuid } from '../store/slices/uuidSlice';
import { useAuthToken } from "../hooks/useAuthToken";

const FetchUuid: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { uuid } = useParams<{ uuid: string }>();
  const dispatch = useDispatch();
  const accessToken = useAuthToken();

  useEffect(() => {
    if (uuid && accessToken) {
      dispatch(fetchQuestions({ uuid, accessToken }));
      dispatch(setUuid(uuid));
    }
  }, [uuid, accessToken, dispatch]);

  return <>{children}</>;
};

export default FetchUuid;