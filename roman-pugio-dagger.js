// Asset: roman_pugio_dagger | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Style: vinyl_chibi
// Leaf-bladed Roman military dagger with waisted hourglass boss hilt, SPQR bolster medallion, carnelian core, and skinned tassel.

export const meta = {
    id: 'roman_pugio_dagger',
    name: 'Roman Pugio Dagger',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'energy_core'],
    sceneTags: ['weapon', 'dagger', 'pugio', 'roman', 'legionary', 'fantasy', 'vinyl_chibi'],
    region: ['greco_roman'],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.30, min: 0.24, max: 0.38, step: 0.02 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.12, min: 0.09, max: 0.16, step: 0.01 },
        hasPommelTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Centurion Imperial Pugio',
            values: { rarity: 'legendary', accentColor: '', bladeLength: 0.30, guardWidth: 0.12, hasPommelTassel: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Legionary Field Pugio',
            values: { rarity: 'rare', accentColor: '', bladeLength: 0.24, guardWidth: 0.09, hasPommelTassel: false, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Tribune Ceremonial Pugio',
            values: { rarity: 'legendary', accentColor: '', bladeLength: 0.38, guardWidth: 0.16, hasPommelTassel: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Praetorian Ember Pugio',
            values: { rarity: 'epic', accentColor: '#FF5E3A', bladeLength: 0.32, guardWidth: 0.12, hasPommelTassel: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Broad Gladius-Pugio',
            values: { rarity: 'epic', accentColor: '#D4A24C', bladeLength: 0.28, guardWidth: 0.15, hasPommelTassel: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['roman_gladius_sword', 'roman_scutum_shield', 'centurion_legionary_hero', 'roman_eagle_standard'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeDiamondBlade,
        makeLatheProfile, makeRoundedBox, makeFaceted, makeSkinnedTube,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.24, 0.38, 0.30);
    const guardWidth = clamp(options.guardWidth, 0.09, 0.16, 0.12);
    const hasPommelTassel = options.hasPommelTassel !== undefined ? Boolean(options.hasPommelTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, hasPommelTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#C0CCD8', guard: '#9BA4B0', core: '#343B44', wood: '#7E5432', grip: '#4D3320', tassel: '#9E333E', glow: '#E89B3C' },
        epic: { blade: '#CCD6E4', guard: '#B89A58', core: '#2A2D3B', wood: '#5C3A28', grip: '#3A2838', tassel: '#6E3B9E', glow: '#B36BFF' },
        legendary: { blade: '#DCE4EC', guard: '#D4A24C', core: '#2E333C', wood: '#8A5A32', grip: '#5A3A22', tassel: '#C93B4B', glow: '#FF6B35' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripHalfH: 0.064 * S,
        rGripWaist: 0.016 * S,
        rGripBoss: 0.024 * S,
        rCollar: 0.024 * S,
        rRivet: 0.0055 * S,
        pommelY: -0.088 * S,
        pommelW: 0.088 * S,
        pommelDepthX: 0.036 * S,
        guardY: 0.080 * S,
        guardW: guardWidth * S,
        guardDepthX: 0.038 * S,
        ricassoY: 0.110 * S,
        ricassoThickX: 0.042 * S,
        ricassoH: 0.046 * S,
        ricassoW: 0.072 * S,
        bladeBaseY: 0.120 * S,
        bladeLen: bladeLength * S,
        bladeWaistHalfW: 0.027 * S,
        bladeBellyHalfW: 0.048 * S,
        bladeDepthX: 0.012 * S,
        bladeBevel: 0.008 * S,
        midribThickX: 0.036 * S
    });

    const matBlade = makeMat('mat_pugio_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92,
        weathering: roleProfile.weatheringPreset
    });
    const matGuard = makeMat('mat_pugio_guard', 'metal_hardware', {
        color: pal.guard, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matCore = makeMat('mat_pugio_core', 'metal_hardware', {
        color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82
    });
    const matWood = makeMat('mat_pugio_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.03, microKind: 'wood'
    });
    const matGrip = makeMat('mat_pugio_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_pugio_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_pugio_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pugio_blade) matByName.mat_pugio_blade.color.set(p.blade);
        if (matByName.mat_pugio_guard) matByName.mat_pugio_guard.color.set(p.guard);
        if (matByName.mat_pugio_core) matByName.mat_pugio_core.color.set(p.core);
        if (matByName.mat_pugio_wood) matByName.mat_pugio_wood.color.set(p.wood);
        if (matByName.mat_pugio_grip) matByName.mat_pugio_grip.color.set(p.grip);
        if (matByName.mat_pugio_tassel) matByName.mat_pugio_tassel.color.set(p.tassel);
        if (matByName.mat_pugio_gem) {
            matByName.mat_pugio_gem.color.set(g);
            setDayEmissive(matByName.mat_pugio_gem, g, 0.30);
            setNightEmissive(matByName.mat_pugio_gem, g, 1.45);
        }
    });

    // ---- 1. Ergonomic Roman Hourglass Grip with Central Boss (Centered at [0, 0, 0]) ----
    const gripGroup = markNamedPart(K.makeGroup('pugio_grip_assembly'));
    animGroup.add(gripGroup);

    const gripCoreGeo = makeLatheProfile([
        [0, -0.074 * S], [0.020 * S, -0.072 * S], [0.021 * S, -0.056 * S],
        [L.rGripWaist, -0.036 * S], [0.020 * S, -0.016 * S], [L.rGripBoss, 0],
        [0.020 * S, 0.016 * S], [L.rGripWaist, 0.036 * S], [0.021 * S, 0.056 * S],
        [0.020 * S, 0.072 * S], [0, 0.074 * S]
    ], 16, [0.92, 1.0, 1.12]);
    gripGroup.add(makeMesh('grip_core', gripCoreGeo, matWood));
    gripCoreGeo.dispose();

    const evalGripRadius = (y) => {
        const ay = Math.abs(y) / (0.064 * S);
        if (ay < 0.25) return L.rGripBoss;
        if (ay < 0.72) return L.rGripWaist + 0.002 * S;
        return 0.020 * S;
    };
    const wrapTopGeo = wrapRibbonOnSurface(evalGripRadius, 0.016 * S, 0.052 * S, {
        turns: 2.5, samples: 28, thickness: 0.004 * S, width: 0.009 * S, embed: 0.001 * S, profile: 'strap'
    });
    gripGroup.add(makeMesh('grip_wrap_top', wrapTopGeo, matGrip));
    wrapTopGeo.dispose();

    const wrapBotGeo = wrapRibbonOnSurface(evalGripRadius, -0.052 * S, -0.016 * S, {
        turns: 2.5, samples: 28, thickness: 0.004 * S, width: 0.009 * S, embed: 0.001 * S, startDeg: 90, profile: 'strap'
    });
    gripGroup.add(makeMesh('grip_wrap_bot', wrapBotGeo, matGrip));
    wrapBotGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, -0.009 * S], [L.rCollar * 0.92, -0.009 * S], [L.rCollar, -0.004 * S],
        [L.rCollar, 0.004 * S], [L.rCollar * 0.92, 0.009 * S], [0, 0.009 * S]
    ], 16, [0.95, 1.0, 1.15]);
    const collarTop = makeMesh('grip_collar_top', collarGeo, matGuard);
    collarTop.position.set(0, 0.057 * S, 0);
    gripGroup.add(collarTop);
    const collarBot = makeMesh('grip_collar_bot', collarGeo, matGuard);
    collarBot.position.set(0, -0.057 * S, 0);
    gripGroup.add(collarBot);
    collarGeo.dispose();

    const bossBandGeo = makeLatheProfile([
        [0, -0.013 * S], [L.rGripBoss * 0.98, -0.013 * S], [L.rGripBoss * 1.12, -0.005 * S],
        [L.rGripBoss * 1.12, 0.005 * S], [L.rGripBoss * 0.98, 0.013 * S], [0, 0.013 * S]
    ], 16, [0.96, 1.0, 1.14]);
    gripGroup.add(makeMesh('grip_boss_ring', bossBandGeo, matGuard));
    bossBandGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        const bossRiv = makeMesh(`grip_boss_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBlade);
        bossRiv.position.set(sx * (L.rGripBoss * 1.05), 0, 0);
        gripGroup.add(bossRiv);
    }

    // ---- 2. Wide Roman Lunate / Disk Pommel ----
    const pommelHw = L.pommelW * 0.5;
    const pommelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-pommelHw * 0.58, 0.026 * S], [pommelHw * 0.58, 0.026 * S],
        [pommelHw, 0.004 * S], [pommelHw * 0.88, -0.020 * S],
        [pommelHw * 0.42, -0.030 * S], [0, -0.032 * S],
        [-pommelHw * 0.42, -0.030 * S], [-pommelHw * 0.88, -0.020 * S],
        [-pommelHw, 0.004 * S]
    ], L.pommelDepthX, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const pommelMesh = markNamedPart(makeMesh('pommel_disk', pommelGeo, matCore));
    pommelMesh.position.set(0, L.pommelY, 0);
    animGroup.add(pommelMesh);
    pommelGeo.dispose();

    const escutcheonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.028 * S, 0.052 * S, 0.007 * S, 2, 2.5));
    const escutcheon = makeMesh('pommel_escutcheon', escutcheonGeo, matGuard);
    escutcheon.position.set(0, L.pommelY - 0.002 * S, 0);
    animGroup.add(escutcheon);
    escutcheonGeo.dispose();

    const finialGeo = makeLatheProfile([
        [0, 0.012 * S], [0.016 * S, 0.010 * S], [0.018 * S, 0.002 * S],
        [0.012 * S, -0.008 * S], [0, -0.012 * S]
    ], 14);
    const finialMesh = makeMesh('pommel_finial', finialGeo, matGuard);
    finialMesh.position.set(0, L.pommelY - 0.030 * S, 0);
    animGroup.add(finialMesh);
    finialGeo.dispose();

    const pommelRivetCoords = [[-0.028 * S, -0.002 * S], [0, -0.010 * S], [0.028 * S, -0.002 * S]];
    for (const sx of [-1, 1]) {
        for (const [idx, [rz, ry]] of pommelRivetCoords.entries()) {
            const pRiv = makeMesh(`pommel_rivet_${sx > 0 ? 'l' : 'r'}_${idx}`, rivetGeo, matBlade);
            pRiv.position.set(sx * (idx === 1 ? 0.029 * S : 0.025 * S), L.pommelY + ry, rz);
            animGroup.add(pRiv);
        }
    }

    // ---- 3. Sculpted Roman Crescent Crossguard & Bolster Ricasso ----
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.014 * S], [-hw * 0.72, -0.018 * S], [0, -0.026 * S],
        [hw * 0.72, -0.018 * S], [hw, 0.014 * S], [hw * 0.86, 0.030 * S],
        [hw * 0.34, 0.022 * S], [0, 0.032 * S], [-hw * 0.34, 0.022 * S], [-hw * 0.86, 0.030 * S]
    ], L.guardDepthX, 0.007 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.15);
    const guardMesh = markNamedPart(makeMesh('weapon_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, L.guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const bezelGeo = makeLatheProfile([
        [0, -0.029 * S], [0.020 * S, -0.029 * S], [0.023 * S, -0.022 * S],
        [0.023 * S, 0.022 * S], [0.020 * S, 0.029 * S], [0, 0.029 * S]
    ], 16);
    bezelGeo.rotateZ(Math.PI * 0.5);
    const bezelMesh = makeMesh('guard_bezel', bezelGeo, matCore);
    bezelMesh.position.set(0, L.guardY + 0.003 * S, 0);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.guardY + 0.003 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.021 * S, 0)));
    gemGeo.scale(1.48, 0.96, 0.96);
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const tipCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.026 * S, 0.024 * S, 0.006 * S, 2, 2.5));
    for (const sz of [-1, 1]) {
        const cap = makeMesh(`guard_tip_cap_${sz > 0 ? 'f' : 'b'}`, tipCapGeo, matCore);
        cap.position.set(0, L.guardY + 0.018 * S, sz * (hw - 0.006 * S));
        animGroup.add(cap);
        for (const sx of [-1, 1]) {
            const gRiv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBlade);
            gRiv.position.set(sx * 0.027 * S, L.guardY + 0.004 * S, sz * (hw * 0.58));
            animGroup.add(gRiv);
        }
    }
    tipCapGeo.dispose();
    rivetGeo.dispose();

    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ricassoThickX, L.ricassoH, L.ricassoW, 0.008 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('weapon_ricasso', ricassoGeo, matCore));
    ricasso.position.set(0, L.ricassoY, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const crestMat = makeCanvasDecal('mat_pugio_spqr_crest', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = pal.tassel;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.47, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = w * 0.07;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FFF6E5';
        ctx2d.lineWidth = w * 0.022;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.34, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = `bold ${Math.round(w * 0.21)}px Georgia, serif`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SPQR', cx, cy + h * 0.02, w * 0.56);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.28, metalness: 0.26 });

    mountSurfaceDecal('weapon_ricasso_crest_l', ricasso, crestMat, [0.036 * S, 0.036 * S], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('weapon_ricasso_crest_r', ricasso, crestMat, [0.036 * S, 0.036 * S], {
        face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // ---- 4. Iconic Leaf-Shaped Pugio Blade, Faceted Midrib & Inlays ----
    const bladeGroup = markNamedPart(K.makeGroup('pugio_blade_assembly'));
    bladeGroup.position.set(0, L.bladeBaseY, 0);
    animGroup.add(bladeGroup);

    const bLen = L.bladeLen;
    const wWaist = L.bladeWaistHalfW;
    const wBelly = L.bladeBellyHalfW;
    const leafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.032 * S, 0], [0.032 * S, 0],
        [wWaist, bLen * 0.22], [wBelly * 0.94, bLen * 0.44],
        [wBelly, bLen * 0.56], [wBelly * 0.80, bLen * 0.72],
        [0.024 * S, bLen * 0.86], [0, bLen],
        [-0.024 * S, bLen * 0.86], [-wBelly * 0.80, bLen * 0.72],
        [-wBelly, bLen * 0.56], [-wBelly * 0.94, bLen * 0.44],
        [-wWaist, bLen * 0.22]
    ], L.bladeDepthX, L.bladeBevel, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.15);
    bladeGroup.add(makeMesh('weapon_leaf_blade', leafGeo, matBlade));
    leafGeo.dispose();

    const midribGeo = bakeConvexEdgeHighlight(
        makeDiamondBlade(bLen * 0.93, 0.024 * S, 0.028 * S, L.midribThickX, 0.18), 0.16
    );
    bladeGroup.add(makeMesh('weapon_midrib', midribGeo, matBlade));
    midribGeo.dispose();

    const fullerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.031 * S, bLen * 0.44, 0.011 * S, 0.003 * S, 2, 2.4));
    for (const sz of [-1, 1]) {
        const fuller = makeMesh(`weapon_fuller_${sz > 0 ? 'f' : 'b'}`, fullerGeo, matCore);
        fuller.position.set(0, bLen * 0.40, sz * 0.018 * S);
        bladeGroup.add(fuller);
    }
    fullerGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const frac = 0.22 + i * 0.18;
        const inlaySize = (0.014 - i * 0.002) * S;
        const inlayGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(inlaySize, 0)));
        inlayGeo.scale(1.45, 1.35, 0.70);
        const inlay = makeMesh(`blade_inlay_${i}`, inlayGeo, matGem, false);
        inlay.position.set(0, bLen * frac, 0);
        bladeGroup.add(inlay);
        inlayGeo.dispose();
    }

    // ---- 5. Optional Skinned Legionary Pommel Tassel ----
    if (hasPommelTassel) {
        const ringGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 6, 12);
        const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matGuard);
        pommelRing.position.set(0, L.pommelY - 0.048 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const capGeo = makeLatheProfile([
            [0, 0.008 * S], [0.011 * S, 0.006 * S], [0.013 * S, -0.004 * S],
            [0.010 * S, -0.009 * S], [0, -0.009 * S]
        ], 12);
        const tasselCap = makeMesh('weapon_tassel_cap', capGeo, matGuard);
        tasselCap.position.set(0, L.pommelY - 0.062 * S, 0);
        animGroup.add(tasselCap);
        capGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.pommelY - 0.064 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('weapon_tassel', [
            [0, 0, 0], [0.006 * S, -0.055 * S, -0.008 * S], [0.011 * S, -0.115 * S, -0.014 * S]
        ], [0.011 * S, 0.018 * S, 0.006 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.25
        });
        for (const b of tassel.bones) {
            registerJoint(b, {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
                limitsDeg: { x: [-35, 35], z: [-35, 35] }
            });
        }
    }

    // ---- 6. Sockets & Analytical Physics Collider ----
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.bladeBaseY + L.bladeLen, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}