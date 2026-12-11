// Asset: autopsy_steel_table | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism | Clinical Stainless Autopsy Table
// Features: Recessed drainage deck, hydro-sink + gooseneck faucet, sliding drawer, front service doors, articulated overhead surgical lamp & swivel tray.

export const meta = {
    id: 'autopsy_steel_table',
    name: 'Autopsy Steel Table',
    pack: 'hospital_clinic',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['medical_table', 'openable_drawer', 'openable_cabinet', 'surface_placement'],
    sceneTags: ['autopsy', 'hospital', 'clinic', 'forensic', 'medical', 'stainless_steel', 'table', 'workstation'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_steel', options: ['clinical_steel', 'forensic_slate', 'vintage_enamel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tableLength: { type: 'number', group: 'proportion', default: 2.05, min: 1.80, max: 2.30, step: 0.10 },
        equipRig: { type: 'select', group: 'structure', default: 'full_suite', options: ['full_suite', 'lamp_only', 'table_only'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Clinical Full Suite', values: { colorway: 'clinical_steel', accentColor: '', tableLength: 2.05, equipRig: 'full_suite', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Forensic Unit', values: { colorway: 'forensic_slate', accentColor: '', tableLength: 1.80, equipRig: 'table_only', openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Extended Open Access', values: { colorway: 'clinical_steel', accentColor: '', tableLength: 2.30, equipRig: 'full_suite', openAmount: 0.85, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Exam Lighting', values: { colorway: 'forensic_slate', accentColor: '#00E5FF', tableLength: 2.05, equipRig: 'lamp_only', openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Vintage Enamel Table', values: { colorway: 'vintage_enamel', accentColor: '#FF9E2C', tableLength: 1.95, equipRig: 'table_only', openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['surgical_instrument_cart', 'morgue_refrigeration_unit', 'clinical_wash_station', 'forensic_evidence_cabinet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_steel', 'forensic_slate', 'vintage_enamel'], 'clinical_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tableLength = clamp(options.tableLength, 1.80, 2.30, 2.05);
    const equipRig = pick(options.equipRig, ['full_suite', 'lamp_only', 'table_only'], 'full_suite');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tableLength, equipRig, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        clinical_steel: {
            steel: '#C4CFD9', steelDark: '#8D9AA8', enamel: '#DDE6EC',
            chrome: '#D8E2EC', rubber: '#2B313A', trim: '#4A6670', glow: '#7CEEFF'
        },
        forensic_slate: {
            steel: '#9AA5B1', steelDark: '#67727E', enamel: '#434D59',
            chrome: '#C4D0DC', rubber: '#22262D', trim: '#34414E', glow: '#FF9E2C'
        },
        vintage_enamel: {
            steel: '#B8C2BA', steelDark: '#7F8B82', enamel: '#8BB0A2',
            chrome: '#D4A24C', rubber: '#2E3235', trim: '#567066', glow: '#FFD27D'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasLamp = equipRig === 'full_suite' || equipRig === 'lamp_only';
    const hasSideTray = equipRig === 'full_suite';

    const L = strictLayout({
        S,
        tableW: tableLength * S,
        tableH: 0.84 * S,
        tableD: 0.80 * S,
        topThick: 0.088 * S,
        plinthW: 0.82 * S,
        plinthH: 0.058 * S,
        plinthD: 0.56 * S,
        colW: 0.70 * S,
        colD: 0.46 * S,
        colBotY: 0.048 * S,
        colTopY: 0.768 * S,
        drawerBayH: 0.165 * S,
        drawerW: 0.58 * S,
        drawerH: 0.125 * S,
        drawerD: 0.36 * S,
        drawerStroke: 0.28 * S,
        lowerBayH: 0.44 * S,
        sinkW: 0.44 * S,
        sinkD: 0.62 * S,
        sinkTubH: 0.19 * S,
        smoothness: clamp(roleProfile.smoothness, 2.25, 2.65, 2.45),
        hasLamp: hasLamp ? 1 : 0,
        hasSideTray: hasSideTray ? 1 : 0
    });

    const matSteel = makeMat('mat_table_steel', 'primary_surface', {
        color: pal.steel, roughness: 0.27, metalness: 0.56, hdrMetalness: 0.90,
        microKind: 'metal', weathering: 'subtle'
    });
    const matSteelDark = makeMat('mat_table_steel_dark', 'metal_hardware', {
        color: pal.steelDark, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
        microKind: 'metal', weathering: 'subtle'
    });
    const matChrome = makeMat('mat_table_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matEnamel = makeMat('mat_table_enamel', 'secondary_trim', {
        color: pal.enamel, roughness: 0.44, metalness: 0.10,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_table_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.50, metalness: 0.18
    });
    const matRubber = makeMat('mat_table_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
        color: '#D8F2FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_table_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.48 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.48, nightUseAccent: true
    });

    const matScreenDecal = makeCanvasDecal('mat_scale_screen_decal', (ctx, w, h) => {
        ctx.fillStyle = '#0D1821';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#2B5B6C';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#18303E';
        ctx.fillRect(24, 24, w - 48, 56);
        ctx.fillStyle = '#7CEEFF';
        ctx.font = 'bold 28px monospace';
        ctx.fillText('HYDRO-FLOW / SCALE UNIT', 36, 62, w - 72);
        ctx.fillStyle = '#D8F6FF';
        ctx.font = 'bold 64px monospace';
        ctx.fillText('00.00 kg', 36, 152, w - 72);
        ctx.fillStyle = '#4ADE80';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('DRAIN: ACTIVE  TEMP: 18.4C', 36, 206, w - 72);
        ctx.fillStyle = '#224455';
        ctx.fillRect(36, 224, w - 72, 16);
        ctx.fillStyle = '#38BDF8';
        ctx.fillRect(36, 224, (w - 72) * 0.68, 16);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.16, metalness: 0.08,
        dayEmissive: '#38BDF8', dayEmissiveIntensity: 0.25,
        nightEmissive: '#7CEEFF', nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    const matSpecDecal = makeCanvasDecal('mat_rear_spec_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1E252D';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#9FB0C0';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#DCE6F0';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('MED-PRO SERIES 304SS', 34, 66, w - 68);
        ctx.fillStyle = '#9FB0C0';
        ctx.font = '24px monospace';
        ctx.fillText('MODEL: AT-2050-HD', 34, 118, w - 68);
        ctx.fillText('MAX LOAD: 250 KG', 34, 158, w - 68);
        ctx.fillText('HYDRO DRAIN: 45 L/MIN', 34, 198, w - 68);
        ctx.fillStyle = '#F59E0B';
        ctx.fillRect(34, 218, w - 68, 22);
        ctx.fillStyle = '#11161C';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('SANITIZE AFTER USE - GROUNDED UNIT', 44, 235, w - 88);
    }, { width: 512, height: 256, transparent: false, roughness: 0.35, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_table_steel) matByName.mat_table_steel.color.set(p.steel);
        if (matByName.mat_table_steel_dark) matByName.mat_table_steel_dark.color.set(p.steelDark);
        if (matByName.mat_table_chrome) matByName.mat_table_chrome.color.set(p.chrome);
        if (matByName.mat_table_enamel) matByName.mat_table_enamel.color.set(p.enamel);
        if (matByName.mat_table_trim) matByName.mat_table_trim.color.set(p.trim);
        if (matByName.mat_table_rubber) matByName.mat_table_rubber.color.set(p.rubber);
        if (matByName.mat_table_glow) {
            matByName.mat_table_glow.color.set(g);
            setDayEmissive(matByName.mat_table_glow, g, 0.24);
            setNightEmissive(matByName.mat_table_glow, g, 1.48);
        }
        if (matByName.mat_scale_screen_decal) {
            setDayEmissive(matByName.mat_scale_screen_decal, g, 0.25);
            setNightEmissive(matByName.mat_scale_screen_decal, g, 0.95);
        }
    });

    // ---- 1. Pedestal Plinth, Rubber Leveling Feet & Floor Flange Bolts ----
    const plinth = markNamedPart(makeMesh(
        'pedestal_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.016 * S, 2, L.smoothness)),
        matSteelDark
    ));
    plinth.position.set(-0.08 * S, L.plinthH * 0.5 + 0.008 * S, 0);
    animGroup.add(plinth);

    const footGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.038 * S, 0.014 * S], [0.028 * S, 0.026 * S], [0, 0.026 * S]
    ], 10);
    const boltGeo = makeLatheProfile([
        [0, 0], [0.014 * S, 0], [0.014 * S, 0.012 * S], [0.009 * S, 0.016 * S], [0, 0.016 * S]
    ], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = -0.08 * S + sx * (L.plinthW * 0.5 - 0.065 * S);
            const fz = sz * (L.plinthD * 0.5 - 0.065 * S);
            const foot = makeMesh(`pedestal_foot_${tag}`, footGeo, matRubber);
            foot.position.set(fx, 0, fz);
            const bolt = makeMesh(`pedestal_bolt_${tag}`, boltGeo, matChrome);
            bolt.position.set(fx, L.plinthH + 0.006 * S, fz);
            animGroup.add(foot, bolt);
        }
    }
    footGeo.dispose();
    boltGeo.dispose();

    // ---- 2. Pedestal Column (Lower Recessed Cabinet Bay + Upper Drawer Bay + Rear Service Panel) ----
    const pedX = -0.08 * S;
    const lowerBayCenterY = L.colBotY + L.lowerBayH * 0.5 + 0.012 * S;
    const lowerCabinet = markNamedPart(makeMesh(
        'pedestal_lower_cabinet',
        makeRecessedPanel(L.colW, L.lowerBayH, L.colD, 0.034 * S, 0.30 * S, 0.008 * S, { upAxis: '+z' }),
        matEnamel
    ));
    lowerCabinet.position.set(pedX, lowerBayCenterY, 0);
    animGroup.add(lowerCabinet);

    // Interior shelf & clinical canisters inside lower cabinet (visible when doors open)
    const innerShelf = makeMesh(
        'cabinet_interior_shelf',
        makeRoundedBox(L.colW - 0.08 * S, 0.018 * S, 0.24 * S, 0.004 * S, 1, 2.5),
        matSteel
    );
    innerShelf.position.set(pedX, lowerBayCenterY - 0.02 * S, 0.02 * S);
    animGroup.add(innerShelf);

    const rCanister = 0.044 * S;
    const canisterGeo = makeLatheProfile([
        [0, 0], [rCanister, 0], [rCanister, 0.125 * S], [rCanister * 0.82, 0.135 * S],
        [rCanister * 0.82, 0.15 * S], [0, 0.15 * S]
    ], 12);
    for (const [idx, ox] of [-0.14 * S, 0.12 * S].entries()) {
        const can = makeMesh(`cabinet_canister_${idx + 1}`, canisterGeo, idx === 0 ? matChrome : matTrim);
        can.position.set(pedX + ox, lowerBayCenterY - 0.012 * S, 0.02 * S);
        animGroup.add(can);
    }
    canisterGeo.dispose();

    const drawerBayCenterY = lowerBayCenterY + L.lowerBayH * 0.5 + L.drawerBayH * 0.5 - 0.006 * S;
    const upperBay = markNamedPart(makeMesh(
        'pedestal_drawer_housing',
        makeRecessedPanel(L.colW, L.drawerBayH, L.colD, 0.032 * S, 0.34 * S, 0.008 * S, { upAxis: '+z' }),
        matSteel
    ));
    upperBay.position.set(pedX, drawerBayCenterY, 0);
    animGroup.add(upperBay);

    // Structural collar bridging pedestal top cleanly into the tabletop underside
    const pedCollar = makeMesh(
        'pedestal_top_collar',
        makeRoundedBox(L.colW + 0.06 * S, 0.065 * S, L.colD + 0.06 * S, 0.012 * S, 2, L.smoothness),
        matSteelDark
    );
    pedCollar.position.set(pedX, L.colTopY - 0.015 * S, 0);
    animGroup.add(pedCollar);

    // Side recessed trim strips on pedestal (+/-X) for 360-degree polish
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sidePanel = makeMesh(
            `pedestal_side_panel_${tag}`,
            makeRecessedPanel(0.026 * S, L.lowerBayH * 0.78, L.colD * 0.74, 0.018 * S, 0.010 * S, 0.004 * S, { upAxis: sx > 0 ? '+x' : '-x' }),
            matSteel
        );
        sidePanel.position.set(pedX + sx * (L.colW * 0.5 + 0.006 * S), lowerBayCenterY, 0);
        animGroup.add(sidePanel);
    }

    // Rear (-Z) recessed service inspection panel + louvers + serial decal (prevents blank BACK 3/4)
    const rearPanel = markNamedPart(makeMesh(
        'pedestal_rear_service_panel',
        makeRecessedPanel(L.colW - 0.09 * S, L.lowerBayH * 0.88, 0.032 * S, 0.024 * S, 0.014 * S, 0.006 * S, { upAxis: '-z' }),
        matSteel
    ));
    rearPanel.position.set(pedX, lowerBayCenterY + 0.02 * S, -L.colD * 0.5 - 0.008 * S);
    animGroup.add(rearPanel);

    for (let i = 0; i < 4; i++) {
        const slat = makeMesh(
            `rear_vent_slat_${i + 1}`,
            makeRoundedBox(L.colW * 0.56, 0.014 * S, 0.016 * S, 0.003 * S, 1, 2.5),
            matSteelDark
        );
        slat.position.set(pedX, lowerBayCenterY - 0.10 * S + i * 0.032 * S, -L.colD * 0.5 - 0.018 * S);
        slat.rotation.x = 0.28;
        animGroup.add(slat);
    }

    const rearPlate = makeMesh(
        'pedestal_rear_spec_plate',
        makeRoundedBox(0.24 * S, 0.12 * S, 0.012 * S, 0.003 * S, 1, 2.5),
        matSteelDark
    );
    rearPlate.position.set(pedX, lowerBayCenterY + 0.10 * S, -L.colD * 0.5 - 0.022 * S);
    animGroup.add(rearPlate);
    mountSurfaceDecal('rear_spec_decal', rearPlate, matSpecDecal, [0.22 * S, 0.105 * S], {
        face: '-z', surfaceOffset: 0.0045, parent: animGroup
    });

    // ---- 3. Articulated Front Doors (Outward +Z Swing) & Sliding Instrument Drawer ----
    const doorW = (L.colW - 0.08 * S) * 0.5 - 0.004 * S;
    const doorH = L.lowerBayH - 0.068 * S;
    const doorThick = 0.022 * S;
    const doorFrontZ = L.colD * 0.5 + 0.004 * S;

    for (const sx of [-1, 1]) {
        const isLeft = sx > 0;
        const tag = isLeft ? 'l' : 'r';
        const hingeX = pedX + sx * (L.colW * 0.5 - 0.036 * S);
        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [hingeX, lowerBayCenterY, doorFrontZ], {
            role: 'cabinet_door',
            kind: 'rigid_pivot',
            axes: ['y'],
            limitsDeg: isLeft ? { y: [0, 105] } : { y: [-105, 0] },
            defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, {
            rot: [0, (isLeft ? 1 : -1) * openAmount * 1.12, 0]
        });
        const doorLeaf = makeMesh(
            `cabinet_door_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(doorW, doorH, doorThick, 0.006 * S, 2, L.smoothness)),
            matSteel
        );
        doorLeaf.position.set(-sx * (doorW * 0.5), 0, doorThick * 0.5);
        const handle = makeMesh(
            `cabinet_door_handle_${tag}`,
            makeRoundedBox(0.018 * S, 0.105 * S, 0.024 * S, 0.005 * S, 1, 2.5),
            matChrome
        );
        handle.position.set(-sx * (doorW - 0.035 * S), 0.04 * S, doorThick + 0.012 * S);
        doorOff.add(doorLeaf, handle);
    }

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [pedX, drawerBayCenterY, L.colD * 0.5 - 0.01 * S], {
        role: 'drawer_slide',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] },
        defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', {
        pos: [0, 0, openAmount * L.drawerStroke]
    });
    const drawerBox = markNamedPart(makeMesh(
        'instrument_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }),
        matSteel
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh(
        'instrument_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.028 * S, L.drawerH + 0.014 * S, 0.024 * S, 0.006 * S, 2, L.smoothness)),
        matSteel
    );
    drawerFront.position.set(0, 0, 0.010 * S);
    const drawerPull = makeMesh(
        'instrument_drawer_pull',
        makeRoundedBox(0.16 * S, 0.020 * S, 0.026 * S, 0.006 * S, 1, 2.5),
        matChrome
    );
    drawerPull.position.set(0, 0, 0.030 * S);
    // Kidney dish & instrument inside drawer cavity
    const kidneyDish = makeMesh(
        'drawer_kidney_dish',
        makeRecessedPanel(0.18 * S, 0.026 * S, 0.11 * S, 0.012 * S, 0.018 * S, 0.004 * S, { upAxis: '+y' }),
        matChrome
    );
    kidneyDish.position.set(-0.11 * S, -L.drawerH * 0.30, -L.drawerD * 0.45);
    const scalpelProp = makeMesh(
        'drawer_scalpel_prop',
        makeRoundedBox(0.14 * S, 0.008 * S, 0.014 * S, 0.003 * S, 1, 2.5),
        matChrome
    );
    scalpelProp.position.set(0.10 * S, -L.drawerH * 0.34, -L.drawerD * 0.42);
    scalpelProp.rotation.y = 0.18;
    drawerOff.add(drawerBox, drawerFront, drawerPull, kidneyDish, scalpelProp);

    // ---- 4. Under-Deck Structural Frame, Cantilever Gussets & Main Recessed Tabletop Basin ----
    const deckUnderY = L.tableH - L.topThick;
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const rail = makeMesh(
            `table_underrail_${tag}`,
            makeRoundedBox(L.tableW - 0.14 * S, 0.042 * S, 0.042 * S, 0.008 * S, 1, 2.5),
            matSteelDark
        );
        rail.position.set(0, deckUnderY - 0.015 * S, sz * (L.tableD * 0.5 - 0.095 * S));
        animGroup.add(rail);
    }

    // Diagonal structural struts from pedestal to cantilevered head & foot ends
    makeStrutBetween('pedestal_gusset_head_f', [pedX - L.colW * 0.45, L.colTopY - 0.24 * S, 0.16 * S], [-L.tableW * 0.40, deckUnderY - 0.01 * S, 0.24 * S], 0.018 * S, matSteelDark, { parent: animGroup, embed: 0.018 * S });
    makeStrutBetween('pedestal_gusset_head_b', [pedX - L.colW * 0.45, L.colTopY - 0.24 * S, -0.16 * S], [-L.tableW * 0.40, deckUnderY - 0.01 * S, -0.24 * S], 0.018 * S, matSteelDark, { parent: animGroup, embed: 0.018 * S });
    makeStrutBetween('pedestal_gusset_foot_f', [pedX + L.colW * 0.45, L.colTopY - 0.24 * S, 0.16 * S], [L.tableW * 0.22, deckUnderY - 0.01 * S, 0.24 * S], 0.018 * S, matSteelDark, { parent: animGroup, embed: 0.018 * S });
    makeStrutBetween('pedestal_gusset_foot_b', [pedX + L.colW * 0.45, L.colTopY - 0.24 * S, -0.16 * S], [L.tableW * 0.22, deckUnderY - 0.01 * S, -0.24 * S], 0.018 * S, matSteelDark, { parent: animGroup, embed: 0.018 * S });

    // Main contoured stainless steel recessed drainage tabletop
    const mainDeck = markNamedPart(makeMesh(
        'autopsy_table_deck',
        bakeConvexEdgeHighlight(makeRecessedPanel(L.tableW, L.topThick, L.tableD, 0.052 * S, 0.044 * S, 0.014 * S, { upAxis: '+y' })),
        matSteel
    ));
    mainDeck.position.set(0, L.tableH - L.topThick * 0.5, 0);
    animGroup.add(mainDeck);

    // 4 Corner rubber protective bumpers
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const bumper = makeMesh(
                `deck_corner_bumper_${tag}`,
                makeRoundedBox(0.068 * S, L.topThick * 0.62, 0.068 * S, 0.014 * S, 2, 2.3),
                matRubber
            );
            bumper.position.set(sx * (L.tableW * 0.5 - 0.024 * S), L.tableH - L.topThick * 0.48, sz * (L.tableD * 0.5 - 0.024 * S));
            animGroup.add(bumper);
        }
    }

    // Removable slatted stainless body-support grid plates inside the recessed channel
    const gridAreaW = L.tableW - L.sinkW - 0.16 * S;
    const gridStartX = -L.tableW * 0.5 + 0.075 * S;
    const gridCount = 4;
    const plateGap = 0.016 * S;
    const plateW = (gridAreaW - plateGap * (gridCount - 1)) / gridCount;
    const plateD = L.tableD - 0.145 * S;
    for (let i = 0; i < gridCount; i++) {
        const px = gridStartX + plateW * 0.5 + i * (plateW + plateGap);
        const plate = markNamedPart(makeMesh(
            `body_support_grid_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(plateW, 0.016 * S, plateD, 0.005 * S, 1, 2.5)),
            matChrome
        ));
        plate.position.set(px, L.tableH - 0.024 * S, 0);
        animGroup.add(plate);
        // Subtle recessed drainage rib grooves across each plate
        for (const sz of [-0.18 * S, 0, 0.18 * S]) {
            const rib = makeMesh(
                `grid_rib_${i + 1}_${sz === 0 ? 'c' : sz > 0 ? 'f' : 'b'}`,
                makeRoundedBox(plateW * 0.72, 0.006 * S, 0.016 * S, 0.002 * S, 1, 2.5),
                matSteelDark
            );
            rib.position.set(px, L.tableH - 0.014 * S, sz);
            animGroup.add(rib);
        }
    }

    // Contoured rubber head-support block at the -X head end
    const headRest = markNamedPart(makeMesh(
        'table_headrest_block',
        makeRoundedBox(0.14 * S, 0.062 * S, 0.22 * S, 0.018 * S, 2, 2.2),
        matRubber
    ));
    headRest.position.set(-L.tableW * 0.5 + 0.17 * S, L.tableH + 0.012 * S, 0);
    animGroup.add(headRest);

    // ---- 5. Integrated Hydro-Sink Basin (+X End), Gooseneck Faucet, Spray Hose & Drain Trap ----
    const sinkX = L.tableW * 0.5 - L.sinkW * 0.5 - 0.065 * S;
    const sinkTub = markNamedPart(makeMesh(
        'hydro_sink_basin',
        makeRecessedPanel(L.sinkW, L.sinkTubH, L.sinkD, 0.026 * S, L.sinkTubH * 0.80, 0.008 * S, { upAxis: '+y' }),
        matSteel
    ));
    sinkTub.position.set(sinkX, L.tableH - L.sinkTubH * 0.5 - 0.008 * S, 0);
    animGroup.add(sinkTub);

    const drainGeo = makeLatheProfile([
        [0, 0], [0.042 * S, 0], [0.042 * S, 0.010 * S], [0.032 * S, 0.014 * S], [0, 0.014 * S]
    ], 12);
    const drainStrainer = makeMesh('sink_drain_strainer', drainGeo, matSteelDark);
    drainStrainer.position.set(sinkX, L.tableH - L.sinkTubH + 0.026 * S, 0);
    animGroup.add(drainStrainer);
    drainGeo.dispose();

    // Under-sink P-trap plumbing pipe routing into the pedestal
    const drainPipePts = [
        [sinkX, L.tableH - L.sinkTubH + 0.01 * S, 0],
        [sinkX, L.tableH - L.sinkTubH - 0.12 * S, 0],
        [sinkX - 0.12 * S, L.tableH - L.sinkTubH - 0.16 * S, -0.06 * S],
        [pedX + L.colW * 0.42, L.tableH - L.sinkTubH - 0.16 * S, -0.06 * S]
    ];
    const drainPipe = markNamedPart(makeMesh(
        'sink_drain_manifold',
        makeTaperedTube(drainPipePts, 0.024 * S, 16, 8),
        matSteelDark
    ));
    animGroup.add(drainPipe);

    // Gooseneck faucet & dual wrist-blade mixer valves on -Z rim of sink
    const faucetX = sinkX + 0.02 * S;
    const faucetZ = -L.tableD * 0.5 + 0.034 * S;
    const faucetBaseGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.022 * S, 0.042 * S], [0.015 * S, 0.050 * S], [0, 0.050 * S]
    ], 10);
    const faucetBase = makeMesh('faucet_deck_base', faucetBaseGeo, matChrome);
    faucetBase.position.set(faucetX, L.tableH - 0.008 * S, faucetZ);
    animGroup.add(faucetBase);
    faucetBaseGeo.dispose();

    const faucetSpout = markNamedPart(makeMesh(
        'faucet_gooseneck_spout',
        makeTaperedTube([
            [faucetX, L.tableH + 0.032 * S, faucetZ],
            [faucetX, L.tableH + 0.25 * S, faucetZ],
            [faucetX, L.tableH + 0.31 * S, faucetZ + 0.08 * S],
            [faucetX, L.tableH + 0.26 * S, faucetZ + 0.16 * S],
            [faucetX, L.tableH + 0.19 * S, faucetZ + 0.17 * S]
        ], [0.013 * S, 0.012 * S, 0.011 * S, 0.011 * S, 0.014 * S], 18, 8),
        matChrome
    ));
    animGroup.add(faucetSpout);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'hot' : 'cold';
        const valve = makeMesh(
            `faucet_valve_${tag}`,
            makeRoundedBox(0.058 * S, 0.014 * S, 0.020 * S, 0.004 * S, 1, 2.5),
            matChrome
        );
        valve.position.set(faucetX + sx * 0.072 * S, L.tableH + 0.036 * S, faucetZ);
        animGroup.add(valve);
        makeStrutBetween(`faucet_stem_${tag}`, [faucetX + sx * 0.058 * S, L.tableH - 0.006 * S, faucetZ], [faucetX + sx * 0.058 * S, L.tableH + 0.036 * S, faucetZ], 0.011 * S, matChrome, { parent: animGroup });
    }

    // Flexible washdown spray hose & nozzle on +X end
    const sprayHose = makeMesh(
        'washdown_spray_hose',
        makeTaperedTube([
            [L.tableW * 0.5 - 0.035 * S, L.tableH - 0.02 * S, -0.14 * S],
            [L.tableW * 0.5 + 0.045 * S, L.tableH - 0.18 * S, -0.10 * S],
            [L.tableW * 0.5 + 0.050 * S, L.tableH - 0.22 * S, 0.04 * S],
            [L.tableW * 0.5 - 0.025 * S, L.tableH - 0.02 * S, 0.12 * S]
        ], 0.009 * S, 16, 6),
        matRubber
    );
    const sprayNozzle = makeMesh(
        'washdown_spray_nozzle',
        makeRoundedBox(0.032 * S, 0.075 * S, 0.032 * S, 0.008 * S, 1, 2.4),
        matChrome
    );
    sprayNozzle.position.set(L.tableW * 0.5 - 0.025 * S, L.tableH + 0.022 * S, 0.12 * S);
    animGroup.add(sprayHose, sprayNozzle);

    // ---- 6. Front-Right Digital Telemetry / Scale Control Pod (+Z Face) ----
    const podX = sinkX - 0.02 * S;
    const podHousing = markNamedPart(makeMesh(
        'control_pod_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.115 * S, 0.068 * S, 0.010 * S, 2, L.smoothness)),
        matEnamel
    ));
    podHousing.position.set(podX, L.tableH - L.topThick * 0.52, L.tableD * 0.5 + 0.024 * S);
    podHousing.rotation.x = -0.22;
    animGroup.add(podHousing);

    mountSurfaceDecal('scale_screen_decal', podHousing, matScreenDecal, [0.19 * S, 0.082 * S], {
        face: '+z', surfaceOffset: 0.0045, parent: podHousing
    });

    const statusLed = makeMesh(
        'control_status_led',
        makeRoundedBox(0.036 * S, 0.010 * S, 0.008 * S, 0.003 * S, 1, 2.5),
        matGlow,
        false
    );
    statusLed.position.set(0.088 * S, 0.042 * S, 0.034 * S);
    podHousing.add(statusLed);

    // ---- 7. Optional Articulated Side Swivel Instrument Tray (equipRig === 'full_suite') ----
    if (hasSideTray) {
        const trayPivot = markNamedPart(mountPivotAtLocal('tray_arm_pivot', animGroup, [-L.tableW * 0.30, L.tableH - 0.045 * S, L.tableD * 0.5 + 0.015 * S], {
            role: 'swing_tray',
            kind: 'rigid_pivot',
            axes: ['y'],
            limitsDeg: { y: [-55, 55] },
            defaultOpenRatio: 0
        }));
        const trayClamp = makeMesh('tray_rail_clamp', makeRoundedBox(0.056 * S, 0.056 * S, 0.048 * S, 0.008 * S, 1, 2.5), matSteelDark);
        trayPivot.add(trayClamp);
        makeStrutBetween('tray_swing_arm', [0, 0, 0.01 * S], [0, 0.05 * S, 0.24 * S], 0.013 * S, matChrome, { parent: trayPivot });
        const sideTray = markNamedPart(makeMesh(
            'side_instrument_tray',
            makeRecessedPanel(0.38 * S, 0.028 * S, 0.26 * S, 0.018 * S, 0.018 * S, 0.005 * S, { upAxis: '+y' }),
            matSteel
        ));
        sideTray.position.set(0, 0.062 * S, 0.24 * S);
        const toolForceps = makeMesh('tray_forceps_prop', makeRoundedBox(0.16 * S, 0.008 * S, 0.018 * S, 0.003 * S, 1, 2.5), matChrome);
        toolForceps.position.set(-0.06 * S, 0.068 * S, 0.24 * S);
        toolForceps.rotation.y = 0.24;
        const toolClipboard = makeMesh('tray_clinical_pad', makeRoundedBox(0.14 * S, 0.010 * S, 0.18 * S, 0.004 * S, 1, 2.5), matTrim);
        toolClipboard.position.set(0.08 * S, 0.068 * S, 0.24 * S);
        toolClipboard.rotation.y = -0.10;
        trayPivot.add(sideTray, toolForceps, toolClipboard);
    }

    // ---- 8. Optional Overhead Articulated Surgical Examination Lamp (full_suite / lamp_only) ----
    let lampHeadMesh = null;
    if (hasLamp) {
        const postX = -0.16 * S;
        const postZ = -L.tableD * 0.5 - 0.018 * S;
        const postTopY = L.tableH + 0.86 * S;

        const postBracket = makeMesh(
            'lamp_post_bracket',
            makeRoundedBox(0.10 * S, 0.14 * S, 0.072 * S, 0.012 * S, 2, L.smoothness),
            matSteelDark
        );
        postBracket.position.set(postX, L.tableH - 0.03 * S, postZ + 0.02 * S);
        animGroup.add(postBracket);

        makeStrutBetween('lamp_vertical_stanchion', [postX, L.tableH - 0.06 * S, postZ], [postX, postTopY, postZ], 0.024 * S, matChrome, { parent: animGroup, embed: 0.015 * S });

        const lampPivot = markNamedPart(mountPivotAtLocal('lamp_boom_pivot', animGroup, [postX, postTopY, postZ], {
            role: 'lamp_boom',
            kind: 'rigid_pivot',
            axes: ['y'],
            limitsDeg: { y: [-60, 60] },
            defaultOpenRatio: 0
        }));

        const knuckle = makeMesh('lamp_boom_knuckle', makeRoundedBox(0.064 * S, 0.064 * S, 0.064 * S, 0.014 * S, 2, 2.4), matSteelDark);
        lampPivot.add(knuckle);

        makeStrutBetween('lamp_arm_upper', [0, 0, 0], [0.16 * S, 0.12 * S, 0.34 * S], 0.016 * S, matEnamel, { parent: lampPivot });
        makeStrutBetween('lamp_arm_lower', [0.16 * S, 0.12 * S, 0.34 * S], [0.22 * S, -0.02 * S, 0.56 * S], 0.014 * S, matChrome, { parent: lampPivot });

        const rLamp = 0.21 * S;
        const domeGeo = makeLatheProfile([
            [0, 0.095 * S], [rLamp * 0.55, 0.088 * S], [rLamp * 0.92, 0.048 * S],
            [rLamp, 0.012 * S], [rLamp * 0.96, 0], [0, 0]
        ], 18);
        lampHeadMesh = markNamedPart(makeMesh('surgical_lamp_head', domeGeo, matEnamel));
        lampHeadMesh.position.set(0.22 * S, -0.055 * S, 0.56 * S);
        lampHeadMesh.rotation.set(0.10, 0, -0.06);

        const ledRingGeo = makeLatheProfile([
            [0, 0], [rLamp * 0.84, 0], [rLamp * 0.84, 0.012 * S], [0, 0.012 * S]
        ], 16);
        const ledEmitter = makeMesh('surgical_lamp_led_core', ledRingGeo, matGlow, false);
        ledEmitter.position.set(0, -0.004 * S, 0);
        lampHeadMesh.add(ledEmitter);

        const lensGeo = makeLatheProfile([
            [0, -0.012 * S], [rLamp * 0.90, -0.008 * S], [rLamp * 0.94, 0.002 * S], [0, 0.002 * S]
        ], 16);
        const lampLens = makeMesh('surgical_lamp_lens', lensGeo, matGlass, false);
        lampLens.position.set(0, -0.004 * S, 0);
        lampHeadMesh.add(lampLens);

        // Central sterile positioning grip handle under lamp head
        const gripGeo = makeLatheProfile([
            [0, -0.078 * S], [0.016 * S, -0.072 * S], [0.014 * S, -0.012 * S], [0.024 * S, 0], [0, 0]
        ], 10);
        const lampGrip = makeMesh('surgical_lamp_grip', gripGeo, matTrim);
        lampGrip.position.set(0, -0.008 * S, 0);
        lampHeadMesh.add(lampGrip);

        lampPivot.add(lampHeadMesh);
        domeGeo.dispose();
        ledRingGeo.dispose();
        lensGeo.dispose();
        gripGeo.dispose();
    }

    // ---- 9. Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [-L.tableW * 0.24, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_2', animGroup, [L.tableW * 0.14, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([plinth, lowerCabinet, upperBay, mainDeck, sinkTub], {
        name: 'col_autopsy_table_main', type: 'box', parentNode: animGroup, layer: 'prop'
    });
    if (lampHeadMesh) {
        addAutoCollider(lampHeadMesh, {
            name: 'col_surgical_lamp_head', type: 'box', parentNode: animGroup, layer: 'prop'
        });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}