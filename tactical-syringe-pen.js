// Asset: tactical_syringe_pen | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Sci-Fi Tactical Med-Stim Injector
export const meta = {
    id: 'tactical_syringe_pen',
    name: 'Tactical Syringe Pen',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_stim', 'tactical_med_injector'],
    sceneTags: ['syringe', 'stim', 'injector', 'tactical', 'medical', 'scifi', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'combat_med', options: ['combat_med', 'cryo_stim', 'bio_hazard', 'stealth_ops'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.78, min: 0.35, max: 0.92, step: 0.08 },
        bodyHeight: { type: 'number', group: 'proportion', default: 0.48, min: 0.36, max: 0.60, step: 0.04 },
        hasSafetyCapAndClip: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Combat Med-Stim', values: { colorway: 'combat_med', accentColor: '', fillRatio: 0.78, bodyHeight: 0.48, hasSafetyCapAndClip: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Micro-Dose', values: { colorway: 'stealth_ops', accentColor: '', fillRatio: 0.40, bodyHeight: 0.36, hasSafetyCapAndClip: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Heavy Trauma Auto-Injector', values: { colorway: 'bio_hazard', accentColor: '', fillRatio: 0.92, bodyHeight: 0.60, hasSafetyCapAndClip: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Night-Ops Cryo Stim', values: { colorway: 'cryo_stim', accentColor: '#00E5FF', fillRatio: 0.84, bodyHeight: 0.50, hasSafetyCapAndClip: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Exposed Field Syringe', values: { colorway: 'combat_med', accentColor: '#FF3B6B', fillRatio: 0.62, bodyHeight: 0.44, hasSafetyCapAndClip: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_medkit_case', 'field_bandolier_pouch', 'combat_stim_crate', 'tactical_trauma_scanner'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['combat_med', 'cryo_stim', 'bio_hazard', 'stealth_ops'], 'combat_med');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.35, 0.92, 0.78);
    const bodyHeight = clamp(options.bodyHeight, 0.36, 0.60, 0.48);
    const hasSafetyCapAndClip = options.hasSafetyCapAndClip !== undefined ? Boolean(options.hasSafetyCapAndClip) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, fillRatio, bodyHeight, hasSafetyCapAndClip, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'loot_pickup', sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        combat_med: { body: '#424B56', rubber: '#262B33', metal: '#B8C4D0', safety: '#D9434E', serum: '#29E38C', label: 'MED-04' },
        cryo_stim: { body: '#3B4D63', rubber: '#222A36', metal: '#C4D3E0', safety: '#2F81F7', serum: '#00E5FF', label: 'CRYO-9' },
        bio_hazard: { body: '#4D4E3B', rubber: '#292922', metal: '#C9A85C', safety: '#FF9E2C', serum: '#B6FF2E', label: 'BIO-7X' },
        stealth_ops: { body: '#31363E', rubber: '#1D2026', metal: '#8894A4', safety: '#C93B4B', serum: '#FF3B6B', label: 'OPS-01' }
    };
    const pal = PALETTES[colorway] || PALETTES.combat_med;
    const serumHex = resolveHex(accentColor, pal.serum);

    const totalH = bodyHeight * S;
    const baseH = totalH * 0.115;
    const flangeY = baseH + totalH * 0.105;
    const chamberBotY = flangeY + totalH * 0.045;
    const chamberH = totalH * 0.415;
    const chamberTopY = chamberBotY + chamberH;
    const collarH = totalH * 0.135;
    const noseBotY = chamberTopY + collarH;
    const noseH = totalH * 0.095;
    const needleBotY = noseBotY + noseH - 0.008 * S;
    const needleLen = totalH * 0.135;
    const tipY = hasSafetyCapAndClip ? (noseBotY + noseH + needleLen * 1.06) : (needleBotY + needleLen);

    const L = strictLayout({
        S,
        totalH,
        baseH,
        flangeY,
        chamberBotY,
        chamberH,
        chamberTopY,
        chamberMidY: chamberBotY + chamberH * 0.5,
        collarH,
        noseBotY,
        noseH,
        needleBotY,
        needleLen,
        tipY,
        rBase: 0.068 * S,
        rStem: 0.036 * S,
        rGlass: 0.044 * S,
        rLiquid: 0.036 * S,
        rCollar: 0.055 * S,
        rNose: 0.030 * S,
        rNeedle: 0.0055 * S,
        rCap: 0.048 * S,
        plateZ: 0.056 * S,
        plateW: 0.052 * S,
        plateH: chamberH * 0.62,
        plateD: 0.014 * S
    });

    const matBody = makeMat('mat_pen_body', 'primary_surface', {
        color: pal.body, roughness: 0.62, metalness: 0.06, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matRubber = makeMat('mat_pen_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matTitanium = makeMat('mat_pen_titanium', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matSteel = makeMat('mat_pen_steel', 'metal_hardware', {
        color: '#D4DEE8', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matSafety = makeMat('mat_pen_safety', 'cloth_accent', {
        color: pal.safety, roughness: 0.44, metalness: 0.08
    });
    const matGlass = makeMat('mat_pen_glass', 'glass_clear', {
        color: '#D8F3FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
    });
    const matSerum = makeMat('mat_pen_serum', 'emissive_core', {
        color: serumHex, roughness: 0.14, metalness: 0.05,
        emissive: serumHex, emissiveIntensity: nightMode ? 1.40 : 0.38,
        dayEmissive: serumHex, dayEmissiveIntensity: 0.38,
        nightEmissive: serumHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    const decalFrontMat = makeCanvasDecal('mat_pen_decal_front', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1B2129';
        ctx.fillRect(16, 16, w - 32, h - 32);
        ctx.strokeStyle = serumHex;
        ctx.lineWidth = 10;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = pal.safety;
        ctx.fillRect(w * 0.5 - 24, 62, 48, 128);
        ctx.fillRect(w * 0.5 - 64, 102, 128, 48);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 58px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(pal.label, w * 0.5, 272, w - 72);
        ctx.fillStyle = serumHex;
        ctx.font = 'bold 40px monospace';
        ctx.fillText('STIM-50mL', w * 0.5, 336, w - 72);
        for (let i = 0; i < 5; i++) {
            const gy = 382 + i * 20;
            ctx.fillStyle = i < 4 ? serumHex : '#525964';
            ctx.fillRect(72, gy, w - 144, 10);
        }
    }, { width: 512, height: 512, roughness: 0.35, metalness: 0.08, dayEmissive: '#000000', dayEmissiveIntensity: 0, nightEmissive: serumHex, nightEmissiveIntensity: 0.45, nightUseAccent: true });

    const decalBackMat = makeCanvasDecal('mat_pen_decal_back', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1B2129';
        ctx.fillRect(16, 16, w - 32, h - 32);
        ctx.strokeStyle = '#8894A4';
        ctx.lineWidth = 8;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#FF9E2C';
        ctx.fillRect(48, 56, w - 96, 44);
        ctx.fillStyle = '#1B2129';
        ctx.font = 'bold 30px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('AUTO-INJECT', w * 0.5, 89, w - 110);
        ctx.fillStyle = '#D4DEE8';
        ctx.font = 'bold 42px monospace';
        ctx.fillText('SN-8842', w * 0.5, 182, w - 80);
        for (let i = 0; i < 8; i++) {
            const bx = 64 + i * 48;
            ctx.fillStyle = i % 2 === 0 ? '#EEF5FB' : '#7A828E';
            ctx.fillRect(bx, 232, i % 3 === 0 ? 26 : 14, 140);
        }
        ctx.fillStyle = serumHex;
        ctx.font = 'bold 34px monospace';
        ctx.fillText('MIL-SPEC', w * 0.5, 434, w - 80);
    }, { width: 512, height: 512, roughness: 0.38, metalness: 0.06 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.combat_med;
        const g = rHex(applied.accentColor, p.serum);
        if (matByName.mat_pen_body) matByName.mat_pen_body.color.set(p.body);
        if (matByName.mat_pen_rubber) matByName.mat_pen_rubber.color.set(p.rubber);
        if (matByName.mat_pen_titanium) matByName.mat_pen_titanium.color.set(p.metal);
        if (matByName.mat_pen_safety) matByName.mat_pen_safety.color.set(p.safety);
        if (matByName.mat_pen_serum) {
            matByName.mat_pen_serum.color.set(g);
            setDayEmissive(matByName.mat_pen_serum, g, 0.38);
            setNightEmissive(matByName.mat_pen_serum, g, 1.40);
        }
        if (matByName.mat_pen_decal_front) {
            setNightEmissive(matByName.mat_pen_decal_front, g, 0.45);
        }
    });

    // 1. Weighted Tactical Base & Anti-Slip Foot (y = 0)
    const rubberFootGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBase * 0.94, 0], [L.rBase, 0.010 * S],
        [L.rBase * 0.96, L.baseH * 0.46], [0, L.baseH * 0.46]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('pen_base_rubber_pad', rubberFootGeo, matRubber)));
    rubberFootGeo.dispose();

    const baseCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBase * 1.72, L.baseH * 0.72, L.rBase * 1.72, 0.012 * S, 2, 2.4));
    const baseCap = markNamedPart(makeMesh('pen_base_foot', baseCapGeo, matBody));
    baseCap.position.set(0, L.baseH * 0.68, 0);
    animGroup.add(baseCap);
    baseCapGeo.dispose();

    // 2. Prismatic Plunger Assembly & Ergonomic Finger Flanges
    const plungerPivot = mountPivotAtLocal('plunger_pivot', animGroup, [0, L.baseH, 0], {
        role: 'plunger_slide',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [0, 0.035 * S] },
        defaultOpenRatio: 0
    });
    const stemH = L.chamberBotY - L.baseH + 0.014 * S;
    const stemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.010 * S], [L.rStem * 1.12, -0.010 * S], [L.rStem * 1.12, stemH * 0.25],
        [L.rStem, stemH * 0.35], [L.rStem, stemH], [0, stemH]
    ], 16));
    plungerPivot.add(markNamedPart(makeMesh('pen_plunger_rod', stemGeo, matTitanium)));
    stemGeo.dispose();

    const wingPts = [
        [0, -0.018 * S], [0.068 * S, -0.014 * S], [0.082 * S, 0.004 * S],
        [0.072 * S, 0.022 * S], [0, 0.018 * S]
    ];
    for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
        const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, 0.032 * S, 0.005 * S, { axis: 'z', bevelSegments: 2 }));
        const wing = markNamedPart(makeMesh(`pen_finger_flange_${tag}`, wingGeo, matRubber));
        wing.position.set(sgn * (L.rStem * 0.78), L.flangeY - L.baseH, 0);
        if (sgn < 0) wing.rotation.y = Math.PI;
        plungerPivot.add(wing);
        wingGeo.dispose();
    }

    // 3. Lower & Upper Machined Chamber Collars
    const lowerCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.chamberBotY - 0.020 * S], [L.rCollar * 0.96, L.chamberBotY - 0.020 * S],
        [L.rCollar * 1.04, L.chamberBotY - 0.004 * S], [L.rCollar * 1.04, L.chamberBotY + 0.022 * S],
        [L.rCollar * 0.92, L.chamberBotY + 0.028 * S], [0, L.chamberBotY + 0.028 * S]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('pen_lower_collar', lowerCollarGeo, matTitanium)));
    lowerCollarGeo.dispose();

    // 4. Outer Glass Ampoule & Core Pivot (Opaque Glossy/Emissive Nano-Serum + Bubbles)
    const glassBotY = L.chamberBotY + 0.010 * S;
    const glassTopY = L.chamberTopY + 0.012 * S;
    const glassGeo = makeLatheProfile([
        [0, glassBotY], [L.rGlass * 0.88, glassBotY], [L.rGlass, glassBotY + 0.012 * S],
        [L.rGlass, glassTopY - 0.012 * S], [L.rGlass * 0.88, glassTopY], [0, glassTopY]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('pen_ampoule_glass', glassGeo, matGlass, false)));
    glassGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.chamberMidY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        axes: ['y'],
        limitsDeg: { y: [-180, 180] }
    });

    const liqBotWorldY = glassBotY + 0.018 * S;
    const liqMaxH = (glassTopY - 0.018 * S) - liqBotWorldY;
    const liqTopWorldY = liqBotWorldY + liqMaxH * fillRatio;
    const liqBotLocalY = liqBotWorldY - L.chamberMidY;
    const liqTopLocalY = liqTopWorldY - L.chamberMidY;

    const pistonGeo = makeLatheProfile([
        [0, liqBotLocalY - 0.012 * S], [L.rLiquid * 1.02, liqBotLocalY - 0.012 * S],
        [L.rLiquid * 1.02, liqBotLocalY + 0.002 * S], [0, liqBotLocalY + 0.002 * S]
    ], 16);
    corePivot.add(markNamedPart(makeMesh('pen_piston_seal', pistonGeo, matRubber, false)));
    pistonGeo.dispose();

    const serumGeo = makeLatheProfile([
        [0, liqBotLocalY], [L.rLiquid, liqBotLocalY],
        [L.rLiquid, liqTopLocalY - 0.005 * S], [L.rLiquid * 0.90, liqTopLocalY], [0, liqTopLocalY]
    ], 18);
    corePivot.add(markNamedPart(makeMesh('pen_nano_serum', serumGeo, matSerum, false)));
    serumGeo.dispose();

    const bubbleGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    const liqSpan = Math.max(0.02 * S, liqTopLocalY - liqBotLocalY);
    for (const [bi, bx, frac, bz, bs] of [
        [1, 0.014, 0.28, 0.010, 1.0],
        [2, -0.015, 0.52, -0.008, 0.85],
        [3, 0.006, 0.74, -0.014, 0.75],
        [4, -0.010, 0.38, 0.013, 0.90]
    ]) {
        const bub = makeMesh(`pen_serum_bubble_${bi}`, bubbleGeo, matSerum, false);
        bub.position.set(bx * S, liqBotLocalY + liqSpan * frac, bz * S);
        bub.scale.setScalar(bs);
        corePivot.add(bub);
    }
    bubbleGeo.dispose();

    // 5. Armored Sight-Cage Ribs (Staggered at 45° + 90°k, strictly clear of rGlass)
    const rCage = L.rGlass + 0.010 * S;
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const cx = Math.cos(ang) * rCage;
        const cz = Math.sin(ang) * rCage;
        const ribPts = [
            [cx * 0.96, L.chamberBotY + 0.014 * S, cz * 0.96],
            [cx, L.chamberBotY + L.chamberH * 0.25, cz],
            [cx, L.chamberBotY + L.chamberH * 0.75, cz],
            [cx * 0.96, L.chamberTopY + 0.016 * S, cz * 0.96]
        ];
        const ribGeo = makeTaperedTube(ribPts, 0.0075 * S, 10, 6, { profile: 'strap' });
        animGroup.add(makeMesh(`pen_cage_rib_${i + 1}`, ribGeo, matBody));
        ribGeo.dispose();
    }

    // 6. Front (+Z) & Back (-Z) Telemetry Armor Plates + 512px Decals
    const frontPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW, L.plateH, L.plateD, 0.004 * S, 2, 2.4));
    const frontPlate = markNamedPart(makeMesh('pen_front_plate', frontPlateGeo, matBody));
    frontPlate.position.set(0, L.chamberMidY, L.plateZ);
    animGroup.add(frontPlate);
    mountSurfaceDecal('pen_front_decal', frontPlate, decalFrontMat, [L.plateW * 0.86, L.plateH * 0.86], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const backPlate = markNamedPart(makeMesh('pen_back_plate', frontPlateGeo, matBody));
    backPlate.position.set(0, L.chamberMidY, -L.plateZ);
    animGroup.add(backPlate);
    mountSurfaceDecal('pen_back_decal', backPlate, decalBackMat, [L.plateW * 0.86, L.plateH * 0.86], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });
    frontPlateGeo.dispose();

    // 7. Upper Knurled Grip Collar, Localized Emissive Dosage Ring & Luer-Lock Nose Cone
    const upperCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.chamberTopY - 0.006 * S], [L.rCollar * 0.96, L.chamberTopY - 0.006 * S],
        [L.rCollar * 1.04, L.chamberTopY + 0.012 * S], [L.rCollar * 1.04, L.chamberTopY + L.collarH * 0.72],
        [L.rCollar * 0.92, L.noseBotY + 0.006 * S], [0, L.noseBotY + 0.006 * S]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('pen_upper_collar', upperCollarGeo, matRubber)));
    upperCollarGeo.dispose();

    const dosageRingGeo = makeLatheProfile([
        [L.rCollar * 0.98, L.chamberTopY + L.collarH * 0.74],
        [L.rCollar * 1.06, L.chamberTopY + L.collarH * 0.78],
        [L.rCollar * 1.06, L.chamberTopY + L.collarH * 0.90],
        [L.rCollar * 0.98, L.chamberTopY + L.collarH * 0.94]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('pen_dosage_ring', dosageRingGeo, matSerum, false)));
    dosageRingGeo.dispose();

    const luerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.noseBotY - 0.004 * S], [L.rCollar * 0.82, L.noseBotY - 0.004 * S],
        [L.rCollar * 0.76, L.noseBotY + L.noseH * 0.35], [L.rNose, L.noseBotY + L.noseH * 0.72],
        [L.rNose * 0.65, L.noseBotY + L.noseH], [0, L.noseBotY + L.noseH]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('pen_luer_cone', luerGeo, matTitanium)));
    luerGeo.dispose();

    // 8. Surgical Steel Needle Assembly (Always present; shrouded when hasSafetyCapAndClip = true)
    const hubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.needleBotY - 0.006 * S], [L.rNose * 0.56, L.needleBotY - 0.006 * S],
        [L.rNose * 0.48, L.needleBotY + 0.016 * S], [0, L.needleBotY + 0.016 * S]
    ], 12));
    animGroup.add(markNamedPart(makeMesh('pen_needle_hub', hubGeo, matSafety)));
    hubGeo.dispose();

    const needleGeo = makeLatheProfile([
        [0, L.needleBotY + 0.010 * S], [L.rNeedle, L.needleBotY + 0.010 * S],
        [L.rNeedle * 0.85, L.needleBotY + L.needleLen * 0.78], [0, L.needleBotY + L.needleLen]
    ], 10);
    animGroup.add(markNamedPart(makeMesh('pen_needle_tip', needleGeo, matSteel)));
    needleGeo.dispose();

    // 9. Chunky 1.5x Collar Bolts (Tertiary Hardware)
    const boltGeo = new THREE.CylinderGeometry(0.0065 * S, 0.0065 * S, 0.010 * S, 6);
    boltGeo.rotateZ(Math.PI * 0.5);
    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5;
        const bolt = makeMesh(`pen_collar_bolt_${i + 1}`, boltGeo, matSteel);
        bolt.position.set(Math.cos(a) * L.rCollar * 1.03, L.chamberBotY + 0.008 * S, Math.sin(a) * L.rCollar * 1.03);
        bolt.rotation.y = -a;
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    // 10. Structure Knob: Ventilated Tactical Safety Cap, Side Pocket Clip (+X) & Pull-Pin (-X)
    if (hasSafetyCapAndClip) {
        const capBotY = L.noseBotY + L.noseH * 0.35;
        const capTopY = L.tipY;
        const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, capBotY], [L.rCap, capBotY], [L.rCap, capBotY + (capTopY - capBotY) * 0.65],
            [L.rCap * 0.78, capTopY - 0.014 * S], [L.rCap * 0.52, capTopY], [0, capTopY]
        ], 16));
        animGroup.add(markNamedPart(makeMesh('pen_safety_shroud', capGeo, matBody)));
        capGeo.dispose();

        const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, capTopY - 0.008 * S], [L.rCap * 0.54, capTopY - 0.008 * S],
            [L.rCap * 0.42, capTopY + 0.012 * S], [0, capTopY + 0.015 * S]
        ], 14));
        animGroup.add(markNamedPart(makeMesh('pen_cap_finial', finialGeo, matSafety)));
        finialGeo.dispose();

        // Tactical Spring-Steel Pocket Clip (+X Flank)
        const clipPts = [
            [L.rCollar * 0.92, L.chamberTopY + L.collarH * 0.62, 0],
            [L.rCollar * 1.34, L.chamberTopY + L.collarH * 0.50, 0],
            [L.rCollar * 1.38, L.chamberMidY + L.chamberH * 0.12, 0],
            [L.rCollar * 1.24, L.chamberBotY + 0.018 * S, 0],
            [L.rCollar * 1.34, L.chamberBotY + 0.006 * S, 0]
        ];
        const clipGeo = bakeConvexEdgeHighlight(makeTaperedTube(clipPts, [0.008 * S, 0.008 * S, 0.007 * S, 0.007 * S, 0.009 * S], 14, 6, {
            profile: 'strap', aspect: 1.8, normalHint: [0, 0, 1]
        }));
        animGroup.add(markNamedPart(makeMesh('pen_pocket_clip', clipGeo, matSteel)));
        clipGeo.dispose();

        // Asymmetric Safety Pull-Pin & Ring (-X Flank)
        const pinStemGeo = makeRoundedBox(0.032 * S, 0.012 * S, 0.012 * S, 0.003 * S, 1, 2.2);
        const pinStem = makeMesh('pen_safety_pin_stem', pinStemGeo, matSafety);
        pinStem.position.set(-L.rCollar * 1.06, L.chamberTopY + L.collarH * 0.48, 0);
        animGroup.add(pinStem);
        pinStemGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.0045 * S, 8, 16);
        const pinRing = markNamedPart(makeMesh('pen_safety_pin_ring', ringGeo, matSafety));
        pinRing.position.set(-L.rCollar * 1.06 - 0.030 * S, L.chamberTopY + L.collarH * 0.48, 0);
        animGroup.add(pinRing);
        ringGeo.dispose();
    }

    // Standard Sockets & Analytical Collider
    addSocket('pickup_center', animGroup, [0, L.totalH * 0.48, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('tip_fx', animGroup, [0, L.tipY, 0], [0, 0, 0], { accepts: ['vfx_impact', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_syringe_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}