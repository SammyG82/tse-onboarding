import styles from "src/components/UserTag.module.css";

import type { User } from "src/api/users";

export type UserTagProps = {
  user?: User;
  className?: string;
};

export function UserTag({ user, className }: UserTagProps) {
  let tagClass = styles.tag;
  if (className) {
    tagClass += ` ${className}`;
  }

  if (!user) {
    return <span className={tagClass}>Not assigned</span>;
  }

  return (
    <span className={tagClass}>
      <img
        className={styles.profilePicture}
        src={user.profilePictureURL || "/userDefault.svg"}
        alt=""
        width={32}
        height={32}
      />
      <span className={styles.name}>{user.name}</span>
    </span>
  );
}
