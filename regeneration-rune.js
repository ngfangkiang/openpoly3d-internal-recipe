// Asset: regeneration_rune | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Sculpted emerald regeneration runestone seated in a carved stone-and-brass cradle with glowing vitality sigils and optional orbiting halo.
export const meta = {
    id: 'regeneration_rune',
    name: 'Regeneration Rune',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'buff_powerup'],
    sceneTags: ['rune', 'regeneration', 'healing', 'powerup', 'pickup', 'relic', 'emerald', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        runeHeight: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.46, step: 0.02 },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        hasVitalityMotes: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Regen Rune', values: { rarity: 'epic', accentColor: '', runeHeight: 0.36, hasOrbitRing: true, hasVitalityMotes: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Lesser Mend Stone', values: { rarity: 'rare', accentColor: '', runeHeight: 0.28, hasOrbitRing: false, hasVitalityMotes: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Life Monolith', values: { rarity: 'legendary', accentColor: '', runeHeight: 0.44, hasOrbitRing: true, hasVitalityMotes: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Luminous Night Rune', values: { rarity: 'epic', accentColor: '#00FF9C', runeHeight: 0.38, hasOrbitRing: true, hasVitalityMotes: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Sanctuary Rune', values: { rarity: 'legendary', accentColor: '#7CFF50', runeHeight: 0.36, hasOrbitRing: false, hasVitalityMotes: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['haste_rune_pickup', 'arcane_mana_rune', 'shield_ward_rune', 'vitality_shrine_pedestal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeBeveledExtrude, makeTaperedTube, makeRoundedBox,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const runeHeight = clamp(options.runeHeight, 0.28, 0.46, 0.36);
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const hasVitalityMotes = options.hasVitalityMotes !== undefined ? Boolean(options.hasVitalityMotes) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, runeHeight, hasOrbitRing, hasVitalityMotes, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        rare: { stone: '#5F6A76', jade: '#1E8E6E', brass: '#9CA8B6', glow: '#34E89E', leaf: '#3B9C5C' },
        epic: { stone: '#56606C', jade: '#199E63', brass: '#D4A24C', glow: '#39FF88', leaf: '#44B05B' },
        legendary: { stone: '#49525E', jade: '#17A85B', brass: '#E6B954', glow: '#76FF5B', leaf: '#56C462' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const stoneH = runeHeight * S;
    const stoneW = 0.192 * S;
    const stoneD = 0.072 * S;
    const stoneBevel = 0.012 * S;
    const rBase = 0.136 * S;
    const baseH = 0.074 * S;
    const coreCenterY = baseH + stoneH * 0.44;
    const maxBodyOuterR = Math.max(stoneW * 0.5 + 0.026 * S, rBase);
    const rRingInner = maxBodyOuterR + 0.032 * S;
    const rRingOuter = rRingInner + 0.018 * S;

    const L = strictLayout({
        S, stoneH, stoneW, stoneD, stoneBevel, rBase, baseH, coreCenterY,
        maxBodyOuterR, rRingInner, rRingOuter,
        rBowl: rBase * 0.62,
        rCrownGem: 0.028 * S,
        rMote: 0.017 * S,
        hasOrbitRing, hasVitalityMotes
    });

    const matStone = makeMat('mat_rune_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoMode: 'cool'
    });
    const matJade = makeMat('mat_rune_crystal', 'primary_surface', {
        color: pal.jade, roughness: 0.14, metalness: 0.08, clearcoat: 0.55, clearcoatRoughness: 0.12,
        emissive: pal.jade, emissiveIntensity: nightMode ? 0.22 : 0.06,
        dayEmissive: pal.jade, dayEmissiveIntensity: 0.06,
        nightEmissive: pal.jade, nightEmissiveIntensity: 0.22
    });
    const matBrass = makeMat('mat_rune_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRingBrass = makeMat('mat_rune_ring_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matGlow = makeMat('mat_rune_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matLeaf = makeMat('mat_rune_leaf', 'cloth_accent', {
        color: pal.leaf, roughness: 0.72, metalness: 0.02, aoMode: 'warm'
    });

    const matSigilDecal = makeCanvasDecal('mat_rune_sigil_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = Math.min(w, h) * 0.42;

        ctx.strokeStyle = glowHex;
        ctx.fillStyle = glowHex;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        ctx.lineWidth = w * 0.024;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.stroke();

        ctx.lineWidth = w * 0.012;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.80, 0, Math.PI * 2);
        ctx.stroke();

        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * rOuter * 0.82, cy + Math.sin(a) * rOuter * 0.82);
            ctx.lineTo(cx + Math.cos(a) * rOuter * 0.98, cy + Math.sin(a) * rOuter * 0.98);
            ctx.stroke();
        }

        const armL = rOuter * 0.50;
        const armW = rOuter * 0.17;
        ctx.beginPath();
        ctx.moveTo(cx - armW, cy - armL);
        ctx.lineTo(cx + armW, cy - armL);
        ctx.lineTo(cx + armW, cy - armW);
        ctx.lineTo(cx + armL, cy - armW);
        ctx.lineTo(cx + armL, cy + armW);
        ctx.lineTo(cx + armW, cy + armW);
        ctx.lineTo(cx + armW, cy + armL);
        ctx.lineTo(cx - armW, cy + armL);
        ctx.lineTo(cx - armW, cy + armW);
        ctx.lineTo(cx - armL, cy + armW);
        ctx.lineTo(cx - armL, cy - armW);
        ctx.lineTo(cx - armW, cy - armW);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#E8FFF2';
        ctx.beginPath();
        ctx.moveTo(cx, cy - armW * 0.95);
        ctx.lineTo(cx + armW * 0.95, cy);
        ctx.lineTo(cx, cy + armW * 0.95);
        ctx.lineTo(cx - armW * 0.95, cy);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.018;
        for (const sgn of [-1, 1]) {
            ctx.beginPath();
            ctx.moveTo(cx + sgn * armW * 1.1, cy + armL * 0.82);
            ctx.quadraticCurveTo(cx + sgn * rOuter * 0.56, cy + armL * 0.45, cx + sgn * rOuter * 0.52, cy + armW * 1.45);
            ctx.stroke();
        }
    }, {
        width: 512, height: 512,
        roughness: 0.16, metalness: 0.04,
        alphaTest: 0.35, transparent: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.48,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.48,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rune_stone) matByName.mat_rune_stone.color.set(p.stone);
        if (matByName.mat_rune_leaf) matByName.mat_rune_leaf.color.set(p.leaf);
        if (matByName.mat_rune_brass) matByName.mat_rune_brass.color.set(p.brass);
        if (matByName.mat_rune_ring_brass) matByName.mat_rune_ring_brass.color.set(p.brass);
        if (matByName.mat_rune_crystal) {
            matByName.mat_rune_crystal.color.set(p.jade);
            setDayEmissive(matByName.mat_rune_crystal, p.jade, 0.06);
            setNightEmissive(matByName.mat_rune_crystal, p.jade, 0.22);
        }
        if (matByName.mat_rune_glow) {
            matByName.mat_rune_glow.color.set(g);
            setDayEmissive(matByName.mat_rune_glow, g, 0.45);
            setNightEmissive(matByName.mat_rune_glow, g, 1.55);
        }
        if (matByName.mat_rune_sigil_decal) {
            setDayEmissive(matByName.mat_rune_sigil_decal, g, 0.48);
            setNightEmissive(matByName.mat_rune_sigil_decal, g, 1.50);
        }
    });

    // 1. Primary Pedestal Cradle (grounded at y = 0)
    const baseGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [L.rBase * 0.96, 0], [L.rBase, 0.012 * S],
        [L.rBase * 0.94, L.baseH * 0.56], [L.rBase * 0.78, L.baseH * 0.82],
        [L.rBowl, L.baseH], [L.rBowl * 0.76, L.baseH * 0.62], [0, L.baseH * 0.56]
    ], 8)));
    animGroup.add(markNamedPart(makeMesh('rune_pedestal_base', baseGeo, matStone)));
    baseGeo.dispose();

    const plinthCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.baseH * 0.50], [L.rBase * 0.86, L.baseH * 0.50],
        [L.rBase * 0.88, L.baseH * 0.68], [L.rBase * 0.76, L.baseH * 0.78],
        [0, L.baseH * 0.78]
    ], 8));
    animGroup.add(makeMesh('rune_pedestal_trim', plinthCollarGeo, matBrass));
    plinthCollarGeo.dispose();

    const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.baseH * 0.54], [L.rBowl * 0.82, L.baseH * 0.60],
        [L.rBowl * 1.04, L.baseH + 0.008 * S], [L.rBowl * 0.92, L.baseH + 0.012 * S],
        [L.rBowl * 0.66, L.baseH * 0.70], [0, L.baseH * 0.64]
    ], 12));
    animGroup.add(markNamedPart(makeMesh('rune_pedestal_bowl', bowlGeo, matBrass)));
    bowlGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    const pipGeo = makeFaceted(makeRoundedBox(0.022 * S, 0.014 * S, 0.010 * S, 0.003 * S, 1, 2.2));
    for (let i = 0; i < 4; i++) {
        const angRivet = (i * 0.5 + 0.25) * Math.PI;
        const rivet = makeMesh(`rune_base_rivet_${i + 1}`, rivetGeo, matBrass);
        rivet.position.set(Math.cos(angRivet) * L.rBase * 0.88, L.baseH * 0.58, Math.sin(angRivet) * L.rBase * 0.88);
        animGroup.add(rivet);

        const angPip = i * Math.PI * 0.5;
        const pip = makeMesh(`rune_base_pip_${i + 1}`, pipGeo, matGlow, false);
        pip.position.set(Math.cos(angPip) * L.rBase * 0.94, L.baseH * 0.30, Math.sin(angPip) * L.rBase * 0.94);
        pip.rotation.y = -angPip + Math.PI * 0.5;
        animGroup.add(pip);
    }
    rivetGeo.dispose();
    pipGeo.dispose();

    for (const [idx, sx, sz] of [[1, 1, 1], [2, -1, 1], [3, -1, -1], [4, 1, -1]]) {
        const prongPts = [
            [sx * L.rBase * 0.50, L.baseH * 0.52, sz * L.rBase * 0.50],
            [sx * (L.stoneW * 0.48 + 0.018 * S), L.baseH + L.stoneH * 0.06, sz * (L.stoneD * 0.5 + 0.028 * S)],
            [sx * (L.stoneW * 0.45 + 0.012 * S), L.baseH + L.stoneH * 0.24, sz * (L.stoneD * 0.5 + 0.016 * S)]
        ];
        const prongGeo = makeTaperedTube(prongPts, [0.014 * S, 0.011 * S, 0.006 * S], 10, 6, { profile: 'strap', aspect: 1.35 });
        animGroup.add(makeMesh(`rune_cradle_prong_${idx}`, prongGeo, matBrass));
        prongGeo.dispose();
    }

    // 2. Energy Core Pivot & Hero Sculpted Runestone
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 0.85 }
    });
    markNamedPart(corePivot);

    const tabletPts = [
        [0, -L.stoneH * 0.50],
        [L.stoneW * 0.42, -L.stoneH * 0.18],
        [L.stoneW * 0.50, L.stoneH * 0.16],
        [0, L.stoneH * 0.50],
        [-L.stoneW * 0.50, L.stoneH * 0.16],
        [-L.stoneW * 0.42, -L.stoneH * 0.18]
    ];
    const tabletGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tabletPts, L.stoneD, L.stoneBevel, {
        axis: 'z', cornerRadius: 0.012 * S, cornerSegments: 2, bevelSegments: 2, smoothBevel: false
    }));
    const tabletMesh = markNamedPart(makeMesh('rune_stone_tablet', tabletGeo, matJade));
    corePivot.add(tabletMesh);
    tabletGeo.dispose();

    const stemGeo = makeLatheProfile([
        [0, -L.stoneH * 0.54], [0.024 * S, -L.stoneH * 0.54],
        [0.032 * S, -L.stoneH * 0.42], [0, -L.stoneH * 0.36]
    ], 8);
    corePivot.add(makeMesh('rune_core_stem', stemGeo, matBrass));
    stemGeo.dispose();

    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stoneW * 0.98, 0.022 * S, L.stoneD + L.stoneBevel * 2 + 0.014 * S, 0.006 * S, 2, 2.4));
    const bandMesh = makeMesh('rune_tablet_frame_band', bandGeo, matBrass);
    bandMesh.position.set(0, -L.stoneH * 0.22, 0);
    corePivot.add(bandMesh);
    bandGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.056 * S, L.stoneD + L.stoneBevel * 2 + 0.016 * S, 0.006 * S, 2, 2.3));
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const clasp = makeMesh(`rune_side_clasp_${side}`, claspGeo, matBrass);
        clasp.position.set(sgn * (L.stoneW * 0.48), L.stoneH * 0.14, 0);
        clasp.rotation.z = sgn * -0.18;
        corePivot.add(clasp);
    }
    claspGeo.dispose();

    const crownBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.stoneH * 0.45], [L.rCrownGem * 1.25, L.stoneH * 0.45],
        [L.rCrownGem * 1.12, L.stoneH * 0.52], [0, L.stoneH * 0.52]
    ], 8));
    corePivot.add(makeMesh('rune_crown_bezel', crownBezelGeo, matBrass));
    crownBezelGeo.dispose();

    const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, L.stoneH * 0.50], [L.rCrownGem, L.stoneH * 0.50 + L.rCrownGem * 0.75],
        [0, L.stoneH * 0.50 + L.rCrownGem * 1.85]
    ], 6)));
    corePivot.add(markNamedPart(makeMesh('rune_crown_gem', crownGemGeo, matGlow, false)));
    crownGemGeo.dispose();

    const decalSize = [L.stoneW * 0.58, L.stoneH * 0.48];
    const decalFront = mountSurfaceDecal('rune_sigil_front', tabletMesh, matSigilDecal, decalSize, {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.02 * S], parent: corePivot
    });
    if (decalFront) markNamedPart(decalFront);
    const decalBack = mountSurfaceDecal('rune_sigil_back', tabletMesh, matSigilDecal, decalSize, {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.02 * S], parent: corePivot
    });
    if (decalBack) markNamedPart(decalBack);

    // 3. Optional Orbiting Vitality Halo Ring
    if (L.hasOrbitRing) {
        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.coreCenterY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 16, spinAxis: 'y' }
        });
        markNamedPart(ring1Pivot);
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.22, 0, 0.14] });

        const ringHalfH = 0.011 * S;
        const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rRingInner, -ringHalfH], [L.rRingOuter, -ringHalfH * 0.65],
            [L.rRingOuter, ringHalfH * 0.65], [L.rRingInner, ringHalfH],
            [L.rRingInner, -ringHalfH]
        ], 28));
        const ringMesh = markNamedPart(makeMesh('rune_orbit_ring', ringGeo, matRingBrass));
        ringMesh.userData.allowFloat = true;
        ring1Offset.add(ringMesh);
        ringGeo.dispose();

        const rMid = (L.rRingInner + L.rRingOuter) * 0.5;
        const orbGemGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.020 * S], [0.014 * S, 0], [0, 0.020 * S]
        ], 6)));
        const orbBeadGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
        for (let i = 0; i < 4; i++) {
            const aGem = i * Math.PI * 0.5;
            const orbGem = makeMesh(`rune_ring_gem_${i + 1}`, orbGemGeo, matGlow, false);
            orbGem.position.set(Math.cos(aGem) * (L.rRingOuter + 0.004 * S), 0, Math.sin(aGem) * (L.rRingOuter + 0.004 * S));
            orbGem.userData.allowFloat = true;
            ring1Offset.add(orbGem);

            const aBead = aGem + Math.PI * 0.25;
            const bead = makeMesh(`rune_ring_bead_${i + 1}`, orbBeadGeo, matRingBrass);
            bead.position.set(Math.cos(aBead) * rMid, 0, Math.sin(aBead) * rMid);
            bead.userData.allowFloat = true;
            ring1Offset.add(bead);
        }
        orbGemGeo.dispose();
        orbBeadGeo.dispose();
    }

    // 4. Optional Floating Vitality Motes & Pedestal Sprout Leaves
    if (L.hasVitalityMotes) {
        const moteGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -L.rMote * 1.3], [L.rMote, 0], [0, L.rMote * 1.3]
        ], 6)));
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI + (rand() - 0.5) * 0.14;
            const rMoteOrbit = L.rRingInner + 0.018 * S;
            const yMote = L.stoneH * (i % 2 === 0 ? 0.26 : -0.10) + (rand() - 0.5) * 0.015 * S;
            const mote = makeMesh(`rune_vitality_mote_${i + 1}`, moteGeo, matGlow, false);
            mote.position.set(Math.cos(ang) * rMoteOrbit, yMote, Math.sin(ang) * rMoteOrbit);
            mote.rotation.set((rand() - 0.5) * 0.25, ang, (rand() - 0.5) * 0.25);
            mote.userData.allowFloat = true;
            corePivot.add(mote);
        }
        moteGeo.dispose();

        const leafPts = [
            [0, 0], [0.016 * S, 0.018 * S], [0.014 * S, 0.044 * S],
            [0, 0.062 * S], [-0.014 * S, 0.044 * S], [-0.016 * S, 0.018 * S]
        ];
        const leafGeo = makeBeveledExtrude(leafPts, 0.008 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 });
        for (let i = 0; i < 4; i++) {
            const ang = i * Math.PI * 0.5 + 0.18;
            const leaf = makeMesh(`rune_pedestal_leaf_${i + 1}`, leafGeo, matLeaf);
            leaf.position.set(Math.cos(ang) * L.rBase * 0.72, L.baseH * 0.62, Math.sin(ang) * L.rBase * 0.72);
            leaf.rotation.set(0.42 + (rand() - 0.5) * 0.1, -ang + Math.PI * 0.5, (rand() - 0.5) * 0.12);
            animGroup.add(leaf);
        }
        leafGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.coreCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_regeneration_rune', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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