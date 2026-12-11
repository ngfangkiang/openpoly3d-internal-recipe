// Asset: bounty_gold_rune | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Faceted sovereign gold bounty rune hovering in a 4-prong gilded cradle over a carved stone plinth with gyroscopic rune rings and coin stack.
// Rig: handheld_showcase (core_pivot + ring_1_pivot + ring_2_pivot + pickup_center socket).

export const meta = {
    id: 'bounty_gold_rune',
    name: 'Bounty Gold Rune',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'currency_bounty', 'powerup_relic'],
    sceneTags: ['bounty', 'gold', 'rune', 'powerup', 'pickup', 'relic', 'coin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coreHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        hasOrbitRings: { type: 'boolean', group: 'structure', default: true },
        hasCoinStack: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sovereign Bounty',
            values: { rarity: 'legendary', accentColor: '', coreHeight: 1.0, hasOrbitRings: true, hasCoinStack: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Rune',
            values: { rarity: 'rare', accentColor: '', coreHeight: 0.80, hasOrbitRings: false, hasCoinStack: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Hoard Relic',
            values: { rarity: 'legendary', accentColor: '', coreHeight: 1.22, hasOrbitRings: true, hasCoinStack: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Nocturnal Gleam',
            values: { rarity: 'epic', accentColor: '#FF9E2C', coreHeight: 1.05, hasOrbitRings: true, hasCoinStack: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Azure Mint Hoard',
            values: { rarity: 'epic', accentColor: '#00E5FF', coreHeight: 1.15, hasOrbitRings: false, hasCoinStack: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['golden_elixir_flask', 'arcane_haste_rune', 'stylized_treasure_chest', 'golden_bounty_pouch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coreHeight = clamp(options.coreHeight, 0.80, 1.25, 1.0);
    const hasOrbitRings = options.hasOrbitRings !== undefined ? Boolean(options.hasOrbitRings) : true;
    const hasCoinStack = options.hasCoinStack !== undefined ? Boolean(options.hasCoinStack) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, coreHeight, hasOrbitRings, hasCoinStack, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { stone: '#586170', velvet: '#2F6FD6', gold: '#C8B06B', brass: '#B69A54', coin: '#E5C35A', core: '#FFD166', shell: '#FFF0B8' },
        epic: { stone: '#414856', velvet: '#7C3AED', gold: '#DDA43B', brass: '#C78E2E', coin: '#F2C037', core: '#FF9E2C', shell: '#FFE2A8' },
        legendary: { stone: '#363E4D', velvet: '#C93B4B', gold: '#E8B838', brass: '#D4A24C', coin: '#FFD24C', core: '#FFB703', shell: '#FFF3C4' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const coreHex = resolveHex(accentColor, pal.core);

    const coreHalfH = 0.145 * coreHeight * S;
    const plinthH = 0.072 * S;
    const rCore = 0.088 * S;
    const rShell = 0.104 * S;
    const L = strictLayout({
        S,
        plinthH,
        rBase: 0.142 * S,
        rCollar: 0.122 * S,
        rCap: 0.110 * S,
        rPad: 0.086 * S,
        coreHalfH,
        rCore,
        rShell,
        coreY: plinthH + coreHalfH + 0.068 * S,
        rRing1: Math.max(rShell, coreHalfH * 0.72) + 0.044 * S,
        rRing2: Math.max(rShell, coreHalfH * 0.72) + 0.068 * S,
        rCoin: 0.036 * S,
        coinH: 0.011 * S
    });

    const matStone = makeMat('mat_plinth_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.04, microKind: 'stone', weathering: 'subtle'
    });
    const matVelvet = makeMat('mat_velvet_pad', 'cloth_accent', {
        color: pal.velvet, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGold = makeMat('mat_gold_hardware', 'metal_hardware', {
        color: pal.gold, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRing = makeMat('mat_ring_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matCoin = makeMat('mat_bounty_coin', 'primary_surface', {
        color: pal.coin, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matCore = makeMat('mat_rune_core', 'emissive_core', {
        color: coreHex, roughness: 0.14, metalness: 0.24,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.42,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.42,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true, aoAxis: 'uniform'
    });
    const matShell = makeMat('mat_rune_shell', 'glass_clear', {
        color: pal.shell, roughness: 0.09, metalness: 0.12,
        transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
    });

    const decalBountySigil = makeCanvasDecal('decal_bounty_sigil', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#3B2610';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#FFD24C';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF0B8';
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.62);
        ctx.lineTo(cx + r * 0.36, cy);
        ctx.lineTo(cx, cy + r * 0.62);
        ctx.lineTo(cx - r * 0.36, cy);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#E89B1C';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.16, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.26, metalness: 0.45, dayEmissive: '#FFB703', dayEmissiveIntensity: 0.18, nightEmissive: '#FFB703', nightEmissiveIntensity: 0.85, nightUseAccent: true });

    const decalPlinthCrest = makeCanvasDecal('decal_plinth_crest', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.45;
        ctx.strokeStyle = '#E8B838';
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.025;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.62, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.64, cy + Math.sin(a) * r * 0.64);
            ctx.lineTo(cx + Math.cos(a) * r * 0.86, cy + Math.sin(a) * r * 0.86);
            ctx.stroke();
        }
        ctx.fillStyle = '#FFD24C';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.18, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.35, metalness: 0.40 });

    const decalCoinMint = makeCanvasDecal('decal_coin_mint', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.strokeStyle = '#9C6B16';
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.80, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF3C4';
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4 - Math.PI * 0.5;
            const rad = i % 2 === 0 ? r * 0.52 : r * 0.22;
            const px = cx + Math.cos(a) * rad;
            const py = cy + Math.sin(a) * rad;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.24, metalness: 0.52 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.core);
        if (matByName.mat_plinth_stone) matByName.mat_plinth_stone.color.set(p.stone);
        if (matByName.mat_velvet_pad) matByName.mat_velvet_pad.color.set(p.velvet);
        if (matByName.mat_gold_hardware) matByName.mat_gold_hardware.color.set(p.gold);
        if (matByName.mat_ring_brass) matByName.mat_ring_brass.color.set(p.brass);
        if (matByName.mat_bounty_coin) matByName.mat_bounty_coin.color.set(p.coin);
        if (matByName.mat_rune_shell) matByName.mat_rune_shell.color.set(p.shell);
        if (matByName.mat_rune_core) {
            matByName.mat_rune_core.color.set(g);
            setDayEmissive(matByName.mat_rune_core, g, 0.42);
            setNightEmissive(matByName.mat_rune_core, g, 1.45);
        }
        if (matByName.decal_bounty_sigil) {
            setDayEmissive(matByName.decal_bounty_sigil, g, 0.18);
            setNightEmissive(matByName.decal_bounty_sigil, g, 0.85);
        }
    });

    // ---- 1. Carved Octagonal Stone Pedestal & Gold Hardware ----
    const plinthBaseGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [L.rBase, 0], [L.rBase * 0.96, L.plinthH * 0.36],
        [L.rCollar, L.plinthH * 0.48], [0, L.plinthH * 0.48]
    ], 8)));
    animGroup.add(markNamedPart(makeMesh('rune_plinth_base', plinthBaseGeo, matStone)));
    plinthBaseGeo.dispose();

    const plinthCollarGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, L.plinthH * 0.42], [L.rCollar * 0.94, L.plinthH * 0.42],
        [L.rCap, L.plinthH * 0.84], [0, L.plinthH * 0.84]
    ], 8)));
    animGroup.add(makeMesh('rune_plinth_collar', plinthCollarGeo, matStone));
    plinthCollarGeo.dispose();

    const plinthCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthH * 0.78], [L.rCap * 0.95, L.plinthH * 0.78],
        [L.rCap * 0.98, L.plinthH * 0.94], [L.rPad * 1.06, L.plinthH], [0, L.plinthH]
    ], 16));
    animGroup.add(makeMesh('rune_plinth_cap', plinthCapGeo, matGold));
    plinthCapGeo.dispose();

    const plinthTrimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthH * 0.34], [L.rBase * 1.02, L.plinthH * 0.34],
        [L.rBase * 1.02, L.plinthH * 0.44], [L.rCollar * 0.96, L.plinthH * 0.48], [0, L.plinthH * 0.48]
    ], 8));
    animGroup.add(makeMesh('rune_plinth_trim', plinthTrimGeo, matGold));
    plinthTrimGeo.dispose();

    const padGeo = makeLatheProfile([
        [0, L.plinthH - 0.004 * S], [L.rPad, L.plinthH - 0.004 * S],
        [L.rPad * 0.96, L.plinthH + 0.008 * S], [0, L.plinthH + 0.008 * S]
    ], 16);
    const padMesh = markNamedPart(makeMesh('plinth_velvet_pad', padGeo, matVelvet));
    animGroup.add(padMesh);
    padGeo.dispose();

    mountSurfaceDecal('plinth_top_seal_decal', padMesh, decalPlinthCrest, [L.rPad * 1.65, L.rPad * 1.65], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, parent: animGroup
    });

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.036 * S, 0.022 * S, 0.006 * S, 2, 2.3));
    const rivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const c = Math.cos(ang), s = Math.sin(ang);
        const clasp = makeMesh(`plinth_clasp_${i + 1}`, claspGeo, matGold);
        clasp.position.set(c * (L.rBase * 0.92), L.plinthH * 0.36, s * (L.rBase * 0.92));
        clasp.rotation.y = Math.atan2(c, s);
        animGroup.add(clasp);

        const rivet = makeMesh(`plinth_rivet_${i + 1}`, rivetGeo, matCoin);
        rivet.position.set(c * (L.rBase * 1.00), L.plinthH * 0.38, s * (L.rBase * 1.00));
        animGroup.add(rivet);
    }
    claspGeo.dispose();
    rivetGeo.dispose();

    // ---- 2. Four-Pronged Sculpted Gold Cradle ----
    const tipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const c = Math.cos(ang), s = Math.sin(ang);
        const prongPts = [
            [c * (L.rCap * 0.78), L.plinthH * 0.72, s * (L.rCap * 0.78)],
            [c * (L.rCap * 1.04), L.plinthH + 0.048 * S, s * (L.rCap * 1.04)],
            [c * (L.rShell + 0.028 * S), L.coreY - L.coreHalfH * 0.28, s * (L.rShell + 0.028 * S)],
            [c * (L.rShell + 0.018 * S), L.coreY + L.coreHalfH * 0.22, s * (L.rShell + 0.018 * S)]
        ];
        const prongGeo = bakeConvexEdgeHighlight(makeTaperedTube(prongPts, [0.015 * S, 0.013 * S, 0.010 * S, 0.007 * S], 12, 6, { profile: 'strap' }));
        animGroup.add(makeMesh(`cradle_prong_${i + 1}`, prongGeo, matGold));
        prongGeo.dispose();

        const tip = makeMesh(`cradle_tip_${i + 1}`, tipGeo, matCoin);
        const lastPt = prongPts[prongPts.length - 1];
        tip.position.set(lastPt[0], lastPt[1] + 0.008 * S, lastPt[2]);
        tip.rotation.y = ang;
        animGroup.add(tip);
    }
    tipGeo.dispose();

    // ---- 3. Hovering Bounty Gold Rune Core (core_pivot) ----
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: {
            spinRpm: roleProfile.idleMotion ? roleProfile.idleMotion.spinRpm : 14,
            spinAxis: 'y',
            bobAmpMeters: 0.022 * S,
            bobHz: 0.8
        }
    });
    const coreOffset = makeOffsetGroup(corePivot, 'core_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

    const innerCoreGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -L.coreHalfH * 0.84],
        [L.rCore * 0.62, -L.coreHalfH * 0.42],
        [L.rCore, 0],
        [L.rCore * 0.62, L.coreHalfH * 0.42],
        [0, L.coreHalfH * 0.84]
    ], 8)));
    const innerCoreMesh = markNamedPart(makeMesh('rune_crystal_inner', innerCoreGeo, matCore, false));
    innerCoreMesh.userData.allowFloat = true;
    coreOffset.add(innerCoreMesh);
    innerCoreGeo.dispose();

    const outerShellGeo = makeFaceted(makeLatheProfile([
        [0, -L.coreHalfH],
        [L.rShell * 0.64, -L.coreHalfH * 0.48],
        [L.rShell, 0],
        [L.rShell * 0.64, L.coreHalfH * 0.48],
        [0, L.coreHalfH]
    ], 8));
    const outerShellMesh = markNamedPart(makeMesh('rune_crystal_outer', outerShellGeo, matShell, false));
    outerShellMesh.userData.allowFloat = true;
    coreOffset.add(outerShellMesh);
    outerShellGeo.dispose();

    const waistBandGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [L.rShell * 0.92, -0.020 * S],
        [L.rShell * 1.12, -0.015 * S],
        [L.rShell * 1.12, 0.015 * S],
        [L.rShell * 0.92, 0.020 * S]
    ], 8)));
    const waistBandMesh = markNamedPart(makeMesh('rune_waist_band', waistBandGeo, matGold));
    waistBandMesh.userData.allowFloat = true;
    coreOffset.add(waistBandMesh);
    waistBandGeo.dispose();

    const bandStudGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const stud = makeMesh(`rune_band_stud_${i + 1}`, bandStudGeo, matCoin);
        stud.position.set(Math.cos(ang) * L.rShell * 1.10, 0, Math.sin(ang) * L.rShell * 1.10);
        stud.userData.allowFloat = true;
        coreOffset.add(stud);
    }
    bandStudGeo.dispose();

    const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.008 * S], [0.044 * S, -0.008 * S], [0.048 * S, 0],
        [0.044 * S, 0.010 * S], [0, 0.010 * S]
    ], 16));
    medGeo.rotateX(Math.PI * 0.5);

    const medFront = markNamedPart(makeMesh('rune_medallion_front', medGeo, matGold));
    medFront.position.set(0, 0, L.rShell * 1.06);
    medFront.userData.allowFloat = true;
    coreOffset.add(medFront);

    const medBack = markNamedPart(makeMesh('rune_medallion_back', medGeo, matGold));
    medBack.position.set(0, 0, -L.rShell * 1.06);
    medBack.rotation.y = Math.PI;
    medBack.userData.allowFloat = true;
    coreOffset.add(medBack);
    medGeo.dispose();

    const sigilFront = mountSurfaceDecal('rune_sigil_decal_front', medFront, decalBountySigil, [0.076 * S, 0.076 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: coreOffset
    });
    if (sigilFront) sigilFront.userData.allowFloat = true;

    const sigilBack = mountSurfaceDecal('rune_sigil_decal_back', medBack, decalBountySigil, [0.076 * S, 0.076 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, parent: coreOffset
    });
    if (sigilBack) sigilBack.userData.allowFloat = true;

    const crownCapGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, L.coreHalfH * 0.72], [L.rShell * 0.34, L.coreHalfH * 0.72],
        [L.rShell * 0.20, L.coreHalfH * 0.96], [0, L.coreHalfH * 1.12]
    ], 8)));
    const crownCap = makeMesh('rune_crown_cap', crownCapGeo, matGold);
    crownCap.userData.allowFloat = true;
    coreOffset.add(crownCap);
    crownCapGeo.dispose();

    const botCapGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -L.coreHalfH * 1.12], [L.rShell * 0.20, -L.coreHalfH * 0.96],
        [L.rShell * 0.34, -L.coreHalfH * 0.72], [0, -L.coreHalfH * 0.72]
    ], 8)));
    const botCap = makeMesh('rune_bottom_cap', botCapGeo, matGold);
    botCap.userData.allowFloat = true;
    coreOffset.add(botCap);
    botCapGeo.dispose();

    // ---- 4. Twin Gyroscopic Orbiting Rune Rings (Structure Knob) ----
    if (hasOrbitRings) {
        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.coreY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 20, spinAxis: 'y' }
        });
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.38, 0, 0.22], pos: [0, 0, 0] });

        const r1Geo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rRing1, -0.009 * S], [L.rRing1 + 0.014 * S, -0.006 * S],
            [L.rRing1 + 0.014 * S, 0.006 * S], [L.rRing1, 0.009 * S],
            [L.rRing1, -0.009 * S]
        ], 24));
        const ring1Mesh = markNamedPart(makeMesh('orbit_ring_inner', r1Geo, matRing));
        ring1Mesh.userData.allowFloat = true;
        ring1Offset.add(ring1Mesh);
        r1Geo.dispose();

        const sparkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
        for (let i = 0; i < 2; i++) {
            const ang = i * Math.PI;
            const gem = makeMesh(`ring_1_gem_${i + 1}`, sparkGeo, matCore, false);
            gem.position.set(Math.cos(ang) * (L.rRing1 + 0.007 * S), 0, Math.sin(ang) * (L.rRing1 + 0.007 * S));
            gem.userData.allowFloat = true;
            ring1Offset.add(gem);
        }

        const ring2Pivot = mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.coreY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: -14, spinAxis: 'y' }
        });
        const ring2Offset = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [-0.42, 0.50, -0.28], pos: [0, 0, 0] });

        const r2Geo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rRing2, -0.007 * S], [L.rRing2 + 0.012 * S, -0.005 * S],
            [L.rRing2 + 0.012 * S, 0.005 * S], [L.rRing2, 0.007 * S],
            [L.rRing2, -0.007 * S]
        ], 24));
        const ring2Mesh = markNamedPart(makeMesh('orbit_ring_outer', r2Geo, matGold));
        ring2Mesh.userData.allowFloat = true;
        ring2Offset.add(ring2Mesh);
        r2Geo.dispose();

        for (let i = 0; i < 2; i++) {
            const ang = i * Math.PI + Math.PI * 0.5;
            const gem = makeMesh(`ring_2_gem_${i + 1}`, sparkGeo, matCoin);
            gem.position.set(Math.cos(ang) * (L.rRing2 + 0.006 * S), 0, Math.sin(ang) * (L.rRing2 + 0.006 * S));
            gem.userData.allowFloat = true;
            ring2Offset.add(gem);
        }
        sparkGeo.dispose();
    }

    // ---- 5. Asymmetric Bounty Coin Stack (Structure Knob) ----
    if (hasCoinStack) {
        const coinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rCoin * 0.94, 0], [L.rCoin, L.coinH * 0.25],
            [L.rCoin, L.coinH * 0.75], [L.rCoin * 0.94, L.coinH], [0, L.coinH]
        ], 16));

        const coinSpecs = [
            { name: 'bounty_coin_1', x: -0.105 * S, y: 0, z: 0.118 * S, rx: 0, rz: 0 },
            { name: 'bounty_coin_2', x: -0.102 * S, y: L.coinH * 0.96, z: 0.115 * S, rx: (rand() - 0.5) * 0.04, rz: (rand() - 0.5) * 0.04 },
            { name: 'bounty_coin_3', x: -0.106 * S, y: L.coinH * 1.92, z: 0.119 * S, rx: (rand() - 0.5) * 0.04, rz: (rand() - 0.5) * 0.04 },
            { name: 'bounty_coin_4', x: 0.115 * S, y: 0, z: -0.105 * S, rx: 0, rz: 0 },
            { name: 'bounty_coin_5', x: 0.112 * S, y: L.coinH * 0.96, z: -0.108 * S, rx: (rand() - 0.5) * 0.05, rz: (rand() - 0.5) * 0.05 }
        ];

        let topFrontCoin = null;
        for (const spec of coinSpecs) {
            const coin = makeMesh(spec.name, coinGeo, matCoin);
            coin.position.set(spec.x, spec.y, spec.z);
            coin.rotation.set(spec.rx, rand() * Math.PI * 2, spec.rz);
            animGroup.add(coin);
            if (spec.name === 'bounty_coin_3') topFrontCoin = coin;
        }
        coinGeo.dispose();

        if (topFrontCoin) {
            mountSurfaceDecal('bounty_coin_top_decal', topFrontCoin, decalCoinMint, [L.rCoin * 1.65, L.rCoin * 1.65], {
                face: '+y', shape: 'circle', surfaceOffset: 0.0035, parent: animGroup
            });
        }
    }

    addSocket('pickup_center', animGroup, [0, L.coreY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_bounty_rune', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}