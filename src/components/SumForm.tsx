import React, { useState } from "react";

interface SumFormPromps{
    OnSum: (result : number) => void
};
const SumForm: React.FC<SumFormPromps> = ({OnSum}) => {
    const [num1 , setNum1] = useState<number>(0);
    const [num2 , setNum2] = useState<number>(0);

    const handleSubmit = (e: React.FormEvent): void => {
        e.preventDefault();
        const result = num1+num2;
        OnSum(result);
    };
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <div>
                    <label >numero 1:</label>
                    <input  type="number" 
                            value={num1}
                            onChange={(e) =>setNum1(Number(e.target.value))}
                    />
                </div>
                <div>
                    <label >numero 2:</label>
                    <input  type="number" 
                            value={num2}
                            onChange={(e) =>setNum2(Number(e.target.value))}
                    />
                </div>
                <button type="submit"> Sumar </button>
            </form>

        </div>
    )
}
export default SumForm;