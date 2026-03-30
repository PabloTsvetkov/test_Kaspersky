import { request } from "./mainApi";

export function getGroups() {
    return request("/groups");
}