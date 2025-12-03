interface AddButtonProps {
  setShowPopup: (boolean: boolean) => void;
}

export default function AddItemButton({ setShowPopup }: AddButtonProps) {
  return (
    <div>
      <button className="addBtn" onClick={() => setShowPopup(true)}>
        הוספה
      </button>
    </div>
  );
}
