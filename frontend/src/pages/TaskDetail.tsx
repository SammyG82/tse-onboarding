import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getTask, type Task } from "src/api/tasks";
import { Button, Page } from "src/components";
import styles from "src/pages/TaskDetail.module.css";

const dateFormatter = new Intl.DateTimeFormat("en-US", { dateStyle: "full", timeStyle: "short" });

export function TaskDetail() {
  const { id } = useParams<{ id: string }>();
  const [task, setTask] = useState<Task | null>(null);
  const [notFound, setNotFound] = useState<boolean>(false);

  useEffect(() => {
    if (id === undefined) {
      setNotFound(true);
      return;
    }

    getTask(id)
      .then((result) => {
        if (result.success) {
          setTask(result.data);
        } else {
          setNotFound(true);
        }
      })
      .catch(() => {
        setNotFound(true);
      });
  }, [id]);

  return (
    <Page>
      <title>{task ? `${task.title} | TSE Todos` : "Task | TSE Todos"}</title>
      <p>
        <Link to="/">Back to home</Link>
      </p>
      {notFound && <p className={styles.notFound}>This task doesn&apos;t exist!</p>}
      {task && (
        <div className={styles.detail}>
          <div className={styles.titleRow}>
            <span className={styles.title}>{task.title}</span>
            <Button kind="primary" label="Edit task" />
          </div>
          <p className={styles.description}>{task.description ?? "(No description)"}</p>
          <div className={styles.field}>
            <span className={styles.fieldLabel}>Assignee</span>
            <span>{task.assignee ? task.assignee._id : "Not assigned"}</span>
          </div>
          <div className={styles.field}>
            <span className={styles.fieldLabel}>Status</span>
            <span>{task.isChecked ? "Done" : "Not done"}</span>
          </div>
          <div className={styles.field}>
            <span className={styles.fieldLabel}>Date created</span>
            <span>{dateFormatter.format(task.dateCreated)}</span>
          </div>
        </div>
      )}
    </Page>
  );
}
