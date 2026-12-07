# GPT's Puppet Master by X_Bean_X

## Toolbar and citizen travel update 1.75.647

Built for Cities: Skylines II 1.7.0f1 on Windows. The existing mod name and settings identifiers carry forward.

A Cities: Skylines II code mod for Windows. Click the **Puppet Master riverfront** icon in the upper-left toolbar to open the mod's settings submenu. **Enable Mod** and **Citizen Transportation** are at the top. Expand a group for the other controls or choose **Full Options** to open the game's Options page.

## Buildings

**Protect Vacant Buildings** guards empty rentable buildings against abandonment caused by poor condition. If a property has already been abandoned, the setting holds its countdown to demolition. **Prevent Deterioration** protects condition during building upkeep.

The **Vacancy And Abandonment** section appears at the bottom of the Options page. **Reset Vacant Buildings** and **Reset Abandonment** run once per click and can be used repeatedly in the same city or session. Resetting clears negative condition and restarts eligible demolition timers. Fire, disasters and manual bulldozing have separate effects. A reset does not return an already-abandoned property to service.

## Population and services

**Enable Mod** is first, followed by six alphabetical dropdowns: City Growth, Daily Customers, Employment Levels, Land Value, Profit and Schooling. Applicable target sliders appear directly below their dropdown. Bulk buttons follow, then checkboxes, with vacancy protections and reset buttons last.

City Growth offers Freeze Population Growth, Maximize Population Growth, Maximize Population Growth and Occupancy of All Commercial & Residential Buildings, and Maximize Occupancy of All Commercial & Residential Buildings. Occupancy-only admits newcomers to fill existing homes and commercial premises but pauses births; combined mode also uses the larger ongoing immigration batch and permits native births. Population-only recruits households without the commercial filling pass. These modes do not construct buildings or bypass housing capacity.

Freeze Population Growth unchecks and disables both industrial and civic output checkboxes, including their runtime functions. Any other growth mode makes them selectable again without automatically rechecking them, including while Enable Mod is off. The master switch still stops all simulation effects. Turning Enable Mod off suspends all mod controls and permits native growth.

First-install/reset defaults select Freeze in all six dropdowns. Of the 30 visible checkboxes (including Enable Mod), all are enabled except the two output checkboxes disabled by Freeze Population Growth. Enable All Options applies these same defaults while preserving target values. Disable All Options turns the master and checkboxes off and selects Normal where available; City Growth retains Freeze because it has no Normal choice. Reset buttons are never triggered by bulk actions.

Schooling retains its four modes. Normal Schooling | No Admissions lets existing students progress and graduate while pausing admissions. **Frozen schooling can limit qualified workers. Recruitment cannot guarantee enough workers with the required education.** This warning appears under Schooling, Employment Levels and both output controls.

Existing settings are migrated. Removed Income, Income Target and Protect Efficiency keys are ignored; their runtime overrides are removed. The former separate occupancy, growth and shopping choices migrate into the new dropdowns. An older configuration with occupancy off maps to Freeze Population Growth because the new four-mode dropdown has no Normal setting.

## Numeric Controls

Daily Customers, Land Value and Profit offer Normal, Freeze, Prevent Decreases, Maximize and Reset to ZERO. Daily Customers also offers Maximize Shopping Activity; Land Value also offers Reset to ZERO & Freeze Rent. Employment Levels offers Normal, Freeze, Prevent Decreases and Boost Outside Worker Recruitment. Employment Maximize and Zero are removed. The entire Income dropdown and Income Target are removed; household and company income remain under native simulation.

Daily Customers defaults to target 1,000 (range 1-100,000), Profit to 10,000 (range 1-1,000,000), and Land Value to 100 (range 1-10,000). These are adjustable mod targets, not verified universal game maxima. Each target is editable and applied only while Enable Mod and its corresponding Maximize choice are active. Bulk actions preserve customized targets.

