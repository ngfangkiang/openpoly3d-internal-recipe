// Asset: rocket_launch_clamp | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'rocket_launch_clamp',
    name: 'Rocket Launch Clamp',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'hydraulic_clamp', 'pipe_ports'],
    sceneTags: ['rocket', 'launch_clamp', 'launchpad', 'space', 'machinery', 'hydraulic', 'aerospace'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'nasa_hazard', options: ['nasa_hazard', 'orbital_white', 'industrial_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.1 },
        hasBlastShield: { type: 'boolean', group: 'structure', default: true },
        hasUmbilicalMast: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Hazard Clamped Ready', values: { colorway: 'nasa_hazard', accentColor: '', scale: 1.0, openAmount: 0.0, hasBlastShield: true, hasUmbilicalMast: true, nightMode: false } },
        compact_min: { label: 'Compact Pad Clamp', values: { colorway: 'industrial_slate', accentColor: '', scale: 0.85, openAmount: 0.0, hasBlastShield: false, hasUmbilicalMast: false, nightMode: false } },
        grand_max: { label: 'Heavy Orbital Hold-Down', values: { colorway: 'orbital_white', accentColor: '', scale: 1.18, openAmount: 0.1, hasBlastShield: true, hasUmbilicalMast: true, nightMode: false } },
        night_or_state: { label: 'Night Liftoff Release', values: { colorway: 'nasa_hazard', accentColor: '#FF9E2C', scale: 1.0, openAmount: 0.85, hasBlastShield: true, hasUmbilicalMast: false, nightMode: true } },
        alt_silhouette: { label: 'Orbital Umbilical Open', values: { colorway: 'orbital_white', accentColor: '#00E5FF', scale: 1.05, openAmount: 0.45, hasBlastShield: false, hasUmbilicalMast: true, nightMode: false } }
    },
    relatedAssets: ['orbital_launch_tower', 'cryo_fuel_manifold', 'rocket_booster_stage', 'launchpad_flame_trench'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['nasa_hazard', 'orbital_white', 'industrial_slate'], 'nasa_hazard');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const S = clamp(options.scale, 0.85, 1.2, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasBlastShield = options.hasBlastShield !== undefined ? Boolean(options.hasBlastShield) : true;
    const hasUmbilicalMast = options.hasUmbilicalMast !== undefined ? Boolean(options.hasUmbilicalMast) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, scale: S, openAmount, hasBlastShield, hasUmbilicalMast, nightMode });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        nasa_hazard: { housing: '#D97B29', dark: '#363D47', gear: '#D4A24C', concrete: '#5A616C', pad: '#2A2F38', glow: '#FF9E2C' },
        orbital_white: { housing: '#DCE4EC', dark: '#3A4350', gear: '#B8C4D0', concrete: '#646C78', pad: '#282E36', glow: '#00E5FF' },
        industrial_slate: { housing: '#4A5564', dark: '#2D333C', gear: '#C8A252', concrete: '#4F5660', pad: '#232830', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.nasa_hazard;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        openAmount,
        openRad: openAmount * (55 * Math.PI / 180),
        hasBlastShield,
        hasUmbilicalMast,
        plinthW: 1.48 * S,
        plinthH: 0.16 * S,
        plinthD: 1.56 * S,
        deckW: 1.32 * S,
        deckH: 0.08 * S,
        deckD: 1.38 * S,
        baseH: 0.24 * S,
        stanchionX: 0.30 * S,
        stanchionThick: 0.13 * S,
        trunnionY: 0.92 * S,
        trunnionZ: 0.14 * S,
        manifoldW: 0.88 * S,
        manifoldH: 0.66 * S,
        manifoldD: 0.48 * S,
        manifoldZ: -0.38 * S,
        portY: 0.48 * S,
        rGear: 0.22 * S,
        rRotor: 0.15 * S,
        rTrunnion: 0.11 * S,
        armLen: 0.64 * S
    });

    const matConcrete = makeMat('mat_clamp_concrete', 'stone_mineral', { color: pal.concrete, roughness: 0.88, metalness: 0.04 });
    const matHousing = makeMat('mat_clamp_housing', 'primary_surface', { color: pal.housing, roughness: 0.40, metalness: 0.42, hdrMetalness: 0.72, microKind: 'panel_lines' });
    const matDark = makeMat('mat_clamp_dark', 'secondary_trim', { color: pal.dark, roughness: 0.44, metalness: 0.50, hdrMetalness: 0.82, microKind: 'metal' });
    const matRubber = makeMat('mat_clamp_rubber', 'secondary_trim', { color: pal.pad, roughness: 0.84, metalness: 0.04, microKind: 'rubber' });
    const matGear = makeMat('mat_clamp_gear', 'metal_hardware', { color: pal.gear, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_clamp_rotor', 'metal_hardware', { color: '#B8C4D0', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y' });
    const matChrome = makeMat('mat_clamp_chrome', 'metal_hardware', { color: '#D6E0EA', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92 });
    const matGlow = makeMat('mat_clamp_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.nasa_hazard;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_clamp_concrete) matByName.mat_clamp_concrete.color.set(p.concrete);
        if (matByName.mat_clamp_housing) matByName.mat_clamp_housing.color.set(p.housing);
        if (matByName.mat_clamp_dark) matByName.mat_clamp_dark.color.set(p.dark);
        if (matByName.mat_clamp_rubber) matByName.mat_clamp_rubber.color.set(p.pad);
        if (matByName.mat_clamp_gear) matByName.mat_clamp_gear.color.set(p.gear);
        if (matByName.mat_clamp_beacon) {
            matByName.mat_clamp_beacon.color.set(g);
            setDayEmissive(matByName.mat_clamp_beacon, g, 0.30);
            setNightEmissive(matByName.mat_clamp_beacon, g, 1.55);
        }
    });

    // 1. Concrete Plinth & Stepped Steel Anchor Deck
    const plinth = markNamedPart(makeMesh('clamp_concrete_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.03 * S, 2, 2.5), matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const deck = markNamedPart(makeMesh('clamp_steel_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH + 0.015 * S, L.deckD, 0.02 * S, 2, 2.55)), matDark));
    deck.position.set(0, L.plinthH + L.deckH * 0.5 - 0.0075 * S, 0);
    animGroup.add(deck);

    const boltGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.044 * S, 0.022 * S], [0.032 * S, 0.022 * S], [0.032 * S, 0.056 * S], [0, 0.056 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`clamp_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
            bolt.position.set(sx * (L.deckW * 0.43), L.baseH - 0.008 * S, sz * (L.deckD * 0.42));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    const tieLugGeo = makeRoundedBox(0.14 * S, 0.08 * S, 0.16 * S, 0.014 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const lug = makeMesh(`clamp_front_tie_lug_${sx > 0 ? 'l' : 'r'}`, tieLugGeo, matHousing);
        lug.position.set(sx * 0.44 * S, L.baseH + 0.025 * S, 0.56 * S);
        animGroup.add(lug);
    }
    tieLugGeo.dispose();

    // 2. Twin A-Frame Stanchions & Trunnion Bearing Assembly
    const stanchionPts = [
        [-0.22 * S, L.baseH - 0.02 * S],
        [0.44 * S, L.baseH - 0.02 * S],
        [0.32 * S, L.trunnionY + 0.12 * S],
        [0.02 * S, L.trunnionY + 0.14 * S],
        [-0.22 * S, L.baseH + 0.44 * S]
    ];
    const stanchionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stanchionPts, L.stanchionThick, 0.016 * S, { axis: 'x', cornerRadius: 0.03 * S, bevelSegments: 2 }));
    const stanchionL = markNamedPart(makeMesh('clamp_stanchion_l', stanchionGeo, matHousing));
    const stanchionR = markNamedPart(makeMesh('clamp_stanchion_r', stanchionGeo, matHousing));
    stanchionL.position.set(L.stanchionX, 0, 0);
    stanchionR.position.set(-L.stanchionX, 0, 0);
    animGroup.add(stanchionL, stanchionR);
    stanchionGeo.dispose();

    const crossBeam = makeMesh('clamp_cross_beam', makeRoundedBox(L.stanchionX * 2.0, 0.14 * S, 0.18 * S, 0.018 * S, 1, 2.5), matDark);
    crossBeam.position.set(0, L.baseH + 0.34 * S, -0.06 * S);
    animGroup.add(crossBeam);

    const collarGeo = makeLatheProfile([
        [0, -0.045 * S], [L.rTrunnion * 1.32, -0.045 * S], [L.rTrunnion * 1.32, 0.035 * S],
        [L.rTrunnion * 1.05, 0.055 * S], [0, 0.055 * S]
    ], 14);
    for (const sx of [-1, 1]) {
        const collar = makeMesh(`clamp_trunnion_collar_${sx > 0 ? 'l' : 'r'}`, collarGeo, matDark);
        collar.rotation.z = -sx * Math.PI * 0.5;
        collar.position.set(sx * (L.stanchionX + L.stanchionThick * 0.46), L.trunnionY, L.trunnionZ);
        animGroup.add(collar);
    }
    collarGeo.dispose();

    const shaftGeo = makeLatheProfile([[0, -0.45 * S], [0.062 * S, -0.45 * S], [0.062 * S, 0.47 * S], [0, 0.47 * S]], 12);
    shaftGeo.rotateZ(-Math.PI * 0.5);
    const trunnionShaft = makeMesh('clamp_trunnion_shaft', shaftGeo, matChrome);
    trunnionShaft.position.set(0, L.trunnionY, L.trunnionZ);
    animGroup.add(trunnionShaft);
    shaftGeo.dispose();

    const clevisGeo = makeRoundedBox(0.045 * S, 0.16 * S, 0.14 * S, 0.01 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const ear = makeMesh(`clamp_piston_clevis_${sx > 0 ? 'l' : 'r'}`, clevisGeo, matDark);
        ear.position.set(sx * 0.075 * S, L.baseH + 0.07 * S, 0.34 * S);
        animGroup.add(ear);
    }
    clevisGeo.dispose();

    // 3. Rear Hydraulic Manifold, Pipe Flanges, Cooling Fins, Decals & Beacon
    const manifold = markNamedPart(makeMesh('clamp_manifold_housing', bakeConvexEdgeHighlight(makeRoundedBox(L.manifoldW, L.manifoldH, L.manifoldD, 0.035 * S, 2, 2.55)), matDark));
    const manifoldCenterY = L.baseH + L.manifoldH * 0.5 - 0.015 * S;
    manifold.position.set(0, manifoldCenterY, L.manifoldZ);
    animGroup.add(manifold);

    const finGeo = makeRoundedBox(0.68 * S, 0.028 * S, 0.06 * S, 0.007 * S, 1, 2.6);
    for (let i = 0; i < 4; i++) {
        const fin = makeMesh(`clamp_cooling_fin_${i + 1}`, finGeo, matHousing);
        fin.position.set(0, L.baseH + 0.08 * S + i * 0.078 * S, L.manifoldZ - L.manifoldD * 0.5 - 0.02 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.16 * S, 0.04 * S], [0.125 * S, 0.04 * S],
        [0.125 * S, 0.16 * S], [0.092 * S, 0.16 * S], [0.092 * S, 0.02 * S], [0, 0.02 * S]
    ], 14);
    for (const sx of [-1, 1]) {
        const flange = makeMesh(`clamp_pipe_flange_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matChrome);
        flange.rotation.z = -sx * Math.PI * 0.5;
        flange.position.set(sx * (L.manifoldW * 0.5 - 0.015 * S), L.portY, L.manifoldZ);
        animGroup.add(flange);
    }
    flangeGeo.dispose();

    const matGauge = makeCanvasDecal('mat_clamp_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#161B22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#3FB950';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.31, Math.PI * 0.85, Math.PI * 1.55); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.31, Math.PI * 1.60, Math.PI * 2.15); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 11;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.28); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.5);
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });
    mountSurfaceDecal('clamp_pressure_gauge', manifold, matGauge, [0.20 * S, 0.20 * S], {
        face: '-z', shape: 'circle', offsetUV: [0, 0.16 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    const gaugeRimGeo = new THREE.TorusGeometry(0.106 * S, 0.013 * S, 8, 16);
    const gaugeRim = makeMesh('clamp_gauge_bezel', gaugeRimGeo, matGear);
    gaugeRim.position.set(0, manifoldCenterY + 0.16 * S, L.manifoldZ - L.manifoldD * 0.5 - 0.005 * S);
    animGroup.add(gaugeRim);
    gaugeRimGeo.dispose();

    const matStencil = makeCanvasDecal('mat_clamp_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#F5B82E';
        for (let i = -2; i < 8; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 44, 0); ctx2d.lineTo(i * 44 + 22, 0);
            ctx2d.lineTo(i * 44 - 6, 36); ctx2d.lineTo(i * 44 - 28, 36);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CLAMP-04', w * 0.5, h * 0.78, w * 0.88);
    }, { width: 256, height: 128 });
    mountSurfaceDecal('clamp_hazard_stencil', manifold, matStencil, [0.30 * S, 0.15 * S], {
        face: '+x', offsetUV: [0, 0.17 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    const beaconBase = makeMesh('clamp_beacon_base', makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.036 * S], [0.052 * S, 0.056 * S], [0, 0.056 * S]], 10), matDark);
    beaconBase.position.set(0.30 * S, L.baseH + L.manifoldH - 0.02 * S, L.manifoldZ);
    const beaconDome = makeMesh('clamp_status_beacon', new THREE.SphereGeometry(0.056 * S, 10, 8), matGlow, false);
    beaconDome.position.set(0.30 * S, L.baseH + L.manifoldH + 0.048 * S, L.manifoldZ);
    animGroup.add(beaconBase, beaconDome);

    // 4. Concentric Rotary Drive Gear (gear_pivot, X-axis, radial_x)
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.stanchionX + L.stanchionThick * 0.5 + 0.075 * S, L.trunnionY, L.trunnionZ], {
        role: 'drive_gear', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] }, idleMotion: { spinRpm: 12, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(14, L.rGear, L.rGear * 0.78, 0.46), 0.07 * S, 0.01 * S, { axis: 'x', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('clamp_drive_gear', cogGeo, matGear)));
    cogGeo.dispose();
    const gearHubGeo = makeLatheProfile([[0, -0.055 * S], [0.088 * S, -0.055 * S], [0.088 * S, 0.055 * S], [0, 0.055 * S]], 12);
    gearHubGeo.rotateZ(-Math.PI * 0.5);
    gearPivot.add(makeMesh('clamp_gear_hub', gearHubGeo, matDark));
    gearHubGeo.dispose();

    // 5. Top Cryo-Purge Vent Turbine (rotor_pivot, Y-axis, radial_y)
    const shroudGeo = makeLatheProfile([
        [L.rRotor * 1.12, 0], [L.rRotor * 1.32, 0], [L.rRotor * 1.32, 0.09 * S],
        [L.rRotor * 1.12, 0.09 * S], [L.rRotor * 1.12, 0]
    ], 16);
    const ventShroud = makeMesh('clamp_vent_shroud', shroudGeo, matHousing);
    ventShroud.position.set(-0.08 * S, L.baseH + L.manifoldH - 0.025 * S, L.manifoldZ);
    animGroup.add(ventShroud);
    shroudGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [-0.08 * S, L.baseH + L.manifoldH + 0.02 * S, L.manifoldZ], {
        role: 'vent_turbine', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 42, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rotorHubGeo = makeLatheProfile([[0, -0.025 * S], [0.048 * S, -0.025 * S], [0.048 * S, 0.032 * S], [0, 0.032 * S]], 10);
    rotorPivot.add(makeMesh('clamp_vent_hub', rotorHubGeo, matDark));
    rotorHubGeo.dispose();
    const bladeGeo = makeRoundedBox(L.rRotor * 0.92, 0.016 * S, 0.046 * S, 0.005 * S, 1, 2.5);
    for (let b = 0; b < 4; b++) {
        const ang = (b * Math.PI) * 0.5;
        const bladeHolder = new THREE.Group();
        bladeHolder.rotation.y = ang;
        const blade = makeMesh(`clamp_vent_blade_${b + 1}`, bladeGeo, matRotor);
        blade.position.set(L.rRotor * 0.50, 0.004 * S, 0);
        blade.rotation.x = 0.28;
        bladeHolder.add(blade);
        rotorPivot.add(bladeHolder);
    }
    bladeGeo.dispose();

    // 6. Articulated Hold-Down Clamp Arm (clamp_arm_pivot -> clamp_arm_offset)
    const clampArmPivot = markNamedPart(mountPivotAtLocal('clamp_arm_pivot', animGroup, [0, L.trunnionY, L.trunnionZ], {
        role: 'clamp_jaw', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-58, 0] }, defaultOpenRatio: 0
    }));
    const clampArmHost = makeOffsetGroup(clampArmPivot, 'clamp_arm_offset', { rot: [-L.openRad, 0, 0] });

    const armCheekPts = [
        [-0.22 * S, -0.10 * S],
        [0.54 * S, -0.06 * S],
        [L.armLen, 0.04 * S],
        [L.armLen - 0.04 * S, 0.16 * S],
        [0.08 * S, 0.15 * S],
        [-0.22 * S, 0.09 * S]
    ];
    const armCheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(armCheekPts, 0.095 * S, 0.014 * S, { axis: 'x', cornerRadius: 0.025 * S, bevelSegments: 2 }));
    const armCheekL = markNamedPart(makeMesh('clamp_arm_cheek_l', armCheekGeo, matHousing));
    const armCheekR = markNamedPart(makeMesh('clamp_arm_cheek_r', armCheekGeo, matHousing));
    armCheekL.position.set(0.15 * S, 0, 0);
    armCheekR.position.set(-0.15 * S, 0, 0);
    clampArmHost.add(armCheekL, armCheekR);
    armCheekGeo.dispose();

    const armBridge = makeMesh('clamp_arm_bridge', makeRoundedBox(0.28 * S, 0.12 * S, 0.56 * S, 0.02 * S, 2, 2.5), matDark);
    armBridge.position.set(0, 0.065 * S, 0.24 * S);
    const armCounterweight = makeMesh('clamp_arm_counterweight', makeRoundedBox(0.32 * S, 0.18 * S, 0.16 * S, 0.02 * S, 2, 2.5), matDark);
    armCounterweight.position.set(0, -0.005 * S, -0.16 * S);
    const noseHead = markNamedPart(makeMesh('clamp_nose_head', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.22 * S, 0.16 * S, 0.022 * S, 2, 2.55)), matHousing));
    noseHead.position.set(0, 0.045 * S, L.armLen - 0.04 * S);
    const thermalPad = markNamedPart(makeMesh('clamp_thermal_pad', makeRoundedBox(0.32 * S, 0.17 * S, 0.065 * S, 0.014 * S, 2, 2.5), matRubber));
    thermalPad.position.set(0, 0.045 * S, L.armLen + 0.048 * S);
    const lockHook = makeMesh('clamp_lock_hook', makeRoundedBox(0.22 * S, 0.07 * S, 0.14 * S, 0.014 * S, 1, 2.5), matChrome);
    lockHook.position.set(0, 0.165 * S, L.armLen - 0.01 * S);
    const lockStrip = makeMesh('clamp_lock_strip', makeRoundedBox(0.20 * S, 0.026 * S, 0.03 * S, 0.006 * S, 1, 2.5), matGlow, false);
    lockStrip.position.set(0, 0.145 * S, 0.34 * S);
    clampArmHost.add(armBridge, armCounterweight, noseHead, thermalPad, lockHook, lockStrip);

    const armClevisGeo = makeRoundedBox(0.04 * S, 0.10 * S, 0.12 * S, 0.008 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const ear = makeMesh(`clamp_arm_clevis_${sx > 0 ? 'l' : 'r'}`, armClevisGeo, matDark);
        ear.position.set(sx * 0.072 * S, -0.055 * S, 0.32 * S);
        clampArmHost.add(ear);
    }
    armClevisGeo.dispose();

    // 7. Coupled Hydraulic Telescoping Piston (look_at_pair)
    buildTelescopingPiston(
        'clamp_hyd_piston',
        animGroup, [0, L.baseH + 0.10 * S, 0.34 * S],
        clampArmHost, [0, -0.06 * S, 0.32 * S],
        [0.056 * S, 0.034 * S],
        { cylinder: matDark, rod: matChrome },
        { embed: 0.02 * S, maxStrokeRatio: 1.85 }
    );

    // 8. Optional Front Blast Deflector Shield (structure knob)
    if (L.hasBlastShield) {
        const shieldGroup = new THREE.Group();
        shieldGroup.name = 'clamp_blast_shield_group';
        const apron = markNamedPart(makeMesh('clamp_blast_apron', bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.38 * S, 0.08 * S, 0.018 * S, 2, 2.55)), matDark));
        apron.position.set(0, L.baseH + 0.14 * S, 0.60 * S);
        apron.rotation.x = -0.42;
        shieldGroup.add(apron);

        const tileGeo = makeRoundedBox(0.24 * S, 0.24 * S, 0.04 * S, 0.01 * S, 1, 2.5);
        for (const tx of [-0.27 * S, 0, 0.27 * S]) {
            const tile = makeMesh(`clamp_heat_tile_${tx < 0 ? 'r' : tx > 0 ? 'l' : 'c'}`, tileGeo, matRubber);
            tile.position.set(tx, L.baseH + 0.155 * S, 0.635 * S);
            tile.rotation.x = -0.42;
            shieldGroup.add(tile);
        }
        tileGeo.dispose();

        for (const sx of [-1, 1]) {
            makeStrutBetween(
                `clamp_blast_strut_${sx > 0 ? 'l' : 'r'}`,
                [sx * 0.30 * S, L.baseH + 0.04 * S, 0.36 * S],
                [sx * 0.30 * S, L.baseH + 0.20 * S, 0.56 * S],
                0.026 * S, matHousing, { embed: 0.02 * S, parent: shieldGroup }
            );
        }
        animGroup.add(shieldGroup);
    }

    // 9. Optional Side Cryo-Umbilical Mast & Flex Conduit (structure knob · Hero Asymmetry on -X)
    if (L.hasUmbilicalMast) {
        const mastX = -0.54 * S;
        const mastZ = -0.34 * S;
        const mastPost = markNamedPart(makeMesh('clamp_umbilical_post', makeRoundedBox(0.11 * S, 1.06 * S, 0.11 * S, 0.018 * S, 2, 2.5), matHousing));
        mastPost.position.set(mastX, L.baseH + 0.51 * S, mastZ);
        const mastHead = makeMesh('clamp_umbilical_head', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.18 * S, 0.22 * S, 0.02 * S, 2, 2.55)), matDark);
        mastHead.position.set(mastX, L.baseH + 1.02 * S, mastZ + 0.06 * S);
        const couplerGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.09 * S], [0.052 * S, 0.09 * S], [0.052 * S, 0.12 * S], [0, 0.12 * S]], 12);
        couplerGeo.rotateX(Math.PI * 0.5);
        const coupler = makeMesh('clamp_umbilical_collar', couplerGeo, matChrome);
        coupler.position.set(mastX, L.baseH + 1.02 * S, mastZ + 0.16 * S);
        couplerGeo.dispose();

        const hosePts = [
            [-L.manifoldW * 0.5 + 0.02 * S, L.baseH + 0.52 * S, L.manifoldZ + 0.08 * S],
            [mastX - 0.10 * S, L.baseH + 0.64 * S, mastZ + 0.02 * S],
            [mastX - 0.14 * S, L.baseH + 0.86 * S, mastZ - 0.02 * S],
            [mastX - 0.04 * S, L.baseH + 1.00 * S, mastZ + 0.04 * S]
        ];
        const hose = makeMesh('clamp_umbilical_hose', makeTaperedTube(hosePts, 0.032 * S, 14, 10, { capEnds: true }), matRubber);
        const whip = makeMesh('clamp_telemetry_whip', makeLatheProfile([[0, 0], [0.018 * S, 0], [0.008 * S, 0.24 * S], [0, 0.24 * S]], 8), matChrome);
        whip.position.set(mastX, L.baseH + 1.10 * S, mastZ + 0.04 * S);
        const whipTip = makeMesh('clamp_telemetry_tip', new THREE.SphereGeometry(0.024 * S, 8, 6), matGlow, false);
        whipTip.position.set(mastX, L.baseH + 1.35 * S, mastZ + 0.04 * S);
        animGroup.add(mastPost, mastHead, coupler, hose, whip, whipTip);
    }

    // 10. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-(L.manifoldW * 0.5 + 0.14 * S), L.portY, L.manifoldZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.manifoldW * 0.5 + 0.14 * S, L.portY, L.manifoldZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('claw_tip', clampArmHost, [0, 0.045 * S, L.armLen + 0.085 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinth, deck, stanchionL, stanchionR, manifold], { name: 'col_clamp_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(clampArmHost, { name: 'col_clamp_arm', type: 'box', parentNode: clampArmHost, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}