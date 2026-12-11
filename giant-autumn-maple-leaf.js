// Asset: giant_autumn_maple_leaf | Pack: nature | OpenPoly3D V1.0 Recipe
// Blueprint: Giant 5-lobe sculpted autumn maple leaf canopy on a mossy woodland diorama plinth.
// Structure: Grounded stone-moss plinth, arched petiole, 5 overlapping serrated lobes with 3D veins, acorns, glowing mushrooms, and dewdrops.

export const meta = {
    id: 'giant_autumn_maple_leaf',
    name: 'Giant Autumn Maple Leaf',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.1, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_canopy', 'diorama_shelter', 'night_bioluminescence', 'equippable_sockets'],
    sceneTags: ['nature', 'autumn', 'maple', 'leaf', 'foliage', 'forest', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_maple', options: ['crimson_maple', 'golden_amber', 'burnt_ochre'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        leafSpread: { type: 'number', group: 'proportion', default: 2.6, min: 2.0, max: 3.2, step: 0.2 },
        leafTiltDeg: { type: 'number', group: 'proportion', default: 22, min: 10, max: 34, step: 2 },
        hasWoodlandCluster: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Maple Hero', values: { colorway: 'crimson_maple', accentColor: '', leafSpread: 2.6, leafTiltDeg: 22, hasWoodlandCluster: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Golden Leaf', values: { colorway: 'golden_amber', accentColor: '', leafSpread: 2.0, leafTiltDeg: 14, hasWoodlandCluster: false, nightMode: false, scale: 0.75 } },
        grand_max: { label: 'Grand Autumn Canopy', values: { colorway: 'crimson_maple', accentColor: '', leafSpread: 3.2, leafTiltDeg: 28, hasWoodlandCluster: true, nightMode: false, scale: 1.35 } },
        night_or_state: { label: 'Firefly Dusk Shelter', values: { colorway: 'burnt_ochre', accentColor: '#FF9E2C', leafSpread: 2.6, leafTiltDeg: 26, hasWoodlandCluster: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Wide Flat Golden Leaf', values: { colorway: 'golden_amber', accentColor: '#FFD166', leafSpread: 3.0, leafTiltDeg: 12, hasWoodlandCluster: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['mossy_acorn_lantern', 'autumn_toadstool_cluster', 'hollow_maple_stump', 'woodland_stone_bridge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
        makeSmoothBlob, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_maple', 'golden_amber', 'burnt_ochre'], 'crimson_maple');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const leafSpread = clamp(options.leafSpread, 2.0, 3.2, 2.6);
    const leafTiltDeg = clamp(options.leafTiltDeg, 10, 34, 22);
    const hasWoodlandCluster = options.hasWoodlandCluster !== undefined ? Boolean(options.hasWoodlandCluster) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.75, 1.35, 1.0);

    setAppliedOptions({ colorway, accentColor, leafSpread, leafTiltDeg, hasWoodlandCluster, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway, season: 'autumn'
    });

    const PALETTES = {
        crimson_maple: {
            blade: '#C8372D', outer: '#E45A28', vein: '#7A2E1D',
            stem: '#6E4726', moss: '#4F8B3E', stone: '#78808C',
            acorn: '#9C5E2D', cap: '#5E3A1E', shroom: '#E07A38', glow: '#FF9E2C'
        },
        golden_amber: {
            blade: '#E38B1E', outer: '#F2B435', vein: '#8A4E1A',
            stem: '#764E29', moss: '#5A9442', stone: '#7D848E',
            acorn: '#A66732', cap: '#634022', shroom: '#D64933', glow: '#FFD166'
        },
        burnt_ochre: {
            blade: '#B54524', outer: '#D67B29', vein: '#5E2918',
            stem: '#5C3A20', moss: '#467A3C', stone: '#6D7480',
            acorn: '#8C5024', cap: '#4F3019', shroom: '#CC5B3B', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_maple;
    const glowHex = resolveHex(accentColor, pal.glow);

    const spreadFactor = leafSpread / 2.6;
    const tiltRad = (leafTiltDeg * Math.PI) / 180;
    const L = strictLayout({
        S,
        plinthW: 2.35 * S,
        plinthD: 2.05 * S,
        plinthH: 0.22 * S,
        plinthRx: 1.12 * S,
        plinthRz: 0.98 * S,
        leafSpan: leafSpread * S,
        leafThick: 0.056 * S,
        leafBevel: 0.018 * S,
        centerLen: 1.52 * spreadFactor * S,
        centerW: 0.72 * spreadFactor * S,
        upperLen: 1.24 * spreadFactor * S,
        upperW: 0.58 * spreadFactor * S,
        lowerLen: 0.76 * spreadFactor * S,
        lowerW: 0.44 * spreadFactor * S,
        hubY: (0.78 + 0.14 * Math.sin(tiltRad)) * S,
        hubZ: -0.34 * S,
        stemBaseY: 0.18 * S,
        stemBaseZ: -0.80 * S,
        rStemBase: 0.088 * S,
        rStemTip: 0.052 * S,
        rHub: 0.22 * spreadFactor * S,
        canopyCenterZ: 0.26 * spreadFactor * S,
        canopyTopY: (0.86 + 0.62 * spreadFactor * Math.sin(tiltRad) + 0.12) * S
    });

    const matBlade = makeMat('mat_leaf_blade', 'primary_surface', {
        color: pal.blade, roughness: 0.46, metalness: 0.04,
        microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset || 'subtle',
        aoBottom: 0.64, aoTop: 1.06
    });
    const matOuter = makeMat('mat_leaf_outer', 'secondary_trim', {
        color: pal.outer, roughness: 0.50, metalness: 0.04,
        microKind: 'cloth_fold', weathering: 'subtle',
        aoBottom: 0.68, aoTop: 1.08
    });
    const matVein = makeMat('mat_leaf_vein', 'wood_natural', {
        color: pal.vein, roughness: 0.72, metalness: 0.03,
        microKind: 'bark', aoBottom: 0.62, aoTop: 1.02
    });
    const matStem = makeMat('mat_leaf_stem', 'wood_natural', {
        color: pal.stem, roughness: 0.76, metalness: 0.02,
        microKind: 'bark', aoBottom: 0.56, aoTop: 1.0
    });
    const matMoss = makeMat('mat_moss_plinth', 'primary_surface', {
        color: pal.moss, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', aoBottom: 0.52, aoTop: 1.02
    });
    const matStone = makeMat('mat_pebble_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.03,
        microKind: 'stone', aoBottom: 0.56, aoTop: 1.0
    });
    const matAcorn = makeMat('mat_acorn_nut', 'organic_skin', {
        color: pal.acorn, roughness: 0.36, metalness: 0.06,
        aoBottom: 0.66, aoTop: 1.08
    });
    const matAcornCap = makeMat('mat_acorn_cap', 'wood_natural', {
        color: pal.cap, roughness: 0.80, metalness: 0.02,
        microKind: 'cork', aoBottom: 0.58, aoTop: 1.0
    });
    const matShroomCap = makeMat('mat_shroom_cap', 'cloth_accent', {
        color: pal.shroom, roughness: 0.44, metalness: 0.04,
        aoBottom: 0.65, aoTop: 1.06
    });
    const matShroomStem = makeMat('mat_shroom_stem', 'organic_skin', {
        color: '#F3E5CE', roughness: 0.62, metalness: 0.02,
        aoBottom: 0.60, aoTop: 1.04
    });
    const matDew = makeMat('mat_dew_glass', 'glass_clear', {
        color: '#DDF6FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.72, depthWrite: false,
        aoBottom: 0.88, aoTop: 1.08
    });
    const matGlow = makeMat('mat_spore_glow', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_maple;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_leaf_blade) matByName.mat_leaf_blade.color.set(p.blade);
        if (matByName.mat_leaf_outer) matByName.mat_leaf_outer.color.set(p.outer);
        if (matByName.mat_leaf_vein) matByName.mat_leaf_vein.color.set(p.vein);
        if (matByName.mat_leaf_stem) matByName.mat_leaf_stem.color.set(p.stem);
        if (matByName.mat_moss_plinth) matByName.mat_moss_plinth.color.set(p.moss);
        if (matByName.mat_shroom_cap) matByName.mat_shroom_cap.color.set(p.shroom);
        if (matByName.mat_spore_glow) {
            matByName.mat_spore_glow.color.set(g);
            setDayEmissive(matByName.mat_spore_glow, g, 0.18);
            setNightEmissive(matByName.mat_spore_glow, g, 1.55);
        }
    });

    // 1. Grounded Miniature Diorama Plinth & Moss Cushions
    const plinthBase = markNamedPart(makeMesh(
        'diorama_stone_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.45, 0.94),
        matStone
    ));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const mossDeck = markNamedPart(makeMesh(
        'diorama_moss_deck',
        makeRoundedBox(L.plinthW - 0.14 * S, 0.09 * S, L.plinthD - 0.14 * S, 0.04 * S, 2, 2.5),
        matMoss
    ));
    mossDeck.position.set(0, L.plinthH + 0.025 * S, 0);
    animGroup.add(mossDeck);

    const mossTopY = L.plinthH + 0.065 * S;
    const moundSpecs = [
        ['moss_mound_stem', 0, -0.66 * S, 0.34 * S, 1.25, 0.55, 1.05],
        ['moss_mound_left', 0.58 * S, 0.18 * S, 0.28 * S, 1.30, 0.45, 1.15],
        ['moss_mound_right', -0.52 * S, -0.14 * S, 0.30 * S, 1.20, 0.48, 1.22]
    ];
    for (const [mName, mx, mz, rMound, sx, sy, sz] of moundSpecs) {
        const mound = makeMesh(mName, makeSmoothBlob(rMound, {
            wSeg: 10, hSeg: 8, amp: 0.12, freq: 2.2, scaleX: sx, scaleY: sy, scaleZ: sz, seed: Math.floor(rand() * 999)
        }), matMoss);
        mound.position.set(mx, mossTopY + rMound * sy * 0.35, mz);
        animGroup.add(mound);
    }

    const pebbleCoords = [
        [1, -0.78 * S, 0.56 * S, 0.13 * S, 1.25, 0.62, 0.95],
        [2, 0.72 * S, -0.54 * S, 0.11 * S, 1.15, 0.58, 1.05],
        [3, 0.24 * S, 0.68 * S, 0.095 * S, 1.30, 0.55, 0.88],
        [4, -0.26 * S, -0.72 * S, 0.105 * S, 1.10, 0.64, 1.12]
    ];
    for (const [pi, px, pz, rPeb, sx, sy, sz] of pebbleCoords) {
        const peb = makeMesh(`plinth_pebble_${pi}`, makeSmoothBlob(rPeb, {
            wSeg: 8, hSeg: 6, amp: 0.10, scaleX: sx, scaleY: sy, scaleZ: sz, seed: pi * 37
        }), matStone);
        peb.position.set(px, mossTopY + rPeb * sy * 0.42, pz);
        peb.rotation.y = (rand() - 0.5) * 1.4;
        animGroup.add(peb);
    }

    // 2. Sculpted Curved Petiole (Leaf Stem) + Flared Root Collar
    const collarPts = [
        [0, 0],
        [L.rStemBase * 1.55, 0],
        [L.rStemBase * 1.45, 0.04 * S],
        [L.rStemBase * 1.12, 0.12 * S],
        [L.rStemBase * 0.96, 0.18 * S],
        [0, 0.18 * S]
    ];
    const stemCollar = markNamedPart(makeMesh('maple_petiole_collar', makeLatheProfile(collarPts, 12), matStem));
    stemCollar.position.set(0, L.stemBaseY, L.stemBaseZ);
    stemCollar.rotation.x = 0.22;
    animGroup.add(stemCollar);

    const stemCurve = [
        [0, L.stemBaseY + 0.02 * S, L.stemBaseZ],
        [0.03 * S, L.stemBaseY + 0.24 * S, L.stemBaseZ + 0.06 * S],
        [0.02 * S, L.hubY - 0.20 * S, L.hubZ - 0.20 * S],
        [0, L.hubY - 0.04 * S, L.hubZ - 0.04 * S],
        [0, L.hubY + 0.01 * S, L.hubZ + 0.05 * S]
    ];
    const stemRadii = [L.rStemBase, L.rStemBase * 0.84, L.rStemTip * 1.15, L.rStemTip, L.rStemTip * 1.08];
    const petioleMesh = markNamedPart(makeMesh(
        'maple_petiole_stem',
        makeTaperedTube(stemCurve, stemRadii, 14, 10, { capEnds: true }),
        matStem
    ));
    animGroup.add(petioleMesh);

    // 3. Giant 5-Lobe Sculpted Autumn Maple Leaf Canopy Group
    const leafHubGroup = makeGroup('maple_leaf_canopy_group');
    leafHubGroup.position.set(0, L.hubY, L.hubZ);
    leafHubGroup.rotation.x = -tiltRad;
    animGroup.add(leafHubGroup);

    const leafHeartHub = markNamedPart(makeMesh(
        'maple_leaf_heart_hub',
        makeSmoothBlob(L.rHub, { wSeg: 12, hSeg: 8, amp: 0.05, scaleX: 1.25, scaleY: 0.28, scaleZ: 1.18, seed: 11 }),
        matBlade
    ));
    leafHeartHub.position.set(0, 0, 0.14 * spreadFactor * S);
    leafHubGroup.add(leafHeartHub);

    function makeMapleLobePts(len, halfW) {
        return [
            [-halfW * 0.34, 0],
            [-halfW * 0.56, len * 0.24],
            [-halfW * 0.96, len * 0.42],
            [-halfW * 0.68, len * 0.52],
            [-halfW * 0.84, len * 0.68],
            [-halfW * 0.46, len * 0.76],
            [-halfW * 0.28, len * 0.88],
            [0, len],
            [halfW * 0.28, len * 0.88],
            [halfW * 0.46, len * 0.76],
            [halfW * 0.84, len * 0.68],
            [halfW * 0.68, len * 0.52],
            [halfW * 0.96, len * 0.42],
            [halfW * 0.56, len * 0.24],
            [halfW * 0.34, 0]
        ];
    }

    const lobeConfigs = [
        { name: 'maple_lobe_center', len: L.centerLen, hw: L.centerW * 0.5, yaw: 0, pitch: 0.06, roll: 0, yOff: 0, zOff: 0.04 * S, mat: matBlade, hasSubVeins: true },
        { name: 'maple_lobe_upper_l', len: L.upperLen, hw: L.upperW * 0.5, yaw: 0.82, pitch: -0.08, roll: -0.10, yOff: -0.010 * S, zOff: 0.06 * S, mat: matOuter, hasSubVeins: true },
        { name: 'maple_lobe_upper_r', len: L.upperLen, hw: L.upperW * 0.5, yaw: -0.82, pitch: -0.07, roll: 0.11, yOff: -0.010 * S, zOff: 0.06 * S, mat: matOuter, hasSubVeins: true },
        { name: 'maple_lobe_lower_l', len: L.lowerLen, hw: L.lowerW * 0.5, yaw: 1.62, pitch: -0.12, roll: -0.08, yOff: -0.020 * S, zOff: 0.04 * S, mat: matBlade, hasSubVeins: false },
        { name: 'maple_lobe_lower_r', len: L.lowerLen, hw: L.lowerW * 0.5, yaw: -1.62, pitch: -0.12, roll: 0.08, yOff: -0.020 * S, zOff: 0.04 * S, mat: matBlade, hasSubVeins: false }
    ];

    const lobeGroups = [];
    for (const cfg of lobeConfigs) {
        const lg = makeGroup(`${cfg.name}_grp`);
        lg.position.set(0, cfg.yOff, cfg.zOff);
        lg.rotation.set(cfg.pitch, cfg.yaw, cfg.roll);
        leafHubGroup.add(lg);
        lobeGroups.push({ cfg, group: lg });

        const lobeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            makeMapleLobePts(cfg.len, cfg.hw),
            L.leafThick,
            L.leafBevel,
            { axis: 'z', cornerRadius: 0.022 * S, bevelSegments: 2 }
        ));
        const lobeMesh = markNamedPart(makeMesh(cfg.name, lobeGeo, cfg.mat));
        lobeMesh.rotation.x = Math.PI * 0.5;
        lg.add(lobeMesh);

        // Top & Underside Sculpted Primary Midrib Vein (4-View Detail)
        const rVeinBase = 0.024 * S;
        const rVeinTip = 0.007 * S;
        const topVeinPts = [
            [0, L.leafThick * 0.42, 0.02 * S],
            [0, L.leafThick * 0.46, cfg.len * 0.45],
            [0, L.leafThick * 0.36, cfg.len * 0.88]
        ];
        const topVein = makeMesh(
            `${cfg.name}_vein_top`,
            makeTaperedTube(topVeinPts, [rVeinBase, rVeinBase * 0.68, rVeinTip], 8, 7, { capEnds: true }),
            matVein
        );
        lg.add(topVein);

        const botVeinPts = [
            [0, -L.leafThick * 0.46, 0.02 * S],
            [0, -L.leafThick * 0.48, cfg.len * 0.45],
            [0, -L.leafThick * 0.38, cfg.len * 0.86]
        ];
        const botVein = makeMesh(
            `${cfg.name}_vein_bot`,
            makeTaperedTube(botVeinPts, [rVeinBase * 1.15, rVeinBase * 0.72, rVeinTip], 8, 7, { capEnds: true }),
            matVein
        );
        lg.add(botVein);

        if (cfg.hasSubVeins) {
            for (const sgn of [-1, 1]) {
                const sub1Pts = [
                    [0, L.leafThick * 0.40, cfg.len * 0.30],
                    [sgn * cfg.hw * 0.44, L.leafThick * 0.40, cfg.len * 0.38],
                    [sgn * cfg.hw * 0.78, L.leafThick * 0.34, cfg.len * 0.44]
                ];
                const sub2Pts = [
                    [0, L.leafThick * 0.38, cfg.len * 0.56],
                    [sgn * cfg.hw * 0.36, L.leafThick * 0.38, cfg.len * 0.63],
                    [sgn * cfg.hw * 0.66, L.leafThick * 0.32, cfg.len * 0.68]
                ];
                const sideTag = sgn > 0 ? 'l' : 'r';
                lg.add(
                    makeMesh(`${cfg.name}_subvein1_${sideTag}`, makeTaperedTube(sub1Pts, [0.014 * S, 0.010 * S, 0.005 * S], 6, 6, { capEnds: true }), matVein),
                    makeMesh(`${cfg.name}_subvein2_${sideTag}`, makeTaperedTube(sub2Pts, [0.012 * S, 0.008 * S, 0.004 * S], 6, 6, { capEnds: true }), matVein)
                );
            }
        }
    }

    // 4. Glossy Morning Dewdrops Nestled on the Maple Lobes
    const dewPlacements = [
        [0, 0.14 * S, L.centerLen * 0.48, 0.048 * S],
        [0, -0.11 * S, L.centerLen * 0.70, 0.036 * S],
        [1, 0.06 * S, L.upperLen * 0.52, 0.042 * S],
        [2, -0.07 * S, L.upperLen * 0.40, 0.038 * S]
    ];
    for (const [di, [lIdx, dx, dz, rDew]] of dewPlacements.entries()) {
        const hostGrp = lobeGroups[lIdx].group;
        const dew = makeMesh(
            `maple_dewdrop_${di + 1}`,
            makeSmoothBlob(rDew, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.08, scaleY: 0.74, scaleZ: 1.22, seed: di + 5 }),
            matDew,
            false
        );
        dew.position.set(dx, L.leafThick * 0.5 + rDew * 0.52, dz);
        hostGrp.add(dew);
    }

    // 5. Carved Woodland Trail Marker Stone + 512px Autumn Maple Emblem Decal (Hero Asymmetry)
    const markerStone = markNamedPart(makeMesh(
        'woodland_emblem_stone',
        bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.34 * S, 0.22 * S, 0.04 * S, 2, 2.45, 0.90)),
        matStone
    ));
    markerStone.position.set(0.68 * S, mossTopY + 0.15 * S, 0.56 * S);
    markerStone.rotation.y = -0.34;
    animGroup.add(markerStone);

    const emblemDecalMat = makeCanvasDecal('mat_maple_emblem_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
        ctx2d.fillStyle = '#3B281B';
        ctx2d.fill();
        ctx2d.lineWidth = 14;
        ctx2d.strokeStyle = '#E6B44C';
        ctx2d.stroke();

        ctx2d.save();
        ctx2d.translate(cx, cy + h * 0.05);
        ctx2d.fillStyle = pal.outer;
        ctx2d.beginPath();
        ctx2d.moveTo(0, -h * 0.30);
        ctx2d.lineTo(w * 0.10, -h * 0.12);
        ctx2d.lineTo(w * 0.28, -h * 0.16);
        ctx2d.lineTo(w * 0.16, 0);
        ctx2d.lineTo(w * 0.22, h * 0.14);
        ctx2d.lineTo(w * 0.05, h * 0.10);
        ctx2d.lineTo(0, h * 0.22);
        ctx2d.lineTo(-w * 0.05, h * 0.10);
        ctx2d.lineTo(-w * 0.22, h * 0.14);
        ctx2d.lineTo(-w * 0.16, 0);
        ctx2d.lineTo(-w * 0.28, -h * 0.16);
        ctx2d.lineTo(-w * 0.10, -h * 0.12);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.lineWidth = 6;
        ctx2d.strokeStyle = '#FFF0C2';
        ctx2d.stroke();
        ctx2d.restore();
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.14, clipCircle: true });

    mountSurfaceDecal('woodland_stone_emblem', markerStone, emblemDecalMat, [0.24 * S, 0.24 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup
    });

    // 6. Optional Woodland Cluster (Acorns, Glowing Autumn Mushrooms, Mini Fallen Leaves)
    if (hasWoodlandCluster) {
        // Pair of Chunky Vinyl Acorns under the Leaf Shelter
        const nutPts = [
            [0, 0],
            [0.042 * S, 0.03 * S],
            [0.095 * S, 0.10 * S],
            [0.105 * S, 0.18 * S],
            [0.088 * S, 0.24 * S],
            [0, 0.24 * S]
        ];
        const capPts = [
            [0, 0.20 * S],
            [0.118 * S, 0.21 * S],
            [0.122 * S, 0.26 * S],
            [0.086 * S, 0.31 * S],
            [0.022 * S, 0.33 * S],
            [0.018 * S, 0.38 * S],
            [0, 0.38 * S]
        ];
        const acornNutGeo = makeLatheProfile(nutPts, 12);
        const acornCapGeo = makeLatheProfile(capPts, 12);

        const acornSpecs = [
            ['acorn_hero_1', -0.44 * S, 0.36 * S, 1.0, 0.58, 0.32, 0.25],
            ['acorn_hero_2', -0.66 * S, 0.16 * S, 0.78, 1.12, -0.45, -0.35]
        ];
        for (const [aName, ax, az, aSc, rx, ry, rz] of acornSpecs) {
            const aGrp = makeGroup(aName);
            aGrp.position.set(ax, mossTopY + 0.06 * S * aSc, az);
            aGrp.rotation.set(rx, ry, rz);
            aGrp.scale.setScalar(aSc);
            const nut = markNamedPart(makeMesh(`${aName}_nut`, acornNutGeo, matAcorn));
            const cap = makeMesh(`${aName}_cap`, acornCapGeo, matAcornCap);
            aGrp.add(nut, cap);
            animGroup.add(aGrp);
        }
        acornNutGeo.dispose();
        acornCapGeo.dispose();

        // Cluster of 3 Autumn Toadstool Mushrooms with Night-Glow Gills
        const shroomSpecs = [
            ['shroom_tall', 0.36 * S, -0.34 * S, 1.05, 0.08, -0.10],
            ['shroom_mid', 0.56 * S, -0.18 * S, 0.78, -0.12, 0.14],
            ['shroom_small', -0.22 * S, -0.42 * S, 0.64, 0.10, 0.08]
        ];
        const sStemPts = [
            [0, 0], [0.056 * S, 0], [0.044 * S, 0.10 * S],
            [0.036 * S, 0.24 * S], [0.048 * S, 0.30 * S], [0, 0.30 * S]
        ];
        const sCapPts = [
            [0, 0.26 * S], [0.145 * S, 0.27 * S], [0.162 * S, 0.31 * S],
            [0.128 * S, 0.39 * S], [0.064 * S, 0.44 * S], [0, 0.45 * S]
        ];
        const sGillPts = [
            [0, 0.252 * S], [0.132 * S, 0.258 * S], [0.132 * S, 0.274 * S], [0, 0.274 * S]
        ];
        const sStemGeo = makeLatheProfile(sStemPts, 10);
        const sCapGeo = makeLatheProfile(sCapPts, 14);
        const sGillGeo = makeLatheProfile(sGillPts, 12);

        for (const [sName, sx, sz, sSc, tiltX, tiltZ] of shroomSpecs) {
            const sg = makeGroup(sName);
            sg.position.set(sx, mossTopY - 0.015 * S, sz);
            sg.rotation.set(tiltX, rand() * Math.PI * 2, tiltZ);
            sg.scale.setScalar(sSc);
            sg.add(
                markNamedPart(makeMesh(`${sName}_stem`, sStemGeo, matShroomStem)),
                makeMesh(`${sName}_cap`, sCapGeo, matShroomCap),
                makeMesh(`${sName}_gills`, sGillGeo, matGlow, false)
            );
            animGroup.add(sg);
        }
        sStemGeo.dispose();
        sCapGeo.dispose();
        sGillGeo.dispose();

        // 3 Grounded Glowing Amber Spore-Buds on Thin Moss Stalks (Localized Night Accent)
        const budCoords = [
            [1, 0.16 * S, -0.56 * S, 0.24 * S],
            [2, -0.54 * S, -0.44 * S, 0.20 * S],
            [3, 0.72 * S, 0.08 * S, 0.18 * S]
        ];
        const budBulbGeo = makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.05 });
        for (const [bi, bx, bz, bH] of budCoords) {
            const stalkPts = [
                [bx, mossTopY - 0.015 * S, bz],
                [bx + 0.02 * S, mossTopY + bH * 0.55, bz + 0.02 * S],
                [bx + 0.03 * S, mossTopY + bH, bz + 0.03 * S]
            ];
            animGroup.add(makeMesh(`spore_stalk_${bi}`, makeTaperedTube(stalkPts, [0.012 * S, 0.009 * S, 0.007 * S], 6, 6, { capEnds: true }), matStem));
            const bulb = makeMesh(`spore_bud_${bi}`, budBulbGeo, matGlow, false);
            bulb.position.set(bx + 0.03 * S, mossTopY + bH + 0.018 * S, bz + 0.03 * S);
            animGroup.add(bulb);
        }
        budBulbGeo.dispose();

        // 2 Mini Fallen Maple Leaves Scattered on the Plinth (Back-3/4 & Front Accent)
        const miniLeafGeo = makeBeveledExtrude(makeMapleLobePts(0.28 * S, 0.12 * S), 0.016 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 });
        for (const [fi, fx, fz, fry] of [[1, 0.14 * S, 0.42 * S, 0.65], [2, -0.58 * S, -0.58 * S, -2.1]]) {
            const fl = makeMesh(`fallen_mini_leaf_${fi}`, miniLeafGeo, fi === 1 ? matOuter : matBlade);
            fl.position.set(fx, mossTopY + 0.012 * S, fz);
            fl.rotation.set(Math.PI * 0.5, fry, 0.08);
            animGroup.add(fl);
        }
        miniLeafGeo.dispose();
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, mossTopY, L.plinthRz + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.canopyTopY, L.canopyCenterZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status', 'pickup'] });

    addAutoCollider([plinthBase, mossDeck], { name: 'col_diorama_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(leafHubGroup, { name: 'col_maple_canopy', type: 'box', parentNode: animGroup, layer: 'foliage' });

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