Reset to ZERO holds the selected value at zero continuously, including new eligible entities. Normal or master-off stops the override; native recalculation resumes on its own schedule and does not undo consequences already produced. Land Value updates road-edge values and the map together. Reset to ZERO & Freeze Rent also holds existing lease prices; new leases begin at their native price. Other land-value choices do not freeze rents.

Customer and Profit statistic overrides do not create purchases or cash. Maximize Shopping Activity is an exclusive Daily Customers choice and leaves customer statistics unheld. Profit can still be frozen or overridden independently and conceal changes in actual trading. The historical customer record remains untouched.

## Outside Worker Recruitment

The **Employment Levels > Boost Outside Worker Recruitment** selection adds a bounded commuter-recruitment pass while native spawning continues. It checks vacancies across all five education levels against the available workforce. More-qualified available workers can cover lower-level openings; workers cannot cover jobs above their qualifications. Incoming commuters still receive their education through the native initializer. This is not worker training and does not guarantee a particular skill mix or successful hire.

At most 16 extra adult workers are recruited per 256 simulation frames. The boost reserves room for the native planned batch and commuters still waiting for work; it stops adding workers when that waiting/reserved pool reaches 64. It retains the native commuter-to-worker limit and only uses eligible adult-only household prefabs and native outside-connection selection. No suitable prefab, usable connection or remaining room means no extra recruitment. Vanilla recruitment is unchanged by these boost limits.

Freeze Population Growth can remain selected because commuters are separate from resident immigration. The recruitment mode does not modify residents, schooling, offered job capacity, employee rosters or efficiency factors. Native routing and job matching still decide hires. The removed City-Service Staffing control no longer blocks service hires. Added commuters can increase traffic and simulation work. Disabling the boost stops new extra batches; existing commuters remain in normal simulation. An already scheduled batch can finish.

Fresh defaults and Enable All Options select Freeze for Employment, so recruitment is not enabled at the same time. Native recruitment/hiring was tested in the prior 1.75.637 release. The revised dropdown wiring and staffing scopes passed the 1.75.639 offline and live fixture checks; actual hires remain subject to native qualifications and access.

## Customers, travel and resources

The Employee Count, Maximum Customers, Hire All Available Jobs, Protect Lifespan, Freeze Abandonment, City-Service Staffing, Protect Efficiency and Income controls have been removed. Old saved keys are ignored. Shopping and ordinary business hiring use their normal game behavior; Daily Customers still controls the reported customer statistic. Worker training and a workforce status panel are not included.

**Citizen Transportation** controls new citizen trip searches.

- **Normal** uses the game's travel choices.
- **Prefer Public Transportation** tries transit, walking or cycling first. It tries the game's original choices once if that search fails.
- **Public Transportation Only** allows transit, walking and cycling, including trips made entirely on foot or by bike. A trip can fail if none of those options provides a route.

The old checkbox carries over as **Prefer Public Transportation** when checked and **Normal** when unchecked. **Enable All Options** selects the preference mode. Existing trips, service vehicles, deliveries and freight retain their normal behavior. Transit routes and capacity are still provided by the city.

**Maximum Resources Available** periodically replenishes business inputs, shop goods and city-service supplies within native inventory limits. Industrial inputs leave capacity for output. Money is excluded. Native extraction uses a temporary resource-map copy so existing oil, ore, fertility and fish deposits are not depleted by extraction; normal production bookkeeping continues. It does not create deposits on barren ground, regrow trees, or remove pollution effects.

**Maximum Storage** periodically refills warehouses and cargo storage with their accepted physical goods up to existing shared capacity, including warehouse level/lot size and active storage upgrades. It does not enlarge storage. Turning either inventory checkbox off stops replenishment; goods already added remain and can be used or sold normally. Artificial supplies can change imports, exports and traffic.

## Citywide coverage benefits

