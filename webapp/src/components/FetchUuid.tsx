
import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { fetchQuestions } from '../store/slices/questionsSlice';
import { setUuid } from '../store/slices/uuidSlice';

const FetchUuid: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { uuid } = useParams<{ uuid: string }>();
  const dispatch = useDispatch();
 const accestoken = 'hola'

  useEffect(() => {
    if (uuid) {
      dispatch(fetchQuestions({uuid, accestoken}));
      dispatch(setUuid(uuid))
    }
  }, [uuid, dispatch]);

  return <>{children}</>;
};

export default FetchUuid;