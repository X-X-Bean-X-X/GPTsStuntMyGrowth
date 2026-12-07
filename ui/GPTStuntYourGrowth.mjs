/*!
 * Cities: Skylines II UI Module
 *
 * Id: GPTStuntYourGrowth
 * Author: X_Bean_X
 * Version: 1.75.647
 * Dependencies:
 */
const { createElement: h, useEffect, useMemo, useRef, useState } = window.React;
const { Button, Tooltip } = window["cs2/ui"];
const { bindValue, trigger, useValue } = window["cs2/api"];
const id = "GPTStuntYourGrowth";
const title = "GPT's Puppet Master";
const toolbarOptions = bindValue(id, "toolbarOptions", "[]");
const primaryOptions = ["Enabled", "CitizenTransportation"];
const travelNotes = [
    "Use the game's usual travel choices.",
    "Try transit, walking or cycling first. Allow cars and taxis if needed.",
    "Allow transit, walking or cycling for whole trips. Trips without a route can fail."
];

const styles = {
    anchor: { position: "relative", display: "flex", flexShrink: 0 },
    icon: { width: "100%", height: "100%", display: "block", objectFit: "contain", pointerEvents: "none" },
    panel: {
        position: "absolute", top: "100%", left: 0, marginTop: "6rem", zIndex: 20,
        width: "310rem", maxWidth: "75vw", padding: "9rem", borderRadius: "8rem",
        border: "1rem solid #406376", backgroundColor: "#182a37", color: "#eef7fb",
        boxShadow: "0 4rem 14rem #000a", pointerEvents: "auto"
    },
    scroll: { maxHeight: "65vh", overflowY: "auto", padding: "0 2rem" },
    title: { fontSize: "16rem", fontWeight: 700, padding: "3rem 6rem 8rem" },
    row: {
        width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between",
        minHeight: "31rem", padding: "5rem 6rem", marginTop: "2rem", borderRadius: "4rem",
        border: "1rem solid #3b5666", backgroundColor: "#213745", color: "#eef7fb",
        fontSize: "13rem", textAlign: "left", cursor: "pointer"
    },
    label: { paddingRight: "6rem" },
    state: { fontWeight: 700, flexShrink: 0 },
    on: { color: "#63edff" },
    off: { color: "#b8c9d3" },
    disabled: { opacity: 0.55, cursor: "default" },
    choices: { borderLeft: "2rem solid #406376", paddingLeft: "5rem" },
    nested: { padding: "2rem 0 5rem 8rem" },
    note: { color: "#b8c9d3", fontSize: "12rem", padding: "4rem 6rem 6rem", lineHeight: 1.3 },
    input: {
        width: "77rem", padding: "3rem 5rem", border: "1rem solid #406376", borderRadius: "3rem",
        backgroundColor: "#182a37", color: "#eef7fb", textAlign: "right", fontSize: "13rem"
    }
};

function setOption(option, value) {
    trigger(id, "setToolbarOption", option.name, value);
}

function Dropdown({ option }) {
    const [expanded, setExpanded] = useState(false);
    const selected = option.choices.find(choice => choice.value === option.value);
    const showChoices = expanded && !option.disabled;
    const choiceId = id + "Choices" + option.name;
    const travelNote = option.name === "CitizenTransportation" && travelNotes[option.value];
    return h("div", null,
        h("button", {
            type: "button", disabled: option.disabled, "aria-expanded": showChoices,
            "aria-controls": choiceId,
            style: { ...styles.row, flexDirection: "column", alignItems: "flex-start", ...(option.disabled ? styles.disabled : {}) },
            onClick: () => setExpanded(!expanded)
        }, h("span", null, option.label),
            h("span", { style: { ...styles.on, fontWeight: 700, marginTop: "2rem" } },
                (selected?.label ?? "") + (showChoices ? "  -" : "  +"))),
        showChoices ? h("div", { id: choiceId, style: styles.choices },
            option.choices.map(choice => h("button", {
                key: choice.value, type: "button", style: styles.row, "aria-pressed": choice.value === option.value,
                onClick: () => { setOption(option, choice.value); setExpanded(false); }
            }, choice.label, choice.value === option.value ? h("span", { style: styles.on }, "✓") : null))) : null,
        travelNote ? h("div", { style: styles.note }, travelNote) : null);
}

