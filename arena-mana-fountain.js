// Asset: arena_mana_fountain | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Monumental vinyl-chibi MOBA/RTS Arena Mana Fountain with stepped octagonal dais,
// tiered glowing mana basin, runic conduit pillars, asymmetric mana valve & banner, and rotary crystal core.

export const meta = {
    id: 'arena_mana_fountain',
    name: 'Arena Mana Fountain',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['mana_regeneration', 'rotary_crystal', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['arena', 'moba', 'fountain', 'mana', 'shrine', 'rts', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'arcane_cobalt', options: ['arcane_cobalt', 'emerald_sanctum', 'amethyst_citadel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        basinRadius: { type: 'number', group: 'proportion', default: 2.1, min: 1.75, max: 2.55, step: 0.2 },
        pillarCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 6, step: 1 },
        hasArcaneRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Arcane Cobalt Fountain',
            values: { colorway: 'arcane_cobalt', accentColor: '', basinRadius: 2.1, pillarCount: 4, hasArcaneRings: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Arena Shrine',
            values: { colorway: 'arcane_cobalt', accentColor: '', basinRadius: 1.75, pillarCount: 3, hasArcaneRings: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Citadel Well',
            values: { colorway: 'amethyst_citadel', accentColor: '', basinRadius: 2.55, pillarCount: 6, hasArcaneRings: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Sanctum Night Surge',
            values: { colorway: 'emerald_sanctum', accentColor: '#00E5FF', basinRadius: 2.1, pillarCount: 5, hasArcaneRings: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Amethyst Open Well',
            values: { colorway: 'amethyst_citadel', accentColor: '#FF3B6B', basinRadius: 2.35, pillarCount: 4, hasArcaneRings: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['arena_healing_obelisk', 'arena_ward_totem', 'arena_arcane_turret', 'arena_spawn_pedestal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
        makeVolumetricShellPair, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, bindAutoSkinByAxis, inferWorldTerrainRoleProfile,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['arcane_cobalt', 'emerald_sanctum', 'amethyst_citadel'], 'arcane_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const basinRadius = clamp(options.basinRadius, 1.75, 2.55, 2.1);
    const pillarCount = clampInt(options.pillarCount, 3, 6, 4);
    const hasArcaneRings = options.hasArcaneRings !== undefined ? Boolean(options.hasArcaneRings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, basinRadius, pillarCount, hasArcaneRings, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        arcane_cobalt: {
            stone: '#7E8796', stoneDark: '#4D5563', brass: '#D6A64E', iron: '#3A424E',
            banner: '#2A5EC2', mana: '#26D8FF', manaDeep: '#1078C8', glow: '#00E5FF'
        },
        emerald_sanctum: {
            stone: '#838C86', stoneDark: '#4B5751', brass: '#CFA452', iron: '#394540',
            banner: '#2B8556', mana: '#38F2A8', manaDeep: '#128E68', glow: '#38F2A8'
        },
        amethyst_citadel: {
            stone: '#7B778C', stoneDark: '#49455A', brass: '#DEB05B', iron: '#3B384A',
            banner: '#7B34A8', mana: '#D95BFF', manaDeep: '#7C26B8', glow: '#E66BFF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.arcane_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rBasin = basinRadius * S;
    const step1H = 0.22 * S;
    const step2H = 0.20 * S;
    const daisTopY = step1H + step2H;
    const basinH = 0.72 * S;
    const basinTopY = daisTopY + basinH;
    const pedTopY = daisTopY + 1.88 * S;
    const coreCenterY = pedTopY + 1.18 * S;
    const rCrystal = 0.34 * S;
    const crystalHalfH = 0.62 * S;

    const L = strictLayout({
        S,
        pillarCount,
        hasArcaneRings,
        rBasin,
        rBasinInner: rBasin - 0.24 * S,
        rPlinth1: rBasin + 0.56 * S,
        rPlinth2: rBasin + 0.28 * S,
        step1H,
        step2H,
        daisTopY,
        basinH,
        basinTopY,
        poolY: daisTopY + basinH - 0.14 * S,
        rSpireBase: 0.64 * S,
        rUpperBowl: 0.78 * S,
        pedTopY,
        upperPoolY: pedTopY - 0.08 * S,
        coreCenterY,
        rCrystal,
        crystalHalfH,
        rRingInner: 0.72 * S,
        rRingOuter: 1.02 * S,
        topY: coreCenterY + crystalHalfH + (hasArcaneRings ? 0.42 * S : 0.18 * S)
    });

    const matStone = makeMat('mat_fountain_stone', 'stone_mineral', {
        color: pal.stone, roughness: roleProfile.roughnessLadder.primary || 0.88, metalness: 0.02,
        microKind: 'stone', weathering: 'subtle'
    });
    const matStoneDark = makeMat('mat_fountain_stone_dark', 'secondary_trim', {
        color: pal.stoneDark, roughness: 0.84, metalness: 0.04, microKind: 'stone'
    });
    const matBrass = makeMat('mat_fountain_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_fountain_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
    });
    const matBanner = makeMat('mat_fountain_banner', 'cloth_accent', {
        color: pal.banner, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matWater = makeMat('mat_fountain_water', 'glass_clear', {
        color: pal.manaDeep, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.88 : 0.26,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.88, nightUseAccent: true
    });
    const matCrystal = makeMat('mat_fountain_crystal', 'emissive_core', {
        color: pal.mana, roughness: 0.12, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matHalo = makeMat('mat_fountain_halo', 'glass_clear', {
        color: glowHex, roughness: 0.10, metalness: 0.05,
        transparent: true, opacity: nightMode ? 0.26 : 0.14, depthWrite: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerMaterialEffect(matWater, { pulseHz: 0.45, pulseAmpRange: [0.85, 1.15] });
    registerMaterialEffect(matCrystal, { pulseHz: 0.8, pulseAmpRange: [0.82, 1.28] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.arcane_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fountain_stone) matByName.mat_fountain_stone.color.set(p.stone);
        if (matByName.mat_fountain_stone_dark) matByName.mat_fountain_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_fountain_brass) matByName.mat_fountain_brass.color.set(p.brass);
        if (matByName.mat_fountain_banner) matByName.mat_fountain_banner.color.set(p.banner);
        if (matByName.mat_fountain_water) {
            matByName.mat_fountain_water.color.set(p.manaDeep);
            setDayEmissive(matByName.mat_fountain_water, g, 0.26);
            setNightEmissive(matByName.mat_fountain_water, g, 0.88);
        }
        if (matByName.mat_fountain_crystal) {
            matByName.mat_fountain_crystal.color.set(p.mana);
            setDayEmissive(matByName.mat_fountain_crystal, g, 0.45);
            setNightEmissive(matByName.mat_fountain_crystal, g, 1.55);
        }
        if (matByName.mat_fountain_halo) {
            matByName.mat_fountain_halo.color.set(g);
            setDayEmissive(matByName.mat_fountain_halo, g, 0.35);
            setNightEmissive(matByName.mat_fountain_halo, g, 1.15);
        }
    });

    const crestDecalMat = makeCanvasDecal('mat_fountain_crest_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.stoneDark, primaryColor: pal.brass, accentColor: glowHex
        });
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.24);
        ctx2d.lineTo(w * 0.64, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.76);
        ctx2d.lineTo(w * 0.36, h * 0.5);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('MANA', w * 0.5, h * 0.89, w * 0.7);
    }, {
        width: 512, height: 512, roughness: 0.36, metalness: 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.75, nightUseAccent: true
    });

    const sealDecalMat = makeCanvasDecal('mat_fountain_seal_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.stoneDark;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 16;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        for (let k = 0; k < 8; k++) {
            const a = (k / 8) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.16, h * 0.5 + Math.sin(a) * h * 0.16);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.36, h * 0.5 + Math.sin(a) * h * 0.36);
            ctx2d.stroke();
        }
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.14, 0, Math.PI * 2);
        ctx2d.fillStyle = glowHex;
        ctx2d.fill();
    }, {
        width: 512, height: 512, clipCircle: true, roughness: 0.30, metalness: 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.90, nightUseAccent: true
    });

    // 1. Primary Massing: Stepped Octagonal Stone Dais
    const plinth1Geo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rPlinth1, 0], [L.rPlinth1 + 0.03 * S, L.step1H * 0.35],
        [L.rPlinth1 - 0.02 * S, L.step1H], [0, L.step1H]
    ], 8));
    const plinth1 = markNamedPart(makeMesh('fountain_dais_lower', plinth1Geo, matStoneDark));
    plinth1.rotation.y = Math.PI / 8;
    animGroup.add(plinth1);

    const plinth2Geo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.step1H - 0.015 * S], [L.rPlinth2 + 0.02 * S, L.step1H - 0.015 * S],
        [L.rPlinth2, L.daisTopY - 0.03 * S], [L.rPlinth2 - 0.04 * S, L.daisTopY],
        [0, L.daisTopY]
    ], 8));
    const plinth2 = markNamedPart(makeMesh('fountain_dais_upper', plinth2Geo, matStone));
    plinth2.rotation.y = Math.PI / 8;
    animGroup.add(plinth2);

    // Front Ceremonial Steps (+Z) & Flank Cheek Blocks
    const stepW = 1.24 * S;
    const stairZBase = L.rPlinth2 * Math.cos(Math.PI / 8);
    const stair1 = makeMesh('fountain_stair_low', makeRoundedBox(stepW, L.step1H, 0.36 * S, 0.03 * S, 2, 2.4), matStone);
    stair1.position.set(0, L.step1H * 0.5, stairZBase + 0.24 * S);
    const stair2 = makeMesh('fountain_stair_high', makeRoundedBox(stepW - 0.10 * S, L.step2H + 0.015 * S, 0.30 * S, 0.03 * S, 2, 2.4), matStone);
    stair2.position.set(0, L.step1H + L.step2H * 0.5 - 0.005 * S, stairZBase + 0.04 * S);
    animGroup.add(stair1, stair2);

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.daisTopY + 0.14 * S, 0.58 * S, 0.04 * S, 2, 2.45, 0.92));
    const capStudGeo = makeRoundedBox(0.16 * S, 0.08 * S, 0.16 * S, 0.02 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`fountain_stair_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matStoneDark);
        cheek.position.set(sgn * (stepW * 0.5 + 0.10 * S), (L.daisTopY + 0.14 * S) * 0.5, stairZBase + 0.12 * S);
        const stud = makeMesh(`fountain_stair_cap_${sgn > 0 ? 'l' : 'r'}`, capStudGeo, matBrass);
        stud.position.set(sgn * (stepW * 0.5 + 0.10 * S), L.daisTopY + 0.16 * S, stairZBase + 0.16 * S);
        animGroup.add(cheek, stud);
    }
    cheekGeo.dispose(); capStudGeo.dispose();

    // 2. Sculpted Outer Basin & Mana Pool
    const basinSeg = lodSeg(24, 16);
    const basinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.daisTopY - 0.02 * S],
        [L.rBasin + 0.08 * S, L.daisTopY - 0.02 * S],
        [L.rBasin + 0.06 * S, L.daisTopY + 0.12 * S],
        [L.rBasin - 0.05 * S, L.daisTopY + 0.24 * S],
        [L.rBasin - 0.03 * S, L.basinTopY - 0.16 * S],
        [L.rBasin + 0.09 * S, L.basinTopY - 0.06 * S],
        [L.rBasin + 0.06 * S, L.basinTopY],
        [L.rBasinInner + 0.03 * S, L.basinTopY],
        [L.rBasinInner, L.basinTopY - 0.05 * S],
        [L.rBasinInner - 0.04 * S, L.daisTopY + 0.14 * S],
        [0, L.daisTopY + 0.14 * S]
    ], basinSeg));
    const basinMesh = markNamedPart(makeMesh('fountain_basin_bowl', basinGeo, matStone));
    animGroup.add(basinMesh);

    const rimTrimGeo = makeLatheProfile([
        [L.rBasin + 0.03 * S, L.basinTopY - 0.11 * S],
        [L.rBasin + 0.11 * S, L.basinTopY - 0.09 * S],
        [L.rBasin + 0.11 * S, L.basinTopY - 0.03 * S],
        [L.rBasin + 0.03 * S, L.basinTopY - 0.01 * S],
        [L.rBasin + 0.03 * S, L.basinTopY - 0.11 * S]
    ], basinSeg);
    const rimTrim = makeMesh('fountain_basin_brass_rim', rimTrimGeo, matBrass);
    animGroup.add(rimTrim);

    // Front Keystone Crest Stele (+Z) with 512px Motif Decal
    const frontStele = markNamedPart(makeMesh(
        'fountain_front_stele',
        bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.72 * S, 0.24 * S, 0.04 * S, 2, 2.45, 0.94)),
        matStoneDark
    ));
    frontStele.position.set(0, L.daisTopY + 0.36 * S, L.rBasin + 0.06 * S);
    animGroup.add(frontStele);
    mountSurfaceDecal('fountain_front_crest', frontStele, crestDecalMat, [0.46 * S, 0.46 * S], {
        face: '+z', surfaceOffset: 0.008 * S, parent: animGroup
    });

    // Glowing Mana Pool & Concentric Ripple Rings
    const poolGeo = makeLatheProfile([
        [0, L.daisTopY + 0.16 * S],
        [L.rBasinInner + 0.03 * S, L.daisTopY + 0.16 * S],
        [L.rBasinInner + 0.03 * S, L.poolY],
        [0, L.poolY]
    ], basinSeg);
    const poolMesh = markNamedPart(makeMesh('fountain_mana_pool', poolGeo, matWater, false));
    animGroup.add(poolMesh);

    for (const [ri, rRip] of [0.84 * S, 1.32 * S].entries()) {
        if (rRip < L.rBasinInner - 0.14 * S) {
            const ripGeo = makeLatheProfile([
                [rRip - 0.04 * S, L.poolY + 0.004 * S],
                [rRip, L.poolY + 0.022 * S],
                [rRip + 0.04 * S, L.poolY + 0.004 * S],
                [rRip - 0.04 * S, L.poolY + 0.004 * S]
            ], basinSeg);
            animGroup.add(makeMesh(`fountain_pool_ripple_${ri + 1}`, ripGeo, matCrystal, false));
        }
    }

    // 3. Central Fluted Pedestal & Upper Catch Bowl
    const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.daisTopY + 0.10 * S],
        [L.rSpireBase, L.daisTopY + 0.10 * S],
        [L.rSpireBase * 0.92, L.poolY + 0.08 * S],
        [0.42 * S, L.poolY + 0.24 * S],
        [0.34 * S, L.pedTopY - 0.48 * S],
        [0.44 * S, L.pedTopY - 0.34 * S],
        [L.rUpperBowl + 0.06 * S, L.pedTopY - 0.14 * S],
        [L.rUpperBowl + 0.04 * S, L.pedTopY],
        [L.rUpperBowl - 0.12 * S, L.pedTopY],
        [L.rUpperBowl - 0.18 * S, L.pedTopY - 0.14 * S],
        [0, L.pedTopY - 0.14 * S]
    ], lodSeg(18, 12)));
    const pedMesh = markNamedPart(makeMesh('fountain_center_pedestal', pedGeo, matStone));
    animGroup.add(pedMesh);

    const pedCollarGeo = makeLatheProfile([
        [0.32 * S, L.poolY + 0.42 * S],
        [0.44 * S, L.poolY + 0.46 * S],
        [0.44 * S, L.poolY + 0.58 * S],
        [0.32 * S, L.poolY + 0.62 * S],
        [0.32 * S, L.poolY + 0.42 * S]
    ], lodSeg(16, 12));
    animGroup.add(makeMesh('fountain_pedestal_collar', pedCollarGeo, matBrass));

    // Upper Bowl Mana Pool & Circular Runic Seal Cap
    const upperPoolGeo = makeLatheProfile([
        [0, L.pedTopY - 0.15 * S],
        [L.rUpperBowl - 0.10 * S, L.pedTopY - 0.15 * S],
        [L.rUpperBowl - 0.10 * S, L.upperPoolY],
        [0, L.upperPoolY]
    ], lodSeg(18, 12));
    const upperPoolMesh = makeMesh('fountain_upper_pool', upperPoolGeo, matWater, false);
    animGroup.add(upperPoolMesh);

    const sealCap = makeMesh('fountain_seal_disc', makeLatheProfile([
        [0, L.upperPoolY - 0.02 * S], [0.34 * S, L.upperPoolY - 0.02 * S],
        [0.32 * S, L.upperPoolY + 0.04 * S], [0, L.upperPoolY + 0.04 * S]
    ], 16), matStoneDark);
    animGroup.add(sealCap);
    mountSurfaceDecal('fountain_upper_seal', sealCap, sealDecalMat, [0.56 * S, 0.56 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
    });

    // 4 Sculpted Buttress Fins + 4 Upper Cascade Mana Streams
    const finPts = [
        [0.0, 0.0], [0.46 * S, 0.0], [0.36 * S, 0.34 * S],
        [0.24 * S, 0.78 * S], [0.0, 0.96 * S]
    ];
    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, 0.14 * S, 0.025 * S, { axis: 'z', cornerRadius: 0.03 * S }));
    for (let b = 0; b < 4; b++) {
        const ang = (b * Math.PI * 0.5) + Math.PI * 0.25;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const fin = makeMesh(`fountain_ped_buttress_${b + 1}`, finGeo, matStoneDark);
        fin.position.set(ca * 0.28 * S, L.poolY - 0.04 * S, sa * 0.28 * S);
        fin.rotation.y = -ang;
        animGroup.add(fin);

        const spout = makeMesh(`fountain_upper_spout_${b + 1}`, makeRoundedBox(0.14 * S, 0.12 * S, 0.26 * S, 0.025 * S, 1, 2.5), matBrass);
        spout.position.set(ca * (L.rUpperBowl + 0.02 * S), L.pedTopY - 0.06 * S, sa * (L.rUpperBowl + 0.02 * S));
        spout.rotation.y = Math.atan2(ca, sa);
        animGroup.add(spout);

        const rStart = L.rUpperBowl + 0.06 * S;
        const rEnd = Math.min(L.rBasinInner - 0.26 * S, L.rUpperBowl + 0.58 * S);
        const streamPts = [
            [ca * (rStart - 0.04 * S), L.pedTopY - 0.06 * S, sa * (rStart - 0.04 * S)],
            [ca * (rStart + 0.18 * S), L.pedTopY - 0.14 * S, sa * (rStart + 0.18 * S)],
            [ca * ((rStart + rEnd) * 0.56), (L.pedTopY + L.poolY) * 0.54, sa * ((rStart + rEnd) * 0.56)],
            [ca * (rEnd - 0.04 * S), L.poolY + 0.18 * S, sa * (rEnd - 0.04 * S)],
            [ca * rEnd, L.poolY - 0.06 * S, sa * rEnd]
        ];
        const cascadeGeo = makeTaperedTube(streamPts, [0.048 * S, 0.056 * S, 0.050 * S, 0.062 * S, 0.072 * S], 10, 8);
        animGroup.add(makeMesh(`fountain_mana_cascade_${b + 1}`, cascadeGeo, matCrystal, false));
    }
    finGeo.dispose();

    // 4. Peripheral Runic Conduit Pillars (Structure Knob: pillarCount 3..6)
    const pBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.44 * S, 0.56 * S, 0.04 * S, 2, 2.45, 0.90));
    const pShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.40 * S, 1.48 * S, 0.40 * S, 0.04 * S, 2, 2.45, 0.90));
    const pCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.52 * S, 0.18 * S, 0.52 * S, 0.03 * S, 2, 2.5));
    const pNozzleGeo = makeRoundedBox(0.18 * S, 0.18 * S, 0.30 * S, 0.03 * S, 1, 2.5);
    const lanternGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [0.14 * S, 0.12 * S], [0.10 * S, 0.32 * S], [0, 0.44 * S]
    ], 6)));
    const lanternRingGeo = makeLatheProfile([
        [0.14 * S, 0.02 * S], [0.19 * S, 0.04 * S], [0.19 * S, 0.10 * S],
        [0.14 * S, 0.12 * S], [0.14 * S, 0.02 * S]
    ], 10);

    for (let i = 0; i < L.pillarCount; i++) {
        // Offset by PI / pillarCount from +Z so the front entry stairs stay wide open
        const ang = (i / L.pillarCount) * Math.PI * 2 + Math.PI / L.pillarCount;
        const px = Math.sin(ang) * (L.rBasin + 0.02 * S);
        const pz = Math.cos(ang) * (L.rBasin + 0.02 * S);
        const rotY = ang;
        const microTilt = (rand() - 0.5) * 0.025;

        const pBase = makeMesh(`fountain_pillar_base_${i + 1}`, pBaseGeo, matStoneDark);
        pBase.position.set(px, L.daisTopY + 0.20 * S, pz);
        pBase.rotation.set(0, rotY, 0);

        const pShaft = makeMesh(`fountain_pillar_shaft_${i + 1}`, pShaftGeo, matStone);
        pShaft.position.set(px, L.daisTopY + 1.10 * S, pz);
        pShaft.rotation.set(microTilt, rotY, -microTilt * 0.5);

        const pCapY = L.daisTopY + 1.88 * S;
        const pCap = makeMesh(`fountain_pillar_cap_${i + 1}`, pCapGeo, matBrass);
        pCap.position.set(px, pCapY, pz);
        pCap.rotation.y = rotY;

        const lRing = makeMesh(`fountain_pillar_ring_${i + 1}`, lanternRingGeo, matIron);
        lRing.position.set(px, pCapY + 0.06 * S, pz);

        const lGem = makeMesh(`fountain_pillar_gem_${i + 1}`, lanternGeo, matCrystal, false);
        lGem.position.set(px, pCapY + 0.08 * S, pz);
        lGem.rotation.y = rotY;

        // Inward Mana Spout & Inflow Arc
        const inX = -Math.sin(ang);
        const inZ = -Math.cos(ang);
        const spoutY = L.basinTopY + 0.42 * S;
        const nozzle = makeMesh(`fountain_pillar_spout_${i + 1}`, pNozzleGeo, matBrass);
        nozzle.position.set(px + inX * 0.24 * S, spoutY, pz + inZ * 0.24 * S);
        nozzle.rotation.y = rotY;

        const arcPts = [
            [px + inX * 0.30 * S, spoutY, pz + inZ * 0.30 * S],
            [px + inX * 0.54 * S, spoutY - 0.08 * S, pz + inZ * 0.54 * S],
            [px + inX * 0.72 * S, (spoutY + L.poolY) * 0.50, pz + inZ * 0.72 * S],
            [px + inX * 0.84 * S, L.poolY - 0.06 * S, pz + inZ * 0.84 * S]
        ];
        const inflowMesh = makeMesh(`fountain_inflow_stream_${i + 1}`, makeTaperedTube(arcPts, [0.036 * S, 0.042 * S, 0.044 * S, 0.054 * S], 8, 7), matCrystal, false);
        animGroup.add(pBase, pShaft, pCap, lRing, lGem, nozzle, inflowMesh);
    }
    pBaseGeo.dispose(); pShaftGeo.dispose(); pCapGeo.dispose();
    pNozzleGeo.dispose(); lanternGeo.dispose(); lanternRingGeo.dispose();

    // 5. Hero Asymmetry Accents (Clamped Inside Plinth Footprint)
    // 5A. Right-Front (+X, +Z) Brass Mana Intake Valve & Pressure Conduit
    const valveAng = Math.PI * 0.30;
    const valveR = L.rPlinth2 - 0.14 * S;
    const vx = Math.sin(valveAng) * valveR;
    const vz = Math.cos(valveAng) * valveR;
    const valvePed = markNamedPart(makeMesh('fountain_conduit_housing', makeRoundedBox(0.36 * S, 0.42 * S, 0.36 * S, 0.04 * S, 2, 2.5), matIron));
    valvePed.position.set(vx, L.daisTopY + 0.19 * S, vz);
    valvePed.rotation.y = valveAng;
    const valveWheel = makeMesh('fountain_valve_wheel', makeLatheProfile([
        [0.09 * S, -0.025 * S], [0.14 * S, -0.025 * S], [0.14 * S, 0.025 * S],
        [0.09 * S, 0.025 * S], [0.09 * S, -0.025 * S]
    ], 12), matBrass);
    valveWheel.position.set(vx, L.daisTopY + 0.46 * S, vz);
    animGroup.add(valvePed, valveWheel);
    makeStrutBetween('fountain_valve_stem', [vx, L.daisTopY + 0.34 * S, vz], [vx, L.daisTopY + 0.47 * S, vz], 0.032 * S, matBrass, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('fountain_conduit_pipe', [vx, L.daisTopY + 0.24 * S, vz], [Math.sin(valveAng) * (L.rBasin - 0.04 * S), L.daisTopY + 0.30 * S, Math.cos(valveAng) * (L.rBasin - 0.04 * S)], 0.065 * S, matBrass, { parent: animGroup, embed: 0.03 * S });

    // 5B. Rear-Left (-X, -Z) Arcane Arena Banner Standard (Soft Skinned Pennant)
    const banAng = -Math.PI * 0.72;
    const banR = L.rPlinth2 - 0.14 * S;
    const bx = Math.sin(banAng) * banR;
    const bz = Math.cos(banAng) * banR;
    const banSock = makeMesh('fountain_banner_socket', makeRoundedBox(0.28 * S, 0.24 * S, 0.28 * S, 0.03 * S, 1, 2.5), matStoneDark);
    banSock.position.set(bx, L.daisTopY + 0.10 * S, bz);
    animGroup.add(banSock);
    const poleTopY = L.daisTopY + 2.48 * S;
    makeStrutBetween('fountain_banner_pole', [bx, L.daisTopY + 0.10 * S, bz], [bx, poleTopY, bz], 0.038 * S, matIron, { parent: animGroup, embed: 0.03 * S });
    const poleFinial = makeMesh('fountain_banner_finial', makeFaceted(makeLatheProfile([[0, 0], [0.09 * S, 0.09 * S], [0, 0.22 * S]], 6)), matBrass);
    poleFinial.position.set(bx, poleTopY - 0.02 * S, bz);
    const crossBar = makeMesh('fountain_banner_crossbar', makeRoundedBox(0.66 * S, 0.055 * S, 0.055 * S, 0.015 * S, 1, 2.5), matBrass);
    crossBar.position.set(bx, poleTopY - 0.16 * S, bz);
    crossBar.rotation.y = banAng;
    animGroup.add(poleFinial, crossBar);

    const pennantPivot = mountPivotAtLocal('flag_banner_pivot', animGroup, [bx, poleTopY - 0.18 * S, bz], {
        role: 'cloth_flag', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'z'],
        limitsDeg: { x: [-18, 18], z: [-18, 18] },
        idleMotion: { swayAmpDeg: 6, swayHz: 0.7 }
    });
    const pennantOffset = makeOffsetGroup(pennantPivot, 'flag_banner_offset', [0, banAng, 0]);
    const pennantGeo = makeSubdividedSheet(0.54 * S, 1.08 * S, 0.024 * S, {
        segX: 5, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.58,
        curveZ: 0.08 * S, pleatAmp: 0.018 * S, pleatCount: 2, centered: false
    });
    const pennantRig = bindAutoSkinByAxis('fountain_banner_cloth', pennantGeo, matBanner, {
        boneCount: 3, bonePrefix: 'flag_banner', axis: 'y', invert: true, pinRoot: true, parent: pennantOffset
    });
    pennantRig.mesh.receiveShadow = false;

    // 6. Rotary Mechanism: Floating Crystal Core & Counter-Rotating Arcane Rings
    const floatPivot = mountPivotAtLocal('float_pivot', animGroup, [0, L.coreCenterY, 0], {
        role: 'float_bob', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [-0.08 * S, 0.08 * S] },
        idleMotion: { bobAmpMeters: 0.06 * S, bobHz: 0.65 }
    });

    const rotorPivot = mountPivotAtLocal('rotor_pivot', floatPivot, [0, 0, 0], {
        role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y' }
    });

    const corePivot = mountPivotAtLocal('core_pivot', rotorPivot, [0, 0, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 18, spinAxis: 'y' }
    });

    const heroCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -L.crystalHalfH],
        [L.rCrystal * 0.72, -L.crystalHalfH * 0.36],
        [L.rCrystal, 0],
        [L.rCrystal * 0.78, L.crystalHalfH * 0.38],
        [0, L.crystalHalfH]
    ], 6)));
    const heroVol = makeVolumetricShellPair('fountain_mana_core', heroCrystalGeo, matCrystal, matHalo, {
        coreScale: 0.96, gltfSafeOpaqueCore: true
    });
    heroVol.coreMesh.userData.allowFloat = true;
    heroVol.haloMesh.userData.allowFloat = true;
    markNamedPart(heroVol.coreMesh);
    corePivot.add(heroVol.group);

    // Brass Equatorial Core Clasp around the Hero Crystal
    const coreClasp = makeMesh('fountain_core_clasp', makeLatheProfile([
        [L.rCrystal * 0.90, -0.06 * S], [L.rCrystal * 1.12, -0.04 * S],
        [L.rCrystal * 1.12, 0.04 * S], [L.rCrystal * 0.90, 0.06 * S],
        [L.rCrystal * 0.90, -0.06 * S]
    ], 6), matBrass);
    coreClasp.userData.allowFloat = true;
    corePivot.add(coreClasp);

    // 3 Orbiting Mana Shards around Rotor Pivot
    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.22 * S], [0.10 * S, -0.04 * S], [0.09 * S, 0.08 * S], [0, 0.26 * S]
    ], 5)));
    for (let s = 0; s < 3; s++) {
        const sAng = (s / 3) * Math.PI * 2;
        const rOrb = L.rCrystal + 0.24 * S;
        const shard = makeMesh(`fountain_orbit_shard_${s + 1}`, shardGeo, matCrystal, false);
        shard.position.set(Math.cos(sAng) * rOrb, (s - 1) * 0.14 * S, Math.sin(sAng) * rOrb);
        shard.rotation.z = 0.18;
        shard.userData.allowFloat = true;
        rotorPivot.add(shard);
    }
    shardGeo.dispose();

    // Optional Dual Counter-Rotating Astrolabe Rings (Structure Knob: hasArcaneRings)
    if (L.hasArcaneRings) {
        const ringInnerPivot = mountPivotAtLocal('ring_inner_pivot', floatPivot, [0, 0, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 24, spinAxis: 'y' }
        });
        const ringInnerOff = makeOffsetGroup(ringInnerPivot, 'ring_inner_offset', [0.42, 0, 0.24]);
        const ringInnerGeo = makeLatheProfile([
            [L.rRingInner - 0.045 * S, -0.036 * S], [L.rRingInner + 0.045 * S, -0.036 * S],
            [L.rRingInner + 0.045 * S, 0.036 * S], [L.rRingInner - 0.045 * S, 0.036 * S],
            [L.rRingInner - 0.045 * S, -0.036 * S]
        ], lodSeg(24, 16));
        const ringInnerMesh = markNamedPart(makeMesh('fountain_arcane_ring_inner', ringInnerGeo, matBrass));
        ringInnerMesh.userData.allowFloat = true;
        ringInnerOff.add(ringInnerMesh);

        const ringOuterPivot = mountPivotAtLocal('ring_outer_pivot', floatPivot, [0, 0, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: -16, spinAxis: 'y' }
        });
        const ringOuterOff = makeOffsetGroup(ringOuterPivot, 'ring_outer_offset', [-0.30, 0, -0.36]);
        const ringOuterGeo = makeLatheProfile([
            [L.rRingOuter - 0.055 * S, -0.045 * S], [L.rRingOuter + 0.055 * S, -0.045 * S],
            [L.rRingOuter + 0.055 * S, 0.045 * S], [L.rRingOuter - 0.055 * S, 0.045 * S],
            [L.rRingOuter - 0.055 * S, -0.045 * S]
        ], lodSeg(28, 18));
        const ringOuterMesh = markNamedPart(makeMesh('fountain_arcane_ring_outer', ringOuterGeo, matBrass));
        ringOuterMesh.userData.allowFloat = true;
        ringOuterOff.add(ringOuterMesh);

        const nodeGeo = makeRoundedBox(0.12 * S, 0.12 * S, 0.12 * S, 0.03 * S, 1, 2.5);
        for (let k = 0; k < 4; k++) {
            const ka = (k * Math.PI * 0.5);
            const nodeMesh = makeMesh(`fountain_ring_gem_${k + 1}`, nodeGeo, matCrystal, false);
            nodeMesh.position.set(Math.cos(ka) * L.rRingOuter, 0, Math.sin(ka) * L.rRingOuter);
            nodeMesh.userData.allowFloat = true;
            ringOuterOff.add(nodeMesh);
        }
        nodeGeo.dispose();
    }

    // 7. Strongly-Bound Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.step1H, L.rPlinth1 + 0.16 * S], [0, 0, 0], {
        accepts: ['character_rider', 'vfx_status']
    });
    addSocket('roof_mount', animGroup, [0, L.topY + 0.08 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status', 'prop_small']
    });
    addSocket('vfx_origin', corePivot, [0, 0, 0], [0, 0, 0], {
        accepts: ['vfx_status', 'vfx_impact']
    });
    addSocket('port_a', animGroup, [vx + Math.sin(valveAng) * 0.20 * S, L.daisTopY + 0.24 * S, vz + Math.cos(valveAng) * 0.20 * S], [0, valveAng, 0], {
        accepts: ['pipe_port']
    });

    addCollider({
        name: 'col_fountain_basin', type: 'box', parentNode: animGroup,
        center: [0, L.basinTopY * 0.5, 0],
        halfExtents: [L.rPlinth1, L.basinTopY * 0.5, L.rPlinth1],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_fountain_pedestal', type: 'capsule', parentNode: animGroup,
        center: [0, (L.daisTopY + L.pedTopY) * 0.5, 0],
        radius: L.rUpperBowl, height: L.pedTopY - L.daisTopY, axis: 'y',
        layer: 'architecture'
    });
    addCollider({
        name: 'col_fountain_core', type: 'sphere', parentNode: floatPivot,
        center: [0, 0, 0], radius: L.hasArcaneRings ? L.rRingOuter : L.rCrystal * 1.45,
        layer: 'mechanism'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}