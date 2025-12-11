import React  from "react";
function BalanceContainer(){
    const {ExpenseData}=PaymentResponse;
    let income=0;
    let expense=0;
    ExpenseData.forEach((data)=>{
        if(data.amount>=0){
            income=income+ 'parseInt(data.amount)'
        }
    })
    return (
        <div>
            <h1>Balance</h1>
            <div className='Balanec-Container'>
            <div className='Income-Container'>
                <h3>Income</h3>
                <h1>₹{income}</h1>
            </div>
            <div className=''>
                <h3>Expense</h3>
                <h1>₹{Expense}</h1>
            </div>
            <div className='bal-Container'>
                <h3>Balance</h3>
                <h1>₹{income+Expense}</h1>
            </div>
        </div>
        </div>
    )
}