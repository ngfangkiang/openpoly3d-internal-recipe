// Asset: lean_to_branch_shelter | Pack: nature | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'lean_to_branch_shelter',
    name: 'Lean-To Branch Shelter',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'shelter_cover', 'night_campfire', 'equippable_sockets'],
    sceneTags: ['shelter', 'lean_to', 'bushcraft', 'branches', 'forest', 'survival', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'summer_pine', options: ['summer_pine', 'autumn_amber', 'winter_frost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shelterWidth: { type: 'number', group: 'proportion', default: 3.2, min: 2.6, max: 3.8, step: 0.3 },
        hasCampfireAndLantern: { type: 'boolean', group: 'structure', default: true },
        hasSideWindbreaks: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Summer Pine Lean-To',
            values: { season: 'summer_pine', accentColor: '', shelterWidth: 3.2, hasCampfireAndLantern: true, hasSideWindbreaks: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Scout Frame',
            values: { season: 'summer_pine', accentColor: '', shelterWidth: 2.6, hasCampfireAndLantern: false, hasSideWindbreaks: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Autumn Camp',
            values: { season: 'autumn_amber', accentColor: '', shelterWidth: 3.8, hasCampfireAndLantern: true, hasSideWindbreaks: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Frost Night Hearth',
            values: { season: 'winter_frost', accentColor: '#FF9E2C', shelterWidth: 3.2, hasCampfireAndLantern: true, hasSideWindbreaks: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Enclosed Bivouac',
            values: { season: 'autumn_amber', accentColor: '#FFBE42', shelterWidth: 3.5, hasCampfireAndLantern: false, hasSideWindbreaks: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['forest_campfire_tripod', 'mossy_trail_signpost', 'bushcraft_log_bench', 'hollow_pine_stump'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeTaperedTube, makeSmoothBlob,
        makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['summer_pine', 'autumn_amber', 'winter_frost'], 'summer_pine');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shelterWidth = clamp(options.shelterWidth, 2.6, 3.8, 3.2);
    const hasCampfireAndLantern = options.hasCampfireAndLantern !== undefined ? Boolean(options.hasCampfireAndLantern) : true;
    const hasSideWindbreaks = options.hasSideWindbreaks !== undefined ? Boolean(options.hasSideWindbreaks) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ season, accentColor, shelterWidth, hasCampfireAndLantern, hasSideWindbreaks, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, season
    });

    const PALETTES = {
        summer_pine: {
            soil: '#6A523B', moss: '#56A846', bark: '#6E4726', woodLight: '#9C6B3F',
            foliage: '#2E6F40', foliageTip: '#4D9448', rope: '#C8A66E', blanket: '#C93B4B',
            stone: '#7A828E', leather: '#5A3A22', glow: '#FF9E2C'
        },
        autumn_amber: {
            soil: '#6E5038', moss: '#8A8C3C', bark: '#654024', woodLight: '#9E6E3E',
            foliage: '#B85A2A', foliageTip: '#DF8B32', rope: '#C6A266', blanket: '#2F6FD6',
            stone: '#7B7774', leather: '#52341F', glow: '#FF9628'
        },
        winter_frost: {
            soil: '#635C56', moss: '#DCE8F2', bark: '#584436', woodLight: '#876B52',
            foliage: '#2D594B', foliageTip: '#EEF5FB', rope: '#BFB39E', blanket: '#9E3848',
            stone: '#747F8C', leather: '#4B362A', glow: '#FFAB38'
        }
    };
    const pal = PALETTES[season] || PALETTES.summer_pine;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthW = (shelterWidth + 1.45) * S;
    const plinthH = 0.24 * S;
    const plinthD = 3.95 * S;
    const plinthTopY = plinthH + 0.042 * S;
    const halfSpanX = shelterWidth * 0.5 * S;
    const frontPostZ = 0.42 * S;
    const backAnchorZ = -1.32 * S;
    const ridgeY = plinthTopY + 1.88 * S;
    const backAnchorY = plinthTopY + 0.14 * S;
    const slopeRunZ = frontPostZ - backAnchorZ;
    const slopeRiseY = ridgeY - backAnchorY;
    const slopeLen = Math.hypot(slopeRunZ, slopeRiseY);
    const roofTiltX = Math.atan2(slopeRiseY, slopeRunZ);

    const L = strictLayout({
        S,
        plinthW, plinthH, plinthD, plinthTopY,
        halfSpanX,
        frontPostZ, backAnchorZ,
        ridgeY, backAnchorY,
        slopeRunZ, slopeRiseY, slopeLen, roofTiltX,
        rPost: 0.088 * S,
        rRidge: 0.074 * S,
        rRafter: 0.046 * S,
        rPurlin: 0.032 * S,
        ridgeOverhang: 0.38 * S,
        shelterCenterZ: (frontPostZ + backAnchorZ) * 0.5,
        campfireX: -(halfSpanX * 0.38),
        campfireZ: 1.24 * S,
        hasCampfireAndLantern,
        hasSideWindbreaks
    });

    const matSoil = makeMat('mat_shelter_soil', 'stone_mineral', { color: pal.soil, roughness: 0.90, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matMoss = makeMat('mat_shelter_moss', 'primary_surface', { color: pal.moss, roughness: 0.86, metalness: 0.02 });
    const matBark = makeMat('mat_shelter_bark', 'wood_natural', { color: pal.bark, roughness: 0.84, metalness: 0.02, microKind: 'bark', weathering: roleProfile.weatheringPreset });
    const matWoodLight = makeMat('mat_shelter_wood_light', 'wood_natural', { color: pal.woodLight, roughness: 0.74, metalness: 0.02 });
    const matFoliage = makeMat('mat_shelter_foliage', 'primary_surface', { color: pal.foliage, roughness: 0.78, metalness: 0.02 });
    const matFoliageTip = makeMat('mat_shelter_foliage_tip', 'secondary_trim', { color: pal.foliageTip, roughness: 0.72, metalness: 0.02 });
    const matRope = makeMat('mat_shelter_rope', 'cloth_accent', { color: pal.rope, roughness: 0.86, metalness: 0.02, microKind: 'woven_basket' });
    const matBlanket = makeMat('mat_shelter_blanket', 'cloth_accent', { color: pal.blanket, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_shelter_leather', 'secondary_trim', { color: pal.leather, roughness: 0.62, metalness: 0.04, microKind: 'leather' });
    const matStone = makeMat('mat_shelter_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matIron = makeMat('mat_shelter_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.86 });
    const matGlass = makeMat('mat_shelter_glass', 'glass_clear', { color: '#FFE8B8', roughness: 0.14, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false });
    const matEmber = makeMat('mat_shelter_ember', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.summer_pine;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shelter_soil) matByName.mat_shelter_soil.color.set(p.soil);
        if (matByName.mat_shelter_moss) matByName.mat_shelter_moss.color.set(p.moss);
        if (matByName.mat_shelter_bark) matByName.mat_shelter_bark.color.set(p.bark);
        if (matByName.mat_shelter_wood_light) matByName.mat_shelter_wood_light.color.set(p.woodLight);
        if (matByName.mat_shelter_foliage) matByName.mat_shelter_foliage.color.set(p.foliage);
        if (matByName.mat_shelter_foliage_tip) matByName.mat_shelter_foliage_tip.color.set(p.foliageTip);
        if (matByName.mat_shelter_blanket) matByName.mat_shelter_blanket.color.set(p.blanket);
        if (matByName.mat_shelter_stone) matByName.mat_shelter_stone.color.set(p.stone);
        if (matByName.mat_shelter_ember) {
            matByName.mat_shelter_ember.color.set(g);
            setDayEmissive(matByName.mat_shelter_ember, g, 0.28);
            setNightEmissive(matByName.mat_shelter_ember, g, 1.55);
        }
    });

    // 1. Grounded Forest-Floor Plinth & Moss Carpet
    const plinth = markNamedPart(makeMesh('shelter_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.10 * S, 2, 2.45), matSoil));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const mossPad = markNamedPart(makeMesh('shelter_moss_pad', makeRoundedBox(L.plinthW - 0.16 * S, 0.064 * S, L.plinthD - 0.16 * S, 0.028 * S, 2, 2.5), matMoss));
    mossPad.position.set(0, L.plinthH + 0.010 * S, 0);
    animGroup.add(mossPad);

    // 2. Primary Forked Front Timber Posts & Ridgepole
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.halfSpanX;
        const leanX = -sgn * 0.05 * S;
        const postPts = [
            [px, L.plinthTopY - 0.05 * S, L.frontPostZ],
            [px + leanX * 0.4, L.plinthTopY + 0.65 * S, L.frontPostZ + 0.02 * S],
            [px + leanX * 0.85, L.plinthTopY + 1.32 * S, L.frontPostZ - 0.01 * S],
            [px + leanX, L.ridgeY + 0.04 * S, L.frontPostZ]
        ];
        const postGeo = makeTaperedTube(postPts, [L.rPost * 1.38, L.rPost * 1.04, L.rPost * 0.94, L.rPost * 0.86], 10, 8);
        const postMesh = markNamedPart(makeMesh(`fork_post_${tag}`, postGeo, matBark));
        animGroup.add(postMesh);

        // Y-fork tines cradling the ridgepole
        for (const fz of [-1, 1]) {
            const tinePts = [
                [px + leanX * 0.92, L.ridgeY - 0.14 * S, L.frontPostZ],
                [px + leanX * 1.05, L.ridgeY + 0.16 * S, L.frontPostZ + fz * 0.13 * S],
                [px + leanX * 1.12, L.ridgeY + 0.28 * S, L.frontPostZ + fz * 0.18 * S]
            ];
            const tineMesh = makeMesh(`fork_tine_${tag}_${fz > 0 ? 'f' : 'b'}`, makeTaperedTube(tinePts, [L.rPost * 0.62, L.rPost * 0.48, L.rPost * 0.30], 6, 7), matBark);
            animGroup.add(tineMesh);
        }

        // Chunky lashing collar around the fork-ridgepole joint
        const lashCollar = makeMesh(`ridge_lashing_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.19 * S, 0.22 * S, 0.05 * S, 2, 2.4)), matRope);
        lashCollar.position.set(px + leanX, L.ridgeY - 0.01 * S, L.frontPostZ);
        lashCollar.rotation.set(0.08, sgn * 0.12, sgn * 0.06);
        animGroup.add(lashCollar);
    }

    const ridgePts = [
        [-(L.halfSpanX + L.ridgeOverhang), L.ridgeY + 0.01 * S, L.frontPostZ],
        [-(L.halfSpanX * 0.45), L.ridgeY + 0.04 * S, L.frontPostZ + 0.015 * S],
        [L.halfSpanX * 0.45, L.ridgeY + 0.03 * S, L.frontPostZ - 0.01 * S],
        [L.halfSpanX + L.ridgeOverhang, L.ridgeY + 0.02 * S, L.frontPostZ]
    ];
    const ridgepole = markNamedPart(makeMesh('shelter_ridgepole', makeTaperedTube(ridgePts, [L.rRidge * 0.86, L.rRidge * 1.06, L.rRidge * 1.02, L.rRidge * 0.84], 14, 9), matBark));
    animGroup.add(ridgepole);

    // 3. Back Ground Anchor Log & Driven Stakes
    const backLogPts = [
        [-(L.halfSpanX + 0.24 * S), L.backAnchorY, L.backAnchorZ],
        [0, L.backAnchorY + 0.02 * S, L.backAnchorZ - 0.02 * S],
        [L.halfSpanX + 0.24 * S, L.backAnchorY, L.backAnchorZ]
    ];
    const backAnchorLog = markNamedPart(makeMesh('back_anchor_log', makeTaperedTube(backLogPts, [0.11 * S, 0.125 * S, 0.105 * S], 10, 8), matBark));
    animGroup.add(backAnchorLog);

    for (const [si, sx] of [[-L.halfSpanX * 0.82], [0], [L.halfSpanX * 0.82]].map((v, i) => [i + 1, v[0]])) {
        const stakeGeo = makeTaperedTube([
            [sx, L.plinthTopY - 0.04 * S, L.backAnchorZ - 0.14 * S],
            [sx, L.backAnchorY + 0.24 * S, L.backAnchorZ - 0.10 * S]
        ], [0.042 * S, 0.028 * S], 4, 6);
        animGroup.add(makeMesh(`back_stake_${si}`, stakeGeo, matWoodLight));
    }

    // 4. Sloped Branch Rafters & Cross-Purlins
    const rafterCount = Math.max(7, Math.round(shelterWidth * 2.4));
    for (let i = 0; i < rafterCount; i++) {
        const u = rafterCount > 1 ? i / (rafterCount - 1) : 0.5;
        const rx = -L.halfSpanX + 0.08 * S + u * (L.halfSpanX * 2 - 0.16 * S);
        const jitterX = (rand() - 0.5) * 0.05 * S;
        const bowY = 0.04 * S + (rand() - 0.5) * 0.025 * S;
        const pTop = [rx + jitterX, L.ridgeY + 0.05 * S, L.frontPostZ + 0.14 * S];
        const pMid = [rx + jitterX * 0.5, (L.ridgeY + L.backAnchorY) * 0.5 + bowY, L.shelterCenterZ];
        const pBot = [rx - jitterX * 0.4, L.backAnchorY - 0.06 * S, L.backAnchorZ - 0.18 * S];
        const rafterMesh = makeMesh(`roof_rafter_${i + 1}`, makeTaperedTube([pTop, pMid, pBot], [L.rRafter * 0.82, L.rRafter * 1.02, L.rRafter * 1.15], 8, 7), matWoodLight);
        animGroup.add(rafterMesh);
    }

    for (const [pi, t] of [0.22, 0.52, 0.80].entries()) {
        const pz = L.backAnchorZ + t * L.slopeRunZ;
        const py = L.backAnchorY + t * L.slopeRiseY + 0.085 * S;
        const purlinPts = [
            [-(L.halfSpanX + 0.16 * S), py, pz],
            [0, py + 0.025 * S, pz],
            [L.halfSpanX + 0.16 * S, py, pz]
        ];
        animGroup.add(makeMesh(`roof_purlin_${pi + 1}`, makeTaperedTube(purlinPts, [L.rPurlin * 0.88, L.rPurlin * 1.06, L.rPurlin * 0.88], 8, 6), matBark));
    }

    // 5. Shingled Vinyl-Chibi Pine Bough Roof Canopy (3 Overlapping Tiers)
    const boughBlobGeo = makeSmoothBlob(0.42 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.3, scaleX: 1.32, scaleY: 0.44, scaleZ: 1.05, seed: 11 });
    const boughTipGeo = makeSmoothBlob(0.32 * S, { wSeg: 9, hSeg: 7, amp: 0.15, freq: 2.5, scaleX: 1.18, scaleY: 0.40, scaleZ: 0.96, seed: 23 });
    const tierFracs = [0.18, 0.50, 0.82];
    const colsPerTier = Math.max(4, Math.round(shelterWidth * 1.45));
    for (let ti = 0; ti < tierFracs.length; ti++) {
        const t = tierFracs[ti];
        const bz = L.backAnchorZ + t * L.slopeRunZ;
        const by = L.backAnchorY + t * L.slopeRiseY + 0.16 * S + ti * 0.015 * S;
        for (let ci = 0; ci < colsPerTier; ci++) {
            const cu = colsPerTier > 1 ? ci / (colsPerTier - 1) : 0.5;
            const bx = -L.halfSpanX + 0.14 * S + cu * (L.halfSpanX * 2 - 0.28 * S) + (ti % 2 === 1 ? 0.08 * S : -0.04 * S);
            const useTip = (ti + ci) % 3 === 0;
            const bough = makeMesh(`roof_bough_t${ti + 1}_${ci + 1}`, useTip ? boughTipGeo : boughBlobGeo, useTip ? matFoliageTip : matFoliage);
            bough.position.set(bx, by + (rand() - 0.5) * 0.03 * S, bz + (rand() - 0.5) * 0.04 * S);
            bough.rotation.set(L.roofTiltX + (rand() - 0.5) * 0.06, (rand() - 0.5) * 0.22, (rand() - 0.5) * 0.08);
            animGroup.add(bough);
        }
    }
    boughBlobGeo.dispose();
    boughTipGeo.dispose();

    // 6. Optional Side Windbreak Branch Walls (Structure Knob)
    if (L.hasSideWindbreaks) {
        const brushGeo = makeSmoothBlob(0.28 * S, { wSeg: 9, hSeg: 7, amp: 0.15, scaleX: 0.58, scaleY: 0.88, scaleZ: 1.35, seed: 37 });
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const wx = sgn * (L.halfSpanX - 0.04 * S);
            for (const [bi, frac] of [0.24, 0.52, 0.78].entries()) {
                const sz = L.backAnchorZ + frac * L.slopeRunZ;
                const topY = L.backAnchorY + frac * L.slopeRiseY;
                makeStrutBetween(`windbreak_pole_${tag}_${bi + 1}`, [wx, L.plinthTopY - 0.03 * S, sz], [wx, topY + 0.02 * S, sz], [0.036 * S, 0.028 * S], matWoodLight, { parent: animGroup, embed: 0.02 * S });
            }
            const brush = makeMesh(`windbreak_brush_${tag}`, brushGeo, matFoliage);
            brush.position.set(wx + sgn * 0.05 * S, L.plinthTopY + 0.28 * S, L.shelterCenterZ - 0.16 * S);
            brush.rotation.y = sgn * 0.08;
            animGroup.add(brush);
        }
        brushGeo.dispose();
    }

    // 7. Cozy Interior: Pine-Bough Sleeping Mat, Blanket & Firewood Stack
    const bedPad = markNamedPart(makeMesh('shelter_sleeping_mat', makeRoundedBox(1.58 * S, 0.14 * S, 0.96 * S, 0.045 * S, 2, 2.45), matBlanket));
    bedPad.position.set(-0.24 * S, L.plinthTopY + 0.055 * S, L.shelterCenterZ - 0.08 * S);
    bedPad.rotation.y = 0.05;
    animGroup.add(bedPad);

    const pillowPts = [[-0.92 * S, L.plinthTopY + 0.14 * S, L.shelterCenterZ - 0.42 * S], [-0.92 * S, L.plinthTopY + 0.14 * S, L.shelterCenterZ + 0.22 * S]];
    const pillowRoll = makeMesh('shelter_bedroll_pillow', makeTaperedTube(pillowPts, [0.11 * S, 0.11 * S], 6, 8), matRope);
    animGroup.add(pillowRoll);

    // Asymmetric stacked firewood logs inside-left (+X)
    const stackBaseX = L.halfSpanX - 0.48 * S;
    const stackZ = L.shelterCenterZ - 0.12 * S;
    const logGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.32 * S], [0.068 * S, -0.32 * S], [0.072 * S, 0], [0.066 * S, 0.32 * S], [0, 0.32 * S]
    ], 8));
    for (const [li, dx, dy] of [[1, -0.09, 0.06], [2, 0.08, 0.06], [3, 0.0, 0.17]]) {
        const fLog = makeMesh(`firewood_log_${li}`, logGeo, matBark);
        fLog.position.set(stackBaseX + dx * S, L.plinthTopY + dy * S, stackZ);
        fLog.rotation.set(Math.PI * 0.5, 0.14 + (li - 2) * 0.06, 0);
        animGroup.add(fLog);
    }
    logGeo.dispose();

    // 8. Front-Left Trail Marker Plaque + 512px Canvas Decal
    const plaque = markNamedPart(makeMesh('trail_marker_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.32 * S, 0.055 * S, 0.018 * S, 2, 2.5)), matWoodLight));
    plaque.position.set(L.halfSpanX - 0.04 * S, L.plinthTopY + 1.24 * S, L.frontPostZ + 0.095 * S);
    plaque.rotation.y = 0.16;
    animGroup.add(plaque);

    const trailDecalMat = makeCanvasDecal('mat_trail_marker_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#8A5B32';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#3E2511';
        ctx2d.lineWidth = 18;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        // Pine tree silhouette
        ctx2d.fillStyle = '#2E6F40';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.28, h * 0.20);
        ctx2d.lineTo(w * 0.14, h * 0.62);
        ctx2d.lineTo(w * 0.42, h * 0.62);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#4A2E17';
        ctx2d.fillRect(w * 0.25, h * 0.62, w * 0.06, h * 0.18);
        // Crisp trail number text with maxWidth
        ctx2d.fillStyle = '#FFF4DC';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CAMP 04', w * 0.68, h * 0.44, w * 0.46);
        ctx2d.font = 'bold 38px sans-serif';
        ctx2d.fillStyle = '#E6C280';
        ctx2d.fillText('NORTH TRAIL', w * 0.68, h * 0.68, w * 0.46);
    }, { width: 512, height: 356, roughness: 0.52, metalness: 0.04 });
    mountSurfaceDecal('trail_marker_face', plaque, trailDecalMat, [0.39 * S, 0.26 * S], {
        face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 9. Optional Hero Asymmetric Campfire Ring, Hanging Lantern & Trail Pack (Structure Knob)
    if (L.hasCampfireAndLantern) {
        // Clamp campfire strictly inside plinth bounds
        const cfX = clamp(L.campfireX, -(L.plinthW * 0.5 - 0.55 * S), L.plinthW * 0.5 - 0.55 * S, L.campfireX);
        const cfZ = clamp(L.campfireZ, -(L.plinthD * 0.5 - 0.55 * S), L.plinthD * 0.5 - 0.55 * S, L.campfireZ);

        const stoneGeo = makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.0, seed: 51 });
        const ringCount = 8;
        const rRing = 0.34 * S;
        for (let i = 0; i < ringCount; i++) {
            const ang = (i / ringCount) * Math.PI * 2;
            const st = makeMesh(`campfire_stone_${i + 1}`, stoneGeo, matStone);
            st.position.set(cfX + Math.cos(ang) * rRing, L.plinthTopY + 0.045 * S, cfZ + Math.sin(ang) * rRing);
            st.rotation.y = ang + 0.3;
            animGroup.add(st);
        }
        stoneGeo.dispose();

        // Crossed firewood logs inside fire pit
        for (let ci = 0; ci < 3; ci++) {
            const a = (ci / 3) * Math.PI + 0.2;
            const dx = Math.cos(a) * 0.24 * S;
            const dz = Math.sin(a) * 0.24 * S;
            makeStrutBetween(`campfire_log_${ci + 1}`, [cfX - dx, L.plinthTopY + 0.03 * S, cfZ - dz], [cfX + dx, L.plinthTopY + 0.14 * S, cfZ + dz], 0.038 * S, matBark, { parent: animGroup, embed: 0.015 * S });
        }

        const emberCore = markNamedPart(makeMesh('campfire_ember_core', makeSmoothBlob(0.16 * S, { wSeg: 9, hSeg: 7, amp: 0.18, scaleX: 1.0, scaleY: 1.35, scaleZ: 1.0, seed: 71 }), matEmber, false));
        emberCore.position.set(cfX, L.plinthTopY + 0.14 * S, cfZ);
        animGroup.add(emberCore);

        // Hanging Bushcraft Lantern on Front-Right (-X) Ridgepole Overhang
        const lanX = -(L.halfSpanX + L.ridgeOverhang * 0.62);
        const lanTopY = L.ridgeY - 0.04 * S;
        const lanBodyY = lanTopY - 0.44 * S;
        makeStrutBetween('lantern_chain', [lanX, lanTopY, L.frontPostZ], [lanX, lanBodyY + 0.16 * S, L.frontPostZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.02 * S });

        const lanCapGeo = makeLatheProfile([
            [0, 0.15 * S], [0.05 * S, 0.13 * S], [0.135 * S, 0.06 * S], [0.145 * S, 0.02 * S], [0, 0.02 * S]
        ], 10);
        const lanCap = markNamedPart(makeMesh('hanging_lantern_cap', lanCapGeo, matIron));
        lanCap.position.set(lanX, lanBodyY + 0.08 * S, L.frontPostZ);
        animGroup.add(lanCap);

        const lanBase = makeMesh('hanging_lantern_base', makeLatheProfile([
            [0, -0.14 * S], [0.125 * S, -0.14 * S], [0.135 * S, -0.09 * S], [0.11 * S, -0.07 * S], [0, -0.07 * S]
        ], 10), matIron);
        lanBase.position.set(lanX, lanBodyY, L.frontPostZ);
        animGroup.add(lanBase);

        const lanGlass = makeMesh('hanging_lantern_glass', makeLatheProfile([
            [0, -0.08 * S], [0.095 * S, -0.08 * S], [0.105 * S, 0.02 * S], [0.092 * S, 0.10 * S], [0, 0.10 * S]
        ], 10), matGlass, false);
        lanGlass.position.set(lanX, lanBodyY, L.frontPostZ);
        animGroup.add(lanGlass);

        const lanFlame = makeMesh('hanging_lantern_core', makeSmoothBlob(0.052 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleY: 1.45, seed: 89 }), matEmber, false);
        lanFlame.position.set(lanX, lanBodyY + 0.01 * S, L.frontPostZ);
        animGroup.add(lanFlame);

        // Explorer Backpack resting by the front-left post
        const packX = clamp(L.halfSpanX + 0.30 * S, -(L.plinthW * 0.5 - 0.32 * S), L.plinthW * 0.5 - 0.32 * S, L.halfSpanX + 0.24 * S);
        const packZ = L.frontPostZ + 0.28 * S;
        const campPack = markNamedPart(makeMesh('explorer_camp_pack', makeRoundedBox(0.38 * S, 0.46 * S, 0.26 * S, 0.06 * S, 2, 2.4), matLeather));
        campPack.position.set(packX, L.plinthTopY + 0.21 * S, packZ);
        campPack.rotation.set(-0.14, -0.45, 0.06);
        animGroup.add(campPack);

        const packFlap = makeMesh('explorer_pack_flap', makeRoundedBox(0.36 * S, 0.12 * S, 0.27 * S, 0.04 * S, 2, 2.4), matBlanket);
        packFlap.position.set(packX - 0.01 * S, L.plinthTopY + 0.42 * S, packZ + 0.02 * S);
        packFlap.rotation.set(-0.14, -0.45, 0.06);
        animGroup.add(packFlap);
    }

    // 10. Ground Scatter Rocks & Tufts (Back-3/4 & Perimeter Polish)
    const accentRockGeo = makeSmoothBlob(0.16 * S, { wSeg: 8, hSeg: 6, amp: 0.18, scaleX: 1.25, scaleY: 0.68, scaleZ: 1.05, seed: 97 });
    for (const [ri, rx, rz, sc] of [
        [1, L.halfSpanX + 0.34 * S, -0.95 * S, 1.1],
        [2, -(L.halfSpanX + 0.32 * S), -1.12 * S, 0.95],
        [3, 0.48 * S, L.backAnchorZ - 0.32 * S, 0.85]
    ]) {
        const rock = makeMesh(`perimeter_rock_${ri}`, accentRockGeo, matStone);
        rock.position.set(
            clamp(rx, -(L.plinthW * 0.5 - 0.28 * S), L.plinthW * 0.5 - 0.28 * S, rx),
            L.plinthTopY + 0.04 * S,
            clamp(rz, -(L.plinthD * 0.5 - 0.28 * S), L.plinthD * 0.5 - 0.28 * S, rz)
        );
        rock.scale.setScalar(sc);
        rock.rotation.y = ri * 1.1;
        animGroup.add(rock);
    }
    accentRockGeo.dispose();

    // 11. Standard Sockets & Analytical Colliders (OBB Sloped Roof)
    addSocket('front_entry', animGroup, [0, L.plinthTopY, L.frontPostZ + 0.48 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.ridgeY + 0.26 * S, L.frontPostZ - 0.15 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('interior_socket', animGroup, [0, L.plinthTopY + 0.14 * S, L.shelterCenterZ], [0, 0, 0], { accepts: ['backpack', 'pickup', 'prop_small'] });

    addCollider({
        name: 'col_shelter_plinth', type: 'box', parentNode: animGroup,
        center: [0, L.plinthH * 0.5, 0], halfExtents: [L.plinthW * 0.5, L.plinthH * 0.5, L.plinthD * 0.5],
        layer: 'terrain'
    });
    addCollider({
        name: 'col_shelter_roof_obb', type: 'box', parentNode: animGroup,
        center: [0, (L.ridgeY + L.backAnchorY) * 0.5 + 0.14 * S, L.shelterCenterZ],
        rot: [L.roofTiltX, 0, 0],
        halfExtents: [L.halfSpanX + 0.22 * S, 0.20 * S, L.slopeLen * 0.54],
        layer: 'architecture'
    });
    for (const sgn of [-1, 1]) {
        addCollider({
            name: `col_shelter_post_${sgn > 0 ? 'l' : 'r'}`, type: 'capsule', parentNode: animGroup,
            center: [sgn * L.halfSpanX, (L.plinthTopY + L.ridgeY) * 0.5, L.frontPostZ],
            radius: 0.12 * S, height: L.ridgeY - L.plinthTopY, axis: 'y',
            layer: 'architecture'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}