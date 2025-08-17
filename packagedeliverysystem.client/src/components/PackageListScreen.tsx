import * as React from "react"
import { useState, useEffect } from "react"
import {Package} from '../objects/Package'
import { StatusType } from '../objects/StatusType'








function PackageListScreen() {
    const [packages, setPackages] = useState(Array<Package>);
    //getPackageData()
    console.log(packages);

    useEffect(() => {
        getPackageData();
    }, []);

    const packageListScreenContent = packages === null ? "..." : 
        <table className="table">
            <thead>
                <tr>
                    <th scope="col">#</th>
                    <th scope="col">Sender</th>
                    <th scope="col">Recipient</th>
                    <th scope="col">Creation date</th>
                    <th scope="col">Status</th>
                    <th scope="col">Actions</th>
                </tr>
            </thead>
            <tbody>
                {packages.map(curr_package =>
                    <tr key={curr_package.track_id}>
                        <th scope="row">{curr_package.track_id}</th>
                        <td>{curr_package.sender.name}</td>
                        <td>{curr_package.recipient.name}</td>
                        <td>{curr_package.status_hist.map(status =>
                            status.flag === 0 ? new Date(status.timestamp).toLocaleDateString() : ""
                        )}</td>
                        <td>{StatusType[curr_package.current_status.flag]}</td>
                        <td><button className="btn bi bi-pen"></button></td>
                    </tr>
                )}
            </tbody>
        </table>
    return (
            packageListScreenContent
    );
    /*async function getPackageData() {
        const response = await fetch(\"package');
        if (response.ok) {
            const data = await response.json();
            setPackages(data);
        }
    }*/
    function getPackageData() {
        const response = "[{\"track_id\": 1, \"sender\": { \"address\": \"foo\", \"name\": \"bar\", \"phone\": \"+5252525\" }, \"recipient\": { \"address\": \"oof\", \"name\": \"rab\", \"phone\": \"+23232323\" }, \"current_status\": { \"flag\": 3, \"timestamp\": \"2025-09-18T01:22:35Z\" }, \"status_hist\": [{ \"flag\": 0, \"timestamp\": \"2025-02-01T12:25:27Z\" }, { \"flag\": 1, \"timestamp\": \"2025-02-05T22:14:53Z\" }]},{\"track_id\": 2, \"sender\": { \"address\": \"foo\", \"name\": \"BBB\", \"phone\": \"+5252525\" }, \"recipient\": { \"address\": \"oof\", \"name\": \"AAA\", \"phone\": \"+23232323\" }, \"current_status\": { \"flag\": 3, \"timestamp\": \"2025-09-18T01:22:35Z\" }, \"status_hist\": [{ \"flag\": 0, \"timestamp\": \"2025-02-01T12:25:27Z\" }, { \"flag\": 1, \"timestamp\": \"2025-02-05T22:14:53Z\" }]},{\"track_id\": 3, \"sender\": { \"address\": \"foo\", \"name\": \"bar\", \"phone\": \"+5252525\" }, \"recipient\": { \"address\": \"oof\", \"name\": \"rab\", \"phone\": \"+23232323\" }, \"current_status\": { \"flag\": 3, \"timestamp\": \"2025-09-18T01:22:35Z\" }, \"status_hist\": [{ \"flag\": 0, \"timestamp\": \"2025-02-01T12:25:27Z\" }, { \"flag\": 1, \"timestamp\": \"2025-02-05T22:14:53Z\" }]},{\"track_id\": 4, \"sender\": { \"address\": \"foo\", \"name\": \"bar\", \"phone\": \"+5252525\" }, \"recipient\": { \"address\": \"oof\", \"name\": \"rab\", \"phone\": \"+23232323\" }, \"current_status\": { \"flag\": 3, \"timestamp\": \"2025-09-18T01:22:35Z\" }, \"status_hist\": [{ \"flag\": 0, \"timestamp\": \"2025-02-01T12:25:27Z\" }, { \"flag\": 1, \"timestamp\": \"2025-02-05T22:14:53Z\" }]},{\"track_id\": 5, \"sender\": { \"address\": \"foo\", \"name\": \"CCC\", \"phone\": \"+5252525\" }, \"recipient\": { \"address\": \"oof\", \"name\": \"DDD\", \"phone\": \"+23232323\" }, \"current_status\": { \"flag\": 3, \"timestamp\": \"2025-09-18T01:22:35Z\" }, \"status_hist\": [{ \"flag\": 0, \"timestamp\": \"2025-02-01T12:25:27Z\" }, { \"flag\": 1, \"timestamp\": \"2025-02-05T22:14:53Z\" }]}]";
        const data = JSON.parse(response) as Array<Package>;
        /*let arr = []

        console.log(data)
        console.log(arr)

        arr.push(data)
        setPackages(arr)*/
        setPackages(data);
    }
}

export default PackageListScreen;