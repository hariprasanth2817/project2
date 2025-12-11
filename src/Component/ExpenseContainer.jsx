import React from "react";
import { useState } from "react";

function ExpenseContainer(){
    const[items, setitems]=useState("");
    const[amount, setamount]=useState(0)
    function handleitem(e){
        setitems(e.target.value)
    }
    function handleamount(e){
        setamount(e.target.value)
    }
    function handlesubmit(e){
         e.preventDefault();
        setexpense([...ExpenseContainer,{items,amount}])
    }
    return (
        <div className="container">
            <div>
                <BalanceContainer ExpenseData={Expense}/>
            </div>
            <div>
                <h1>Add Expense</h1>
                <form className='form-section'>
                    <input type="text" placeholder='add Expense' value={iteams} onChange={handleitem}/>
                    <input type="text" placeholder='add amount' value={amount} on change={handleamount}/>
                    <button>Add amount</button>
                </form>
            </div>
            <div>
                <h1>History</h1>
            </div>
        </div>
    )
}
export default ExpenseContainer