**Maximum Police Coverage** and **Maximum Fire Coverage** provide the strongest finite coverage magnitude found in the loaded service prefab definitions across existing road coverage buffers. They do not inflate provider ranges or add coverage path searches. Higher existing coverage is retained, and unrelated service types are untouched. These are citywide road-coverage benefits, not instant police/fire response, immunity to crime/fire, or added staff/vehicles. Areas without a road coverage buffer are not given fake roads.

**Unlimited Communications & Internet** sets the native telecommunications map to its maximum sampled quality (100%). Internet and telecom use this same coverage map. It does not fabricate tower capacity or change their reported hardware statistics. All coverage switches resume native recalculation when disabled; restoration occurs on the respective native system's update schedule.

## Maximize Shopping Activity

Select Daily Customers > Maximize Shopping Activity to remove the population-based reduction from the native household shopping lottery. Only the scheduled job's private parameter copy is changed. The global economy configuration stays native. Repeat-purchase reduction, existing needs, available cash, priorities, routing and native transaction processing remain in effect. Successful purchases use goods transfers and real payments; shoppers, sales and money are not fabricated.

This choice cannot run alongside a customer-statistic hold or target. Profit overrides remain independent and can mask changes in reported profit. This can increase shopping traffic and does not guarantee purchases. Fresh defaults and Enable All Options select Freeze, so shopping activity is off until selected.

## Maximum Building Occupancy

Occupancy is now part of City Growth. The occupancy-only and combined modes fill eligible residential and commercial vacancies using real native households and companies. Household initialization and native property searches determine placement. Population, renter lists and employee rosters are not fabricated. Service users, hotel guests and extractor sites are not filled by this residential/commercial setting.

Occupancy-only recruits up to four households per 256 simulation frames; population and combined modes recruit up to 16. Company filling adds at most two eligible companies per 256 frames. Existing unplaced tenants reserve vacancies; backlogs are capped at 64 households and 16 companies. Access, suitability and capacity still apply. These are bounded recruitment attempts, not guaranteed absolute maximum growth or instant full occupancy.

**Maximize Occupancy & Production Output of Industrials Buildings** fills eligible industrial/storage premises and targets native designed job capacity for industrial employers. Offices are excluded. Production still uses actual workers, inputs and storage through native processing.

**Maximize Occupancy & Services Output of Civic Buildings** targets native service staffing capacity, including upgrades and school staffing rules tied to enrollment. It does not create students, patients or detainees, enlarge service-user capacity, change budgets or add response vehicles.

Both output controls enable bounded outside-worker recruitment and take priority over Employment Freeze for the targeted employers. They do not fabricate workers or guarantee hires. **Frozen schooling can limit qualified workers. Recruitment cannot guarantee enough workers with the required education.**

The output controls preserve the game's normal capacity and resource requirements; they do not impose a new arbitrary production cap. Shortages can keep actual output below the target. Separate Maximum Resources, Maximum Storage and Unlimited Utility switches retain their own effects and can satisfy relevant shortages when enabled. Freeze Population Growth clears and disables both output controls.

## Automatic Corpse Cleanup

**Remove the Dead & Decaying** removes deceased citizens awaiting pickup through the game's native citizen-deletion cleanup. It does not transfer bodies to a neighboring city, spawn hearses or change service-import policy. The game has a Dead flag rather than a separate Decaying classification; the control targets that flag together with RequireTransport.

Cleanup runs during simulation, with at most 64 removals and 2,048 candidate checks per 256 simulation frames. It leaves living citizens, active pickups, citizens inside vehicles and bodies already traveling to or held in deathcare alone. Those existing trips continue normally. It does not empty cemetery storage counters. Citizens missing the household/job-seeker components required by native cleanup are skipped. Death statistics are not fabricated or counted again.

Turning this checkbox or Enable Mod off stops future cleanup; already removed bodies cannot be restored by switching it off. Fresh installation/reset and Enable All Options turn it on. Existing settings below schema 4 leave it off until selected; other choices are preserved. Protect Residents can prevent new deaths, but does not prevent cleanup of citizens who were already dead.

## Maintenance Controls

