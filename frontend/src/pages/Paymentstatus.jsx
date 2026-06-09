import React, { useEffect, useState } from "react";
import axios from "axios";

const Paymentstatus = () => {

  const [payments, setPayments] = useState([]);

  const [formData, setFormData] = useState({
    category: "",
    productName: "",
    enterpriseName: "",
    amount: "",
    paymentType: "Received",
    status: "Pending",
    date: "",
  });



  // HANDLE INPUT CHANGE
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };



  // ADD PAYMENT
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      await axios.post(
        "http://localhost:5000/api/paymentstatus/add",
        formData
      );

      alert("Payment Added Successfully");

      getPayments();

      setFormData({
        category: "",
        productName: "",
        enterpriseName: "",
        amount: "",
        paymentType: "Received",
        status: "Pending",
        date: "",
      });

    } catch (error) {

      console.log(error);

    }
  };



  // GET PAYMENTS
  const getPayments = async () => {
    try {

      const res = await axios.get(
        "http://localhost:5000/api/paymentstatus"
      );

      setPayments(res.data.payments);

    } catch (error) {

      console.log(error);

    }
  };



  // DELETE PAYMENT
  const deletePayment = async (id) => {
    try {

      await axios.delete(
        `http://localhost:5000/api/paymentstatus/${id}`
      );

      getPayments();

    } catch (error) {

      console.log(error);

    }
  };



  useEffect(() => {
    getPayments();
  }, []);




  // TOTALS
  const totalPaid = payments
    .filter((item) => item.status === "Paid")
    .reduce((acc, item) => acc + item.amount, 0);

  const totalPending = payments
    .filter((item) => item.status === "Pending")
    .reduce((acc, item) => acc + item.amount, 0);

  const totalOverdue = payments
    .filter((item) => item.status === "Overdue")
    .reduce((acc, item) => acc + item.amount, 0);




  return (
    <div className="payment-status-page">

      <h2 className="payment-title">
        Payment History</h2>



      {/* SUMMARY CARDS */}

      <div className="summary-cards">
        
      

        <div className="summary-card paid-card">
          <h4>Paid</h4>
          <p>₹ {totalPaid}</p>
        </div>

        <div className="summary-card pending-card">
          <h4>Pending</h4>
          <p>₹ {totalPending}</p>
        </div>

        <div className="summary-card overdue-card">
          <h4>Overdue</h4>
          <p>₹ {totalOverdue}</p>
        </div>

      </div>





      {/* FORM */}

      <form className="payment-form"
       onSubmit={handleSubmit}>

        <div className="form-grid">
            </div>

        <input
          type="text"
          name="category"
          placeholder="Category"
          value={formData.category}
          onChange={handleChange}
        />

        



        <input
          type="text"
          name="productName"
          placeholder="Product Name"
          value={formData.productName}
          onChange={handleChange}
        />

        



        <input
          type="text"
          name="enterpriseName"
          placeholder="Enterprise Name"
          value={formData.enterpriseName}
          onChange={handleChange}
        />

        



        <input
          type="number"
          name="amount"
          placeholder="Amount"
          value={formData.amount}
          onChange={handleChange}
        />





        <select
          name="paymentType"
          value={formData.paymentType}
          onChange={handleChange}
        >
          <option value="Received">
            Received
          </option>

          <option value="Sent">
            Sent
          </option>
        </select>

        



        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
        >
          <option value="Pending">
            Pending
          </option>

          <option value="Overdue">
            Overdue
          </option>

          <option value="Paid">
            Paid
          </option>
        </select>

        



        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
        />

        <button type="submit"
        className="add-btn">

          Add Payment
        </button>

      </form>

     <hr />

     {/* TABLE */}

     <div className="table-container">

      <table className="payment-table">

        </table>
        </div>

        <thead>

          <tr>

            <th>Category</th>

            <th>Product</th>

            <th>Enterprise</th>

            <th>Amount</th>

            <th>Type</th>

            <th>Status</th>

            <th>Date</th>

            <th>Action</th>

          </tr>

        </thead>



        <tbody>

          {payments.map((item) => (

            <tr key={item._id}>

              <td>{item.category}</td>

              <td>{item.productName}</td>

              <td>{item.enterpriseName}</td>

              <td>₹ {item.amount}</td>

              <td>{item.paymentType}</td>



              <td>
  <span
   className={
    item.status === "Paid"
      ? "status status-paid"
      : item.status === "Pending"
      ? "status status-pending"
      : "status status-overdue"
  }
>
  {item.status}
</span>
              </td>



              <td>
                {new Date(
                  item.date
                ).toLocaleDateString()}
              </td>



              <td>

                <button
                    className="delete-btn"
                  onClick={() =>
                    deletePayment(item._id)
                  }
                >
                  Delete
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      

    </div>

  );
};

export default Paymentstatus;