// Asset: iron_scimitar | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi forged iron scimitar with sweeping yelman blade, S-curved guard, optional knuckle-bow & skinned tassel.

export const meta = {
    id: 'iron_scimitar',
    name: 'Iron Scimitar',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'scimitar', 'iron', 'desert', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.82, min: 0.66, max: 0.98, step: 0.08 },
        bladeCurve: { type: 'number', group: 'proportion', default: 0.14, min: 0.08, max: 0.22, step: 0.02 },
        attachmentStyle: { type: 'select', group: 'structure', default: 'full_ornate', options: ['minimal', 'tassel_only', 'knuckle_bow', 'full_ornate'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Forged Iron Scimitar', values: { rarity: 'rare', accentColor: '', bladeLength: 0.82, bladeCurve: 0.14, attachmentStyle: 'full_ornate', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Cutlass', values: { rarity: 'common', accentColor: '', bladeLength: 0.66, bladeCurve: 0.08, attachmentStyle: 'minimal', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Sultan Great Scimitar', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.98, bladeCurve: 0.22, attachmentStyle: 'full_ornate', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Djinn Blade', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.86, bladeCurve: 0.16, attachmentStyle: 'tassel_only', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Corsair Sabre', values: { rarity: 'legendary', accentColor: '#FF9E2C', bladeLength: 0.78, bladeCurve: 0.20, attachmentStyle: 'knuckle_bow', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_vinyl_ranger', 'brass_round_buckler', 'desert_nomad_turban', 'ornate_scimitar_sheath'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeTaperedTube, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.66, 0.98, 0.82);
    const bladeCurve = clamp(options.bladeCurve, 0.08, 0.22, 0.14);
    const attachmentStyle = pick(options.attachmentStyle, ['minimal', 'tassel_only', 'knuckle_bow', 'full_ornate'], 'full_ornate');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    const hasKnuckleGuard = attachmentStyle === 'knuckle_bow' || attachmentStyle === 'full_ornate';
    const hasPommelTassel = attachmentStyle === 'tassel_only' || attachmentStyle === 'full_ornate';

    setAppliedOptions({ rarity, accentColor, bladeLength, bladeCurve, attachmentStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        common: { blade: '#8D97A5', edge: '#BCC6D4', guard: '#6D7684', core: '#323842', grip: '#4E3524', tassel: '#8C4A32', glow: '#E69F45' },
        rare: { blade: '#A6B3C2', edge: '#D2DCE8', guard: '#C49642', core: '#343B46', grip: '#5A3A22', tassel: '#C93B4B', glow: '#FF9E2C' },
        epic: { blade: '#9BA8BC', edge: '#CFD9EC', guard: '#6D5894', core: '#282C38', grip: '#3C2A3E', tassel: '#2F6FD6', glow: '#00E5FF' },
        legendary: { blade: '#C6D2E0', edge: '#EDF3FA', guard: '#D9A74A', core: '#2E343E', grip: '#5C3820', tassel: '#C93B4B', glow: '#FFB830' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.235 * S,
        rGrip: 0.024 * S,
        guardW: 0.295 * S,
        guardThickX: 0.064 * S,
        bladeLen: bladeLength * S,
        curveZ: bladeCurve * S,
        bladeThickX: 0.044 * S,
        hasKnuckleGuard: hasKnuckleGuard ? 1 : 0,
        hasPommelTassel: hasPommelTassel ? 1 : 0
    });

    const matBlade = makeMat('mat_scim_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90,
        weathering: roleProfile.weatheringPreset
    });
    const matEdge = makeMat('mat_scim_edge', 'metal_hardware', {
        color: pal.edge, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94
    });
    const matGuard = makeMat('mat_scim_guard', 'metal_hardware', {
        color: pal.guard, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matCore = makeMat('mat_scim_core', 'metal_hardware', {
        color: pal.core, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.80
    });
    const matGrip = makeMat('mat_scim_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_scim_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_scim_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_scim_blade) matByName.mat_scim_blade.color.set(p.blade);
        if (matByName.mat_scim_edge) matByName.mat_scim_edge.color.set(p.edge);
        if (matByName.mat_scim_guard) matByName.mat_scim_guard.color.set(p.guard);
        if (matByName.mat_scim_core) matByName.mat_scim_core.color.set(p.core);
        if (matByName.mat_scim_grip) matByName.mat_scim_grip.color.set(p.grip);
        if (matByName.mat_scim_tassel) matByName.mat_scim_tassel.color.set(p.tassel);
        if (matByName.mat_scim_gem) {
            matByName.mat_scim_gem.color.set(g);
            setDayEmissive(matByName.mat_scim_gem, g, 0.30);
            setNightEmissive(matByName.mat_scim_gem, g, 1.45);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const pommelFerruleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.032 * S, 0.062 * S, 0.010 * S, 2, 2.4));
    const pommelFerrule = markNamedPart(makeMesh('weapon_pommel_ferrule', pommelFerruleGeo, matCore));
    pommelFerrule.position.set(0, gripRes.pommelBottomY + 0.018 * S, 0.004 * S);
    animGroup.add(pommelFerrule);
    pommelFerruleGeo.dispose();

    const pommelHookGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.032 * S, 0.014 * S],
        [0.034 * S, 0.016 * S],
        [0.072 * S, -0.018 * S],
        [0.066 * S, -0.052 * S],
        [0.022 * S, -0.064 * S],
        [-0.024 * S, -0.044 * S],
        [-0.038 * S, -0.016 * S]
    ], 0.050 * S, 0.009 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const pommelHook = markNamedPart(makeMesh('weapon_pommel_hook', pommelHookGeo, matGuard));
    pommelHook.position.set(0, gripRes.pommelBottomY + 0.002 * S, 0);
    animGroup.add(pommelHook);
    pommelHookGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const pRiv = makeMesh(`weapon_pommel_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matEdge);
        pRiv.position.set(sx * 0.026 * S, gripRes.pommelBottomY - 0.026 * S, 0.034 * S);
        animGroup.add(pRiv);
    }

    const guardY = gripRes.topY + 0.024 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, -0.038 * S],
        [-hw * 0.72, -0.048 * S],
        [-hw * 0.34, -0.026 * S],
        [0, -0.034 * S],
        [hw * 0.36, -0.020 * S],
        [hw * 0.76, 0.016 * S],
        [hw, 0.052 * S],
        [hw * 0.84, 0.066 * S],
        [hw * 0.44, 0.030 * S],
        [0, 0.038 * S],
        [-hw * 0.42, 0.022 * S],
        [-hw * 0.82, -0.010 * S]
    ], L.guardThickX, 0.011 * S, { axis: 'x', cornerRadius: 0.011 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('weapon_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.76, 0.046 * S, 0.044 * S, 0.012 * S, 2, 2.5));
    const finialF = makeMesh('guard_finial_f', finialGeo, matCore);
    finialF.position.set(0, guardY + 0.054 * S, hw * 0.92);
    animGroup.add(finialF);
    const finialB = makeMesh('guard_finial_b', finialGeo, matCore);
    finialB.position.set(0, guardY - 0.028 * S, -hw * 0.92);
    animGroup.add(finialB);
    finialGeo.dispose();

    for (const sx of [-1, 1]) {
        const rivF = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_f`, rivetGeo, matEdge);
        rivF.position.set(sx * (L.guardThickX * 0.50), guardY + 0.014 * S, hw * 0.56);
        animGroup.add(rivF);
        const rivB = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_b`, rivetGeo, matEdge);
        rivB.position.set(sx * (L.guardThickX * 0.50), guardY - 0.012 * S, -hw * 0.56);
        animGroup.add(rivB);
    }

    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.80, 0.106 * S, 0.132 * S, 0.013 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('weapon_ricasso_core', ricassoGeo, matCore));
    ricasso.position.set(0, guardY + 0.068 * S, 0.008 * S);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const collarBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.88, 0.022 * S, 0.146 * S, 0.008 * S, 2, 2.4));
    const collarBot = makeMesh('ricasso_collar_bot', collarBotGeo, matGuard);
    collarBot.position.set(0, guardY + 0.026 * S, 0.008 * S);
    animGroup.add(collarBot);
    collarBotGeo.dispose();

    const collarTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.86, 0.020 * S, 0.138 * S, 0.007 * S, 2, 2.4));
    const collarTop = makeMesh('ricasso_collar_top', collarTopGeo, matGuard);
    collarTop.position.set(0, guardY + 0.114 * S, 0.006 * S);
    animGroup.add(collarTop);
    collarTopGeo.dispose();

    const langetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.032 * S, -0.018 * S],
        [0.032 * S, -0.018 * S],
        [0.024 * S, 0.022 * S],
        [0, 0.034 * S],
        [-0.024 * S, 0.022 * S]
    ], 0.014 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.12);
    for (const sx of [-1, 1]) {
        const langet = makeMesh(`guard_langet_${sx > 0 ? 'l' : 'r'}`, langetGeo, matGuard);
        langet.position.set(sx * (L.guardThickX * 0.46), guardY + 0.014 * S, 0.008 * S);
        animGroup.add(langet);
    }
    langetGeo.dispose();

    const crestMat = makeCanvasDecal('mat_scim_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.48, h * 0.50, w * 0.28, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = pal.core;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.58, h * 0.46, w * 0.22, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = pal.guard;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.66, h * 0.34);
        ctx2d.lineTo(w * 0.72, h * 0.46);
        ctx2d.lineTo(w * 0.66, h * 0.58);
        ctx2d.lineTo(w * 0.60, h * 0.46);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.32 });
    mountSurfaceDecal('weapon_ricasso_crest', ricasso, crestMat, [0.068 * S, 0.056 * S], {
        face: '+x', offsetUV: [0, 0.012 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('weapon_ricasso_crest_back', ricasso, crestMat, [0.068 * S, 0.056 * S], {
        face: '-x', offsetUV: [0, 0.012 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.062 * S, 0.062 * S, 0.012 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`core_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matCore);
        bezel.position.set(sx * (L.guardThickX * 0.48), guardY + 0.004 * S, 0);
        animGroup.add(bezel);
    }
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.004 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)));
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const evalCenterZ = (t) => -L.curveZ * Math.pow(t, 1.65);
    const evalHalfEdge = (t) => {
        const yelman = Math.exp(-Math.pow((t - 0.72) / 0.20, 2)) * 0.036 * S;
        const taper = t > 0.78 ? Math.max(0.0, 1 - Math.pow((t - 0.78) / 0.22, 1.45)) : 1.0;
        return (0.062 * S + yelman) * taper;
    };
    const evalHalfSpine = (t) => {
        const swell = Math.exp(-Math.pow((t - 0.68) / 0.24, 2)) * 0.014 * S;
        const taper = t > 0.80 ? Math.max(0.0, 1 - Math.pow((t - 0.80) / 0.20, 1.35)) : 1.0;
        return (0.046 * S + swell) * taper;
    };

    const steps = 10;
    const bladePts = [];
    for (let i = 0; i < steps; i++) {
        const t = i / steps;
        bladePts.push([evalCenterZ(t) + evalHalfEdge(t), t * L.bladeLen]);
    }
    const tipZ = evalCenterZ(1.0) - 0.010 * S;
    bladePts.push([tipZ, L.bladeLen]);
    for (let i = steps - 1; i >= 0; i--) {
        const t = i / steps;
        bladePts.push([evalCenterZ(t) - evalHalfSpine(t), t * L.bladeLen]);
    }

    const bladeBaseY = guardY + 0.092 * S;
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.bladeThickX, 0.010 * S, {
        axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.16);
    const bladeMesh = markNamedPart(makeMesh('weapon_blade_body', bladeGeo, matBlade));
    bladeMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const bevelPts = [];
    for (let i = 1; i < steps; i++) {
        const t = i / steps;
        bevelPts.push([evalCenterZ(t) + evalHalfEdge(t) + 0.010 * S, t * L.bladeLen]);
    }
    bevelPts.push([tipZ + 0.004 * S, L.bladeLen + 0.008 * S]);
    for (let i = steps - 1; i >= 1; i--) {
        const t = i / steps;
        bevelPts.push([evalCenterZ(t) + evalHalfEdge(t) * 0.42, t * L.bladeLen]);
    }
    const bevelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bevelPts, L.bladeThickX * 0.56, 0.005 * S, {
        axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
    }), 0.18);
    const bevelMesh = markNamedPart(makeMesh('weapon_blade_bevel', bevelGeo, matEdge));
    bevelMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(bevelMesh);
    bevelGeo.dispose();

    const spinePts = [];
    for (let i = 0; i <= 5; i++) {
        const t = (i / 5) * 0.52;
        spinePts.push([0, bladeBaseY + t * L.bladeLen, evalCenterZ(t) - evalHalfSpine(t) - 0.002 * S]);
    }
    const spineGeo = bakeConvexEdgeHighlight(makeTaperedTube(spinePts, [0.016 * S, 0.015 * S, 0.013 * S, 0.011 * S, 0.008 * S, 0.005 * S], 12, 8, {
        profile: 'd_trim', normalHint: [0, 0, -1]
    }), 0.12);
    animGroup.add(markNamedPart(makeMesh('weapon_spine_rib', spineGeo, matCore)));
    spineGeo.dispose();

    for (const sx of [-1, 1]) {
        const fullerPts = [];
        for (let i = 0; i <= 6; i++) {
            const t = 0.08 + (i / 6) * 0.62;
            fullerPts.push([sx * (L.bladeThickX * 0.50 + 0.002 * S), bladeBaseY + t * L.bladeLen, evalCenterZ(t) - 0.008 * S]);
        }
        const fullerGeo = makeTaperedTube(fullerPts, [0.006 * S, 0.008 * S, 0.008 * S, 0.007 * S, 0.006 * S, 0.005 * S, 0.003 * S], 12, 6, {
            profile: 'round'
        });
        animGroup.add(makeMesh(`weapon_fuller_${sx > 0 ? 'l' : 'r'}`, fullerGeo, matCore));
        fullerGeo.dispose();

        const studMat = roleProfile.enableEnergyCore ? matGem : matGuard;
        const studGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.022 * S, 0.018 * S, 0.003 * S, 1, 2.3));
        for (let k = 0; k < 3; k++) {
            const t = 0.18 + k * 0.17;
            const stud = makeMesh(`blade_inlay_${sx > 0 ? 'l' : 'r'}_${k}`, studGeo, studMat);
            stud.position.set(sx * (L.bladeThickX * 0.52 + 0.004 * S), bladeBaseY + t * L.bladeLen, evalCenterZ(t) - 0.008 * S);
            animGroup.add(stud);
        }
        studGeo.dispose();
    }

    if (hasKnuckleGuard) {
        const bowPts = [
            [0, guardY + 0.044 * S, hw * 0.82],
            [0, guardY - 0.036 * S, hw * 0.90],
            [0, -0.020 * S, hw * 0.80],
            [0, gripRes.pommelBottomY + 0.012 * S, 0.095 * S],
            [0, gripRes.pommelBottomY - 0.026 * S, 0.046 * S]
        ];
        const bowGeo = bakeConvexEdgeHighlight(makeTaperedTube(bowPts, [0.013 * S, 0.014 * S, 0.015 * S, 0.013 * S, 0.011 * S], 16, 8, {
            profile: 'strap', aspect: 0.48, normalHint: [0, 0, 1]
        }), 0.14);
        animGroup.add(markNamedPart(makeMesh('weapon_knuckle_bow', bowGeo, matGuard)));
        bowGeo.dispose();

        const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.022 * S, 0.028 * S, 0.006 * S, 2, 2.4));
        for (const [idx, pt] of [bowPts[1], bowPts[2], bowPts[3]].entries()) {
            const clasp = makeMesh(`knuckle_collar_${idx}`, claspGeo, matCore);
            clasp.position.set(pt[0], pt[1], pt[2]);
            animGroup.add(clasp);
        }
        claspGeo.dispose();
    }

    if (hasPommelTassel) {
        const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
        const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matGuard);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.062 * S, 0.018 * S);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const knotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.024 * S, 0.028 * S, 0.009 * S, 2, 2.4));
        const knot = makeMesh('tassel_knot', knotGeo, matGuard);
        knot.position.set(0, gripRes.pommelBottomY - 0.078 * S, 0.018 * S);
        animGroup.add(knot);
        knotGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.080 * S, 0.018 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('weapon_tassel', [
            [0, 0, 0],
            [0.006 * S, -0.068 * S, -0.010 * S],
            [0.012 * S, -0.142 * S, -0.018 * S]
        ], [0.015 * S, 0.023 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    rivetGeo.dispose();

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + L.bladeLen + 0.008 * S, tipZ + 0.004 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}