// Asset: leaf_roof_house | Pack: fantasy_elven | OpenPoly3D V1.0 Recipe
// Vinyl chibi botanical cottage with layered giant leaf-frond roof, tapered cob walls,
// recessed woodland door & windows, asymmetric mossy chimney, planter, and dewdrop lantern.

export const meta = {
    id: 'leaf_roof_house',
    name: 'Leaf Roof House',
    pack: 'fantasy_elven',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.3, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'house', 'leaf_roof', 'cottage', 'elven', 'fantasy', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_canopy', options: ['emerald_canopy', 'autumn_maple', 'sakura_blossom'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.2, min: 3.6, max: 4.8, step: 0.3 },
        roofStyle: { type: 'select', group: 'structure', default: 'layered_fronds', options: ['layered_fronds', 'wide_canopy'] },
        hasChimneyAndPlanter: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Emerald Canopy Cottage',
            values: { colorway: 'emerald_canopy', accentColor: '', footprintWidth: 4.2, roofStyle: 'layered_fronds', hasChimneyAndPlanter: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Sprout Nook',
            values: { colorway: 'emerald_canopy', accentColor: '', footprintWidth: 3.6, roofStyle: 'layered_fronds', hasChimneyAndPlanter: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Autumn Lodge',
            values: { colorway: 'autumn_maple', accentColor: '', footprintWidth: 4.8, roofStyle: 'wide_canopy', hasChimneyAndPlanter: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Lantern Sakura House',
            values: { colorway: 'sakura_blossom', accentColor: '#FF9E2C', footprintWidth: 4.2, roofStyle: 'wide_canopy', hasChimneyAndPlanter: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Maple Pavilion',
            values: { colorway: 'autumn_maple', accentColor: '#FFBE42', footprintWidth: 4.5, roofStyle: 'wide_canopy', hasChimneyAndPlanter: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['elven_lantern_post', 'botanical_garden_bench', 'mossy_stone_well', 'forest_wooden_bridge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeLatheProfile, makeTaperedTube,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_canopy', 'autumn_maple', 'sakura_blossom'], 'emerald_canopy');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.6, 4.8, 4.2);
    const roofStyle = pick(options.roofStyle, ['layered_fronds', 'wide_canopy'], 'layered_fronds');
    const hasChimneyAndPlanter = options.hasChimneyAndPlanter !== undefined ? Boolean(options.hasChimneyAndPlanter) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, roofStyle, hasChimneyAndPlanter, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        emerald_canopy: {
            plaster: '#F4ECDC', timber: '#7C5230', stone: '#7C858C',
            leafMain: '#3E9146', leafTip: '#68B852', moss: '#52A447',
            terracotta: '#C46D46', glow: '#FF9E2C'
        },
        autumn_maple: {
            plaster: '#F5E9D6', timber: '#684024', stone: '#7A7672',
            leafMain: '#C7522A', leafTip: '#E68A32', moss: '#6E8F3D',
            terracotta: '#B55B3C', glow: '#FFB83C'
        },
        sakura_blossom: {
            plaster: '#FAF0EB', timber: '#6D4838', stone: '#848894',
            leafMain: '#D97896', leafTip: '#F2A8BE', moss: '#66A860',
            terracotta: '#C97B63', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_canopy;
    const glowHex = resolveHex(accentColor, pal.glow);

    const isWide = roofStyle === 'wide_canopy';
    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.0) * S,
        plinthH: 0.24 * S,
        plinthD: 4.6 * S,
        turfH: 0.06 * S,
        wallW: footprintWidth * S,
        wallH: 2.45 * S,
        wallD: 3.35 * S,
        wallTaper: 0.92,
        roofW: (footprintWidth + (isWide ? 1.18 : 0.86)) * S,
        roofD: (isWide ? 4.42 : 4.10) * S,
        pitchH: (isWide ? 1.84 : 1.96) * S,
        roofThick: 0.15 * S,
        roofSag: 0.12 * S,
        doorX: -0.32 * S,
        frondCols: isWide ? 4 : 3
    });

    const matPlaster = makeMat('mat_house_plaster', 'primary_surface', {
        color: pal.plaster, roughness: 0.84, metalness: 0.02, aoMode: 'warm'
    });
    const matTimber = makeMat('mat_house_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.74, metalness: 0.02, microKind: 'bark', aoMode: 'warm'
    });
    const matStone = makeMat('mat_house_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoMode: 'warm'
    });
    const matLeafMain = makeMat('mat_house_leaf_main', 'primary_surface', {
        color: pal.leafMain, roughness: 0.44, metalness: 0.04, microKind: 'roof_tiles', aoMode: 'warm'
    });
    const matLeafTip = makeMat('mat_house_leaf_tip', 'secondary_trim', {
        color: pal.leafTip, roughness: 0.40, metalness: 0.04, aoMode: 'warm'
    });
    const matMoss = makeMat('mat_house_moss', 'cloth_accent', {
        color: pal.moss, roughness: 0.82, metalness: 0.02, aoMode: 'warm'
    });
    const matTerracotta = makeMat('mat_house_terracotta', 'stone_mineral', {
        color: pal.terracotta, roughness: 0.76, metalness: 0.02, aoMode: 'warm'
    });
    const matBrass = makeMat('mat_house_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_house_window_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_canopy;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_house_plaster) matByName.mat_house_plaster.color.set(p.plaster);
        if (matByName.mat_house_timber) matByName.mat_house_timber.color.set(p.timber);
        if (matByName.mat_house_stone) matByName.mat_house_stone.color.set(p.stone);
        if (matByName.mat_house_leaf_main) matByName.mat_house_leaf_main.color.set(p.leafMain);
        if (matByName.mat_house_leaf_tip) matByName.mat_house_leaf_tip.color.set(p.leafTip);
        if (matByName.mat_house_moss) matByName.mat_house_moss.color.set(p.moss);
        if (matByName.mat_house_terracotta) matByName.mat_house_terracotta.color.set(p.terracotta);
        if (matByName.mat_house_window_glow) {
            matByName.mat_house_window_glow.color.set(g);
            setDayEmissive(matByName.mat_house_window_glow, g, 0.20);
            setNightEmissive(matByName.mat_house_window_glow, g, 1.50);
        }
    });

    // 1. Stepped Rounded Diorama Plinth & Garden Turf
    const plinth = markNamedPart(makeMesh('house_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const turf = markNamedPart(makeMesh('house_plinth_turf', makeRoundedBox(L.plinthW - 0.16 * S, L.turfH, L.plinthD - 0.16 * S, 0.03 * S, 2, 2.4), matMoss));
    turf.position.set(0, L.plinthH + L.turfH * 0.5 - 0.01 * S, 0);
    animGroup.add(turf);

    const groundTopY = L.plinthH + L.turfH - 0.01 * S;
    const wallBaseY = groundTopY - 0.02 * S;

    // 2. Tapered Cob Walls, Stone Dado & Timber Framing
    const walls = markNamedPart(makeMesh('house_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.08 * S, 2, 2.45, L.wallTaper), matPlaster));
    walls.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(walls);

    const dado = makeMesh('house_stone_dado', makeRoundedBox(L.wallW + 0.12 * S, 0.56 * S, L.wallD + 0.12 * S, 0.06 * S, 2, 2.45), matStone);
    dado.position.set(0, wallBaseY + 0.28 * S, 0);
    animGroup.add(dado);

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, L.wallH + 0.04 * S, 0.22 * S, 0.04 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const p = makeMesh(`timber_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matTimber);
            p.position.set(sx * (L.wallW * 0.475), wallBaseY + L.wallH * 0.5, sz * (L.wallD * 0.475));
            animGroup.add(p);
        }
    }
    postGeo.dispose();

    const beamY = wallBaseY + L.wallH - 0.16 * S;
    const beamTaper = 1 - (1 - L.wallTaper) * ((beamY - wallBaseY) / L.wallH);
    const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW * beamTaper + 0.18 * S, 0.16 * S, 0.18 * S, 0.03 * S, 1, 2.5));
    for (const sz of [-1, 1]) {
        const b = makeMesh(`timber_eave_beam_${sz > 0 ? 'f' : 'b'}`, beamGeo, matTimber);
        b.position.set(0, beamY, sz * (L.wallD * 0.5 * beamTaper + 0.02 * S));
        animGroup.add(b);
    }
    beamGeo.dispose();

    // 3. Watertight Flared Leaf Roof Core, Gables, Overlapping Giant Leaf Fronds & Sprout Ridge
    const roofBaseY = wallBaseY + L.wallH - 0.06 * S;
    const roofCore = markNamedPart(makeMesh('house_leaf_roof_core', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matLeafMain));
    roofCore.position.set(0, roofBaseY, 0);
    animGroup.add(roofCore);

    const gHalfD = L.wallD * 0.46;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 10; k++) {
        const gz = -gHalfD + (k / 10) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.18 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`house_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matPlaster);
        g.position.set(sgn * (L.wallW * 0.445), roofBaseY, 0);
        animGroup.add(g);
    }
    gableGeo.dispose();

    // Sculpted Giant Leaf Fronds shingled across front (+Z) and back (-Z) roof slopes
    const leafW = (L.roofW / L.frondCols) * 0.96;
    const leafLen = L.roofD * 0.34;
    const leafPts = [
        [0, -leafLen * 0.50],
        [leafW * 0.36, -leafLen * 0.34],
        [leafW * 0.50, -leafLen * 0.04],
        [leafW * 0.42, leafLen * 0.26],
        [leafW * 0.18, leafLen * 0.44],
        [0, leafLen * 0.52],
        [-leafW * 0.18, leafLen * 0.44],
        [-leafW * 0.42, leafLen * 0.26],
        [-leafW * 0.50, -leafLen * 0.04],
        [-leafW * 0.36, -leafLen * 0.34]
    ];
    const frondGeo = makeBeveledExtrude(leafPts, 0.055 * S, 0.018 * S, { axis: 'y', cornerRadius: 0.04 * S });
    const midribGeo = makeRoundedBox(0.055 * S, 0.042 * S, leafLen * 0.78, 0.014 * S, 1, 2.4);

    const dzSample = 0.08 * S;
    const tierConfigs = [
        { row: 'upper', zFrac: 0.21, yLift: 0.068 * S, mat: matLeafTip, scaleL: 0.92 },
        { row: 'lower', zFrac: 0.39, yLift: 0.036 * S, mat: matLeafMain, scaleL: 1.04 }
    ];
    for (const sideSign of [1, -1]) {
        const sideTag = sideSign > 0 ? 'f' : 'b';
        for (const tc of tierConfigs) {
            const cols = tc.row === 'upper' ? L.frondCols : L.frondCols + 1;
            const spanX = L.roofW * (tc.row === 'upper' ? 0.74 : 0.84);
            for (let i = 0; i < cols; i++) {
                const u = cols > 1 ? (i / (cols - 1)) - 0.5 : 0;
                const fx = u * spanX;
                const fz = sideSign * (L.roofD * tc.zFrac);
                const yMid = evalFlaredRoofY(fx, fz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x');
                const yA = evalFlaredRoofY(fx, fz - dzSample, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x');
                const yB = evalFlaredRoofY(fx, fz + dzSample, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x');
                const slopeAng = Math.atan2(yB - yA, 2 * dzSample);
                const leaf = makeMesh(`leaf_frond_${sideTag}_${tc.row}_${i + 1}`, frondGeo, tc.mat);
                leaf.position.set(fx, roofBaseY + yMid + L.roofThick * 0.5 + tc.yLift, fz);
                leaf.rotation.set(-slopeAng, sideSign < 0 ? Math.PI : 0, (rand() - 0.5) * 0.06);
                leaf.scale.set(1, 1, tc.scaleL);
                animGroup.add(leaf);

                const rib = makeMesh(`leaf_midrib_${sideTag}_${tc.row}_${i + 1}`, midribGeo, matTimber);
                rib.position.set(fx, roofBaseY + yMid + L.roofThick * 0.5 + tc.yLift + 0.032 * S, fz);
                rib.rotation.set(-slopeAng, sideSign < 0 ? Math.PI : 0, 0);
                animGroup.add(rib);
            }
        }
    }
    frondGeo.dispose();
    midribGeo.dispose();

    // Organic Curved Stem Ridge & Curled Sprout Finials
    const ridgeY = roofBaseY + L.pitchH + 0.07 * S;
    const ridgeStem = markNamedPart(makeMesh('house_roof_stem', makeTaperedTube([
        [-L.roofW * 0.52, ridgeY - 0.03 * S, 0],
        [-L.roofW * 0.25, ridgeY + 0.04 * S, 0],
        [0, ridgeY + 0.06 * S, 0],
        [L.roofW * 0.25, ridgeY + 0.04 * S, 0],
        [L.roofW * 0.52, ridgeY - 0.03 * S, 0]
    ], [0.11 * S, 0.13 * S, 0.14 * S, 0.13 * S, 0.11 * S], 14, 10), matTimber));
    animGroup.add(ridgeStem);

    for (const sgn of [-1, 1]) {
        const sprout = makeMesh(`house_roof_sprout_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube([
            [sgn * (L.roofW * 0.48), ridgeY - 0.02 * S, 0],
            [sgn * (L.roofW * 0.56), ridgeY + 0.14 * S, 0],
            [sgn * (L.roofW * 0.53), ridgeY + 0.28 * S, 0.04 * S],
            [sgn * (L.roofW * 0.45), ridgeY + 0.24 * S, 0.06 * S]
        ], [0.075 * S, 0.055 * S, 0.038 * S, 0.02 * S], 10, 8), matLeafTip);
        animGroup.add(sprout);
    }

    // 4. Deep Recessed Front Door, Brass Hardware, Leaf Porch Canopy & Elven Filigree Medallion
    const doorZ = L.wallD * 0.5 + 0.04 * S;
    const doorFrame = markNamedPart(makeMesh('house_front_door_frame', makeRecessedPanel(1.08 * S, 1.72 * S, 0.26 * S, 0.11 * S, 0.18 * S, 0.022 * S), matTimber));
    doorFrame.position.set(L.doorX, wallBaseY + 0.86 * S, doorZ);
    animGroup.add(doorFrame);

    const doorPanel = makeMesh('house_door_plank', makeRoundedBox(0.84 * S, 1.50 * S, 0.06 * S, 0.015 * S, 1, 2.5), matTimber);
    doorPanel.position.set(L.doorX, wallBaseY + 0.84 * S, doorZ + 0.01 * S);
    animGroup.add(doorPanel);

    const knocker = makeMesh('house_door_knocker', makeLatheProfile([
        [0, -0.02 * S], [0.065 * S, -0.02 * S], [0.08 * S, 0.01 * S], [0.05 * S, 0.045 * S], [0, 0.045 * S]
    ], 12), matBrass);
    knocker.rotation.x = Math.PI * 0.5;
    knocker.position.set(L.doorX + 0.22 * S, wallBaseY + 0.82 * S, doorZ + 0.055 * S);
    animGroup.add(knocker);

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.065 * S, 0.035 * S, 0.01 * S, 1, 2.5));
    for (const [si, sy] of [['t', 1.24 * S], ['b', 0.44 * S]]) {
        const strap = makeMesh(`house_door_strap_${si}`, strapGeo, matBrass);
        strap.position.set(L.doorX - 0.16 * S, wallBaseY + sy, doorZ + 0.048 * S);
        animGroup.add(strap);
    }
    strapGeo.dispose();

    const porchLeaf = markNamedPart(makeMesh('house_porch_leaf_canopy', makeRoundedBox(1.56 * S, 0.11 * S, 0.78 * S, 0.04 * S, 2, 2.35), matLeafTip));
    porchLeaf.position.set(L.doorX, wallBaseY + 1.88 * S, L.wallD * 0.5 + 0.36 * S);
    porchLeaf.rotation.x = 0.28;
    animGroup.add(porchLeaf);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(`porch_branch_brace_${sgn > 0 ? 'l' : 'r'}`,
            [L.doorX + sgn * 0.58 * S, wallBaseY + 1.38 * S, L.wallD * 0.5 - 0.02 * S],
            [L.doorX + sgn * 0.58 * S, wallBaseY + 1.80 * S, L.wallD * 0.5 + 0.60 * S],
            0.045 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
    }

    const filigreeMat = makeCanvasDecal('mat_house_elven_medallion', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.timber, primaryColor: '#E6B84C', accentColor: pal.leafTip
        });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.22, clipCircle: true });
    mountSurfaceDecal('house_lintel_medallion', doorFrame, filigreeMat, [0.42 * S, 0.42 * S], {
        face: '+z', shape: 'circle', offsetUV: [0, 0.60 * S], surfaceOffset: 0.012 * S, parent: animGroup
    });

    // Stepping Stones strictly clamped inside plinth bounds
    const stepGeo = makeRoundedBox(0.76 * S, 0.07 * S, 0.34 * S, 0.03 * S, 2, 2.4);
    for (const [si, sz, sx] of [[1, L.wallD * 0.5 + 0.24 * S, L.doorX], [2, L.wallD * 0.5 + 0.52 * S, L.doorX + 0.06 * S]]) {
        const maxZ = L.plinthD * 0.5 - 0.24 * S;
        const step = makeMesh(`house_step_${si}`, stepGeo, matTerracotta);
        step.position.set(sx, groundTopY + 0.025 * S, Math.min(sz, maxZ));
        animGroup.add(step);
    }
    stepGeo.dispose();

    // 5. Four-Sided Recessed Windows with Mullions & Warm Glow
    const winFrameGeo = makeRecessedPanel(0.84 * S, 0.88 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.64 * S, 0.68 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const winMullVGeo = makeRoundedBox(0.05 * S, 0.66 * S, 0.03 * S, 0.008 * S, 1, 2.5);
    const winMullHGeo = makeRoundedBox(0.62 * S, 0.05 * S, 0.03 * S, 0.008 * S, 1, 2.5);
    const sillGeo = makeRoundedBox(0.96 * S, 0.09 * S, 0.24 * S, 0.02 * S, 1, 2.5);

    const winY = wallBaseY + 1.44 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);
    const frontWinX = Math.min(1.06 * S, L.wallW * 0.30);

    for (const [wi, wx, wz, ry, tilt] of [
        [1, frontWinX, L.wallD * 0.5 * taperAtWin + 0.02 * S, 0, -slopeZ],
        [2, 0, -(L.wallD * 0.5 * taperAtWin + 0.02 * S), Math.PI, -slopeZ],
        [3, L.wallW * 0.5 * taperAtWin + 0.02 * S, 0, Math.PI * 0.5, -slopeX],
        [4, -(L.wallW * 0.5 * taperAtWin + 0.02 * S), 0, -Math.PI * 0.5, -slopeX]
    ]) {
        const wf = makeMesh(`house_win_frame_${wi}`, winFrameGeo, matTimber);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);

        const wg = makeMesh(`house_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.015 * S, winY, wz + Math.cos(ry) * 0.015 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);

        const mv = makeMesh(`house_win_mull_v_${wi}`, winMullVGeo, matTimber);
        mv.position.set(wx + Math.sin(ry) * 0.052 * S, winY, wz + Math.cos(ry) * 0.052 * S);
        mv.rotation.set(0, ry, 0);
        mv.rotateX(tilt);

        const mh = makeMesh(`house_win_mull_h_${wi}`, winMullHGeo, matTimber);
        mh.position.set(wx + Math.sin(ry) * 0.056 * S, winY, wz + Math.cos(ry) * 0.056 * S);
        mh.rotation.set(0, ry, 0);
        mh.rotateX(tilt);

        const ws = makeMesh(`house_win_sill_${wi}`, sillGeo, matTimber);
        ws.position.set(wx + Math.sin(ry) * 0.045 * S, winY - 0.44 * S, wz + Math.cos(ry) * 0.045 * S);
        ws.rotation.y = ry;

        animGroup.add(wf, wg, mv, mh, ws);
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    winMullVGeo.dispose();
    winMullHGeo.dispose();
    sillGeo.dispose();

    // 6. Back-3/4 Firewood Rack & Cloud-Puff Moss Bushes + Vinyl Mushrooms (clamped inside plinth)
    const logGeo = makeLatheProfile([
        [0, -0.34 * S], [0.095 * S, -0.34 * S], [0.105 * S, 0], [0.095 * S, 0.34 * S], [0, 0.34 * S]
    ], 10);
    const logZ = -(L.wallD * 0.5 + 0.16 * S);
    for (const [li, lx, ly] of [[1, -0.82 * S, 0.10 * S], [2, -0.60 * S, 0.10 * S], [3, -0.71 * S, 0.26 * S]]) {
        const log = makeMesh(`house_back_log_${li}`, logGeo, matTimber);
        log.position.set(lx, groundTopY + ly, logZ);
        log.rotation.z = Math.PI * 0.5;
        animGroup.add(log);
    }
    logGeo.dispose();

    const bushGeo = makeSmoothBlob(0.32 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.25, scaleY: 0.80, scaleZ: 1.08 });
    const bushCoords = [
        [1, -L.wallW * 0.44, L.wallD * 0.5 + 0.24 * S],
        [2, L.wallW * 0.44, -(L.wallD * 0.5 + 0.24 * S)],
        [3, -(L.wallW * 0.5 + 0.20 * S), 0.55 * S]
    ];
    for (const [bi, bx, bz] of bushCoords) {
        const cx = clamp(bx, -(L.plinthW * 0.5 - 0.38 * S), L.plinthW * 0.5 - 0.38 * S, bx);
        const cz = clamp(bz, -(L.plinthD * 0.5 - 0.36 * S), L.plinthD * 0.5 - 0.36 * S, bz);
        const bush = makeMesh(`house_moss_bush_${bi}`, bushGeo, matMoss);
        bush.position.set(cx, groundTopY + 0.18 * S, cz);
        animGroup.add(bush);
    }
    bushGeo.dispose();

    const mushCapGeo = makeSmoothBlob(0.14 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.25, scaleY: 0.65, scaleZ: 1.25 });
    const mushStemGeo = makeLatheProfile([
        [0, 0], [0.055 * S, 0], [0.042 * S, 0.16 * S], [0, 0.16 * S]
    ], 8);
    for (const [mi, mx, mz, ms] of [[1, -L.wallW * 0.34, L.wallD * 0.5 + 0.42 * S, 1.0], [2, -L.wallW * 0.25, L.wallD * 0.5 + 0.48 * S, 0.72]]) {
        const stem = makeMesh(`house_mushroom_stem_${mi}`, mushStemGeo, matPlaster);
        stem.position.set(mx, groundTopY - 0.01 * S, mz);
        stem.scale.setScalar(ms);
        const cap = makeMesh(`house_mushroom_cap_${mi}`, mushCapGeo, matTerracotta);
        cap.position.set(mx, groundTopY + 0.15 * S * ms, mz);
        cap.scale.setScalar(ms);
        animGroup.add(stem, cap);
    }
    mushCapGeo.dispose();
    mushStemGeo.dispose();

    // 7. Hero Asymmetric Accents: Mossy Stone Chimney, Terracotta Planter & Hanging Dewdrop Lantern
    if (hasChimneyAndPlanter) {
        const chimX = L.wallW * 0.30;
        const chimZ = -L.wallD * 0.22;
        const chimH = L.wallH + L.pitchH + 0.42 * S;
        const chimney = markNamedPart(makeMesh('house_chimney_shaft', makeRoundedBox(0.66 * S, chimH, 0.66 * S, 0.06 * S, 2, 2.45, 0.86), matStone));
        chimney.position.set(chimX, wallBaseY + chimH * 0.5, chimZ);
        const chimCollar = makeMesh('house_chimney_collar', makeRoundedBox(0.76 * S, 0.14 * S, 0.76 * S, 0.03 * S, 2, 2.5), matMoss);
        chimCollar.position.set(chimX, wallBaseY + chimH - 0.18 * S, chimZ);
        const chimCap = makeMesh('house_chimney_cap', makeRoundedBox(0.84 * S, 0.16 * S, 0.84 * S, 0.04 * S, 2, 2.5), matStone);
        chimCap.position.set(chimX, wallBaseY + chimH + 0.04 * S, chimZ);
        animGroup.add(chimney, chimCollar, chimCap);

        const potX = clamp(frontWinX + 0.12 * S, -(L.plinthW * 0.5 - 0.40 * S), L.plinthW * 0.5 - 0.40 * S, frontWinX);
        const potZ = clamp(L.wallD * 0.5 + 0.30 * S, -(L.plinthD * 0.5 - 0.35 * S), L.plinthD * 0.5 - 0.35 * S, L.wallD * 0.5 + 0.30 * S);
        const planterPot = markNamedPart(makeMesh('house_planter_pot', makeLatheProfile([
            [0, 0], [0.22 * S, 0], [0.28 * S, 0.34 * S], [0.31 * S, 0.38 * S], [0.26 * S, 0.42 * S], [0, 0.42 * S]
        ], 14), matTerracotta));
        planterPot.position.set(potX, groundTopY - 0.01 * S, potZ);
        const planterBush = makeMesh('house_planter_foliage', makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.15, scaleY: 0.88, scaleZ: 1.15 }), matLeafTip);
        planterBush.position.set(potX, groundTopY + 0.46 * S, potZ);
        animGroup.add(planterPot, planterBush);

        const lantX = L.wallW * 0.46;
        const lantY = wallBaseY + 2.12 * S;
        const lantZ = L.wallD * 0.5 + 0.44 * S;
        makeStrutBetween('lantern_bracket_arm',
            [lantX, lantY, L.wallD * 0.5 - 0.04 * S],
            [lantX, lantY, lantZ + 0.08 * S],
            0.032 * S, matBrass, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('lantern_chain',
            [lantX, lantY, lantZ],
            [lantX, lantY - 0.24 * S, lantZ],
            0.014 * S, matBrass, { parent: animGroup, embed: 0.015 * S });
        const lantCap = makeMesh('house_lantern_cap', makeLatheProfile([
            [0, 0], [0.15 * S, 0], [0.09 * S, 0.10 * S], [0.03 * S, 0.14 * S], [0, 0.14 * S]
        ], 10), matBrass);
        lantCap.position.set(lantX, lantY - 0.34 * S, lantZ);
        const lantCore = markNamedPart(makeMesh('house_lantern_core', makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.92, scaleY: 1.25, scaleZ: 0.92 }), matGlow, false));
        lantCore.position.set(lantX, lantY - 0.46 * S, lantZ);
        const lantBase = makeMesh('house_lantern_base', makeLatheProfile([
            [0, 0], [0.08 * S, 0.04 * S], [0.11 * S, 0.08 * S], [0, 0.08 * S]
        ], 10), matBrass);
        lantBase.position.set(lantX, lantY - 0.62 * S, lantZ);
        animGroup.add(lantCap, lantCore, lantBase);
    }

    // 8. Standard Building Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [L.doorX, groundTopY, L.wallD * 0.5 + 0.30 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, ridgeY + 0.16 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('window_sill_1', animGroup, [frontWinX, winY - 0.39 * S, L.wallD * 0.5 * taperAtWin + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([plinth, walls], { name: 'col_leaf_house_body', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofCore, { name: 'col_leaf_house_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });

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