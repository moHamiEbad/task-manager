import http from "k6/http";
import { check, sleep, group } from "k6";

export const options = {
    stages: [
        { duration: "20s", target: 50 },
        { duration: "30s", target: 100 },
        { duration: "30s", target: 300 },
        { duration: "30s", target: 500 },
        { duration: "30s", target: 0 },
    ],

    // thresholds: {
    //     http_req_failed: ["rate<0.05"],
    //     http_req_duration: ["p(95)<1000"],
    // },
};

const BASE_URL = __ENV.BASE_URL;
const LOGIN_PATH = __ENV.LOGIN_PATH;
const TASKS_PATH = __ENV.TASKS_PATH;

export default function () {
    const userIndex = __VU - 1;

    const username = `username_${userIndex}`;
    const password = `password_${userIndex}`;

    group("login", function () {
        const loginRes = http.post(
            `${BASE_URL}${LOGIN_PATH}`,
            JSON.stringify({
                username,
                password,
            }),
            {
                headers: {
                    "Content-Type": "application/json",
                },
                tags: {
                    name: "POST /login",
                },
            }
        );

        check(loginRes, {
            "login returned 200": (res) => res.status === 200,
            "login returned access token cookie": (res) =>
                res.cookies.accessToken &&
                res.cookies.accessToken.length > 0,
        });
    });

    group("get tasks", function () {
        const tasksRes = http.get(`${BASE_URL}${TASKS_PATH}`, {
            tags: {
                name: "GET /tasks",
            },
        });

        check(tasksRes, {
            "get tasks returned 200": (res) => res.status === 200,
        });
    });

    sleep(1);
}