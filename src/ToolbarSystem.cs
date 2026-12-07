using System;
using System.Collections.Generic;
using System.Linq;
using System.Reflection;
using Colossal.UI.Binding;
using Game;
using Game.Modding;
using Game.SceneFlow;
using Game.Settings;
using Game.UI;
using Game.UI.Menu;
using Newtonsoft.Json;

namespace StuntYourGrowth
{
    public sealed class ToolbarSystem : UISystemBase
    {
        private GPTStuntGrowthSettings settings;
        private IReadOnlyDictionary<string, string> labels;
        private ValueBinding<string> values;

        private static readonly Dictionary<string, Control> Controls = typeof(GPTStuntGrowthSettings)
            .GetProperties(BindingFlags.Public | BindingFlags.Instance | BindingFlags.DeclaredOnly)
            .Where(property => property.GetSetMethod() != null &&
                property.IsDefined(typeof(SettingsUISectionAttribute), false) &&
                !property.IsDefined(typeof(SettingsUIHiddenAttribute), false) &&
                (property.PropertyType == typeof(bool) || property.PropertyType.IsEnum ||
                 property.IsDefined(typeof(SettingsUISliderAttribute), false)))
            .OrderBy(property => property.MetadataToken)
            .ToDictionary(property => property.Name, property => new Control(property));

        private bool InGame => settings != null && ReferenceEquals(settings, Runtime.Options) &&
            GameManager.instance != null && GameManager.instance.gameMode == GameMode.Game &&
            !GameManager.instance.isGameLoading;

        protected override void OnCreate()
        {
            base.OnCreate();
            settings = Runtime.Options;
            values = new ValueBinding<string>(Runtime.Id, "toolbarOptions", "[]");
            AddBinding(values);
            AddBinding(new TriggerBinding(Runtime.Id, "refreshToolbar", Refresh));
            AddBinding(new TriggerBinding<string, int>(Runtime.Id, "setToolbarOption", SetOption));
            AddBinding(new TriggerBinding(Runtime.Id, "openSettings", OpenSettings));
            if (settings == null) return;

            labels = new Locale(settings).ReadEntries(null, null).ToDictionary(entry => entry.Key, entry => entry.Value);
            settings.onSettingsApplied += OnSettingsApplied;
        }

        protected override void OnDestroy()
        {
            if (settings != null) settings.onSettingsApplied -= OnSettingsApplied;
            base.OnDestroy();
        }

        private void OnSettingsApplied(Setting _) => Refresh();

        private void Refresh()
        {
            if (!InGame || !values.active) return;
            values.Update(JsonConvert.SerializeObject(Controls.Values.Select(control => control.Describe(settings, labels))));
        }

        private void SetOption(string name, int value)
        {
            if (!InGame || name == null || !Controls.TryGetValue(name, out var control) ||
                !control.TrySet(settings, value)) return;
            if (!control.IsAction) settings.ApplyAndSave();
        }

        private void OpenSettings()
        {
            if (InGame)
                World.GetExistingSystemManaged<OptionsUISystem>()?.OpenPage(settings.id, null, false);
        }

        // Build the toolbar from the same controls and constraints as the Options page.
        private sealed class Control
        {
            private readonly PropertyInfo property;
            private readonly string group;
            private readonly SettingsUISliderAttribute slider;
            private readonly SettingsUIDisableByConditionAttribute condition;
            private readonly MethodInfo check;
            private readonly MethodInfo enumLocaleId;

            internal bool IsAction { get; }

            internal Control(PropertyInfo property)
            {
                this.property = property;
                group = property.GetCustomAttribute<SettingsUISectionAttribute>().simpleGroup;
                slider = property.GetCustomAttribute<SettingsUISliderAttribute>();
                condition = property.GetCustomAttribute<SettingsUIDisableByConditionAttribute>();
                check = condition?.checkType.GetMethod(condition.checkMethod);
                IsAction = property.IsDefined(typeof(SettingsUIButtonAttribute), false);
                if (property.PropertyType.IsEnum)
                    enumLocaleId = typeof(ModSetting).GetMethod(nameof(ModSetting.GetEnumValueLocaleID))
                        .MakeGenericMethod(property.PropertyType);
            }

            private bool IsDisabled(GPTStuntGrowthSettings settings) => check != null &&
                (bool)check.Invoke(settings, null) != condition.invert;

            internal object Describe(GPTStuntGrowthSettings settings, IReadOnlyDictionary<string, string> labels)
            {
                string Label(string key, string fallback) => labels.TryGetValue(key, out var label) ? label : fallback;
                var choices = enumLocaleId == null ? null : Enum.GetValues(property.PropertyType).Cast<object>()
                    .Select(value => new {
                        value = Convert.ToInt32(value),
                        label = Label((string)enumLocaleId.Invoke(settings, new[] { value }), value.ToString())
                    }).ToArray();
                return new {
                    name = property.Name,
                    label = Label(settings.GetOptionLabelLocaleID(property.Name), property.Name),
                    group = Label(settings.GetOptionGroupLocaleID(group), group),
                    kind = IsAction ? "action" : slider != null ? "number" : choices != null ? "dropdown" : "switch",
                    value = IsAction ? 0 : Convert.ToInt32(property.GetValue(settings)),
                    disabled = IsDisabled(settings),
                    min = slider?.min,
                    max = slider?.max,
                    choices
                };
            }

            internal bool TrySet(GPTStuntGrowthSettings settings, int value)
            {
                if (IsDisabled(settings)) return false;
                if (IsAction)
                {
                    if (value != 1) return false;
                    property.SetValue(settings, true);
                    return true;
                }

                object next;
                if (slider != null)
                {
                    if (value < slider.min || value > slider.max) return false;
                    next = value;
                }
                else if (enumLocaleId != null)
                {
                    if (!Enum.IsDefined(property.PropertyType, value)) return false;
                    next = Enum.ToObject(property.PropertyType, value);
                }
                else
                {
                    if (value != 0 && value != 1) return false;
                    next = value != 0;
                }

                if (Equals(property.GetValue(settings), next)) return false;
                property.SetValue(settings, next);
                return true;
            }
        }
    }
}
