// Asset: space_airlock_hatch | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2m modular pressurized sci-fi bulkhead with articulated octagonal airlock hatch, dogging wheel & recessed chamber.
// Grid-locked 2.000m seamless mating faces (snap_left / snap_right) with hinge_mechanism rig.

export const meta = {
    id: 'space_airlock_hatch',
    name: 'Space Airlock Hatch',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'tiling_wall', 'pressurized_airlock'],
    sceneTags: ['scifi', 'space', 'airlock', 'hatch', 'bulkhead', 'modular', 'door'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'industrial_hazard', 'deep_space_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasControlPanel: { type: 'boolean', group: 'structure', default: true },
        hasTopConduitRack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Orbital Airlock Sealed', values: { colorway: 'orbital_white', accentColor: '', wallHeight: 3.0, hasControlPanel: true, hasTopConduitRack: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Compact Bulkhead Hatch', values: { colorway: 'orbital_white', accentColor: '', wallHeight: 2.6, hasControlPanel: false, hasTopConduitRack: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Tall Hazard Airlock Open', values: { colorway: 'industrial_hazard', accentColor: '', wallHeight: 3.4, hasControlPanel: true, hasTopConduitRack: true, openAmount: 0.8, nightMode: false } },
        night_or_state: { label: 'Deep Space Night Cycle', values: { colorway: 'deep_space_slate', accentColor: '#00E5FF', wallHeight: 3.0, hasControlPanel: true, hasTopConduitRack: false, openAmount: 0.35, nightMode: true } },
        alt_silhouette: { label: 'Cargo Bay Pressure Hatch', values: { colorway: 'industrial_hazard', accentColor: '#FF9E2C', wallHeight: 3.2, hasControlPanel: false, hasTopConduitRack: true, openAmount: 0.55, nightMode: false } }
    },
    relatedAssets: ['scifi_corridor_window_wall', 'orbital_cargo_crate', 'eva_suit_locker', 'pressurized_duct_junction'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'industrial_hazard', 'deep_space_slate'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hasControlPanel = options.hasControlPanel !== undefined ? Boolean(options.hasControlPanel) : true;
    const hasTopConduitRack = options.hasTopConduitRack !== undefined ? Boolean(options.hasTopConduitRack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasControlPanel, hasTopConduitRack, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: { hull: '#DCE3EC', trim: '#475262', hatch: '#C8D2DF', hazard: '#E8A838', steel: '#A8B5C4', rubber: '#2B313A', chamber: '#262C35', glow: '#00E5FF' },
        industrial_hazard: { hull: '#8D97A3', trim: '#3D444E', hatch: '#737D8A', hazard: '#F0A524', steel: '#B4BFC9', rubber: '#262B32', chamber: '#22262E', glow: '#FF9E2C' },
        deep_space_slate: { hull: '#4B5564', trim: '#2E3540', hatch: '#5B6778', hazard: '#D9534F', steel: '#9AA8B8', rubber: '#1F242B', chamber: '#1A1F26', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH: 0.38,
        corniceH: 0.24,
        doorW: 1.18,
        doorH: 2.04,
        leafW: 1.08,
        leafH: 1.96,
        leafD: 0.076,
        rPorthole: 0.22,
        rWheel: 0.21,
        rPipe: 0.032,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.6, 2.45)
    });

    const matHull = makeMat('mat_airlock_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.54, metalness: 0.14, hdrMetalness: 0.30,
        microTexture: true, microKind: 'panel_lines', aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_airlock_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.68, metalness: 0.22, hdrMetalness: 0.45,
        microTexture: true, microKind: 'panel_lines', aoYRange: [0, L.wallH]
    });
    const matHatch = makeMat('mat_airlock_hatch', 'primary_surface', {
        color: pal.hatch, roughness: 0.48, metalness: 0.20, hdrMetalness: 0.42,
        microTexture: true, microKind: 'panel_lines'
    });
    const matHazard = makeMat('mat_airlock_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.44, metalness: 0.12, hdrMetalness: 0.24
    });
    const matSteel = makeMat('mat_airlock_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matRubber = makeMat('mat_airlock_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'rubber'
    });
    const matChamber = makeMat('mat_airlock_chamber', 'stone_mineral', {
        color: pal.chamber, roughness: 0.84, metalness: 0.08
    });
    const matGlass = makeMat('mat_airlock_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.46, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_airlock_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const decalHatchMat = makeCanvasDecal('decal_airlock_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#262C35';
        ctx.fillRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = pal.hazard;
        for (let sx = -h; sx < w + h; sx += 44) {
            ctx.beginPath();
            ctx.moveTo(sx, h - 36);
            ctx.lineTo(sx + 22, h - 36);
            ctx.lineTo(sx + 6, h - 10);
            ctx.lineTo(sx - 16, h - 10);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = pal.hazard;
        ctx.lineWidth = 6;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#F2F6FA';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('AIRLOCK 04', w * 0.5, 84, w - 56);
        ctx.fillStyle = pal.hazard;
        ctx.font = 'bold 28px monospace';
        ctx.fillText('PRESSURIZED SEAL', w * 0.5, 134, w - 64);
    }, { width: 512, height: 210, roughness: 0.46, metalness: 0.08, transparent: true });

    const decalScreenMat = makeCanvasDecal('decal_airlock_panel', (ctx, w, h) => {
        ctx.fillStyle = '#0D1924';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(openAmount > 0.05 ? 'CYCLE OPEN' : '101.3 kPa', w * 0.5, 62, w - 36);
        ctx.fillStyle = '#20405A';
        ctx.fillRect(28, 88, w - 56, 26);
        ctx.fillStyle = glowHex;
        const barW = Math.max(24, (w - 56) * (1.0 - openAmount * 0.65));
        ctx.fillRect(28, 88, barW, 26);
        ctx.fillStyle = '#B8D8E8';
        ctx.font = 'bold 24px monospace';
        ctx.fillText(openAmount > 0.05 ? 'VENT ACTIVE' : 'O2 NOMINAL', w * 0.5, 158, w - 36);
        ctx.fillStyle = pal.hazard;
        ctx.fillRect(28, 184, w - 56, 18);
    }, {
        width: 256, height: 224, roughness: 0.16, metalness: 0.06, transparent: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_airlock_hull) matByName.mat_airlock_hull.color.set(p.hull);
        if (matByName.mat_airlock_trim) matByName.mat_airlock_trim.color.set(p.trim);
        if (matByName.mat_airlock_hatch) matByName.mat_airlock_hatch.color.set(p.hatch);
        if (matByName.mat_airlock_hazard) matByName.mat_airlock_hazard.color.set(p.hazard);
        if (matByName.mat_airlock_steel) matByName.mat_airlock_steel.color.set(p.steel);
        if (matByName.mat_airlock_rubber) matByName.mat_airlock_rubber.color.set(p.rubber);
        if (matByName.mat_airlock_chamber) matByName.mat_airlock_chamber.color.set(p.chamber);
        if (matByName.mat_airlock_glow) {
            matByName.mat_airlock_glow.color.set(g);
            setDayEmissive(matByName.mat_airlock_glow, g, 0.38);
            setNightEmissive(matByName.mat_airlock_glow, g, 1.55);
        }
        if (matByName.decal_airlock_panel) {
            setDayEmissive(matByName.decal_airlock_panel, g, 0.35);
            setNightEmissive(matByName.decal_airlock_panel, g, 1.15);
        }
    });

    const sidePierW = (L.wallW - L.doorW) * 0.5;
    const pierH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(sidePierW, pierH, L.wallD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(sidePierW - 0.016, L.dadoH, L.wallD + 0.036, 0.012, 2, L.smooth);
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.125, L.doorH + 0.12, L.wallD + 0.056, 0.014, 2, L.smooth));
    const rearRibGeo = makeRoundedBox(0.065, pierH - L.dadoH - 0.16, 0.032, 0.008, 1, L.smooth);
    const pierMeshes = [];

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`bulkhead_pier_${tag}`, pierGeo, matHull));
        pier.position.set(pierX, pierH * 0.5, 0);
        animGroup.add(pier);
        pierMeshes.push(pier);

        const dado = makeMesh(`bulkhead_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(sgn * (L.wallW * 0.5 - sidePierW * 0.5 - 0.006), L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const bumper = makeMesh(`bulkhead_bumper_${tag}`, makeRoundedBox(sidePierW - 0.032, 0.052, L.wallD + 0.054, 0.010, 1, L.smooth), matRubber);
        bumper.position.set(sgn * (L.wallW * 0.5 - sidePierW * 0.5 - 0.010), 0.11, 0);
        animGroup.add(bumper);

        const pilaster = markNamedPart(makeMesh(`airlock_pilaster_${tag}`, pilasterGeo, matTrim));
        pilaster.position.set(sgn * (L.doorW * 0.5 + 0.062), (L.doorH + 0.12) * 0.5, 0);
        animGroup.add(pilaster);

        const stripe = makeMesh(`hazard_trim_${tag}`, makeRoundedBox(0.048, 0.34, L.wallD + 0.068, 0.006, 1, L.smooth), matHazard);
        stripe.position.set(sgn * (L.doorW * 0.5 + 0.062), 0.62, 0);
        animGroup.add(stripe);

        const rearRib = makeMesh(`rear_service_rib_${tag}`, rearRibGeo, matTrim);
        rearRib.position.set(sgn * 0.84, L.dadoH + (pierH - L.dadoH - 0.16) * 0.5, -L.wallD * 0.5 - 0.014);
        animGroup.add(rearRib);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    pilasterGeo.dispose();
    rearRibGeo.dispose();

    const headerH = L.wallH - L.corniceH - L.doorH;
    const headerMesh = markNamedPart(makeMesh('bulkhead_header', makeRoundedBox(L.doorW, headerH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }), matHull));
    headerMesh.position.set(0, L.doorH + headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const lintelBeam = markNamedPart(makeMesh('airlock_lintel', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.25, 0.14, L.wallD + 0.064, 0.014, 2, L.smooth)), matTrim));
    lintelBeam.position.set(0, L.doorH + 0.07, 0);
    animGroup.add(lintelBeam);

    const statusStrip = makeMesh('airlock_status_strip', makeRoundedBox(0.62, 0.032, 0.024, 0.006, 1, L.smooth), matGlow, false);
    statusStrip.position.set(0, L.doorH + 0.07, L.wallD * 0.5 + 0.034);
    animGroup.add(statusStrip);

    const rearStatusStrip = makeMesh('rear_status_strip', makeRoundedBox(0.46, 0.028, 0.022, 0.006, 1, L.smooth), matGlow, false);
    rearStatusStrip.position.set(0, L.doorH + 0.07, -L.wallD * 0.5 - 0.034);
    animGroup.add(rearStatusStrip);

    const cornice = markNamedPart(makeMesh('bulkhead_cornice', makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.064, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }), matTrim));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const topPlate = makeMesh('cornice_top_plate', makeRoundedBox(1.88, 0.022, L.wallD + 0.016, 0.006, 1, L.smooth), matSteel);
    topPlate.position.set(0, L.wallH - 0.012, 0);
    animGroup.add(topPlate);

    const vestibule = markNamedPart(makeMesh('airlock_vestibule', makeRecessedPanel(L.doorW - 0.02, L.doorH, 0.24, 0.075, 0.20, 0.010), matChamber));
    vestibule.position.set(0, L.doorH * 0.5, -0.04);
    vestibule.userData.aoOccluder = false;
    animGroup.add(vestibule);

    const sillStep = markNamedPart(makeMesh('airlock_threshold_sill', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - 0.06, 0.056, L.wallD + 0.052, 0.010, 2, L.smooth)), matSteel));
    sillStep.position.set(0, 0.028, 0);
    animGroup.add(sillStep);

    const innerGrate = makeMesh('airlock_inner_grate', makeRoundedBox(L.doorW - 0.22, 0.018, 0.14, 0.004, 1, L.smooth), matRubber);
    innerGrate.position.set(0, 0.062, -0.03);
    animGroup.add(innerGrate);

    for (const iy of [0.58, 1.04, 1.50]) {
        const chamberRib = makeMesh(`chamber_inner_rib_${Math.round(iy * 100)}`, makeRoundedBox(L.doorW - 0.18, 0.034, 0.036, 0.006, 1, L.smooth), matTrim);
        chamberRib.position.set(0, iy, -0.115);
        animGroup.add(chamberRib);
    }

    const rearManifold = makeMesh('rear_pressure_manifold', makeRoundedBox(0.46, 0.24, 0.058, 0.012, 2, L.smooth), matTrim);
    rearManifold.position.set(0, L.doorH + Math.min(headerH * 0.52, 0.34), -L.wallD * 0.5 - 0.024);
    animGroup.add(rearManifold);

    makeStrutBetween('rear_equalizer_pipe_l', [-0.20, L.doorH + 0.26, -L.wallD * 0.5 - 0.028], [-0.82, 1.68, -L.wallD * 0.5 - 0.028], [0.022, 0.022], matSteel, { embed: 0.02, parent: animGroup });
    makeStrutBetween('rear_equalizer_pipe_r', [0.20, L.doorH + 0.26, -L.wallD * 0.5 - 0.028], [0.82, 1.68, -L.wallD * 0.5 - 0.028], [0.022, 0.022], matSteel, { embed: 0.02, parent: animGroup });

    const hingeX = -L.doorW * 0.5 + 0.05;
    const hingeZ = L.wallD * 0.5 + 0.018;
    const hingePinGeo = makeLatheProfile([[0, -0.09], [0.034, -0.09], [0.038, -0.075], [0.038, 0.075], [0.034, 0.09], [0, 0.09]], 12);
    for (const [idx, hy] of [[1, 0.52], [2, 1.54]]) {
        const knuckle = makeMesh(`hinge_knuckle_${idx}`, hingePinGeo, matSteel);
        knuckle.position.set(hingeX, hy, hingeZ);
        animGroup.add(knuckle);
        makeStrutBetween(`hinge_anchor_${idx}`, [hingeX - 0.075, hy, L.wallD * 0.5 - 0.02], [hingeX, hy, hingeZ], [0.026, 0.026], matSteel, { embed: 0.018, parent: animGroup });
    }
    hingePinGeo.dispose();

    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [hingeX, 0, hingeZ], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-110, 0] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.65, 0] });

    const cCham = 0.17;
    const hw = L.leafW * 0.5;
    const hh = L.leafH * 0.5;
    const hatchOutline = [
        [-hw + cCham, -hh], [hw - cCham, -hh],
        [hw, -hh + cCham], [hw, hh - cCham],
        [hw - cCham, hh], [-hw + cCham, hh],
        [-hw, hh - cCham], [-hw, -hh + cCham]
    ];
    const hatchSlabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hatchOutline, L.leafD, 0.014, { axis: 'z', cornerRadius: 0.018, bevelSegments: 2 }));
    const doorLeaf = markNamedPart(makeMesh('hatch_door_slab', hatchSlabGeo, matHatch));
    doorLeaf.position.set(hw, L.doorH * 0.5, 0);
    doorOff.add(doorLeaf);
    hatchSlabGeo.dispose();

    const gasketGeo = makeBeveledExtrude(hatchOutline.map(([px, py]) => [px * 1.015, py * 1.01]), 0.028, 0.008, { axis: 'z', cornerRadius: 0.016, bevelSegments: 1 });
    const hatchGasket = makeMesh('hatch_seal_gasket', gasketGeo, matRubber);
    hatchGasket.position.set(hw, L.doorH * 0.5, -L.leafD * 0.5 - 0.008);
    doorOff.add(hatchGasket);
    gasketGeo.dispose();

    for (const [idx, hy] of [[1, 0.52], [2, 1.54]]) {
        makeStrutBetween(`hatch_hinge_arm_${idx}`, [0, hy, 0], [0.16, hy, 0.036], [0.024, 0.022], matSteel, { embed: 0.018, parent: doorOff });
    }

    const hatchRibTop = makeMesh('hatch_armor_rib_top', makeRoundedBox(L.leafW * 0.72, 0.068, 0.036, 0.010, 2, L.smooth), matTrim);
    hatchRibTop.position.set(hw, L.doorH * 0.87, L.leafD * 0.5 + 0.010);
    doorOff.add(hatchRibTop);

    const hatchPlateLow = makeMesh('hatch_stencil_plate', makeRoundedBox(0.56, 0.23, 0.024, 0.008, 1, L.smooth), matTrim);
    hatchPlateLow.position.set(hw, 0.28, L.leafD * 0.5 + 0.008);
    doorOff.add(hatchPlateLow);
    mountSurfaceDecal('hatch_stencil_decal', hatchPlateLow, decalHatchMat, [0.50, 0.20], { face: '+z', surfaceOffset: 0.0045, parent: doorOff });

    const portholeY = L.doorH * 0.67;
    const portholeBezelGeo = makeLatheProfile([
        [L.rPorthole * 0.82, -0.022], [L.rPorthole * 1.14, -0.022],
        [L.rPorthole * 1.18, 0.012], [L.rPorthole * 1.04, 0.034],
        [L.rPorthole * 0.86, 0.034], [L.rPorthole * 0.82, 0.010], [L.rPorthole * 0.82, -0.022]
    ], 24);
    const portholeBezel = markNamedPart(makeMesh('hatch_porthole_bezel', portholeBezelGeo, matSteel));
    portholeBezel.rotation.x = Math.PI * 0.5;
    portholeBezel.position.set(hw, portholeY, L.leafD * 0.5 + 0.006);
    doorOff.add(portholeBezel);
    portholeBezelGeo.dispose();

    const portholeBackingGeo = new THREE.CylinderGeometry(L.rPorthole * 0.84, L.rPorthole * 0.84, 0.016, 20);
    const portholeBacking = makeMesh('hatch_porthole_backing', portholeBackingGeo, matChamber);
    portholeBacking.rotation.x = Math.PI * 0.5;
    portholeBacking.position.set(hw, portholeY, L.leafD * 0.5 - 0.002);
    doorOff.add(portholeBacking);
    portholeBackingGeo.dispose();

    const portholeGlassGeo = new THREE.CylinderGeometry(L.rPorthole * 0.84, L.rPorthole * 0.84, 0.014, 20);
    const portholeGlass = markNamedPart(makeMesh('hatch_porthole_glass', portholeGlassGeo, matGlass, false));
    portholeGlass.rotation.x = Math.PI * 0.5;
    portholeGlass.position.set(hw, portholeY, L.leafD * 0.5 + 0.018);
    doorOff.add(portholeGlass);
    portholeGlassGeo.dispose();

    const boltGeo = new THREE.CylinderGeometry(0.013, 0.013, 0.022, 6);
    for (let bi = 0; bi < 8; bi++) {
        const ang = (bi / 8) * Math.PI * 2;
        const bolt = makeMesh(`porthole_bolt_${bi + 1}`, boltGeo, matTrim);
        bolt.rotation.x = Math.PI * 0.5;
        bolt.position.set(hw + Math.cos(ang) * (L.rPorthole * 1.03), portholeY + Math.sin(ang) * (L.rPorthole * 1.03), L.leafD * 0.5 + 0.032);
        doorOff.add(bolt);
    }
    boltGeo.dispose();

    const wheelY = L.doorH * 0.37;
    const wheelMountBase = makeMesh('hatch_wheel_collar', makeLatheProfile([[0, 0], [0.095, 0], [0.088, 0.026], [0.068, 0.038], [0, 0.038]], 16), matTrim);
    wheelMountBase.rotation.x = Math.PI * 0.5;
    wheelMountBase.position.set(hw, wheelY, L.leafD * 0.5 - 0.004);
    doorOff.add(wheelMountBase);

    const wheelPivot = markNamedPart(mountPivotAtLocal('lever_pivot', doorOff, [hw, wheelY, L.leafD * 0.5 + 0.048], {
        role: 'lock_wheel', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-180, 180] }, defaultOpenRatio: openAmount
    }));
    const wheelOff = makeOffsetGroup(wheelPivot, 'wheel_turn_offset', { rot: [0, 0, openAmount * Math.PI * 0.75] });

    const wheelHubGeo = makeLatheProfile([[0, -0.026], [0.048, -0.026], [0.056, 0.018], [0.044, 0.036], [0, 0.036]], 16);
    const wheelHub = markNamedPart(makeMesh('lock_wheel_hub', wheelHubGeo, matSteel));
    wheelHub.rotation.x = Math.PI * 0.5;
    wheelOff.add(wheelHub);
    wheelHubGeo.dispose();

    const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, 0.022, 10, 24);
    const wheelRim = markNamedPart(makeMesh('lock_wheel_rim', wheelRimGeo, matHazard));
    wheelRim.position.set(0, 0, 0.014);
    wheelOff.add(wheelRim);
    wheelRimGeo.dispose();

    for (let si = 0; si < 4; si++) {
        const ang = (si / 4) * Math.PI * 2 + Math.PI * 0.25;
        makeStrutBetween(
            `lock_wheel_spoke_${si + 1}`,
            [0, 0, 0.010],
            [Math.cos(ang) * L.rWheel, Math.sin(ang) * L.rWheel, 0.014],
            [0.016, 0.014], matSteel, { embed: 0.012, parent: wheelOff }
        );
    }

    const dogPinGeo = makeRoundedBox(0.09, 0.048, 0.036, 0.008, 1, L.smooth);
    for (const [di, dx, dy] of [[1, L.leafW - 0.04, 0.62], [2, L.leafW - 0.04, 1.44]]) {
        const dog = makeMesh(`hatch_lock_dog_${di}`, dogPinGeo, matSteel);
        dog.position.set(dx, dy, 0.022);
        doorOff.add(dog);
    }
    dogPinGeo.dispose();

    const rearHandle = makeMesh('hatch_rear_grab_bar', makeRoundedBox(0.32, 0.038, 0.068, 0.010, 1, L.smooth), matSteel);
    rearHandle.position.set(hw, wheelY, -L.leafD * 0.5 - 0.034);
    doorOff.add(rearHandle);

    if (hasControlPanel) {
        const panelX = 0.80;
        const panelY = 1.24;
        const panelZ = L.wallD * 0.5 + 0.042;
        const panelHousing = markNamedPart(makeMesh('airlock_control_panel', bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.42, 0.088, 0.014, 2, L.smooth)), matTrim));
        panelHousing.position.set(panelX, panelY, panelZ);
        animGroup.add(panelHousing);

        mountSurfaceDecal('control_panel_screen', panelHousing, decalScreenMat, [0.18, 0.16], {
            face: '+z', offsetUV: [0, 0.075], surfaceOffset: 0.0045, parent: animGroup
        });

        const btnGeo = makeRoundedBox(0.056, 0.036, 0.024, 0.006, 1, L.smooth);
        const btnL = makeMesh('control_btn_cycle', btnGeo, matGlow, false);
        btnL.position.set(panelX - 0.048, panelY - 0.11, panelZ + 0.044);
        const btnR = makeMesh('control_btn_override', btnGeo, matHazard);
        btnR.position.set(panelX + 0.048, panelY - 0.11, panelZ + 0.044);
        animGroup.add(btnL, btnR);
        btnGeo.dispose();

        makeStrutBetween('control_conduit_pipe', [panelX, panelY + 0.19, panelZ - 0.012], [panelX, L.wallH - L.corniceH, L.wallD * 0.5 + 0.018], [0.018, 0.018], matSteel, { embed: 0.02, parent: animGroup });
    }

    if (hasTopConduitRack) {
        const pipeY1 = L.wallH - L.corniceH - 0.11;
        const pipeY2 = L.wallH - L.corniceH - 0.21;
        const pipeZ = L.wallD * 0.5 + 0.036;
        const pipeLen = 1.984;
        const pipeGeo = new THREE.CylinderGeometry(L.rPipe, L.rPipe, pipeLen, 12);
        const pipeTop = markNamedPart(makeMesh('top_o2_conduit', pipeGeo, matSteel));
        pipeTop.rotation.z = Math.PI * 0.5;
        pipeTop.position.set(0, pipeY1, pipeZ);
        const pipeBot = makeMesh('top_n2_conduit', pipeGeo, matHazard);
        pipeBot.rotation.z = Math.PI * 0.5;
        pipeBot.position.set(0, pipeY2, pipeZ);
        animGroup.add(pipeTop, pipeBot);
        pipeGeo.dispose();

        const clampGeo = makeRoundedBox(0.068, 0.20, 0.088, 0.010, 1, L.smooth);
        for (const [ci, cx] of [[1, -0.74], [2, 0.0], [3, 0.74]]) {
            const cMesh = makeMesh(`conduit_clamp_${ci}`, clampGeo, matTrim);
            cMesh.position.set(cx, (pipeY1 + pipeY2) * 0.5, pipeZ - 0.008);
            animGroup.add(cMesh);
        }
        clampGeo.dispose();

        const beaconHousing = makeMesh('airlock_beacon_housing', makeRoundedBox(0.28, 0.082, 0.076, 0.012, 2, L.smooth), matTrim);
        beaconHousing.position.set(0, L.wallH - L.corniceH * 0.5, L.wallD * 0.5 + 0.044);
        const beaconLens = makeMesh('airlock_beacon_lens', makeRoundedBox(0.18, 0.044, 0.032, 0.008, 1, L.smooth), matGlow, false);
        beaconLens.position.set(0, L.wallH - L.corniceH * 0.5, L.wallD * 0.5 + 0.076);
        animGroup.add(beaconHousing, beaconLens);
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [-0.80, 1.48, L.wallD * 0.5 + 0.005], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([...pierMeshes, headerMesh, cornice], { name: 'col_bulkhead_frame', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(doorLeaf, { name: 'col_hatch_door', type: 'box', parentNode: doorOff, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}