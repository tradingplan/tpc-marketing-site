export interface LmsLesson {
  id: string;
  num: string;
  title: string;
  time: string;
  state: "done" | "playing" | "locked";
}
export interface LmsModule {
  id: string;
  name: string;
  lessons: LmsLesson[];
}
export interface LmsSidebarProps {
  modules: LmsModule[];
  /** id of the currently-open lesson */
  current: string;
  /** called with a lesson id when the learner clicks an unlocked row */
  onPick: (id: string) => void;
}
export function LmsSidebar(props: LmsSidebarProps): JSX.Element;
