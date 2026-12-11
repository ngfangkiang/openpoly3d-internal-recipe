// Asset: arena_crow_statue | Pack: victorian_gothic | OpenPoly3D V1.0 Recipe
// Monumental stylized Gothic arena crow statue perched on a stepped basalt plinth
// with spread feathered wings, bronze crown, heraldic plaque, flanking braziers, and tattered banner.

export const meta = {
    id: 'arena_crow_statue',
    name: 'Arena Crow Statue',
    pack: 'victorian_gothic',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['monument_statue', 'night_braziers', 'equippable_sockets'],
    sceneTags: ['statue', 'crow', 'raven', 'arena', 'gothic', 'monument', 'pedestal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_gold', options: ['obsidian_gold', 'weathered_basalt', 'verdigris_bronze'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.25, step: 0.05 },
        pedestalHeight: { type: 'number', group: 'proportion', default: 1.85, min: 1.45, max: 2.35, step: 0.15 },
        hasArenaBraziers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Arena Crow',
            values: { colorway: 'obsidian_gold', accentColor: '', wingSpread: 1.0, pedestalHeight: 1.85, hasArenaBraziers: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Weathered Perched Shrine',
            values: { colorway: 'weathered_basalt', accentColor: '', wingSpread: 0.75, pedestalHeight: 1.45, hasArenaBraziers: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Colosseum Sentinel',
            values: { colorway: 'obsidian_gold', accentColor: '', wingSpread: 1.25, pedestalHeight: 2.35, hasArenaBraziers: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Vigil Braziers',
            values: { colorway: 'obsidian_gold', accentColor: '#FF3B6B', wingSpread: 1.05, pedestalHeight: 1.85, hasArenaBraziers: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Verdigris Bronze Totem',
            values: { colorway: 'verdigris_bronze', accentColor: '#00E5FF', wingSpread: 1.20, pedestalHeight: 2.0, hasArenaBraziers: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['gothic_arena_brazier_pillar', 'arena_iron_portcullis_gate', 'carved_gargoyle_balustrade', 'victorian_arena_banner_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeLoftSurface, makeTaperedTube, makeSmoothBlob,
        makeSubdividedSheet, makeFaceted, makeFeatherGeo, makeStrutBetween,
        bakeConvexEdgeHighlight, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_gold', 'weathered_basalt', 'verdigris_bronze'], 'obsidian_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpread = clamp(options.wingSpread, 0.75, 1.25, 1.0);
    const pedestalHeight = clamp(options.pedestalHeight, 1.45, 2.35, 1.85);
    const hasArenaBraziers = options.hasArenaBraziers !== undefined ? Boolean(options.hasArenaBraziers) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpread, pedestalHeight, hasArenaBraziers, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_gold: {
            stone: '#5A616E', darkStone: '#383E4A', crow: '#2A2F3A',
            trim: '#D4A24C', iron: '#353B45', cloth: '#9B2C3E', glow: '#FF9E2C'
        },
        weathered_basalt: {
            stone: '#777F8B', darkStone: '#4D5460', crow: '#464E59',
            trim: '#B8A88A', iron: '#3D434D', cloth: '#5B465E', glow: '#FFBE42'
        },
        verdigris_bronze: {
            stone: '#6B7278', darkStone: '#434A52', crow: '#3C6E66',
            trim: '#C89B54', iron: '#344144', cloth: '#2B5B73', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH1 = 0.28 * S;
    const plinthH2 = 0.24 * S;
    const pedH = pedestalHeight * S;
    const perchH = 0.42 * S;
    const pedTopY = plinthH1 + plinthH2 + pedH;
    const perchTopY = pedTopY + perchH * 0.72;

    const L = strictLayout({
        S, wingSpread, hasArenaBraziers,
        plinthW1: 3.70 * S, plinthH1, plinthD1: 3.45 * S,
        plinthW2: 3.10 * S, plinthH2, plinthD2: 2.88 * S,
        pedW: 1.72 * S, pedH, pedD: 1.66 * S,
        pedTopY, perchH, perchTopY,
        crowBodyLen: 1.55 * S, crowChestRx: 0.48 * S, crowChestRy: 0.54 * S,
        crowHipY: perchTopY + 0.62 * S,
        crowShoulderY: perchTopY + 1.48 * S,
        rHead: 0.31 * S, rNeck: 0.22 * S, rCrown: 0.24 * S, rEye: 0.052 * S,
        rBrazier: 0.26 * S, brazierH: 0.96 * S,
        wingArmLen: 0.98 * S * wingSpread,
        wingForeLen: 0.88 * S * wingSpread
    });

    const smoothVal = roleProfile && roleProfile.smoothness ? roleProfile.smoothness : 2.45;
    const matStone = makeMat('mat_statue_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
    });
    const matDarkStone = makeMat('mat_statue_dark_stone', 'stone_mineral', {
        color: pal.darkStone, roughness: 0.86, metalness: 0.04, weathering: 'subtle'
    });
    const matCrow = makeMat('mat_crow_body', 'primary_surface', {
        color: pal.crow, roughness: 0.44, metalness: 0.16, microKind: 'stone', normalScale: 0.45
    });
    const matTrim = makeMat('mat_crow_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_arena_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86
    });
    const matCloth = makeMat('mat_arena_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matGlow = makeMat('mat_arena_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_statue_stone) matByName.mat_statue_stone.color.set(p.stone);
        if (matByName.mat_statue_dark_stone) matByName.mat_statue_dark_stone.color.set(p.darkStone);
        if (matByName.mat_crow_body) matByName.mat_crow_body.color.set(p.crow);
        if (matByName.mat_crow_trim) matByName.mat_crow_trim.color.set(p.trim);
        if (matByName.mat_arena_iron) matByName.mat_arena_iron.color.set(p.iron);
        if (matByName.mat_arena_cloth) matByName.mat_arena_cloth.color.set(p.cloth);
        if (matByName.mat_arena_glow) {
            matByName.mat_arena_glow.color.set(g);
            setDayEmissive(matByName.mat_arena_glow, g, 0.32);
            setNightEmissive(matByName.mat_arena_glow, g, 1.60);
        }
    });

    // ---- 1. Stepped Arena Plinth & Gothic Pedestal ----
    const plinthGroup = makeGroup('arena_plinth_group');
    animGroup.add(plinthGroup);

    const plinthLower = markNamedPart(makeMesh(
        'arena_plinth_lower',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW1, L.plinthH1, L.plinthD1, 0.09 * S, 2, smoothVal, 0.96)),
        matDarkStone
    ));
    plinthLower.position.set(0, L.plinthH1 * 0.5, 0);
    plinthGroup.add(plinthLower);

    const plinthUpper = markNamedPart(makeMesh(
        'arena_plinth_upper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW2, L.plinthH2, L.plinthD2, 0.07 * S, 2, smoothVal, 0.95)),
        matStone
    ));
    plinthUpper.position.set(0, L.plinthH1 + L.plinthH2 * 0.5 - 0.015 * S, 0);
    plinthGroup.add(plinthUpper);

    const pedBaseY = L.plinthH1 + L.plinthH2 - 0.025 * S;
    const pedDado = markNamedPart(makeMesh(
        'pedestal_main_dado',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.08 * S, 2, smoothVal, 0.88)),
        matStone
    ));
    pedDado.position.set(0, pedBaseY + L.pedH * 0.5, 0);
    plinthGroup.add(pedDado);

    const pedBaseMolding = makeMesh(
        'pedestal_base_molding',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pedW + 0.24 * S, 0.22 * S, L.pedD + 0.24 * S, 0.05 * S, 2, smoothVal, 0.92)),
        matDarkStone
    );
    pedBaseMolding.position.set(0, pedBaseY + 0.11 * S, 0);
    plinthGroup.add(pedBaseMolding);

    const pedCapCornice = markNamedPart(makeMesh(
        'pedestal_cap_cornice',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pedW + 0.20 * S, 0.24 * S, L.pedD + 0.20 * S, 0.05 * S, 2, smoothVal, 1.06)),
        matDarkStone
    ));
    pedCapCornice.position.set(0, L.pedTopY - 0.10 * S, 0);
    plinthGroup.add(pedCapCornice);

    const pedTrimBand = makeMesh(
        'pedestal_bronze_collar',
        makeRoundedBox(L.pedW * 0.96, 0.09 * S, L.pedD * 0.96, 0.025 * S, 1, 2.5),
        matTrim
    );
    pedTrimBand.position.set(0, L.pedTopY - 0.26 * S, 0);
    plinthGroup.add(pedTrimBand);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, L.pedH * 0.82, 0.30 * S, 0.045 * S, 2, smoothVal, 0.72));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bt = makeMesh(`pedestal_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matDarkStone);
            bt.position.set(sx * (L.pedW * 0.45), pedBaseY + L.pedH * 0.44, sz * (L.pedD * 0.45));
            plinthGroup.add(bt);
        }
    }
    buttressGeo.dispose();

    const nicheY = pedBaseY + L.pedH * 0.50;
    const taperAtNiche = 1 - 0.12 * 0.50;
    const nicheFrontZ = L.pedD * 0.5 * taperAtNiche + 0.05 * S;
    const nicheFront = markNamedPart(makeMesh(
        'pedestal_front_niche',
        makeRecessedPanel(0.92 * S, 0.98 * S, 0.18 * S, 0.11 * S, 0.08 * S, 0.02 * S),
        matDarkStone
    ));
    nicheFront.position.set(0, nicheY, nicheFrontZ);
    plinthGroup.add(nicheFront);

    const nicheBack = makeMesh(
        'pedestal_back_niche',
        makeRecessedPanel(0.86 * S, 0.90 * S, 0.16 * S, 0.10 * S, 0.07 * S, 0.02 * S, { upAxis: '-z' }),
        matDarkStone
    );
    nicheBack.position.set(0, nicheY, -nicheFrontZ);
    plinthGroup.add(nicheBack);

    const crestDecalMat = makeCanvasDecal('mat_arena_crest_plaque', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: '#252A34', primaryColor: pal.trim, accentColor: pal.cloth
        });
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(20, 20, w - 40, h - 40);
        ctx2d.fillStyle = '#EAE4D8';
        ctx2d.font = 'bold 46px serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CORVUS ARENA', w * 0.5, h * 0.84, w - 76);
    }, {
        width: 512, height: 512, roughness: 0.34, metalness: 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.45
    });
    mountSurfaceDecal('pedestal_crest_plaque', nicheFront, crestDecalMat, [0.64 * S, 0.68 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.08 * S, surfaceOffset: 0.008 * S, parent: plinthGroup
    });

    const perchGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.68 * S, {
        wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.2, scaleX: 1.24, scaleY: 0.56, scaleZ: 1.18, seed: 41
    })));
    const perchRock = markNamedPart(makeMesh('statue_perch_rock', perchGeo, matDarkStone));
    perchRock.position.set(0, L.pedTopY + L.perchH * 0.24, 0.02 * S);
    plinthGroup.add(perchRock);
    perchGeo.dispose();

    // ---- 2. Sculpted Hero Crow Statue ----
    const crowGroup = makeGroup('arena_crow_statue_group');
    animGroup.add(crowGroup);

    const torsoPath = [
        [0, L.perchTopY + 0.34 * S, -0.58 * S],
        [0, L.perchTopY + 0.68 * S, -0.26 * S],
        [0, L.perchTopY + 1.08 * S, 0.08 * S],
        [0, L.perchTopY + 1.46 * S, 0.24 * S],
        [0, L.perchTopY + 1.66 * S, 0.26 * S]
    ];
    const torsoStations = [
        { t: 0.0, profile: 'circle', scaleX: 0.16 * S, scaleY: 0.13 * S },
        { t: 0.28, profile: 'circle', scaleX: 0.36 * S, scaleY: 0.34 * S },
        { t: 0.60, profile: 'circle', scaleX: L.crowChestRx, scaleY: L.crowChestRy },
        { t: 0.86, profile: 'circle', scaleX: 0.34 * S, scaleY: 0.36 * S },
        { t: 1.0, profile: 'circle', scaleX: 0.20 * S, scaleY: 0.20 * S }
    ];
    const crowTorsoGeo = bakeConvexEdgeHighlight(makeLoftSurface(torsoPath, torsoStations, {
        tubularSeg: 16, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    }));
    const crowTorso = markNamedPart(makeMesh('crow_torso', crowTorsoGeo, matCrow));
    crowGroup.add(crowTorso);
    crowTorsoGeo.dispose();

    const neckPts = [
        [0, L.perchTopY + 1.48 * S, 0.22 * S],
        [0, L.perchTopY + 1.72 * S, 0.27 * S],
        [0, L.perchTopY + 1.94 * S, 0.25 * S]
    ];
    const crowNeckGeo = makeTaperedTube(neckPts, [L.rNeck * 1.12, L.rNeck * 0.96, L.rNeck * 0.86], 8, 12);
    const crowNeck = markNamedPart(makeMesh('crow_neck', crowNeckGeo, matCrow));
    crowGroup.add(crowNeck);
    crowNeckGeo.dispose();

    // Mantle ruff feathers wrapping upper chest & nape
    const mantleGeo = makeFeatherGeo(0.46 * S, 0.20 * S, 0.045 * S, {
        segL: 4, ringPts: 6, droop: 0.08 * S, tipSharpness: 0.78, style: 'avian_organic'
    });
    for (let mi = 0; mi < 6; mi++) {
        const ang = (mi / 6) * Math.PI * 2;
        const mMesh = makeMesh(`crow_mantle_plume_${mi + 1}`, mantleGeo, mi % 2 === 0 ? matCrow : matDarkStone);
        mMesh.position.set(Math.sin(ang) * 0.26 * S, L.perchTopY + 1.56 * S, 0.22 * S + Math.cos(ang) * 0.26 * S);
        mMesh.rotation.set(0.68, ang, 0);
        crowGroup.add(mMesh);
    }
    mantleGeo.dispose();

    // Sculpted Head Assembly (subtle +7 deg hero turn for sculptural life)
    const headGroup = makeGroup('crow_head_assembly');
    headGroup.position.set(0, L.perchTopY + 2.02 * S, 0.26 * S);
    headGroup.rotation.set(0.05, 0.12, 0);
    crowGroup.add(headGroup);

    const headGeo = bakeConvexEdgeHighlight(makeSmoothBlob(L.rHead, {
        wSeg: 14, hSeg: 10, amp: 0.04, scaleX: 0.92, scaleY: 0.96, scaleZ: 1.18, seed: 19
    }));
    const crowHead = markNamedPart(makeMesh('crow_head', headGeo, matCrow));
    headGroup.add(crowHead);
    headGeo.dispose();

    const upperBeakPts = [
        [0, 0.05 * S, 0.24 * S],
        [0, 0.04 * S, 0.46 * S],
        [0, -0.02 * S, 0.68 * S],
        [0, -0.11 * S, 0.80 * S]
    ];
    const upperBeakGeo = bakeConvexEdgeHighlight(makeTaperedTube(
        upperBeakPts, [0.135 * S, 0.105 * S, 0.062 * S, 0.014 * S], 10, 8,
        { profile: 'd_trim', aspect: 1.25, normalHint: [0, 1, 0] }
    ));
    const upperBeak = markNamedPart(makeMesh('crow_beak_upper', upperBeakGeo, matIron));
    headGroup.add(upperBeak);
    upperBeakGeo.dispose();

    const lowerBeakPts = [
        [0, -0.05 * S, 0.22 * S],
        [0, -0.06 * S, 0.44 * S],
        [0, -0.08 * S, 0.66 * S]
    ];
    const lowerBeakGeo = makeTaperedTube(
        lowerBeakPts, [0.10 * S, 0.072 * S, 0.018 * S], 8, 8,
        { profile: 'round', aspect: 0.85, normalHint: [0, 1, 0] }
    );
    const lowerBeak = makeMesh('crow_beak_lower', lowerBeakGeo, matIron);
    headGroup.add(lowerBeak);
    lowerBeakGeo.dispose();

    const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.065 * S, 0.24 * S, 0.02 * S, 1, 2.4));
    const eyeGeo = new THREE.SphereGeometry(L.rEye, 10, 8);
    for (const sx of [-1, 1]) {
        const brow = makeMesh(`crow_brow_${sx > 0 ? 'l' : 'r'}`, browGeo, matCrow);
        brow.position.set(sx * 0.22 * S, 0.11 * S, 0.14 * S);
        brow.rotation.set(0.22, sx * 0.28, -sx * 0.26);
        headGroup.add(brow);

        const eye = makeMesh(`crow_rune_eye_${sx > 0 ? 'l' : 'r'}`, eyeGeo, matGlow, false);
        eye.position.set(sx * 0.215 * S, 0.04 * S, 0.16 * S);
        headGroup.add(eye);
    }
    browGeo.dispose();
    eyeGeo.dispose();

    // Gothic Bronze Arena Crown on Head
    const crownBandPts = [
        [0, 0.22 * S], [L.rCrown * 0.92, 0.22 * S], [L.rCrown * 1.02, 0.26 * S],
        [L.rCrown * 1.06, 0.34 * S], [L.rCrown * 0.86, 0.34 * S], [0, 0.30 * S]
    ];
    const crownBandGeo = bakeConvexEdgeHighlight(makeLatheProfile(crownBandPts, 10));
    const crownBand = markNamedPart(makeMesh('crow_arena_crown', crownBandGeo, matTrim));
    crownBand.position.set(0, 0.02 * S, -0.02 * S);
    crownBand.rotation.x = -0.10;
    headGroup.add(crownBand);
    crownBandGeo.dispose();

    const spikeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.26 * S, 0.055 * S, 0.012 * S, 1, 2.5, 0.22));
    for (const [si, sa, sh] of [[1, 0, 1.25], [2, 0.85, 0.92], [3, -0.85, 0.92], [4, Math.PI, 0.82]]) {
        const sp = makeMesh(`crow_crown_spire_${si}`, spikeGeo, matTrim);
        sp.scale.set(1, sh, 1);
        sp.position.set(Math.sin(sa) * L.rCrown * 0.86, 0.38 * S + (sh - 1) * 0.10 * S, -0.02 * S + Math.cos(sa) * L.rCrown * 0.86);
        sp.rotation.set(Math.cos(sa) * 0.18, 0, -Math.sin(sa) * 0.18);
        headGroup.add(sp);
    }
    spikeGeo.dispose();

    // ---- 3. Half-Spread Sculpted Gothic Wings (Left & Right) ----
    const primaryFeaGeoL = makeFeatherGeo(1.08 * S * (0.85 + 0.15 * wingSpread), 0.26 * S, 0.048 * S, {
        segL: 5, ringPts: 6, droop: 0.10 * S, curveX: 0.08 * S, side: 'l', tipSharpness: 0.85, style: 'avian_organic'
    });
    const primaryFeaGeoR = makeFeatherGeo(1.08 * S * (0.85 + 0.15 * wingSpread), 0.26 * S, 0.048 * S, {
        segL: 5, ringPts: 6, droop: 0.10 * S, curveX: -0.08 * S, side: 'r', tipSharpness: 0.85, style: 'avian_organic'
    });
    const covertFeaGeoL = makeFeatherGeo(0.62 * S * (0.85 + 0.15 * wingSpread), 0.24 * S, 0.052 * S, {
        segL: 4, ringPts: 6, droop: 0.06 * S, side: 'l', tipSharpness: 0.72, style: 'avian_organic'
    });
    const covertFeaGeoR = makeFeatherGeo(0.62 * S * (0.85 + 0.15 * wingSpread), 0.24 * S, 0.052 * S, {
        segL: 4, ringPts: 6, droop: 0.06 * S, side: 'r', tipSharpness: 0.72, style: 'avian_organic'
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const shoulderPt = [sgn * 0.34 * S, L.crowShoulderY, 0.02 * S];
        const elbowPt = [sgn * (0.34 * S + L.wingArmLen * 0.72), L.crowShoulderY + 0.42 * S * wingSpread, -0.22 * S];
        const tipPt = [sgn * (0.34 * S + L.wingArmLen * 0.72 + L.wingForeLen * 0.76), L.crowShoulderY + 0.84 * S * wingSpread, -0.46 * S];

        const wingArmGeo = bakeConvexEdgeHighlight(makeTaperedTube(
            [shoulderPt, elbowPt, tipPt], [0.145 * S, 0.11 * S, 0.055 * S], 10, 10
        ));
        const wingArm = markNamedPart(makeMesh(`crow_wing_arm_${tag}`, wingArmGeo, matCrow));
        crowGroup.add(wingArm);
        wingArmGeo.dispose();

        // Sculpted bronze wing-shoulder pauldrons
        const wingPauldron = makeMesh(
            `crow_wing_pauldron_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.22 * S, 0.34 * S, 0.05 * S, 2, 2.4, 0.78)),
            matTrim
        );
        wingPauldron.position.set(sgn * 0.44 * S, L.crowShoulderY + 0.10 * S, -0.02 * S);
        wingPauldron.rotation.set(-0.22, sgn * 0.25, sgn * 0.45);
        crowGroup.add(wingPauldron);

        // 5 Fanned Primary & Secondary Flight Feathers
        const pGeo = sgn > 0 ? primaryFeaGeoL : primaryFeaGeoR;
        for (let fi = 0; fi < 5; fi++) {
            const u = fi / 4;
            const px = shoulderPt[0] + (tipPt[0] - shoulderPt[0]) * (0.28 + u * 0.68);
            const py = shoulderPt[1] + (tipPt[1] - shoulderPt[1]) * (0.24 + u * 0.72);
            const pz = shoulderPt[2] + (tipPt[2] - shoulderPt[2]) * (0.26 + u * 0.70) - fi * 0.018 * S;
            const fea = makeMesh(`crow_wing_primary_${tag}_${fi + 1}`, pGeo, matCrow);
            fea.position.set(px, py, pz);
            fea.scale.set(1, 1, 0.78 + u * 0.34);
            fea.rotation.set(0.32 - u * 0.48, Math.PI + sgn * (0.38 + u * 0.42), sgn * (0.25 - u * 0.18));
            crowGroup.add(fea);
        }

        // 4 Layered Upper Covert Feathers
        const cGeo = sgn > 0 ? covertFeaGeoL : covertFeaGeoR;
        for (let ci = 0; ci < 4; ci++) {
            const u = ci / 3;
            const cx = shoulderPt[0] + (tipPt[0] - shoulderPt[0]) * (0.18 + u * 0.62);
            const cy = shoulderPt[1] + (tipPt[1] - shoulderPt[1]) * (0.18 + u * 0.62) + 0.04 * S;
            const cz = shoulderPt[2] + (tipPt[2] - shoulderPt[2]) * (0.18 + u * 0.62) + 0.045 * S - ci * 0.015 * S;
            const cov = makeMesh(`crow_wing_covert_${tag}_${ci + 1}`, cGeo, ci === 1 ? matTrim : matDarkStone);
            cov.position.set(cx, cy, cz);
            cov.rotation.set(0.45 - u * 0.38, Math.PI + sgn * (0.34 + u * 0.36), sgn * 0.22);
            crowGroup.add(cov);
        }
    }
    primaryFeaGeoL.dispose(); primaryFeaGeoR.dispose();
    covertFeaGeoL.dispose(); covertFeaGeoR.dispose();

    // ---- 4. Fanned Tail Plumes (Back 3/4 Silhouette) ----
    const tailFeaGeo = makeFeatherGeo(0.92 * S, 0.24 * S, 0.045 * S, {
        segL: 5, ringPts: 6, droop: 0.12 * S, tipSharpness: 0.82, style: 'avian_organic'
    });
    for (let ti = -2; ti <= 2; ti++) {
        const tf = makeMesh(`crow_tail_feather_${ti + 3}`, tailFeaGeo, Math.abs(ti) === 1 ? matDarkStone : matCrow);
        tf.position.set(ti * 0.07 * S, L.perchTopY + 0.38 * S - Math.abs(ti) * 0.015 * S, -0.52 * S);
        tf.scale.set(1, 1, 1.0 - Math.abs(ti) * 0.08);
        tf.rotation.set(0.62, Math.PI + ti * 0.18, 0);
        crowGroup.add(tf);
    }
    tailFeaGeo.dispose();

    // ---- 5. Legs & Perch-Gripping Talons ----
    const thighGeo = makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 0.88, scaleY: 1.25, scaleZ: 1.05, seed: 7 });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lx = sgn * 0.22 * S;
        const thigh = makeMesh(`crow_thigh_${tag}`, thighGeo, matCrow);
        thigh.position.set(lx, L.perchTopY + 0.44 * S, -0.02 * S);
        crowGroup.add(thigh);

        const tarsusGeo = makeTaperedTube(
            [[lx, L.perchTopY + 0.36 * S, -0.04 * S], [lx, L.perchTopY + 0.14 * S, 0.04 * S], [lx, L.perchTopY - 0.02 * S, 0.08 * S]],
            [0.075 * S, 0.055 * S, 0.052 * S], 6, 8
        );
        const tarsus = markNamedPart(makeMesh(`crow_tarsus_${tag}`, tarsusGeo, matIron));
        crowGroup.add(tarsus);
        tarsusGeo.dispose();

        // 3 Forward Talons + 1 Rear Talon gripping into perch rock
        for (const [ti, dx, dz] of [[1, -0.08 * S, 0.22 * S], [2, 0, 0.26 * S], [3, 0.08 * S, 0.22 * S], [4, 0, -0.18 * S]]) {
            const talonGeo = makeTaperedTube(
                [[lx, L.perchTopY + 0.02 * S, 0.08 * S], [lx + dx * 0.6, L.perchTopY + 0.01 * S, 0.08 * S + dz * 0.6], [lx + dx, L.perchTopY - 0.09 * S, 0.08 * S + dz]],
                [0.032 * S, 0.024 * S, 0.008 * S], 6, 6
            );
            const talon = makeMesh(`crow_talon_${tag}_${ti}`, talonGeo, matIron);
            crowGroup.add(talon);
            talonGeo.dispose();
        }
    }
    thighGeo.dispose();

    // ---- 6. Corner Bollards, Flanking Arena Braziers & Asymmetric Banner ----
    const bollardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.56 * S, 0.24 * S, 0.04 * S, 1, 2.5, 0.86));
    const bolX = L.plinthW2 * 0.42;
    const bolZ = L.plinthD2 * 0.42;
    const bolY = L.plinthH1 + L.plinthH2 + 0.26 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bol = makeMesh(`plinth_bollard_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bollardGeo, matDarkStone);
            bol.position.set(sx * bolX, bolY, sz * bolZ);
            plinthGroup.add(bol);
        }
    }
    bollardGeo.dispose();

    // Side Iron Swag Chains connecting front & back bollards
    for (const sx of [-1, 1]) {
        const chainPts = [
            [sx * bolX, bolY + 0.14 * S, bolZ],
            [sx * bolX, bolY - 0.06 * S, 0],
            [sx * bolX, bolY + 0.14 * S, -bolZ]
        ];
        const chainGeo = makeTaperedTube(chainPts, 0.026 * S, 10, 6);
        plinthGroup.add(makeMesh(`plinth_side_chain_${sx > 0 ? 'l' : 'r'}`, chainGeo, matIron));
        chainGeo.dispose();
    }

    if (hasArenaBraziers) {
        const brazBasePts = [
            [0, 0], [L.rBrazier * 0.92, 0], [L.rBrazier * 0.78, 0.14 * S],
            [L.rBrazier * 0.46, 0.26 * S], [L.rBrazier * 0.38, 0.62 * S],
            [L.rBrazier * 0.88, 0.76 * S], [L.rBrazier * 0.96, 0.92 * S],
            [L.rBrazier * 0.74, 0.92 * S], [L.rBrazier * 0.62, 0.78 * S], [0, 0.74 * S]
        ];
        const brazGeo = bakeConvexEdgeHighlight(makeLatheProfile(brazBasePts, 10));
        const emberGeo = makeSmoothBlob(L.rBrazier * 0.56, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.0, scaleY: 0.48, scaleZ: 1.0, seed: 31 });
        const flameGeo = makeSmoothBlob(L.rBrazier * 0.36, { wSeg: 8, hSeg: 8, amp: 0.18, scaleX: 0.78, scaleY: 1.65, scaleZ: 0.78, seed: 53 });

        for (const [tag, xRatio] of [['l', 0.74], ['r', -0.74]]) {
            const bGroup = makeGroup(`arena_brazier_${tag}`);
            const bMesh = markNamedPart(makeMesh(`arena_brazier_bowl_${tag}`, brazGeo, matIron));
            bGroup.add(bMesh);
            const ember = makeMesh(`arena_brazier_ember_${tag}`, emberGeo, matGlow, false);
            ember.position.set(0, 0.82 * S, 0);
            bGroup.add(ember);
            const flame = makeMesh(`arena_brazier_flame_${tag}`, flameGeo, matGlow, false);
            flame.position.set(0, 1.02 * S, 0);
            bGroup.add(flame);
            placeOnPlinth(bGroup, plinthUpper, { xRatio, zRatio: 0.66, margin: 0.14 * S, embed: 0.02 * S });
            plinthGroup.add(bGroup);
        }
        brazGeo.dispose(); emberGeo.dispose(); flameGeo.dispose();

        // Hero Asymmetric Tattered Arena Banner on Back-Left Plinth
        const banX = L.plinthW2 * 0.36;
        const banZ = -L.plinthD2 * 0.34;
        const banBaseY = L.plinthH1 + L.plinthH2 - 0.02 * S;
        const banH = L.pedH + 1.45 * S;
        makeStrutBetween('arena_banner_pole', [banX, banBaseY, banZ], [banX, banBaseY + banH, banZ], 0.042 * S, matIron, { parent: plinthGroup, embed: 0.02 * S });
        makeStrutBetween('arena_banner_crossbar', [banX - 0.36 * S, banBaseY + banH - 0.22 * S, banZ], [banX + 0.36 * S, banBaseY + banH - 0.22 * S, banZ], 0.026 * S, matTrim, { parent: plinthGroup, embed: 0.01 * S });

        const finialGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.28 * S, 0.11 * S, 0.02 * S, 1, 2.5, 0.20));
        const finial = makeMesh('arena_banner_finial', finialGeo, matTrim);
        finial.position.set(banX, banBaseY + banH + 0.10 * S, banZ);
        plinthGroup.add(finial);
        finialGeo.dispose();

        const clothGeo = makeSubdividedSheet(0.62 * S, 1.48 * S, 0.024 * S, {
            segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.68,
            curveZ: 0.10 * S, pleatAmp: 0.028 * S, pleatCount: 3, centered: false
        });
        const bannerCloth = markNamedPart(makeMesh('arena_banner_cloth', clothGeo, matCloth));
        bannerCloth.position.set(banX, banBaseY + banH - 0.24 * S, banZ + 0.03 * S);
        bannerCloth.rotation.y = 0.28;
        plinthGroup.add(bannerCloth);
        clothGeo.dispose();
    }

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthH1 + L.plinthH2, L.plinthD1 * 0.5 + 0.16 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('roof_mount', animGroup, [0, L.perchTopY + 2.55 * S, 0.24 * S], [0, 0, 0], {
        accepts: ['vfx_status', 'prop_small']
    });

    addAutoCollider(plinthGroup, { name: 'col_statue_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(crowGroup, { name: 'col_statue_crow', type: 'box', parentNode: animGroup, layer: 'architecture' });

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