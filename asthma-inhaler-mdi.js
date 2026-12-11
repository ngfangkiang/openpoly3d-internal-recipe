// Asset: asthma_inhaler_mdi | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Metered-Dose Asthma Inhaler (MDI) with articulated flip-top mouthpiece cap, prismatic canister actuation, rear dose counter & 512px pharmaceutical label.
export const meta = {
    id: 'asthma_inhaler_mdi',
    name: 'Asthma Relief Inhaler (MDI)',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_medical', 'interactive_actuation'],
    sceneTags: ['inhaler', 'asthma', 'medical', 'mdi', 'health', 'pickup', 'consumable', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rescue_blue', options: ['rescue_blue', 'preventer_coral', 'clinical_mint'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        canisterHeight: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.30, step: 0.02 },
        hasDoseCounter: { type: 'boolean', group: 'structure', default: true },
        capOpen: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Rescue Blue MDI', values: { colorway: 'rescue_blue', accentColor: '', canisterHeight: 0.24, hasDoseCounter: true, capOpen: 0.25, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Pocket Mint', values: { colorway: 'clinical_mint', accentColor: '', canisterHeight: 0.18, hasDoseCounter: false, capOpen: 0.0, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Pro Coral Preventer', values: { colorway: 'preventer_coral', accentColor: '', canisterHeight: 0.30, hasDoseCounter: true, capOpen: 0.85, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Night Dose Indicator', values: { colorway: 'rescue_blue', accentColor: '#00E5FF', canisterHeight: 0.26, hasDoseCounter: true, capOpen: 0.70, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open Classic Coral', values: { colorway: 'preventer_coral', accentColor: '#FF9E2C', canisterHeight: 0.22, hasDoseCounter: false, capOpen: 1.0, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['medical_first_aid_kit', 'epinephrine_autoinjector', 'portable_nebulizer_unit', 'pharmacy_pill_bottle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rescue_blue', 'preventer_coral', 'clinical_mint'], 'rescue_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const canisterHeight = clamp(options.canisterHeight, 0.18, 0.30, 0.24);
    const hasDoseCounter = options.hasDoseCounter !== undefined ? Boolean(options.hasDoseCounter) : true;
    const capOpen = clamp(options.capOpen, 0.0, 1.0, 0.25);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, canisterHeight, hasDoseCounter, capOpen, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        rescue_blue: { body: '#2F7CD6', cap: '#1A4B8C', grip: '#3A4758', metal: '#CBD5E1', white: '#F4F8FC', glow: '#00E5FF', stripe: '#2F7CD6' },
        preventer_coral: { body: '#E05A47', cap: '#9A3124', grip: '#4A3C38', metal: '#C4CDD8', white: '#FFF6EC', glow: '#FF9E2C', stripe: '#E05A47' },
        clinical_mint: { body: '#2A9D8F', cap: '#1B665D', grip: '#394D4A', metal: '#D0DBE5', white: '#F3FAF8', glow: '#38F2C6', stripe: '#2A9D8F' }
    };
    const pal = PALETTES[colorway] || PALETTES.rescue_blue;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bootH = canisterHeight * S;
    const L = strictLayout({
        S,
        bootW: 0.118 * S,
        bootD: 0.126 * S,
        bootH,
        bootCenterZ: -0.028 * S,
        footH: 0.014 * S,
        elbowH: 0.118 * S,
        mouthW: 0.102 * S,
        mouthH: 0.088 * S,
        mouthLen: 0.132 * S,
        mouthCenterY: 0.058 * S,
        mouthFrontZ: -0.028 * S + 0.045 * S + 0.132 * S,
        bootBotY: 0.012 * S,
        bootTopY: 0.012 * S + bootH,
        rCanister: 0.044 * S,
        canisterExposeH: 0.136 * S,
        canisterEmbedH: 0.068 * S,
        rCollar: 0.064 * S,
        rStem: 0.011 * S,
        rOrifice: 0.005 * S,
        capThick: 0.028 * S,
        capHingeY: 0.058 * S + 0.044 * S + 0.006 * S,
        capHingeZ: -0.028 * S + 0.045 * S + 0.132 * S - 0.008 * S,
        counterW: 0.088 * S,
        counterH: 0.108 * S,
        counterD: 0.036 * S
    });

    const matBody = makeMat('mat_actuator_body', 'primary_surface', {
        color: pal.body, roughness: 0.38, metalness: 0.04, clearcoat: 0.24, clearcoatRoughness: 0.32
    });
    const matCap = makeMat('mat_cap_polymer', 'secondary_trim', {
        color: pal.cap, roughness: 0.44, metalness: 0.04
    });
    const matGrip = makeMat('mat_rubber_grip', 'cloth_accent', {
        color: pal.grip, roughness: 0.84, metalness: 0.0, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_canister_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matNozzle = makeMat('mat_nozzle_dark', 'stone_mineral', {
        color: '#262D36', roughness: 0.80, metalness: 0.04
    });
    const matWhite = makeMat('mat_accent_white', 'organic_skin', {
        color: pal.white, roughness: 0.46, metalness: 0.02
    });
    const matGlass = makeMat('mat_counter_glass', 'glass_clear', {
        color: '#D8F3FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
    });
    const matLed = makeMat('mat_status_led', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matCanisterLabel = makeCanvasDecal('mat_canister_label', (ctx, w, h) => {
        ctx.fillStyle = '#F6FAFD';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(0, 0, w, Math.round(h * 0.22));
        ctx.fillRect(0, Math.round(h * 0.84), w, Math.round(h * 0.16));

        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('MDI 100mcg', 26, Math.round(h * 0.11), w - 120);

        ctx.fillStyle = pal.cap;
        const cx = w - 62;
        const cy = Math.round(h * 0.52);
        ctx.fillRect(cx - 24, cy - 8, 48, 16);
        ctx.fillRect(cx - 8, cy - 24, 16, 48);

        ctx.fillStyle = '#1E293B';
        ctx.font = 'bold 42px sans-serif';
        ctx.fillText('RELIEF', 26, Math.round(h * 0.44), w - 130);
        ctx.fillStyle = '#475569';
        ctx.font = '600 24px sans-serif';
        ctx.fillText('200 METERED DOSES', 26, Math.round(h * 0.68), w - 130);

        ctx.fillStyle = '#334155';
        for (let i = 0; i < 16; i++) {
            const bw = (i % 3 === 0) ? 7 : 4;
            ctx.fillRect(26 + i * 14, Math.round(h * 0.88), bw, Math.round(h * 0.08));
        }
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.02, transparent: false });

    const matCounterDecal = makeCanvasDecal('mat_dose_counter_decal', (ctx, w, h) => {
        ctx.fillStyle = '#141B24';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);

        ctx.fillStyle = '#94A3B8';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('DOSES LEFT', w * 0.5, h * 0.22, w - 40);

        ctx.fillStyle = '#22C55E';
        ctx.font = 'bold 88px monospace';
        ctx.fillText('120', w * 0.5, h * 0.54, w - 36);

        ctx.fillStyle = '#22C55E';
        ctx.fillRect(32, h * 0.78, (w - 64) * 0.62, 18);
        ctx.fillStyle = '#F59E0B';
        ctx.fillRect(32 + (w - 64) * 0.65, h * 0.78, (w - 64) * 0.18, 18);
        ctx.fillStyle = '#EF4444';
        ctx.fillRect(32 + (w - 64) * 0.86, h * 0.78, (w - 64) * 0.14, 18);
    }, {
        width: 256, height: 256, roughness: 0.22, metalness: 0.04, transparent: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.55 : 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rescue_blue;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_actuator_body) matByName.mat_actuator_body.color.set(p.body);
        if (matByName.mat_cap_polymer) matByName.mat_cap_polymer.color.set(p.cap);
        if (matByName.mat_rubber_grip) matByName.mat_rubber_grip.color.set(p.grip);
        if (matByName.mat_canister_metal) matByName.mat_canister_metal.color.set(p.metal);
        if (matByName.mat_accent_white) matByName.mat_accent_white.color.set(p.white);
        if (matByName.mat_status_led) {
            matByName.mat_status_led.color.set(g);
            setDayEmissive(matByName.mat_status_led, g, 0.32);
            setNightEmissive(matByName.mat_status_led, g, 1.55);
        }
        if (matByName.mat_dose_counter_decal) {
            setDayEmissive(matByName.mat_dose_counter_decal, g, 0.08);
            setNightEmissive(matByName.mat_dose_counter_decal, g, 0.55);
        }
    });

    // 1. Primary L-Shaped Actuator Boot & Stable Foot Pad
    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bootW * 0.90, L.footH, L.bootD * 0.94 + L.mouthLen * 0.45, 0.006 * S, 2, 2.3));
    const footMesh = markNamedPart(makeMesh('inhaler_foot_pad', footGeo, matGrip));
    footMesh.position.set(0, L.footH * 0.5, L.bootCenterZ + L.mouthLen * 0.24);
    animGroup.add(footMesh);
    footGeo.dispose();

    const elbowGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bootW * 1.02, L.elbowH, L.bootD * 1.04, 0.026 * S, 3, 2.45));
    const elbowMesh = markNamedPart(makeMesh('inhaler_elbow_heel', elbowGeo, matBody));
    elbowMesh.position.set(0, L.bootBotY + L.elbowH * 0.5, L.bootCenterZ);
    animGroup.add(elbowMesh);
    elbowGeo.dispose();

    const bootGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bootW, L.bootH, L.bootD, 0.028 * S, 3, 2.5, 0.94));
    const bootMesh = markNamedPart(makeMesh('inhaler_boot_vertical', bootGeo, matBody));
    bootMesh.position.set(0, L.bootBotY + L.bootH * 0.5, L.bootCenterZ);
    animGroup.add(bootMesh);
    bootGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCanister * 1.02, -0.010 * S],
        [L.rCollar, -0.008 * S],
        [L.rCollar * 1.03, 0.010 * S],
        [L.rCollar * 0.95, 0.022 * S],
        [L.rCanister * 1.02, 0.022 * S],
        [L.rCanister * 1.02, -0.010 * S]
    ], 22, [0.96, 1.0, 1.02]));
    const collarMesh = markNamedPart(makeMesh('inhaler_top_collar', collarGeo, matCap));
    collarMesh.position.set(0, L.bootTopY - 0.006 * S, L.bootCenterZ);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    // 2. Horizontal Mouthpiece Barrel + Hollow Spray Cavity
    const mouthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mouthW, L.mouthH, L.mouthLen, 0.018 * S, 3, 2.35));
    const mouthMesh = markNamedPart(makeMesh('inhaler_mouthpiece_outer', mouthGeo, matBody));
    mouthMesh.position.set(0, L.mouthCenterY, L.mouthFrontZ - L.mouthLen * 0.5);
    animGroup.add(mouthMesh);
    mouthGeo.dispose();

    const recessGeo = makeRecessedPanel(L.mouthW * 0.88, L.mouthH * 0.84, 0.052 * S, 0.012 * S, 0.038 * S, 0.004 * S, { face: '+z' });
    const recessMesh = markNamedPart(makeMesh('inhaler_mouthpiece_recess', recessGeo, matNozzle));
    recessMesh.position.set(0, L.mouthCenterY, L.mouthFrontZ - 0.022 * S);
    animGroup.add(recessMesh);
    recessGeo.dispose();

    const stemGeo = makeLatheProfile([
        [0, 0], [L.rStem * 1.35, 0], [L.rStem * 1.25, 0.022 * S],
        [L.rStem, 0.028 * S], [L.rStem, 0.054 * S], [0, 0.054 * S]
    ], 12);
    const stemMesh = markNamedPart(makeMesh('inhaler_valve_stem', stemGeo, matWhite));
    stemMesh.position.set(0, L.mouthCenterY - 0.024 * S, L.mouthFrontZ - 0.032 * S);
    animGroup.add(stemMesh);
    stemGeo.dispose();

    const orificeGeo = new THREE.CylinderGeometry(L.rOrifice, L.rOrifice, 0.018 * S, 10);
    const orificeMesh = makeMesh('inhaler_spray_orifice', orificeGeo, matNozzle);
    orificeMesh.rotation.x = Math.PI * 0.5;
    orificeMesh.position.set(0, L.mouthCenterY, L.mouthFrontZ - 0.022 * S);
    animGroup.add(orificeMesh);
    orificeGeo.dispose();

    // 3. Ergonomic Flank Grips & Front Medical Cross Emblem
    const sideGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.bootH * 0.54, L.bootD * 0.44, 0.006 * S, 2, 2.3));
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const grip = markNamedPart(makeMesh(`inhaler_side_grip_${side}`, sideGripGeo, matGrip));
        grip.position.set(sgn * (L.bootW * 0.47), L.bootBotY + L.bootH * 0.56, L.bootCenterZ);
        animGroup.add(grip);
    }
    sideGripGeo.dispose();

    const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, 0.012 * S, 0.006 * S, 2, 2.4));
    const badgeMesh = markNamedPart(makeMesh('inhaler_front_badge', badgeGeo, matWhite));
    badgeMesh.position.set(0, L.bootBotY + L.bootH * 0.66, L.bootCenterZ + L.bootD * 0.48);
    animGroup.add(badgeMesh);
    badgeGeo.dispose();

    const crossVGeo = makeRoundedBox(0.011 * S, 0.034 * S, 0.008 * S, 0.002 * S, 1, 2.2);
    const crossV = makeMesh('inhaler_cross_v', crossVGeo, matCap);
    crossV.position.set(0, L.bootBotY + L.bootH * 0.66, L.bootCenterZ + L.bootD * 0.48 + 0.007 * S);
    animGroup.add(crossV);
    crossVGeo.dispose();

    const crossHGeo = makeRoundedBox(0.034 * S, 0.011 * S, 0.008 * S, 0.002 * S, 1, 2.2);
    const crossH = makeMesh('inhaler_cross_h', crossHGeo, matCap);
    crossH.position.set(0, L.bootBotY + L.bootH * 0.66, L.bootCenterZ + L.bootD * 0.48 + 0.0075 * S);
    animGroup.add(crossH);
    crossHGeo.dispose();

    // 4. Prismatic Pressurized Aluminum Canister (`canister_pivot`)
    const canisterPivot = mountPivotAtLocal('canister_pivot', animGroup, [0, L.bootTopY, L.bootCenterZ], {
        role: 'canister_actuation',
        kind: 'prismatic_slide',
        axes: ['y'],
        slideAxis: [0, -1, 0],
        limitsMeters: { y: [-0.032 * S, 0] }
    });
    const canisterOffset = makeOffsetGroup(canisterPivot, 'canister_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

    const canGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.canisterEmbedH],
        [L.rCanister * 0.96, -L.canisterEmbedH],
        [L.rCanister, -L.canisterEmbedH + 0.010 * S],
        [L.rCanister, L.canisterExposeH - 0.014 * S],
        [L.rCanister * 0.90, L.canisterExposeH - 0.003 * S],
        [L.rCanister * 0.72, L.canisterExposeH],
        [0, L.canisterExposeH]
    ], 22));
    const canisterMesh = markNamedPart(makeMesh('canister_body', canGeo, matMetal));
    canisterOffset.add(canisterMesh);
    canGeo.dispose();

    const crimpGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCanister * 0.98, 0.012 * S],
        [L.rCanister * 1.09, 0.016 * S],
        [L.rCanister * 1.09, 0.030 * S],
        [L.rCanister * 0.98, 0.034 * S]
    ], 20));
    const crimpMesh = markNamedPart(makeMesh('canister_crimp_ring', crimpGeo, matMetal));
    canisterOffset.add(crimpMesh);
    crimpGeo.dispose();

    const thumbGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.canisterExposeH - 0.003 * S],
        [L.rCanister * 0.78, L.canisterExposeH - 0.003 * S],
        [L.rCanister * 0.80, L.canisterExposeH + 0.010 * S],
        [L.rCanister * 0.62, L.canisterExposeH + 0.012 * S],
        [L.rCanister * 0.44, L.canisterExposeH + 0.006 * S],
        [0, L.canisterExposeH + 0.005 * S]
    ], 20));
    const thumbMesh = markNamedPart(makeMesh('canister_thumb_pad', thumbGeo, matWhite));
    canisterOffset.add(thumbMesh);
    thumbGeo.dispose();

    mountSurfaceDecal('canister_label_decal', canisterMesh, matCanisterLabel, [0.068 * S, 0.056 * S], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        offsetUV: [0, 0.034 * S]
    });

    // 5. Hinged Flip-Top Mouthpiece Dust Cap (`cap_pivot`)
    const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mouthW * 0.42, 0.020 * S, 0.022 * S, 0.006 * S, 2, 2.3));
    const hingeKnuckle = markNamedPart(makeMesh('inhaler_cap_hinge', hingeKnuckleGeo, matGrip));
    hingeKnuckle.position.set(0, L.capHingeY, L.capHingeZ);
    animGroup.add(hingeKnuckle);
    hingeKnuckleGeo.dispose();

    const capPivot = mountPivotAtLocal('cap_pivot', animGroup, [0, L.capHingeY, L.capHingeZ], {
        role: 'mouthpiece_cap',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-115, 0] }
    });
    const capOffset = makeOffsetGroup(capPivot, 'cap_offset', { rot: [-capOpen * 1.85, 0, 0], pos: [0, 0, 0] });

    const capShellGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mouthW * 1.08, L.mouthH * 1.08, L.capThick, 0.012 * S, 2, 2.35));
    const capShell = markNamedPart(makeMesh('inhaler_cap_shell', capShellGeo, matCap));
    capShell.position.set(0, -L.mouthH * 0.54 - 0.004 * S, L.capThick * 0.5 + 0.004 * S);
    capOffset.add(capShell);
    capShellGeo.dispose();

    const capTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mouthW * 0.46, 0.016 * S, 0.020 * S, 0.005 * S, 2, 2.2));
    const capTab = markNamedPart(makeMesh('inhaler_cap_tab', capTabGeo, matGrip));
    capTab.position.set(0, -L.mouthH * 1.06, L.capThick * 0.85);
    capOffset.add(capTab);
    capTabGeo.dispose();

    const capRibGeo = makeRoundedBox(L.mouthW * 0.64, 0.007 * S, 0.008 * S, 0.002 * S, 1, 2.2);
    for (const [idx, ry] of [[1, -L.mouthH * 0.36], [2, -L.mouthH * 0.68]]) {
        const rib = makeMesh(`inhaler_cap_grip_${idx}`, capRibGeo, matWhite);
        rib.position.set(0, ry, L.capThick + 0.005 * S);
        capOffset.add(rib);
    }
    capRibGeo.dispose();

    // 6. Rear Dose Counter Pod (Conditional Structure) or Ergonomic Back Spine
    if (hasDoseCounter) {
        const counterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.counterW, L.counterH, L.counterD, 0.010 * S, 2, 2.35));
        const counterMesh = markNamedPart(makeMesh('inhaler_counter_housing', counterGeo, matCap));
        counterMesh.position.set(0, L.bootBotY + L.bootH * 0.56, L.bootCenterZ - L.bootD * 0.48 - L.counterD * 0.25);
        animGroup.add(counterMesh);
        counterGeo.dispose();

        const bezelGeo = makeRecessedPanel(L.counterW * 0.78, L.counterH * 0.66, 0.016 * S, 0.008 * S, 0.009 * S, 0.003 * S, { face: '-z' });
        const bezelMesh = markNamedPart(makeMesh('inhaler_counter_bezel', bezelGeo, matNozzle));
        bezelMesh.position.set(0, L.bootBotY + L.bootH * 0.54, L.bootCenterZ - L.bootD * 0.48 - L.counterD * 0.72);
        animGroup.add(bezelMesh);
        bezelGeo.dispose();

        mountSurfaceDecal('inhaler_counter_decal', counterMesh, matCounterDecal, [L.counterW * 0.62, L.counterH * 0.50], {
            face: '-z',
            surfaceOffset: 0.0045,
            offsetUV: [0, -0.004 * S]
        });

        const lensGeo = makeRoundedBox(L.counterW * 0.66, L.counterH * 0.54, 0.006 * S, 0.002 * S, 1, 2.2);
        const lensMesh = markNamedPart(makeMesh('inhaler_counter_glass', lensGeo, matGlass, false));
        lensMesh.position.set(0, L.bootBotY + L.bootH * 0.54, L.bootCenterZ - L.bootD * 0.48 - L.counterD * 0.75 - 0.008 * S);
        animGroup.add(lensMesh);
        lensGeo.dispose();

        const ledGeo = makeRoundedBox(0.026 * S, 0.010 * S, 0.010 * S, 0.004 * S, 2, 2.2);
        const ledMesh = markNamedPart(makeMesh('inhaler_status_led', ledGeo, matLed, false));
        ledMesh.position.set(0, L.bootBotY + L.bootH * 0.56 + L.counterH * 0.36, L.bootCenterZ - L.bootD * 0.48 - L.counterD * 0.68);
        animGroup.add(ledMesh);
        ledGeo.dispose();
    } else {
        const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.bootH * 0.58, 0.016 * S, 0.005 * S, 2, 2.3));
        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const spine = markNamedPart(makeMesh(`inhaler_back_spine_${side}`, spineGeo, matGrip));
            spine.position.set(sgn * 0.022 * S, L.bootBotY + L.bootH * 0.54, L.bootCenterZ - L.bootD * 0.48);
            animGroup.add(spine);
        }
        spineGeo.dispose();

        const pipGeo = makeRoundedBox(0.022 * S, 0.010 * S, 0.010 * S, 0.004 * S, 2, 2.2);
        const pipMesh = markNamedPart(makeMesh('inhaler_status_led', pipGeo, matLed, false));
        pipMesh.position.set(0, L.bootTopY - 0.018 * S, L.bootCenterZ - L.bootD * 0.48);
        animGroup.add(pipMesh);
        pipGeo.dispose();
    }

    // 7. Standard Sockets & Physics Collider
    addSocket('pickup_center', animGroup, [0, L.bootBotY + L.bootH * 0.55, L.bootCenterZ + 0.02 * S], [0, 0, 0], { provides: 'pickup' });
    addSocket('muzzle_fx', animGroup, [0, L.mouthCenterY, L.mouthFrontZ + 0.008 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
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