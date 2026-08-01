import { createContext, useContext, useState, useEffect } from "react";

const IssueContext = createContext();

export const useIssue = () => useContext(IssueContext);

export const IssueProvider = ({ children }) => {
  const [issues, setIssues] = useState([]);

  useEffect(() => {
    const storedIssues =
      JSON.parse(localStorage.getItem("issues")) || [];

    setIssues(storedIssues);
  }, []);

  const saveIssues = (data) => {
    setIssues(data);
    localStorage.setItem("issues", JSON.stringify(data));
  };

  const addIssue = (issue) => {
    saveIssues([...issues, issue]);
  };

  const deleteIssue = (id) => {
    saveIssues(
      issues.filter((item) => item.id !== id)
    );
  };

  const updateIssue = (updatedIssue) => {
    saveIssues(
      issues.map((item) =>
        item.id === updatedIssue.id
          ? updatedIssue
          : item
      )
    );
  };

  return (
    <IssueContext.Provider
      value={{
        issues,
        addIssue,
        deleteIssue,
        updateIssue,
      }}
    >
      {children}
    </IssueContext.Provider>
  );
};