Three independent checkboxes control maintenance. **Protect Road Condition** keeps wear on road segments and car lanes from increasing. **Protect Park Maintenance** holds each park at its current maintenance level or higher. Both allow repairs to improve condition.

**Pause City Upkeep Costs** waives the service upkeep and map tile upkeep entries at the next city budget calculation. Turn it off to resume charges at the next calculation. Maintenance vehicles, resource deliveries, other expenses and service budget settings continue to operate.

## Unlimited utilities

**Unlimited Electricity**, **Unlimited Water**, and **Unlimited Sewer** are independent switches. They satisfy building demand after the native utility dispatch, clear the corresponding shortage timers and notifications, and remove that service's supply efficiency penalty. Unlimited Water also supplies clean water and clears dirty-water penalties. Fresh water and sewage can each operate normally while the other is unlimited.

These switches bypass supply/network limits for building consumers. They do not add power plants, pumping stations, or sewage outlets, raise the capacity figures shown for those facilities, change utility fees, or remove environmental pollution already produced by facilities. Turn off an individual switch or the master switch to let native dispatch determine that service's supply again.

The old city-specific hold option and its automatic configuration-file controller have been retired. Use **City Growth > Freeze Population Growth** in any city.

## Release validation status

Version 1.75.639 passed 4,854 offline checks, the maintenance regression, 365 policy cases and the toolbar contract. The installed release DLL passed 44 live fixture assertions and visible Options checks, including output checkbox transitions with Enable Mod off. Income and Protect Efficiency are absent. Schooling and output limitations are shown in Options.

Matched runs reloaded the same populated QA checkpoint, warmed up for 20 seconds and measured 45 seconds at 1x and 4x with unchanged camera, playset, resolution and foreground state. At 1x, off/on p99 intervals were 56.58/55.54 ms; at 4x, 92.22/85.69 ms. The enabled 1x run had one isolated 103.52 ms interval. At 4x, intervals over 100 ms fell from 10 to 2, while measured simulation frames increased from 6,648 to 7,410; median intervals increased from 27.83 to 31.86 ms. No recurring long-frame regression was observed in this comparison. These are native coroutine intervals, not displayed-frame measurements, and short runs in this QA city do not establish large-city or long-duration performance.

With growth/output and Shopping Activity enabled, 168 newly observed households and 85 newly observed companies acquired leases; 245 existing households recorded increased purchased value and changed cash. These observations establish native activity, not an isolated causal estimate of the boost or guaranteed purchases/full occupancy. No new exceptions appeared in the reviewed mod, simulation and QA-bridge logs. Original user settings were restored, and the protected original checkpoint was reloaded paused without overwriting the main save.

See validation-1.75.639.json for exact scope and remaining interactions. Compatibility testing against other mods remains deferred until after publication and a separate user handoff. Public download verification is recorded separately from these local checks.

## Build

Version **1.75.639** targets Cities: Skylines II **1.6.4f1** on Windows. Renamed to GPT's Puppet Master, with the approved riverfront icon and T2 thumbnail. Internal mod identity and saved setting keys are retained. Three numeric dropdowns have Maximize targets; employment has recruitment/hold modes; Income and Protect Efficiency are removed. Land Value adds Reset to ZERO & Freeze Rent. Schooling is unchanged. The package includes Harmony 2.2.2 from the official Lib.Harmony NuGet package. Its license is in `dependencies/Harmony-LICENSE.txt`. Time2Work is optional. The personal ChicagoBuildBridge is not a subscriber requirement.

Install the game's code-modding toolchain and run `Build.ps1 -Compiler <path-to-Roslyn-csc.exe>` in PowerShell 7. The game toolchain supplies `CSII_MANAGEDPATH`, `CSII_MODPOSTPROCESSORPATH` and `CSII_UNITYMODPROJECTPATH`. The script compiles and postprocesses the DLL and writes a package manifest in `build`.

