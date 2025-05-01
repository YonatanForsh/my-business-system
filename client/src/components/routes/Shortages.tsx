import { useStoreSelector } from "../../redux/store";

export default function Shortages() {
  const shortages = useStoreSelector( (state) => state.shortage.shortages ) as Record<string, unknown>[];

  return (
    <>
    <h2>חוסרים</h2>
    <ul>
      {shortages.map((shortage, index) => (
        <li key={index}>
          <input type="checkbox" />
          <span>{String(shortage.name)}</span>
          <p>🗑️</p>
        </li>
      ))}
    </ul>
  </>
  )
}
