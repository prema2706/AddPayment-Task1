import { useState } from 'react';
import suppliers from './suppliers.json';

function App() {
  const [payments, setPayments] = useState([]);  // Table data store
  const [showForm, setShowForm] = useState(false);   // Form open/close
  const [viewData, setViewData] = useState(null);   // View and click record

  const [date, setDate] = useState('');
  const [supplier, setSupplier] = useState('');   // Form value 
  const [narration, setNarration] = useState('');

  const [bills, setBills] = useState([]);  // Bills list

  function handleSupplier(e) {   // Supplier select
    setSupplier(e.target.value);
    if(e.target.value!== ''){
      setBills([
        {id: 1, billNo: 'B001', outstanding: 5000, type: 'Full', paid: 5000},
        {id: 2, billNo: 'B002', outstanding: 3000, type: 'Full', paid: 3000},
        {id: 3, billNo: 'B003', outstanding: 1500, type: 'Full', paid: 1500},
        {id: 4, billNo: 'B004', outstanding: 2000, type: 'Full', paid: 2000}
      ]);
    }
  }

  function changeBill(id, type) {    // Full/Partial change
    let newBills = bills.map(b => {
      if(b.id === id){
        b.type = type;
        if(type === 'Full') b.paid = b.outstanding;
        else b.paid = 0;
      }
      return b;
    });
    setBills(newBills);
  }

  function changeAmount(id, val) {
    let newBills = bills.map(b => {      // Amount type
      if(b.id === id){
        if(Number(val) > b.outstanding){
          alert('Outstanding cannot exceed total');
          b.paid = b.outstanding;
        } else {
          b.paid = Number(val);
        }
      }
      return b;
    });
    setBills(newBills);
  }

  let total = 0;         // Total calculate
  for(let i=0; i<bills.length; i++){
    total = total + bills[i].paid;
  }

  function saveData() {  // Save button
    if(supplier === ''){ 
      alert('please select Supplier');
      return;
    }
    if(total === 0){
      alert('Payment must be greater than zero');
      return;
    }

    let newPayment = {
      id: Date.now(),
      date: date,
      supplier: supplier,
      narration: narration,
      total: total,
      bills: bills
    };

    setPayments([...payments, newPayment]); // Table state la add
    alert('Saved!');
    setShowForm(false);
    setSupplier('');
    setBills([]);
  }

  return (
    <div>
      <h2>Day Book</h2>
      <button onClick={() => setShowForm(true)}>Add Payment</button>
      <br/><br/>

      <table border="1">   {/* Table */}
        <thead>
          <tr>
            <th>Date</th>
            <th>Supplier</th>
            <th>Total</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {payments.length === 0 && <tr><td colSpan="4">No Data</td></tr>}

          {payments.map(p => (
            <tr key={p.id}>
              <td>{p.date}</td>
              <td>{p.supplier}</td>
              <td>{p.total}</td>
              <td><button onClick={() => setViewData(p)}>View</button></td>
            </tr>
          ))}
        </tbody>
      </table>
  {/* Add Payment Form */}
      {showForm &&      
        <div style={{border: '1px solid black', padding: '10px', marginTop: '20px'}}>
          <h2>Add Payment</h2>
          Date: <input type="date" value={date} onChange={e => setDate(e.target.value)}/><br/><br/>

          Supplier:
          <select value={supplier} onChange={handleSupplier}>
            <option value="">Select</option>
            {suppliers.map(s => <option key={s.id}>{s.name}</option>)}
          </select><br/><br/>

          Narration: <input type="text" value={narration} onChange={e => setNarration(e.target.value)}/><br/><br/>

{/* Bills Table */}
          {bills.length > 0 &&
            <div>
              <h3>Bills</h3>
              <table border="1">
                <tr>
                  <th>Bill No</th><th>Outstanding</th><th>Type</th><th>Paid</th>
                </tr>
                {bills.map(b => (
                  <tr key={b.id}>
                    <td>{b.billNo}</td>
                    <td>{b.outstanding}</td>
                    <td>
                      <select value={b.type} onChange={e => changeBill(b.id, e.target.value)}>
                        <option>Full</option>
                        <option>Partial</option>
                      </select>
                    </td>
                    <td>
                      <input type="number" value={b.paid}
                        disabled={b.type === 'Full'}
                        onChange={e => changeAmount(b.id, e.target.value)}
                      />
                    </td>
                  </tr>
                ))}
              </table>
              <h4>Total: {total}</h4>
            </div>
          }

          <button onClick={saveData}>Save</button>
          <button onClick={() => setShowForm(false)}>Cancel</button>
        </div>
      }

      {/* View Popup */}
      {viewData &&
        <div style={{border: '1px solid black', padding: '10px', marginTop: '20px'}}>
          <h2>View Details</h2>
          <p>Date: {viewData.date}</p>
          <p>Supplier: {viewData.supplier}</p>
          <p>Total: {viewData.total}</p>
          <p>Narration: {viewData.narration}</p>
          <button onClick={() => setViewData(null)}>Close</button>
        </div>
      }

    </div>
  );
}
export default App;