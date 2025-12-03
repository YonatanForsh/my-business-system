import { useEffect } from "react";
import { fetchGetUserCustomers } from "../../redux/fetchs/customerFetch";
import {
  fetchChangeDocumentStatus,
  fetchGetUserDocuments,
} from "../../redux/fetchs/documentFetch";
import { fetchGetUserProducts } from "../../redux/fetchs/productFetch";
import { fetchGetUserProviders } from "../../redux/fetchs/providerFetch";
import {
  fetchAddTask,
  fetchDeleteTask,
  fetchGetUserTasks,
  fetchUpdateTask,
} from "../../redux/fetchs/taskFetch";
import { useStoreDispatch, useStoreSelector } from "../../redux/store";
import { orderStatus } from "../../types/IDocument";
import { TaskRequest } from "../../types/ITask";

export default function HomePage() {
  const dispatch = useStoreDispatch();
  const user = useStoreSelector((state) => state.user.user);
  const tasks = useStoreSelector((state) => state.task.tasks);
  const customers = useStoreSelector((state) => state.customer.customers);
  const documents = useStoreSelector((state) => state.document.documents);
  const orders = documents.filter(
    (document) => document.type === "הזמנה" && document.orderStatus !== "סופק"
  );

  const addTask = async () => {
    if (user?._id) {
      const newTask: TaskRequest = {
        user: user._id,
        description: " ",
        isCompleted: false,
      };
      dispatch(fetchAddTask(newTask));
    }
  };

  useEffect(() => {
    if (user?._id && tasks.length === 0) {
      dispatch(fetchGetUserTasks(user._id));
      dispatch(fetchGetUserDocuments(user._id));
      dispatch(fetchGetUserCustomers(user._id));
      dispatch(fetchGetUserProducts(user._id));
      dispatch(fetchGetUserProviders(user._id));
    }
  }, [user, tasks.length, customers.length, dispatch]);

  return (
    <div className="homePage">
      <div className="ordersDiv">
        <h2>הזמנות פתוחות</h2>
        {orders.length === 0 ? (
          <h1>אין הזמנות פתוחות</h1>
        ) : (
          <table>
            <thead>
              <tr>
                <th>מספר מסמך</th>
                <th>שם לקוח</th>
                <th>סכום</th>
                <th>סטטוס</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order, index) => (
                <tr key={index}>
                  <td>{order.number}</td>
                  <td>{order.person?.name ?? "null"}</td>
                  <td data-type="sum" className="positive">
                    {order.sum}
                  </td>
                  <td>
                    <select
                      name="orderStatus"
                      value={order.orderStatus}
                      onChange={async (e) => {
                        const { _id } = order;
                        await dispatch(
                          fetchChangeDocumentStatus({
                            documentId: _id,
                            status: e.target.value,
                          })
                        );
                      }}
                    >
                      {Object.values(orderStatus).map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      {tasks.length === 0 ? (
        <h1>אין משימות פתוחות</h1>
      ) : (
        <div className="tasksDiv">
          <h2>משימות</h2>
          <ul>
            {tasks.map((task) => (
              <li key={task._id}>
                <input
                  type="checkbox"
                  checked={task.isCompleted}
                  onChange={(e) => {
                    const target = e.target as HTMLInputElement;
                    const { _id, ...taskWithoutId } = task;
                    dispatch(
                      fetchUpdateTask({
                        taskId: _id,
                        task: { ...taskWithoutId, isCompleted: target.checked },
                      })
                    );
                  }}
                />
                <input
                  type="text"
                  defaultValue={task.description}
                  onBlur={(e) => {
                    dispatch(
                      fetchUpdateTask({
                        taskId: task._id,
                        task: { ...task, description: e.target.value },
                      })
                    );
                  }}
                />
                <p
                  className="garbage-icon-button"
                  onClick={() => dispatch(fetchDeleteTask(task._id))}
                >
                  🗑️
                </p>
              </li>
            ))}
          </ul>
          <button className="addBtn" onClick={addTask}>
            +
          </button>
        </div>
      )}
    </div>
  );
}
