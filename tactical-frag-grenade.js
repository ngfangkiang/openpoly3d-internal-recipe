// Asset: tactical_frag_grenade | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center
// Articulated striker lever (lever_pivot), sliding safety pin (pin_pivot), and fuse LED (core_pivot)

export const meta = {
    id: 'tactical_frag_grenade',
    name: 'Tactical Frag Grenade',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'throwable_ordnance', 'energy_core'],
    sceneTags: ['weapon', 'grenade', 'frag', 'ordnance', 'tactical', 'military', 'scifi_trooper', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'tactical_black', 'desert_tan', 'hazard_red'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyStyle: { type: 'select', group: 'structure', default: 'pineapple', options: ['pineapple', 'baseball', 'tactical_hex'] },
        bodyHeight: { type: 'number', group: 'proportion', default: 0.24, min: 0.20, max: 0.30, step: 0.02 },
        hasRetentionClip: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Mk2 Pineapple Frag', values: { colorway: 'olive_drab', accentColor: '', bodyStyle: 'pineapple', bodyHeight: 0.24, hasRetentionClip: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'M67 Compact Orb', values: { colorway: 'desert_tan', accentColor: '', bodyStyle: 'baseball', bodyHeight: 0.20, hasRetentionClip: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Siege Frag', values: { colorway: 'tactical_black', accentColor: '', bodyStyle: 'pineapple', bodyHeight: 0.30, hasRetentionClip: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Armed Night Fuse', values: { colorway: 'tactical_black', accentColor: '#FF3B6B', bodyStyle: 'tactical_hex', bodyHeight: 0.26, hasRetentionClip: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Hex Riot Frag', values: { colorway: 'hazard_red', accentColor: '#FF9E2C', bodyStyle: 'tactical_hex', bodyHeight: 0.22, hasRetentionClip: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_smoke_canister', 'combat_flashbang_grenade', 'tactical_ammo_crate', 'compact_combat_knife'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, makeLatheProfile, makeRoundedBox,
        makeBeveledExtrude, makeRecessedPanel, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'tactical_black', 'desert_tan', 'hazard_red'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyStyle = pick(options.bodyStyle, ['pineapple', 'baseball', 'tactical_hex'], 'pineapple');
    const bodyHeight = clamp(options.bodyHeight, 0.20, 0.30, 0.24);
    const hasRetentionClip = options.hasRetentionClip !== undefined ? Boolean(options.hasRetentionClip) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyStyle, bodyHeight, hasRetentionClip, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'rare' });

    const PALETTES = {
        olive_drab: { body: '#495C42', collar: '#6E7884', lever: '#3D483A', brass: '#D4A24C', rubber: '#2B3036', stripe: '#E4B43C', glow: '#FF9E2C' },
        tactical_black: { body: '#363C44', collar: '#8C96A4', lever: '#282E36', brass: '#D4A24C', rubber: '#1F2329', stripe: '#E04848', glow: '#00E5FF' },
        desert_tan: { body: '#B59B72', collar: '#7D7466', lever: '#5E5343', brass: '#D4A24C', rubber: '#3A342C', stripe: '#D95D39', glow: '#FF9E2C' },
        hazard_red: { body: '#B83A3A', collar: '#86909C', lever: '#323840', brass: '#E2B452', rubber: '#262A30', stripe: '#F4C948', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const glowHex = resolveHex(accentColor, pal.glow);

    const halfBodyH = bodyHeight * 0.5 * S;
    const neckBotY = halfBodyH - 0.012 * S;
    const neckTopY = neckBotY + 0.036 * S;
    const fuzeBotY = neckTopY - 0.006 * S;
    const fuzeH = 0.064 * S;
    const fuzeTopY = fuzeBotY + fuzeH;

    const L = strictLayout({
        S,
        bodyH: bodyHeight * S,
        halfBodyH,
        rBody: (bodyStyle === 'baseball' ? 0.098 : 0.092) * S,
        rPlug: 0.044 * S,
        rNeck: 0.045 * S,
        rFuze: 0.036 * S,
        neckBotY,
        neckTopY,
        fuzeBotY,
        fuzeH,
        fuzeMidY: fuzeBotY + fuzeH * 0.52,
        fuzeTopY,
        rRing: 0.036 * S
    });

    const evalBodyR = (yVal) => {
        const u = clamp(yVal / L.halfBodyH, -1, 1, 0);
        return L.rBody * Math.pow(Math.max(0.14, 1 - 0.72 * u * u), 0.54);
    };

    const matBody = makeMat('mat_frag_body', 'primary_surface', {
        color: pal.body, roughness: 0.56, metalness: 0.24, hdrMetalness: 0.44,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matCollar = makeMat('mat_frag_collar', 'metal_hardware', {
        color: pal.collar, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matLever = makeMat('mat_frag_lever', 'secondary_trim', {
        color: pal.lever, roughness: 0.34, metalness: 0.48, hdrMetalness: 0.80
    });
    const matBrass = makeMat('mat_frag_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_frag_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matStripe = makeMat('mat_frag_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.72, metalness: 0.04
    });
    const matCore = makeMat('mat_frag_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_frag_body) matByName.mat_frag_body.color.set(p.body);
        if (matByName.mat_frag_collar) matByName.mat_frag_collar.color.set(p.collar);
        if (matByName.mat_frag_lever) matByName.mat_frag_lever.color.set(p.lever);
        if (matByName.mat_frag_brass) matByName.mat_frag_brass.color.set(p.brass);
        if (matByName.mat_frag_rubber) matByName.mat_frag_rubber.color.set(p.rubber);
        if (matByName.mat_frag_stripe) matByName.mat_frag_stripe.color.set(p.stripe);
        if (matByName.mat_frag_core) {
            matByName.mat_frag_core.color.set(g);
            setDayEmissive(matByName.mat_frag_core, g, 0.32);
            setNightEmissive(matByName.mat_frag_core, g, 1.45);
        }
    });

    // 1. Primary Ovoid Cast-Iron Body Shell
    const bodyPairs = [[0, -L.halfBodyH]];
    const bodySteps = 12;
    for (let i = 0; i <= bodySteps; i++) {
        const t = i / bodySteps;
        const y = -L.halfBodyH + t * L.bodyH;
        bodyPairs.push([evalBodyR(y), y]);
    }
    bodyPairs.push([0, L.halfBodyH]);
    const bodyGeo = bakeConvexEdgeHighlight(makeLatheProfile(bodyPairs, 20), 0.10);
    const bodyMesh = markNamedPart(makeMesh('grenade_body_shell', bodyGeo, matBody));
    animGroup.add(bodyMesh);
    bodyGeo.dispose();

    // Bottom Base Plug & Recessed Screw Slot
    const plugGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.halfBodyH - 0.016 * S],
        [L.rPlug * 0.86, -L.halfBodyH - 0.016 * S],
        [L.rPlug, -L.halfBodyH - 0.008 * S],
        [L.rPlug * 1.04, -L.halfBodyH + 0.006 * S],
        [0, -L.halfBodyH + 0.006 * S]
    ], 16), 0.12);
    animGroup.add(markNamedPart(makeMesh('grenade_base_plug', plugGeo, matCollar)));
    plugGeo.dispose();

    const baseRecessGeo = makeRecessedPanel(L.rPlug * 1.15, 0.012 * S, L.rPlug * 1.15, 0.008 * S, 0.006 * S, 0.003 * S, { upAxis: '-y' });
    const baseRecess = makeMesh('grenade_base_screw_recess', baseRecessGeo, matRubber);
    baseRecess.position.set(0, -L.halfBodyH - 0.014 * S, 0);
    animGroup.add(baseRecess);
    baseRecessGeo.dispose();

    // Upper Hazard Band & Lower Rubberized Grip Band
    const yBandTop = L.halfBodyH * 0.72;
    const rBandTop = evalBodyR(yBandTop) + 0.004 * S;
    const topBandGeo = makeLatheProfile([
        [rBandTop - 0.008 * S, yBandTop - 0.013 * S],
        [rBandTop + 0.003 * S, yBandTop - 0.010 * S],
        [rBandTop + 0.001 * S, yBandTop + 0.010 * S],
        [rBandTop - 0.010 * S, yBandTop + 0.013 * S]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('grenade_upper_hazard_band', topBandGeo, matStripe)));
    topBandGeo.dispose();

    const yBandBot = -L.halfBodyH * 0.72;
    const rBandBot = evalBodyR(yBandBot) + 0.004 * S;
    const botBandGeo = makeLatheProfile([
        [rBandBot - 0.010 * S, yBandBot - 0.013 * S],
        [rBandBot + 0.002 * S, yBandBot - 0.009 * S],
        [rBandBot + 0.004 * S, yBandBot + 0.009 * S],
        [rBandBot - 0.008 * S, yBandBot + 0.013 * S]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('grenade_lower_grip_band', botBandGeo, matRubber)));
    botBandGeo.dispose();

    // 2. Structure Variant Geometry (pineapple | baseball | tactical_hex)
    if (bodyStyle === 'pineapple') {
        const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.036 * S, 0.026 * S, 0.008 * S, 2, 2.35), 0.14);
        const rows = [
            { y: -L.halfBodyH * 0.42, phase: 0, tilt: 0.24 },
            { y: 0, phase: Math.PI / 8, tilt: 0 },
            { y: L.halfBodyH * 0.42, phase: 0, tilt: -0.24 }
        ];
        rows.forEach((row, ri) => {
            const rRow = evalBodyR(row.y);
            for (let i = 0; i < 8; i++) {
                const ang = (i / 8) * Math.PI * 2 + row.phase;
                const lug = makeMesh(`grenade_frag_lug_${ri + 1}_${i + 1}`, lugGeo, matBody);
                lug.position.set(Math.sin(ang) * (rRow - 0.002 * S), row.y, Math.cos(ang) * (rRow - 0.002 * S));
                lug.rotation.order = 'YXZ';
                lug.rotation.set(row.tilt, ang, 0);
                animGroup.add(lug);
            }
        });
        lugGeo.dispose();
    } else if (bodyStyle === 'baseball') {
        const seamGeo = makeLatheProfile([
            [L.rBody - 0.006 * S, -0.010 * S],
            [L.rBody + 0.008 * S, -0.005 * S],
            [L.rBody + 0.008 * S, 0.005 * S],
            [L.rBody - 0.006 * S, 0.010 * S]
        ], 20);
        animGroup.add(markNamedPart(makeMesh('grenade_equator_weld_seam', seamGeo, matLever)));
        seamGeo.dispose();

        const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.056 * S, 0.016 * S, 0.006 * S, 2, 2.4), 0.10);
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
            const pad = makeMesh(`grenade_grip_pad_${i + 1}`, padGeo, matRubber);
            pad.position.set(Math.sin(ang) * (L.rBody - 0.002 * S), 0, Math.cos(ang) * (L.rBody - 0.002 * S));
            pad.rotation.y = ang;
            animGroup.add(pad);
        }
        padGeo.dispose();
    } else {
        const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, L.bodyH * 0.64, 0.022 * S, 0.006 * S, 2, 2.5), 0.14);
        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
            const rib = makeMesh(`grenade_hex_rib_${i + 1}`, ribGeo, matLever);
            rib.position.set(Math.sin(ang) * (L.rBody - 0.004 * S), 0, Math.cos(ang) * (L.rBody - 0.004 * S));
            rib.rotation.y = ang;
            animGroup.add(rib);
        }
        ribGeo.dispose();

        const ventGeo = makeRecessedPanel(0.036 * S, 0.054 * S, 0.018 * S, 0.006 * S, 0.008 * S, 0.003 * S);
        for (const [vi, ang] of [[1, Math.PI * 0.33], [2, -Math.PI * 0.33], [3, Math.PI]]) {
            const vent = makeMesh(`grenade_hex_vent_${vi}`, ventGeo, matCollar);
            vent.position.set(Math.sin(ang) * (L.rBody - 0.002 * S), 0, Math.cos(ang) * (L.rBody - 0.002 * S));
            vent.rotation.y = ang;
            animGroup.add(vent);
        }
        ventGeo.dispose();
    }

    // Front Tactical Stencil Badge (+Z) & Rear Inspection Plate (-Z)
    const frontBadgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.032 * S, 0.016 * S, 0.005 * S, 2, 2.5), 0.10);
    const frontBadge = markNamedPart(makeMesh('grenade_front_badge', frontBadgeGeo, matLever));
    frontBadge.position.set(0, L.halfBodyH * 0.72, evalBodyR(L.halfBodyH * 0.72) + 0.004 * S);
    frontBadge.rotation.x = -0.32;
    animGroup.add(frontBadge);
    frontBadgeGeo.dispose();

    const stencilMat = makeCanvasDecal('mat_frag_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#24292E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.fillRect(0, 0, w, h * 0.22);
        ctx2d.fillRect(0, h * 0.78, w, h * 0.22);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 54px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('M67 FRAG', w * 0.5, h * 0.52, w * 0.86);
    }, { width: 256, height: 128, roughness: 0.38, metalness: 0.18, transparent: false });
    mountSurfaceDecal('grenade_front_stencil', frontBadge, stencilMat, [0.052 * S, 0.024 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearPlateGeo = makeRecessedPanel(0.052 * S, 0.036 * S, 0.018 * S, 0.006 * S, 0.007 * S, 0.003 * S, { upAxis: '-z' });
    const rearPlate = markNamedPart(makeMesh('grenade_rear_plate', rearPlateGeo, matCollar));
    rearPlate.position.set(0, L.halfBodyH * 0.68, -(evalBodyR(L.halfBodyH * 0.68) + 0.003 * S));
    rearPlate.rotation.x = 0.28;
    animGroup.add(rearPlate);
    rearPlateGeo.dispose();

    // 3. Neck Bushing & Fuze Head Assembly
    const hexPts = [];
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        hexPts.push([Math.cos(a) * L.rNeck * 1.12, Math.sin(a) * L.rNeck * 1.12]);
    }
    const neckGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, 0.032 * S, 0.006 * S, { axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const neckMesh = markNamedPart(makeMesh('grenade_neck_collar', neckGeo, matCollar));
    neckMesh.position.set(0, L.neckBotY + 0.016 * S, 0);
    animGroup.add(neckMesh);
    neckGeo.dispose();

    const neckRingGeo = makeLatheProfile([
        [L.rFuze * 0.92, L.neckTopY - 0.006 * S],
        [L.rNeck * 1.06, L.neckTopY - 0.002 * S],
        [L.rNeck * 1.06, L.neckTopY + 0.008 * S],
        [L.rFuze * 0.92, L.neckTopY + 0.010 * S]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('grenade_neck_ring', neckRingGeo, matBrass)));
    neckRingGeo.dispose();

    const fuzeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.fuzeBotY],
        [L.rFuze, L.fuzeBotY],
        [L.rFuze * 1.06, L.fuzeBotY + L.fuzeH * 0.45],
        [L.rFuze * 1.04, L.fuzeTopY - 0.010 * S],
        [L.rFuze * 0.84, L.fuzeTopY],
        [0, L.fuzeTopY]
    ], 16), 0.12);
    animGroup.add(markNamedPart(makeMesh('grenade_fuze_head', fuzeGeo, matCollar)));
    fuzeGeo.dispose();

    const fuzeCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rFuze * 1.45, 0.020 * S, L.rFuze * 1.45, 0.006 * S, 2, 2.5), 0.12);
    const fuzeCap = markNamedPart(makeMesh('grenade_fuze_cap', fuzeCapGeo, matLever));
    fuzeCap.position.set(0, L.fuzeTopY + 0.006 * S, 0);
    animGroup.add(fuzeCap);
    fuzeCapGeo.dispose();

    // Side Hinge Bracket & Brass Rivet Axle (-X Side)
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.036 * S, 0.044 * S, 0.007 * S, 2, 2.4), 0.12);
    const bracket = markNamedPart(makeMesh('grenade_hinge_bracket', bracketGeo, matCollar));
    bracket.position.set(-L.rFuze * 0.95, L.fuzeMidY, 0);
    animGroup.add(bracket);
    bracketGeo.dispose();

    const hingePinGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.056 * S, 8);
    hingePinGeo.rotateX(Math.PI * 0.5);
    const hingePin = makeMesh('grenade_hinge_pin', hingePinGeo, matBrass);
    hingePin.position.set(-L.rFuze - 0.008 * S, L.fuzeMidY, 0);
    animGroup.add(hingePin);
    hingePinGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (const sz of [-1, 1]) {
        const riv = makeMesh(`grenade_hinge_cap_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        riv.position.set(-L.rFuze - 0.008 * S, L.fuzeMidY, sz * 0.028 * S);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    // 4. Articulated Striker Lever / Spoon (lever_pivot, Zeroed Rest Pose)
    const leverPivotX = -L.rFuze - 0.008 * S;
    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [leverPivotX, L.fuzeMidY, 0], {
        role: 'striker_lever', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-52, 0] }
    }));
    const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

    const leverDrop = L.fuzeMidY + L.halfBodyH * 0.52;
    const leverInnerX = -(L.rBody + 0.020 * S) - leverPivotX;
    const leverOuterX = leverInnerX - 0.016 * S;
    const leverPts = [
        [0.016 * S, 0.022 * S],
        [-0.016 * S, 0.024 * S],
        [leverOuterX + 0.012 * S, -0.018 * S],
        [leverOuterX, -L.fuzeMidY + 0.020 * S],
        [leverOuterX + 0.004 * S, -leverDrop + 0.022 * S],
        [leverOuterX - 0.014 * S, -leverDrop - 0.006 * S],
        [leverInnerX - 0.004 * S, -leverDrop - 0.010 * S],
        [leverInnerX + 0.004 * S, -leverDrop + 0.024 * S],
        [leverInnerX, -L.fuzeMidY + 0.020 * S],
        [leverInnerX + 0.014 * S, -0.012 * S],
        [0.008 * S, 0.008 * S]
    ];
    const leverGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leverPts, 0.036 * S, 0.004 * S, {
        axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2
    }), 0.14);
    leverOffset.add(markNamedPart(makeMesh('grenade_striker_lever', leverGeo, matLever)));
    leverGeo.dispose();

    const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, leverDrop * 0.72, 0.016 * S, 0.003 * S, 2, 2.4), 0.12);
    const spine = makeMesh('grenade_lever_spine', spineGeo, matCollar);
    spine.position.set(leverOuterX - 0.003 * S, -leverDrop * 0.50, 0);
    leverOffset.add(spine);
    spineGeo.dispose();

    const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.016 * S, 0.042 * S, 0.005 * S, 2, 2.4), 0.12);
    const tab = makeMesh('grenade_lever_tab', tabGeo, matBrass);
    tab.position.set(leverOuterX - 0.008 * S, -leverDrop - 0.004 * S, 0);
    leverOffset.add(tab);
    tabGeo.dispose();

    // 5. Articulated Safety Pin & Pull Ring (pin_pivot, Prismatic Slide +X)
    const pinPivot = markNamedPart(mountPivotAtLocal('pin_pivot', animGroup, [L.rFuze + 0.004 * S, L.fuzeMidY - 0.004 * S, 0], {
        role: 'safety_pin', kind: 'prismatic_slide', axes: ['x'],
        slideAxis: [1, 0, 0], limitsMeters: { x: [0, 0.09 * S] }, defaultOpenRatio: 0
    }));
    const pinOffset = makeOffsetGroup(pinPivot, 'pin_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

    const pinShaftLen = L.rFuze * 2.25;
    const pinShaftGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, pinShaftLen, 8);
    pinShaftGeo.rotateZ(Math.PI * 0.5);
    const pinShaft = makeMesh('grenade_pin_shaft', pinShaftGeo, matBrass);
    pinShaft.position.set(-pinShaftLen * 0.42, 0, 0);
    pinOffset.add(pinShaft);
    pinShaftGeo.dispose();

    const pinEyeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.018 * S, 0.018 * S, 0.005 * S, 2, 2.4), 0.12);
    const pinEye = makeMesh('grenade_pin_eye', pinEyeGeo, matBrass);
    pinEye.position.set(0.010 * S, 0, 0);
    pinOffset.add(pinEye);
    pinEyeGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(L.rRing, 0.0075 * S, 8, 18);
    const pullRing = markNamedPart(makeMesh('grenade_pull_ring', ringGeo, matBrass));
    pullRing.position.set(0.016 * S + L.rRing, -0.005 * S, 0);
    pullRing.rotation.x = 0.24;
    pinOffset.add(pullRing);
    ringGeo.dispose();

    const prongGeo = new THREE.CylinderGeometry(0.004 * S, 0.003 * S, 0.022 * S, 6);
    for (const [pi, sy] of [[1, 1], [2, -1]]) {
        const prong = makeMesh(`grenade_pin_prong_${pi}`, prongGeo, matBrass);
        prong.position.set(-pinShaftLen * 0.92, sy * 0.007 * S, 0);
        prong.rotation.z = sy * 0.55;
        pinOffset.add(prong);
    }
    prongGeo.dispose();

    // 6. Optional Safety Retention Clip & Tactical Strap
    if (hasRetentionClip) {
        const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.026 * S, 0.052 * S, 0.006 * S, 2, 2.4), 0.14);
        const clip = markNamedPart(makeMesh('grenade_retention_clip', clipGeo, matBrass));
        clip.position.set(leverPivotX + leverOuterX + 0.006 * S, L.neckBotY - 0.010 * S, 0);
        animGroup.add(clip);
        clipGeo.dispose();

        const strapPts = [];
        const yStrap = L.neckBotY - 0.010 * S;
        const rStrap = evalBodyR(yStrap) + 0.008 * S;
        for (let i = 0; i <= 14; i++) {
            const a = -Math.PI * 0.5 + (i / 14) * Math.PI * 2;
            strapPts.push([Math.sin(a) * rStrap, yStrap, Math.cos(a) * rStrap]);
        }
        const strapGeo = makeTaperedTube(strapPts, 0.0065 * S, 16, 6, { profile: 'strap', closed: true });
        animGroup.add(markNamedPart(makeMesh('grenade_retention_strap', strapGeo, matRubber)));
        strapGeo.dispose();

        const clipRivGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
        for (const sz of [-1, 1]) {
            const cr = makeMesh(`grenade_clip_rivet_${sz > 0 ? 'f' : 'b'}`, clipRivGeo, matCollar);
            cr.position.set(leverPivotX + leverOuterX + 0.004 * S, L.neckBotY - 0.010 * S, sz * 0.024 * S);
            animGroup.add(cr);
        }
        clipRivGeo.dispose();
    }

    // 7. Localized Tactical Fuse LED Core (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.fuzeMidY, L.rFuze + 0.004 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 0, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const bezelGeo = new THREE.TorusGeometry(0.013 * S, 0.0038 * S, 8, 14);
    corePivot.add(makeMesh('grenade_core_bezel', bezelGeo, matBrass));
    bezelGeo.dispose();

    const ledGeo = new THREE.SphereGeometry(0.0105 * S, 10, 8);
    ledGeo.scale(1, 1, 0.55);
    corePivot.add(makeMesh('grenade_core_led', ledGeo, matCore, false));
    ledGeo.dispose();

    // 8. Standard Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('tip_fx', animGroup, [0, L.fuzeTopY + 0.022 * S, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_grenade_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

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