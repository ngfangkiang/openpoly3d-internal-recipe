// Asset: machete | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi jungle survival machete with swept bolo blade, forged spine core, optional sawback & D-guard knuckle bow, and skinned paracord lanyard.
// Rig: handheld_showcase (grip-center locked at [0,0,0], tip +Y, cutting edge +Z, spine -Z).

export const meta = {
    id: 'machete',
    name: 'Jungle Survival Machete',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'brush_cutter', 'energy_core'],
    sceneTags: ['weapon', 'machete', 'blade', 'jungle', 'survival', 'ranger', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.64, min: 0.52, max: 0.80, step: 0.04 },
        bladeBelly: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        tacticalKit: { type: 'select', group: 'structure', default: 'full_jungle', options: ['standard', 'sawback', 'full_jungle'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Jungle Trailblazer', values: { rarity: 'rare', accentColor: '', bladeLength: 0.64, bladeBelly: 1.0, tacticalKit: 'full_jungle', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Bush Knife', values: { rarity: 'common', accentColor: '', bladeLength: 0.52, bladeBelly: 0.85, tacticalKit: 'standard', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Bolo Cleaver', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.80, bladeBelly: 1.25, tacticalKit: 'full_jungle', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Ember-Edge Stalker', values: { rarity: 'epic', accentColor: '#FF9E2C', bladeLength: 0.68, bladeBelly: 1.05, tacticalKit: 'sawback', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Kukri Brushcutter', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.60, bladeBelly: 1.20, tacticalKit: 'sawback', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['jungle_explorer_backpack', 'survival_canteen', 'camp_hatchet', 'expedition_compass'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel, makeTaperedTube,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.52, 0.80, 0.64);
    const bladeBelly = clamp(options.bladeBelly, 0.85, 1.25, 1.0);
    const tacticalKit = pick(options.tacticalKit, ['standard', 'sawback', 'full_jungle'], 'full_jungle');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, bladeBelly, tacticalKit, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        common: { blade: '#AEB8C4', edge: '#D4DEE8', core: '#383E47', guard: '#8B6D43', grip: '#6E4726', cord: '#4E6B47', glow: '#56A846' },
        rare: { blade: '#BCC8D4', edge: '#E2ECF5', core: '#2E343E', guard: '#C99846', grip: '#5A3A22', cord: '#3B8C5A', glow: '#38D996' },
        epic: { blade: '#9BA8BA', edge: '#D2E0F0', core: '#232833', guard: '#B57B3A', grip: '#422B22', cord: '#C93B4B', glow: '#FF9E2C' },
        legendary: { blade: '#CFDCE8', edge: '#F0F6FC', core: '#272C36', guard: '#D4A24C', grip: '#52311E', cord: '#B83242', glow: '#F2A93B' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasSawback = tacticalKit === 'sawback' || tacticalKit === 'full_jungle';
    const hasKnuckleGuard = tacticalKit === 'full_jungle';

    const L = strictLayout({
        S,
        gripLen: 0.245 * S,
        rGrip: 0.025 * S,
        guardThickX: 0.062 * S,
        guardFrontZ: 0.118 * S,
        guardBackZ: -0.062 * S,
        bladeLen: bladeLength * S,
        bladeBellyScale: bladeBelly,
        bladeThickX: 0.036 * S,
        spineCoreThickX: 0.048 * S,
        edgeThickX: 0.024 * S,
        rRivet: 0.009 * S,
        rRing: 0.020 * S,
        rGem: 0.028 * S
    });

    const matBlade = makeMat('mat_machete_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, weathering: roleProfile.weatheringPreset
    });
    const matEdge = makeMat('mat_machete_edge', 'metal_hardware', {
        color: pal.edge, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matCore = makeMat('mat_machete_core', 'metal_hardware', {
        color: pal.core, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82, microKind: 'metal'
    });
    const matGuard = makeMat('mat_machete_guard', 'metal_hardware', {
        color: pal.guard, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGrip = makeMat('mat_machete_grip', 'wood_natural', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matCord = makeMat('mat_machete_cord', 'cloth_accent', {
        color: pal.cord, roughness: 0.84, metalness: 0.02, microKind: 'woven_basket'
    });
    const matGem = makeMat('mat_machete_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_machete_blade) matByName.mat_machete_blade.color.set(p.blade);
        if (matByName.mat_machete_edge) matByName.mat_machete_edge.color.set(p.edge);
        if (matByName.mat_machete_core) matByName.mat_machete_core.color.set(p.core);
        if (matByName.mat_machete_guard) matByName.mat_machete_guard.color.set(p.guard);
        if (matByName.mat_machete_grip) matByName.mat_machete_grip.color.set(p.grip);
        if (matByName.mat_machete_cord) matByName.mat_machete_cord.color.set(p.cord);
        if (matByName.mat_machete_gem) {
            matByName.mat_machete_gem.color.set(g);
            setDayEmissive(matByName.mat_machete_gem, g, 0.28);
            setNightEmissive(matByName.mat_machete_gem, g, 1.45);
        }
    });

    // 1. Ergonomic Handle & Pommel (Grip center strictly at [0, 0, 0])
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'machete_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // Full-tang dark steel spine strip & brass grip bolts along handle
    const tangGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rGrip * 0.72, L.gripLen * 0.84, L.rGrip * 2.26, 0.008 * S, 2, 2.4));
    const tangMesh = markNamedPart(makeMesh('machete_full_tang', tangGeo, matCore));
    tangMesh.position.set(0, 0, 0);
    animGroup.add(tangMesh);
    tangGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (let i = 0; i < 3; i++) {
        const ry = (-0.068 + i * 0.068) * S;
        for (const sx of [-1, 1]) {
            const bolt = makeMesh(`grip_bolt_${sx > 0 ? 'l' : 'r'}_${i}`, rivetGeo, matGuard);
            bolt.position.set(sx * (L.rGrip * 1.16), ry, 0);
            animGroup.add(bolt);
        }
    }

    // 2. Sculpted Bolster Guard & Finger Choil
    const guardY = gripRes.topY + 0.022 * S;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [L.guardBackZ, -0.024 * S],
        [0.020 * S, -0.032 * S],
        [L.guardFrontZ, -0.018 * S],
        [L.guardFrontZ + 0.014 * S, 0.016 * S],
        [0.062 * S, 0.032 * S],
        [0.012 * S, 0.044 * S],
        [L.guardBackZ + 0.004 * S, 0.038 * S],
        [L.guardBackZ - 0.010 * S, 0.006 * S]
    ], L.guardThickX, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.15);
    const guardMesh = markNamedPart(makeMesh('machete_bolster_guard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const bolsterPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.042 * S, 0.115 * S, 0.005 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        const plate = makeMesh(`bolster_cheek_${sx > 0 ? 'l' : 'r'}`, bolsterPlateGeo, matCore);
        plate.position.set(sx * (L.guardThickX * 0.50), guardY + 0.006 * S, 0.016 * S);
        animGroup.add(plate);
        for (const sz of [-0.028 * S, 0.056 * S]) {
            const gr = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matEdge);
            gr.position.set(sx * (L.guardThickX * 0.58), guardY + 0.006 * S, sz);
            animGroup.add(gr);
        }
    }
    bolsterPlateGeo.dispose();

    // Ricasso forged collar
    const ricassoY = guardY + 0.068 * S;
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.90, 0.098 * S, 0.116 * S, 0.012 * S, 2, 2.5));
    const ricassoMesh = markNamedPart(makeMesh('machete_ricasso', ricassoGeo, matCore));
    ricassoMesh.position.set(0, ricassoY, 0.006 * S);
    animGroup.add(ricassoMesh);
    ricassoGeo.dispose();

    // Thumb ramp jimping ridges on -Z spine above bolster
    const jimpGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spineCoreThickX * 0.86, 0.014 * S, 0.020 * S, 0.004 * S, 2, 2.3));
    for (let i = 0; i < 3; i++) {
        const jm = makeMesh(`spine_jimp_${i}`, jimpGeo, matGuard);
        jm.position.set(0, ricassoY - 0.024 * S + i * 0.024 * S, -0.054 * S);
        animGroup.add(jm);
    }
    jimpGeo.dispose();

    // 3. Swept Jungle Bolo Blade (+Y tip, +Z belly cutting edge, -Z thick spine)
    const bladeBaseY = guardY + 0.052 * S;
    const bLen = L.bladeLen;
    const belly = L.bladeBellyScale;

    // 3a. Dark forged spine core (stepped proud in X along the -Z spine half)
    const spineCoreGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.048 * S, 0.0],
        [0.018 * S, 0.0],
        [0.026 * S, bLen * 0.34],
        [0.036 * S * belly, bLen * 0.68],
        [0.008 * S, bLen * 0.88],
        [-0.034 * S, bLen * 0.92],
        [-0.054 * S, bLen * 0.62],
        [-0.052 * S, bLen * 0.28]
    ], L.spineCoreThickX, 0.008 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const spineCoreMesh = markNamedPart(makeMesh('machete_spine_core', spineCoreGeo, matCore));
    spineCoreMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(spineCoreMesh);
    spineCoreGeo.dispose();

    // 3b. Primary swept steel blade body
    const primaryBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.044 * S, 0.0],
        [0.054 * S, 0.0],
        [0.072 * S * belly, bLen * 0.24],
        [0.106 * S * belly, bLen * 0.52],
        [0.124 * S * belly, bLen * 0.72],
        [0.088 * S * belly, bLen * 0.88],
        [0.014 * S, bLen],
        [-0.036 * S, bLen * 0.94],
        [-0.050 * S, bLen * 0.68],
        [-0.048 * S, bLen * 0.30]
    ], L.bladeThickX, 0.009 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.16);
    const primaryBladeMesh = markNamedPart(makeMesh('machete_blade_primary', primaryBladeGeo, matBlade));
    primaryBladeMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(primaryBladeMesh);
    primaryBladeGeo.dispose();

    // 3c. Honed bright cutting edge bevel along +Z sweep (thinner in X, extending proud in +Z)
    const edgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.036 * S, 0.032 * S],
        [0.068 * S, 0.042 * S],
        [0.090 * S * belly, bLen * 0.25],
        [0.124 * S * belly, bLen * 0.53],
        [0.142 * S * belly, bLen * 0.73],
        [0.104 * S * belly, bLen * 0.89],
        [0.022 * S, bLen + 0.012 * S],
        [-0.006 * S, bLen * 0.94],
        [0.066 * S * belly, bLen * 0.72],
        [0.044 * S * belly, bLen * 0.34]
    ], L.edgeThickX, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.18);
    const edgeMesh = markNamedPart(makeMesh('machete_cutting_edge', edgeGeo, matEdge));
    edgeMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(edgeMesh);
    edgeGeo.dispose();

    // 3d. Recessed fuller channels on +X and -X blade faces + localized night ember studs
    const fullerH = bLen * 0.42;
    const fullerW = 0.042 * S;
    const fullerY = bladeBaseY + bLen * 0.48;
    for (const sx of [-1, 1]) {
        const fGeo = makeRecessedPanel(0.016 * S, fullerH, fullerW, 0.007 * S, 0.008 * S, 0.003 * S, {
            upAxis: sx > 0 ? '+x' : '-x'
        });
        const fMesh = makeMesh(`machete_fuller_${sx > 0 ? 'l' : 'r'}`, fGeo, matCore);
        fMesh.position.set(sx * (L.bladeThickX * 0.50 + 0.001 * S), fullerY, 0.026 * S * belly);
        animGroup.add(fMesh);
        fGeo.dispose();
    }

    const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
    for (let i = 0; i < 3; i++) {
        const sy = bladeBaseY + bLen * (0.34 + i * 0.14);
        const stud = makeMesh(`blade_ember_stud_${i}`, studGeo, matGem, false);
        stud.scale.set(1.5, 1.0, 0.85);
        stud.position.set(0, sy, 0.026 * S * belly);
        animGroup.add(stud);
    }
    studGeo.dispose();

    // Spine balance bosses near upper blade
    const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spineCoreThickX + 0.014 * S, 0.028 * S, 0.028 * S, 0.007 * S, 2, 2.4));
    for (let i = 0; i < 2; i++) {
        const boss = makeMesh(`spine_boss_${i}`, bossGeo, matGuard);
        boss.position.set(0, bladeBaseY + bLen * (0.76 + i * 0.09), -0.024 * S);
        animGroup.add(boss);
    }
    bossGeo.dispose();

    // 4. Optional Sawback Teeth along -Z spine
    if (hasSawback) {
        const toothGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.006 * S, 0.0],
            [0.016 * S, 0.0],
            [0.016 * S, 0.036 * S],
            [-0.026 * S, 0.024 * S]
        ], L.spineCoreThickX * 0.76, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.14);
        const toothCount = 6;
        for (let i = 0; i < toothCount; i++) {
            const ty = bladeBaseY + bLen * (0.20 + i * 0.082);
            const tooth = makeMesh(`spine_sawtooth_${i}`, toothGeo, matBlade);
            tooth.position.set(0, ty, -0.056 * S);
            animGroup.add(tooth);
        }
        toothGeo.dispose();
    }

    // 5. Optional Full-Jungle D-Guard Knuckle Bow
    if (hasKnuckleGuard) {
        const bowGeo = bakeConvexEdgeHighlight(makeTaperedTube([
            [0, guardY - 0.004 * S, L.guardFrontZ - 0.010 * S],
            [0, guardY * 0.35, L.guardFrontZ + 0.024 * S],
            [0, -0.068 * S, L.guardFrontZ + 0.012 * S],
            [0, gripRes.pommelBottomY + 0.024 * S, 0.012 * S]
        ], [0.016 * S, 0.019 * S, 0.018 * S, 0.015 * S], 18, 8, {
            profile: 'strap', aspect: 0.55, normalHint: [0, 0, 1], capEnds: true
        }), 0.14);
        const bowMesh = markNamedPart(makeMesh('machete_knuckle_bow', bowGeo, matGuard));
        animGroup.add(bowMesh);
        bowGeo.dispose();

        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.72, 0.032 * S, 0.038 * S, 0.008 * S, 2, 2.4));
        const topClamp = makeMesh('knuckle_clamp_top', clampGeo, matCore);
        topClamp.position.set(0, guardY - 0.006 * S, L.guardFrontZ - 0.006 * S);
        animGroup.add(topClamp);

        const botClamp = makeMesh('knuckle_clamp_bot', clampGeo, matCore);
        botClamp.position.set(0, gripRes.pommelBottomY + 0.024 * S, 0.026 * S);
        animGroup.add(botClamp);
        clampGeo.dispose();
    }

    // 6. Maker's Expedition Stamp Decals on both +X and -X Ricasso Cheeks
    const crestMat = makeCanvasDecal('mat_machete_stamp', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.guard;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.18);
        ctx2d.lineTo(w * 0.78, h * 0.52);
        ctx2d.lineTo(w * 0.5, h * 0.42);
        ctx2d.lineTo(w * 0.22, h * 0.52);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('JNG-04', w * 0.5, h * 0.74, w * 0.76);
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.32 });
    mountSurfaceDecal('machete_ricasso_stamp_l', ricassoMesh, crestMat, [0.068 * S, 0.068 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('machete_ricasso_stamp_r', ricassoMesh, crestMat, [0.068 * S, 0.068 * S], {
        face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 7. Energy Core Pivot (Bolster Ember/Jade Stone)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.010 * S, -0.022 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    corePivot.add(makeMesh('machete_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const bezelGeo = new THREE.TorusGeometry(L.rGem * 0.92, 0.005 * S, 6, 12);
    for (const sx of [-1, 1]) {
        const bez = makeMesh(`core_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matGuard);
        bez.rotation.y = Math.PI * 0.5;
        bez.position.set(sx * (L.guardThickX * 0.52), guardY + 0.010 * S, -0.022 * S);
        animGroup.add(bez);
    }
    bezelGeo.dispose();

    // 8. Skinned Paracord Wrist Lanyard (active in sawback & full_jungle)
    if (hasSawback) {
        const ringGeo = new THREE.TorusGeometry(L.rRing, 0.0055 * S, 6, 12);
        const pommelRing = makeMesh('machete_pommel_ring', ringGeo, matGuard);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.012 * S, -0.006 * S);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const beadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.022 * S, 0.020 * S, 0.006 * S, 2, 2.4));
        const bead = makeMesh('lanyard_toggle_bead', beadGeo, matCore);
        bead.position.set(0, gripRes.pommelBottomY - 0.032 * S, -0.008 * S);
        animGroup.add(bead);
        beadGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.020 * S, -0.008 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const lanyard = makeSkinnedTube('machete_lanyard', [
            [0, 0, 0],
            [0.006 * S, -0.068 * S, -0.012 * S],
            [0.012 * S, -0.138 * S, -0.018 * S]
        ], [0.013 * S, 0.019 * S, 0.009 * S], matCord, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.28
        });
        for (const b of lanyard.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    rivetGeo.dispose();

    // 9. Sockets & Analytical Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + bLen + 0.012 * S, 0.020 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_machete_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}