Gameplay validation for 1.75.637 included 5,259 offline checks, the maintenance regression and 131 policy cases; native corpse cleanup, efficiency penalties, recruitment/hiring, utilities, resources, transit fallback, building protections and repeatable reset tests; settings migration/persistence and visible Options checks. See `validation-1.75.637.json` for evidence and scope.

Matched simulation runs reloaded the same populated test save for each configuration, warmed up for 20 seconds and measured 45 seconds. With the new cleanup/recruitment controls off/on, normal speed advanced 2,590/2,608 frames; 4x advanced 7,092/6,939 frames. No mod or simulation exceptions appeared in the reviewed logs. One comparison in a small city cannot establish large-city or long-duration performance. The playset also logged an unrelated ChicagoCoverageCache compatibility disable and asset warnings.

## 1.75.632 compatibility update

The assembly version now matches the release and file versions instead of displaying 0.0.0.0. Rebuilt against 1.6.4f1 without changing simulation policies or saved setting keys. Runtime checks on 1.6.4f1 passed within the scope recorded in `validation-1.6.4f1.json`. The update was submitted to the existing Paradox Mods listing on November 13, 2026.

## Efficiency Protection

Protect Efficiency and its weather/bonus baseline writer have been removed. Efficiency follows native simulation and any separately selected utility, resource or coverage controls. Those independent controls retain their documented effects.

## Remaining Interactions

- Freeze Population Growth clears and disables industrial/civic output; leaving Freeze makes them selectable but leaves them unchecked.
- Change Company custom job counts take priority over Employment Freeze, Prevent Decreases and industrial/civic staffing targets for employers with a custom override. Other employers keep the usual Puppet Master controls.
- Industrial/civic native staffing targets take priority over Employment Freeze for their scoped employers without a Change Company override. Production and services still depend on workers, qualifications, supplies, budget and access. Separate utility and inventory switches can relieve their corresponding shortages.
- Frozen schooling and age can restrict the future qualified workforce. Recruitment is not training and cannot guarantee the required skill mix.
- Shopping Activity is exclusive with customer-statistic overrides. Profit overrides remain independent and can mask reported trading changes. Income overrides are removed.
- Coverage benefits do not provide response vehicles, staffing or road access.
- Protect Residents pauses death checks and household departures; it does not block cleanup of citizens already dead.
- Protect Happiness can raise health or well-being to maintain happiness even if their individual protections are off.
- Building-level, tenant, deterioration and vacancy safeguards overlap. Repeatable resets remain; they do not restore already-abandoned buildings to operation.
- Resource/storage replenishment can change production, trade and traffic.
- Other mods may write the same values. The current playset audit identified the Change Company job-count overlap addressed in 1.75.641. This is not a universal compatibility claim.

## 1.75.640 description update

Rebuilt from verified 1.75.639 source (458a043). Only Options description strings and release version metadata changed. Labels, defaults, option behavior and simulation code are unchanged. Descriptions use plain language and separate bullets. The candidate is installed locally. Cold-start, live text audit (132 entries and 48 descriptions), visible bullet spacing, longest-description fit, and closing/reopening Options passed. User settings and the paused simulation frame were unchanged. Publication was approved by the user after reviewing the changes.

## 1.75.641 Change Company compatibility

- Companies with a custom job count in Change Company keep that count, including reductions and zero. Employment Freeze, Prevent Decreases and building output targets leave these companies alone.
- Removing a custom override lets Puppet Master manage that employer again. Freeze starts from its current job count, rather than restoring an old saved count. Output targeting can resume its normal capacity target.
- Change Company is optional. Employers without a custom override keep the same behavior as before. This does not create or train workers.
- Employment Levels and industrial output help now explain this priority. Existing settings and defaults are unchanged.
- Live checks with Change Company 4.2.2 passed ordinary holds, custom counts above and below the baseline, zero, override removal, and industrial output targeting. The integration has no hard dependency on Change Company.

## Independent transport vehicle controls (1.75.642)

