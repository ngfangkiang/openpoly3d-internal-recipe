// Asset: jeweled_royal_scepter | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (locked)
// 5-Layer Royal Scepter: Velvet Grip + Knopped Shaft + Imperial Crown Cage + Sovereign Core + Orbital Rings

export const meta = {
    id: 'jeweled_royal_scepter',
    name: 'Jeweled Royal Scepter',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'arcane_channel', 'energy_core'],
    sceneTags: ['weapon', 'scepter', 'royal', 'staff', 'mage', 'paladin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.92, min: 0.68, max: 1.24, step: 0.08 },
        crownWidth: { type: 'number', group: 'proportion', default: 0.28, min: 0.22, max: 0.36, step: 0.02 },
        hasOrbitalRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sovereign Gold Scepter',
            values: { rarity: 'legendary', accentColor: '', shaftLength: 0.92, crownWidth: 0.28, hasOrbitalRings: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Royal Ceremonial Rod',
            values: { rarity: 'rare', accentColor: '', shaftLength: 0.68, crownWidth: 0.22, hasOrbitalRings: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Imperial Grand Staff',
            values: { rarity: 'legendary', accentColor: '', shaftLength: 1.24, crownWidth: 0.36, hasOrbitalRings: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Astral Arcane Scepter',
            values: { rarity: 'epic', accentColor: '#00E5FF', shaftLength: 0.96, crownWidth: 0.30, hasOrbitalRings: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Crimson Regency Mace',
            values: { rarity: 'epic', accentColor: '#FF3B6B', shaftLength: 0.84, crownWidth: 0.34, hasOrbitalRings: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['royal_jeweled_crown', 'sovereign_royal_orb', 'paladin_velvet_cape', 'gilded_throne_chair'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeTaperedTube,
        makeFaceted, makeSkinnedTube, makeVolumetricShellPair,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerJoint, registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.68, 1.24, 0.92);
    const crownWidth = clamp(options.crownWidth, 0.22, 0.36, 0.28);
    const hasOrbitalRings = options.hasOrbitalRings !== undefined ? Boolean(options.hasOrbitalRings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, crownWidth, hasOrbitalRings, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { gold: '#C4D0DC', filigree: '#E6EEF5', core: '#2E3644', grip: '#243B6B', cloth: '#2F6FD6', sideGem: '#2F81F7', glow: '#38BDF8' },
        epic: { gold: '#C9A86A', filigree: '#D8CCEB', core: '#2A2338', grip: '#43244D', cloth: '#8B46C8', sideGem: '#A371F7', glow: '#C084FC' },
        legendary: { gold: '#D4A24C', filigree: '#EDE3C8', core: '#342B24', grip: '#6B1D2F', cloth: '#C93B4B', sideGem: '#E0284F', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const gripLen = 0.25 * S;
    const upperShaftLen = Math.max(0.28 * S, (shaftLength - 0.36) * S);
    const crownHalfW = crownWidth * 0.5 * S;
    const crownH = crownWidth * 0.96 * S;

    const L = strictLayout({
        S,
        gripLen,
        rGrip: 0.025 * S,
        rShaftBase: 0.026 * S,
        rShaftTop: 0.032 * S,
        rKnop: 0.052 * S,
        upperShaftLen,
        calyxH: 0.105 * S,
        rCalyx: Math.max(0.068 * S, crownHalfW * 0.56),
        crownHalfW,
        crownH,
        rCore: Math.min(crownHalfW * 0.44, 0.068 * S),
        rRing1: crownHalfW * 0.72,
        rRing2: crownHalfW * 0.88,
        finialH: 0.135 * S,
        offhandY: -0.095 * S,
        hasOrbitalRings
    });

    const matGold = makeMat('mat_scepter_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
        weathering: roleProfile.weatheringPreset
    });
    const matFiligree = makeMat('mat_scepter_filigree', 'metal_hardware', {
        color: pal.filigree, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matCore = makeMat('mat_scepter_core', 'metal_hardware', {
        color: pal.core, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.80
    });
    const matGrip = makeMat('mat_scepter_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.03, microKind: 'leather'
    });
    const matCloth = makeMat('mat_scepter_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matSideGem = makeMat('mat_scepter_side_gem', 'glass_clear', {
        color: pal.sideGem, roughness: 0.10, metalness: 0.18, transparent: false
    });
    const matGem = makeMat('mat_scepter_gem', 'emissive_core', {
        color: glowHex, roughness: 0.08, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matHalo = makeMat('mat_scepter_halo', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.0,
        transparent: true, opacity: nightMode ? 0.26 : 0.12, depthWrite: false, side: THREE.FrontSide,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    registerMaterialEffect(matGem, { pulseHz: 1.25, pulseAmpRange: [0.85, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        const isNight = Boolean(applied.nightMode);
        if (matByName.mat_scepter_gold) matByName.mat_scepter_gold.color.set(p.gold);
        if (matByName.mat_scepter_filigree) matByName.mat_scepter_filigree.color.set(p.filigree);
        if (matByName.mat_scepter_core) matByName.mat_scepter_core.color.set(p.core);
        if (matByName.mat_scepter_grip) matByName.mat_scepter_grip.color.set(p.grip);
        if (matByName.mat_scepter_cloth) matByName.mat_scepter_cloth.color.set(p.cloth);
        if (matByName.mat_scepter_side_gem) matByName.mat_scepter_side_gem.color.set(p.sideGem);
        if (matByName.mat_scepter_gem) {
            matByName.mat_scepter_gem.color.set(g);
            setDayEmissive(matByName.mat_scepter_gem, g, 0.38);
            setNightEmissive(matByName.mat_scepter_gem, g, 1.55);
        }
        if (matByName.mat_scepter_halo) {
            matByName.mat_scepter_halo.color.set(g);
            matByName.mat_scepter_halo.opacity = isNight ? 0.26 : 0.12;
            setDayEmissive(matByName.mat_scepter_halo, g, 0.25);
            setNightEmissive(matByName.mat_scepter_halo, g, 1.15);
        }
    });

    // 1. Ergonomic Velvet-Wrapped Grip & Pommel Studs (origin strictly [0, 0, 0])
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGold, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'scepter_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const pommelStudGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5;
        const stud = makeMesh(`pommel_stud_${i}`, pommelStudGeo, matSideGem);
        stud.position.set(Math.cos(ang) * 0.036 * S, gripRes.pommelBottomY + 0.030 * S, Math.sin(ang) * 0.036 * S);
        animGroup.add(stud);
    }
    pommelStudGeo.dispose();

    // 2. Sculpted Guard Collar, Tapered Royal Shaft & Mid-Shaft Knop
    const collarBaseY = gripRes.topY - 0.010 * S;
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rGrip * 1.15, 0], [L.rGrip * 1.85, 0.018 * S],
        [L.rGrip * 2.10, 0.034 * S], [L.rGrip * 1.45, 0.056 * S],
        [L.rShaftBase * 1.18, 0.072 * S], [0, 0.072 * S]
    ], 16), 0.12);
    const collarMesh = markNamedPart(makeMesh('scepter_lower_collar', collarGeo, matGold));
    collarMesh.position.set(0, collarBaseY, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const shaftStartY = collarBaseY + 0.058 * S;
    const shaftEndY = shaftStartY + L.upperShaftLen;
    const shaftGeo = makeLatheProfile([
        [0, 0], [L.rShaftBase, 0],
        [L.rShaftBase * 0.92, L.upperShaftLen * 0.25],
        [L.rShaftBase * 1.06, L.upperShaftLen * 0.50],
        [L.rShaftTop * 0.96, L.upperShaftLen * 0.78],
        [L.rShaftTop * 1.24, L.upperShaftLen],
        [0, L.upperShaftLen]
    ], 16);
    const shaftMesh = markNamedPart(makeMesh('scepter_shaft', shaftGeo, matCore));
    shaftMesh.position.set(0, shaftStartY, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const knopY = shaftStartY + L.upperShaftLen * 0.52;
    const knopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.052 * S], [L.rShaftBase * 1.25, -0.052 * S],
        [L.rKnop * 0.84, -0.028 * S], [L.rKnop, 0],
        [L.rKnop * 0.84, 0.028 * S], [L.rShaftBase * 1.25, 0.052 * S], [0, 0.052 * S]
    ], 16), 0.14);
    const knopMesh = markNamedPart(makeMesh('scepter_mid_knop', knopGeo, matGold));
    knopMesh.position.set(0, knopY, 0);
    animGroup.add(knopMesh);
    knopGeo.dispose();

    const knopGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const kGem = makeMesh(`knop_gem_${i}`, knopGemGeo, matSideGem);
        kGem.position.set(Math.cos(ang) * (L.rKnop - 0.004 * S), knopY, Math.sin(ang) * (L.rKnop - 0.004 * S));
        animGroup.add(kGem);
    }
    knopGemGeo.dispose();

    // 3. Upper Fluted Calyx, Royal Scroll Bracket & Heraldic Crest Medallions
    const calyxBaseY = shaftEndY - 0.014 * S;
    const calyxTopY = calyxBaseY + L.calyxH;
    const calyxGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rShaftTop * 1.15, 0],
        [L.rShaftTop * 1.55, L.calyxH * 0.22],
        [L.rCalyx * 0.72, L.calyxH * 0.52],
        [L.rCalyx * 1.06, L.calyxH * 0.82],
        [L.rCalyx * 0.96, L.calyxH],
        [0, L.calyxH]
    ], 18), 0.14);
    const calyxMesh = markNamedPart(makeMesh('scepter_calyx', calyxGeo, matGold));
    calyxMesh.position.set(0, calyxBaseY, 0);
    animGroup.add(calyxMesh);
    calyxGeo.dispose();

    const scrollHalfW = L.crownHalfW * 0.92;
    const scrollGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-scrollHalfW, 0.012 * S], [-scrollHalfW * 0.72, -0.026 * S],
        [-scrollHalfW * 0.28, -0.044 * S], [0, -0.036 * S],
        [scrollHalfW * 0.28, -0.044 * S], [scrollHalfW * 0.72, -0.026 * S],
        [scrollHalfW, 0.012 * S], [scrollHalfW * 0.84, 0.044 * S],
        [scrollHalfW * 0.44, 0.016 * S], [0, 0.028 * S],
        [-scrollHalfW * 0.44, 0.016 * S], [-scrollHalfW * 0.84, 0.044 * S]
    ], 0.042 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const scrollBracket = markNamedPart(makeMesh('scepter_scroll_bracket', scrollGeo, matFiligree));
    scrollBracket.position.set(0, calyxTopY - 0.024 * S, 0);
    animGroup.add(scrollBracket);
    scrollGeo.dispose();

    const crestDecalMat = makeCanvasDecal('mat_scepter_crest_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.core, primaryColor: pal.gold, accentColor: glowHex
        });
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.34, clipCircle: true });

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.064 * S, 0.018 * S, 0.014 * S, 2, 2.5));
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const plaque = makeMesh(`calyx_medallion_${tag}`, plaqueGeo, matCore);
        plaque.position.set(0, calyxBaseY + L.calyxH * 0.64, sz * (L.rCalyx * 0.84));
        animGroup.add(plaque);
        mountSurfaceDecal(`scepter_crest_${tag}`, plaque, crestDecalMat, [0.050 * S, 0.050 * S], {
            face: sz > 0 ? '+z' : '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }
    plaqueGeo.dispose();

    // 4. Cardinal Side Jewels in Sculpted Bezels around Calyx Rim
    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.034 * S, 0.024 * S, 0.008 * S, 2, 2.4));
    const sideGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const bx = Math.cos(ang) * (L.rCalyx * 0.94);
        const bz = Math.sin(ang) * (L.rCalyx * 0.94);
        const bezel = makeMesh(`calyx_bezel_${i}`, bezelGeo, matFiligree);
        bezel.position.set(bx, calyxTopY - 0.016 * S, bz);
        bezel.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(bezel);

        const sGem = makeMesh(`calyx_side_gem_${i}`, sideGemGeo, matSideGem);
        sGem.position.set(Math.cos(ang) * (L.rCalyx * 1.04), calyxTopY - 0.016 * S, Math.sin(ang) * (L.rCalyx * 1.04));
        animGroup.add(sGem);
    }
    bezelGeo.dispose();
    sideGemGeo.dispose();

    // 5. Imperial 4-Arch Crown Cage + Pearled Spine Studs
    const orbCenterY = calyxTopY + L.crownH * 0.48;
    const crownApexY = calyxTopY + L.crownH;
    const pearlGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5;
        const cx = Math.cos(ang);
        const cz = Math.sin(ang);
        const archPts = [
            [cx * (L.rCalyx * 0.78), calyxTopY - 0.010 * S, cz * (L.rCalyx * 0.78)],
            [cx * (L.crownHalfW * 0.94), calyxTopY + L.crownH * 0.24, cz * (L.crownHalfW * 0.94)],
            [cx * (L.crownHalfW * 1.02), orbCenterY + L.crownH * 0.08, cz * (L.crownHalfW * 1.02)],
            [cx * (L.crownHalfW * 0.64), calyxTopY + L.crownH * 0.84, cz * (L.crownHalfW * 0.64)],
            [cx * (0.018 * S), crownApexY + 0.008 * S, cz * (0.018 * S)]
        ];
        const archGeo = bakeConvexEdgeHighlight(makeTaperedTube(
            archPts,
            [0.016 * S, 0.019 * S, 0.017 * S, 0.014 * S, 0.012 * S],
            14, 8, { profile: 'd_trim', capEnds: true }
        ), 0.12);
        const archMesh = markNamedPart(makeMesh(`crown_arch_${i}`, archGeo, matGold));
        animGroup.add(archMesh);
        archGeo.dispose();

        for (let p = 1; p <= 3; p++) {
            const pt = archPts[p];
            const pearl = makeMesh(`crown_pearl_${i}_${p}`, pearlGeo, matFiligree);
            pearl.position.set(pt[0] + cx * 0.015 * S, pt[1], pt[2] + cz * 0.015 * S);
            animGroup.add(pearl);
        }
    }
    pearlGeo.dispose();

    // 6. Apex Crown Cap & Crossed Royal Fleur Finial
    const apexCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.014 * S], [0.044 * S, -0.014 * S],
        [0.052 * S, 0.006 * S], [0.036 * S, 0.024 * S],
        [0.022 * S, 0.032 * S], [0, 0.032 * S]
    ], 14), 0.14);
    const apexCap = markNamedPart(makeMesh('scepter_apex_cap', apexCapGeo, matGold));
    apexCap.position.set(0, crownApexY, 0);
    animGroup.add(apexCap);
    apexCapGeo.dispose();

    const finialPts = [
        [-0.016 * S, 0], [-0.022 * S, L.finialH * 0.36], [-0.058 * S, L.finialH * 0.44],
        [-0.050 * S, L.finialH * 0.62], [-0.018 * S, L.finialH * 0.62], [0, L.finialH],
        [0.018 * S, L.finialH * 0.62], [0.050 * S, L.finialH * 0.62],
        [0.058 * S, L.finialH * 0.44], [0.022 * S, L.finialH * 0.36], [0.016 * S, 0]
    ];
    const finialXGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finialPts, 0.020 * S, 0.005 * S, {
        axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
    }), 0.15);
    const finialX = markNamedPart(makeMesh('scepter_finial_cross_x', finialXGeo, matGold));
    finialX.position.set(0, crownApexY + 0.024 * S, 0);
    animGroup.add(finialX);
    finialXGeo.dispose();

    const finialZGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finialPts, 0.018 * S, 0.005 * S, {
        axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2
    }), 0.15);
    const finialZ = markNamedPart(makeMesh('scepter_finial_cross_z', finialZGeo, matFiligree));
    finialZ.position.set(0, crownApexY + 0.024 * S, 0);
    animGroup.add(finialZ);
    finialZGeo.dispose();

    const finialGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
    const finialGem = makeMesh('scepter_finial_gem', finialGemGeo, matSideGem);
    finialGem.position.set(0, crownApexY + 0.024 * S + L.finialH * 0.52, 0);
    animGroup.add(finialGem);
    finialGemGeo.dispose();

    // 7. Sovereign Floating Core Gem (`core_pivot`, role: 'energy_core')
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, orbCenterY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.8 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 1)));
    const corePair = makeVolumetricShellPair('scepter_sovereign_core', coreGemGeo, matGem, matHalo, {
        coreScale: 0.86, gltfSafeOpaqueCore: true
    });
    corePair.coreMesh.userData.allowFloat = true;
    corePair.haloMesh.userData.allowFloat = true;
    corePivot.add(corePair.group);
    coreGemGeo.dispose();

    // 8. Optional Counter-Rotating Jeweled Orbital Rings (`hasOrbitalRings`)
    if (L.hasOrbitalRings) {
        const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, orbCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.40, 0, 0.26] });
        const ring1Geo = new THREE.TorusGeometry(L.rRing1, 0.0085 * S, 8, 28);
        const ring1Mesh = makeMesh('orbital_ring_inner', ring1Geo, matFiligree);
        ring1Mesh.userData.allowFloat = true;
        ring1Offset.add(ring1Mesh);
        ring1Geo.dispose();

        const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5;
            const pip = makeMesh(`orbital_ring1_gem_${i}`, pipGeo, matSideGem);
            pip.position.set(Math.cos(a) * L.rRing1, Math.sin(a) * L.rRing1, 0);
            pip.userData.allowFloat = true;
            ring1Offset.add(pip);
        }

        const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, orbCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: -14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring2Offset = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [-0.36, 0, -0.32] });
        const ring2Geo = new THREE.TorusGeometry(L.rRing2, 0.0075 * S, 8, 32);
        const ring2Mesh = makeMesh('orbital_ring_outer', ring2Geo, matGold);
        ring2Mesh.userData.allowFloat = true;
        ring2Offset.add(ring2Mesh);
        ring2Geo.dispose();

        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
            const pip = makeMesh(`orbital_ring2_gem_${i}`, pipGeo, matGem, false);
            pip.position.set(Math.cos(a) * L.rRing2, Math.sin(a) * L.rRing2, 0);
            pip.userData.allowFloat = true;
            ring2Offset.add(pip);
        }
        pipGeo.dispose();
    }

    // 9. Pommel Ring & Skinned Royal Velvet Tassel (`tassel_pivot -> tassel_1..3_bone`)
    const pommelRingGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 14);
    const pommelRing = makeMesh('scepter_pommel_ring', pommelRingGeo, matGold);
    pommelRing.position.set(0, gripRes.pommelBottomY - 0.010 * S, 0);
    animGroup.add(pommelRing);
    pommelRingGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.016 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('scepter_royal_tassel', [
        [0, 0, 0],
        [0.008 * S, -0.068 * S, -0.010 * S],
        [0.014 * S, -0.140 * S, -0.016 * S]
    ], [0.015 * S, 0.024 * S, 0.009 * S], matCloth, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // 10. Strongly-Bound Sockets & Analytical Collider
    const tipY = crownApexY + 0.024 * S + L.finialH + 0.015 * S;
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_scepter_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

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