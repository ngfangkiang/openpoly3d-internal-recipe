// Asset: glowing_buff_totem_skull | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'glowing_buff_totem_skull',
    name: 'Glowing Buff Totem Skull',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'buff_totem', 'powerup_relic'],
    sceneTags: ['totem', 'skull', 'buff', 'powerup', 'relic', 'glowing', 'magic', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        buffType: { type: 'select', group: 'style', default: 'fury', options: ['fury', 'arcane', 'hex'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        totemHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.24, step: 0.06 },
        hasCrownHorns: { type: 'boolean', group: 'structure', default: true },
        hasOrbitRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Fury Totem Skull', values: { buffType: 'fury', accentColor: '', totemHeight: 1.0, hasCrownHorns: true, hasOrbitRings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Arcane Idol', values: { buffType: 'arcane', accentColor: '', totemHeight: 0.82, hasCrownHorns: false, hasOrbitRings: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Grand Hex Sovereign', values: { buffType: 'hex', accentColor: '', totemHeight: 1.24, hasCrownHorns: true, hasOrbitRings: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Luminous Arcane Surge', values: { buffType: 'arcane', accentColor: '#00E5FF', totemHeight: 1.06, hasCrownHorns: true, hasOrbitRings: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Hornless Halo Relic', values: { buffType: 'hex', accentColor: '#FF3B6B', totemHeight: 0.94, hasCrownHorns: false, hasOrbitRings: true, nightMode: false, scale: 1.04 } }
    },
    relatedAssets: ['golden_elixir_flask', 'arcane_crystal_pickup', 'runic_shield_emblem', 'ancient_buff_shrine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeSmoothBlob,
        makeTaperedTube, makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const buffType = pick(options.buffType, ['fury', 'arcane', 'hex'], 'fury');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const totemHeight = clamp(options.totemHeight, 0.82, 1.24, 1.0);
    const hasCrownHorns = options.hasCrownHorns !== undefined ? Boolean(options.hasCrownHorns) : true;
    const hasOrbitRings = options.hasOrbitRings !== undefined ? Boolean(options.hasOrbitRings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ buffType, accentColor, totemHeight, hasCrownHorns, hasOrbitRings, nightMode, scale: S });

    const rarityMap = { fury: 'rare', arcane: 'epic', hex: 'legendary' };
    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'loot_pickup', sceneTags: meta.sceneTags,
        rarity: rarityMap[buffType] || 'epic'
    });

    const PALETTES = {
        fury: { glow: '#FF9E2C', brass: '#D4A24C', stone: '#5B626E', wood: '#6E4726', bone: '#EFE4CE', horn: '#5A4638' },
        arcane: { glow: '#00E5FF', brass: '#B8C4D0', stone: '#4E5869', wood: '#4B3B52', bone: '#F2EFE9', horn: '#474F5E' },
        hex: { glow: '#FF3B6B', brass: '#D9A74A', stone: '#4A4656', wood: '#5A343E', bone: '#EDE1D6', horn: '#4A353C' }
    };
    const pal = PALETTES[buffType] || PALETTES.fury;
    const glowHex = resolveHex(accentColor, pal.glow);

    const H = S * totemHeight;
    const L = strictLayout({
        S, H, hasCrownHorns, hasOrbitRings,
        rPlinthBot: 0.148 * S,
        rPlinthTop: 0.118 * S,
        plinthBaseH: 0.058 * H,
        pedestalH: 0.125 * H,
        rPedestalBot: 0.088 * S,
        rPedestalTop: 0.072 * S,
        cradleY: 0.175 * H,
        rCradle: 0.096 * S,
        cradleH: 0.048 * S,
        rSkull: 0.106 * S,
        skullY: 0.305 * H,
        coreY: 0.312 * H,
        rRing1: (hasCrownHorns ? 0.215 : 0.178) * S,
        rRing2: (hasCrownHorns ? 0.248 : 0.208) * S
    });

    const matStone = makeMat('mat_totem_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matWood = makeMat('mat_totem_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matBone = makeMat('mat_totem_bone', 'organic_skin', {
        color: pal.bone, roughness: 0.46, metalness: 0.02, aoMode: 'warm', microKind: 'horn_bone'
    });
    const matHorn = makeMat('mat_totem_horn', 'secondary_trim', {
        color: pal.horn, roughness: 0.56, metalness: 0.04, microKind: 'horn_bone'
    });
    const matBrass = makeMat('mat_totem_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_totem_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
    });
    const matRing = makeMat('mat_totem_ring', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matGlow = makeMat('mat_totem_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.55,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.55,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matCharm = makeMat('mat_totem_charm', 'cloth_accent', {
        color: '#C93B4B', roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });

    const matRuneDecal = makeCanvasDecal('mat_totem_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 10;
        ctx.lineJoin = 'round';
        ctx.strokeRect(26, 26, w - 52, h - 52);
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 48);
        ctx.lineTo(w * 0.76, h * 0.5);
        ctx.lineTo(w * 0.5, h - 48);
        ctx.lineTo(w * 0.24, h * 0.5);
        ctx.closePath();
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 68);
        ctx.lineTo(w * 0.5, h - 68);
        ctx.moveTo(w * 0.34, h * 0.38);
        ctx.lineTo(w * 0.66, h * 0.38);
        ctx.stroke();
        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, 14, 0, Math.PI * 2);
        ctx.fill();
    }, {
        width: 256, height: 256, roughness: 0.28, metalness: 0.12, transparent: true,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.buffType] || PALETTES.fury;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_totem_stone) matByName.mat_totem_stone.color.set(p.stone);
        if (matByName.mat_totem_wood) matByName.mat_totem_wood.color.set(p.wood);
        if (matByName.mat_totem_bone) matByName.mat_totem_bone.color.set(p.bone);
        if (matByName.mat_totem_horn) matByName.mat_totem_horn.color.set(p.horn);
        if (matByName.mat_totem_brass) matByName.mat_totem_brass.color.set(p.brass);
        if (matByName.mat_totem_ring) matByName.mat_totem_ring.color.set(p.brass);
        if (matByName.mat_totem_glow) {
            matByName.mat_totem_glow.color.set(g);
            setDayEmissive(matByName.mat_totem_glow, g, 0.55);
            setNightEmissive(matByName.mat_totem_glow, g, 1.55);
        }
        if (matByName.mat_totem_rune_decal) {
            setDayEmissive(matByName.mat_totem_rune_decal, g, 0.42);
            setNightEmissive(matByName.mat_totem_rune_decal, g, 1.35);
        }
    });

    // --- Tier 1: Stepped Stone Plinth & Carved Pedestal ---
    const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [L.rPlinthBot, 0], [L.rPlinthBot * 0.96, L.plinthBaseH * 0.48],
        [L.rPlinthTop, L.plinthBaseH * 0.58], [L.rPlinthTop * 0.92, L.plinthBaseH], [0, L.plinthBaseH]
    ], 8)));
    const plinthBase = markNamedPart(makeMesh('totem_plinth_base', plinthGeo, matStone));
    animGroup.add(plinthBase);
    plinthGeo.dispose();

    const plinthCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthBaseH - 0.008 * S], [L.rPlinthTop * 0.96, L.plinthBaseH - 0.008 * S],
        [L.rPlinthTop * 0.99, L.plinthBaseH + 0.012 * S], [L.rPedestalBot * 1.05, L.plinthBaseH + 0.022 * S],
        [0, L.plinthBaseH + 0.022 * S]
    ], 16));
    animGroup.add(makeMesh('totem_plinth_brass_ring', plinthCollarGeo, matBrass));
    plinthCollarGeo.dispose();

    const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthBaseH + 0.010 * S], [L.rPedestalBot, L.plinthBaseH + 0.010 * S],
        [L.rPedestalTop * 0.94, L.plinthBaseH + L.pedestalH * 0.55],
        [L.rPedestalTop * 1.08, L.plinthBaseH + L.pedestalH], [0, L.plinthBaseH + L.pedestalH]
    ], 12));
    animGroup.add(markNamedPart(makeMesh('totem_pedestal_column', pedGeo, matWood)));
    pedGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    const clawGeo = makeRoundedBox(0.026 * S, 0.044 * S, 0.022 * S, 0.006 * S, 2, 2.3);
    const runeStripGeo = makeRoundedBox(0.012 * S, L.pedestalH * 0.62, 0.010 * S, 0.003 * S, 1, 2.2);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const c = Math.cos(ang), s = Math.sin(ang);
        const rivet = makeMesh(`totem_plinth_rivet_${i + 1}`, rivetGeo, matBrass);
        rivet.position.set(c * L.rPlinthTop * 0.94, L.plinthBaseH + 0.008 * S, s * L.rPlinthTop * 0.94);
        animGroup.add(rivet);

        const claw = makeMesh(`totem_plinth_claw_${i + 1}`, clawGeo, matIron);
        claw.position.set(c * L.rPedestalBot * 0.98, L.plinthBaseH + 0.032 * S, s * L.rPedestalBot * 0.98);
        claw.rotation.set(0, -ang + Math.PI * 0.5, 0);
        animGroup.add(claw);

        const strip = makeMesh(`totem_pedestal_rune_${i + 1}`, runeStripGeo, matGlow, false);
        strip.position.set(c * L.rPedestalTop * 0.98, L.plinthBaseH + L.pedestalH * 0.54, s * L.rPedestalTop * 0.98);
        strip.rotation.set(0, -ang + Math.PI * 0.5, 0);
        animGroup.add(strip);
    }
    rivetGeo.dispose();
    clawGeo.dispose();
    runeStripGeo.dispose();

    const plaqueGeo = makeRoundedBox(0.078 * S, 0.072 * S, 0.022 * S, 0.007 * S, 2, 2.3);
    const plaqueF = makeMesh('totem_plinth_plaque_f', plaqueGeo, matStone);
    plaqueF.position.set(0, L.plinthBaseH + L.pedestalH * 0.48, L.rPedestalBot * 0.94);
    animGroup.add(plaqueF);
    mountSurfaceDecal('totem_rune_decal_f', plaqueF, matRuneDecal, [0.062 * S, 0.060 * S], {
        face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const plaqueB = makeMesh('totem_plinth_plaque_b', plaqueGeo, matStone);
    plaqueB.position.set(0, L.plinthBaseH + L.pedestalH * 0.48, -L.rPedestalBot * 0.94);
    animGroup.add(plaqueB);
    mountSurfaceDecal('totem_rune_decal_b', plaqueB, matRuneDecal, [0.062 * S, 0.060 * S], {
        face: '-z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });
    plaqueGeo.dispose();

    // --- Tier 2: Brass Skull Cradle & Energy Core Pivot ---
    const cradleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.cradleY - 0.010 * S], [L.rPedestalTop * 1.12, L.cradleY - 0.010 * S],
        [L.rCradle * 1.04, L.cradleY + L.cradleH * 0.58], [L.rCradle * 0.94, L.cradleY + L.cradleH],
        [L.rCradle * 0.64, L.cradleY + L.cradleH * 0.72], [0, L.cradleY + L.cradleH * 0.55]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('totem_skull_cradle', cradleGeo, matBrass)));
    cradleGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 1.2 }
    });
    const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
    coreCrystalGeo.scale(0.85, 1.35, 0.85);
    corePivot.add(markNamedPart(makeMesh('totem_energy_core', coreCrystalGeo, matGlow, false)));
    coreCrystalGeo.dispose();

    // --- Tier 3: Sculpted Vinyl-Chibi Totem Skull ---
    const craniumGeo = makeSmoothBlob(L.rSkull, {
        wSeg: 18, hSeg: 14, amp: 0.032, freq: 2.2, scaleX: 1.06, scaleY: 0.96, scaleZ: 1.08, seed: 42
    });
    const skullCranium = markNamedPart(makeMesh('totem_skull_cranium', craniumGeo, matBone));
    skullCranium.position.set(0, L.skullY + 0.022 * S, -0.004 * S);
    animGroup.add(skullCranium);
    craniumGeo.dispose();

    const browGeo = makeRoundedBox(L.rSkull * 1.62, 0.046 * S, 0.088 * S, 0.018 * S, 2, 2.4);
    const browMesh = makeMesh('totem_skull_brow', browGeo, matBone);
    browMesh.position.set(0, L.skullY + 0.048 * S, L.rSkull * 0.58);
    browMesh.rotation.set(0.14, 0, 0);
    animGroup.add(browMesh);
    browGeo.dispose();

    const cheekGeo = makeSmoothBlob(0.046 * S, { wSeg: 12, hSeg: 10, amp: 0.04, scaleX: 1.05, scaleY: 0.88, scaleZ: 0.95, seed: 17 });
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const cheek = makeMesh(`totem_skull_cheek_${side}`, cheekGeo, matBone);
        cheek.position.set(sgn * 0.068 * S, L.skullY - 0.022 * S, L.rSkull * 0.56);
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    const maxillaGeo = makeRoundedBox(0.118 * S, 0.066 * S, 0.098 * S, 0.016 * S, 2, 2.35, 0.86);
    const maxilla = markNamedPart(makeMesh('totem_skull_maxilla', maxillaGeo, matBone));
    maxilla.position.set(0, L.skullY - 0.056 * S, L.rSkull * 0.54);
    animGroup.add(maxilla);
    maxillaGeo.dispose();

    const jawGeo = makeRoundedBox(0.104 * S, 0.036 * S, 0.112 * S, 0.012 * S, 2, 2.3);
    const jawMesh = makeMesh('totem_skull_jaw', jawGeo, matIron);
    jawMesh.position.set(0, L.cradleY + L.cradleH + 0.008 * S, L.rSkull * 0.24);
    animGroup.add(jawMesh);
    jawGeo.dispose();

    const toothGeo = makeRoundedBox(0.019 * S, 0.026 * S, 0.018 * S, 0.005 * S, 1, 2.3);
    for (let i = 0; i < 4; i++) {
        const tx = (-1.5 + i) * 0.024 * S;
        const tooth = makeMesh(`totem_skull_tooth_${i + 1}`, toothGeo, matBone);
        tooth.position.set(tx, L.skullY - 0.092 * S, L.rSkull * 0.88 - Math.abs(tx) * 0.16);
        tooth.rotation.set(0, -tx * 2.2, (rand() - 0.5) * 0.07);
        animGroup.add(tooth);
    }
    toothGeo.dispose();

    const nasalGeo = makeBeveledExtrude([[0, 0.022 * S], [-0.017 * S, -0.014 * S], [0.017 * S, -0.014 * S]], 0.018 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 });
    const nasalMesh = makeMesh('totem_skull_nasal', nasalGeo, matIron);
    nasalMesh.position.set(0, L.skullY - 0.028 * S, L.rSkull * 0.96);
    animGroup.add(nasalMesh);
    nasalGeo.dispose();

    const socketRimGeo = makeLatheProfile([
        [0.018 * S, 0], [0.038 * S, 0], [0.038 * S, 0.016 * S], [0.022 * S, 0.018 * S], [0.018 * S, 0.004 * S]
    ], 14);
    const eyeOrbGeo = new THREE.SphereGeometry(0.024 * S, 12, 10);
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const rim = makeMesh(`totem_eye_socket_${side}`, socketRimGeo, matIron);
        rim.position.set(sgn * 0.044 * S, L.skullY + 0.006 * S, L.rSkull * 0.86);
        rim.rotation.set(Math.PI * 0.5, 0, -sgn * 0.24);
        animGroup.add(rim);

        const eye = markNamedPart(makeMesh(`totem_eye_glow_${side}`, eyeOrbGeo, matGlow, false));
        eye.position.set(sgn * 0.044 * S, L.skullY + 0.006 * S, L.rSkull * 0.92);
        animGroup.add(eye);
    }
    socketRimGeo.dispose();
    eyeOrbGeo.dispose();

    const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0.036 * S], [0.024 * S, 0], [0, -0.028 * S], [-0.024 * S, 0]
    ], 0.016 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 }));
    const foreheadCrest = makeMesh('totem_forehead_crest', crestGeo, matBrass);
    foreheadCrest.position.set(0, L.skullY + 0.068 * S, L.rSkull * 0.88);
    foreheadCrest.rotation.set(-0.22, 0, 0);
    animGroup.add(foreheadCrest);
    crestGeo.dispose();

    const browGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
    const browGem = makeMesh('totem_forehead_gem', browGemGeo, matGlow, false);
    browGem.position.set(0, L.skullY + 0.070 * S, L.rSkull * 0.98);
    animGroup.add(browGem);
    browGemGeo.dispose();

    // Back-3/4 & Top-Down Detail: Occipital Spine Plate, Ridge Studs & Asymmetric Side Charm
    const backPlateGeo = makeRoundedBox(0.082 * S, 0.118 * S, 0.028 * S, 0.009 * S, 2, 2.3);
    const backPlate = makeMesh('totem_occipital_plate', backPlateGeo, matBrass);
    backPlate.position.set(0, L.skullY + 0.012 * S, -L.rSkull * 0.96);
    backPlate.rotation.set(-0.14, 0, 0);
    animGroup.add(backPlate);
    backPlateGeo.dispose();

    const spineStudGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.022 * S, 0.028 * S, 0.006 * S, 1, 2.2));
    for (let i = 0; i < 3; i++) {
        const ang = -0.35 + i * 0.52;
        const stud = makeMesh(`totem_spine_stud_${i + 1}`, spineStudGeo, matBrass);
        stud.position.set(0, L.skullY + 0.022 * S + Math.cos(ang) * L.rSkull * 0.94, -0.004 * S - Math.sin(ang) * L.rSkull * 0.98);
        stud.rotation.set(-ang, 0, 0);
        animGroup.add(stud);
    }
    spineStudGeo.dispose();

    const backRingPts = [];
    for (let k = 0; k < 14; k++) {
        const a = (k / 14) * Math.PI * 2;
        backRingPts.push([Math.cos(a) * 0.030 * S, Math.sin(a) * 0.030 * S, 0]);
    }
    const backRingGeo = makeTaperedTube(backRingPts, 0.0065 * S, 16, 6, { closed: true });
    const backRing = makeMesh('totem_back_ring', backRingGeo, matIron);
    backRing.position.set(0, L.skullY - 0.042 * S, -L.rSkull * 1.08);
    backRing.rotation.set(0.28, 0, 0);
    animGroup.add(backRing);
    backRingGeo.dispose();

    const charmGeo = makeRoundedBox(0.012 * S, 0.056 * S, 0.036 * S, 0.004 * S, 1, 2.3);
    const charmTag = makeMesh('totem_side_charm_tag', charmGeo, matCharm);
    charmTag.position.set(L.rSkull * 1.04, L.skullY - 0.038 * S, 0.012 * S);
    charmTag.rotation.set(0.08, 0.15, -0.22);
    animGroup.add(charmTag);
    charmGeo.dispose();

    const charmPinGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    const charmPin = makeMesh('totem_side_charm_pin', charmPinGeo, matBrass);
    charmPin.position.set(L.rSkull * 0.98, L.skullY - 0.010 * S, 0.010 * S);
    animGroup.add(charmPin);
    charmPinGeo.dispose();

    // --- Tier 4A: Optional Crown Horns & Diadem (Structure Knob 1) ---
    if (L.hasCrownHorns) {
        const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0.018 * S, 0], [0.036 * S, 0], [0.034 * S, 0.028 * S], [0.022 * S, 0.032 * S], [0, 0.030 * S]
        ], 12));
        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const collar = makeMesh(`totem_horn_collar_${side}`, collarGeo, matBrass);
            collar.position.set(sgn * L.rSkull * 0.78, L.skullY + 0.072 * S, -0.008 * S);
            collar.rotation.set(-0.22, 0, -sgn * 0.88);
            animGroup.add(collar);

            const hornPts = [
                [sgn * L.rSkull * 0.68, L.skullY + 0.068 * S, -0.008 * S],
                [sgn * L.rSkull * 1.24, L.skullY + 0.118 * S, -0.026 * S],
                [sgn * L.rSkull * 1.48, L.skullY + 0.188 * S, -0.018 * S],
                [sgn * L.rSkull * 1.18, L.skullY + 0.244 * S, 0.026 * S]
            ];
            const hornGeo = makeTaperedTube(hornPts, [0.028 * S, 0.024 * S, 0.016 * S, 0.005 * S], 14, 8, { profile: 'round' });
            animGroup.add(markNamedPart(makeMesh(`totem_horn_${side}`, hornGeo, matHorn)));
            hornGeo.dispose();
        }
        collarGeo.dispose();

        const diademPts = [];
        for (let k = 0; k <= 8; k++) {
            const t = (k / 8) * Math.PI;
            diademPts.push([Math.cos(t) * L.rSkull * 0.88, L.skullY + 0.062 * S + Math.sin(t) * 0.068 * S, 0.016 * S]);
        }
        const diademGeo = makeTaperedTube(diademPts, 0.011 * S, 14, 6, { profile: 'strap' });
        animGroup.add(makeMesh('totem_crown_diadem', diademGeo, matBrass));
        diademGeo.dispose();
    }

    // --- Tier 4B: Optional Orbiting Buff Rune Rings (Structure Knob 2) ---
    if (L.hasOrbitRings) {
        const buildRingPts = (rad, count) => {
            const pts = [];
            for (let k = 0; k < count; k++) {
                const a = (k / count) * Math.PI * 2;
                pts.push([Math.cos(a) * rad, 0, Math.sin(a) * rad]);
            }
            return pts;
        };

        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.skullY + 0.010 * S, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 20, spinAxis: 'y' }
        });
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.22, 0, 0.14] });
        const ring1Geo = makeTaperedTube(buildRingPts(L.rRing1, 24), 0.0075 * S, 28, 6, { closed: true, profile: 'strap' });
        const ring1Mesh = markNamedPart(makeMesh('totem_orbit_ring_1', ring1Geo, matRing));
        ring1Mesh.userData.allowFloat = true;
        ring1Offset.add(ring1Mesh);
        ring1Geo.dispose();

        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
        shardGeo.scale(0.75, 1.45, 0.75);
        for (let i = 0; i < 3; i++) {
            const a = (i / 3) * Math.PI * 2;
            const shard = makeMesh(`totem_orbit_shard_${i + 1}`, shardGeo, matGlow, false);
            shard.position.set(Math.cos(a) * L.rRing1, 0, Math.sin(a) * L.rRing1);
            shard.userData.allowFloat = true;
            ring1Offset.add(shard);
        }
        shardGeo.dispose();

        const ring2Pivot = mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.skullY + 0.010 * S, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: -14, spinAxis: 'y' }
        });
        const ring2Offset = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [-0.24, 0, -0.18] });
        const ring2Geo = makeTaperedTube(buildRingPts(L.rRing2, 24), 0.0055 * S, 28, 6, { closed: true, profile: 'round' });
        const ring2Mesh = markNamedPart(makeMesh('totem_orbit_ring_2', ring2Geo, matGlow, false));
        ring2Mesh.userData.allowFloat = true;
        ring2Offset.add(ring2Mesh);
        ring2Geo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.skullY, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('vfx_origin', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });
    addAutoCollider(plinthBase, { name: 'col_totem_plinth', type: 'box', parentNode: animGroup, layer: 'pickup' });
    addAutoCollider(skullCranium, { name: 'col_totem_skull', type: 'sphere', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}