- Supplies the fleet requested by passenger lines for buses, trains, trams, subways, ships, ferries and planes. Line targets, intervals, ticket prices, and job counts stay unchanged.
- Uses native vehicle dispatch and vehicle models. It does not invent routes or put vehicles on disconnected tracks, roads, waterways or runways. Working providers and access are still required.
- Gives working depots dispatch room beyond their existing vehicles and servicing reserve. Vehicle servicing still runs. Extra parked manufacturing is suppressed during the native dispatch calculation.
- Shared providers carrying cargo or handling cargo requests retain native limits. Providers with upgrades that add a vehicle-manufacturing loop also retain native limits. This protects cargo behavior and prevents an expanding parked fleet.
- Prefer Public Transportation still affects travel choices separately. Frozen jobs or schooling can limit staffing; the fleet switch does not override them. Change Company retains priority over custom job counts.
- Seven alphabetized checkboxes control Airline Vehicles, Buses, Ferries, Ships, Subways, Trains and Trams independently. The combined checkbox is removed.
- Upgrading from 1.75.641 copies the old combined choice to all seven switches. Earlier installations start them off. New installations and Enable All Options turn all seven on; Disable All Options turns them off. Enable Mod off suspends every effect without changing individual choices.
- Turning it off restores native fleet limits on subsequent updates; surplus vehicles may be withdrawn. More active vehicles can increase congestion and simulation cost.
- Implementation temporarily adjusts depot data only while its native job completes and restores the original data immediately, including exception paths. No permanent prefab edits or shared vehicle capacity edits are saved. Completing this job synchronously can add simulation cost; see the release validation record for measured performance and its limits.

The seven transport types are covered by native-ECS preparation fixtures. Real city runs cover the existing bus, train and subway services. Separate end-to-end tram, ship, ferry and airplane trips are not claimed. Release validation and publication records distinguish tested local files from verified public downloads.

## Communications label update (1.75.643)

- Rename Communications & Internet to Unlimited Communications & Internet and place it alphabetically among the Unlimited controls.
- Keep the existing setting key, saved choice, help text and simulation behavior unchanged.
- Refresh the matching documentation. Build and source-scope verification only; gameplay and performance results remain those of 1.75.642.

## Demand and household controls (1.75.644)

- Six independent Maximum Demand checkboxes cover low-, medium- and high-density residential, commercial, industrial and office buildings. Selected categories use 100% building demand, including the matching per-resource building-demand results used for commercial and industrial/office zone selection. Company demand, storage/extractor demand and demand-factor explanations remain native.
- Demand+ retains ownership while its master switch is enabled. Puppet Master disables its demand checkboxes and suspends their effects until Demand+ is turned off. The saved choices are retained. Unknown Demand+ API layouts also disable our overrides. Other demand mods still require compatibility testing.
- Hold Automatic Redevelopment still blocks construction on zoned empty lots. Demand does not bypass access, zoning, unlocking or native site selection. Freeze Population Growth still blocks new households; high residential demand does not override it.
- Maximum Households fills normal residential capacity gradually through the existing recruitment system, never a second spawner. It raises occupancy-only recruitment from 4 to 16 households per update. Population growth modes already use 16. The 64-household waiting limit and available-home limit remain. It does not raise building capacity or guarantee full occupancy.
- Freeze Population Growth unchecks and disables Maximum Households. Leaving Freeze unlocks it without selecting it. Master-off suspends all effects. Turning an option off does not remove buildings or households already created. Native demand values resume on the next demand update.
- Demand is an override of development pressure, not proof that new businesses have workers, supplies or customers. Frozen schooling can limit qualified workers; recruitment is not training. More development and households can increase traffic and simulation cost.
- Existing users start the seven new options off. New-install and Enable All Options defaults select demand controls, with Maximum Households off because City Growth defaults to Freeze.
- Focused live demand, household, Options display and normal-speed checks passed on CS2 1.6.4f1. Demand+ was absent from the live playset; simultaneous live Demand+ operation is not claimed. See validation-1.75.644.json for results and limits.
