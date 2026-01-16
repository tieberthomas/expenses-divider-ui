import React, {useEffect} from 'react';
import logo from './logo.svg';
import './App.css';
import {invokeEdgeFunction} from "./utils/supabase";

function App() {

    const expensesGroupUuid = "f4c8a153-7160-47a2-b6d0-3e66fa19d336";

    useEffect(() => {
        async function getTodos() {
            // const {data: expenses} = await supabase
            //     .from("expense")
            //     .select(`
            //         id,
            //         name,
            //         cost,
            //         expenses_group_id,
            //         expenses_group!inner (
            //           uuid
            //         )
            //       `)
            //     .eq("expenses_group.uuid", "f4c8a153-7160-47a2-b6d0-3e66fa19d336");

            // const { data, error } = await supabase
            //     .from("ExpensesGroup")
            //     .select("*");
            //
            // if (error) {
            //     console.error("Error fetching expenses group:", error);
            // } else {
            //     console.log("Expenses group:", data);
            // }

            const responseBody = await invokeEdgeFunction("generateExpensesGroupJwt", {uuid: expensesGroupUuid});
            console.log(responseBody.jwt);
        }

        void getTodos()
    }, [])

    return (
        <div className="App">
            <header className="App-header">
                <img src={logo} className="App-logo" alt="logo"/>
                <p>
                    Edit <code>src/App.tsx</code> and save to reload.
                </p>
                <a
                    className="App-link"
                    href="https://reactjs.org"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Learn React
                </a>
            </header>
        </div>
    );
}

export default App;
