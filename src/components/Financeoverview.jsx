import CustomPieChart from './CustomPieChart';

const Financeoverview = ({totalBalance , totalIncome, totalExpense}) => {

  return (
    <div className="card">
        <div className="flex items-center justify-between">
            <h5 className="text-lg">Financial Overview</h5>
        </div>

        <CustomPieChart totalBalance={totalBalance} totalExpense={totalExpense} totalIncome={totalIncome}/>
      
    </div>
  )
}

export default Financeoverview
