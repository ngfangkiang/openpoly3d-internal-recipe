// Asset: command_capsule_pod | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'command_capsule_pod',
    name: 'Command Capsule Pod',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'openable_hatch', 'docking_port', 'thruster_array'],
    sceneTags: ['space', 'capsule', 'command_pod', 'spacecraft', 'reentry', 'orbital', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'lunar_gold', 'deep_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        capsuleHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasDockingArray: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital White Hero', values: { colorway: 'orbital_white', accentColor: '', capsuleHeight: 1.0, hasDockingArray: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Reentry Pod', values: { colorway: 'deep_cobalt', accentColor: '', capsuleHeight: 0.85, hasDockingArray: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Lunar Gold Crew Module', values: { colorway: 'lunar_gold', accentColor: '', capsuleHeight: 1.18, hasDockingArray: true, openAmount: 0.7, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Orbital Standby', values: { colorway: 'orbital_white', accentColor: '#00E5FF', capsuleHeight: 1.0, hasDockingArray: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Clean Atmospheric Shell', values: { colorway: 'lunar_gold', accentColor: '#FF9E2C', capsuleHeight: 1.1, hasDockingArray: false, openAmount: 0.0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['orbital_service_module', 'lunar_lander_leg_rig', 'deep_space_relay_dish', 'eva_docking_airlock'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, sat, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeGroup, makeOffsetGroup, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'lunar_gold', 'deep_cobalt'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const capsuleHeight = clamp(options.capsuleHeight, 0.85, 1.2, 1.0);
    const hasDockingArray = options.hasDockingArray !== undefined ? Boolean(options.hasDockingArray) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, capsuleHeight, hasDockingArray, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: { hull: '#EAEFF4', trim: '#39414C', shield: '#282C34', metal: '#B8C4D0', accent: '#D84A38', glow: '#00E5FF', cabin: '#FF9E2C' },
        lunar_gold: { hull: '#D8A84E', trim: '#323842', shield: '#23262E', metal: '#DCE4EC', accent: '#2F6FD6', glow: '#FF9E2C', cabin: '#00E5FF' },
        deep_cobalt: { hull: '#2B5B9E', trim: '#2E3440', shield: '#1E222A', metal: '#C4CFD8', accent: '#E08B32', glow: '#3FB950', cabin: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const coneH = 1.48 * S * capsuleHeight;
    const shieldTopY = 0.42 * S;
    const hullBotY = shieldTopY - 0.03 * S;
    const hullTopY = hullBotY + coneH;
    const crownTopY = hullTopY + 0.24 * S;

    const L = strictLayout({
        S,
        capsuleHeight,
        hasDockingArray,
        openAmount,
        shieldBotY: 0.14 * S,
        shieldTopY,
        rShield: 1.16 * S,
        hullBotY,
        hullTopY,
        coneH,
        rHullBot: 1.08 * S,
        rHullTop: 0.48 * S,
        crownTopY,
        rCrown: 0.42 * S,
        rGear: 0.46 * S,
        rPad: 0.16 * S,
        padRingR: 1.10 * S,
        hatchY: hullBotY + coneH * 0.43,
        hatchW: 0.62 * S,
        hatchH: 0.72 * S,
        portY: hullBotY + coneH * 0.36,
        rcsY: hullBotY + coneH * 0.72
    });

    const evalHullR = (y) => {
        const t = sat((y - L.hullBotY) / L.coneH);
        return L.rHullBot + (L.rHullTop - L.rHullBot) * t;
    };
    const coneTilt = Math.atan2(L.rHullBot - L.rHullTop, L.coneH);

    const matHull = makeMat('mat_pod_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.42, metalness: 0.10, hdrMetalness: 0.22,
        clearcoat: 0.16, clearcoatRoughness: 0.36, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_pod_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.46, metalness: 0.46, hdrMetalness: 0.80, microKind: 'panel_lines'
    });
    const matShield = makeMat('mat_pod_heatshield', 'stone_mineral', {
        color: pal.shield, roughness: 0.88, metalness: 0.04, microKind: 'panel_lines'
    });
    const matMetal = makeMat('mat_pod_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRotaryMetal = makeMat('mat_pod_rotary_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matRotaryTrim = makeMat('mat_pod_rotary_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.82, aoAxis: 'radial_y'
    });
    const matAccent = makeMat('mat_pod_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.48, metalness: 0.08
    });
    const matGlass = makeMat('mat_pod_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.62, depthWrite: false
    });
    const matGlow = makeMat('mat_pod_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matCabinGlow = makeMat('mat_pod_cabin_glow', 'emissive_core', {
        color: pal.cabin, roughness: 0.18, metalness: 0.06,
        emissive: pal.cabin, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: pal.cabin, dayEmissiveIntensity: 0.22, nightEmissive: pal.cabin, nightEmissiveIntensity: 1.35
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pod_hull) matByName.mat_pod_hull.color.set(p.hull);
        if (matByName.mat_pod_trim) matByName.mat_pod_trim.color.set(p.trim);
        if (matByName.mat_pod_rotary_trim) matByName.mat_pod_rotary_trim.color.set(p.trim);
        if (matByName.mat_pod_heatshield) matByName.mat_pod_heatshield.color.set(p.shield);
        if (matByName.mat_pod_metal) matByName.mat_pod_metal.color.set(p.metal);
        if (matByName.mat_pod_rotary_metal) matByName.mat_pod_rotary_metal.color.set(p.metal);
        if (matByName.mat_pod_accent) matByName.mat_pod_accent.color.set(p.accent);
        if (matByName.mat_pod_glow) {
            matByName.mat_pod_glow.color.set(g);
            setDayEmissive(matByName.mat_pod_glow, g, 0.32);
            setNightEmissive(matByName.mat_pod_glow, g, 1.65);
        }
        if (matByName.mat_pod_cabin_glow) {
            matByName.mat_pod_cabin_glow.color.set(p.cabin);
            setDayEmissive(matByName.mat_pod_cabin_glow, p.cabin, 0.22);
            setNightEmissive(matByName.mat_pod_cabin_glow, p.cabin, 1.35);
        }
    });

    // 1. Ablative Heat Shield Base & 4 Landing Cradle Pads
    const shieldGeo = makeLatheProfile([
        [0, L.shieldBotY],
        [L.rShield * 0.42, L.shieldBotY + 0.02 * S],
        [L.rShield * 0.84, L.shieldBotY + 0.09 * S],
        [L.rShield, L.shieldBotY + 0.18 * S],
        [L.rShield * 0.99, L.shieldTopY - 0.02 * S],
        [L.rHullBot * 0.98, L.shieldTopY],
        [0, L.shieldTopY]
    ], 28);
    const heatShield = markNamedPart(makeMesh('pod_heat_shield', shieldGeo, matShield));
    animGroup.add(heatShield);
    shieldGeo.dispose();

    const shieldRimGeo = new THREE.TorusGeometry(L.rShield * 0.985, 0.038 * S, 8, 28);
    shieldRimGeo.rotateX(Math.PI * 0.5);
    const shieldRim = makeMesh('pod_shield_bumper_ring', shieldRimGeo, matTrim);
    shieldRim.position.set(0, L.shieldTopY - 0.05 * S, 0);
    animGroup.add(shieldRim);
    shieldRimGeo.dispose();

    const padGeo = makeLatheProfile([
        [0, 0],
        [L.rPad, 0],
        [L.rPad * 0.92, 0.055 * S],
        [L.rPad * 0.55, 0.08 * S],
        [0, 0.08 * S]
    ], 12);
    const bellGeo = makeLatheProfile([
        [0, 0],
        [0.095 * S, 0],
        [0.072 * S, 0.07 * S],
        [0.055 * S, 0.13 * S],
        [0, 0.13 * S]
    ], 12);

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const cx = Math.sin(ang);
        const cz = Math.cos(ang);
        const padX = cx * L.padRingR;
        const padZ = cz * L.padRingR;

        const footPad = makeMesh(`pod_landing_pad_${i + 1}`, padGeo, matTrim);
        footPad.position.set(padX, 0, padZ);
        animGroup.add(footPad);

        const mainStrut = makeStrutBetween(
            `pod_landing_strut_${i + 1}`,
            [padX, 0.06 * S, padZ],
            [cx * (L.rHullBot * 0.94), L.shieldTopY + 0.16 * S, cz * (L.rHullBot * 0.94)],
            [0.045 * S, 0.036 * S],
            matMetal,
            { embed: 0.025 * S, parent: animGroup }
        );
        void mainStrut;

        const braceStrut = makeStrutBetween(
            `pod_landing_brace_${i + 1}`,
            [padX * 0.94, 0.05 * S, padZ * 0.94],
            [cx * (L.rShield * 0.72), L.shieldBotY + 0.09 * S, cz * (L.rShield * 0.72)],
            0.024 * S,
            matTrim,
            { embed: 0.025 * S, parent: animGroup }
        );
        void braceStrut;

        const retroBell = makeMesh(`pod_retro_thruster_${i + 1}`, bellGeo, matMetal);
        const rRetro = L.rShield * 0.62;
        retroBell.position.set(cx * rRetro, L.shieldBotY - 0.04 * S, cz * rRetro);
        animGroup.add(retroBell);
        addSocket(`thruster_fx_${i + 1}`, animGroup, [cx * rRetro, L.shieldBotY - 0.05 * S, cz * rRetro], [Math.PI, 0, 0], { accepts: ['vfx_thruster'] });
    }
    padGeo.dispose();
    bellGeo.dispose();

    // 2. Primary Conical Pressure Hull & Stepped Structural Bands
    const hullGeo = makeLatheProfile([
        [0, L.hullBotY],
        [L.rHullBot, L.hullBotY],
        [L.rHullBot * 0.992, L.hullBotY + 0.08 * S],
        [evalHullR(L.hullBotY + L.coneH * 0.52), L.hullBotY + L.coneH * 0.52],
        [L.rHullTop * 1.03, L.hullTopY - 0.06 * S],
        [L.rHullTop, L.hullTopY],
        [0, L.hullTopY]
    ], 28);
    const mainHull = markNamedPart(makeMesh('pod_pressure_hull', hullGeo, matHull));
    animGroup.add(mainHull);
    hullGeo.dispose();

    for (const [idx, frac] of [0.14, 0.84].entries()) {
        const bandY = L.hullBotY + L.coneH * frac;
        const rBand = evalHullR(bandY) + 0.014 * S;
        const bandGeo = new THREE.TorusGeometry(rBand, 0.022 * S, 8, 28);
        bandGeo.rotateX(Math.PI * 0.5);
        const band = makeMesh(`pod_girth_band_${idx + 1}`, bandGeo, idx === 0 ? matAccent : matMetal);
        band.position.set(0, bandY, 0);
        animGroup.add(band);
        bandGeo.dispose();
    }

    // 3. Crown Parachute Housing & Concentric Rotary Lidar Scanner (rotary_mechanism core)
    const crownGeo = makeLatheProfile([
        [0, L.hullTopY - 0.03 * S],
        [L.rHullTop * 0.96, L.hullTopY - 0.03 * S],
        [L.rCrown, L.hullTopY + 0.08 * S],
        [L.rCrown * 0.92, L.crownTopY],
        [0, L.crownTopY]
    ], 24);
    const crownHousing = markNamedPart(makeMesh('pod_crown_housing', crownGeo, matTrim));
    animGroup.add(crownHousing);
    crownGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.crownTopY + 0.05 * S, 0], {
        role: 'orbital_scanner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rotorHubGeo = makeLatheProfile([
        [0, -0.06 * S],
        [0.20 * S, -0.06 * S],
        [0.18 * S, 0.05 * S],
        [0.13 * S, 0.09 * S],
        [0, 0.09 * S]
    ], 16);
    rotorPivot.add(markNamedPart(makeMesh('pod_scanner_hub', rotorHubGeo, matRotaryMetal)));
    rotorHubGeo.dispose();

    const vaneGeo = makeRoundedBox(0.38 * S, 0.042 * S, 0.052 * S, 0.010 * S, 1, 2.5);
    const vaneA = makeMesh('pod_scanner_vane_a', vaneGeo, matRotaryTrim);
    vaneA.position.set(0, 0.035 * S, 0);
    const vaneB = makeMesh('pod_scanner_vane_b', vaneGeo, matRotaryTrim);
    vaneB.position.set(0, 0.035 * S, 0);
    vaneB.rotation.y = Math.PI * 0.5;
    rotorPivot.add(vaneA, vaneB);
    vaneGeo.dispose();

    const lensGeo = new THREE.SphereGeometry(0.032 * S, 10, 8);
    for (const sgn of [-1, 1]) {
        const sensorLens = makeMesh(`pod_scanner_sensor_${sgn > 0 ? 'l' : 'r'}`, lensGeo, matGlow, false);
        sensorLens.position.set(sgn * 0.19 * S, 0.035 * S, 0);
        rotorPivot.add(sensorLens);
    }
    lensGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.crownTopY + 0.16 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const beaconDome = makeMesh('pod_apex_beacon', new THREE.SphereGeometry(0.068 * S, 12, 10), matGlow, false);
    corePivot.add(beaconDome);

    // 4. Optional Orbital Docking Gear Ring & Deployable Telemetry Booms (Structure Knob)
    if (hasDockingArray) {
        const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.hullTopY + 0.12 * S, 0], {
            role: 'docking_collar_drive', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: -10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const dockCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.84, 0.44), 0.065 * S, 0.010 * S, { axis: 'y', bevelSegments: 1 }));
        gearPivot.add(markNamedPart(makeMesh('pod_docking_gear_ring', dockCogGeo, matRotaryMetal)));
        dockCogGeo.dispose();

        const petalGeo = makeRoundedBox(0.08 * S, 0.12 * S, 0.032 * S, 0.008 * S, 1, 2.5);
        for (let p = 0; p < 3; p++) {
            const pa = p * ((Math.PI * 2) / 3);
            const petal = makeMesh(`pod_docking_petal_${p + 1}`, petalGeo, matRotaryTrim);
            petal.position.set(Math.sin(pa) * (L.rCrown * 0.86), 0.09 * S, Math.cos(pa) * (L.rCrown * 0.86));
            petal.rotation.y = pa;
            petal.rotation.x = 0.28;
            gearPivot.add(petal);
        }
        petalGeo.dispose();

        const wingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.028 * S, 0.24 * S, 0.008 * S, 1, 2.5));
        for (const sgn of [-1, 1]) {
            const boomY = L.hullBotY + L.coneH * 0.88;
            const rBoom = evalHullR(boomY);
            const boomRoot = [sgn * (rBoom - 0.04 * S), boomY, -0.10 * S];
            const boomTip = [sgn * (rBoom + 0.26 * S), boomY + 0.12 * S, -0.16 * S];
            makeStrutBetween(`pod_array_boom_${sgn > 0 ? 'l' : 'r'}`, boomRoot, boomTip, 0.024 * S, matMetal, { embed: 0.02 * S, parent: animGroup });

            const wingPanel = makeMesh(`pod_telemetry_wing_${sgn > 0 ? 'l' : 'r'}`, wingGeo, matTrim);
            wingPanel.position.set(sgn * (rBoom + 0.44 * S), boomY + 0.16 * S, -0.18 * S);
            wingPanel.rotation.z = sgn * 0.22;
            animGroup.add(wingPanel);

            const wingGlow = makeMesh(`pod_telemetry_strip_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.36 * S, 0.014 * S, 0.045 * S, 0.004 * S, 1, 2.4), matGlow, false);
            wingGlow.position.set(sgn * (rBoom + 0.44 * S), boomY + 0.182 * S, -0.18 * S);
            wingGlow.rotation.z = sgn * 0.22;
            animGroup.add(wingGlow);
        }
        wingGeo.dispose();
    }

    // 5. Recessed Front Crew Egress Hatch (+Z) with Articulated Hatch Door
    const hatchR = evalHullR(L.hatchY);
    const hatchMount = makeGroup('pod_hatch_mount');
    hatchMount.position.set(0, L.hatchY, hatchR - 0.03 * S);
    hatchMount.rotation.x = -coneTilt;
    animGroup.add(hatchMount);

    const hatchAlcoveGeo = makeRecessedPanel(L.hatchW, L.hatchH, 0.22 * S, 0.065 * S, 0.15 * S, 0.015 * S, { upAxis: '+z' });
    const hatchAlcove = markNamedPart(makeMesh('pod_hatch_frame', hatchAlcoveGeo, matTrim));
    hatchMount.add(hatchAlcove);
    hatchAlcoveGeo.dispose();

    const innerPanel = makeMesh('pod_airlock_interior', makeRoundedBox(L.hatchW * 0.72, L.hatchH * 0.74, 0.03 * S, 0.008 * S, 1, 2.4), matShield);
    innerPanel.position.set(0, 0, -0.055 * S);
    hatchMount.add(innerPanel);

    const innerLight = makeMesh('pod_cabin_beacon_bar', makeRoundedBox(L.hatchW * 0.48, 0.055 * S, 0.025 * S, 0.008 * S, 1, 2.4), matCabinGlow, false);
    innerLight.position.set(0, L.hatchH * 0.22, -0.035 * S);
    hatchMount.add(innerLight);

    const hatchPivot = markNamedPart(mountPivotAtLocal('hatch_pivot', hatchMount, [L.hatchW * 0.44, 0, 0.115 * S], {
        role: 'crew_hatch', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const hatchOffset = makeOffsetGroup(hatchPivot, 'hatch_open_offset', { rot: [0, -openAmount * 1.45, 0] });

    const doorW = L.hatchW * 0.88;
    const doorH = L.hatchH * 0.88;
    const hatchDoor = markNamedPart(makeMesh('pod_hatch_door', bakeConvexEdgeHighlight(makeRoundedBox(doorW, doorH, 0.065 * S, 0.022 * S, 2, 2.5)), matHull));
    hatchDoor.position.set(-doorW * 0.5, 0, 0.035 * S);
    hatchOffset.add(hatchDoor);

    const portBezelGeo = new THREE.TorusGeometry(0.12 * S, 0.024 * S, 8, 18);
    const portBezel = makeMesh('pod_hatch_viewport_bezel', portBezelGeo, matMetal);
    portBezel.position.set(-doorW * 0.5, 0.11 * S, 0.072 * S);
    hatchOffset.add(portBezel);
    portBezelGeo.dispose();

    const portBack = makeMesh('pod_hatch_viewport_core', makeLatheProfile([[0, 0], [0.105 * S, 0], [0.105 * S, 0.018 * S], [0, 0.018 * S]], 14), matCabinGlow, false);
    portBack.rotation.x = Math.PI * 0.5;
    portBack.position.set(-doorW * 0.5, 0.11 * S, 0.054 * S);
    hatchOffset.add(portBack);

    const portGlassGeo = makeLatheProfile([[0, 0], [0.112 * S, 0], [0.102 * S, 0.028 * S], [0, 0.036 * S]], 14);
    portGlassGeo.rotateX(Math.PI * 0.5);
    const portGlass = makeMesh('pod_hatch_viewport_glass', portGlassGeo, matGlass, false);
    portGlass.position.set(-doorW * 0.5, 0.11 * S, 0.068 * S);
    hatchOffset.add(portGlass);
    portGlassGeo.dispose();

    const grabHandle = makeMesh('pod_hatch_handle', makeRoundedBox(0.16 * S, 0.032 * S, 0.045 * S, 0.008 * S, 1, 2.5), matAccent);
    grabHandle.position.set(-doorW * 0.72, -0.14 * S, 0.078 * S);
    hatchOffset.add(grabHandle);

    // 6. 4-Quadrant RCS Thruster Pods around Upper-Mid Hull
    const rcsPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.24 * S, 0.14 * S, 0.032 * S, 2, 2.5));
    const rcsNozzleGeo = makeLatheProfile([[0, 0], [0.038 * S, 0], [0.026 * S, 0.055 * S], [0, 0.055 * S]], 10);
    const rRcs = evalHullR(L.rcsY);
    for (let q = 0; q < 4; q++) {
        const qa = (q * Math.PI * 0.5) + Math.PI * 0.25;
        const rcsGrp = makeGroup(`pod_rcs_group_${q + 1}`);
        rcsGrp.position.set(Math.sin(qa) * (rRcs - 0.02 * S), L.rcsY, Math.cos(qa) * (rRcs - 0.02 * S));
        rcsGrp.rotation.y = qa;
        rcsGrp.rotation.x = -coneTilt;
        animGroup.add(rcsGrp);

        rcsGrp.add(makeMesh(`pod_rcs_housing_${q + 1}`, rcsPodGeo, matTrim));
        for (const sy of [-0.065 * S, 0.065 * S]) {
            const noz = makeMesh(`pod_rcs_nozzle_${q + 1}_${sy > 0 ? 'u' : 'd'}`, rcsNozzleGeo, matMetal);
            noz.rotation.x = sy > 0 ? 0.22 : Math.PI - 0.22;
            noz.position.set(0, sy, 0.075 * S);
            rcsGrp.add(noz);
        }
    }
    rcsPodGeo.dispose();
    rcsNozzleGeo.dispose();

    // 7. Rear (-Z) Thermal Radiator Bay & Dual Oxygen Tanks (Back-3/4 Polish)
    const rearY = L.hullBotY + L.coneH * 0.44;
    const rRear = evalHullR(rearY);
    const rearMount = makeGroup('pod_rear_bay_mount');
    rearMount.position.set(0, rearY, -(rRear - 0.025 * S));
    rearMount.rotation.y = Math.PI;
    rearMount.rotation.x = -coneTilt;
    animGroup.add(rearMount);

    const radBayGeo = makeRecessedPanel(0.68 * S, 0.56 * S, 0.16 * S, 0.05 * S, 0.09 * S, 0.012 * S, { upAxis: '+z' });
    rearMount.add(markNamedPart(makeMesh('pod_radiator_bay', radBayGeo, matTrim)));
    radBayGeo.dispose();

    const louverGeo = makeRoundedBox(0.54 * S, 0.032 * S, 0.065 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < 5; f++) {
        const fin = makeMesh(`pod_radiator_louver_${f + 1}`, louverGeo, matMetal);
        fin.position.set(0, -0.16 * S + f * 0.08 * S, 0.045 * S);
        fin.rotation.x = 0.28;
        rearMount.add(fin);
    }
    louverGeo.dispose();

    const tankGeo = new THREE.SphereGeometry(0.125 * S, 14, 12);
    for (const sx of [-0.18 * S, 0.18 * S]) {
        const tank = makeMesh(`pod_o2_tank_${sx > 0 ? 'l' : 'r'}`, tankGeo, matAccent);
        tank.position.set(sx, -0.34 * S, 0.06 * S);
        rearMount.add(tank);
    }
    tankGeo.dispose();

    // 8. Asymmetric Side Umbilical Spine (-X) + Service Port (+X) & 512px/256px Decals
    const rPort = evalHullR(L.portY);
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.135 * S, 0], [0.135 * S, 0.04 * S],
        [0.105 * S, 0.04 * S], [0.105 * S, 0.16 * S], [0, 0.16 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const portMesh = markNamedPart(makeMesh(`pod_service_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matTrim));
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * (rPort - 0.04 * S), L.portY, 0);
        animGroup.add(portMesh);
    }
    flangeGeo.dispose();

    const umbilicalSpine = markNamedPart(makeMesh('pod_umbilical_spine', makeTaperedTube([
        [-(rPort + 0.03 * S), L.shieldTopY + 0.06 * S, -0.16 * S],
        [-(evalHullR(L.portY + 0.24 * S) + 0.04 * S), L.portY + 0.24 * S, -0.14 * S],
        [-(evalHullR(L.hullTopY - 0.18 * S) + 0.02 * S), L.hullTopY - 0.18 * S, -0.08 * S]
    ], [0.055 * S, 0.048 * S, 0.038 * S], 12, 10), matTrim));
    animGroup.add(umbilicalSpine);

    const gaugeHubGeo = makeLatheProfile([
        [0, 0], [0.12 * S, 0], [0.12 * S, 0.055 * S], [0.105 * S, 0.075 * S], [0, 0.075 * S]
    ], 16);
    gaugeHubGeo.rotateZ(Math.PI * 0.5);
    const gaugeHousing = makeMesh('pod_umbilical_gauge_housing', gaugeHubGeo, matMetal);
    gaugeHousing.position.set(-(rPort + 0.02 * S), L.portY + 0.24 * S, 0.18 * S);
    animGroup.add(gaugeHousing);
    gaugeHubGeo.dispose();

    const matDialDecal = makeCanvasDecal('mat_pod_pressure_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.28); ctx2d.stroke();
        ctx2d.fillStyle = '#EAEFF4';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('O2', w * 0.5, h * 0.78, w * 0.5);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25
    });
    mountSurfaceDecal('pod_pressure_dial', gaugeHousing, matDialDecal, [0.185 * S, 0.185 * S], {
        face: '-x', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const placardY = L.hullBotY + L.coneH * 0.58;
    const rPlacard = evalHullR(placardY);
    const placardMount = makeGroup('pod_insignia_mount');
    placardMount.position.set(rPlacard - 0.015 * S, placardY, 0.14 * S);
    placardMount.rotation.y = Math.PI * 0.5 - 0.16;
    placardMount.rotation.x = -coneTilt;
    animGroup.add(placardMount);

    const placardMesh = makeMesh('pod_mission_placard', makeRoundedBox(0.46 * S, 0.24 * S, 0.036 * S, 0.008 * S, 1, 2.5), matHull);
    placardMount.add(placardMesh);

    const matLivery = makeCanvasDecal('mat_pod_livery_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.hull;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.accent;
        ctx2d.fillRect(0, h * 0.78, w, h * 0.22);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.trim;
        ctx2d.font = 'bold 96px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('CM-07', 38, h * 0.56, w * 0.62);
        ctx2d.strokeStyle = pal.accent;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.80, h * 0.42, h * 0.22, 0, Math.PI * 2); ctx2d.stroke();
    }, { width: 512, height: 256, transparent: false });
    mountSurfaceDecal('pod_mission_livery', placardMesh, matLivery, [0.42 * S, 0.21 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: placardMount
    });

    // 9. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-(rPort + 0.12 * S), L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [rPort + 0.12 * S, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('top_stack', animGroup, [0, L.crownTopY + 0.23 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_capsule_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addCollider({
        name: 'col_heatshield_base',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.shieldTopY * 0.5, 0],
        halfExtents: [L.rShield, L.shieldTopY * 0.5, L.rShield],
        layer: 'mechanism'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}