import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { DELETE_SUCCESS, FAILURE_PREFIX } from "../constants/string";
import { request } from "../utils/network";
import { BoardMetaData } from "../utils/types";
import { RootState } from "../redux/store";
import { useSelector } from "react-redux";

const ListScreen = () => {
    const userName = useSelector((state: RootState) => state.auth.name);

    const [refreshing, setRefreshing] = useState(true);
    const [selectedUserName, setSelectedUserName] = useState<string | undefined>(undefined);
    const [boardList, setBoardList] = useState<BoardMetaData[]>([]);

    const router = useRouter();
    const query = router.query;

    useEffect(() => {
        if (!router.isReady) {
            return;
        }

        const name = router.query.name ? String(router.query.name) : undefined;
        setSelectedUserName(name);
        fetchList(name);
    }, [router, query]);

    const fetchList = (name?: string) => {
        setRefreshing(true);
        request(name ? `/api/user/${encodeURIComponent(name)}` : "/api/boards", "GET", false)
            .then((res) => setBoardList(res.boards))
            .catch((err) => alert(FAILURE_PREFIX + err))
            .finally(() => setRefreshing(false));
    };

    const deleteBoard = (id: number) => {
        request(`/api/boards/${id}`, "DELETE", true)
        .then(() => {
            alert(DELETE_SUCCESS);
            fetchList(selectedUserName);
        })
        .catch((err) => {
            alert(FAILURE_PREFIX + err);
        });   
    };

    return refreshing ? (
        <p> Loading... </p>
    ) : (
        <>
            {selectedUserName !== undefined && <h4> Boards of {selectedUserName} </h4>}
            <button onClick={() => router.push("/")}>
                Go back to free mode
            </button>
            {selectedUserName !== undefined && (
                <button onClick={() => router.push("/list")}>
                    Go to full list
                </button>
            )}
            {boardList.length === 0 ? (
                <p> Empty list. </p>
            ) : (
                <div style={{ display: "flex", flexDirection: "column" }}>{
                    boardList.map((board) => (
                        <div key={board.id}>
                            ID: {board.id}<br/>
                            Name: {board.boardName}<br/>
                            Created by: {board.userName}<br/>
                            Created at: {new Date(board.createdAt).toLocaleString()}<br/>
                            <button onClick={() => router.push(`/?id=${board.id}`)}>Play it</button>
                            {board.userName === userName && (
                                <button onClick={() => deleteBoard(board.id)}>Delete it</button>
                            )}
                            <button onClick={() => router.push(`/list?name=${encodeURIComponent(board.userName)}`)}>
                                View this user
                            </button>
                        </div>
                    ))
                }</div>
            )}
        </>
    );
};

export default ListScreen;