// Asset: escape_pod | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center
// Orbital rescue capsule with rotating distress beacon, articulated hatch + hydraulic piston, and radial landing struts.

export const meta = {
    id: 'escape_pod',
    name: 'Orbital Escape Pod',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'openable_hatch', 'rescue_beacon', 'pipe_ports'],
    sceneTags: ['escape_pod', 'space', 'sci_fi', 'capsule', 'rescue', 'spacecraft', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rescue_orange', options: ['rescue_orange', 'orbital_white', 'deep_navy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        podHeightRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.15, step: 0.03 },
        hasStabilizerFins: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Rescue Orange Pod',
            values: { colorway: 'rescue_orange', accentColor: '', podHeightRatio: 1.0, hasStabilizerFins: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Orbital Capsule',
            values: { colorway: 'orbital_white', accentColor: '', podHeightRatio: 0.88, hasStabilizerFins: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Deep-Space Pod',
            values: { colorway: 'deep_navy', accentColor: '', podHeightRatio: 1.15, hasStabilizerFins: true, openAmount: 0.35, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Distress Open',
            values: { colorway: 'rescue_orange', accentColor: '#00E5FF', podHeightRatio: 1.03, hasStabilizerFins: true, openAmount: 0.65, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Sleek Finless Lander',
            values: { colorway: 'orbital_white', accentColor: '#FF9E2C', podHeightRatio: 0.94, hasStabilizerFins: false, openAmount: 0.25, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['orbital_docking_collar', 'cryo_stasis_chamber', 'planetary_rover', 'comms_relay_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeStrutBetween, buildTelescopingPiston,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rescue_orange', 'orbital_white', 'deep_navy'], 'rescue_orange');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const podHeightRatio = clamp(options.podHeightRatio, 0.88, 1.15, 1.0);
    const hasStabilizerFins = options.hasStabilizerFins !== undefined ? Boolean(options.hasStabilizerFins) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, podHeightRatio, hasStabilizerFins, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        rescue_orange: { hull: '#D95B26', trim: '#3A414A', shield: '#2A2E35', metal: '#B8C4D0', rotor: '#D4A24C', interior: '#4A5260', glow: '#00E5FF' },
        orbital_white: { hull: '#E6ECEF', trim: '#3D4652', shield: '#262A30', metal: '#A8B5C2', rotor: '#D4A24C', interior: '#3E4856', glow: '#FF9E2C' },
        deep_navy: { hull: '#2B4C7E', trim: '#2E3540', shield: '#22262C', metal: '#C2CEDB', rotor: '#D4A24C', interior: '#3B4252', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.rescue_orange;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hullH = 1.62 * podHeightRatio * S;
    const shieldBotY = 0.24 * S;
    const shieldTopY = 0.46 * S;
    const hullBotY = shieldTopY - 0.04 * S;
    const hullTopY = hullBotY + hullH;
    const collarTopY = hullTopY + 0.14 * S;
    const L = strictLayout({
        S,
        podHeightRatio,
        hasStabilizerFins,
        openAmount,
        shieldBotY,
        shieldTopY,
        hullBotY,
        hullH,
        hullTopY,
        collarTopY,
        rShield: 0.90 * S,
        rHullMax: 0.92 * S,
        rHullShoulder: 0.72 * S,
        rCollar: 0.44 * S,
        padH: 0.065 * S,
        rFootRing: 1.14 * S,
        hatchW: 0.68 * S,
        hatchH: 0.94 * podHeightRatio * S,
        hatchCenterY: hullBotY + hullH * 0.47,
        hatchFrameD: 0.22 * S,
        hatchFrameZ: 0.80 * S,
        beaconBaseY: collarTopY + 0.02 * S,
        rBeaconSweep: 0.26 * S
    });

    const matHull = makeMat('mat_pod_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.14, hdrClearcoat: 0.35, hdrClearcoatRoughness: 0.22,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_pod_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.58, metalness: 0.32, hdrMetalness: 0.65, microKind: 'carbon_weave'
    });
    const matShield = makeMat('mat_pod_shield', 'stone_mineral', {
        color: pal.shield, roughness: 0.88, metalness: 0.04
    });
    const matMetal = makeMat('mat_pod_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88
    });
    const matRotor = makeMat('mat_pod_rotor', 'metal_hardware', {
        color: pal.rotor, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matInterior = makeMat('mat_pod_interior', 'cloth_accent', {
        color: pal.interior, roughness: 0.82, metalness: 0.02
    });
    const matGlass = makeMat('mat_pod_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15,
        transparent: true, opacity: 0.62, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_pod_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rescue_orange;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pod_hull) matByName.mat_pod_hull.color.set(p.hull);
        if (matByName.mat_pod_trim) matByName.mat_pod_trim.color.set(p.trim);
        if (matByName.mat_pod_shield) matByName.mat_pod_shield.color.set(p.shield);
        if (matByName.mat_pod_metal) matByName.mat_pod_metal.color.set(p.metal);
        if (matByName.mat_pod_rotor) matByName.mat_pod_rotor.color.set(p.rotor);
        if (matByName.mat_pod_interior) matByName.mat_pod_interior.color.set(p.interior);
        if (matByName.mat_pod_glow) {
            matByName.mat_pod_glow.color.set(g);
            setDayEmissive(matByName.mat_pod_glow, g, 0.32);
            setNightEmissive(matByName.mat_pod_glow, g, 1.65);
        }
    });

    // 1. Ablative Heat Shield & Retro-Thruster Base
    const baseGroup = makeGroup('pod_base_group');
    animGroup.add(baseGroup);

    const shieldGeo = makeLatheProfile([
        [0, L.shieldBotY],
        [0.42 * S, L.shieldBotY + 0.02 * S],
        [0.74 * S, L.shieldBotY + 0.09 * S],
        [L.rShield, L.shieldTopY - 0.03 * S],
        [L.rShield * 0.96, L.shieldTopY + 0.03 * S],
        [0, L.shieldTopY + 0.03 * S]
    ], 24);
    const heatShield = markNamedPart(makeMesh('pod_heat_shield', shieldGeo, matShield));
    baseGroup.add(heatShield);
    shieldGeo.dispose();

    const nozzleGeo = makeLatheProfile([
        [0, 0.14 * S],
        [0.24 * S, 0.14 * S],
        [0.20 * S, 0.21 * S],
        [0.14 * S, 0.28 * S],
        [0.18 * S, 0.34 * S],
        [0, 0.34 * S]
    ], 16);
    const mainThruster = markNamedPart(makeMesh('pod_main_thruster', nozzleGeo, matTrim));
    baseGroup.add(mainThruster);
    nozzleGeo.dispose();

    const throatGeo = makeLatheProfile([
        [0, 0.15 * S],
        [0.18 * S, 0.15 * S],
        [0.14 * S, 0.20 * S],
        [0, 0.20 * S]
    ], 14);
    baseGroup.add(makeMesh('pod_thruster_throat', throatGeo, matGlow, false));
    throatGeo.dispose();

    // 2. Main Conical-Ogive Pressure Hull & Upper Docking Collar
    const hullGeo = makeLatheProfile([
        [0, L.hullBotY],
        [L.rHullMax * 0.94, L.hullBotY],
        [L.rHullMax, L.hullBotY + L.hullH * 0.18],
        [L.rHullMax * 0.97, L.hullBotY + L.hullH * 0.45],
        [L.rHullShoulder * 1.12, L.hullBotY + L.hullH * 0.72],
        [L.rHullShoulder * 0.88, L.hullBotY + L.hullH * 0.90],
        [L.rCollar * 1.12, L.hullTopY],
        [0, L.hullTopY]
    ], 28);
    const mainHull = markNamedPart(makeMesh('pod_pressure_hull', hullGeo, matHull));
    animGroup.add(mainHull);
    hullGeo.dispose();

    const waistBandGeo = makeLatheProfile([
        [0, L.hullBotY + L.hullH * 0.11],
        [L.rHullMax + 0.032 * S, L.hullBotY + L.hullH * 0.11],
        [L.rHullMax + 0.042 * S, L.hullBotY + L.hullH * 0.14],
        [L.rHullMax + 0.042 * S, L.hullBotY + L.hullH * 0.21],
        [L.rHullMax + 0.032 * S, L.hullBotY + L.hullH * 0.24],
        [0, L.hullBotY + L.hullH * 0.24]
    ], 24);
    animGroup.add(markNamedPart(makeMesh('pod_waist_collar', waistBandGeo, matTrim)));
    waistBandGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.16 * S, 0.09 * S, 0.015 * S, 2, 2.4));
    for (let i = 0; i < 8; i++) {
        const ang = (i * Math.PI * 2) / 8 + Math.PI / 8;
        const rLug = L.rHullMax + 0.025 * S;
        const lug = makeMesh(`pod_waist_lug_${i + 1}`, lugGeo, matMetal);
        lug.position.set(Math.sin(ang) * rLug, L.hullBotY + L.hullH * 0.175, Math.cos(ang) * rLug);
        lug.rotation.y = ang;
        animGroup.add(lug);
    }
    lugGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, L.hullTopY - 0.03 * S],
        [L.rCollar * 1.16, L.hullTopY - 0.03 * S],
        [L.rCollar * 1.16, L.hullTopY + 0.04 * S],
        [L.rCollar, L.hullTopY + 0.06 * S],
        [L.rCollar, L.collarTopY],
        [L.rCollar * 0.86, L.collarTopY + 0.02 * S],
        [0, L.collarTopY + 0.02 * S]
    ], 20);
    const dockCollar = markNamedPart(makeMesh('pod_docking_collar', collarGeo, matTrim));
    animGroup.add(dockCollar);
    collarGeo.dispose();

    const tieGeo = makeRoundedBox(0.08 * S, 0.06 * S, 0.10 * S, 0.012 * S, 1, 2.5);
    for (let i = 0; i < 6; i++) {
        const ang = (i * Math.PI * 2) / 6;
        const tie = makeMesh(`pod_collar_lug_${i + 1}`, tieGeo, matMetal);
        tie.position.set(Math.sin(ang) * (L.rCollar * 0.98), L.collarTopY - 0.02 * S, Math.cos(ang) * (L.rCollar * 0.98));
        tie.rotation.y = ang;
        animGroup.add(tie);
    }
    tieGeo.dispose();

    // 3. Radial Shock-Absorbing Landing Struts (120 deg apart; clear of +Z hatch)
    const legAnglesDeg = [52, -52, 180];
    const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, L.padH, 0.34 * S, 0.018 * S, 2, 2.4));
    const knuckleGeo = makeRoundedBox(0.16 * S, 0.16 * S, 0.16 * S, 0.02 * S, 2, 2.5);
    for (const [idx, deg] of legAnglesDeg.entries()) {
        const rad = (deg * Math.PI) / 180;
        const sx = Math.sin(rad);
        const sz = Math.cos(rad);
        const tag = idx === 0 ? 'fl' : idx === 1 ? 'fr' : 'rear';

        const pTop = [sx * (L.rHullMax * 0.88), L.hullBotY + 0.24 * S, sz * (L.rHullMax * 0.88)];
        const pMid = [sx * (L.rShield * 0.84), L.shieldBotY + 0.12 * S, sz * (L.rShield * 0.84)];
        const pFoot = [sx * L.rFootRing, L.padH * 0.85, sz * L.rFootRing];

        const knuckle = makeMesh(`pod_leg_knuckle_${tag}`, knuckleGeo, matTrim);
        knuckle.position.set(pTop[0], pTop[1], pTop[2]);
        knuckle.rotation.y = rad;
        baseGroup.add(knuckle);

        makeStrutBetween(`pod_leg_main_${tag}`, pTop, pFoot, [0.052 * S, 0.040 * S], matMetal, { embed: 0.03 * S, radialSeg: 10, parent: baseGroup });
        makeStrutBetween(`pod_leg_brace_${tag}`, pMid, [sx * (L.rFootRing * 0.94), L.padH * 1.4, sz * (L.rFootRing * 0.94)], [0.032 * S, 0.028 * S], matTrim, { embed: 0.025 * S, radialSeg: 8, parent: baseGroup });

        const pad = markNamedPart(makeMesh(`pod_foot_pad_${tag}`, footPadGeo, matTrim));
        pad.position.set(sx * L.rFootRing, L.padH * 0.5, sz * L.rFootRing);
        pad.rotation.y = rad;
        baseGroup.add(pad);
    }
    footPadGeo.dispose();
    knuckleGeo.dispose();

    // 4. Recessed Front Hatch Aperture (+Z) + Cabin Interior + Articulated Hatch + Telescoping Piston
    const hatchFrameGeo = makeRecessedPanel(L.hatchW + 0.16 * S, L.hatchH + 0.16 * S, L.hatchFrameD, 0.08 * S, 0.15 * S, 0.018 * S, { face: '+z' });
    const hatchFrame = markNamedPart(makeMesh('pod_hatch_frame', hatchFrameGeo, matTrim));
    hatchFrame.position.set(0, L.hatchCenterY, L.hatchFrameZ);
    animGroup.add(hatchFrame);
    hatchFrameGeo.dispose();

    const cabinBack = makeMesh('pod_cabin_lining', makeRoundedBox(L.hatchW * 0.92, L.hatchH * 0.92, 0.04 * S, 0.01 * S, 1, 2.5), matInterior);
    cabinBack.position.set(0, L.hatchCenterY, L.hatchFrameZ - 0.02 * S);
    animGroup.add(cabinBack);

    const seatHeadrest = makeMesh('pod_cabin_headrest', makeRoundedBox(0.30 * S, 0.24 * S, 0.09 * S, 0.03 * S, 2, 2.3), matTrim);
    seatHeadrest.position.set(0, L.hatchCenterY + 0.16 * S, L.hatchFrameZ + 0.02 * S);
    const seatBack = makeMesh('pod_cabin_seatback', makeRoundedBox(0.38 * S, 0.42 * S, 0.08 * S, 0.025 * S, 2, 2.3), matInterior);
    seatBack.position.set(0, L.hatchCenterY - 0.14 * S, L.hatchFrameZ + 0.01 * S);
    const cabinLamp = makeMesh('pod_cabin_status_bar', makeRoundedBox(0.34 * S, 0.04 * S, 0.03 * S, 0.008 * S, 1, 2.5), matGlow, false);
    cabinLamp.position.set(0, L.hatchCenterY + L.hatchH * 0.40, L.hatchFrameZ + 0.03 * S);
    animGroup.add(seatHeadrest, seatBack, cabinLamp);

    const hatchFrontZ = L.hatchFrameZ + L.hatchFrameD * 0.5;
    const hatchPivot = markNamedPart(mountPivotAtLocal('hatch_pivot', animGroup, [-L.hatchW * 0.5, L.hatchCenterY, hatchFrontZ], {
        role: 'door_hinge', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-100, 0] }, defaultOpenRatio: openAmount
    }));
    const openRad = openAmount * (88 * Math.PI / 180);
    const hatchHost = makeOffsetGroup(hatchPivot, 'hatch_open_offset', { rot: [0, -openRad, 0] });

    const doorPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hatchW, L.hatchH, 0.085 * S, 0.022 * S, 2, 2.4));
    const doorPanel = markNamedPart(makeMesh('pod_hatch_door', doorPanelGeo, matHull));
    doorPanel.position.set(L.hatchW * 0.5, 0, 0.042 * S);
    hatchHost.add(doorPanel);
    doorPanelGeo.dispose();

    const bezelGeo = new THREE.TorusGeometry(0.18 * S, 0.032 * S, 10, 20);
    const portBezel = makeMesh('pod_viewport_bezel', bezelGeo, matMetal);
    portBezel.position.set(L.hatchW * 0.5, 0.12 * S, 0.086 * S);
    hatchHost.add(portBezel);
    bezelGeo.dispose();

    const portGlassGeo = makeLatheProfile([
        [0, 0],
        [0.165 * S, 0],
        [0.155 * S, 0.032 * S],
        [0.10 * S, 0.056 * S],
        [0, 0.064 * S]
    ], 18);
    portGlassGeo.rotateX(Math.PI * 0.5);
    const portGlass = markNamedPart(makeMesh('pod_viewport_glass', portGlassGeo, matGlass, false));
    portGlass.position.set(L.hatchW * 0.5, 0.12 * S, 0.068 * S);
    hatchHost.add(portGlass);
    portGlassGeo.dispose();

    const handleBar = makeMesh('pod_hatch_handle', makeRoundedBox(0.04 * S, 0.22 * S, 0.055 * S, 0.01 * S, 1, 2.4), matMetal);
    handleBar.position.set(L.hatchW - 0.10 * S, -0.14 * S, 0.095 * S);
    hatchHost.add(handleBar);

    const hingeGeo = makeRoundedBox(0.075 * S, 0.11 * S, 0.08 * S, 0.014 * S, 1, 2.5);
    for (const sy of [-0.28, 0.28]) {
        const hinge = makeMesh(`pod_hatch_hinge_${sy > 0 ? 'top' : 'bot'}`, hingeGeo, matMetal);
        hinge.position.set(0.015 * S, sy * S, 0.03 * S);
        hatchHost.add(hinge);
    }
    hingeGeo.dispose();

    buildTelescopingPiston(
        'hatch_actuator',
        animGroup,
        [-L.hatchW * 0.5 - 0.06 * S, L.hatchCenterY + 0.32 * S, hatchFrontZ - 0.04 * S],
        hatchHost,
        [0.24 * S, 0.32 * S, 0.02 * S],
        [0.024 * S, 0.014 * S],
        { cylinder: matTrim, rod: matMetal },
        { embed: 0.015 * S, maxStrokeRatio: 2.3 }
    );

    // 5. Macro Asymmetry: Starboard (-X) Cryo O2 Tanks & Port (+X) Comms Mast + Conduit
    const tankGeo = makeLatheProfile([
        [0, -0.30 * S],
        [0.10 * S, -0.28 * S],
        [0.13 * S, -0.22 * S],
        [0.13 * S, 0.22 * S],
        [0.10 * S, 0.28 * S],
        [0, 0.30 * S]
    ], 16);
    for (const [idx, zOff] of [-0.15, 0.15].entries()) {
        const tank = markNamedPart(makeMesh(`pod_cryo_tank_${idx + 1}`, tankGeo, matMetal));
        tank.position.set(-L.rHullMax * 0.94, L.hullBotY + L.hullH * 0.48, zOff * S);
        animGroup.add(tank);
    }
    tankGeo.dispose();

    const cryoBracket = makeMesh('pod_cryo_manifold', bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.14 * S, 0.46 * S, 0.02 * S, 2, 2.4)), matTrim);
    cryoBracket.position.set(-L.rHullMax * 0.88, L.hullBotY + L.hullH * 0.48, 0);
    animGroup.add(cryoBracket);

    const gaugeCapGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.04 * S], [0, 0.04 * S]], 16);
    gaugeCapGeo.rotateZ(Math.PI * 0.5);
    const gaugeCap = makeMesh('pod_cryo_gauge_cap', gaugeCapGeo, matMetal);
    gaugeCap.position.set(-L.rHullMax * 0.98, L.hullBotY + L.hullH * 0.48, 0);
    animGroup.add(gaugeCap);
    gaugeCapGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_pod_o2_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#3FB950';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.33, -Math.PI * 0.85, -Math.PI * 0.15); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.72, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('O2 PSI', w * 0.5, h * 0.76, w * 0.60);
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.20, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });
    mountSurfaceDecal('pod_o2_gauge_decal', gaugeCap, matGaugeDecal, [0.16 * S, 0.16 * S], { face: '-x', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup });

    const portFlangeGeo = makeLatheProfile([
        [0, 0],
        [0.14 * S, 0],
        [0.14 * S, 0.045 * S],
        [0.105 * S, 0.045 * S],
        [0.105 * S, 0.16 * S],
        [0, 0.16 * S]
    ], 14);
    const portA = markNamedPart(makeMesh('pod_umbilical_port_a', portFlangeGeo, matTrim));
    portA.rotation.z = -Math.PI * 0.5;
    portA.position.set(L.rHullMax * 0.86, L.hullBotY + L.hullH * 0.34, 0.04 * S);
    animGroup.add(portA);

    const conduitGeo = makeTaperedTube([
        [L.rHullMax * 0.90, L.hullBotY + L.hullH * 0.38, 0.04 * S],
        [L.rHullMax * 0.95, L.hullBotY + L.hullH * 0.56, -0.06 * S],
        [L.rHullShoulder * 0.94, L.hullBotY + L.hullH * 0.78, -0.08 * S]
    ], [0.036 * S, 0.032 * S, 0.028 * S], 14, 10);
    animGroup.add(makeMesh('pod_port_conduit', conduitGeo, matMetal));
    conduitGeo.dispose();

    const mastBase = makeMesh('pod_antenna_base', makeRoundedBox(0.14 * S, 0.14 * S, 0.14 * S, 0.02 * S, 1, 2.5), matTrim);
    mastBase.position.set(L.rHullShoulder * 0.96, L.hullBotY + L.hullH * 0.80, -0.08 * S);
    animGroup.add(mastBase);
    makeStrutBetween(
        'pod_comms_mast',
        [L.rHullShoulder * 0.98, L.hullBotY + L.hullH * 0.82, -0.08 * S],
        [L.rHullShoulder * 1.12, L.collarTopY + 0.36 * S, -0.14 * S],
        [0.022 * S, 0.010 * S],
        matMetal,
        { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
    const mastTip = makeMesh('pod_comms_tip', new THREE.SphereGeometry(0.028 * S, 8, 8), matGlow, false);
    mastTip.position.set(L.rHullShoulder * 1.12, L.collarTopY + 0.37 * S, -0.14 * S);
    animGroup.add(mastTip);

    // 6. Back-3/4 (-Z) RCS Thruster Pack, Cooling Louvers & Umbilical Port B
    const rcsPack = markNamedPart(makeMesh('pod_rear_rcs_pack', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.62 * S, 0.24 * S, 0.03 * S, 2, 2.4)), matTrim));
    rcsPack.position.set(0, L.hullBotY + L.hullH * 0.50, -L.rHullMax * 0.86);
    animGroup.add(rcsPack);

    const louverGeo = makeRoundedBox(0.42 * S, 0.036 * S, 0.06 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const louver = makeMesh(`pod_rear_louver_${i + 1}`, louverGeo, matMetal);
        louver.position.set(0, L.hullBotY + L.hullH * 0.38 + i * 0.095 * S, -L.rHullMax * 0.99);
        animGroup.add(louver);
    }
    louverGeo.dispose();

    const rcsNozzleGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.035 * S, 0.06 * S], [0.045 * S, 0.11 * S], [0, 0.11 * S]], 10);
    for (const sx of [-1, 1]) {
        const rcsNoz = makeMesh(`pod_rcs_nozzle_${sx > 0 ? 'l' : 'r'}`, rcsNozzleGeo, matMetal);
        rcsNoz.rotation.z = -sx * Math.PI * 0.5;
        rcsNoz.position.set(sx * 0.27 * S, L.hullBotY + L.hullH * 0.60, -L.rHullMax * 0.88);
        animGroup.add(rcsNoz);
    }
    rcsNozzleGeo.dispose();

    const portB = markNamedPart(makeMesh('pod_umbilical_port_b', portFlangeGeo, matTrim));
    portB.rotation.x = -Math.PI * 0.5;
    portB.position.set(0, L.hullBotY + L.hullH * 0.22, -L.rHullMax * 0.88);
    animGroup.add(portB);
    portFlangeGeo.dispose();

    const rearBeaconBar = makeMesh('pod_rear_diag_bar', makeRoundedBox(0.32 * S, 0.045 * S, 0.03 * S, 0.008 * S, 1, 2.5), matGlow, false);
    rearBeaconBar.position.set(0, L.hullBotY + L.hullH * 0.69, -L.rHullMax * 0.985);
    animGroup.add(rearBeaconBar);

    // 7. Structure Knob: Aerodynamic Reentry Stabilizer Fins (3 Radial Fins)
    if (hasStabilizerFins) {
        const finPts = [
            [0, 0],
            [0.36 * S, 0.04 * S],
            [0.30 * S, 0.34 * S],
            [0.06 * S, 0.66 * S],
            [0, 0.72 * S]
        ];
        const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, 0.065 * S, 0.012 * S, { axis: 'z', bevelSegments: 1 }));
        const finFairingGeo = makeRoundedBox(0.14 * S, 0.52 * S, 0.14 * S, 0.02 * S, 1, 2.4);
        for (const [idx, deg] of legAnglesDeg.entries()) {
            const rad = (deg * Math.PI) / 180;
            const tag = idx === 0 ? 'fl' : idx === 1 ? 'fr' : 'rear';
            const finGroup = makeGroup(`pod_fin_group_${tag}`);
            finGroup.position.set(Math.sin(rad) * (L.rHullMax * 0.86), L.hullBotY + 0.26 * S, Math.cos(rad) * (L.rHullMax * 0.86));
            finGroup.rotation.y = rad - Math.PI * 0.5;

            const finMesh = markNamedPart(makeMesh(`pod_stabilizer_fin_${tag}`, finGeo, matHull));
            finGroup.add(finMesh);
            const fairing = makeMesh(`pod_fin_fairing_${tag}`, finFairingGeo, matTrim);
            fairing.position.set(0.02 * S, 0.32 * S, 0);
            finGroup.add(fairing);
            const finTip = makeMesh(`pod_fin_nav_${tag}`, makeRoundedBox(0.045 * S, 0.06 * S, 0.045 * S, 0.01 * S, 1, 2.4), matGlow, false);
            finTip.position.set(0.32 * S, 0.18 * S, 0);
            finGroup.add(finTip);

            animGroup.add(finGroup);
        }
        finGeo.dispose();
        finFairingGeo.dispose();
    }

    // 8. Rotating Rescue Transponder Beacon (rotor_pivot + core_pivot)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.beaconBaseY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const pedGeo = makeLatheProfile([
        [0, 0],
        [0.19 * S, 0],
        [0.19 * S, 0.06 * S],
        [0.14 * S, 0.10 * S],
        [0.14 * S, 0.18 * S],
        [0, 0.18 * S]
    ], 16);
    rotorPivot.add(markNamedPart(makeMesh('pod_beacon_pedestal', pedGeo, matRotor)));
    pedGeo.dispose();

    const yokeBar = makeMesh('pod_beacon_yoke', bakeConvexEdgeHighlight(makeRoundedBox(0.44 * S, 0.055 * S, 0.10 * S, 0.012 * S, 1, 2.5)), matRotor);
    yokeBar.position.set(0, 0.18 * S, 0);
    rotorPivot.add(yokeBar);

    const dishGeo = makeLatheProfile([
        [0, 0],
        [0.095 * S, 0.025 * S],
        [0.11 * S, 0.065 * S],
        [0.075 * S, 0.075 * S],
        [0, 0.045 * S]
    ], 14);
    for (const sx of [-1, 1]) {
        const dish = makeMesh(`pod_beacon_dish_${sx > 0 ? 'l' : 'r'}`, dishGeo, matRotor);
        dish.rotation.z = -sx * Math.PI * 0.5;
        dish.position.set(sx * 0.19 * S, 0.21 * S, 0);
        rotorPivot.add(dish);
    }
    dishGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', rotorPivot, [0, 0.26 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));
    corePivot.add(markNamedPart(makeMesh('pod_beacon_core', new THREE.SphereGeometry(0.085 * S, 12, 10), matGlow, false)));

    const beaconCageGeo = new THREE.TorusGeometry(0.115 * S, 0.014 * S, 8, 16);
    const cage1 = makeMesh('pod_beacon_cage_a', beaconCageGeo, matRotor);
    cage1.position.set(0, 0.26 * S, 0);
    const cage2 = makeMesh('pod_beacon_cage_b', beaconCageGeo, matRotor);
    cage2.position.set(0, 0.26 * S, 0);
    cage2.rotation.y = Math.PI * 0.5;
    rotorPivot.add(cage1, cage2);
    beaconCageGeo.dispose();

    // 9. 512px Livery & Hazard Stencils
    const matHullDecal = makeCanvasDecal('mat_pod_livery', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1E242D';
        ctx2d.fillRect(16, 18, w - 32, h - 36);
        ctx2d.fillStyle = '#F5B82E';
        for (let x = 24; x < w - 40; x += 48) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, h - 46);
            ctx2d.lineTo(x + 24, h - 46);
            ctx2d.lineTo(x + 36, h - 22);
            ctx2d.lineTo(x + 12, h - 22);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#F4F7FA';
        ctx2d.font = 'bold 52px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('EP-07 RESCUE', w * 0.5, 84, w - 72);
    }, { width: 512, height: 160, roughness: 0.42, metalness: 0.05 });

    const liveryPlate = makeMesh('pod_livery_plate', makeRoundedBox(0.56 * S, 0.16 * S, 0.04 * S, 0.008 * S, 1, 2.5), matTrim);
    liveryPlate.position.set(0, L.hullBotY + L.hullH * 0.86, L.rHullShoulder * 0.90);
    liveryPlate.rotation.x = -0.34;
    animGroup.add(liveryPlate);
    mountSurfaceDecal('pod_livery_decal', liveryPlate, matHullDecal, [0.52 * S, 0.145 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

    // 10. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [L.rHullMax * 1.04, L.hullBotY + L.hullH * 0.34, 0.04 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0, L.hullBotY + L.hullH * 0.22, -L.rHullMax * 1.06], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('interior_socket', animGroup, [0, L.hatchCenterY - 0.15 * S, L.hatchFrameZ - 0.06 * S], [0, 0, 0], { accepts: ['character_driver', 'prop_small'] });
    addSocket('thruster_fx_1', animGroup, [0, 0.13 * S, 0], [Math.PI, 0, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(mainHull, { name: 'col_pod_hull', type: 'capsule', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(baseGroup, { name: 'col_pod_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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