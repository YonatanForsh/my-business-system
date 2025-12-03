import { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '../../redux/store';
import { fetchGetUserTasks } from '../../redux/fetchs/taskFetch';

export default function HomePage() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.user.user);
  const tasks = useAppSelector((state) => state.task.tasks);

  useEffect(() => {
    if(user?._id) {
      dispatch(fetchGetUserTasks(user._id))
    }
  })
  return (
    <div className="homePage">
        <h1>שלום {user?.name}!</h1>
        <div className="homePage__grid">
          <h2>משימות</h2>
          <ul>
              {tasks.map(task => (
                <ol>{task.description}</ol>
              ))}
            </ul>
        </div>
    </div>
  )
}
