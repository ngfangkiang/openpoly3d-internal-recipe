// Asset: tactical_battery_cell | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (Sci-Fi Tactical Energy Cell) | Rig: handheld_showcase
// Modular V1.0 recipe with recessed sight-glass plasma core, polarity terminals, and optional roll-cage.

export const meta = {
    id: 'tactical_battery_cell',
    name: 'Tactical Battery Cell',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.26, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'power_cell', 'energy_recharge'],
    sceneTags: ['battery', 'cell', 'tactical', 'scifi', 'energy', 'pickup', 'powerup', 'loot', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_olive', options: ['tactical_olive', 'hazard_amber', 'stealth_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chargeLevel: { type: 'number', group: 'proportion', default: 0.80, min: 0.25, max: 1.0, step: 0.15 },
        cellHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.24, step: 0.06 },
        hasRollCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Standard Field Cell', values: { colorway: 'tactical_olive', accentColor: '', chargeLevel: 0.80, cellHeight: 1.0, hasRollCage: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Depleted Compact Cell', values: { colorway: 'stealth_slate', accentColor: '', chargeLevel: 0.35, cellHeight: 0.82, hasRollCage: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Overcharged Heavy Pack', values: { colorway: 'hazard_amber', accentColor: '', chargeLevel: 1.0, cellHeight: 1.24, hasRollCage: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Night Ops Active Cell', values: { colorway: 'stealth_slate', accentColor: '#00E5FF', chargeLevel: 0.90, cellHeight: 1.0, hasRollCage: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stripped Core Module', values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', chargeLevel: 0.60, cellHeight: 1.08, hasRollCage: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_med_stim_pack', 'shield_capacitor_pickup', 'ammo_supply_crate', 'portable_plasma_charger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        inferPropVfxRoleProfile, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_olive', 'hazard_amber', 'stealth_slate'], 'tactical_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chargeLevel = clamp(options.chargeLevel, 0.25, 1.0, 0.80);
    const cellHeight = clamp(options.cellHeight, 0.82, 1.24, 1.0);
    const hasRollCage = options.hasRollCage !== undefined ? Boolean(options.hasRollCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, chargeLevel, cellHeight, hasRollCage, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        tactical_olive: { armor: '#4B5D47', trim: '#2E343B', grip: '#3A4048', steel: '#A8B5C2', brass: '#D4A24C', core: '#00E5FF', stripe: '#E8B038' },
        hazard_amber: { armor: '#C98A2B', trim: '#2B3038', grip: '#383E46', steel: '#B4C0CC', brass: '#DFB054', core: '#FF9E2C', stripe: '#22262C' },
        stealth_slate: { armor: '#434C59', trim: '#252A32', grip: '#323842', steel: '#9BA8B8', brass: '#C89B48', core: '#38F2A6', stripe: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_olive;
    const coreHex = resolveHex(accentColor, pal.core);

    const bodyH = 0.285 * cellHeight * S;
    const bootH = 0.056 * S;
    const capH = 0.052 * S;
    const hullCenterY = bootH + bodyH * 0.5 - 0.010 * S;
    const capBaseY = bootH + bodyH - 0.018 * S;
    const capTopY = capBaseY + capH;

    const L = strictLayout({
        S,
        bodyW: 0.215 * S,
        bodyH,
        bodyD: 0.145 * S,
        bootW: 0.236 * S,
        bootH,
        bootD: 0.166 * S,
        capW: 0.228 * S,
        capH,
        capD: 0.158 * S,
        hullCenterY,
        capBaseY,
        capTopY,
        bayW: 0.118 * S,
        bayH: bodyH * 0.56,
        bayD: 0.044 * S,
        bayRecess: 0.022 * S,
        bayCenterY: hullCenterY - bodyH * 0.08,
        ventW: 0.128 * S,
        ventH: bodyH * 0.50,
        ventD: 0.036 * S,
        ventRecess: 0.018 * S,
        rPost: 0.020 * S,
        postH: 0.036 * S,
        rDial: 0.030 * S,
        dialH: 0.018 * S,
        rCore: 0.010 * S,
        rCage: 0.011 * S,
        rBolt: 0.008 * S,
        totalH: capTopY + (hasRollCage ? 0.082 * S : 0.040 * S)
    });

    const matArmor = makeMat('mat_cell_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.54, metalness: 0.10, microKind: 'panel_lines'
    });
    const matRubber = makeMat('mat_cell_rubber', 'secondary_trim', {
        color: pal.trim, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGrip = makeMat('mat_cell_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.78, metalness: 0.04, microKind: 'knurled_grip'
    });
    const matSteel = makeMat('mat_cell_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matBrass = makeMat('mat_cell_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, microKind: 'metal'
    });
    const matCore = makeMat('mat_cell_core', 'emissive_core', {
        color: coreHex, roughness: 0.14, metalness: 0.05,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.55 : 0.48,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.48,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matGlass = makeMat('mat_cell_glass', 'glass_clear', {
        color: '#D4F2FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
    });

    const matFrontDecal = makeCanvasDecal('mat_cell_front_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1E2329';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        for (let i = -2; i < 8; i++) {
            ctx.beginPath();
            ctx.moveTo(i * 42, 0);
            ctx.lineTo(i * 42 + 20, 0);
            ctx.lineTo(i * 42 + 6, h * 0.26);
            ctx.lineTo(i * 42 - 14, h * 0.26);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#E6EDF3';
        ctx.font = 'bold 42px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('HV-740 CELL', 20, h * 0.64, w * 0.62);
        const pct = Math.round(chargeLevel * 100);
        ctx.fillStyle = coreHex;
        ctx.textAlign = 'right';
        ctx.fillText(`${pct}%`, w - 20, h * 0.64, w * 0.30);
    }, { width: 512, height: 128, roughness: 0.38, metalness: 0.05, transparent: false });

    const matRearDecal = makeCanvasDecal('mat_cell_rear_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1B2026';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = pal.stripe;
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CAUTION 480V DC', w * 0.5, h * 0.42, w - 40);
        ctx.fillStyle = '#9BA8B8';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('MK-IV TACTICAL PACK', w * 0.5, h * 0.74, w - 40);
    }, { width: 512, height: 128, roughness: 0.42, metalness: 0.05, transparent: false });

    const matGaugeDecal = makeCanvasDecal('mat_cell_gauge_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#14191F';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#6E7A88';
        ctx.lineWidth = 10;
        ctx.stroke();
        ctx.strokeStyle = coreHex;
        ctx.lineWidth = 16;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.74, Math.PI * 0.75, Math.PI * 0.75 + Math.PI * 1.5 * chargeLevel);
        ctx.stroke();
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 48px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PWR', cx, cy + 4, r * 1.1);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_olive;
        const cHex = rHex(applied.accentColor, p.core);
        if (matByName.mat_cell_armor) matByName.mat_cell_armor.color.set(p.armor);
        if (matByName.mat_cell_rubber) matByName.mat_cell_rubber.color.set(p.trim);
        if (matByName.mat_cell_grip) matByName.mat_cell_grip.color.set(p.grip);
        if (matByName.mat_cell_steel) matByName.mat_cell_steel.color.set(p.steel);
        if (matByName.mat_cell_brass) matByName.mat_cell_brass.color.set(p.brass);
        if (matByName.mat_cell_core) {
            matByName.mat_cell_core.color.set(cHex);
            setDayEmissive(matByName.mat_cell_core, cHex, 0.48);
            setNightEmissive(matByName.mat_cell_core, cHex, 1.55);
        }
    });

    // Primary Massing: Rubberized shock boot, chamfered armor hull, and top cap shroud
    const bootGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bootW, L.bootH, L.bootD, 0.018 * S, { segments: 2, smoothness: 2.4 }));
    const bootMesh = makeMesh('cell_bottom_boot', bootGeo, matRubber);
    bootMesh.position.set(0, L.bootH * 0.5, 0);
    animGroup.add(markNamedPart(bootMesh));
    bootGeo.dispose();

    const hullGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.022 * S, { segments: 2, smoothness: 2.6 }));
    const hullMesh = makeMesh('cell_armor_hull', hullGeo, matArmor);
    hullMesh.position.set(0, L.hullCenterY, 0);
    animGroup.add(markNamedPart(hullMesh));
    hullGeo.dispose();

    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capW, L.capH, L.capD, 0.016 * S, { segments: 2, smoothness: 2.4 }));
    const capMesh = makeMesh('cell_top_shroud', capGeo, matRubber);
    capMesh.position.set(0, L.capBaseY + L.capH * 0.5, 0);
    animGroup.add(markNamedPart(capMesh));
    capGeo.dispose();

    // Secondary: Front (+Z) Recessed Sight-Glass Bay & Energy Core Pivot
    const bayZ = L.bodyD * 0.5 + 0.008 * S;
    const bayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.015 * S, L.bayRecess, 0.004 * S, { upAxis: '+z' }));
    const bayMesh = makeMesh('cell_front_sight_bay', bayGeo, matSteel);
    bayMesh.position.set(0, L.bayCenterY, bayZ);
    animGroup.add(markNamedPart(bayMesh));
    bayGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.bayCenterY, bayZ + 0.010 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-12, 12] },
        idleMotion: { bobAmpMeters: 0.0025 * S, bobHz: 1.1 }
    });

    const coreMaxH = L.bayH - 0.040 * S;
    const coreH = Math.max(0.032 * S, coreMaxH * chargeLevel);
    const coreBotY = -coreMaxH * 0.5;
    const coreColGeo = makeLatheProfile([
        [0, coreBotY], [L.rCore * 1.05, coreBotY], [L.rCore * 1.15, coreBotY + coreH * 0.5],
        [L.rCore * 1.05, coreBotY + coreH], [0, coreBotY + coreH]
    ], 14);
    corePivot.add(markNamedPart(makeMesh('cell_core_column', coreColGeo, matCore, false)));
    coreColGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const frac = (i + 1) / 4;
        const barY = coreBotY + coreMaxH * frac;
        const isLit = frac <= chargeLevel + 0.05;
        const barGeo = makeRoundedBox(L.bayW * 0.58, 0.009 * S, 0.010 * S, 0.003 * S, { segments: 1, smoothness: 2.2 });
        const barMesh = makeMesh(`cell_core_ring_${i + 1}`, barGeo, isLit ? matCore : matRubber, false);
        barMesh.position.set(0, barY, -0.002 * S);
        corePivot.add(barMesh);
        barGeo.dispose();
    }

    const glassGeo = makeRoundedBox(L.bayW - 0.026 * S, L.bayH - 0.026 * S, 0.004 * S, 0.002 * S, { segments: 1, smoothness: 2.2 });
    const glassMesh = makeMesh('cell_sight_glass', glassGeo, matGlass, false);
    glassMesh.position.set(0, L.bayCenterY, bayZ + L.bayD * 0.5 - 0.002 * S);
    animGroup.add(markNamedPart(glassMesh));
    glassGeo.dispose();

    // Back-3/4 Polish (-Z): Recessed cooling radiator bay, louvers, and docking pins
    const ventZ = -(L.bodyD * 0.5 + 0.007 * S);
    const ventGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.ventW, L.ventH, L.ventD, 0.014 * S, L.ventRecess, 0.004 * S, { upAxis: '-z' }));
    const ventMesh = makeMesh('cell_rear_vent_bay', ventGeo, matGrip);
    ventMesh.position.set(0, L.bayCenterY, ventZ);
    animGroup.add(markNamedPart(ventMesh));
    ventGeo.dispose();

    const slatGeo = makeRoundedBox(L.ventW - 0.032 * S, 0.010 * S, 0.010 * S, 0.002 * S, { segments: 1, smoothness: 2.2 });
    for (let i = 0; i < 4; i++) {
        const sy = L.bayCenterY - L.ventH * 0.28 + (i / 3) * (L.ventH * 0.56);
        const slat = makeMesh(`cell_vent_slat_${i + 1}`, slatGeo, matSteel);
        slat.position.set(0, sy, ventZ - 0.008 * S);
        slat.rotation.x = 0.28;
        animGroup.add(slat);
    }
    slatGeo.dispose();

    const dockPinGeo = makeLatheProfile([
        [0, 0], [0.009 * S, 0], [0.009 * S, 0.018 * S], [0.006 * S, 0.022 * S], [0, 0.022 * S]
    ], 10);
    for (const [idx, sx] of [[-1, -0.044 * S], [1, 0.044 * S]]) {
        const pin = makeMesh(`cell_dock_pin_${idx < 0 ? 'r' : 'l'}`, dockPinGeo, matBrass);
        pin.position.set(sx, L.bootH * 0.52, -(L.bootD * 0.5 - 0.006 * S));
        pin.rotation.x = -Math.PI * 0.5;
        animGroup.add(pin);
    }
    dockPinGeo.dispose();

    // Top-Down Polish (+Y): Twin polarity terminals (+ brass / - steel) + rotary voltage dial
    const postGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rPost, 0], [L.rPost, L.postH * 0.72],
        [L.rPost * 0.76, L.postH * 0.78], [L.rPost * 0.76, L.postH], [0, L.postH]
    ], 14));
    const collarGeo = makeLatheProfile([
        [0, 0], [L.rPost * 1.48, 0], [L.rPost * 1.38, 0.014 * S], [0, 0.014 * S]
    ], 12);

    const anodeCollar = makeMesh('cell_anode_collar', collarGeo, matArmor);
    anodeCollar.position.set(0.064 * S, L.capTopY - 0.004 * S, 0);
    animGroup.add(anodeCollar);
    const anodePost = makeMesh('cell_anode_post', postGeo, matBrass);
    anodePost.position.set(0.064 * S, L.capTopY + 0.004 * S, 0);
    animGroup.add(markNamedPart(anodePost));

    const cathodeCollar = makeMesh('cell_cathode_collar', collarGeo, matGrip);
    cathodeCollar.position.set(-0.064 * S, L.capTopY - 0.004 * S, 0);
    animGroup.add(cathodeCollar);
    const cathodePost = makeMesh('cell_cathode_post', postGeo, matSteel);
    cathodePost.position.set(-0.064 * S, L.capTopY + 0.004 * S, 0);
    animGroup.add(markNamedPart(cathodePost));
    postGeo.dispose();
    collarGeo.dispose();

    const dialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rDial * 1.06, 0], [L.rDial, L.dialH], [0, L.dialH]
    ], 16));
    const dialMesh = makeMesh('cell_top_dial', dialGeo, matSteel);
    dialMesh.position.set(0, L.capTopY - 0.004 * S, 0);
    animGroup.add(markNamedPart(dialMesh));
    dialGeo.dispose();

    // Side-3/4 Polish (±X): Knurled grip pads + asymmetric right-side status beacon pod
    const sideGripGeo = makeRoundedBox(0.020 * S, L.bodyH * 0.56, L.bodyD * 0.54, 0.006 * S, { segments: 1, smoothness: 2.2 });
    const gripL = makeMesh('cell_side_grip_l', sideGripGeo, matGrip);
    gripL.position.set(L.bodyW * 0.5 + 0.002 * S, L.hullCenterY, 0);
    animGroup.add(gripL);
    const gripR = makeMesh('cell_side_grip_r', sideGripGeo, matGrip);
    gripR.position.set(-(L.bodyW * 0.5 + 0.002 * S), L.hullCenterY, 0);
    animGroup.add(gripR);
    sideGripGeo.dispose();

    const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.056 * S, 0.044 * S, 0.006 * S, { segments: 1, smoothness: 2.3 }));
    const podMesh = makeMesh('cell_side_beacon_pod', podGeo, matSteel);
    podMesh.position.set(-(L.bodyW * 0.5 + 0.008 * S), L.capBaseY - 0.022 * S, 0.022 * S);
    animGroup.add(markNamedPart(podMesh));
    podGeo.dispose();

    const ledGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
    const ledMesh = makeMesh('cell_side_beacon_led', ledGeo, matCore, false);
    ledMesh.position.set(-(L.bodyW * 0.5 + 0.020 * S), L.capBaseY - 0.012 * S, 0.022 * S);
    animGroup.add(ledMesh);
    ledGeo.dispose();

    // Surface Decals (Front telemetry, Rear caution plate, Top circular gauge)
    mountSurfaceDecal('cell_front_decal', hullMesh, matFrontDecal, [L.bodyW * 0.64, L.bodyH * 0.13], {
        face: '+z', offsetUV: [0, L.bodyH * 0.34], surfaceOffset: 0.0045, conformToSurface: 'auto'
    });
    mountSurfaceDecal('cell_rear_decal', hullMesh, matRearDecal, [L.bodyW * 0.60, L.bodyH * 0.13], {
        face: '-z', offsetUV: [0, L.bodyH * 0.34], surfaceOffset: 0.0045, conformToSurface: 'auto'
    });
    mountSurfaceDecal('cell_top_gauge_decal', dialMesh, matGaugeDecal, [L.rDial * 1.72, L.rDial * 1.72], {
        face: '+y', shape: 'circle', surfaceOffset: 0.004, conformToSurface: 'auto'
    });

    // Optional Structural Roll-Cage, Corner Bumpers & Top Tactical Carry Bail
    if (hasRollCage) {
        for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
            const xIn = sgn * (L.bodyW * 0.5 - 0.012 * S);
            const xOut = sgn * (L.bootW * 0.5 + 0.014 * S);
            const railPts = [
                [xIn, L.bootH * 0.55, 0],
                [xOut, L.bootH * 0.85, 0],
                [xOut, L.capBaseY + L.capH * 0.25, 0],
                [xIn, L.capBaseY + L.capH * 0.55, 0]
            ];
            const railGeo = makeTaperedTube(railPts, L.rCage, 12, 8);
            animGroup.add(markNamedPart(makeMesh(`cell_roll_cage_${sideTag}`, railGeo, matSteel)));
            railGeo.dispose();
        }

        const handlePts = [
            [-0.088 * S, L.capTopY - 0.014 * S, -0.028 * S],
            [-0.084 * S, L.capTopY + 0.068 * S, -0.018 * S],
            [0, L.capTopY + 0.074 * S, -0.012 * S],
            [0.084 * S, L.capTopY + 0.068 * S, -0.018 * S],
            [0.088 * S, L.capTopY - 0.014 * S, -0.028 * S]
        ];
        const handleGeo = makeTaperedTube(handlePts, 0.010 * S, 14, 8);
        animGroup.add(markNamedPart(makeMesh('cell_carry_handle', handleGeo, matSteel)));
        handleGeo.dispose();

        const gripSleeveGeo = makeRoundedBox(0.096 * S, 0.024 * S, 0.024 * S, 0.008 * S, { segments: 1, smoothness: 2.4 });
        const gripSleeve = makeMesh('cell_handle_grip', gripSleeveGeo, matGrip);
        gripSleeve.position.set(0, L.capTopY + 0.073 * S, -0.013 * S);
        animGroup.add(gripSleeve);
        gripSleeveGeo.dispose();

        const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.036 * S, 0.036 * S, 0.008 * S, { segments: 1, smoothness: 2.3 }));
        const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.012 * S, 6);
        for (const [ci, sx, sz] of [
            [1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]
        ]) {
            const bx = sx * (L.capW * 0.5 - 0.008 * S);
            const bz = sz * (L.capD * 0.5 - 0.008 * S);
            const bumper = makeMesh(`cell_corner_bumper_${ci}`, bumperGeo, matRubber);
            bumper.position.set(bx, L.capBaseY + L.capH * 0.5, bz);
            animGroup.add(bumper);

            const bolt = makeMesh(`cell_corner_bolt_${ci}`, boltGeo, matBrass);
            bolt.position.set(bx, L.capTopY + 0.002 * S, bz);
            animGroup.add(bolt);
        }
        bumperGeo.dispose();
        boltGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.totalH * 0.48, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_battery_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}