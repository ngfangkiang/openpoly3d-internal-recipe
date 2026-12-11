// Asset: medical_inhaler | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Stylized metered-dose medical inhaler pickup with articulated press canister, optional dust cap & digital dose counter.

export const meta = {
    id: 'medical_inhaler',
    name: 'Medical Metered-Dose Inhaler',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_medical'],
    sceneTags: ['inhaler', 'medical', 'asthma', 'consumable', 'loot', 'pickup', 'clinic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rescue_blue', options: ['rescue_blue', 'steroid_coral', 'clinical_mint', 'tactical_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        canisterHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        hasDustCap: { type: 'boolean', group: 'structure', default: true },
        hasDoseCounter: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Rescue Blue MDI',
            values: { colorway: 'rescue_blue', accentColor: '', canisterHeight: 1.0, hasDustCap: true, hasDoseCounter: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Mini Inhaler',
            values: { colorway: 'clinical_mint', accentColor: '', canisterHeight: 0.80, hasDustCap: false, hasDoseCounter: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'High-Capacity Clinic Unit',
            values: { colorway: 'steroid_coral', accentColor: '', canisterHeight: 1.25, hasDustCap: true, hasDoseCounter: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Night-Ready Tactical Stim',
            values: { colorway: 'tactical_amber', accentColor: '#00E5FF', canisterHeight: 1.05, hasDustCap: true, hasDoseCounter: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open-Nozzle Coral Inhaler',
            values: { colorway: 'steroid_coral', accentColor: '#FF9E2C', canisterHeight: 0.90, hasDustCap: false, hasDoseCounter: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['first_aid_medkit', 'pill_bottle_pickup', 'bandage_roll_pack', 'emergency_epipen'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, mountPivotAtLocal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rescue_blue', 'steroid_coral', 'clinical_mint', 'tactical_amber'], 'rescue_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const canisterHeight = clamp(options.canisterHeight, 0.80, 1.25, 1.0);
    const hasDustCap = options.hasDustCap !== undefined ? Boolean(options.hasDustCap) : true;
    const hasDoseCounter = options.hasDoseCounter !== undefined ? Boolean(options.hasDoseCounter) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, canisterHeight, hasDustCap, hasDoseCounter, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        rescue_blue: { body: '#2F6FD6', trim: '#EEF5FB', cap: '#1D4FA8', grip: '#3A414A', led: '#00E5FF' },
        steroid_coral: { body: '#D95B43', trim: '#FFF6E5', cap: '#A93C2A', grip: '#4A3C38', led: '#FF9E2C' },
        clinical_mint: { body: '#3B9C7C', trim: '#F2FAF7', cap: '#257058', grip: '#384642', led: '#00E5FF' },
        tactical_amber: { body: '#49525E', trim: '#D4A24C', cap: '#2E333B', grip: '#24282E', led: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.rescue_blue;
    const ledHex = resolveHex(accentColor, pal.led);

    const L = strictLayout({
        S,
        bootW: 0.132 * S,
        bootD: 0.122 * S,
        bootH: 0.275 * S,
        footH: 0.020 * S,
        mouthW: 0.106 * S,
        mouthH: 0.098 * S,
        mouthLen: 0.155 * S,
        mouthY: 0.074 * S,
        mouthCenterZ: 0.118 * S,
        mouthTipZ: 0.195 * S,
        rCan: 0.047 * S,
        canEmbed: 0.040 * S,
        canExposeH: 0.145 * S * canisterHeight,
        rNozzle: 0.011 * S,
        capDepth: 0.056 * S,
        counterW: 0.088 * S,
        counterH: 0.068 * S,
        counterD: 0.032 * S,
        counterY: 0.192 * S
    });

    const matBody = makeMat('mat_inhaler_body', 'primary_surface', {
        color: pal.body, roughness: 0.42, metalness: 0.04, aoMode: 'warm'
    });
    const matTrim = makeMat('mat_inhaler_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.36, metalness: 0.04, aoMode: 'warm'
    });
    const matCap = makeMat('mat_inhaler_cap', 'primary_surface', {
        color: pal.cap, roughness: 0.40, metalness: 0.05, aoMode: 'warm'
    });
    const matGrip = makeMat('mat_inhaler_grip', 'cloth_accent', {
        color: pal.grip, roughness: 0.86, metalness: 0.0, microKind: 'rubber'
    });
    const matCanister = makeMat('mat_inhaler_canister', 'metal_hardware', {
        color: '#C6D1DC', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_inhaler_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.55, hdrMetalness: 0.88
    });
    const matBoreDark = makeMat('mat_inhaler_bore', 'secondary_trim', {
        color: '#252B33', roughness: 0.78, metalness: 0.05
    });
    const matGlass = makeMat('mat_inhaler_glass', 'glass_clear', {
        color: '#D8F3FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.36,
        side: THREE.FrontSide, depthWrite: false
    });
    const matLed = makeMat('mat_inhaler_led', 'emissive_core', {
        color: ledHex, roughness: 0.16, metalness: 0.06,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.35,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matRxDecal = makeCanvasDecal('mat_inhaler_rx_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F7FAFC';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#2F6FD6';
        ctx.fillRect(0, 0, w, h * 0.24);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MDI-100', w * 0.5, h * 0.12, w * 0.86);
        ctx.fillStyle = '#1E293B';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('100 mcg / ACT', w * 0.5, h * 0.44, w * 0.86);
        ctx.fillStyle = '#64748B';
        ctx.font = '600 20px sans-serif';
        ctx.fillText('SHAKE WELL', w * 0.5, h * 0.66, w * 0.86);
        ctx.fillStyle = '#0EA5E9';
        ctx.fillRect(w * 0.12, h * 0.80, w * 0.76, h * 0.08);
    }, { width: 256, height: 256, roughness: 0.46, metalness: 0.02, transparent: false });

    const matCrossDecal = makeCanvasDecal('mat_inhaler_cross_decal', (ctx, w, h) => {
        ctx.fillStyle = '#EEF5FB';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = w * 0.05;
        ctx.strokeStyle = '#1D4FA8';
        ctx.stroke();
        ctx.fillStyle = '#C93B4B';
        ctx.fillRect(w * 0.40, h * 0.22, w * 0.20, h * 0.56);
        ctx.fillRect(w * 0.22, h * 0.40, w * 0.56, h * 0.20);
    }, { size: 256, roughness: 0.34, metalness: 0.04, clipCircle: true });

    const matCounterDecal = makeCanvasDecal('mat_inhaler_counter_decal', (ctx, w, h) => {
        ctx.fillStyle = '#0E1722';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1F3A56';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#38BDF8';
        ctx.font = 'bold 84px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('120', w * 0.5, h * 0.44, w * 0.84);
        ctx.fillStyle = '#94A3B8';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('DOSES LEFT', w * 0.5, h * 0.78, w * 0.84);
        ctx.fillStyle = '#22C55E';
        ctx.fillRect(w * 0.16, h * 0.88, w * 0.68, h * 0.06);
    }, {
        width: 256, height: 192, roughness: 0.22, metalness: 0.04, transparent: false,
        emissive: '#38BDF8', emissiveIntensity: nightMode ? 1.25 : 0.25,
        dayEmissive: '#38BDF8', dayEmissiveIntensity: 0.25,
        nightEmissive: '#38BDF8', nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rescue_blue;
        const g = rHex(applied.accentColor, p.led);
        if (matByName.mat_inhaler_body) matByName.mat_inhaler_body.color.set(p.body);
        if (matByName.mat_inhaler_trim) matByName.mat_inhaler_trim.color.set(p.trim);
        if (matByName.mat_inhaler_cap) matByName.mat_inhaler_cap.color.set(p.cap);
        if (matByName.mat_inhaler_grip) matByName.mat_inhaler_grip.color.set(p.grip);
        if (matByName.mat_inhaler_led) {
            matByName.mat_inhaler_led.color.set(g);
            setDayEmissive(matByName.mat_inhaler_led, g, 0.35);
            setNightEmissive(matByName.mat_inhaler_led, g, 1.55);
        }
        if (matByName.mat_inhaler_counter_decal) {
            setDayEmissive(matByName.mat_inhaler_counter_decal, g, 0.25);
            setNightEmissive(matByName.mat_inhaler_counter_decal, g, 1.25);
        }
    });

    // 1. Base Foot & Vertical Actuator Boot
    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bootW * 1.04, L.footH, L.bootD * 1.06, 0.008 * S, 2, 2.4));
    const footMesh = makeMesh('inhaler_base_foot', footGeo, matGrip);
    footMesh.position.set(0, L.footH * 0.5, 0);
    animGroup.add(markNamedPart(footMesh));
    footGeo.dispose();

    const bootGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bootW, L.bootH, L.bootD, 0.026 * S, 2, 2.45, 0.94));
    const bootMesh = makeMesh('inhaler_boot_body', bootGeo, matBody);
    bootMesh.position.set(0, L.footH * 0.5 + L.bootH * 0.5, 0);
    animGroup.add(markNamedPart(bootMesh));
    bootGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bootW * 1.04, 0.028 * S, L.bootD * 1.04, 0.010 * S, 2, 2.5));
    const collarMesh = makeMesh('inhaler_boot_collar', collarGeo, matTrim);
    collarMesh.position.set(0, L.footH * 0.5 + L.bootH - 0.004 * S, 0);
    animGroup.add(markNamedPart(collarMesh));
    collarGeo.dispose();

    const ledRingGeo = makeLatheProfile([
        [L.rCan * 1.02, 0], [L.rCan * 1.18, 0], [L.rCan * 1.18, 0.011 * S], [L.rCan * 1.02, 0.011 * S]
    ], 20);
    const ledRingMesh = makeMesh('inhaler_led_collar_ring', ledRingGeo, matLed, false);
    ledRingMesh.position.set(0, L.footH * 0.5 + L.bootH + 0.008 * S, 0);
    animGroup.add(markNamedPart(ledRingMesh));
    ledRingGeo.dispose();

    // 2. Mouthpiece L-Extension & Recessed Atomizer Bore (+Z)
    const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mouthW * 1.02, 0.048 * S, 0.072 * S, 0.014 * S, 2, 2.3));
    const gussetMesh = makeMesh('inhaler_mouth_gusset', gussetGeo, matBody);
    gussetMesh.position.set(0, L.mouthY + 0.042 * S, L.bootD * 0.42);
    gussetMesh.rotation.x = 0.42;
    animGroup.add(gussetMesh);
    gussetGeo.dispose();

    const mouthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mouthW, L.mouthH, L.mouthLen, 0.020 * S, 2, 2.4));
    const mouthMesh = makeMesh('inhaler_mouthpiece_barrel', mouthGeo, matBody);
    mouthMesh.position.set(0, L.mouthY, L.mouthCenterZ);
    animGroup.add(markNamedPart(mouthMesh));
    mouthGeo.dispose();

    const mouthRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mouthW * 1.05, L.mouthH * 1.05, 0.018 * S, 0.008 * S, 2, 2.5));
    const mouthRimMesh = makeMesh('inhaler_mouthpiece_rim', mouthRimGeo, matTrim);
    mouthRimMesh.position.set(0, L.mouthY, L.mouthTipZ - 0.010 * S);
    animGroup.add(mouthRimMesh);
    mouthRimGeo.dispose();

    const boreGeo = makeRecessedPanel(L.mouthW * 0.74, L.mouthH * 0.68, 0.022 * S, 0.010 * S, 0.016 * S, 0.003 * S, { face: '+z' });
    const boreMesh = makeMesh('inhaler_mouthpiece_bore', boreGeo, matBoreDark);
    boreMesh.position.set(0, L.mouthY, L.mouthTipZ - 0.008 * S);
    animGroup.add(boreMesh);
    boreGeo.dispose();

    const nozzleStemGeo = makeLatheProfile([
        [0, 0], [L.rNozzle * 1.35, 0], [L.rNozzle * 1.15, 0.036 * S], [L.rNozzle * 0.72, 0.044 * S], [0, 0.044 * S]
    ], 12);
    const nozzleStemMesh = makeMesh('inhaler_nozzle_stem', nozzleStemGeo, matBrass);
    nozzleStemMesh.position.set(0, L.mouthY - 0.018 * S, L.mouthTipZ - 0.024 * S);
    animGroup.add(nozzleStemMesh);
    nozzleStemGeo.dispose();

    const nozzleTipGeo = makeLatheProfile([
        [0, 0], [L.rNozzle * 0.75, 0], [L.rNozzle * 0.55, 0.024 * S], [0, 0.024 * S]
    ], 10);
    const nozzleTipMesh = makeMesh('inhaler_nozzle_tip', nozzleTipGeo, matCanister);
    nozzleTipMesh.rotation.x = Math.PI * 0.5;
    nozzleTipMesh.position.set(0, L.mouthY, L.mouthTipZ - 0.024 * S);
    animGroup.add(nozzleTipMesh);
    nozzleTipGeo.dispose();

    // 3. Side Rubber Grip Pads, Tactile Ribs & Rear Air-Intake Louvers (4-View Detail)
    const gripPadGeo = makeRoundedBox(0.014 * S, 0.135 * S, 0.068 * S, 0.005 * S, 2, 2.3);
    const gripRibGeo = makeRoundedBox(0.010 * S, 0.011 * S, 0.050 * S, 0.003 * S, 1, 2.4);
    for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
        const pad = makeMesh(`inhaler_grip_pad_${tag}`, gripPadGeo, matGrip);
        pad.position.set(sgn * (L.bootW * 0.5 + 0.002 * S), L.bootH * 0.54, -0.004 * S);
        animGroup.add(pad);
        for (let i = 0; i < 3; i++) {
            const rib = makeMesh(`inhaler_grip_rib_${tag}_${i + 1}`, gripRibGeo, matTrim);
            rib.position.set(sgn * (L.bootW * 0.5 + 0.007 * S), L.bootH * 0.40 + i * 0.028 * S, -0.004 * S);
            animGroup.add(rib);
        }
    }
    gripPadGeo.dispose();
    gripRibGeo.dispose();

    const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.076 * S, 0.062 * S, 0.016 * S, 0.005 * S, 2, 2.4));
    const rearPlateMesh = makeMesh('inhaler_rear_vent_plate', rearPlateGeo, matTrim);
    rearPlateMesh.position.set(0, 0.088 * S, -(L.bootD * 0.5 + 0.002 * S));
    animGroup.add(rearPlateMesh);
    rearPlateGeo.dispose();

    const ventSlatGeo = makeRoundedBox(0.052 * S, 0.009 * S, 0.010 * S, 0.002 * S, 1, 2.4);
    for (let i = 0; i < 2; i++) {
        const slat = makeMesh(`inhaler_rear_vent_slat_${i + 1}`, ventSlatGeo, matGrip);
        slat.position.set(0, 0.076 * S + i * 0.022 * S, -(L.bootD * 0.5 + 0.008 * S));
        animGroup.add(slat);
    }
    ventSlatGeo.dispose();

    // Side circular medical emblems mounted cleanly on upper boot flanks
    mountSurfaceDecal('decal_boot_emblem_l', bootMesh, matCrossDecal, [0.048 * S, 0.048 * S], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [0, 0.062 * S], conformToSurface: 'auto'
    });
    mountSurfaceDecal('decal_boot_emblem_r', bootMesh, matCrossDecal, [0.048 * S, 0.048 * S], {
        face: '-x', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [0, 0.062 * S], conformToSurface: 'auto'
    });

    // 4. Articulated Pressurized Aluminum Canister (Prismatic Press Joint)
    const canisterPivot = mountPivotAtLocal('canister_press_pivot', animGroup, [0, L.footH * 0.5 + L.bootH, 0], {
        role: 'actuator_press',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [-0.024 * S, 0] },
        defaultOpenRatio: 0
    });

    const canBodyGeo = makeLatheProfile([
        [0, -L.canEmbed],
        [L.rCan * 0.96, -L.canEmbed],
        [L.rCan, -L.canEmbed + 0.012 * S],
        [L.rCan, L.canExposeH * 0.78],
        [L.rCan * 0.88, L.canExposeH * 0.88],
        [L.rCan * 0.86, L.canExposeH],
        [0, L.canExposeH]
    ], 24);
    const canBodyMesh = makeMesh('inhaler_canister_body', canBodyGeo, matCanister);
    canisterPivot.add(markNamedPart(canBodyMesh));
    canBodyGeo.dispose();

    const crimpGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCan * 0.85, L.canExposeH * 0.84],
        [L.rCan * 1.03, L.canExposeH * 0.85],
        [L.rCan * 1.03, L.canExposeH * 0.91],
        [L.rCan * 0.85, L.canExposeH * 0.92]
    ], 20));
    canisterPivot.add(makeMesh('inhaler_canister_crimp', crimpGeo, matBrass));
    crimpGeo.dispose();

    const thumbCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.canExposeH - 0.004 * S],
        [L.rCan * 0.94, L.canExposeH - 0.004 * S],
        [L.rCan * 0.96, L.canExposeH + 0.014 * S],
        [L.rCan * 0.72, L.canExposeH + 0.022 * S],
        [0, L.canExposeH + 0.024 * S]
    ], 20));
    canisterPivot.add(markNamedPart(makeMesh('inhaler_canister_thumb_cap', thumbCapGeo, matTrim)));
    thumbCapGeo.dispose();

    const thumbRingGeo = makeLatheProfile([
        [L.rCan * 0.36, L.canExposeH + 0.020 * S],
        [L.rCan * 0.62, L.canExposeH + 0.020 * S],
        [L.rCan * 0.62, L.canExposeH + 0.027 * S],
        [L.rCan * 0.36, L.canExposeH + 0.027 * S]
    ], 16);
    canisterPivot.add(makeMesh('inhaler_canister_thumb_ring', thumbRingGeo, matGrip));
    thumbRingGeo.dispose();

    mountSurfaceDecal('decal_canister_rx', canBodyMesh, matRxDecal, [L.rCan * 1.25, L.canExposeH * 0.52], {
        face: '+z', shape: 'rect', surfaceOffset: 0.0045, offsetUV: [0, L.canExposeH * 0.14], conformToSurface: 'auto',
        parent: canisterPivot
    });

    // 5. Structure Option A: Protective Mouthpiece Dust Cap & Tether Strap
    if (hasDustCap) {
        const capZ = L.mouthTipZ + L.capDepth * 0.5 - 0.014 * S;
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mouthW * 1.12, L.mouthH * 1.12, L.capDepth, 0.016 * S, 2, 2.45));
        const capMesh = makeMesh('inhaler_dust_cap', capGeo, matCap);
        capMesh.position.set(0, L.mouthY, capZ);
        animGroup.add(markNamedPart(capMesh));
        capGeo.dispose();

        const capTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mouthW * 0.56, 0.016 * S, 0.024 * S, 0.005 * S, 2, 2.4));
        const capTabMesh = makeMesh('inhaler_dust_cap_tab', capTabGeo, matTrim);
        capTabMesh.position.set(0, L.mouthY + L.mouthH * 0.56 + 0.004 * S, capZ + 0.004 * S);
        animGroup.add(capTabMesh);
        capTabGeo.dispose();

        const capRibGeo = makeRoundedBox(0.010 * S, L.mouthH * 0.58, 0.009 * S, 0.003 * S, 1, 2.4);
        for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
            for (let i = 0; i < 2; i++) {
                const crib = makeMesh(`inhaler_cap_rib_${tag}_${i + 1}`, capRibGeo, matTrim);
                crib.position.set(sgn * (L.mouthW * 0.56 + 0.002 * S), L.mouthY, capZ - 0.006 * S + i * 0.016 * S);
                animGroup.add(crib);
            }
        }
        capRibGeo.dispose();

        const tetherGeo = makeTaperedTube([
            [0, L.mouthY - L.mouthH * 0.44, L.mouthCenterZ - 0.015 * S],
            [0, L.mouthY - L.mouthH * 0.58, L.mouthTipZ - 0.010 * S],
            [0, L.mouthY - L.mouthH * 0.46, capZ + 0.002 * S]
        ], 0.007 * S, 12, 8, { profile: 'strap', aspect: 1.8 });
        animGroup.add(makeMesh('inhaler_cap_tether', tetherGeo, matGrip));
        tetherGeo.dispose();
    }

    // 6. Structure Option B: Rear Digital Dose Counter Module (-Z)
    if (hasDoseCounter) {
        const podZ = -(L.bootD * 0.5 + L.counterD * 0.5 - 0.012 * S);
        const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.counterW, L.counterH, L.counterD, 0.008 * S, 2, 2.45));
        const podMesh = makeMesh('inhaler_dose_counter_pod', podGeo, matTrim);
        podMesh.position.set(0, L.counterY, podZ);
        animGroup.add(markNamedPart(podMesh));
        podGeo.dispose();

        const screenBezelGeo = makeRecessedPanel(L.counterW * 0.84, L.counterH * 0.76, 0.012 * S, 0.006 * S, 0.007 * S, 0.002 * S, { face: '-z' });
        const screenBezelMesh = makeMesh('inhaler_dose_counter_bezel', screenBezelGeo, matGrip);
        screenBezelMesh.position.set(0, L.counterY, podZ - L.counterD * 0.5 + 0.002 * S);
        animGroup.add(screenBezelMesh);
        screenBezelGeo.dispose();

        mountSurfaceDecal('decal_dose_counter_screen', screenBezelMesh, matCounterDecal, [L.counterW * 0.66, L.counterH * 0.54], {
            face: '-z', shape: 'rect', surfaceOffset: 0.004, insideRecess: true, recessDepth: 0.005 * S
        });

        const lensGeo = makeRoundedBox(L.counterW * 0.72, L.counterH * 0.60, 0.004 * S, 0.002 * S, 1, 2.4);
        const lensMesh = makeMesh('inhaler_dose_counter_lens', lensGeo, matGlass, false);
        lensMesh.position.set(0, L.counterY, podZ - L.counterD * 0.5 - 0.004 * S);
        animGroup.add(lensMesh);
        lensGeo.dispose();

        const ledDotGeo = new THREE.SphereGeometry(0.007 * S, 10, 8);
        const ledDotMesh = makeMesh('inhaler_dose_status_led', ledDotGeo, matLed, false);
        ledDotMesh.position.set(L.counterW * 0.30, L.counterY + L.counterH * 0.5 + 0.001 * S, podZ);
        animGroup.add(ledDotMesh);
        ledDotGeo.dispose();
    }

    // 7. Sockets & Analytical Physics Collider
    addSocket('pickup_center', animGroup, [0, L.bootH * 0.52, L.mouthCenterZ * 0.25], [0, 0, 0], { provides: 'pickup' });
    addSocket('muzzle_fx', animGroup, [0, L.mouthY, L.mouthTipZ + (hasDustCap ? L.capDepth : 0.012 * S)], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addAutoCollider(animGroup, { name: 'col_inhaler_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}