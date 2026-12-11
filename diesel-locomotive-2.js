// Asset: diesel_locomotive | Pack: railway_metro_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'diesel_locomotive',
    name: 'Diesel Locomotive',
    pack: 'railway_metro_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle'],
    sceneTags: ['vehicle', 'train', 'locomotive', 'diesel', 'chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_yellow', options: ['classic_yellow', 'freight_red', 'industrial_green'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cabHeight: { type: 'number', group: 'proportion', default: 1.82, min: 1.65, max: 2.0, step: 0.05 },
        axleCount: { type: 'select', group: 'structure', default: '4', options: ['4', '6'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Yard Master', values: { colorway: 'classic_yellow', accentColor: '', cabHeight: 1.82, axleCount: '4', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Switcher', values: { colorway: 'industrial_green', accentColor: '', cabHeight: 1.65, axleCount: '4', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Hauler 6-Axle', values: { colorway: 'freight_red', accentColor: '', cabHeight: 2.0, axleCount: '6', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Midnight Freight', values: { colorway: 'freight_red', accentColor: '#FF9E2C', cabHeight: 1.82, axleCount: '6', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Retro Shunter', values: { colorway: 'industrial_green', accentColor: '#00E5FF', cabHeight: 1.75, axleCount: '4', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_city_asphalt_road', 'golden_solar_obelisk', 'golden_vinyl_ranger', 'golden_spider_mech'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_yellow', 'freight_red', 'industrial_green'], 'classic_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cabHeight = clamp(options.cabHeight, 1.65, 2.0, 1.82);
    const axleCount = pick(options.axleCount, ['4', '6'], '4');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, cabHeight, axleCount, nightMode, scale: S });

    const PALETTES = {
        classic_yellow: { body: '#D4A24C', trim: '#2E333B', stripe: '#D6DFE8', iron: '#3A414A', light: '#FF9E2C' },
        freight_red: { body: '#C93B4B', trim: '#20242C', stripe: '#EEF5FB', iron: '#1F232A', light: '#00E5FF' },
        industrial_green: { body: '#2E6F40', trim: '#3A414A', stripe: '#FFF6E5', iron: '#30353F', light: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_yellow;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        length: 4.6 * S,
        width: 1.8 * S,
        groundClearance: 0.35 * S,
        chassisH: 0.45 * S,
        hoodH: 1.25 * S,
        hoodW: 1.45 * S,
        cabH: cabHeight * S,
        rWheel: 0.38 * S,
        bogeyZOffset: 1.5 * S
    });

    // PBR Material Setup
    const matBody = makeMat('mat_train_body', 'primary_surface', { color: pal.body, roughness: 0.22, metalness: 0.12, hdrClearcoat: 0.65 });
    const matTrim = makeMat('mat_train_trim', 'secondary_trim', { color: pal.trim, roughness: 0.72, metalness: 0.05, microKind: 'rubber' });
    const matStripe = makeMat('mat_train_stripe', 'primary_surface', { color: pal.stripe, roughness: 0.25, metalness: 0.10 });
    const matIron = makeMat('mat_train_iron', 'metal_hardware', { color: pal.iron, roughness: 0.48, metalness: 0.55, hdrMetalness: 0.88 });
    const matSteel = makeMat('mat_train_steel', 'metal_hardware', { color: '#B8C4D0', roughness: 0.28, metalness: 0.58, hdrMetalness: 0.94, aoAxis: 'radial_x' });
    const matGlass = makeMat('mat_train_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.08, metalness: 0.15, transparent: true, opacity: 0.62, side: THREE.FrontSide, depthWrite: false });
    const matLight = makeMat('mat_train_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 2.0 : 0.4,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.4, nightEmissive: lightHex, nightEmissiveIntensity: 2.0, nightUseAccent: true
    });
    const matCabinLight = makeMat('mat_train_cabin_light', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.15, metalness: 0.05,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 0.8 : 0.0,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.0, nightEmissive: '#FFF6E5', nightEmissiveIntensity: 0.8, nightUseAccent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_yellow;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_train_body) matByName.mat_train_body.color.set(p.body);
        if (matByName.mat_train_trim) matByName.mat_train_trim.color.set(p.trim);
        if (matByName.mat_train_stripe) matByName.mat_train_stripe.color.set(p.stripe);
        if (matByName.mat_train_iron) matByName.mat_train_iron.color.set(p.iron);
        if (matByName.mat_train_light) {
            matByName.mat_train_light.color.set(lx);
            setDayEmissive(matByName.mat_train_light, lx, 0.4);
            setNightEmissive(matByName.mat_train_light, lx, 2.0);
        }
    });

    // Kinematic Root Setup
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-3, 3], z: [-2, 2] }
    }));

    // Primary Chassis Base Structure
    const mainChassisGeo = makeRoundedBox(L.width, L.chassisH, L.length, 0.04 * S, 2, 2.2);
    const mainChassis = makeMesh('train_chassis_base', mainChassisGeo, matIron);
    mainChassis.position.set(0, L.groundClearance + L.chassisH * 0.5, 0);
    chassisPivot.add(mainChassis);
    mainChassisGeo.dispose();

    // Heavy Front Cowcatcher / Plinth Obstacle Deflector
    const cowGeo = makeRoundedBox(L.width * 1.05, 0.42 * S, 0.28 * S, 0.03 * S, 2, 2.0);
    const cowcatcher = makeMesh('cowcatcher', bakeConvexEdgeHighlight(cowGeo), matTrim);
    cowcatcher.position.set(0, L.groundClearance + 0.18 * S, L.length * 0.5 - 0.08 * S);
    chassisPivot.add(cowcatcher);
    cowGeo.dispose();

    // Engine Hood Section (Main Diesel Engine bay)
    const hoodL = L.length * 0.65;
    const hoodGeo = makeRoundedBox(L.hoodW, L.hoodH, hoodL, 0.08 * S, 3, 2.5);
    const engineHood = makeMesh('engine_hood', bakeConvexEdgeHighlight(hoodGeo), matBody);
    engineHood.position.set(0, L.groundClearance + L.chassisH + L.hoodH * 0.5, L.length * 0.5 - hoodL * 0.5 - 0.18 * S);
    chassisPivot.add(engineHood);
    hoodGeo.dispose();

    // Decorative Striping / Decal Lines on the hood
    const stripeGeo = makeRoundedBox(L.hoodW + 0.016 * S, 0.12 * S, hoodL * 0.98, 0.01 * S, 1, 2.0);
    const stripe = makeMesh('hood_stripe', stripeGeo, matStripe);
    stripe.position.set(0, L.groundClearance + L.chassisH + L.hoodH * 0.52, L.length * 0.5 - hoodL * 0.5 - 0.18 * S);
    chassisPivot.add(stripe);
    stripeGeo.dispose();

    // Cabin Structure (LHD Operator Cab)
    const cabL = L.length * 0.28;
    const cabGeo = makeRoundedBox(L.width * 0.95, L.cabH, cabL, 0.06 * S, 3, 2.4);
    const cabin = makeMesh('operator_cab', bakeConvexEdgeHighlight(cabGeo), matBody);
    cabin.position.set(0, L.groundClearance + L.chassisH + L.cabH * 0.5, -L.length * 0.5 + cabL * 0.5 + 0.14 * S);
    chassisPivot.add(cabin);
    cabGeo.dispose();

    // Operator Windows & Glazing (Closed Chibi-Style Frame)
    const frontWindow = makeMesh('front_window', makeRecessedPanel(L.width * 0.72, 0.42 * S, 0.04 * S, 0.02 * S, 0.02 * S, 0.005 * S), matTrim);
    frontWindow.position.set(0, L.groundClearance + L.chassisH + L.cabH * 0.56, -L.length * 0.5 + cabL + 0.15 * S);
    const frontGlass = makeMesh('front_window_glass', makeRoundedBox(L.width * 0.64, 0.36 * S, 0.01 * S, 0.01 * S, 1, 2.0), matGlass, false);
    frontGlass.position.set(0, L.groundClearance + L.chassisH + L.cabH * 0.56, -L.length * 0.5 + cabL + 0.17 * S);
    chassisPivot.add(frontWindow, frontGlass);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const sideWindow = makeMesh(`side_window_${side}`, makeRecessedPanel(cabL * 0.55, 0.38 * S, 0.04 * S, 0.02 * S, 0.02 * S, 0.005 * S), matTrim);
        sideWindow.rotation.y = sgn * Math.PI * 0.5;
        sideWindow.position.set(sgn * (L.width * 0.48), L.groundClearance + L.chassisH + L.cabH * 0.54, -L.length * 0.5 + cabL * 0.55 + 0.14 * S);
        
        const sideGlass = makeMesh(`side_window_glass_${side}`, makeRoundedBox(cabL * 0.48, 0.32 * S, 0.01 * S, 0.01 * S, 1, 2.0), matGlass, false);
        sideGlass.rotation.y = sgn * Math.PI * 0.5;
        sideGlass.position.set(sgn * (L.width * 0.49), L.groundClearance + L.chassisH + L.cabH * 0.54, -L.length * 0.5 + cabL * 0.55 + 0.14 * S);
        chassisPivot.add(sideWindow, sideGlass);
    }

    // Front Grill Panel Intakes on Locomotive Front
    const frontGrill = makeMesh('engine_grill', makeRecessedPanel(L.hoodW * 0.68, L.hoodH * 0.55, 0.05 * S, 0.03 * S, 0.04 * S, 0.008 * S), matTrim);
    frontGrill.position.set(0, L.groundClearance + L.chassisH + L.hoodH * 0.55, L.length * 0.5 - 0.16 * S);
    chassisPivot.add(frontGrill);

    // Front Chibi Headlight
    const lightCaseGeo = makeLatheProfile([[0, 0], [0.15 * S, 0], [0.15 * S, 0.16 * S], [0.12 * S, 0.18 * S], [0, 0.18 * S]], 12);
    lightCaseGeo.rotateX(-Math.PI * 0.5);
    const mainHeadlight = makeMesh('hero_headlight', lightCaseGeo, matIron);
    mainHeadlight.position.set(0, L.groundClearance + L.chassisH + L.hoodH * 0.56, L.length * 0.5 - 0.12 * S);
    const mainLens = makeMesh('hero_headlight_lens', makeRoundedBox(0.24 * S, 0.24 * S, 0.03 * S, 0.12 * S, 2, 2.0), matLight, false);
    mainLens.position.set(0, L.groundClearance + L.chassisH + L.hoodH * 0.56, L.length * 0.5 + 0.04 * S);
    chassisPivot.add(mainHeadlight, mainLens);
    lightCaseGeo.dispose();

    // Cabin Top Horn & Roof Overhang details
    const hornGeo = makeLatheProfile([[0, 0], [0.03 * S, 0], [0.04 * S, 0.12 * S], [0.09 * S, 0.22 * S], [0, 0.22 * S]], 10);
    hornGeo.rotateX(Math.PI * 0.5);
    const horn = makeMesh('cabin_horn', hornGeo, matSteel);
    horn.position.set(0.18 * S, L.groundClearance + L.chassisH + L.cabH + 0.08 * S, -L.length * 0.5 + cabL * 0.6 + 0.14 * S);
    chassisPivot.add(horn);
    hornGeo.dispose();

    // Twin Exhaust Stacks
    const stackGeo = makeLatheProfile([[0.06 * S, 0], [0.08 * S, 0.02 * S], [0.08 * S, 0.35 * S], [0.10 * S, 0.38 * S], [0.06 * S, 0.38 * S]], 12);
    stackGeo.rotateX(-Math.PI * 0.5);
    for (let i = 0; i < 2; i++) {
        const stack = makeMesh(`exhaust_stack_${i}`, stackGeo, matIron);
        stack.position.set(0, L.groundClearance + L.chassisH + L.hoodH, L.length * 0.24 - i * 0.45 * S);
        chassisPivot.add(stack);
    }
    stackGeo.dispose();

    // Rotational Radiator Fan Setup (Matches 'rotary_mechanism' class)
    const fanCapGeo = makeLatheProfile([[0, 0], [0.18 * S, 0], [0.12 * S, 0.06 * S], [0, 0.06 * S]], 12);
    fanCapGeo.rotateX(-Math.PI * 0.5);
    const radiatorFanPivot = mountPivotAtLocal('radiator_fan_pivot', chassisPivot, [0, L.groundClearance + L.chassisH + L.hoodH + 0.01 * S, -L.length * 0.05], {
        role: 'propeller_spin', axes: ['y'], limitsDeg: { y: [-360, 360] }
    });
    const fanCap = makeMesh('radiator_fan_cap', fanCapGeo, matTrim);
    radiatorFanPivot.add(fanCap);
    fanCapGeo.dispose();

    // Radiator Blades
    const bladeGeo = makeRoundedBox(0.04 * S, 0.008 * S, 0.22 * S, 0.002 * S, 1, 2.0);
    for (let i = 0; i < 6; i++) {
        const angle = (i * Math.PI) / 3;
        const blade = makeMesh(`fan_blade_${i}`, bladeGeo, matIron);
        blade.rotation.y = angle;
        blade.rotation.x = 0.15; // Angled airfoil pitch
        blade.position.set(Math.sin(angle) * 0.08 * S, 0.02 * S, Math.cos(angle) * 0.08 * S);
        radiatorFanPivot.add(blade);
    }
    bladeGeo.dispose();

    // Rail Bogies (Train Wheel Assemblies) - Rear and Front
    const buildsBogey = (tag, zPos) => {
        const bogeyGroup = makeOffsetGroup(chassisPivot, `bogey_offset_${tag}`, { pos: [0, L.rWheel * 0.85, zPos] });
        
        // Bogey Frame Box
        const frameGeo = makeRoundedBox(L.width * 0.88, 0.16 * S, 1.25 * S, 0.02 * S, 1, 2.2);
        const frame = makeMesh(`bogey_frame_${tag}`, frameGeo, matIron);
        frame.position.set(0, 0.04 * S, 0);
        bogeyGroup.add(frame);
        frameGeo.dispose();

        const isSixAxle = axleCount === '6';
        const wheelStations = isSixAxle 
            ? [-0.48 * S, 0, 0.48 * S]
            : [-0.42 * S, 0.42 * S];

        wheelStations.forEach((localZ, idx) => {
            // Main Axle Shaft
            makeStrutBetween(`axle_shaft_${tag}_${idx}`, [-L.width * 0.44, 0.04 * S, localZ], [L.width * 0.44, 0.04 * S, localZ], 0.045 * S, matIron, { parent: bogeyGroup });

            for (const side of ['l', 'r']) {
                const sgn = side === 'l' ? 1 : -1;
                const wheelW = 0.14 * S;

                const wheelPivot = mountPivotAtLocal(`wheel_${tag}_${idx}_${side}_pivot`, bogeyGroup, [sgn * L.width * 0.46, 0.04 * S, localZ], {
                    role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
                });

                // Solid Chibi Flanged Train Wheel Geometry
                const tWheelGeo = makeLatheProfile([
                    [0, -wheelW * 0.5],
                    [L.rWheel * 0.95, -wheelW * 0.5],
                    [L.rWheel * 0.95, wheelW * 0.2],
                    [L.rWheel * 1.10, wheelW * 0.35],
                    [L.rWheel * 1.10, wheelW * 0.5],
                    [0, wheelW * 0.5]
                ], 16);
                tWheelGeo.rotateY(Math.PI * 0.5);

                const wheelMesh = makeMesh(`wheel_${tag}_${idx}_${side}`, tWheelGeo, matSteel);
                wheelPivot.add(wheelMesh);
                tWheelGeo.dispose();
            }
        });
    };

    buildsBogey('front', L.bogeyZOffset);
    buildsBogey('rear', -L.bogeyZOffset);

    // Operator Driver Seat Alignment
    addSocket('driver_seat', chassisPivot, [0.35 * S, L.groundClearance + L.chassisH + 0.38 * S, -L.length * 0.5 + cabL * 0.48 + 0.14 * S], [0, 0, 0], { accepts: ['character_driver'] });
    
    // Automatic Colliders
    addAutoCollider(chassisPivot, { name: 'col_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: { wheelRadius: Number(L.rWheel.toFixed(4)), wheelbase: Number((L.bogeyZOffset * 2).toFixed(4)) }
    });
}