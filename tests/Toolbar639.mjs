import assert from "node:assert/strict";

const id = "GPTStuntYourGrowth";
const options = [
    { name: "Enabled", label: "Enable Mod", group: "Mod Controls", kind: "switch", value: 1 },
    {
        name: "CitizenTransportation", label: "Citizen Transportation", group: "Dropdown Selections", kind: "dropdown", value: 1,
        choices: [
            { value: 0, label: "Normal" },
            { value: 1, label: "Prefer Public Transportation" },
            { value: 2, label: "Public Transportation Only" }
        ]
    },
    {
        name: "CustomerTarget", label: "Maximize Daily Customers Target", group: "Dropdown Selections",
        kind: "number", value: 1000, min: 1, max: 100000
    },
    { name: "UnlimitedBuses", label: "Unlimited Buses", group: "Checkbox Selections", kind: "switch", value: 0 },
    { name: "ResetVacancy", label: "Reset Vacant Buildings", group: "Vacancy And Abandonment", kind: "action" }
];
const commands = [];
const listeners = new Map();
const defaultState = Symbol("default");
let state = defaultState;
let nextState;
let effect;
let refs;

globalThis.document = {
    addEventListener: (name, handler) => listeners.set(name, handler),
    removeEventListener: (name, handler) => {
        assert.equal(handler, listeners.get(name));
        listeners.delete(name);
    }
};
globalThis.window = {
    React: {
        createElement: (type, props, ...children) => ({ type, props, children: children.flat() }),
        useEffect: handler => { effect = handler; },
        useMemo: getter => getter(),
        useRef: initial => { const ref = { current: initial }; refs.push(ref); return ref; },
        useState: initial => {
            const value = state === defaultState ? initial : state;
            return [value, next => { nextState = typeof next === "function" ? next(value) : next; }];
        }
    },
    "cs2/ui": { Button: "Button", Tooltip: "Tooltip" },
    "cs2/api": {
        bindValue: (...args) => {
            assert.deepEqual(args, [id, "toolbarOptions", "[]"]);
            return "toolbarOptions";
        },
        useValue: binding => {
            assert.equal(binding, "toolbarOptions");
            return JSON.stringify(options);
        },
        trigger: (...args) => commands.push(args)
    }
};

function render(component, props, value = defaultState) {
    state = value;
    effect = undefined;
    refs = [];
    return component(props);
}

function find(node, predicate) {
    if (!node || typeof node !== "object") return;
    return predicate(node) ? node : node.children?.map(child => find(child, predicate)).find(Boolean);
}

const module = await import("../ui/GPTStuntYourGrowth.mjs");
let registered;
module.default({ append: (point, component) => { assert.equal(point, "GameTopLeft"); registered = component; } });

const closed = render(registered);
const iconButton = find(closed, node => node.type === "Button");
const icon = iconButton.children[0];
assert.equal(iconButton.props.variant, "floating");
assert.equal(iconButton.props["aria-expanded"], false);
assert.equal(icon.props.src, "coui://ui-mods/GPTPuppetMasterRiverfront.png");
assert.equal(icon.props.style.pointerEvents, "none");
assert.equal(iconButton.props["aria-label"], "GPT's Puppet Master");
iconButton.props.onSelect();
assert.equal(nextState, true);
assert.deepEqual(commands, []);

const opened = render(registered, undefined, nextState);
const outside = {};
let focused = false;
refs[0].current = { contains: target => target !== outside };
refs[1].current = { querySelector: () => ({ focus: () => { focused = true; } }) };
const cleanup = effect();
assert.deepEqual(commands.pop(), [id, "refreshToolbar"]);
listeners.get("mousedown")({ target: {} });
assert.equal(nextState, true);
listeners.get("mousedown")({ target: outside });
assert.equal(nextState, false);
listeners.get("keydown")({ key: "Escape", preventDefault() {}, stopPropagation() {} });
assert.ok(focused);
cleanup();
assert.equal(listeners.size, 0);

const menuElement = opened.children[1];
const menu = render(menuElement.type, menuElement.props);
assert.equal(menu.props.role, "dialog");
assert.equal(menu.props["aria-label"], "GPT's Puppet Master");
const mainSwitch = find(menu, node => node.props?.option?.name === "Enabled");
const mainControl = render(mainSwitch.type, mainSwitch.props);
assert.equal(mainControl.props["aria-checked"], true);
mainControl.props.onClick();
assert.deepEqual(commands.pop(), [id, "setToolbarOption", "Enabled", 0]);

const travel = find(menu, node => node.props?.option?.name === "CitizenTransportation");
const dropdown = render(travel.type, travel.props);
const collapsed = render(dropdown.type, dropdown.props);
assert.equal(collapsed.children[0].props["aria-expanded"], false);
collapsed.children[0].props.onClick();
const expanded = render(dropdown.type, dropdown.props, nextState);
assert.equal(expanded.children[0].props["aria-expanded"], true);
for (const choice of options[1].choices) {
    const button = find(expanded, node => node.type === "button" && node.children.includes(choice.label));
    assert.ok(button);
    assert.equal(button.props["aria-pressed"], choice.value === 1);
    button.props.onClick();
    assert.deepEqual(commands.pop(), [id, "setToolbarOption", "CitizenTransportation", choice.value]);
    assert.equal(nextState, false);
}

const modes = find(menu, node => node.props?.label === "Dropdown Selections");
const expandedModes = render(modes.type, modes.props, true);
const target = find(expandedModes, node => node.props?.option?.name === "CustomerTarget");
const numberOption = render(target.type, target.props);
const input = find(render(numberOption.type, numberOption.props), node => node.type === "input");
input.props.onBlur({ currentTarget: { value: "2000" } });
assert.deepEqual(commands.pop(), [id, "setToolbarOption", "CustomerTarget", 2000]);
const invalid = { value: "100001" };
input.props.onBlur({ currentTarget: invalid });
assert.equal(invalid.value, "1000");
assert.deepEqual(commands, []);

const vacancies = find(menu, node => node.props?.label === "Vacancy And Abandonment");
const reset = find(render(vacancies.type, vacancies.props, true), node => node.props?.option?.name === "ResetVacancy");
render(reset.type, reset.props).props.onClick();
assert.deepEqual(commands.pop(), [id, "setToolbarOption", "ResetVacancy", 1]);
find(menu, node => node.type === "button" && node.children.includes("Full Options")).props.onClick();
assert.equal(nextState, false);
assert.deepEqual(commands, [[id, "openSettings"]]);

console.log("PASS: Toolbar icon and submenu, all three travel choices, grouped settings, input bounds, dismissal, and Full Options.");
