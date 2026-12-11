// Asset: iron_dagger | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center
// 5-Layer Forged Iron Dagger with sculpted quillon guard, optional knuckle-bow, core gem & skinned lanyard

export const meta = {
    id: 'iron_dagger',
    name: 'Iron Dagger',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.32, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'one_handed', 'energy_core'],
    sceneTags: ['weapon', 'dagger', 'iron', 'blade', 'ranger', 'assassin', 'medieval', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'common', options: ['common', 'rare', 'epic'] },
        bladeLength: { type: 'number', group: 'proportion', default: 0.30, min: 0.24, max: 0.38, step: 0.02 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.17, min: 0.13, max: 0.22, step: 0.015 },
        hasParryRing: { type: 'boolean', group: 'structure', default: true },
        hasPommelTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Forged Iron Dagger',
            values: { rarity: 'common', bladeLength: 0.30, guardWidth: 0.17, hasParryRing: true, hasPommelTassel: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Scout Dirk',
            values: { rarity: 'common', bladeLength: 0.24, guardWidth: 0.13, hasParryRing: false, hasPommelTassel: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Long Parrying Dagger',
            values: { rarity: 'rare', bladeLength: 0.38, guardWidth: 0.22, hasParryRing: true, hasPommelTassel: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Ember-Runed Fang',
            values: { rarity: 'epic', bladeLength: 0.32, guardWidth: 0.17, hasParryRing: true, hasPommelTassel: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Assassin Stiletto',
            values: { rarity: 'rare', bladeLength: 0.34, guardWidth: 0.145, hasParryRing: false, hasPommelTassel: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['iron_shortsword', 'wooden_buckler_shield', 'leather_dagger_sheath', 'blacksmith_anvil_prop'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, buildHeroBlade,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic'], 'common');
    const bladeLength = clamp(options.bladeLength, 0.24, 0.38, 0.30);
    const guardWidth = clamp(options.guardWidth, 0.13, 0.22, 0.17);
    const hasParryRing = options.hasParryRing !== undefined ? Boolean(options.hasParryRing) : true;
    const hasPommelTassel = options.hasPommelTassel !== undefined ? Boolean(options.hasPommelTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, bladeLength, guardWidth, hasParryRing, hasPommelTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        common: { blade: '#9BA6B2', guard: '#48505B', brass: '#C49548', core: '#2E343D', grip: '#5A3A22', tassel: '#7A3E2D', glow: '#FF9E2C' },
        rare: { blade: '#C2CEDB', guard: '#5C6776', brass: '#D4A24C', core: '#272D36', grip: '#453124', tassel: '#2F6FD6', glow: '#00E5FF' },
        epic: { blade: '#8C95A8', guard: '#3B344D', brass: '#D8A852', core: '#1F222B', grip: '#362634', tassel: '#A33B5C', glow: '#FF3B6B' }
    };
    const pal = PALETTES[rarity] || PALETTES.common;

    const L = strictLayout({
        S,
        gripLen: 0.13 * S,
        rGrip: 0.0185 * S,
        guardW: guardWidth * S,
        guardH: 0.044 * S,
        guardThickX: 0.040 * S,
        ricassoH: 0.056 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.072 * S,
        bladeWShoulder: 0.086 * S,
        bladeThickX: 0.028 * S,
        rCollar: 0.024 * S,
        rPommelCap: 0.024 * S
    });

    const matBlade = makeMat('mat_dagger_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, weathering: 'subtle'
    });
    const matGuard = makeMat('mat_dagger_guard', 'metal_hardware', {
        color: pal.guard, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
    });
    const matBrass = makeMat('mat_dagger_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.88
    });
    const matCore = makeMat('mat_dagger_core', 'metal_hardware', {
        color: pal.core, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.78
    });
    const matGrip = makeMat('mat_dagger_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_dagger_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_dagger_gem', 'emissive_core', {
        color: pal.glow, roughness: 0.10, metalness: 0.14,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.common;
        if (matByName.mat_dagger_blade) matByName.mat_dagger_blade.color.set(p.blade);
        if (matByName.mat_dagger_guard) matByName.mat_dagger_guard.color.set(p.guard);
        if (matByName.mat_dagger_brass) matByName.mat_dagger_brass.color.set(p.brass);
        if (matByName.mat_dagger_core) matByName.mat_dagger_core.color.set(p.core);
        if (matByName.mat_dagger_grip) matByName.mat_dagger_grip.color.set(p.grip);
        if (matByName.mat_dagger_tassel) matByName.mat_dagger_tassel.color.set(p.tassel);
        if (matByName.mat_dagger_gem) {
            matByName.mat_dagger_gem.color.set(p.glow);
            setDayEmissive(matByName.mat_dagger_gem, p.glow, 0.25);
            setNightEmissive(matByName.mat_dagger_gem, p.glow, 1.45);
        }
    });

    // Layer 4: Ergonomic wrapped leather grip & forged pommel counterweight
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matBrass }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'dagger_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const pommelCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.024 * S],
        [L.rPommelCap * 0.45, -0.022 * S],
        [L.rPommelCap * 0.96, -0.008 * S],
        [L.rPommelCap * 1.05, 0.006 * S],
        [L.rPommelCap * 0.72, 0.018 * S],
        [0, 0.018 * S]
    ], 12), 0.12);
    const pommelCap = markNamedPart(makeMesh('dagger_pommel_cap', pommelCapGeo, matGuard));
    pommelCap.position.set(0, gripRes.pommelBottomY + 0.004 * S, 0);
    animGroup.add(pommelCap);
    pommelCapGeo.dispose();

    const pommelBandGeo = makeLatheProfile([
        [0, -0.006 * S],
        [L.rPommelCap * 1.12, -0.006 * S],
        [L.rPommelCap * 1.12, 0.006 * S],
        [0, 0.006 * S]
    ], 12);
    const pommelBand = makeMesh('dagger_pommel_band', pommelBandGeo, matBrass);
    pommelBand.position.set(0, gripRes.pommelBottomY + 0.008 * S, 0);
    animGroup.add(pommelBand);
    pommelBandGeo.dispose();

    const smallRivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    for (const sz of [-1, 1]) {
        const pRiv = makeMesh(`pommel_rivet_${sz > 0 ? 'f' : 'b'}`, smallRivetGeo, matBlade);
        pRiv.position.set(0, gripRes.pommelBottomY + 0.008 * S, sz * (L.rPommelCap * 1.08));
        animGroup.add(pRiv);
    }

    // Layer 3: Sculpted swept iron crossguard & bridging collars
    const guardY = gripRes.topY + 0.018 * S;
    const hw = L.guardW * 0.5;

    const botCollarGeo = makeLatheProfile([
        [0, -0.012 * S],
        [L.rCollar * 0.92, -0.012 * S],
        [L.rCollar * 1.10, 0.002 * S],
        [L.rCollar * 0.96, 0.016 * S],
        [0, 0.016 * S]
    ], 12);
    const botCollar = makeMesh('dagger_guard_collar_bot', botCollarGeo, matBrass);
    botCollar.position.set(0, gripRes.topY - 0.002 * S, 0);
    animGroup.add(botCollar);
    botCollarGeo.dispose();

    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.022 * S],
        [-hw * 0.68, -0.015 * S],
        [0, -0.022 * S],
        [hw * 0.68, -0.015 * S],
        [hw, 0.022 * S],
        [hw * 0.84, 0.036 * S],
        [hw * 0.34, 0.016 * S],
        [0, 0.028 * S],
        [-hw * 0.34, 0.016 * S],
        [-hw * 0.84, 0.036 * S]
    ], L.guardThickX, 0.007 * S, { axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('dagger_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const topCollarGeo = makeLatheProfile([
        [0, -0.010 * S],
        [L.rCollar * 1.04, -0.010 * S],
        [L.rCollar * 1.14, 0.004 * S],
        [L.rCollar * 0.90, 0.014 * S],
        [0, 0.014 * S]
    ], 12);
    const topCollar = makeMesh('dagger_guard_collar_top', topCollarGeo, matBrass);
    topCollar.position.set(0, guardY + 0.022 * S, 0);
    animGroup.add(topCollar);
    topCollarGeo.dispose();

    for (const sz of [-1, 1]) {
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.78, 0.028 * S, 0.026 * S, 0.007 * S, 2, 2.5));
        const cap = makeMesh(`guard_tip_cap_${sz > 0 ? 'f' : 'b'}`, capGeo, matCore);
        cap.position.set(0, guardY + 0.024 * S, sz * (hw - 0.008 * S));
        animGroup.add(cap);
        capGeo.dispose();

        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, smallRivetGeo, matBrass);
            riv.position.set(sx * (L.guardThickX * 0.50), guardY + 0.004 * S, sz * (hw * 0.58));
            animGroup.add(riv);
        }
    }

    // Layer 1: Dark forged ricasso bolster & asymmetric cheek plates
    const ricassoY = guardY + 0.044 * S;
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.84, L.ricassoH, L.bladeWBase * 1.14, 0.008 * S, 2, 2.5));
    const ricasso = markNamedPart(makeMesh('dagger_ricasso', ricassoGeo, matCore));
    ricasso.position.set(0, ricassoY, 0);
    animGroup.add(ricasso);
    ricassoGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.bladeWBase * 0.44, -L.ricassoH * 0.36],
        [L.bladeWBase * 0.44, -L.ricassoH * 0.36],
        [L.bladeWBase * 0.36, L.ricassoH * 0.38],
        [-L.bladeWBase * 0.36, L.ricassoH * 0.38]
    ], 0.009 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.12);
    const ricassoCheekL = makeMesh('dagger_ricasso_cheek_l', cheekGeo, matGuard);
    ricassoCheekL.position.set(L.guardThickX * 0.43, ricassoY, 0);
    animGroup.add(ricassoCheekL);
    const ricassoCheekR = makeMesh('dagger_ricasso_cheek_r', cheekGeo, matGuard);
    ricassoCheekR.position.set(-L.guardThickX * 0.43, ricassoY, 0);
    animGroup.add(ricassoCheekR);
    cheekGeo.dispose();

    for (const sx of [-1, 1]) {
        const rPin = makeMesh(`ricasso_rivet_${sx > 0 ? 'l' : 'r'}`, smallRivetGeo, matBlade);
        rPin.position.set(sx * (L.guardThickX * 0.54), ricassoY + L.ricassoH * 0.24, 0);
        animGroup.add(rPin);
    }

    // Asymmetric forge retention clasp on -X cheek for back-3/4 visual richness
    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, L.ricassoH * 0.46, L.bladeWBase * 0.52, 0.003 * S, 2, 2.5));
    const claspMesh = makeMesh('dagger_ricasso_clasp_r', claspGeo, matBrass);
    claspMesh.position.set(-L.guardThickX * 0.50, ricassoY - L.ricassoH * 0.08, 0);
    animGroup.add(claspMesh);
    claspGeo.dispose();

    // 256px Forged Guild Crest Decal on +X cheek
    const crestMat = makeCanvasDecal('mat_dagger_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.blade;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.78, h * 0.50);
        ctx2d.lineTo(w * 0.5, h * 0.84);
        ctx2d.lineTo(w * 0.22, h * 0.50);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = pal.glow;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.12, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.32 });
    mountSurfaceDecal('dagger_ricasso_crest', ricassoCheekL, crestMat, [0.036 * S, 0.034 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    // Layer 5: Guard Core Bezel, Prongs & Energy Gem under core_pivot
    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX + 0.012 * S, 0.036 * S, 0.036 * S, 0.008 * S, 2, 2.5));
    const bezelMesh = makeMesh('dagger_core_bezel', bezelGeo, matBrass);
    bezelMesh.position.set(0, guardY + 0.002 * S, 0);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const prongGeo = makeRoundedBox(L.guardThickX + 0.020 * S, 0.009 * S, 0.009 * S, 0.0025 * S, 2, 2.4);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const prong = makeMesh(`core_prong_${i}`, prongGeo, matCore);
        prong.position.set(0, guardY + 0.002 * S + Math.sin(ang) * 0.014 * S, Math.cos(ang) * 0.014 * S);
        animGroup.add(prong);
    }
    prongGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.002 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
    gemGeo.scale(1.22, 0.92, 0.92);
    corePivot.add(makeMesh('dagger_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // Layer 2: Chunky Faceted Forged Iron Blade + Fuller Studs
    const bladeBaseY = ricassoY + L.ricassoH * 0.26;
    const bladeRes = buildHeroBlade({ blade: matBlade, core: matCore, emissive: matGem }, {
        scale: S,
        length: L.bladeLen,
        widthBase: L.bladeWBase,
        widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX,
        hasFuller: true,
        hasRunes: roleProfile.enableEnergyCore || rarity === 'epic',
        name: 'dagger_blade'
    });
    bladeRes.group.position.set(0, bladeBaseY, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    for (let i = 0; i < 2; i++) {
        const studY = bladeBaseY + L.bladeLen * (0.14 + i * 0.13);
        const stud = makeMesh(`blade_fuller_stud_${i}`, smallRivetGeo, matBrass);
        stud.position.set(0, studY, 0);
        stud.scale.set(2.35, 0.85, 0.85);
        animGroup.add(stud);
    }

    // Optional Structure 1: Forged Knuckle-Bow / Parrying Ring (+Z cutting-edge side)
    if (hasParryRing) {
        const bowTopY = guardY + 0.008 * S;
        const bowBotY = gripRes.pommelBottomY + 0.014 * S;
        const bowMidY = (bowTopY + bowBotY) * 0.5;
        const bowGeo = bakeConvexEdgeHighlight(makeTaperedTube([
            [0, bowTopY, hw * 0.72],
            [0, bowTopY - 0.018 * S, hw * 0.84],
            [0, bowMidY + 0.020 * S, hw * 0.76],
            [0, bowMidY - 0.024 * S, hw * 0.66],
            [0, bowBotY + 0.012 * S, L.rPommelCap * 1.45],
            [0, bowBotY, L.rPommelCap * 0.45]
        ], [0.0085 * S, 0.010 * S, 0.011 * S, 0.0095 * S, 0.0085 * S, 0.0075 * S], 18, 8, {
            profile: 'd_trim', aspect: 1.25, normalHint: [0, 0, 1]
        }), 0.12);
        const bowMesh = markNamedPart(makeMesh('dagger_parry_bow', bowGeo, matGuard));
        animGroup.add(bowMesh);
        bowGeo.dispose();

        const brkGeo = makeRoundedBox(0.022 * S, 0.018 * S, 0.022 * S, 0.004 * S, 2, 2.4);
        const brkTop = makeMesh('parry_bow_bracket_top', brkGeo, matBrass);
        brkTop.position.set(0, bowTopY - 0.004 * S, hw * 0.76);
        animGroup.add(brkTop);
        const brkBot = makeMesh('parry_bow_bracket_bot', brkGeo, matBrass);
        brkBot.position.set(0, bowBotY + 0.004 * S, L.rPommelCap * 0.92);
        animGroup.add(brkBot);
        brkGeo.dispose();
    }

    // Optional Structure 2: Forged Pommel Ring & Skinned Leather Lanyard Tassel
    if (hasPommelTassel) {
        const ringGeo = new THREE.TorusGeometry(0.015 * S, 0.0045 * S, 6, 12);
        const pommelRing = makeMesh('dagger_pommel_ring', ringGeo, matBrass);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.022 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const beadGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
        const lanyardBead = makeMesh('dagger_lanyard_bead', beadGeo, matCore);
        lanyardBead.position.set(0, gripRes.pommelBottomY - 0.036 * S, 0);
        animGroup.add(lanyardBead);
        beadGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.034 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('dagger_tassel', [
            [0, 0, 0],
            [0.006 * S, -0.048 * S, -0.008 * S],
            [0.010 * S, -0.105 * S, -0.014 * S]
        ], [0.011 * S, 0.016 * S, 0.005 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    smallRivetGeo.dispose();

    // Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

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