// Asset: rocket_capsule_pod | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'rocket_capsule_pod',
    name: 'Rocket Capsule Pod',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'openable_hatch', 'thruster_fx'],
    sceneTags: ['rocket', 'capsule', 'pod', 'spacecraft', 'reentry', 'space', 'sci-fi', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'rescue_amber', 'lunar_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        legCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 4, step: 1 },
        hasSolarComms: { type: 'boolean', group: 'structure', default: true },
        hatchOpen: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital White Crew Pod', values: { colorway: 'orbital_white', accentColor: '', legCount: 4, hasSolarComms: true, hatchOpen: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 3-Leg Drop Pod', values: { colorway: 'rescue_amber', accentColor: '', legCount: 3, hasSolarComms: false, hatchOpen: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Lunar Command Pod', values: { colorway: 'lunar_cobalt', accentColor: '', legCount: 4, hasSolarComms: true, hatchOpen: 0.4, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Orbital Docking', values: { colorway: 'orbital_white', accentColor: '#00E5FF', legCount: 4, hasSolarComms: false, hatchOpen: 0.7, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Tri-Leg Rescue Beacon', values: { colorway: 'rescue_amber', accentColor: '#FF9E2C', legCount: 3, hasSolarComms: true, hatchOpen: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['orbital_docking_ring', 'lunar_rover_scout', 'cryo_fuel_tank_skid', 'space_launch_gantry'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeGroup, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude,
        makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'rescue_amber', 'lunar_cobalt'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const legCount = clampInt(options.legCount, 3, 4, 4);
    const hasSolarComms = options.hasSolarComms !== undefined ? Boolean(options.hasSolarComms) : true;
    const hatchOpen = clamp(options.hatchOpen, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, legCount, hasSolarComms, hatchOpen, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        orbital_white: { hull: '#EAEFF5', stripe: '#C93B4B', trim: '#3A414A', dock: '#D4A24C', shield: '#2A2E36', glow: '#00E5FF' },
        rescue_amber: { hull: '#E58A2B', stripe: '#252B34', trim: '#383F48', dock: '#DCE4EC', shield: '#242830', glow: '#FF9E2C' },
        lunar_cobalt: { hull: '#2F6FD6', stripe: '#F2C14E', trim: '#2E3642', dock: '#C8D4E0', shield: '#22262E', glow: '#38BDF8' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hullBotY = 0.64 * S;
    const hullTopY = 2.16 * S;
    const rBase = 0.96 * S;
    const rShoulder = 0.54 * S;
    const coneTilt = Math.atan2(rBase - rShoulder, hullTopY - hullBotY);
    const hatchY = 1.22 * S;
    const hatchT = (hatchY - hullBotY) / (hullTopY - hullBotY);
    const rAtHatch = rBase + (rShoulder - rBase) * hatchT;
    const rearBayY = 1.28 * S;
    const rearBayT = (rearBayY - hullBotY) / (hullTopY - hullBotY);
    const rAtRearBay = rBase + (rShoulder - rBase) * rearBayT;

    const L = strictLayout({
        S,
        hullBotY,
        hullTopY,
        rBase,
        rShoulder,
        coneTilt,
        shieldBotY: 0.42 * S,
        nozzleTipY: 0.24 * S,
        rNozzle: 0.25 * S,
        rFootOrbit: 1.26 * S,
        rFoot: 0.19 * S,
        footH: 0.065 * S,
        hatchY,
        rAtHatch,
        hatchW: 0.54 * S,
        hatchH: 0.68 * S,
        hatchD: 0.18 * S,
        rearBayY,
        rAtRearBay,
        dockNeckY: 2.16 * S,
        dockRingY: 2.38 * S,
        rDock: 0.46 * S,
        apexTopY: 2.94 * S,
        rDish: 0.24 * S,
        rPorthole: 0.135 * S
    });

    const matHull = makeMat('mat_pod_hull', 'primary_surface', {
        color: pal.hull,
        roughness: 0.38,
        metalness: 0.08,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matStripe = makeMat('mat_pod_stripe', 'secondary_trim', {
        color: pal.stripe,
        roughness: 0.42,
        metalness: 0.10
    });
    const matTrim = makeMat('mat_pod_trim', 'metal_hardware', {
        color: pal.trim,
        roughness: 0.44,
        metalness: 0.48,
        hdrMetalness: 0.80,
        microKind: 'panel_lines'
    });
    const matDockMetal = makeMat('mat_pod_dock_metal', 'metal_hardware', {
        color: pal.dock,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matChrome = makeMat('mat_pod_chrome', 'metal_hardware', {
        color: '#C8D4E0',
        roughness: 0.18,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matHeatShield = makeMat('mat_pod_heatshield', 'stone_mineral', {
        color: pal.shield,
        roughness: 0.88,
        metalness: 0.04,
        microKind: 'carbon_weave'
    });
    const matGlass = makeMat('mat_pod_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.15,
        transparent: true,
        opacity: 0.58,
        depthWrite: false
    });
    const matGlow = makeMat('mat_pod_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    const matCabinGlow = makeMat('mat_pod_cabin_glow', 'emissive_core', {
        color: '#FFB85C',
        roughness: 0.20,
        metalness: 0.05,
        emissive: '#FF9E2C',
        emissiveIntensity: nightMode ? 1.35 : 0.28,
        dayEmissive: '#FF9E2C',
        dayEmissiveIntensity: 0.28,
        nightEmissive: '#FF9E2C',
        nightEmissiveIntensity: 1.35
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pod_hull) matByName.mat_pod_hull.color.set(p.hull);
        if (matByName.mat_pod_stripe) matByName.mat_pod_stripe.color.set(p.stripe);
        if (matByName.mat_pod_trim) matByName.mat_pod_trim.color.set(p.trim);
        if (matByName.mat_pod_dock_metal) matByName.mat_pod_dock_metal.color.set(p.dock);
        if (matByName.mat_pod_heatshield) matByName.mat_pod_heatshield.color.set(p.shield);
        if (matByName.mat_pod_glow) {
            matByName.mat_pod_glow.color.set(g);
            setDayEmissive(matByName.mat_pod_glow, g, 0.32);
            setNightEmissive(matByName.mat_pod_glow, g, 1.65);
        }
        if (matByName.mat_pod_cabin_glow) {
            setDayEmissive(matByName.mat_pod_cabin_glow, '#FF9E2C', 0.28);
            setNightEmissive(matByName.mat_pod_cabin_glow, '#FF9E2C', 1.35);
        }
    });

    const shieldGeo = makeLatheProfile([
        [0, L.shieldBotY],
        [0.42 * S, L.shieldBotY + 0.02 * S],
        [0.78 * S, L.shieldBotY + 0.09 * S],
        [L.rBase + 0.03 * S, L.hullBotY - 0.04 * S],
        [L.rBase + 0.03 * S, L.hullBotY + 0.02 * S],
        [0, L.hullBotY + 0.02 * S]
    ], 28);
    const heatShield = markNamedPart(makeMesh('pod_heat_shield', shieldGeo, matHeatShield));
    animGroup.add(heatShield);
    shieldGeo.dispose();

    const nozzleGeo = makeLatheProfile([
        [0.10 * S, L.shieldBotY + 0.06 * S],
        [0.16 * S, L.shieldBotY + 0.06 * S],
        [0.14 * S, L.shieldBotY - 0.02 * S],
        [L.rNozzle, L.nozzleTipY],
        [L.rNozzle - 0.028 * S, L.nozzleTipY],
        [0.11 * S, L.shieldBotY - 0.02 * S],
        [0.10 * S, L.shieldBotY + 0.06 * S]
    ], 22);
    const retroNozzle = markNamedPart(makeMesh('pod_retro_nozzle', nozzleGeo, matTrim));
    animGroup.add(retroNozzle);
    nozzleGeo.dispose();

    const throatCoreGeo = makeLatheProfile([
        [0, L.shieldBotY - 0.04 * S],
        [0.125 * S, L.shieldBotY - 0.04 * S],
        [0.115 * S, L.shieldBotY + 0.02 * S],
        [0, L.shieldBotY + 0.02 * S]
    ], 16);
    const throatCore = makeMesh('pod_thruster_core', throatCoreGeo, matGlow, false);
    animGroup.add(throatCore);
    throatCoreGeo.dispose();

    const hullGeo = makeLatheProfile([
        [0, L.hullBotY],
        [L.rBase, L.hullBotY],
        [L.rBase * 0.99, L.hullBotY + 0.16 * S],
        [L.rBase * 0.87, L.hullBotY + 0.68 * S],
        [L.rBase * 0.72, L.hullBotY + 1.18 * S],
        [L.rShoulder, L.hullTopY - 0.06 * S],
        [L.rShoulder - 0.04 * S, L.hullTopY],
        [0, L.hullTopY]
    ], 32);
    const mainHull = markNamedPart(makeMesh('pod_crew_hull', hullGeo, matHull));
    animGroup.add(mainHull);
    hullGeo.dispose();

    const lowerCollarGeo = makeLatheProfile([
        [L.rBase - 0.02 * S, L.hullBotY - 0.01 * S],
        [L.rBase + 0.045 * S, L.hullBotY - 0.01 * S],
        [L.rBase + 0.045 * S, L.hullBotY + 0.08 * S],
        [L.rBase - 0.02 * S, L.hullBotY + 0.08 * S]
    ], 28);
    animGroup.add(markNamedPart(makeMesh('pod_lower_skirt_ring', lowerCollarGeo, matTrim)));
    lowerCollarGeo.dispose();

    const stripeBandGeo = makeLatheProfile([
        [L.rShoulder + 0.03 * S, L.hullTopY - 0.24 * S],
        [L.rShoulder + 0.095 * S, L.hullTopY - 0.24 * S],
        [L.rShoulder + 0.065 * S, L.hullTopY - 0.10 * S],
        [L.rShoulder + 0.01 * S, L.hullTopY - 0.10 * S]
    ], 28);
    animGroup.add(markNamedPart(makeMesh('pod_mission_stripe', stripeBandGeo, matStripe)));
    stripeBandGeo.dispose();

    const clampLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.12 * S, 0.10 * S, 0.016 * S, 1, 2.5));
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const lug = makeMesh(`pod_shield_clamp_${i + 1}`, clampLugGeo, matTrim);
        lug.position.set(Math.sin(ang) * (L.rBase + 0.02 * S), L.hullBotY + 0.01 * S, Math.cos(ang) * (L.rBase + 0.02 * S));
        lug.rotation.y = ang;
        animGroup.add(lug);
    }
    clampLugGeo.dispose();

    const footPadGeo = makeLatheProfile([
        [0, 0],
        [L.rFoot, 0],
        [L.rFoot * 0.92, L.footH * 0.55],
        [L.rFoot * 0.56, L.footH],
        [0, L.footH]
    ], 12);
    const legBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.16 * S, 0.14 * S, 0.02 * S, 1, 2.5));
    const shockSleeveGeo = makeLatheProfile([
        [0, -0.14 * S],
        [0.052 * S, -0.14 * S],
        [0.052 * S, 0.14 * S],
        [0, 0.14 * S]
    ], 10);

    const legAngles = legCount === 3
        ? [Math.PI / 3, Math.PI, (5 * Math.PI) / 3]
        : [Math.PI / 4, (3 * Math.PI) / 4, (5 * Math.PI) / 4, (7 * Math.PI) / 4];

    for (let i = 0; i < legAngles.length; i++) {
        const ang = legAngles[i];
        const sx = Math.sin(ang);
        const sz = Math.cos(ang);
        const footPos = [sx * L.rFootOrbit, 0, sz * L.rFootOrbit];
        const pad = markNamedPart(makeMesh(`pod_landing_pad_${i + 1}`, footPadGeo, matHeatShield));
        pad.position.set(footPos[0], 0, footPos[2]);
        animGroup.add(pad);

        const upperAnchor = [sx * (L.rBase - 0.06 * S), L.hullBotY + 0.24 * S, sz * (L.rBase - 0.06 * S)];
        const bracket = makeMesh(`pod_leg_bracket_${i + 1}`, legBracketGeo, matTrim);
        bracket.position.set(upperAnchor[0], upperAnchor[1], upperAnchor[2]);
        bracket.rotation.y = ang;
        animGroup.add(bracket);

        const footAnchor = [footPos[0], L.footH * 0.72, footPos[2]];
        makeStrutBetween(`pod_leg_piston_${i + 1}`, upperAnchor, footAnchor, [0.036 * S, 0.026 * S], matChrome, { embed: 0.02 * S, radialSeg: 10, parent: animGroup });

        const midX = (upperAnchor[0] + footAnchor[0]) * 0.52;
        const midY = (upperAnchor[1] + footAnchor[1]) * 0.56;
        const midZ = (upperAnchor[2] + footAnchor[2]) * 0.52;
        const sleeve = makeMesh(`pod_leg_sleeve_${i + 1}`, shockSleeveGeo, matStripe);
        sleeve.position.set(midX, midY, midZ);
        sleeve.lookAt(footAnchor[0], footAnchor[1], footAnchor[2]);
        sleeve.rotateX(Math.PI * 0.5);
        animGroup.add(sleeve);

        const tx = Math.cos(ang);
        const tz = -Math.sin(ang);
        for (const side of [-1, 1]) {
            const braceStart = [
                sx * (L.rBase - 0.08 * S) + tx * side * 0.15 * S,
                L.hullBotY - 0.02 * S,
                sz * (L.rBase - 0.08 * S) + tz * side * 0.15 * S
            ];
            makeStrutBetween(
                `pod_leg_brace_${i + 1}_${side > 0 ? 'l' : 'r'}`,
                braceStart,
                [footPos[0] + tx * side * 0.05 * S, L.footH * 0.85, footPos[2] + tz * side * 0.05 * S],
                [0.022 * S, 0.018 * S],
                matTrim,
                { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
            );
        }
    }
    footPadGeo.dispose();
    legBracketGeo.dispose();
    shockSleeveGeo.dispose();

    const hatchMount = makeGroup('pod_hatch_mount');
    hatchMount.position.set(0, L.hatchY, L.rAtHatch - 0.035 * S);
    hatchMount.rotation.x = -L.coneTilt;
    animGroup.add(hatchMount);

    const hatchFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.hatchW, L.hatchH, L.hatchD, 0.055 * S, 0.13 * S, 0.014 * S, { face: '+z' }));
    const hatchFrame = markNamedPart(makeMesh('pod_hatch_frame', hatchFrameGeo, matTrim));
    hatchMount.add(hatchFrame);
    hatchFrameGeo.dispose();

    const cabinBulkhead = makeMesh('pod_cabin_bulkhead', makeRoundedBox(L.hatchW * 0.76, L.hatchH * 0.78, 0.03 * S, 0.008 * S, 1, 2.5), matHeatShield);
    cabinBulkhead.position.set(0, 0, -L.hatchD * 0.34);
    const cabinStrip = makeMesh('pod_cabin_light_strip', makeRoundedBox(L.hatchW * 0.54, 0.045 * S, 0.025 * S, 0.008 * S, 1, 2.5), matCabinGlow, false);
    cabinStrip.position.set(0, L.hatchH * 0.24, -L.hatchD * 0.28);
    hatchMount.add(cabinBulkhead, cabinStrip);

    const hatchPivot = markNamedPart(mountPivotAtLocal('door_hatch_pivot', hatchMount, [L.hatchW * 0.44, 0, L.hatchD * 0.48], {
        role: 'hatch_door',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-85, 0] },
        defaultOpenRatio: hatchOpen
    }));
    const hatchOffset = makeOffsetGroup(hatchPivot, 'door_hatch_offset', { rot: [0, -hatchOpen * 1.35, 0] });

    const doorPanelW = L.hatchW * 0.86;
    const doorPanelH = L.hatchH * 0.86;
    const doorPanel = markNamedPart(makeMesh('pod_hatch_door_panel', bakeConvexEdgeHighlight(makeRoundedBox(doorPanelW, doorPanelH, 0.055 * S, 0.018 * S, 2, 2.5)), matHull));
    doorPanel.position.set(-doorPanelW * 0.5 + 0.01 * S, 0, 0.018 * S);
    hatchOffset.add(doorPanel);

    const portholeRimGeo = new THREE.TorusGeometry(L.rPorthole, 0.022 * S, 8, 20);
    const portholeRim = makeMesh('pod_hatch_porthole_rim', portholeRimGeo, matChrome);
    portholeRim.position.set(-doorPanelW * 0.5 + 0.01 * S, 0.08 * S, 0.052 * S);
    hatchOffset.add(portholeRim);
    portholeRimGeo.dispose();

    const portholeBacking = makeMesh('pod_hatch_porthole_back', makeLatheProfile([[0, 0], [L.rPorthole * 0.88, 0], [L.rPorthole * 0.88, 0.018 * S], [0, 0.018 * S]], 16), matCabinGlow, false);
    portholeBacking.rotation.x = Math.PI * 0.5;
    portholeBacking.position.set(-doorPanelW * 0.5 + 0.01 * S, 0.08 * S, 0.036 * S);
    const portholeGlass = makeMesh('pod_hatch_porthole_glass', makeLatheProfile([[0, 0], [L.rPorthole * 0.90, 0], [L.rPorthole * 0.72, 0.028 * S], [0, 0.034 * S]], 16), matGlass, false);
    portholeGlass.rotation.x = Math.PI * 0.5;
    portholeGlass.position.set(-doorPanelW * 0.5 + 0.01 * S, 0.08 * S, 0.044 * S);
    hatchOffset.add(portholeBacking, portholeGlass);

    const handleGeo = makeTaperedTube([
        [-0.08 * S, 0, 0],
        [-0.08 * S, 0, 0.055 * S],
        [0.08 * S, 0, 0.055 * S],
        [0.08 * S, 0, 0]
    ], 0.014 * S, 12, 8);
    const hatchHandle = makeMesh('pod_hatch_handle', handleGeo, matStripe);
    hatchHandle.position.set(-doorPanelW * 0.5 + 0.01 * S, -0.14 * S, 0.042 * S);
    hatchOffset.add(hatchHandle);
    handleGeo.dispose();

    const hingeKnuckleGeo = makeLatheProfile([[0, -0.045 * S], [0.026 * S, -0.045 * S], [0.026 * S, 0.045 * S], [0, 0.045 * S]], 10);
    for (const sy of [-0.18 * S, 0.18 * S]) {
        const knuck = makeMesh(`pod_hatch_hinge_${sy > 0 ? 'top' : 'bot'}`, hingeKnuckleGeo, matChrome);
        knuck.position.set(L.hatchW * 0.44, sy, L.hatchD * 0.48);
        hatchMount.add(knuck);
    }
    hingeKnuckleGeo.dispose();

    const upperWinY = 1.82 * S;
    const upperWinT = (upperWinY - L.hullBotY) / (L.hullTopY - L.hullBotY);
    const rAtWin = L.rBase + (L.rShoulder - L.rBase) * upperWinT;
    const winMount = makeGroup('pod_upper_window_mount');
    winMount.position.set(0, upperWinY, rAtWin - 0.02 * S);
    winMount.rotation.x = -L.coneTilt;
    animGroup.add(winMount);

    const winFrame = markNamedPart(makeMesh('pod_upper_window_frame', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.22 * S, 0.09 * S, 0.024 * S, 2, 2.4)), matTrim));
    const winBack = makeMesh('pod_upper_window_glow', makeRoundedBox(0.28 * S, 0.13 * S, 0.02 * S, 0.012 * S, 1, 2.5), matCabinGlow, false);
    winBack.position.set(0, 0, 0.036 * S);
    const winGlass = makeMesh('pod_upper_window_glass', makeRoundedBox(0.30 * S, 0.14 * S, 0.028 * S, 0.014 * S, 1, 2.5), matGlass, false);
    winGlass.position.set(0, 0, 0.048 * S);
    winMount.add(winFrame, winBack, winGlass);

    const matLivery = makeCanvasDecal('mat_pod_livery', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1B222C';
        ctx2d.fillRect(16, 20, w - 32, h - 40);
        ctx2d.strokeStyle = pal.stripe;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(24, 28, w - 48, h - 56);
        ctx2d.fillStyle = '#F4F7FA';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('OP-07', w * 0.5, h * 0.44, w - 96);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('ORBITAL CREW', w * 0.5, h * 0.74, w - 96);
    }, { width: 512, height: 256, dayEmissive: glowHex, dayEmissiveIntensity: 0.15, nightEmissive: glowHex, nightEmissiveIntensity: 0.75 });

    const plaqueHostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.22 * S, 0.05 * S, 0.012 * S, 1, 2.5));
    for (const side of [-1, 1]) {
        const plaqueHost = makeMesh(`pod_livery_plate_${side > 0 ? 'l' : 'r'}`, plaqueHostGeo, matTrim);
        plaqueHost.position.set(side * (rAtWin - 0.01 * S), upperWinY - 0.06 * S, 0.06 * S);
        plaqueHost.rotation.y = side * Math.PI * 0.5;
        plaqueHost.rotation.x = -L.coneTilt;
        animGroup.add(plaqueHost);
        mountSurfaceDecal(`pod_livery_decal_${side > 0 ? 'l' : 'r'}`, plaqueHost, matLivery, [0.36 * S, 0.18 * S], {
            face: '+z',
            surfaceOffset: 0.005 * S,
            parent: plaqueHost
        });
    }
    plaqueHostGeo.dispose();

    const rcsBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.22 * S, 0.14 * S, 0.025 * S, 2, 2.4));
    const rcsNozGeo = makeLatheProfile([[0.018 * S, 0], [0.036 * S, 0], [0.022 * S, 0.055 * S], [0.012 * S, 0.055 * S]], 10);
    const rcsAngles = [Math.PI * 0.36, Math.PI * 0.68, -Math.PI * 0.36, -Math.PI * 0.68];
    const rcsY = 1.62 * S;
    const rcsR = L.rBase + (L.rShoulder - L.rBase) * ((rcsY - L.hullBotY) / (L.hullTopY - L.hullBotY));
    for (let i = 0; i < rcsAngles.length; i++) {
        const ang = rcsAngles[i];
        const podGrp = makeGroup(`pod_rcs_cluster_${i + 1}`);
        podGrp.position.set(Math.sin(ang) * (rcsR - 0.02 * S), rcsY, Math.cos(ang) * (rcsR - 0.02 * S));
        podGrp.rotation.y = ang;
        podGrp.add(makeMesh(`pod_rcs_housing_${i + 1}`, rcsBodyGeo, matTrim));
        const nozUp = makeMesh(`pod_rcs_noz_up_${i + 1}`, rcsNozGeo, matChrome);
        nozUp.position.set(0, 0.09 * S, 0.05 * S);
        const nozDn = makeMesh(`pod_rcs_noz_dn_${i + 1}`, rcsNozGeo, matChrome);
        nozDn.rotation.x = Math.PI;
        nozDn.position.set(0, -0.09 * S, 0.05 * S);
        podGrp.add(nozUp, nozDn);
        animGroup.add(podGrp);
    }
    rcsBodyGeo.dispose();
    rcsNozGeo.dispose();

    const rearMount = makeGroup('pod_rear_service_mount');
    rearMount.position.set(0, L.rearBayY, -(L.rAtRearBay - 0.03 * S));
    rearMount.rotation.x = L.coneTilt;
    animGroup.add(rearMount);

    const rearBayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.58 * S, 0.52 * S, 0.16 * S, 0.045 * S, 0.09 * S, 0.012 * S, { face: '-z' }));
    const rearBay = markNamedPart(makeMesh('pod_rear_umbilical_bay', rearBayGeo, matTrim));
    rearMount.add(rearBay);
    rearBayGeo.dispose();

    const finGeo = makeRoundedBox(0.44 * S, 0.028 * S, 0.065 * S, 0.007 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`pod_radiator_fin_${f + 1}`, finGeo, matHeatShield);
        fin.position.set(0, -0.15 * S + f * 0.065 * S, -0.04 * S);
        rearMount.add(fin);
    }
    finGeo.dispose();

    const portFlangeGeo = makeLatheProfile([
        [0.045 * S, 0],
        [0.088 * S, 0],
        [0.088 * S, 0.028 * S],
        [0.066 * S, 0.028 * S],
        [0.066 * S, 0.11 * S],
        [0.045 * S, 0.11 * S]
    ], 14);
    for (const side of [-1, 1]) {
        const portMesh = markNamedPart(makeMesh(`pod_cryo_port_${side > 0 ? 'l' : 'r'}`, portFlangeGeo, matChrome));
        portMesh.rotation.x = -Math.PI * 0.5;
        portMesh.position.set(side * 0.15 * S, 0.11 * S, -0.04 * S);
        rearMount.add(portMesh);
    }
    portFlangeGeo.dispose();

    const dialCapGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.032 * S], [0, 0.032 * S]], 18);
    const dialCap = makeMesh('pod_cryo_dial_housing', dialCapGeo, matDockMetal);
    dialCap.rotation.x = -Math.PI * 0.5;
    dialCap.position.set(0, 0.11 * S, -0.04 * S);
    rearMount.add(dialCap);
    dialCapGeo.dispose();

    const matCryoDial = makeCanvasDecal('mat_pod_cryo_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.28);
        ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.30 });
    mountSurfaceDecal('pod_cryo_dial_face', dialCap, matCryoDial, [0.165 * S, 0.165 * S], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: dialCap
    });

    const dockNeckGeo = makeLatheProfile([
        [0, L.dockNeckY - 0.04 * S],
        [L.rShoulder * 0.92, L.dockNeckY - 0.04 * S],
        [L.rShoulder * 0.86, L.dockNeckY + 0.18 * S],
        [L.rDock * 0.78, L.dockNeckY + 0.34 * S],
        [0, L.dockNeckY + 0.34 * S]
    ], 24);
    animGroup.add(markNamedPart(makeMesh('pod_docking_neck', dockNeckGeo, matTrim)));
    dockNeckGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.dockRingY, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const dockGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rDock, L.rDock * 0.84, 0.48), 0.095 * S, 0.012 * S, { axis: 'z', bevelSegments: 1 }));
    dockGearGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('pod_docking_gear_ring', dockGearGeo, matDockMetal)));
    dockGearGeo.dispose();

    const petalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.12 * S, 0.06 * S, 0.014 * S, 1, 2.5));
    const navLedGeo = new THREE.SphereGeometry(0.032 * S, 10, 8);
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2;
        const petal = makeMesh(`pod_dock_petal_${i + 1}`, petalGeo, matDockMetal);
        petal.position.set(Math.sin(ang) * (L.rDock * 0.82), 0.07 * S, Math.cos(ang) * (L.rDock * 0.82));
        petal.rotation.y = ang;
        petal.rotation.x = -0.22;
        rotorPivot.add(petal);
        if (i % 2 === 0) {
            const led = makeMesh(`pod_dock_beacon_${i + 1}`, navLedGeo, matGlow, false);
            led.position.set(Math.sin(ang) * (L.rDock * 0.96), 0.02 * S, Math.cos(ang) * (L.rDock * 0.96));
            rotorPivot.add(led);
        }
    }
    petalGeo.dispose();
    navLedGeo.dispose();

    const noseCapGeo = makeLatheProfile([
        [0, L.dockRingY + 0.08 * S],
        [L.rDock * 0.72, L.dockRingY + 0.08 * S],
        [L.rDock * 0.64, L.dockRingY + 0.24 * S],
        [L.rDock * 0.36, L.dockRingY + 0.42 * S],
        [0.06 * S, L.apexTopY - 0.08 * S],
        [0, L.apexTopY - 0.08 * S]
    ], 24);
    animGroup.add(markNamedPart(makeMesh('pod_parachute_cap', noseCapGeo, matHull)));
    noseCapGeo.dispose();

    const apexMast = makeMesh('pod_apex_beacon_mast', makeLatheProfile([[0, 0], [0.055 * S, 0], [0.036 * S, 0.08 * S], [0, 0.08 * S]], 12), matTrim);
    apexMast.position.set(0, L.apexTopY - 0.10 * S, 0);
    const apexLight = markNamedPart(makeMesh('pod_apex_beacon', new THREE.SphereGeometry(0.048 * S, 12, 10), matGlow, false));
    apexLight.position.set(0, L.apexTopY - 0.01 * S, 0);
    animGroup.add(apexMast, apexLight);

    const railGeo = makeTaperedTube([
        [0, -0.22 * S, 0],
        [-0.08 * S, -0.20 * S, 0],
        [-0.08 * S, 0.20 * S, 0],
        [0, 0.22 * S, 0]
    ], 0.016 * S, 12, 8);
    const evaRail = makeMesh('pod_eva_grab_rail', railGeo, matStripe);
    evaRail.position.set(-(L.rAtHatch - 0.01 * S), L.hatchY + 0.06 * S, 0.16 * S);
    evaRail.rotation.z = -L.coneTilt;
    animGroup.add(evaRail);
    railGeo.dispose();

    if (hasSolarComms) {
        const boomBase = [L.rShoulder + 0.02 * S, L.hullTopY - 0.22 * S, -0.06 * S];
        const boomTip = [L.rBase + 0.12 * S, L.hullTopY + 0.04 * S, -0.06 * S];
        makeStrutBetween('pod_comms_boom', boomBase, boomTip, [0.028 * S, 0.022 * S], matTrim, { embed: 0.025 * S, radialSeg: 10, parent: animGroup });

        const dishGrp = makeGroup('pod_comms_dish_group');
        dishGrp.position.set(boomTip[0], boomTip[1], boomTip[2]);
        dishGrp.rotation.z = -0.42;
        dishGrp.rotation.y = 0.28;
        animGroup.add(dishGrp);

        const dishGeo = makeLatheProfile([
            [0, 0],
            [L.rDish * 0.35, 0.015 * S],
            [L.rDish * 0.78, 0.055 * S],
            [L.rDish, 0.105 * S],
            [L.rDish - 0.018 * S, 0.112 * S],
            [L.rDish * 0.72, 0.066 * S],
            [0, 0.026 * S]
        ], 20);
        dishGrp.add(markNamedPart(makeMesh('pod_comms_dish', dishGeo, matHull)));
        dishGeo.dispose();

        const feedRod = makeMesh('pod_comms_feed_rod', makeLatheProfile([[0, 0.02 * S], [0.018 * S, 0.02 * S], [0.012 * S, 0.17 * S], [0, 0.17 * S]], 8), matChrome);
        const feedTip = makeMesh('pod_comms_transceiver', new THREE.SphereGeometry(0.028 * S, 10, 8), matGlow, false);
        feedTip.position.set(0, 0.18 * S, 0);
        dishGrp.add(feedRod, feedTip);

        const auxPanel = markNamedPart(makeMesh('pod_aux_solar_wing', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.44 * S, 0.032 * S, 0.01 * S, 1, 2.5)), matStripe));
        auxPanel.position.set(L.rAtHatch + 0.14 * S, L.hatchY + 0.12 * S, -0.18 * S);
        auxPanel.rotation.y = 0.35;
        makeStrutBetween('pod_aux_panel_strut', [L.rAtHatch - 0.05 * S, L.hatchY + 0.12 * S, -0.16 * S], [L.rAtHatch + 0.10 * S, L.hatchY + 0.12 * S, -0.18 * S], 0.022 * S, matTrim, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });
        animGroup.add(auxPanel);
    }

    addSocket('port_a', animGroup, [-0.15 * S, L.rearBayY + 0.12 * S, -(L.rAtRearBay + 0.12 * S)], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.15 * S, L.rearBayY + 0.12 * S, -(L.rAtRearBay + 0.12 * S)], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('thruster_fx', animGroup, [0, L.nozzleTipY, 0], [Math.PI, 0, 0], { accepts: ['vfx_thruster'] });
    addSocket('top_stack', animGroup, [0, L.apexTopY + 0.04 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(mainHull, { name: 'col_capsule_hull', type: 'capsule', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(animGroup, { name: 'col_capsule_footprint', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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