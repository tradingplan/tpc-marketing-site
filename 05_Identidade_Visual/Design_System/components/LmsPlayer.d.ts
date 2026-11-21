export interface LmsPlayerLesson {
  mod: string;
  title: string;
  author: string;
  time: string;
  num: string;
}
export interface LmsPlayerProps {
  lesson: LmsPlayerLesson;
  onNext: () => void;
  onPrev: () => void;
}
export function LmsPlayer(props: LmsPlayerProps): JSX.Element;
