import { defineStore } from "pinia";
import { ShortState } from "./state/ShortState";
import { Injection } from "@/di/Injection";
import { ShortActions } from "./actions/ShortActions";

export const useShortStore = defineStore('shorts', () => {
    const injection = Injection.getInstance();
    const state = new ShortState();

    const actions = new ShortActions(state, injection.shortService);

    return {
        ...state,
        getAllShortLinks: actions.getAllShortLinks.bind(actions),
        createShortLink: actions.createShortLink.bind(actions),
    }
})