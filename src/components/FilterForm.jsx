// FilterForm - controlled input, the value lives in App
function FilterForm({ value, onChange }) {
  return (
    <form className="filter-form" onSubmit={(event) => event.preventDefault()}>
      <label htmlFor="filter">Filter by title: </label>
      <input
        id="filter"
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="e.g. qui est"
      />
    </form>
  )
}

export default FilterForm
