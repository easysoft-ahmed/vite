import { useEffect, useRef, useState } from "react";

const Table = ({ heading = [], data = [], actions = [] }) => {
    const [currPage, setCurrPage] = useState(Number(new URLSearchParams(location.search).get("page")) || 1);

    const count = 10;
    const [spliceData, setSpliceData] = useState([...data].splice(count * currPage - count, count));

    console.log(currPage);

    const checkSpliceData = {
        next: [...data].splice(count * (currPage + 1) - count, count).length > 0 ? false : true,
        prev: currPage > 1 ? false : true
    }

    const handleChangeCurrPage = (type) => {
        let action = type === "next" ? currPage + 1 : currPage - 1;
        const url = new URL(location);
        url.searchParams.set("page", action);
        history.pushState({}, "", url);
        setCurrPage(action);
        setSpliceData([...data].splice(count * action - count, count))
    }

    useEffect(() => {
        // setSpliceData([...data].splice(count * currPage - count, count))
    }, [currPage])
    return (
        <>
            <div>

                <table>
                    <tr>
                        {heading.map(head_title =>
                            <th>{head_title.title}</th>
                        )}
                        {actions.length > 0 &&
                            <th>اجراء</th>
                        }
                    </tr>
                    {spliceData.map(user =>
                        <tr>
                            {heading.map(props_value_row =>
                                <td>{user[props_value_row.field]}</td>
                            )}
                            <td>
                                {actions.map(Action =>
                                    // Action

                                    Action.props.type === "edit" ?
                                        <div>
                                            {Action.type({ href: Action.props.href, id: user.uname })}
                                        </div>
                                        :
                                        <div>
                                            {Action}
                                        </div>


                                )}
                            </td>
                        </tr>
                    )}
                </table>
            </div>
            <div>
                <button disabled={checkSpliceData.next} onClick={() => handleChangeCurrPage("next")} className="border disabled:bg-gray-600 bg-blue-600 text-white p-1 px-3 rounded">Next</button>
                <button disabled={checkSpliceData.prev} onClick={() => handleChangeCurrPage("prev")} className="border disabled:bg-gray-600 bg-blue-600 text-white p-1 px-3 rounded"   >Prev</button>
            </div>
        </>
    )
}

export default Table;