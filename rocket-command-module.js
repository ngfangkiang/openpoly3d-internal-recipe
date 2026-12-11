// Asset: rocket_command_module | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'rocket_command_module',
    name: 'Rocket Command Module',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'openable_hatch'],
    sceneTags: ['rocket', 'command_module', 'spacecraft', 'capsule', 'orbital', 'space'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'apollo_silver', options: ['apollo_silver', 'ceramic_white', 'orbital_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        capsuleHeightRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.15, step: 0.03 },
        hasDockingProbe: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0, min: 0, max: 1, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Apollo Silver Capsule', values: { colorway: 'apollo_silver', accentColor: '', capsuleHeightRatio: 1.0, hasDockingProbe: true, openAmount: 0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Re-Entry Pod', values: { colorway: 'ceramic_white', accentColor: '', capsuleHeightRatio: 0.88, hasDockingProbe: false, openAmount: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Extended Orbital Module', values: { colorway: 'orbital_gold', accentColor: '', capsuleHeightRatio: 1.15, hasDockingProbe: true, openAmount: 0.35, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Orbital Docking', values: { colorway: 'apollo_silver', accentColor: '#00E5FF', capsuleHeightRatio: 1.03, hasDockingProbe: true, openAmount: 0.65, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ceramic Crew Capsule', values: { colorway: 'ceramic_white', accentColor: '#FF9E2C', capsuleHeightRatio: 0.94, hasDockingProbe: false, openAmount: 0, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['orbital_service_module', 'lunar_lander_module', 'eva_space_station_airlock', 'launch_pad_gantry_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['apollo_silver', 'ceramic_white', 'orbital_gold'], 'apollo_silver');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const capsuleHeightRatio = clamp(options.capsuleHeightRatio, 0.88, 1.15, 1.0);
    const hasDockingProbe = options.hasDockingProbe !== undefined ? Boolean(options.hasDockingProbe) : true;
    const openAmount = clamp(options.openAmount, 0, 1, 0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, capsuleHeightRatio, hasDockingProbe, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        apollo_silver: { hull: '#C6D0DA', trim: '#3B424D', shield: '#2A2E35', dock: '#DCE4EC', foil: '#D4A24C', stripe: '#C93B4B', glow: '#00E5FF' },
        ceramic_white: { hull: '#E5EAF0', trim: '#353C46', shield: '#262930', dock: '#B8C4D0', foil: '#C9963E', stripe: '#2F6FD6', glow: '#FF9E2C' },
        orbital_gold: { hull: '#D5B26E', trim: '#383E48', shield: '#282A30', dock: '#E0E6EE', foil: '#E0B85C', stripe: '#C93B4B', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.apollo_silver;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hShield = 0.36 * S;
    const hCone = 1.68 * S * capsuleHeightRatio;
    const rBase = 1.32 * S;
    const rShoulder = 1.40 * S;
    const rTop = 0.56 * S;
    const yDeckTop = hShield + hCone;
    const yDockRing = yDeckTop + 0.14 * S;
    const slopeAng = Math.atan2(rShoulder - rTop, hCone);

    const L = strictLayout({
        S,
        capsuleHeightRatio,
        hasDockingProbe,
        openAmount,
        hShield,
        hCone,
        rBase,
        rShoulder,
        rTop,
        yDeckTop,
        yDockRing,
        rDock: 0.44 * S,
        slopeAng,
        hatchW: 0.66 * S,
        hatchH: 0.78 * S,
        hatchD: 0.24 * S,
        hatchCenterY: hShield + hCone * 0.43,
        yPortA: yDockRing + (hasDockingProbe ? 0.68 * S : 0.16 * S)
    });

    const coneRadiusAtY = (y) => {
        const t = Math.max(0, Math.min(1, (y - L.hShield) / L.hCone));
        return L.rShoulder + (L.rTop - L.rShoulder) * t;
    };

    const matHull = makeMat('mat_cm_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.34, metalness: 0.48, hdrMetalness: 0.84, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_cm_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.46, metalness: 0.46, hdrMetalness: 0.80, microKind: 'metal'
    });
    const matShield = makeMat('mat_cm_heatshield', 'stone_mineral', {
        color: pal.shield, roughness: 0.88, metalness: 0.04, microKind: 'stone'
    });
    const matDock = makeMat('mat_cm_dock_metal', 'metal_hardware', {
        color: pal.dock, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matFoil = makeMat('mat_cm_kapton_foil', 'cloth_accent', {
        color: pal.foil, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, microKind: 'cloth_fold'
    });
    const matStripe = makeMat('mat_cm_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.42, metalness: 0.08
    });
    const matInterior = makeMat('mat_cm_interior', 'secondary_trim', {
        color: '#1C212A', roughness: 0.84, metalness: 0.06
    });
    const matGlass = makeMat('mat_cm_viewport_glass', 'glass_clear', {
        color: '#7BC8F6', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.72, depthWrite: false
    });
    const matGlow = makeMat('mat_cm_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.apollo_silver;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cm_hull) matByName.mat_cm_hull.color.set(p.hull);
        if (matByName.mat_cm_trim) matByName.mat_cm_trim.color.set(p.trim);
        if (matByName.mat_cm_heatshield) matByName.mat_cm_heatshield.color.set(p.shield);
        if (matByName.mat_cm_dock_metal) matByName.mat_cm_dock_metal.color.set(p.dock);
        if (matByName.mat_cm_kapton_foil) matByName.mat_cm_kapton_foil.color.set(p.foil);
        if (matByName.mat_cm_stripe) matByName.mat_cm_stripe.color.set(p.stripe);
        if (matByName.mat_cm_beacon) {
            matByName.mat_cm_beacon.color.set(g);
            setDayEmissive(matByName.mat_cm_beacon, g, 0.30);
            setNightEmissive(matByName.mat_cm_beacon, g, 1.60);
        }
    });

    const shieldGeo = makeLatheProfile([
        [0, 0],
        [L.rBase * 0.58, 0.02 * S],
        [L.rBase * 0.92, 0.10 * S],
        [L.rShoulder * 1.015, 0.22 * S],
        [L.rShoulder * 1.015, L.hShield],
        [L.rShoulder * 0.96, L.hShield + 0.02 * S],
        [0, L.hShield + 0.02 * S]
    ], 32);
    const heatShield = markNamedPart(makeMesh('cm_heat_shield', shieldGeo, matShield));
    animGroup.add(heatShield);
    shieldGeo.dispose();

    const hullGeo = makeLatheProfile([
        [0, L.hShield - 0.02 * S],
        [L.rShoulder, L.hShield - 0.02 * S],
        [L.rShoulder * 0.99, L.hShield + 0.08 * S],
        [L.rTop * 1.06, L.yDeckTop - 0.10 * S],
        [L.rTop, L.yDeckTop],
        [L.rTop * 0.88, L.yDeckTop + 0.02 * S],
        [0, L.yDeckTop + 0.02 * S]
    ], 32);
    const pressureHull = markNamedPart(makeMesh('cm_pressure_hull', hullGeo, matHull));
    animGroup.add(pressureHull);
    hullGeo.dispose();

    const aftCollarGeo = makeLatheProfile([
        [0, L.hShield - 0.03 * S],
        [L.rShoulder * 1.028, L.hShield - 0.03 * S],
        [L.rShoulder * 1.032, L.hShield + 0.055 * S],
        [L.rShoulder * 1.005, L.hShield + 0.075 * S],
        [0, L.hShield + 0.075 * S]
    ], 32);
    const aftCollar = markNamedPart(makeMesh('cm_aft_collar', aftCollarGeo, matTrim));
    animGroup.add(aftCollar);
    aftCollarGeo.dispose();

    const stripeGeo = makeLatheProfile([
        [coneRadiusAtY(L.hShield + L.hCone * 0.72) + 0.008 * S, L.hShield + L.hCone * 0.72],
        [coneRadiusAtY(L.hShield + L.hCone * 0.78) + 0.008 * S, L.hShield + L.hCone * 0.78],
        [coneRadiusAtY(L.hShield + L.hCone * 0.78) - 0.012 * S, L.hShield + L.hCone * 0.78],
        [coneRadiusAtY(L.hShield + L.hCone * 0.72) - 0.012 * S, L.hShield + L.hCone * 0.72]
    ], 32);
    animGroup.add(makeMesh('cm_mission_band', stripeGeo, matStripe));
    stripeGeo.dispose();

    const fwdDeckGeo = makeLatheProfile([
        [0, L.yDeckTop - 0.02 * S],
        [L.rTop * 0.94, L.yDeckTop - 0.02 * S],
        [L.rTop * 0.90, L.yDockRing],
        [L.rDock * 0.92, L.yDockRing],
        [0, L.yDockRing]
    ], 24);
    const fwdDeck = markNamedPart(makeMesh('cm_forward_deck', fwdDeckGeo, matTrim));
    animGroup.add(fwdDeck);
    fwdDeckGeo.dispose();

    const clampLugGeo = makeRoundedBox(0.08 * S, 0.11 * S, 0.09 * S, 0.014 * S, 1, 2.5);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const lug = makeMesh(`cm_aft_clamp_${i + 1}`, clampLugGeo, matDock);
        lug.position.set(Math.sin(ang) * (L.rShoulder * 1.02), L.hShield + 0.02 * S, Math.cos(ang) * (L.rShoulder * 1.02));
        lug.rotation.y = ang;
        animGroup.add(lug);
    }
    clampLugGeo.dispose();

    const mortarGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.11 * S, 0.045 * S], [0.09 * S, 0.055 * S], [0, 0.055 * S]
    ], 12);
    for (let m = 0; m < 3; m++) {
        const ang = (m / 3) * Math.PI * 2 + Math.PI / 6;
        const cap = makeMesh(`cm_chute_mortar_${m + 1}`, mortarGeo, matStripe);
        cap.position.set(Math.sin(ang) * (L.rTop * 0.76), L.yDeckTop + 0.03 * S, Math.cos(ang) * (L.rTop * 0.76));
        animGroup.add(cap);
    }
    mortarGeo.dispose();

    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.048 * S, 0], [0.042 * S, 0.035 * S], [0, 0.035 * S]], 10);
    const beaconLensGeo = new THREE.SphereGeometry(0.036 * S, 10, 8);
    for (let b = 0; b < 4; b++) {
        const ang = (b / 4) * Math.PI * 2 + Math.PI / 4;
        const rB = L.rTop * 0.90;
        const bBase = makeMesh(`cm_nav_base_${b + 1}`, beaconBaseGeo, matTrim);
        bBase.position.set(Math.sin(ang) * rB, L.yDeckTop - 0.01 * S, Math.cos(ang) * rB);
        const bLens = makeMesh(`cm_nav_strobe_${b + 1}`, beaconLensGeo, matGlow, false);
        bLens.position.set(Math.sin(ang) * rB, L.yDeckTop + 0.04 * S, Math.cos(ang) * rB);
        animGroup.add(bBase, bLens);
    }
    beaconBaseGeo.dispose();
    beaconLensGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.yDockRing + 0.02 * S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const dockCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rDock, L.rDock * 0.84, 0.44), 0.11 * S, 0.012 * S, { axis: 'z', bevelSegments: 1 }));
    dockCogGeo.rotateX(Math.PI * 0.5);
    const dockRing = markNamedPart(makeMesh('cm_docking_ring', dockCogGeo, matDock));
    dockRing.position.set(0, 0.055 * S, 0);
    rotorPivot.add(dockRing);
    dockCogGeo.dispose();

    const dockSleeveGeo = makeLatheProfile([
        [0, 0], [L.rDock * 0.72, 0], [L.rDock * 0.72, 0.14 * S], [L.rDock * 0.56, 0.16 * S], [0, 0.16 * S]
    ], 20);
    rotorPivot.add(makeMesh('cm_docking_sleeve', dockSleeveGeo, matTrim));
    dockSleeveGeo.dispose();

    const latchGeo = makeRoundedBox(0.065 * S, 0.09 * S, 0.12 * S, 0.012 * S, 1, 2.5);
    for (let l = 0; l < 4; l++) {
        const ang = (l / 4) * Math.PI * 2;
        const latch = makeMesh(`cm_dock_latch_${l + 1}`, latchGeo, matDock);
        latch.position.set(Math.sin(ang) * (L.rDock * 0.78), 0.11 * S, Math.cos(ang) * (L.rDock * 0.78));
        latch.rotation.y = ang;
        rotorPivot.add(latch);
    }
    latchGeo.dispose();

    if (L.hasDockingProbe) {
        const probeCollarGeo = makeLatheProfile([
            [0, 0.14 * S], [0.22 * S, 0.14 * S], [0.19 * S, 0.25 * S], [0.11 * S, 0.28 * S], [0, 0.28 * S]
        ], 16);
        rotorPivot.add(makeMesh('cm_probe_foil_collar', probeCollarGeo, matFoil));
        probeCollarGeo.dispose();

        const probeShaftGeo = makeLatheProfile([
            [0, 0.25 * S], [0.065 * S, 0.25 * S], [0.055 * S, 0.56 * S], [0.095 * S, 0.62 * S], [0.045 * S, 0.68 * S], [0, 0.68 * S]
        ], 14);
        rotorPivot.add(markNamedPart(makeMesh('cm_docking_probe_spire', probeShaftGeo, matDock)));
        probeShaftGeo.dispose();

        for (let p = 0; p < 3; p++) {
            const ang = (p / 3) * Math.PI * 2;
            const pBase = [Math.sin(ang) * (L.rDock * 0.58), 0.14 * S, Math.cos(ang) * (L.rDock * 0.58)];
            const pTip = [Math.sin(ang) * (0.06 * S), 0.52 * S, Math.cos(ang) * (0.06 * S)];
            makeStrutBetween(`cm_probe_strut_${p + 1}`, pBase, pTip, [0.022 * S, 0.016 * S], matDock, { embed: 0.02 * S, parent: rotorPivot });
        }

        const targetRingGeo = new THREE.TorusGeometry(0.11 * S, 0.014 * S, 8, 16);
        targetRingGeo.rotateX(Math.PI * 0.5);
        const targetRing = makeMesh('cm_probe_beacon_ring', targetRingGeo, matGlow, false);
        targetRing.position.set(0, 0.60 * S, 0);
        rotorPivot.add(targetRing);
        targetRingGeo.dispose();
    }

    const rAtHatch = coneRadiusAtY(L.hatchCenterY);
    const hatchMount = new THREE.Group();
    hatchMount.name = 'cm_hatch_mount';
    hatchMount.position.set(0, L.hatchCenterY, rAtHatch - 0.05 * S);
    hatchMount.rotation.x = -L.slopeAng;
    animGroup.add(hatchMount);

    const vestibuleGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.hatchW, L.hatchH, L.hatchD, 0.075 * S, 0.15 * S, 0.018 * S, { face: '+z' }));
    const hatchHousing = markNamedPart(makeMesh('cm_hatch_vestibule', vestibuleGeo, matTrim));
    hatchMount.add(hatchHousing);
    vestibuleGeo.dispose();

    const innerBackGeo = makeRoundedBox(L.hatchW - 0.16 * S, L.hatchH - 0.16 * S, 0.025 * S, 0.006 * S, 1, 2.4);
    const innerBack = makeMesh('cm_airlock_bulkhead', innerBackGeo, matInterior);
    innerBack.position.set(0, 0, -0.02 * S);
    hatchMount.add(innerBack);
    innerBackGeo.dispose();

    const cabinStripGeo = makeRoundedBox(L.hatchW * 0.52, 0.045 * S, 0.02 * S, 0.006 * S, 1, 2.4);
    const cabinStrip = makeMesh('cm_airlock_console_glow', cabinStripGeo, matGlow, false);
    cabinStrip.position.set(0, L.hatchH * 0.20, 0.002 * S);
    hatchMount.add(cabinStrip);
    cabinStripGeo.dispose();

    const hatchPivot = markNamedPart(mountPivotAtLocal('hatch_pivot', hatchMount, [-L.hatchW * 0.44, 0, L.hatchD * 0.5 + 0.012 * S], {
        role: 'door_hinge', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-85, 0] }, defaultOpenRatio: openAmount
    }));
    const hatchOffset = makeOffsetGroup(hatchPivot, 'hatch_offset', { rot: [0, -openAmount * 1.15, 0] });

    const hatchSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hatchW * 0.88, L.hatchH * 0.88, 0.055 * S, 0.022 * S, 2, 2.5));
    const hatchDoor = markNamedPart(makeMesh('cm_crew_hatch_door', hatchSlabGeo, matHull));
    hatchDoor.position.set(L.hatchW * 0.44, 0, 0.028 * S);
    hatchOffset.add(hatchDoor);
    hatchSlabGeo.dispose();

    const hatchPortFrameGeo = makeLatheProfile([[0.095 * S, 0], [0.135 * S, 0], [0.135 * S, 0.036 * S], [0.095 * S, 0.036 * S]], 16);
    hatchPortFrameGeo.rotateX(Math.PI * 0.5);
    const hatchPortFrame = makeMesh('cm_hatch_porthole_bezel', hatchPortFrameGeo, matTrim);
    hatchPortFrame.position.set(L.hatchW * 0.44, 0.11 * S, 0.048 * S);
    hatchOffset.add(hatchPortFrame);
    hatchPortFrameGeo.dispose();

    const hatchGlassGeo = makeLatheProfile([[0, 0], [0.098 * S, 0], [0.098 * S, 0.018 * S], [0, 0.018 * S]], 16);
    hatchGlassGeo.rotateX(Math.PI * 0.5);
    const hatchGlass = makeMesh('cm_hatch_porthole_glass', hatchGlassGeo, matGlass, false);
    hatchGlass.position.set(L.hatchW * 0.44, 0.11 * S, 0.054 * S);
    hatchOffset.add(hatchGlass);
    hatchGlassGeo.dispose();

    const handleGeo = makeRoundedBox(0.14 * S, 0.032 * S, 0.045 * S, 0.008 * S, 1, 2.5);
    const hatchHandle = makeMesh('cm_hatch_eva_handle', handleGeo, matDock);
    hatchHandle.position.set(L.hatchW * 0.72, -0.08 * S, 0.068 * S);
    hatchOffset.add(hatchHandle);
    handleGeo.dispose();

    const hingeGeo = makeLatheProfile([[0, -0.045 * S], [0.026 * S, -0.045 * S], [0.026 * S, 0.045 * S], [0, 0.045 * S]], 10);
    for (const sy of [-1, 1]) {
        const kn = makeMesh(`cm_hatch_hinge_${sy > 0 ? 'top' : 'bot'}`, hingeGeo, matDock);
        kn.position.set(-L.hatchW * 0.44, sy * L.hatchH * 0.28, L.hatchD * 0.5 + 0.012 * S);
        hatchMount.add(kn);
    }
    hingeGeo.dispose();

    const matMissionDecal = makeCanvasDecal('mat_cm_mission_livery', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#181E28';
        ctx2d.fillRect(16, 20, w - 32, h - 40);
        ctx2d.strokeStyle = pal.stripe;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(24, 28, w - 48, h - 56);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CM-09', w * 0.5, h * 0.42, w - 72);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('ORBITAL COMMAND', w * 0.5, h * 0.72, w - 72);
    }, { width: 512, height: 224, dayEmissive: glowHex, dayEmissiveIntensity: 0.12, nightEmissive: glowHex, nightEmissiveIntensity: 0.55 });

    const plaqueBacking = makeMesh('cm_livery_plaque', makeRoundedBox(0.56 * S, 0.24 * S, 0.05 * S, 0.012 * S, 1, 2.5), matTrim);
    const yPlaque = L.hShield + L.hCone * 0.80;
    plaqueBacking.position.set(0, yPlaque, coneRadiusAtY(yPlaque) - 0.008 * S);
    plaqueBacking.rotation.x = -L.slopeAng;
    animGroup.add(plaqueBacking);
    mountSurfaceDecal('cm_mission_insignia', plaqueBacking, matMissionDecal, [0.50 * S, 0.20 * S], {
        face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const yWin = L.hShield + L.hCone * 0.56;
    const rWin = coneRadiusAtY(yWin);
    const winFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.38 * S, 0.28 * S, 0.16 * S, 0.048 * S, 0.09 * S, 0.014 * S, { face: '+z' }));
    const winGlassGeo = makeRoundedBox(0.28 * S, 0.18 * S, 0.02 * S, 0.006 * S, 1, 2.4);
    const winGlowGeo = makeRoundedBox(0.22 * S, 0.032 * S, 0.015 * S, 0.004 * S, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const az = sgn * (56 * Math.PI / 180);
        const winGrp = new THREE.Group();
        winGrp.name = `cm_viewport_grp_${sgn > 0 ? 'l' : 'r'}`;
        winGrp.position.set(Math.sin(az) * (rWin - 0.04 * S), yWin, Math.cos(az) * (rWin - 0.04 * S));
        winGrp.rotation.order = 'YXZ';
        winGrp.rotation.y = az;
        winGrp.rotation.x = -L.slopeAng;
        winGrp.add(markNamedPart(makeMesh(`cm_viewport_frame_${sgn > 0 ? 'l' : 'r'}`, winFrameGeo, matTrim)));
        const wg = makeMesh(`cm_viewport_glass_${sgn > 0 ? 'l' : 'r'}`, winGlassGeo, matGlass, false);
        wg.position.set(0, 0, 0.038 * S);
        const wl = makeMesh(`cm_viewport_glow_${sgn > 0 ? 'l' : 'r'}`, winGlowGeo, matGlow, false);
        wl.position.set(0, -0.05 * S, 0.005 * S);
        winGrp.add(wg, wl);
        animGroup.add(winGrp);
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    winGlowGeo.dispose();

    const rcsPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.26 * S, 0.20 * S, 0.03 * S, 2, 2.5));
    const rcsNozzleGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.056 * S, 0.095 * S], [0.044 * S, 0.095 * S], [0.020 * S, 0.015 * S], [0, 0.015 * S]
    ], 12);
    const yRcs = L.hShield + L.hCone * 0.24;
    const rRcs = coneRadiusAtY(yRcs);
    const rcsAngles = [45, -45, 135, -135];
    rcsAngles.forEach((deg, idx) => {
        const az = deg * Math.PI / 180;
        const podGrp = new THREE.Group();
        podGrp.name = `cm_rcs_pod_${idx + 1}`;
        podGrp.position.set(Math.sin(az) * (rRcs - 0.04 * S), yRcs, Math.cos(az) * (rRcs - 0.04 * S));
        podGrp.rotation.y = az;
        podGrp.add(makeMesh(`cm_rcs_fairing_${idx + 1}`, rcsPodGeo, matTrim));

        for (const sx of [-1, 1]) {
            const noz = makeMesh(`cm_rcs_nozzle_${idx + 1}_${sx > 0 ? 'l' : 'r'}`, rcsNozzleGeo, matDock);
            noz.position.set(sx * 0.068 * S, 0, 0.08 * S);
            noz.rotation.x = Math.PI * 0.5;
            podGrp.add(noz);
        }
        animGroup.add(podGrp);

        addSocket(
            `thruster_fx_${idx + 1}`,
            animGroup,
            [Math.sin(az) * (rRcs + 0.14 * S), yRcs, Math.cos(az) * (rRcs + 0.14 * S)],
            [0, az, 0],
            { accepts: ['vfx_thruster'] }
        );
    });
    rcsPodGeo.dispose();
    rcsNozzleGeo.dispose();

    const yRearBay = L.hShield + L.hCone * 0.44;
    const rRearBay = coneRadiusAtY(yRearBay);
    const rearGrp = new THREE.Group();
    rearGrp.name = 'cm_rear_service_bay';
    rearGrp.position.set(0, yRearBay, -(rRearBay - 0.04 * S));
    rearGrp.rotation.order = 'YXZ';
    rearGrp.rotation.y = Math.PI;
    rearGrp.rotation.x = -L.slopeAng;
    animGroup.add(rearGrp);

    const radPanelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.68 * S, 0.52 * S, 0.18 * S, 0.055 * S, 0.08 * S, 0.015 * S, { face: '+z' }));
    rearGrp.add(markNamedPart(makeMesh('cm_rear_radiator_bay', radPanelGeo, matTrim)));
    radPanelGeo.dispose();

    const vaneGeo = makeRoundedBox(0.54 * S, 0.028 * S, 0.06 * S, 0.006 * S, 1, 2.5);
    for (let v = 0; v < 4; v++) {
        const vane = makeMesh(`cm_radiator_vane_${v + 1}`, vaneGeo, matDock);
        vane.position.set(0, -0.14 * S + v * 0.092 * S, 0.045 * S);
        rearGrp.add(vane);
    }
    vaneGeo.dispose();

    const gaugeCapGeo = makeLatheProfile([[0, 0], [0.125 * S, 0], [0.125 * S, 0.04 * S], [0, 0.04 * S]], 16);
    gaugeCapGeo.rotateX(Math.PI * 0.5);
    const gaugeCap = makeMesh('cm_telemetry_gauge_cap', gaugeCapGeo, matDock);
    gaugeCap.position.set(0.24 * S, 0.34 * S, 0.05 * S);
    rearGrp.add(gaugeCap);
    gaugeCapGeo.dispose();

    const matGaugeDial = makeCanvasDecal('mat_cm_pressure_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.28); ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.25 });
    mountSurfaceDecal('cm_pressure_gauge_face', gaugeCap, matGaugeDial, [0.21 * S, 0.21 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: rearGrp
    });

    const umbAz = -148 * Math.PI / 180;
    const pUmbBot = [Math.sin(umbAz) * (coneRadiusAtY(L.hShield + 0.14 * S) - 0.02 * S), L.hShield + 0.14 * S, Math.cos(umbAz) * (coneRadiusAtY(L.hShield + 0.14 * S) - 0.02 * S)];
    const pUmbTop = [Math.sin(umbAz) * (coneRadiusAtY(L.yDeckTop - 0.18 * S) - 0.02 * S), L.yDeckTop - 0.18 * S, Math.cos(umbAz) * (coneRadiusAtY(L.yDeckTop - 0.18 * S) - 0.02 * S)];
    makeStrutBetween('cm_umbilical_raceway', pUmbBot, pUmbTop, [0.095 * S, 0.072 * S], matFoil, { embed: 0.04 * S, parent: animGroup });

    const dishAz = 114 * Math.PI / 180;
    const yDishBase = L.hShield + L.hCone * 0.62;
    const rDishBase = coneRadiusAtY(yDishBase);
    const pDishRoot = [Math.sin(dishAz) * (rDishBase - 0.06 * S), yDishBase, Math.cos(dishAz) * (rDishBase - 0.06 * S)];
    const pDishTip = [Math.sin(dishAz) * (rDishBase + 0.34 * S), yDishBase + 0.18 * S, Math.cos(dishAz) * (rDishBase + 0.34 * S)];
    makeStrutBetween('cm_sband_mast', pDishRoot, pDishTip, [0.042 * S, 0.032 * S], matTrim, { embed: 0.03 * S, parent: animGroup });

    const dishGeo = makeLatheProfile([
        [0, 0], [0.06 * S, 0.005 * S], [0.24 * S, 0.075 * S], [0.25 * S, 0.09 * S], [0.22 * S, 0.09 * S], [0.05 * S, 0.025 * S], [0, 0.025 * S]
    ], 18);
    const sbandDish = markNamedPart(makeMesh('cm_sband_dish', dishGeo, matDock));
    sbandDish.position.set(pDishTip[0], pDishTip[1], pDishTip[2]);
    sbandDish.rotation.order = 'YXZ';
    sbandDish.rotation.y = dishAz;
    sbandDish.rotation.x = 0.62;
    animGroup.add(sbandDish);
    dishGeo.dispose();

    const feedGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.018 * S, 0.16 * S], [0.038 * S, 0.19 * S], [0, 0.21 * S]], 10);
    const feedHorn = makeMesh('cm_sband_feedhorn', feedGeo, matFoil);
    feedHorn.position.set(0, 0.02 * S, 0);
    sbandDish.add(feedHorn);
    feedGeo.dispose();

    const aftPortGeo = makeLatheProfile([
        [0, 0], [0.14 * S, 0], [0.14 * S, 0.04 * S], [0.105 * S, 0.04 * S], [0.105 * S, 0.12 * S], [0, 0.12 * S]
    ], 14);
    aftPortGeo.rotateX(-Math.PI * 0.5);
    const aftPort = makeMesh('cm_aft_umbilical_port', aftPortGeo, matDock);
    aftPort.position.set(-0.26 * S, L.hShield + 0.22 * S, -(coneRadiusAtY(L.hShield + 0.22 * S) - 0.02 * S));
    animGroup.add(aftPort);
    aftPortGeo.dispose();

    addSocket('port_a', animGroup, [0, L.yPortA, 0], [-Math.PI * 0.5, 0, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [-0.26 * S, L.hShield + 0.22 * S, -(coneRadiusAtY(L.hShield + 0.22 * S) + 0.10 * S)], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider([heatShield, pressureHull], { name: 'col_capsule_hull', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([fwdDeck, rotorPivot], { name: 'col_capsule_dock', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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