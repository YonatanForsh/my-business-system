import { useEffect } from "react";
import { useStoreDispatch, useStoreSelector } from "../../redux/store";
import { fetchGetUserTasks } from "../../redux/fetchs/taskFetch";
import { fetchGetUserDocuments } from "../../redux/fetchs/documentFetch";
import { fetchGetUserCustomers } from "../../redux/fetchs/customerFetch";
import { fetchGetUserProducts } from "../../redux/fetchs/productFetch";
import { useCalculateDocumentSum } from "../../hooks/useCalculateDocumentSum";
import { useCustomerObject } from "../../hooks/useCustomerObject ";
import { orderStatus } from "../../redux/types/IDocument";

export default function HomePage() {
  const dispatch = useStoreDispatch();
  const calculateDocumentSum = useCalculateDocumentSum();
  const getCustomerObject = useCustomerObject();
  const user = useStoreSelector((state) => state.user.user);
  const customers = useStoreSelector((state) => state.customer.customers);
  const tasks = useStoreSelector((state) => state.task.tasks);
  const documents = useStoreSelector((state) => state.document.documents);
  const orders = documents.filter(
    (document) => document.type === "הזמנה" && document.orderStatus !== "סופק"
  );

  useEffect(() => {
    if (user?._id && tasks.length === 0) {
      dispatch(fetchGetUserTasks(user._id));
      dispatch(fetchGetUserDocuments(user._id));
      dispatch(fetchGetUserCustomers(user._id));
      dispatch(fetchGetUserProducts(user._id));
    }
  }, [user, tasks.length, customers.length, dispatch]);

  return (
    <div className="homePage">
      <div className="ordersDiv">
        <h2>הזמנות פתוחות</h2>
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
                <td>{getCustomerObject(order.person)?.name}</td>
                <td
                  data-type="sum"
                  className={
                    calculateDocumentSum(order) >= 0 ? "positive" : "negative"
                  }
                >
                  {calculateDocumentSum(order)}
                </td>
                <td>
                  <select name="orderStatus" defaultValue={order.orderStatus}>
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
      </div>
      <div className="tasksDiv">
        <h2>משימות</h2>
        <ul>
          {tasks.map((task, index) => (
            <li key={index}>
              <input type="checkbox" />
              <span>{task.description}</span>
              <p>🗑️</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
