// Asset: arrow_slit_loop | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// 2m modular castle arrow slit loop with cruciform loophole, splayed interior embrasure, and hinged storm shutter.

export const meta = {
    id: 'arrow_slit_loop',
    name: 'Arrow Slit Loop',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_shutter', 'arrow_slit_cover', 'tiling_wall'],
    sceneTags: ['dungeon', 'castle', 'wall', 'arrow_slit', 'embrasure', 'modular', 'medieval'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'fortress_slate', options: ['fortress_slate', 'sandstone_keep', 'mossy_bastion'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'corbel_cornice', options: ['corbel_cornice', 'battlement_merlon', 'flat_coping'] },
        hasDefenseGear: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.2, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Bastion Arrow Loop',
            values: { colorway: 'fortress_slate', accentColor: '', wallHeight: 3.0, topTrimStyle: 'corbel_cornice', hasDefenseGear: true, openAmount: 0.2, nightMode: false }
        },
        compact_min: {
            label: 'Bare Lower Loop',
            values: { colorway: 'fortress_slate', accentColor: '', wallHeight: 2.6, topTrimStyle: 'flat_coping', hasDefenseGear: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Battlement Loop',
            values: { colorway: 'sandstone_keep', accentColor: '', wallHeight: 3.4, topTrimStyle: 'battlement_merlon', hasDefenseGear: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Night Watch Brazier',
            values: { colorway: 'fortress_slate', accentColor: '#FF9E2C', wallHeight: 3.0, topTrimStyle: 'battlement_merlon', hasDefenseGear: true, openAmount: 0.6, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Ruin Embrasure',
            values: { colorway: 'mossy_bastion', accentColor: '#3FB950', wallHeight: 3.2, topTrimStyle: 'corbel_cornice', hasDefenseGear: false, openAmount: 1.0, nightMode: false }
        }
    },
    relatedAssets: ['golden_dungeon_arch_wall', 'castle_parapet_corner', 'medieval_iron_portcullis', 'wall_torch_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeCanvasDecal,
        mountSurfaceDecal, drawCivilizationMotif, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['fortress_slate', 'sandstone_keep', 'mossy_bastion'], 'fortress_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['corbel_cornice', 'battlement_merlon', 'flat_coping'], 'corbel_cornice');
    const hasDefenseGear = options.hasDefenseGear !== undefined ? Boolean(options.hasDefenseGear) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasDefenseGear, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        fortress_slate: {
            stone: '#6D7684', trim: '#4C5461', darkStone: '#3B424D',
            wood: '#6B4628', iron: '#343A44', brass: '#CFA049',
            fletch: '#C93B4B', flame: '#FF9E2C', crestBg: '#2F3640'
        },
        sandstone_keep: {
            stone: '#C6AA82', trim: '#927857', darkStone: '#6E5A42',
            wood: '#7A4F2B', iron: '#3B3F47', brass: '#D8A94E',
            fletch: '#2F6FD6', flame: '#FF9E2C', crestBg: '#4E3B2B'
        },
        mossy_bastion: {
            stone: '#5E6F64', trim: '#425048', darkStone: '#313C36',
            wood: '#543C29', iron: '#2F353C', brass: '#B69348',
            fletch: '#3B8C5A', flame: '#3FB950', crestBg: '#27352D'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.fortress_slate;
    const flameHex = resolveHex(accentColor, pal.flame);
    const crestAccentHex = resolveHex(accentColor, pal.brass);

    const isMerlon = topTrimStyle === 'battlement_merlon';
    const topBandH = isMerlon ? 0.34 : 0.22;
    const slitBotY = clamp(wallHeight * 0.31, 0.80, 1.04, 0.92);
    const slitH = clamp(wallHeight * 0.44, 1.12, 1.44, 1.32);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.42,
        dadoH: 0.42,
        topBandH,
        slitBotY,
        slitH,
        slitTopY: slitBotY + slitH,
        embrasureW: 0.92,
        embrasureHalfW: 0.46,
        slitW: 0.11,
        slitHalfW: 0.055,
        crossW: 0.40,
        crossHalfW: 0.20,
        crossH: 0.10,
        crossY: slitBotY + slitH * 0.62,
        frontCheekD: 0.16,
        splayD: 0.26,
        shutterW: 0.84,
        shutterH: slitH - 0.04,
        shutterThick: 0.058,
        smooth: roleProfile.smoothness || 2.5
    });

    const matStone = makeMat('mat_loop_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone'
    });
    const matTrim = makeMat('mat_loop_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone'
    });
    const matDarkStone = makeMat('mat_loop_dark_stone', 'stone_mineral', {
        color: pal.darkStone, roughness: 0.90, metalness: 0.02,
        aoYRange: [0, L.wallH]
    });
    const matWood = makeMat('mat_loop_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02,
        microTexture: true, microKind: 'wood'
    });
    const matIron = makeMat('mat_loop_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56,
        hdrMetalness: 0.88, microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_loop_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matFletch = makeMat('mat_loop_fletch', 'cloth_accent', {
        color: pal.fletch, roughness: 0.66, metalness: 0.02
    });
    const matFlame = makeMat('mat_loop_flame', 'emissive_core', {
        color: flameHex, roughness: 0.12, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.35,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_loop_crest_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.crestBg, primaryColor: pal.fletch, accentColor: crestAccentHex, transparentBg: true
        });
    }, { size: 256, roughness: 0.44, metalness: 0.14, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.fortress_slate;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_loop_stone) matByName.mat_loop_stone.color.set(p.stone);
        if (matByName.mat_loop_trim) matByName.mat_loop_trim.color.set(p.trim);
        if (matByName.mat_loop_dark_stone) matByName.mat_loop_dark_stone.color.set(p.darkStone);
        if (matByName.mat_loop_wood) matByName.mat_loop_wood.color.set(p.wood);
        if (matByName.mat_loop_iron) matByName.mat_loop_iron.color.set(p.iron);
        if (matByName.mat_loop_brass) matByName.mat_loop_brass.color.set(p.brass);
        if (matByName.mat_loop_fletch) matByName.mat_loop_fletch.color.set(p.fletch);
        if (matByName.mat_loop_flame) {
            matByName.mat_loop_flame.color.set(f);
            setDayEmissive(matByName.mat_loop_flame, f, 0.35);
            setNightEmissive(matByName.mat_loop_flame, f, 1.55);
        }
    });

    // 1. Primary Structural Courses (flush at x = ±1.000m, zero coplanar overlap)
    const lowerWall = markNamedPart(makeMesh(
        'wall_lower_course',
        makeRoundedBox(L.wallW, L.slitBotY, L.wallD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matStone
    ));
    lowerWall.position.set(0, L.slitBotY * 0.5, 0);
    animGroup.add(lowerWall);

    const upperBaseY = L.slitTopY;
    const upperWallH = L.wallH - L.topBandH - upperBaseY;
    const upperWall = markNamedPart(makeMesh(
        'wall_upper_course',
        makeRoundedBox(L.wallW, upperWallH, L.wallD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matStone
    ));
    upperWall.position.set(0, upperBaseY + upperWallH * 0.5, 0);
    animGroup.add(upperWall);

    const outerPierW = L.wallW * 0.5 - L.embrasureHalfW;
    const outerPierGeo = makeRoundedBox(outerPierW, L.slitH, L.wallD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pier = markNamedPart(makeMesh(`wall_outer_pier_${tag}`, outerPierGeo, matStone));
        pier.position.set(sgn * (L.embrasureHalfW + outerPierW * 0.5), L.slitBotY + L.slitH * 0.5, 0);
        animGroup.add(pier);
    }
    outerPierGeo.dispose();

    // Base plinth dado (inset 4mm from ±1.0m to prevent inter-tile Z-fighting)
    const dadoPlinth = markNamedPart(makeMesh(
        'wall_base_dado',
        makeRoundedBox(L.wallW - 0.008, L.dadoH, L.wallD + 0.056, 0.014, 1, L.smooth),
        matTrim
    ));
    dadoPlinth.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoPlinth);

    const dadoCap = makeMesh(
        'wall_dado_cap',
        makeRoundedBox(L.wallW - 0.012, 0.065, L.wallD + 0.082, 0.012, 1, L.smooth),
        matDarkStone
    );
    dadoCap.position.set(0, L.dadoH + 0.025, 0);
    animGroup.add(dadoCap);

    // 2. Pierced Cruciform Arrow Slit Cheeks (+Z Exterior) & Splayed Embrasure Reveals (-Z Interior)
    const cheekW = L.embrasureHalfW - L.slitHalfW;
    const cheekCenterZ = L.wallD * 0.5 - L.frontCheekD * 0.5;
    const lowerCheekH = (L.crossY - L.crossH * 0.5) - L.slitBotY;
    const upperCheekH = L.slitTopY - (L.crossY + L.crossH * 0.5);
    const crossSideW = L.embrasureHalfW - L.crossHalfW;

    const lowerCheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(cheekW, lowerCheekH, L.frontCheekD, 0.010, 1, L.smooth));
    const upperCheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(cheekW, upperCheekH, L.frontCheekD, 0.010, 1, L.smooth));
    const crossCheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(crossSideW, L.crossH, L.frontCheekD, 0.008, 1, L.smooth));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cLow = makeMesh(`slit_cheek_lower_${tag}`, lowerCheekGeo, matTrim);
        cLow.position.set(sgn * (L.slitHalfW + cheekW * 0.5), L.slitBotY + lowerCheekH * 0.5, cheekCenterZ);
        animGroup.add(cLow);

        const cHigh = makeMesh(`slit_cheek_upper_${tag}`, upperCheekGeo, matTrim);
        cHigh.position.set(sgn * (L.slitHalfW + cheekW * 0.5), (L.crossY + L.crossH * 0.5) + upperCheekH * 0.5, cheekCenterZ);
        animGroup.add(cHigh);

        const cSide = makeMesh(`slit_cross_block_${tag}`, crossCheekGeo, matTrim);
        cSide.position.set(sgn * (L.crossHalfW + crossSideW * 0.5), L.crossY, cheekCenterZ);
        animGroup.add(cSide);
    }
    lowerCheekGeo.dispose();
    upperCheekGeo.dispose();
    crossCheekGeo.dispose();

    // Angled interior stone splay wedges widening from slit (+Z) to defender bay (-Z)
    const splayH = L.slitH - 0.012;
    const zFrontSplay = L.wallD * 0.5 - L.frontCheekD;
    const zBackSplay = -L.wallD * 0.5 + 0.006;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pts = sgn > 0
            ? [[L.slitHalfW + 0.02, zFrontSplay], [L.embrasureHalfW + 0.004, zFrontSplay], [L.embrasureHalfW + 0.004, zBackSplay], [L.embrasureHalfW - 0.03, zBackSplay]]
            : [[-L.embrasureHalfW - 0.004, zFrontSplay], [-L.slitHalfW - 0.02, zFrontSplay], [-L.embrasureHalfW + 0.03, zBackSplay], [-L.embrasureHalfW - 0.004, zBackSplay]];
        const splayGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pts, splayH, 0.008, { axis: 'y', cornerRadius: 0.008 }));
        const splayMesh = markNamedPart(makeMesh(`embrasure_splay_${tag}`, splayGeo, matDarkStone));
        splayMesh.position.set(0, L.slitBotY + L.slitH * 0.5, 0);
        animGroup.add(splayMesh);
        splayGeo.dispose();
    }

    // Dressed stone loop surround: exterior sill, interior archer bench, stone lintel, keystone & oillets
    const extSill = markNamedPart(makeMesh(
        'slit_exterior_sill',
        bakeConvexEdgeHighlight(makeRoundedBox(L.embrasureW + 0.14, 0.10, 0.11, 0.012, 1, L.smooth)),
        matTrim
    ));
    extSill.position.set(0, L.slitBotY - 0.04, L.wallD * 0.5 + 0.025);
    animGroup.add(extSill);

    const intBench = markNamedPart(makeMesh(
        'embrasure_archer_sill',
        bakeConvexEdgeHighlight(makeRoundedBox(L.embrasureW + 0.18, 0.12, 0.18, 0.014, 1, L.smooth)),
        matTrim
    ));
    intBench.position.set(0, L.slitBotY - 0.05, -L.wallD * 0.5 - 0.045);
    animGroup.add(intBench);

    const lintelBeam = markNamedPart(makeMesh(
        'slit_lintel_stone',
        bakeConvexEdgeHighlight(makeRoundedBox(L.embrasureW + 0.24, 0.16, L.wallD + 0.055, 0.014, 1, L.smooth)),
        matTrim
    ));
    lintelBeam.position.set(0, L.slitTopY + 0.075, 0);
    animGroup.add(lintelBeam);

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.11, 0.13], [0.11, 0.13], [0.075, -0.11], [-0.075, -0.11]],
        L.wallD + 0.088, 0.012, { axis: 'z', cornerRadius: 0.010 }
    ));
    const keystone = markNamedPart(makeMesh('slit_arch_keystone', keystoneGeo, matDarkStone));
    keystone.position.set(0, L.slitTopY + 0.085, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    // 4 circular oillet stone collars framing the cruciform arrow slit ends (+Z)
    const oilletGeo = new THREE.TorusGeometry(0.052, 0.018, 8, 14);
    const oilletCoords = [
        ['top', 0, L.slitTopY - 0.055],
        ['bot', 0, L.slitBotY + 0.055],
        ['l', L.crossHalfW - 0.01, L.crossY],
        ['r', -L.crossHalfW + 0.01, L.crossY]
    ];
    for (const [oTag, ox, oy] of oilletCoords) {
        const ring = makeMesh(`slit_oillet_${oTag}`, oilletGeo, matDarkStone);
        ring.position.set(ox, oy, L.wallD * 0.5 + 0.008);
        animGroup.add(ring);
    }
    oilletGeo.dispose();

    // Dressed stone quoins flanking the exterior arrow loop & anti-tiling ashlar relief stones
    const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15, 0.22, 0.042, 0.010, 1, L.smooth));
    const quoinYs = [L.slitBotY + 0.22, L.slitBotY + L.slitH * 0.5, L.slitTopY - 0.22];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (let i = 0; i < quoinYs.length; i++) {
            const q = makeMesh(`slit_quoin_${tag}_${i + 1}`, quoinGeo, matTrim);
            const stagger = (i % 2 === 0 ? 0.02 : -0.01);
            q.position.set(sgn * (L.embrasureHalfW + 0.04 + stagger), quoinYs[i], L.wallD * 0.5 + 0.008);
            animGroup.add(q);
        }
    }
    quoinGeo.dispose();

    const ashlarSpecs = [
        [-0.74, L.dadoH + 0.34, L.wallD * 0.5 + 0.009, 0.26, 0.14],
        [0.72, L.slitTopY - 0.14, L.wallD * 0.5 + 0.009, 0.24, 0.15],
        [-0.72, L.slitTopY + 0.26, L.wallD * 0.5 + 0.009, 0.28, 0.14],
        [0.74, L.dadoH + 0.54, -L.wallD * 0.5 - 0.009, 0.26, 0.14],
        [-0.72, L.slitTopY - 0.24, -L.wallD * 0.5 - 0.009, 0.24, 0.15]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        const blk = makeMesh(`wall_ashlar_${i + 1}`, makeRoundedBox(aw, ah, 0.022, 0.007, 1, L.smooth), i % 2 === 0 ? matTrim : matDarkStone);
        blk.position.set(ax, ay, az);
        blk.rotation.z = (rand() - 0.5) * 0.035;
        animGroup.add(blk);
    }

    // 3. Top Trim / Parapet Structure (driven by topTrimStyle)
    const topBandBaseY = L.wallH - L.topBandH;
    if (topTrimStyle === 'battlement_merlon') {
        const parapetWalk = makeMesh(
            'parapet_crenel_sill',
            makeRoundedBox(L.wallW, 0.10, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
            matTrim
        );
        parapetWalk.position.set(0, topBandBaseY + 0.05, 0);
        animGroup.add(parapetWalk);

        const merlonH = L.topBandH - 0.10;
        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.68, merlonH, L.wallD + 0.04, 0.014, 1, L.smooth));
        const merlonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.72, 0.055, L.wallD + 0.09, 0.012, 1, L.smooth));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const mx = sgn * 0.62;
            const merlon = markNamedPart(makeMesh(`parapet_merlon_${tag}`, merlonGeo, matStone));
            merlon.position.set(mx, topBandBaseY + 0.10 + merlonH * 0.5, 0);
            const cap = makeMesh(`parapet_merlon_cap_${tag}`, merlonCapGeo, matDarkStone);
            cap.position.set(mx, L.wallH - 0.028, 0);
            animGroup.add(merlon, cap);
        }
        merlonGeo.dispose();
        merlonCapGeo.dispose();
    } else {
        const topCore = markNamedPart(makeMesh(
            'wall_top_cap_core',
            makeRoundedBox(L.wallW, L.topBandH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
            matStone
        ));
        topCore.position.set(0, topBandBaseY + L.topBandH * 0.5, 0);
        animGroup.add(topCore);

        const corniceMold = markNamedPart(makeMesh(
            'wall_cornice_molding',
            bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.008, L.topBandH * 0.62, L.wallD + 0.088, 0.014, 1, L.smooth)),
            matTrim
        ));
        corniceMold.position.set(0, L.wallH - L.topBandH * 0.31, 0);
        animGroup.add(corniceMold);

        if (topTrimStyle === 'corbel_cornice') {
            const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
                [[-0.06, 0.09], [0.06, 0.09], [0.045, -0.09], [-0.045, -0.09]],
                0.095, 0.008, { axis: 'z', cornerRadius: 0.008 }
            ));
            const corbelXs = [-0.80, -0.40, 0.0, 0.40, 0.80];
            for (let i = 0; i < corbelXs.length; i++) {
                const cFront = makeMesh(`cornice_corbel_f_${i + 1}`, corbelGeo, matDarkStone);
                cFront.position.set(corbelXs[i], topBandBaseY - 0.02, L.wallD * 0.5 + 0.032);
                animGroup.add(cFront);
            }
            corbelGeo.dispose();
        }
    }

    // 4. Hinged Interior Storm Shutter (door_l_pivot on -Z embrasure, opens outward toward -Z with +Y)
    const shutterPivot = markNamedPart(mountPivotAtLocal(
        'door_l_pivot',
        animGroup,
        [-L.shutterW * 0.5, L.slitBotY + 0.02, -L.wallD * 0.5 - 0.012],
        {
            role: 'shutter_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [0, 105] }, defaultOpenRatio: openAmount
        }
    ));
    const shutterOff = makeOffsetGroup(shutterPivot, 'shutter_open_offset', { rot: [0, openAmount * 1.45, 0] });

    const shutterLeaf = markNamedPart(makeMesh(
        'shutter_oak_leaf',
        makeRoundedBox(L.shutterW, L.shutterH, L.shutterThick, 0.012, 2, L.smooth),
        matWood
    ));
    shutterLeaf.position.set(L.shutterW * 0.5, L.shutterH * 0.5, -L.shutterThick * 0.5);
    shutterOff.add(shutterLeaf);

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shutterW * 0.90, 0.072, L.shutterThick + 0.020, 0.008, 1, 2.7));
    const knuckleGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.092, 8);
    for (const [si, sy] of [[1, L.shutterH * 0.22], [2, L.shutterH * 0.78]]) {
        const strap = makeMesh(`shutter_iron_strap_${si}`, strapGeo, matIron);
        strap.position.set(L.shutterW * 0.48, sy, -L.shutterThick * 0.5);
        const knuckle = makeMesh(`shutter_hinge_knuckle_${si}`, knuckleGeo, matIron);
        knuckle.position.set(0, sy, -0.012);
        shutterOff.add(strap, knuckle);
    }
    strapGeo.dispose();
    knuckleGeo.dispose();

    const rRing = 0.048;
    const ringGeo = new THREE.TorusGeometry(rRing, 0.011, 6, 12);
    const pullRing = makeMesh('shutter_pull_ring', ringGeo, matBrass);
    pullRing.position.set(L.shutterW * 0.84, L.shutterH * 0.5, -L.shutterThick - 0.018);
    shutterOff.add(pullRing);
    ringGeo.dispose();

    const latchBar = makeMesh('shutter_latch_bar', makeRoundedBox(0.14, 0.036, 0.024, 0.006, 1, 2.6), matIron);
    latchBar.position.set(L.shutterW * 0.84, L.shutterH * 0.5 + 0.08, -L.shutterThick - 0.010);
    shutterOff.add(latchBar);

    // 5. Optional Defense Gear (Exterior Brazier Sconce + Heraldic Plaque + Interior Arrow Quiver Rack)
    if (hasDefenseGear) {
        // Exterior wrought-iron torch sconce (+Z left pier)
        const sconceX = 0.72;
        const sconceY = L.slitBotY + L.slitH * 0.68;
        const sconceZ = L.wallD * 0.5;
        const sconcePlate = markNamedPart(makeMesh(
            'sconce_backplate',
            bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.24, 0.028, 0.008, 1, L.smooth)),
            matIron
        ));
        sconcePlate.position.set(sconceX, sconceY, sconceZ + 0.010);
        const sconceArm = makeMesh('sconce_bracket_arm', makeRoundedBox(0.045, 0.048, 0.16, 0.008, 1, L.smooth), matIron);
        sconceArm.position.set(sconceX, sconceY - 0.02, sconceZ + 0.08);
        const sconceCup = makeMesh('sconce_brazier_cup', new THREE.CylinderGeometry(0.068, 0.042, 0.11, 8), matIron);
        sconceCup.position.set(sconceX, sconceY + 0.04, sconceZ + 0.13);
        const sconceFlame = makeMesh('sconce_flame_core', makeFaceted(new THREE.OctahedronGeometry(0.064, 0)), matFlame, false);
        sconceFlame.position.set(sconceX, sconceY + 0.135, sconceZ + 0.13);
        animGroup.add(sconcePlate, sconceArm, sconceCup, sconceFlame);

        // Exterior heraldic garrison plaque (+Z right pier) with mounted decal
        const plaqueHost = markNamedPart(makeMesh(
            'garrison_heraldic_plaque',
            bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.34, 0.036, 0.012, 1, L.smooth)),
            matDarkStone
        ));
        plaqueHost.position.set(-0.72, L.slitBotY + L.slitH * 0.64, sconceZ + 0.014);
        animGroup.add(plaqueHost);
        mountSurfaceDecal('garrison_crest_decal', plaqueHost, matCrestDecal, [0.22, 0.26], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        // Interior quiver rack + 3 arrows (-Z right defender pier)
        const rackX = 0.72;
        const rackY = L.slitBotY + 0.28;
        const rackZ = -L.wallD * 0.5;
        const quiverBox = markNamedPart(makeMesh(
            'interior_quiver_bin',
            makeRoundedBox(0.18, 0.44, 0.14, 0.014, 1, L.smooth),
            matWood
        ));
        quiverBox.position.set(rackX, rackY, rackZ - 0.062);
        const quiverBand = makeMesh('interior_quiver_band', makeRoundedBox(0.195, 0.048, 0.155, 0.008, 1, 2.7), matIron);
        quiverBand.position.set(rackX, rackY + 0.14, rackZ - 0.062);
        animGroup.add(quiverBox, quiverBand);

        const rBolt = 0.010;
        const shaftGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.58, 6);
        const fletchGeo = makeRoundedBox(0.038, 0.085, 0.010, 0.003, 1, 2.4);
        for (let i = 0; i < 3; i++) {
            const bx = rackX + (i - 1) * 0.046;
            const bz = rackZ - 0.062 + (i % 2 === 0 ? -0.012 : 0.012);
            const bolt = makeMesh(`quiver_arrow_shaft_${i + 1}`, shaftGeo, matWood);
            bolt.position.set(bx, rackY + 0.18, bz);
            bolt.rotation.z = (i - 1) * 0.09;
            const fletch = makeMesh(`quiver_arrow_fletch_${i + 1}`, fletchGeo, matFletch);
            fletch.position.set(bx - (i - 1) * 0.022, rackY + 0.44, bz);
            fletch.rotation.z = (i - 1) * 0.09;
            animGroup.add(bolt, fletch);
        }
        shaftGeo.dispose();
        fletchGeo.dispose();
    }

    // 6. Standard Sockets & Physics Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0.72, L.slitBotY + L.slitH * 0.68, L.wallD * 0.5 + 0.015], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('interior_socket', animGroup, [0, L.slitBotY + 0.02, -L.wallD * 0.5 - 0.06], [0, Math.PI, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });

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