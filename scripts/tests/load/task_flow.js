import http from "k6/http";
import { check, sleep } from "k6";

export const options = {
    vus: 1,
    iterations: 1,
};

const BASE_URL = __ENV.BASE_URL || "http://app:3000";

export default function () {
    const res = http.get(`${BASE_URL}/`);

    check(res, {
        "server responded": (r) => r.status >= 200 && r.status < 500,
    });

    console.log(`Status: ${res.status}`);
    console.log(`Body: ${res.body}`);

    sleep(1);
}