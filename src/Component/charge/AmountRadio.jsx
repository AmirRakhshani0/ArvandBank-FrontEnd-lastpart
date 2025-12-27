function AmountRadio({ label, defaultChecked }) {
  return (
    <label className="flex items-center cursor-pointer select-none">
      <input type="radio" name="amount" defaultChecked={defaultChecked} className="ml-2" />
      <span className="text-gray-700 text-lg">{label}</span>
    </label>
  );
}

export default AmountRadio;
