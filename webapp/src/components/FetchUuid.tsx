
import React, { useEffect } from 'react';
import { useParams, useSearchParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { fetchQuestions } from "../store/slices/questionsSlice";
import { setUuid } from "../store/slices/uuidSlice";

const FetchUuid: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { uuid } = useParams<{
    uuid: string;
  }>();
  const [searchParams] = useSearchParams();
  const invitationCode = searchParams.get("invitationCode");
  const dispatch = useDispatch();

  useEffect(() => {
    if (uuid && invitationCode) {
      dispatch(fetchQuestions({ uuid, invitationCode }));
      dispatch(setUuid(uuid));
    }
  }, [uuid, invitationCode, dispatch]);

  return <>{children}</>;
};

export default FetchUuid;