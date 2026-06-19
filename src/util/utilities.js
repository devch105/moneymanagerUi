import moment from "moment";

export const prepareLineChartData = (transactions = []) => {
  const groupedData = {};

  transactions.forEach((transaction) => {
    const date = transaction.date;

    if (!groupedData[date]) {
      groupedData[date] = {
        date,
        displayDate: moment(date).format("DD MMM"),
        month: moment(date).format("MMM"),
        totalAmount: 0,
        transactionCount: 0,
        categories: new Set(),
        transactions: [],
      };
    }

    groupedData[date].totalAmount += Number(
      transaction.amount || 0
    );

    groupedData[date].transactionCount++;

    if (transaction.categoryName) {
      groupedData[date].categories.add(
        transaction.categoryName
      );
    }

    groupedData[date].transactions.push({
      id: transaction.id,
      name: transaction.name,
      amount: transaction.amount,
      categoryName: transaction.categoryName,
      icon: transaction.icon,
    });
  });

  return Object.values(groupedData)
    .map((item) => ({
      ...item,
      categories: Array.from(item.categories),

      // Chart friendly aliases
      x: item.displayDate,
      y: item.totalAmount,
    }))
    .sort(
      (a, b) =>
        new Date(a.date) - new Date(b.date)
    );
};