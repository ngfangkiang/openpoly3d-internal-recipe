// Asset: modular_wood_wall_straight | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.000m Grid-Locked Straight Artisan Timber Wall (3-Tier Facade, Zero-Seam Flat X Mating, Dual-Face Detail)

export const meta = {
    id: 'modular_wood_wall_straight',
    name: 'Modular Wood Wall Straight',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'wall_mount_surface'],
    sceneTags: ['modular', 'wood', 'wall', 'straight', 'timber', 'building', 'village', 'cozy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_oak', options: ['warm_oak', 'aged_cedar', 'nordic_pine'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        bracingStyle: { type: 'select', group: 'structure', default: 'cross_brace', options: ['plain_plank', 'cross_brace', 'fortified_rail'] },
        hasWallLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Oak Cross-Brace Wall',
            values: { colorway: 'warm_oak', accentColor: '', wallHeight: 3.0, bracingStyle: 'cross_brace', hasWallLantern: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Plank Wall',
            values: { colorway: 'warm_oak', accentColor: '', wallHeight: 2.6, bracingStyle: 'plain_plank', hasWallLantern: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Fortified Timber Wall',
            values: { colorway: 'aged_cedar', accentColor: '', wallHeight: 3.4, bracingStyle: 'fortified_rail', hasWallLantern: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lantern-Lit Village Night',
            values: { colorway: 'warm_oak', accentColor: '#FF9E2C', wallHeight: 3.2, bracingStyle: 'cross_brace', hasWallLantern: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Nordic Fortified Barrier',
            values: { colorway: 'nordic_pine', accentColor: '#00E5FF', wallHeight: 2.8, bracingStyle: 'fortified_rail', hasWallLantern: false, nightMode: false }
        }
    },
    relatedAssets: ['modular_wood_wall_corner', 'modular_wood_wall_window', 'modular_wood_wall_doorway', 'modular_wood_floor_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_oak', 'aged_cedar', 'nordic_pine'], 'warm_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const bracingStyle = pick(options.bracingStyle, ['plain_plank', 'cross_brace', 'fortified_rail'], 'cross_brace');
    const hasWallLantern = options.hasWallLantern !== undefined ? Boolean(options.hasWallLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, bracingStyle, hasWallLantern, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        warm_oak: { plank: '#9C6B3F', beam: '#6E4726', stone: '#7A828E', stoneTrim: '#5C6470', iron: '#3A414A', brass: '#D4A24C', flame: '#FF9E2C' },
        aged_cedar: { plank: '#845034', beam: '#543220', stone: '#6D6B68', stoneTrim: '#4F4E4B', iron: '#333840', brass: '#C89242', flame: '#FF9E2C' },
        nordic_pine: { plank: '#B88E5A', beam: '#7C5A34', stone: '#86909C', stoneTrim: '#636C78', iron: '#3E4652', brass: '#D8B058', flame: '#FFAE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_oak;
    const flameHex = resolveHex(accentColor, pal.flame);
    const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);
    const weather = roleProfile.weatheringPreset || 'subtle';

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.30,
        dadoH: 0.42,
        dadoCapH: 0.055,
        friezeH: 0.16,
        capH: 0.06,
        corniceH: 0.22,
        shaftH: wallHeight - 0.42 - 0.22,
        postW: 0.18,
        postX: 0.86,
        postD: 0.40,
        railD: 0.376,
        plankCount: 7,
        plankThick: 0.036,
        rRivet: 0.016,
        rPeg: 0.015,
        rLantern: 0.072
    });

    const matPlank = makeMat('mat_wall_wood', 'wood_natural', {
        color: pal.plank, roughness: 0.74, metalness: 0.03,
        weathering: weather, aoYRange: [0, L.wallH]
    });
    const matBeam = makeMat('mat_wall_beam', 'wood_natural', {
        color: pal.beam, roughness: 0.70, metalness: 0.03,
        weathering: weather, aoYRange: [0, L.wallH]
    });
    const matStone = makeMat('mat_wall_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        weathering: weather, aoYRange: [0, L.wallH]
    });
    const matStoneTrim = makeMat('mat_wall_stone_trim', 'stone_mineral', {
        color: pal.stoneTrim, roughness: 0.86, metalness: 0.03,
        weathering: weather, aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_wall_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        weathering: weather
    });
    const matBrass = makeMat('mat_wall_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#FFF4DC', roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matFlame = makeMat('mat_lantern_core', 'emissive_core', {
        color: flameHex, roughness: 0.12, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.35,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matGuildDecal = makeCanvasDecal('mat_guild_mark_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#3C2414';
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#4B2E18';
        ctx.beginPath();
        ctx.moveTo(w * 0.18, h * 0.50);
        ctx.lineTo(w * 0.28, h * 0.28);
        ctx.lineTo(w * 0.38, h * 0.50);
        ctx.lineTo(w * 0.28, h * 0.72);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(w * 0.28, h * 0.50, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#3C2414';
        ctx.font = 'bold 40px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('TIMBER CO.', w * 0.43, h * 0.44, w * 0.48);
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('LOT 2M-01', w * 0.43, h * 0.70, w * 0.48);
    }, { width: 256, height: 128, roughness: 0.72, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_wall_wood) matByName.mat_wall_wood.color.set(p.plank);
        if (matByName.mat_wall_beam) matByName.mat_wall_beam.color.set(p.beam);
        if (matByName.mat_wall_stone) matByName.mat_wall_stone.color.set(p.stone);
        if (matByName.mat_wall_stone_trim) matByName.mat_wall_stone_trim.color.set(p.stoneTrim);
        if (matByName.mat_wall_iron) matByName.mat_wall_iron.color.set(p.iron);
        if (matByName.mat_wall_brass) matByName.mat_wall_brass.color.set(p.brass);
        if (matByName.mat_lantern_core) {
            matByName.mat_lantern_core.color.set(f);
            setDayEmissive(matByName.mat_lantern_core, f, 0.35);
            setNightEmissive(matByName.mat_lantern_core, f, 1.55);
        }
    });

    // ---- Tier 1: Stone Foundation Plinth (Exact 2.000m Flat X Mating) ----
    const dadoCore = markNamedPart(makeMesh(
        'wall_stone_dado',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.04, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matStone
    ));
    dadoCore.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoCore);

    const dadoCap = markNamedPart(makeMesh(
        'wall_dado_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.008, L.dadoCapH, L.wallD + 0.08, 0.012, 1, smooth)),
        matStoneTrim
    ));
    dadoCap.position.set(0, L.dadoH + L.dadoCapH * 0.5, 0);
    animGroup.add(dadoCap);

    const ashlarSpecs = [
        [-0.58, 0.16, 0.174, 0.32, 0.14],
        [0.18, 0.24, 0.174, 0.38, 0.15],
        [0.64, 0.14, -0.174, 0.30, 0.13],
        [-0.24, 0.26, -0.174, 0.36, 0.14]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        const block = makeMesh(`wall_dado_stone_${i + 1}`, makeRoundedBox(aw, ah, 0.024, 0.008, 1, 2.4), matStoneTrim);
        block.position.set(ax, ay, az);
        block.rotation.z = (rand() - 0.5) * 0.03;
        animGroup.add(block);
    }

    // ---- Tier 2: Main Timber Core & Vertical Tongue-and-Groove Planks ----
    const shaftBotY = L.dadoH + L.dadoCapH;
    const shaftTopY = L.wallH - L.corniceH;
    const clearShaftH = shaftTopY - shaftBotY;

    const wallCore = markNamedPart(makeMesh(
        'wall_timber_core',
        makeRoundedBox(L.wallW, L.shaftH, L.wallD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matBeam
    ));
    wallCore.position.set(0, L.dadoH + L.shaftH * 0.5, 0);
    animGroup.add(wallCore);

    const plankSpanW = 1.92;
    const plankStep = plankSpanW / L.plankCount;
    const plankW = plankStep - 0.012;
    const plankGeo = makeRoundedBox(plankW, clearShaftH - 0.01, L.plankThick, 0.009, 1, 2.4);
    for (const faceSign of [1, -1]) {
        const faceTag = faceSign > 0 ? 'f' : 'b';
        for (let i = 0; i < L.plankCount; i++) {
            const px = -plankSpanW * 0.5 + (i + 0.5) * plankStep;
            const zJitter = (rand() - 0.5) * 0.006;
            const plank = makeMesh(`wall_plank_${faceTag}_${i + 1}`, plankGeo, matPlank);
            plank.position.set(px, shaftBotY + clearShaftH * 0.5, faceSign * (L.wallD * 0.5 + 0.008 + zJitter));
            plank.rotation.z = (rand() - 0.5) * 0.008;
            animGroup.add(plank);
        }
    }
    plankGeo.dispose();

    // ---- Structural Timber Posts & Horizontal Rails ----
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, clearShaftH, L.postD, 0.014, 1, smooth));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const post = markNamedPart(makeMesh(`wall_post_${tag}`, postGeo, matBeam));
        post.position.set(sgn * L.postX, shaftBotY + clearShaftH * 0.5, 0);
        animGroup.add(post);
    }
    postGeo.dispose();

    const innerBayW = (L.postX - L.postW * 0.5) * 2.0;
    const midRailY = shaftBotY + clearShaftH * 0.44;
    const midRail = markNamedPart(makeMesh(
        'wall_mid_rail',
        bakeConvexEdgeHighlight(makeRoundedBox(innerBayW, 0.13, L.railD, 0.012, 1, smooth)),
        matBeam
    ));
    midRail.position.set(0, midRailY, 0);
    animGroup.add(midRail);

    const topRailY = shaftTopY - 0.075;
    const topRail = markNamedPart(makeMesh(
        'wall_top_rail',
        bakeConvexEdgeHighlight(makeRoundedBox(innerBayW, 0.14, L.railD, 0.012, 1, smooth)),
        matBeam
    ));
    topRail.position.set(0, topRailY, 0);
    animGroup.add(topRail);

    // ---- Structure Knob: Bracing Style (Adds/Removes Meshes) ----
    const rivetGeo = new THREE.CylinderGeometry(L.rRivet, L.rRivet * 1.15, 0.016, 8);
    rivetGeo.rotateX(Math.PI * 0.5);

    if (bracingStyle === 'plain_plank') {
        const stud = markNamedPart(makeMesh(
            'wall_center_stud',
            bakeConvexEdgeHighlight(makeRoundedBox(0.13, clearShaftH, L.railD - 0.012, 0.012, 1, smooth)),
            matBeam
        ));
        stud.position.set(0, shaftBotY + clearShaftH * 0.5, 0);
        animGroup.add(stud);

        const pegGeo = new THREE.CylinderGeometry(L.rPeg, L.rPeg, 0.022, 8);
        pegGeo.rotateX(Math.PI * 0.5);
        for (const fSgn of [1, -1]) {
            for (const py of [shaftBotY + 0.16, midRailY, topRailY]) {
                const peg = makeMesh(`wall_dowel_${fSgn > 0 ? 'f' : 'b'}_${Math.round(py * 100)}`, pegGeo, matBrass);
                peg.position.set(0, py, fSgn * (L.railD * 0.5 + 0.004));
                animGroup.add(peg);
            }
        }
        pegGeo.dispose();
    } else if (bracingStyle === 'cross_brace') {
        const lowerBayH = midRailY - 0.065 - shaftBotY;
        const upperBayH = topRailY - 0.07 - (midRailY + 0.065);
        const bayW = innerBayW - 0.04;

        const addDiagonalX = (prefix, yCenter, bayH) => {
            const diagLen = Math.hypot(bayW, bayH) - 0.04;
            const diagAng = Math.atan2(bayH, bayW);
            const diagGeo = bakeConvexEdgeHighlight(makeRoundedBox(diagLen, 0.095, 0.032, 0.010, 1, smooth));
            for (const fSgn of [1, -1]) {
                const fTag = fSgn > 0 ? 'f' : 'b';
                const d1 = makeMesh(`${prefix}_${fTag}_a`, diagGeo, matBeam);
                d1.position.set(0, yCenter, fSgn * 0.172);
                d1.rotation.z = diagAng;
                const d2 = makeMesh(`${prefix}_${fTag}_b`, diagGeo, matBeam);
                d2.position.set(0, yCenter, fSgn * 0.180);
                d2.rotation.z = -diagAng;
                animGroup.add(d1, d2);
            }
            diagGeo.dispose();
        };
        addDiagonalX('wall_brace_low', shaftBotY + lowerBayH * 0.5, lowerBayH);
        addDiagonalX('wall_brace_up', midRailY + 0.065 + upperBayH * 0.5, upperBayH);

        const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.11, 0.022, 0.008, 1, 2.6));
        for (const sgn of [-1, 1]) {
            for (const gy of [shaftBotY + 0.12, midRailY, topRailY]) {
                const gPlate = makeMesh(`wall_gusset_${sgn > 0 ? 'l' : 'r'}_${Math.round(gy * 100)}`, gussetGeo, matIron);
                gPlate.position.set(sgn * (L.postX - 0.04), gy, L.postD * 0.5 + 0.004);
                animGroup.add(gPlate);

                const riv = makeMesh(`wall_gusset_rivet_${sgn > 0 ? 'l' : 'r'}_${Math.round(gy * 100)}`, rivetGeo, matBrass);
                riv.position.set(sgn * (L.postX - 0.04), gy, L.postD * 0.5 + 0.016);
                animGroup.add(riv);
            }
        }
        gussetGeo.dispose();
    } else if (bracingStyle === 'fortified_rail') {
        const guardYs = [shaftBotY + clearShaftH * 0.24, shaftBotY + clearShaftH * 0.74];
        const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.04, 0.15, L.postD + 0.032, 0.014, 1, smooth));
        const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, 0.18, L.postD + 0.052, 0.008, 1, 2.6));
        for (let gi = 0; gi < guardYs.length; gi++) {
            const gy = guardYs[gi];
            const guard = markNamedPart(makeMesh(`wall_fortified_rail_${gi + 1}`, guardGeo, matBeam));
            guard.position.set(0, gy, 0);
            animGroup.add(guard);

            for (const sx of [-0.74, 0, 0.74]) {
                const strap = makeMesh(`wall_iron_strap_${gi + 1}_${Math.round((sx + 1) * 10)}`, strapGeo, matIron);
                strap.position.set(sx, gy, 0);
                animGroup.add(strap);

                for (const fSgn of [1, -1]) {
                    const riv = makeMesh(`wall_strap_rivet_${gi + 1}_${fSgn > 0 ? 'f' : 'b'}_${Math.round((sx + 1) * 10)}`, rivetGeo, matBrass);
                    riv.position.set(sx, gy, fSgn * (L.postD * 0.5 + 0.028));
                    animGroup.add(riv);
                }
            }
        }
        guardGeo.dispose();
        strapGeo.dispose();
    }

    // ---- Tier 3: Top Cornice Frieze, Eave Cap, Corbels & Top-Down Tie Plates ----
    const corniceFrieze = markNamedPart(makeMesh(
        'wall_cornice_frieze',
        makeRoundedBox(L.wallW, L.friezeH, L.wallD + 0.08, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matBeam
    ));
    corniceFrieze.position.set(0, L.wallH - L.capH - L.friezeH * 0.5, 0);
    animGroup.add(corniceFrieze);

    const corniceCap = markNamedPart(makeMesh(
        'wall_cornice_cap',
        makeRoundedBox(L.wallW, L.capH, L.wallD + 0.14, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matPlank
    ));
    corniceCap.position.set(0, L.wallH - L.capH * 0.5, 0);
    animGroup.add(corniceCap);

    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[0, 0], [0.095, 0], [0.095, 0.035], [0.035, 0.125], [0, 0.125]],
        0.068,
        0.008,
        { axis: 'x', cornerRadius: 0.008 }
    ));
    const corbelXs = [-0.66, -0.22, 0.22, 0.66];
    for (const fSgn of [1, -1]) {
        const fTag = fSgn > 0 ? 'f' : 'b';
        for (let i = 0; i < corbelXs.length; i++) {
            const corb = makeMesh(`wall_corbel_${fTag}_${i + 1}`, corbelGeo, matBeam);
            corb.position.set(corbelXs[i], L.wallH - L.capH - 0.125, fSgn * (L.wallD * 0.5 + 0.025));
            if (fSgn < 0) corb.rotation.y = Math.PI;
            animGroup.add(corb);
        }
    }
    corbelGeo.dispose();

    const tieStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.018, 0.36, 0.006, 1, 2.6));
    const topBoltGeo = new THREE.CylinderGeometry(0.018, 0.020, 0.016, 8);
    for (const tx of [-0.56, 0.56]) {
        const tag = tx < 0 ? 'r' : 'l';
        const tie = makeMesh(`wall_top_tie_${tag}`, tieStrapGeo, matIron);
        tie.position.set(tx, L.wallH - 0.003, 0);
        animGroup.add(tie);
        for (const tz of [-0.11, 0.11]) {
            const bolt = makeMesh(`wall_top_bolt_${tag}_${tz > 0 ? 'f' : 'b'}`, topBoltGeo, matBrass);
            bolt.position.set(tx, L.wallH + 0.008, tz);
            animGroup.add(bolt);
        }
    }
    tieStrapGeo.dispose();
    topBoltGeo.dispose();

    // ---- Front Guild Stamp Plaque + Back Interior Utility Peg Rail ----
    const plaque = markNamedPart(makeMesh(
        'wall_guild_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.36, 0.17, 0.024, 0.008, 1, 2.5)),
        matPlank
    ));
    plaque.position.set(-0.36, midRailY, L.railD * 0.5 + 0.008);
    animGroup.add(plaque);
    mountSurfaceDecal('wall_guild_decal', plaque, matGuildDecal, [0.32, 0.14], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const backRail = markNamedPart(makeMesh(
        'wall_back_peg_rail',
        bakeConvexEdgeHighlight(makeRoundedBox(1.06, 0.095, 0.042, 0.010, 1, smooth)),
        matBeam
    ));
    backRail.position.set(0, midRailY + 0.42, -(L.wallD * 0.5 + 0.022));
    animGroup.add(backRail);

    const hookGeo = new THREE.CylinderGeometry(0.013, 0.018, 0.068, 8);
    hookGeo.rotateX(Math.PI * 0.5);
    for (const [hi, hx] of [[-0.36], [0], [0.36]].entries()) {
        const hook = makeMesh(`wall_back_hook_${hi + 1}`, hookGeo, matIron);
        hook.position.set(hx[0], midRailY + 0.42, -(L.wallD * 0.5 + 0.056));
        hook.rotation.x = 0.22;
        animGroup.add(hook);
    }
    hookGeo.dispose();

    // ---- Optional Wall Lantern (Asymmetric Focal Accent + Localized Night Emissive) ----
    if (hasWallLantern) {
        const lx = 0.48;
        const ly = shaftTopY - 0.44;
        const wallFaceZ = L.wallD * 0.5 + 0.024;
        const lanternZ = wallFaceZ + 0.19;

        const backPlate = markNamedPart(makeMesh(
            'lantern_backplate',
            bakeConvexEdgeHighlight(makeRoundedBox(0.09, 0.24, 0.024, 0.008, 1, 2.6)),
            matIron
        ));
        backPlate.position.set(lx, ly, wallFaceZ);
        animGroup.add(backPlate);

        makeStrutBetween('lantern_arm_top', [lx, ly + 0.075, wallFaceZ], [lx, ly + 0.075, lanternZ + 0.02], 0.013, matIron, {
            embed: 0.015, radialSeg: 8, parent: animGroup
        });
        makeStrutBetween('lantern_arm_brace', [lx, ly - 0.075, wallFaceZ], [lx, ly + 0.065, lanternZ - 0.04], 0.011, matIron, {
            embed: 0.015, radialSeg: 8, parent: animGroup
        });

        const capGeo = makeLatheProfile([
            [0, 0.0], [L.rLantern * 1.18, 0.0], [L.rLantern * 1.05, 0.032],
            [L.rLantern * 0.45, 0.078], [L.rLantern * 0.24, 0.105], [0, 0.115]
        ], 10);
        const lanternCap = markNamedPart(makeMesh('lantern_cap', capGeo, matBrass));
        lanternCap.position.set(lx, ly - 0.04, lanternZ);
        animGroup.add(lanternCap);
        capGeo.dispose();

        const baseGeo = makeLatheProfile([
            [0, -0.048], [L.rLantern * 0.35, -0.032], [L.rLantern * 0.96, 0.0],
            [L.rLantern * 0.92, 0.026], [0, 0.026]
        ], 10);
        const lanternBase = makeMesh('lantern_base', baseGeo, matBrass);
        lanternBase.position.set(lx, ly - 0.18, lanternZ);
        animGroup.add(lanternBase);
        baseGeo.dispose();

        const glassGeo = new THREE.CylinderGeometry(L.rLantern * 0.86, L.rLantern * 0.78, 0.13, 8);
        const lanternGlass = makeMesh('lantern_glass', glassGeo, matGlass, false);
        lanternGlass.position.set(lx, ly - 0.10, lanternZ);
        animGroup.add(lanternGlass);
        glassGeo.dispose();

        const flameMesh = markNamedPart(makeMesh(
            'lantern_flame_core',
            makeFaceted(new THREE.OctahedronGeometry(0.036, 0)),
            matFlame,
            false
        ));
        flameMesh.scale.set(0.85, 1.35, 0.85);
        flameMesh.position.set(lx, ly - 0.10, lanternZ);
        animGroup.add(flameMesh);
    }

    rivetGeo.dispose();

    // ---- Sockets & Analytical Physics Collider ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, midRailY + 0.42, L.wallD * 0.5 + 0.03], [0, 0, 0], { accepts: ['prop_small'] });
    addAutoCollider(animGroup, { name: 'col_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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