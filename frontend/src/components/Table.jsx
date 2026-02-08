export default function Table({columns, data}) {
  return (
    <table>
      <thead>
        <tr>
          {columns.map(c => <th key={c}>{c}</th>)}
        </tr>
      </thead>
      <tbody>
        {data}
      </tbody>
    </table>
  );
}
