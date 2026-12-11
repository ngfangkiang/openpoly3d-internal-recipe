// Asset: fantasy_elven_pillar | Pack: fantasy_elven | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi elven marble column with entasis fluting, gilded lotus/spire/ruin capitals, helical vine, and glowing crystal core.
// Rig: static_diorama + core_pivot (energy_core) | Sockets: front_entry, roof_mount, wall_mount

export const meta = {
    id: 'fantasy_elven_pillar',
    name: 'Fantasy Elven Pillar',
    pack: 'fantasy_elven',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['architectural_column', 'elven_landmark', 'night_glow', 'equippable_sockets'],
    sceneTags: ['pillar', 'column', 'elven', 'fantasy', 'architecture', 'marble', 'crystal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'moonstone_gold', options: ['moonstone_gold', 'emerald_grove', 'twilight_silver'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pillarHeight: { type: 'number', group: 'proportion', default: 4.2, min: 3.2, max: 5.4, step: 0.2 },
        capitalStyle: { type: 'select', group: 'structure', default: 'lotus_crown', options: ['lotus_crown', 'spire_finial', 'ruined_arch'] },
        hasVineAndLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Moonstone Lotus Pillar',
            values: { colorway: 'moonstone_gold', accentColor: '', pillarHeight: 4.2, capitalStyle: 'lotus_crown', hasVineAndLantern: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Ancient Ruined Column',
            values: { colorway: 'emerald_grove', accentColor: '', pillarHeight: 3.2, capitalStyle: 'ruined_arch', hasVineAndLantern: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Spire Monolith',
            values: { colorway: 'moonstone_gold', accentColor: '', pillarHeight: 5.4, capitalStyle: 'spire_finial', hasVineAndLantern: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Starlight Sanctum Pillar',
            values: { colorway: 'twilight_silver', accentColor: '#00E5FF', pillarHeight: 4.4, capitalStyle: 'lotus_crown', hasVineAndLantern: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Grove Citadel Spire',
            values: { colorway: 'emerald_grove', accentColor: '#FFBE42', pillarHeight: 4.8, capitalStyle: 'spire_finial', hasVineAndLantern: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['elven_moon_archway', 'elven_crystal_brazier', 'elven_garden_gazebo', 'elven_waystone_shrine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['moonstone_gold', 'emerald_grove', 'twilight_silver'], 'moonstone_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pillarHeight = clamp(options.pillarHeight, 3.2, 5.4, 4.2);
    const capitalStyle = pick(options.capitalStyle, ['lotus_crown', 'spire_finial', 'ruined_arch'], 'lotus_crown');
    const hasVineAndLantern = options.hasVineAndLantern !== undefined ? Boolean(options.hasVineAndLantern) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, pillarHeight, capitalStyle, hasVineAndLantern, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        moonstone_gold: {
            marble: '#EFEAE0', stoneBase: '#9DA3AC', metal: '#D8AE52',
            vine: '#63462E', leaf: '#4FA358', glow: '#4DE8FF', motifBg: '#465264'
        },
        emerald_grove: {
            marble: '#E5E7DC', stoneBase: '#7D877D', metal: '#C9A858',
            vine: '#543C26', leaf: '#3D8C52', glow: '#64FF9E', motifBg: '#2E4A3B'
        },
        twilight_silver: {
            marble: '#DFE5F0', stoneBase: '#768096', metal: '#C2CEDC',
            vine: '#4E4158', leaf: '#4E82A8', glow: '#9B8CFF', motifBg: '#323A54'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.moonstone_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const totalH = pillarHeight * S;
    const plinthH = 0.28 * S;
    const stepH = 0.16 * S;
    const baseTorusH = 0.34 * S;
    const shaftBaseY = plinthH + stepH + baseTorusH - 0.04 * S;
    const capitalH = (capitalStyle === 'spire_finial' ? 1.18 : capitalStyle === 'ruined_arch' ? 0.56 : 0.78) * S;
    const shaftH = Math.max(1.8 * S, totalH - shaftBaseY - capitalH);
    const shaftTopY = shaftBaseY + shaftH;

    const L = strictLayout({
        S,
        totalH,
        plinthW: 1.56 * S,
        plinthH,
        plinthD: 1.56 * S,
        stepW: 1.24 * S,
        stepH,
        stepD: 1.24 * S,
        baseTorusH,
        shaftBaseY,
        shaftH,
        shaftTopY,
        midBandY: shaftBaseY + shaftH * 0.52,
        capitalH,
        rBaseLower: 0.48 * S,
        rBaseUpper: 0.38 * S,
        rShaftBot: 0.34 * S,
        rShaftMid: 0.315 * S,
        rShaftTop: 0.275 * S,
        rCapitalBell: 0.46 * S,
        abacusW: 1.12 * S,
        abacusH: 0.14 * S,
        rOrb: 0.16 * S,
        topMountY: shaftTopY + capitalH + 0.08 * S
    });

    const evalShaftRadiusAtY = (y) => {
        const u = Math.max(0, Math.min(1, (y - L.shaftBaseY) / L.shaftH));
        const entasis = Math.sin(u * Math.PI) * 0.022 * S;
        return L.rShaftBot * (1 - u) + L.rShaftTop * u + entasis;
    };

    const matMarble = makeMat('mat_elven_marble', 'stone_mineral', {
        color: pal.marble, roughness: 0.84, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matStoneBase = makeMat('mat_elven_stone_base', 'stone_mineral', {
        color: pal.stoneBase, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matGold = makeMat('mat_elven_gold', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matVine = makeMat('mat_elven_vine', 'wood_natural', {
        color: pal.vine, roughness: 0.78, metalness: 0.02, microKind: 'bark'
    });
    const matLeaf = makeMat('mat_elven_leaf', 'primary_surface', {
        color: pal.leaf, roughness: 0.54, metalness: 0.02
    });
    const matCrystal = makeMat('mat_elven_crystal', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matGlass = makeMat('mat_elven_glass', 'glass_clear', {
        color: '#D8F4FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.40, depthWrite: false
    });

    registerMaterialEffect(matCrystal, { pulseHz: 0.55, pulseAmpRange: [0.82, 1.18] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.moonstone_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_elven_marble) matByName.mat_elven_marble.color.set(p.marble);
        if (matByName.mat_elven_stone_base) matByName.mat_elven_stone_base.color.set(p.stoneBase);
        if (matByName.mat_elven_gold) matByName.mat_elven_gold.color.set(p.metal);
        if (matByName.mat_elven_vine) matByName.mat_elven_vine.color.set(p.vine);
        if (matByName.mat_elven_leaf) matByName.mat_elven_leaf.color.set(p.leaf);
        if (matByName.mat_elven_crystal) {
            matByName.mat_elven_crystal.color.set(g);
            setDayEmissive(matByName.mat_elven_crystal, g, 0.28);
            setNightEmissive(matByName.mat_elven_crystal, g, 1.55);
        }
    });

    // ---- 1. Stepped Plinth, Corner Volutes & Attic Base ----
    const plinthBase = markNamedPart(makeMesh(
        'pillar_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.06 * S, 2, 2.45, 0.95)),
        matStoneBase
    ));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthStep = markNamedPart(makeMesh(
        'pillar_plinth_step',
        bakeConvexEdgeHighlight(makeRoundedBox(L.stepW, L.stepH, L.stepD, 0.045 * S, 2, 2.45, 0.94)),
        matMarble
    ));
    plinthStep.position.set(0, L.plinthH + L.stepH * 0.5 - 0.015 * S, 0);
    animGroup.add(plinthStep);

    const baseRimBand = makeMesh(
        'pillar_plinth_gold_trim',
        bakeConvexEdgeHighlight(makeRoundedBox(L.stepW + 0.04 * S, 0.042 * S, L.stepD + 0.04 * S, 0.015 * S, 1, 2.5)),
        matGold
    );
    baseRimBand.position.set(0, L.plinthH + L.stepH - 0.045 * S, 0);
    animGroup.add(baseRimBand);

    const torusBaseY = L.plinthH + L.stepH - 0.025 * S;
    const baseProfile = [
        [0, 0],
        [L.rBaseLower, 0],
        [L.rBaseLower * 1.03, L.baseTorusH * 0.22],
        [L.rBaseLower * 0.88, L.baseTorusH * 0.44],
        [L.rBaseUpper * 1.08, L.baseTorusH * 0.68],
        [L.rBaseUpper * 0.96, L.baseTorusH * 0.88],
        [L.rShaftBot * 1.02, L.baseTorusH],
        [0, L.baseTorusH]
    ];
    const baseTorus = markNamedPart(makeMesh(
        'pillar_attic_base',
        makeLatheProfile(baseProfile, lodSeg(18, 12)),
        matMarble
    ));
    baseTorus.position.set(0, torusBaseY, 0);
    animGroup.add(baseTorus);

    const baseGoldRingGeo = makeLatheProfile([
        [0, 0],
        [L.rBaseUpper * 1.12, 0],
        [L.rBaseUpper * 1.15, 0.032 * S],
        [L.rBaseUpper * 1.08, 0.064 * S],
        [0, 0.064 * S]
    ], lodSeg(18, 12));
    const baseGoldRing = makeMesh('pillar_base_gold_collar', baseGoldRingGeo, matGold);
    baseGoldRing.position.set(0, torusBaseY + L.baseTorusH * 0.60, 0);
    animGroup.add(baseGoldRing);

    const volutePts = [
        [0, 0],
        [0.24 * S, 0],
        [0.22 * S, 0.09 * S],
        [0.14 * S, 0.24 * S],
        [0.08 * S, 0.42 * S],
        [0, 0.48 * S]
    ];
    const voluteGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(volutePts, 0.09 * S, 0.014 * S, { cornerRadius: 0.02 * S }));
    for (let i = 0; i < 4; i++) {
        const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
        const volute = makeMesh(`pillar_corner_volute_${i + 1}`, voluteGeo, matMarble);
        volute.position.set(Math.sin(ang) * (L.rBaseUpper * 0.78), torusBaseY - 0.02 * S, Math.cos(ang) * (L.rBaseUpper * 0.78));
        volute.rotation.y = ang - Math.PI * 0.5;
        animGroup.add(volute);
    }
    voluteGeo.dispose();

    // ---- 2. Entasis Shaft, Fluted Ribs, Girdle & Recessed Elven Filigree Plaques ----
    const shaftSegs = 12;
    const shaftPts = [[0, 0]];
    for (let k = 0; k <= shaftSegs; k++) {
        const u = k / shaftSegs;
        const yLocal = u * (L.shaftH + 0.06 * S);
        const rAt = evalShaftRadiusAtY(L.shaftBaseY + u * L.shaftH);
        shaftPts.push([rAt, yLocal]);
    }
    shaftPts.push([0, L.shaftH + 0.06 * S]);
    const shaftMesh = markNamedPart(makeMesh(
        'pillar_marble_shaft',
        makeLatheProfile(shaftPts, lodSeg(18, 12)),
        matMarble
    ));
    shaftMesh.position.set(0, L.shaftBaseY - 0.02 * S, 0);
    animGroup.add(shaftMesh);

    const ribCount = 6;
    for (let i = 0; i < ribCount; i++) {
        const ang = (i / ribCount) * Math.PI * 2 + Math.PI / 6;
        const pts = [];
        const radii = [];
        for (let k = 0; k <= 8; k++) {
            const u = k / 8;
            const yWorld = L.shaftBaseY + 0.06 * S + u * (L.shaftH - 0.12 * S);
            const rSurf = evalShaftRadiusAtY(yWorld) + 0.008 * S;
            pts.push([Math.sin(ang) * rSurf, yWorld, Math.cos(ang) * rSurf]);
            radii.push((0.024 + Math.sin(u * Math.PI) * 0.012) * S);
        }
        const ribGeo = makeTaperedTube(pts, radii, 12, 6, { profile: 'd_trim', normalHint: [Math.sin(ang), 0, Math.cos(ang)] });
        const ribMesh = makeMesh(`pillar_flute_rib_${i + 1}`, ribGeo, i % 2 === 0 ? matGold : matMarble);
        animGroup.add(ribMesh);
    }

    const rMid = evalShaftRadiusAtY(L.midBandY);
    const midBand = markNamedPart(makeMesh(
        'pillar_mid_filigree_band',
        makeLatheProfile([
            [0, 0],
            [rMid + 0.036 * S, 0],
            [rMid + 0.052 * S, 0.055 * S],
            [rMid + 0.044 * S, 0.145 * S],
            [rMid + 0.052 * S, 0.235 * S],
            [rMid + 0.036 * S, 0.29 * S],
            [0, 0.29 * S]
        ], lodSeg(18, 12)),
        matGold
    ));
    midBand.position.set(0, L.midBandY - 0.145 * S, 0);
    animGroup.add(midBand);

    const gemGeo = makeFaceted(makeLatheProfile([
        [0, -0.055 * S],
        [0.036 * S, 0],
        [0, 0.055 * S]
    ], 6));
    const bezelGeo = makeRoundedBox(0.095 * S, 0.135 * S, 0.045 * S, 0.014 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const rGem = rMid + 0.052 * S;
        const bezel = makeMesh(`pillar_band_bezel_${i + 1}`, bezelGeo, matGold);
        bezel.position.set(Math.sin(ang) * (rGem - 0.012 * S), L.midBandY, Math.cos(ang) * (rGem - 0.012 * S));
        bezel.rotation.y = ang;
        const gem = makeMesh(`pillar_band_gem_${i + 1}`, gemGeo, matCrystal, false);
        gem.position.set(Math.sin(ang) * (rGem + 0.010 * S), L.midBandY, Math.cos(ang) * (rGem + 0.010 * S));
        gem.rotation.y = ang;
        animGroup.add(bezel, gem);
    }
    gemGeo.dispose();
    bezelGeo.dispose();

    const filigreeDecalMat = makeCanvasDecal('mat_elven_filigree_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.motifBg, primaryColor: pal.metal, accentColor: glowHex
        });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.24 });

    const plaqueY = L.shaftBaseY + L.shaftH * 0.28;
    const rAtPlaque = evalShaftRadiusAtY(plaqueY);
    const plaqueD = 0.09 * S;
    const plaqueRecess = 0.036 * S;
    const plaqueGeo = makeRecessedPanel(0.30 * S, 0.42 * S, plaqueD, 0.036 * S, plaqueRecess, 0.010 * S);
    for (const [tag, sgn, faceName] of [['front', 1, '+z'], ['back', -1, '-z']]) {
        const plaque = markNamedPart(makeMesh(`pillar_rune_plaque_${tag}`, plaqueGeo, matStoneBase));
        plaque.position.set(0, plaqueY, sgn * (rAtPlaque + plaqueD * 0.5 - 0.012 * S));
        if (sgn < 0) plaque.rotation.y = Math.PI;
        animGroup.add(plaque);
        mountSurfaceDecal(`pillar_filigree_crest_${tag}`, plaque, filigreeDecalMat, [0.20 * S, 0.30 * S], {
            face: faceName, insideRecess: true, recessDepth: plaqueRecess, surfaceOffset: 0.0045, parent: animGroup
        });
    }
    plaqueGeo.dispose();

    // ---- 3. Capital Neck, Bell & Dynamic Capital Silhouette ----
    const neckCollar = makeMesh(
        'pillar_neck_collar',
        makeLatheProfile([
            [0, 0],
            [L.rShaftTop + 0.042 * S, 0],
            [L.rShaftTop + 0.056 * S, 0.045 * S],
            [L.rShaftTop + 0.038 * S, 0.09 * S],
            [0, 0.09 * S]
        ], lodSeg(18, 12)),
        matGold
    );
    neckCollar.position.set(0, L.shaftTopY - 0.04 * S, 0);
    animGroup.add(neckCollar);

    const bellH = 0.36 * S;
    const capitalBell = markNamedPart(makeMesh(
        'pillar_capital_bell',
        makeLatheProfile([
            [0, 0],
            [L.rShaftTop * 1.02, 0],
            [L.rShaftTop * 1.12, bellH * 0.35],
            [L.rCapitalBell * 0.90, bellH * 0.72],
            [L.rCapitalBell, bellH],
            [0, bellH]
        ], lodSeg(18, 12)),
        matMarble
    ));
    capitalBell.position.set(0, L.shaftTopY + 0.02 * S, 0);
    animGroup.add(capitalBell);

    const abacusY = L.shaftTopY + bellH + 0.01 * S;
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, abacusY + L.abacusH + 0.24 * S, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.024 * S, bobHz: 0.65 }
    });

    if (capitalStyle === 'lotus_crown') {
        const abacus = markNamedPart(makeMesh(
            'pillar_abacus_cap',
            bakeConvexEdgeHighlight(makeRoundedBox(L.abacusW, L.abacusH, L.abacusW, 0.035 * S, 2, 2.45, 1.06)),
            matMarble
        ));
        abacus.position.set(0, abacusY + L.abacusH * 0.5, 0);
        animGroup.add(abacus);

        const abacusTrim = makeMesh(
            'pillar_abacus_gold_trim',
            bakeConvexEdgeHighlight(makeRoundedBox(L.abacusW + 0.04 * S, 0.04 * S, L.abacusW + 0.04 * S, 0.012 * S, 1, 2.5)),
            matGold
        );
        abacusTrim.position.set(0, abacusY + L.abacusH * 0.52, 0);
        animGroup.add(abacusTrim);

        const petalPts = [
            [0, 0],
            [0.14 * S, 0.06 * S],
            [0.24 * S, 0.24 * S],
            [0.18 * S, 0.44 * S],
            [0.04 * S, 0.52 * S],
            [0, 0.36 * S]
        ];
        const petalGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(petalPts, 0.055 * S, 0.012 * S, { cornerRadius: 0.018 * S }));
        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2;
            const petal = makeMesh(`pillar_lotus_petal_${i + 1}`, petalGeo, i % 2 === 0 ? matGold : matMarble);
            petal.position.set(Math.sin(ang) * (L.rShaftTop * 0.92), L.shaftTopY + 0.05 * S, Math.cos(ang) * (L.rShaftTop * 0.92));
            petal.rotation.y = ang - Math.PI * 0.5;
            animGroup.add(petal);
        }
        petalGeo.dispose();

        const cradleBase = makeMesh(
            'pillar_crystal_cradle',
            makeLatheProfile([
                [0, 0],
                [0.24 * S, 0],
                [0.20 * S, 0.09 * S],
                [0.14 * S, 0.14 * S],
                [0, 0.14 * S]
            ], lodSeg(14, 10)),
            matGold
        );
        cradleBase.position.set(0, abacusY + L.abacusH - 0.015 * S, 0);
        animGroup.add(cradleBase);

        for (let i = 0; i < 4; i++) {
            const ang = i * Math.PI * 0.5 + Math.PI * 0.25;
            const prongPts = [
                [Math.sin(ang) * 0.15 * S, abacusY + L.abacusH + 0.06 * S, Math.cos(ang) * 0.15 * S],
                [Math.sin(ang) * 0.24 * S, abacusY + L.abacusH + 0.24 * S, Math.cos(ang) * 0.24 * S],
                [Math.sin(ang) * 0.14 * S, abacusY + L.abacusH + 0.42 * S, Math.cos(ang) * 0.14 * S]
            ];
            const prong = makeMesh(`pillar_crown_prong_${i + 1}`, makeTaperedTube(prongPts, [0.026 * S, 0.022 * S, 0.012 * S], 10, 6), matGold);
            animGroup.add(prong);
        }

        const crystalOrb = markNamedPart(makeMesh(
            'beacon_core',
            makeFaceted(makeLatheProfile([
                [0, -L.rOrb * 1.45],
                [L.rOrb * 0.95, 0],
                [0, L.rOrb * 1.45]
            ], 8)),
            matCrystal,
            false
        ));
        crystalOrb.userData.allowFloat = true;
        corePivot.add(crystalOrb);
    } else if (capitalStyle === 'spire_finial') {
        const abacus = markNamedPart(makeMesh(
            'pillar_spire_deck',
            bakeConvexEdgeHighlight(makeRoundedBox(L.abacusW * 0.96, L.abacusH, L.abacusW * 0.96, 0.035 * S, 2, 2.45, 1.04)),
            matMarble
        ));
        abacus.position.set(0, abacusY + L.abacusH * 0.5, 0);
        animGroup.add(abacus);

        const pavBaseY = abacusY + L.abacusH - 0.01 * S;
        const pavH = 0.68 * S;
        for (let i = 0; i < 4; i++) {
            const ang = i * Math.PI * 0.5 + Math.PI * 0.25;
            const ribPts = [
                [Math.sin(ang) * 0.34 * S, pavBaseY, Math.cos(ang) * 0.34 * S],
                [Math.sin(ang) * 0.38 * S, pavBaseY + pavH * 0.45, Math.cos(ang) * 0.38 * S],
                [Math.sin(ang) * 0.16 * S, pavBaseY + pavH * 0.88, Math.cos(ang) * 0.16 * S],
                [Math.sin(ang) * 0.04 * S, pavBaseY + pavH, Math.cos(ang) * 0.04 * S]
            ];
            const archRib = makeMesh(`pillar_spire_arch_${i + 1}`, makeTaperedTube(ribPts, [0.038 * S, 0.032 * S, 0.024 * S, 0.018 * S], 12, 6), matGold);
            animGroup.add(archRib);
        }

        const finialSpire = markNamedPart(makeMesh(
            'pillar_spire_tip',
            makeLatheProfile([
                [0, 0],
                [0.14 * S, 0],
                [0.10 * S, 0.12 * S],
                [0.055 * S, 0.28 * S],
                [0.012 * S, 0.44 * S],
                [0, 0.46 * S]
            ], lodSeg(12, 8)),
            matGold
        ));
        finialSpire.position.set(0, pavBaseY + pavH - 0.04 * S, 0);
        animGroup.add(finialSpire);

        corePivot.position.set(0, pavBaseY + pavH * 0.46, 0);
        const spindleCore = markNamedPart(makeMesh(
            'beacon_core',
            makeFaceted(makeLatheProfile([
                [0, -0.22 * S],
                [0.11 * S, 0],
                [0, 0.22 * S]
            ], 8)),
            matCrystal,
            false
        ));
        spindleCore.userData.allowFloat = true;
        corePivot.add(spindleCore);
    } else {
        const ruinedCap = markNamedPart(makeMesh(
            'pillar_ruined_abacus',
            bakeConvexEdgeHighlight(makeRoundedBox(L.abacusW * 0.90, L.abacusH * 1.1, L.abacusW * 0.84, 0.032 * S, 2, 2.4)),
            matStoneBase
        ));
        ruinedCap.position.set(-0.04 * S, abacusY + L.abacusH * 0.45, 0.02 * S);
        ruinedCap.rotation.set(0.05, 0.08, -0.09);
        animGroup.add(ruinedCap);

        for (let i = 0; i < 2; i++) {
            const ang = i * 1.9 - 0.5;
            const stubPts = [
                [Math.sin(ang) * 0.24 * S, abacusY + L.abacusH * 0.7, Math.cos(ang) * 0.24 * S],
                [Math.sin(ang) * 0.30 * S, abacusY + L.abacusH + (0.24 + i * 0.10) * S, Math.cos(ang) * 0.30 * S]
            ];
            const stub = makeMesh(`pillar_ruin_rib_${i + 1}`, makeTaperedTube(stubPts, [0.048 * S, 0.026 * S], 8, 6), matMarble);
            animGroup.add(stub);
        }

        const ruinMoss = makeMesh(
            'pillar_ruin_moss_tuft',
            makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.35, scaleY: 0.55, scaleZ: 1.15, seed: 41 }),
            matLeaf
        );
        ruinMoss.position.set(-0.18 * S, abacusY + L.abacusH + 0.04 * S, 0.12 * S);
        animGroup.add(ruinMoss);

        corePivot.position.set(0.10 * S, abacusY + L.abacusH + 0.14 * S, -0.06 * S);
        const shardCore = markNamedPart(makeMesh(
            'beacon_core',
            makeFaceted(makeLatheProfile([
                [0, -0.14 * S],
                [0.085 * S, 0],
                [0, 0.18 * S]
            ], 6)),
            matCrystal,
            false
        ));
        shardCore.rotation.set(0.16, 0, -0.18);
        corePivot.add(shardCore);
    }

    // ---- 4. Hero Asymmetry: Helical Climbing Vine, Leaf Puffs & Hanging Crystal Lantern ----
    if (hasVineAndLantern) {
        const vineY0 = L.shaftBaseY + 0.08 * S;
        const vineY1 = L.shaftTopY - 0.14 * S;
        const vineTurns = 1.35;
        const vineStartDeg = 35;
        const vineGeo = wrapRibbonOnSurface(
            (y) => evalShaftRadiusAtY(y),
            vineY0,
            vineY1,
            { turns: vineTurns, samples: 32, thickness: 0.044 * S, width: 0.052 * S, embed: 0.012 * S, startDeg: vineStartDeg, profile: 'round' }
        );
        const vineMesh = markNamedPart(makeMesh('pillar_climbing_vine', vineGeo, matVine));
        animGroup.add(vineMesh);

        const leafGeo = makeSmoothBlob(0.095 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.35, scaleY: 0.44, scaleZ: 0.92, seed: 19 });
        const leafCount = 6;
        for (let i = 0; i < leafCount; i++) {
            const u = (i + 0.6) / (leafCount + 0.4);
            const yLeaf = vineY0 + u * (vineY1 - vineY0);
            const ang = (vineStartDeg * Math.PI / 180) + u * vineTurns * Math.PI * 2;
            const rLeaf = evalShaftRadiusAtY(yLeaf) + 0.045 * S;
            const leaf = makeMesh(`pillar_vine_leaf_${i + 1}`, leafGeo, matLeaf);
            leaf.position.set(Math.sin(ang) * rLeaf, yLeaf, Math.cos(ang) * rLeaf);
            leaf.rotation.set((rand() - 0.5) * 0.3, ang, (rand() - 0.5) * 0.35);
            animGroup.add(leaf);
        }
        leafGeo.dispose();

        const bracketY = L.shaftTopY - 0.36 * S;
        const rBrk = evalShaftRadiusAtY(bracketY);
        const lanternX = rBrk + 0.42 * S;
        const armPts = [
            [rBrk - 0.03 * S, bracketY, 0.08 * S],
            [rBrk + 0.22 * S, bracketY + 0.14 * S, 0.14 * S],
            [lanternX, bracketY + 0.08 * S, 0.18 * S],
            [lanternX, bracketY - 0.02 * S, 0.18 * S]
        ];
        const bracketArm = markNamedPart(makeMesh('pillar_lantern_bracket', makeTaperedTube(armPts, [0.032 * S, 0.026 * S, 0.022 * S, 0.016 * S], 12, 6), matGold));
        animGroup.add(bracketArm);

        makeStrutBetween(
            'pillar_lantern_brace',
            [rBrk - 0.02 * S, bracketY - 0.22 * S, 0.08 * S],
            [rBrk + 0.24 * S, bracketY + 0.10 * S, 0.14 * S],
            0.016 * S,
            matGold,
            { parent: animGroup, embed: 0.02 * S }
        );

        const lanZ = 0.18 * S;
        const lanTopY = bracketY - 0.16 * S;
        makeStrutBetween(
            'pillar_lantern_chain',
            [lanternX, bracketY - 0.01 * S, lanZ],
            [lanternX, lanTopY, lanZ],
            0.012 * S,
            matGold,
            { parent: animGroup, embed: 0.015 * S }
        );

        const lanCap = makeMesh(
            'pillar_lantern_cap',
            makeLatheProfile([
                [0, 0],
                [0.14 * S, 0],
                [0.09 * S, 0.08 * S],
                [0, 0.12 * S]
            ], 8),
            matGold
        );
        lanCap.position.set(lanternX, lanTopY - 0.09 * S, lanZ);
        animGroup.add(lanCap);

        const lanGlass = markNamedPart(makeMesh(
            'pillar_lantern_glass',
            makeLatheProfile([
                [0, -0.14 * S],
                [0.085 * S, -0.12 * S],
                [0.115 * S, 0],
                [0.095 * S, 0.12 * S],
                [0, 0.13 * S]
            ], 10),
            matGlass,
            false
        ));
        lanGlass.position.set(lanternX, lanTopY - 0.21 * S, lanZ);
        animGroup.add(lanGlass);

        const lanCore = makeMesh(
            'pillar_lantern_crystal',
            makeFaceted(makeLatheProfile([
                [0, -0.075 * S],
                [0.048 * S, 0],
                [0, 0.075 * S]
            ], 6)),
            matCrystal,
            false
        );
        lanCore.position.set(lanternX, lanTopY - 0.21 * S, lanZ);
        animGroup.add(lanCore);

        const lanBase = makeMesh(
            'pillar_lantern_base',
            makeLatheProfile([
                [0, -0.09 * S],
                [0.055 * S, -0.03 * S],
                [0.11 * S, 0.02 * S],
                [0, 0.02 * S]
            ], 8),
            matGold
        );
        lanBase.position.set(lanternX, lanTopY - 0.34 * S, lanZ);
        animGroup.add(lanBase);
    }

    // ---- 5. Grounded Plinth Moss & Crystal Accents (Strictly Clamped Inside Plinth) ----
    const mossGeo = makeSmoothBlob(0.14 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.3, scaleY: 0.55, scaleZ: 1.1, seed: 73 });
    for (const [mi, mx, mz] of [[1, 0.54 * S, 0.52 * S], [2, -0.56 * S, 0.48 * S], [3, -0.50 * S, -0.54 * S]]) {
        const moss = makeMesh(`pillar_plinth_moss_${mi}`, mossGeo, matLeaf);
        moss.position.set(mx, L.plinthH + 0.025 * S, mz);
        moss.rotation.y = rand() * Math.PI;
        animGroup.add(moss);
    }
    mossGeo.dispose();

    // ---- 6. Standard Sockets & Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.14 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.topMountY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, L.midBandY, rMid + 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinthBase, plinthStep], { name: 'col_pillar_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([shaftMesh, capitalBell], { name: 'col_pillar_shaft', type: 'capsule', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}