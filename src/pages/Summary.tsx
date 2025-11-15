import { Pie } from "react-chartjs-2";
import { Chart as chartjs, ArcElement, Tooltip, Legend } from "chart.js";
import ChartDataLabels from "chartjs-plugin-datalabels";

chartjs.register(ArcElement, Tooltip, Legend, ChartDataLabels);


function Summary() {
    const contri = [{ Food: 780 }, { Tickets: 100 }, { Rent: 1000 }, { Shopping: 200 }, { Fees: 789 }];
    const color = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#AA336A"];
    const labels = contri.map((item) => Object.keys(item)[0]);
    const values = contri.map((item) => Object.values(item)[0]);


    const data = {
        labels: labels,
        datasets: [
            {
                data: values,
                backgroundColor: color
            }
        ]
    };

    const options = {
        plugins: {
            legend: {
                position: "bottom"
            },
            datalabels: {
                color: "#fff",
            }
        }
    };
    return (
        <div className="bg-green-600 flex flex-col">

            <div className="flex justify-center p-4 "><span className="text-white text-xl">Expenditure</span></div>

            <div className="h-[600px] flex">
                <div className="border flex-1 flex justify-center p-1">
                    <div className="p-3 w-[80%]" >
                        <Pie data={data} options={options} />
                    </div>
                </div>
                <div className="border flex-1 p-3">
                    <ul>
                        {
                            contri.map((con) => (
                                <div className="flex gap-4 text-white text-xl">
                                    <div className="flex-1 ">{Object.keys(con)[0]}</div>
                                    <div className="flex-1">{Object.values(con)[0]}</div>
                                </div>
                            ))
                        }
                    </ul>
                </div>
            </div>

            <div className="border h-[400px]">

            </div>
        </div>
    );
}

export default Summary