function NumberOption({ option }) {
    function commit(input) {
        const text = input.value.trim();
        const value = Number(text);
        if (text && Number.isInteger(value) && value >= option.min && value <= option.max) {
            if (value !== option.value) setOption(option, value);
        } else {
            input.value = String(option.value);
        }
    }

    return h("label", { style: { ...styles.row, ...(option.disabled ? styles.disabled : {}) } },
        h("span", { style: styles.label }, option.label),
        h("input", {
            key: option.value, type: "text", inputMode: "numeric", style: styles.input,
            defaultValue: option.value, disabled: option.disabled,
            "aria-label": option.label, title: option.min + "–" + option.max,
            onBlur: event => commit(event.currentTarget),
            onKeyDown: event => {
                if (event.key === "Enter") {
                    event.preventDefault();
                    event.stopPropagation();
                    event.currentTarget.blur();
                }
            }
        }));
}

function Option({ option }) {
    if (option.kind === "dropdown") return h(Dropdown, { option });
    if (option.kind === "number") return h(NumberOption, { option });
    const isSwitch = option.kind === "switch";
    const enabled = option.value !== 0;
    return h("button", {
        type: "button", disabled: option.disabled, style: { ...styles.row, ...(option.disabled ? styles.disabled : {}) },
        role: isSwitch ? "switch" : undefined, "aria-checked": isSwitch ? enabled : undefined,
        onClick: () => setOption(option, isSwitch && enabled ? 0 : 1)
    }, h("span", { style: styles.label }, option.label),
        isSwitch ? h("span", { style: { ...styles.state, ...(enabled ? styles.on : styles.off) } }, enabled ? "On" : "Off") : null);
}

function OptionSection({ label, options }) {
    const [expanded, setExpanded] = useState(false);
    return h("div", null,
        h("button", {
            type: "button", style: styles.row, "aria-expanded": expanded,
            onClick: () => setExpanded(!expanded)
        }, label, h("span", { style: styles.off, "aria-hidden": true }, expanded ? "-" : "+")),
        expanded ? h("div", { style: styles.nested },
            options.map(option => h(Option, { key: option.name, option }))) : null);
}

function ToolbarMenu({ options, close }) {
    const groups = new Map();
    for (const option of options) {
        if (primaryOptions.includes(option.name)) continue;
        if (!groups.has(option.group)) groups.set(option.group, []);
        groups.get(option.group).push(option);
    }

    return h("div", {
        id: id + "Menu", role: "dialog", "aria-label": title, style: styles.panel,
        onWheel: event => event.stopPropagation()
    }, h("div", { style: styles.title }, title),
        h("div", { style: styles.scroll },
            primaryOptions.map(name => options.find(option => option.name === name))
                .filter(Boolean).map(option => h(Option, { key: option.name, option })),
            Array.from(groups, ([label, options]) => h(OptionSection, { key: label, label, options })),
            h("button", {
                type: "button", style: styles.row,
                onClick: () => { close(); trigger(id, "openSettings"); }
            }, "Full Options")));
}

function GrowthToolbarButton() {
    const [open, setOpen] = useState(false);
    const anchor = useRef(null);
    const nativeButton = useRef(null);
    const raw = useValue(toolbarOptions);
    const options = useMemo(() => JSON.parse(raw), [raw]);

    useEffect(() => {
        if (!open) return;
        trigger(id, "refreshToolbar");

        function closeOnOutsideClick(event) {
            if (anchor.current && !anchor.current.contains(event.target)) setOpen(false);
        }

        function closeOnEscape(event) {
            if (event.key !== "Escape" && event.key !== "Esc") return;
            event.preventDefault();
            event.stopPropagation();
            setOpen(false);
            nativeButton.current?.querySelector("button")?.focus();
        }

        document.addEventListener("mousedown", closeOnOutsideClick, true);
        document.addEventListener("keydown", closeOnEscape, true);
        return () => {
            document.removeEventListener("mousedown", closeOnOutsideClick, true);
            document.removeEventListener("keydown", closeOnEscape, true);
        };
    }, [open]);

    return h("div", { ref: anchor, style: styles.anchor },
        h("div", { ref: nativeButton }, h(Tooltip, { tooltip: title },
            h(Button, {
                variant: "floating", style: { padding: 0, backgroundColor: "transparent", overflow: "hidden" },
                "aria-label": title, "aria-expanded": open, "aria-haspopup": "dialog",
                "aria-controls": id + "Menu", tooltipLabel: title,
                onSelect: () => setOpen(value => !value)
            }, h("img", {
                src: "coui://ui-mods/GPTPuppetMasterRiverfront.png", alt: "", draggable: false, style: styles.icon
            })))),
        open ? h(ToolbarMenu, { options, close: () => setOpen(false) }) : null);
}

export const hasCSS = false;

export default function register(registry) {
    registry.append("GameTopLeft", GrowthToolbarButton);
}
