// Asset: domed_brass_spice_bazaar | Pack: arabian_bazaar | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi battered sandstone spice bazaar with glazed mosaic onion dome, helical brass lattice, recessed horseshoe portal, and asymmetric corner minaret & spice stall.
// Rig: static_diorama (bottom-only), 5-tier PBR roughness ladder, localized warm lantern nightMode, 3 bounded building sockets.

export const meta = {
    id: 'domed_brass_spice_bazaar',
    name: 'Domed Brass-Lattice Spice Bazaar',
    pack: 'arabian_bazaar',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'bazaar', 'spice_market', 'arabian', 'dome', 'brass_lattice', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'saffron_ochre', options: ['saffron_ochre', 'cobalt_oasis', 'crimson_caravan'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.8, min: 4.2, max: 5.4, step: 0.3 },
        domeHeightRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasMinaretAndStall: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Saffron Brass Bazaar',
            values: { colorway: 'saffron_ochre', accentColor: '', footprintWidth: 4.8, domeHeightRatio: 1.0, hasMinaretAndStall: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Spice Kiosk',
            values: { colorway: 'saffron_ochre', accentColor: '', footprintWidth: 4.2, domeHeightRatio: 0.85, hasMinaretAndStall: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Cobalt Souk',
            values: { colorway: 'cobalt_oasis', accentColor: '', footprintWidth: 5.4, domeHeightRatio: 1.2, hasMinaretAndStall: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Lantern-Lit Night Souk',
            values: { colorway: 'crimson_caravan', accentColor: '#FF9E2C', footprintWidth: 4.8, domeHeightRatio: 1.05, hasMinaretAndStall: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Twin-Cupola Oasis Pavilion',
            values: { colorway: 'cobalt_oasis', accentColor: '#00E5FF', footprintWidth: 5.1, domeHeightRatio: 1.15, hasMinaretAndStall: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['arabian_spice_cart', 'brass_genie_lamp', 'oasis_palm_cluster', 'caravan_merchant_tent'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeSmoothBlob, makeSubdividedSheet, makeStrutBetween,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['saffron_ochre', 'cobalt_oasis', 'crimson_caravan'], 'saffron_ochre');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.2, 5.4, 4.8);
    const domeHeightRatio = clamp(options.domeHeightRatio, 0.85, 1.2, 1.0);
    const hasMinaretAndStall = options.hasMinaretAndStall !== undefined ? Boolean(options.hasMinaretAndStall) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, domeHeightRatio, hasMinaretAndStall, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        saffron_ochre: {
            sandstone: '#E4C696', trim: '#F4E5C9', stone: '#B99C74',
            mosaic: '#1D7C86', awning: '#C8452E', brass: '#D6A44B', glow: '#FF9E2C'
        },
        cobalt_oasis: {
            sandstone: '#E9D4B2', trim: '#F6ECDA', stone: '#AC9678',
            mosaic: '#255B9E', awning: '#D98829', brass: '#DCAD52', glow: '#FFB84D'
        },
        crimson_caravan: {
            sandstone: '#DFBC8E', trim: '#F2DFC2', stone: '#A68868',
            mosaic: '#8E2D3C', awning: '#2A7868', brass: '#CFA048', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.saffron_ochre;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallW = footprintWidth * S;
    const wallD = Math.max(3.6, footprintWidth * 0.78) * S;
    const wallH = 2.65 * S;
    const plinthH = 0.24 * S;
    const stepPlinthH = 0.10 * S;
    const wallBaseY = plinthH + stepPlinthH - 0.02 * S;
    const roofDeckY = wallBaseY + wallH - 0.04 * S;
    const rDrum = Math.min(wallW, wallD) * 0.34;
    const drumH = 0.68 * S;
    const domeBaseY = roofDeckY + drumH - 0.03 * S;
    const rDome = rDrum * 1.06;
    const domeH = 2.05 * domeHeightRatio * S;
    const domeApexY = domeBaseY + domeH;

    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.25) * S,
        plinthD: wallD + 1.45 * S,
        plinthH,
        stepPlinthH,
        wallW,
        wallH,
        wallD,
        wallTaper: 0.88,
        wallBaseY,
        roofDeckY,
        rDrum,
        drumH,
        domeBaseY,
        rDome,
        domeH,
        domeApexY,
        hasMinaretAndStall
    });

    const matSandstone = makeMat('mat_bazaar_sandstone', 'primary_surface', {
        color: pal.sandstone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matStone = makeMat('mat_bazaar_plinth_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_bazaar_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.82, metalness: 0.03, microKind: 'stone'
    });
    const matMosaic = makeMat('mat_bazaar_mosaic', 'secondary_trim', {
        color: pal.mosaic, roughness: 0.34, metalness: 0.08, clearcoat: 0.35, clearcoatRoughness: 0.22, microKind: 'roof_tiles'
    });
    const matBrass = makeMat('mat_bazaar_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matTimber = makeMat('mat_bazaar_timber', 'wood_natural', {
        color: '#6E4726', roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matAwning = makeMat('mat_bazaar_awning', 'cloth_accent', {
        color: pal.awning, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matTerracotta = makeMat('mat_bazaar_terracotta', 'primary_surface', {
        color: '#B85B3A', roughness: 0.84, metalness: 0.02, microKind: 'stone'
    });
    const matSpiceSaffron = makeMat('mat_bazaar_spice_saffron', 'cloth_accent', {
        color: '#E89B1E', roughness: 0.90, metalness: 0.01
    });
    const matSpicePaprika = makeMat('mat_bazaar_spice_paprika', 'cloth_accent', {
        color: '#C63A24', roughness: 0.90, metalness: 0.01
    });
    const matSpiceTurmeric = makeMat('mat_bazaar_spice_turmeric', 'cloth_accent', {
        color: '#DFB62A', roughness: 0.90, metalness: 0.01
    });
    const matGlow = makeMat('mat_bazaar_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.saffron_ochre;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bazaar_sandstone) matByName.mat_bazaar_sandstone.color.set(p.sandstone);
        if (matByName.mat_bazaar_plinth_stone) matByName.mat_bazaar_plinth_stone.color.set(p.stone);
        if (matByName.mat_bazaar_trim) matByName.mat_bazaar_trim.color.set(p.trim);
        if (matByName.mat_bazaar_mosaic) matByName.mat_bazaar_mosaic.color.set(p.mosaic);
        if (matByName.mat_bazaar_awning) matByName.mat_bazaar_awning.color.set(p.awning);
        if (matByName.mat_bazaar_brass) matByName.mat_bazaar_brass.color.set(p.brass);
        if (matByName.mat_bazaar_lantern_glow) {
            matByName.mat_bazaar_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_bazaar_lantern_glow, g, 0.22);
            setNightEmissive(matByName.mat_bazaar_lantern_glow, g, 1.45);
        }
    });

    // ---- 1. Stepped Plinth & Battered Sandstone Hall ----
    const plinth = markNamedPart(makeMesh('bazaar_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthStep = makeMesh('bazaar_plinth_step', makeRoundedBox(L.plinthW - 0.34 * S, L.stepPlinthH, L.plinthD - 0.34 * S, 0.05 * S, 2, 2.45), matTrim);
    plinthStep.position.set(0, L.plinthH + L.stepPlinthH * 0.5 - 0.01 * S, 0);
    animGroup.add(plinthStep);

    const wallMesh = markNamedPart(makeMesh('bazaar_hall_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.08 * S, 2, 2.45, L.wallTaper), matSandstone));
    wallMesh.position.set(0, L.wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    const dadoMesh = makeMesh('bazaar_stone_dado', makeRoundedBox(L.wallW + 0.10 * S, 0.54 * S, L.wallD + 0.10 * S, 0.05 * S, 2, 2.5, 0.96), matStone);
    dadoMesh.position.set(0, L.wallBaseY + 0.27 * S, 0);
    animGroup.add(dadoMesh);

    const pierGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, L.wallH + 0.14 * S, 0.36 * S, 0.05 * S, 2, 2.5, 0.90));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pier = makeMesh(`bazaar_corner_pier_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pierGeo, matTrim);
            pier.position.set(sx * (L.wallW * 0.46), L.wallBaseY + (L.wallH + 0.14 * S) * 0.5, sz * (L.wallD * 0.46));
            animGroup.add(pier);
        }
    }
    pierGeo.dispose();

    const parapetW = L.wallW * L.wallTaper + 0.24 * S;
    const parapetD = L.wallD * L.wallTaper + 0.24 * S;
    const parapetRim = markNamedPart(makeMesh('bazaar_parapet_cornice', bakeConvexEdgeHighlight(makeRoundedBox(parapetW, 0.22 * S, parapetD, 0.04 * S, 2, 2.45)), matTrim));
    parapetRim.position.set(0, L.roofDeckY + 0.08 * S, 0);
    animGroup.add(parapetRim);

    const brassFrieze = makeMesh('bazaar_parapet_brass_band', makeRoundedBox(parapetW + 0.04 * S, 0.07 * S, parapetD + 0.04 * S, 0.02 * S, 1, 2.6), matBrass);
    brassFrieze.position.set(0, L.roofDeckY + 0.04 * S, 0);
    animGroup.add(brassFrieze);

    const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.28 * S, 0.16 * S, 0.04 * S, 1, 2.4, 0.72));
    for (let i = 0; i < 6; i++) {
        const mx = -parapetW * 0.40 + (i / 5) * parapetW * 0.80;
        for (const sz of [-1, 1]) {
            const m = makeMesh(`bazaar_merlon_${sz > 0 ? 'f' : 'b'}_${i + 1}`, merlonGeo, matTrim);
            m.position.set(mx, L.roofDeckY + 0.28 * S, sz * (parapetD * 0.5 - 0.10 * S));
            animGroup.add(m);
        }
    }
    for (let i = 0; i < 4; i++) {
        const mz = -parapetD * 0.34 + (i / 3) * parapetD * 0.68;
        for (const sx of [-1, 1]) {
            const m = makeMesh(`bazaar_merlon_${sx > 0 ? 'l' : 'r'}_${i + 1}`, merlonGeo, matTrim);
            m.position.set(sx * (parapetW * 0.5 - 0.10 * S), L.roofDeckY + 0.28 * S, mz);
            m.rotation.y = Math.PI * 0.5;
            animGroup.add(m);
        }
    }
    merlonGeo.dispose();

    // ---- 2. Octagonal Mosaic Drum & Hero Brass-Lattice Onion Dome ----
    const drumProfile = [
        [0, 0],
        [L.rDrum * 1.08, 0],
        [L.rDrum * 1.04, L.drumH * 0.18],
        [L.rDrum * 0.98, L.drumH * 0.84],
        [L.rDrum * 1.07, L.drumH * 0.92],
        [L.rDrum * 1.07, L.drumH],
        [0, L.drumH]
    ];
    const drumMesh = markNamedPart(makeMesh('bazaar_octagonal_drum', makeLatheProfile(drumProfile, 8, null, 28), matTrim));
    drumMesh.position.set(0, L.roofDeckY + 0.12 * S, 0);
    animGroup.add(drumMesh);

    const drumCollar = makeMesh('bazaar_drum_brass_collar', makeLatheProfile([
        [0, 0],
        [L.rDrum * 1.11, 0],
        [L.rDrum * 1.13, 0.05 * S],
        [L.rDrum * 1.11, 0.11 * S],
        [0, 0.11 * S]
    ], 16, null, 35), matBrass);
    drumCollar.position.set(0, L.domeBaseY - 0.05 * S, 0);
    animGroup.add(drumCollar);

    const evalDomeRadius = (u) => {
        if (u <= 0.0) return L.rDome * 0.94;
        if (u >= 1.0) return 0.0;
        if (u < 0.24) {
            const k = u / 0.24;
            return L.rDome * (0.94 + 0.10 * Math.sin(k * Math.PI * 0.5));
        }
        const k = (u - 0.24) / 0.76;
        return L.rDome * 1.04 * Math.pow(Math.cos(k * Math.PI * 0.5), 0.78) * (1 - 0.12 * k * k);
    };

    const domePairs = [[0, 0]];
    const domeSteps = 16;
    for (let i = 0; i <= domeSteps; i++) {
        const u = i / domeSteps;
        domePairs.push([Math.max(0, evalDomeRadius(u)), u * L.domeH]);
    }
    const domeMesh = markNamedPart(makeMesh('bazaar_main_onion_dome', makeLatheProfile(domePairs, 18, null, 45), matMosaic));
    domeMesh.position.set(0, L.domeBaseY, 0);
    animGroup.add(domeMesh);

    // Signature Helical Brass-Lattice Cage hugging the exact onion dome profile
    for (let k = 0; k < 4; k++) {
        const startDeg = k * 90;
        const cwGeo = wrapRibbonOnSurface(
            (y, t) => evalDomeRadius(0.05 + t * 0.85),
            L.domeBaseY + L.domeH * 0.05,
            L.domeBaseY + L.domeH * 0.90,
            { turns: 0.34, samples: 14, thickness: 0.045 * S, width: 0.055 * S, embed: 0.016 * S, startDeg, profile: 'strap' }
        );
        const ccwGeo = wrapRibbonOnSurface(
            (y, t) => evalDomeRadius(0.05 + t * 0.85),
            L.domeBaseY + L.domeH * 0.05,
            L.domeBaseY + L.domeH * 0.90,
            { turns: -0.34, samples: 14, thickness: 0.045 * S, width: 0.055 * S, embed: 0.016 * S, startDeg: startDeg + 45, profile: 'strap' }
        );
        animGroup.add(
            makeMesh(`bazaar_dome_lattice_cw_${k + 1}`, cwGeo, matBrass),
            makeMesh(`bazaar_dome_lattice_ccw_${k + 1}`, ccwGeo, matBrass)
        );
    }

    for (const [bi, uBand] of [[1, 0.28], [2, 0.62]]) {
        const rBand = evalDomeRadius(uBand) + 0.018 * S;
        const bandMesh = makeMesh(`bazaar_dome_brass_ring_${bi}`, makeLatheProfile([
            [rBand - 0.03 * S, -0.025 * S],
            [rBand + 0.025 * S, -0.022 * S],
            [rBand + 0.03 * S, 0],
            [rBand + 0.025 * S, 0.022 * S],
            [rBand - 0.03 * S, 0.025 * S]
        ], 18, null, 35), matBrass);
        bandMesh.position.set(0, L.domeBaseY + uBand * L.domeH, 0);
        animGroup.add(bandMesh);
    }

    // Turned Brass Finial & Crescent Spire
    const finialGeo = makeLatheProfile([
        [0, 0],
        [0.18 * S, 0.02 * S],
        [0.09 * S, 0.14 * S],
        [0.16 * S, 0.26 * S],
        [0.06 * S, 0.36 * S],
        [0.11 * S, 0.46 * S],
        [0.04 * S, 0.56 * S],
        [0.018 * S, 0.74 * S],
        [0, 0.78 * S]
    ], 12, null, 35);
    const finialMesh = markNamedPart(makeMesh('bazaar_dome_finial', finialGeo, matBrass));
    finialMesh.position.set(0, L.domeApexY - 0.06 * S, 0);
    animGroup.add(finialMesh);

    const crescentPts = [
        [-0.14 * S, 0.64 * S], [-0.18 * S, 0.52 * S], [-0.11 * S, 0.42 * S],
        [0.0, 0.39 * S], [0.11 * S, 0.42 * S], [0.18 * S, 0.52 * S], [0.14 * S, 0.64 * S],
        [0.10 * S, 0.54 * S], [0.0, 0.48 * S], [-0.10 * S, 0.54 * S]
    ];
    const crescentMesh = makeMesh('bazaar_finial_crescent', makeBeveledExtrude(crescentPts, 0.045 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.01 * S }), matBrass);
    crescentMesh.position.set(0, L.domeApexY + 0.08 * S, 0);
    animGroup.add(crescentMesh);

    // ---- 3. Front Horseshoe Portal, Recessed Arch & 512px Civilization Motif ----
    const portalCenterY = L.wallBaseY + 1.04 * S;
    const taperAtPortalBot = 1 - (1 - L.wallTaper) * (0.04 * S / L.wallH);
    const frontWallZ = L.wallD * 0.5 * taperAtPortalBot;
    const portalFrame = markNamedPart(makeMesh('bazaar_front_portal', makeRecessedPanel(1.54 * S, 2.04 * S, 0.32 * S, 0.16 * S, 0.18 * S, 0.025 * S), matTrim));
    portalFrame.position.set(0, portalCenterY, frontWallZ + 0.10 * S);
    animGroup.add(portalFrame);

    const portalDoor = makeMesh('bazaar_portal_doors', makeRoundedBox(1.14 * S, 1.38 * S, 0.08 * S, 0.02 * S, 1, 2.6), matTimber);
    portalDoor.position.set(0, L.wallBaseY + 0.72 * S, frontWallZ + 0.12 * S);
    animGroup.add(portalDoor);

    const transomGlow = makeMesh('bazaar_portal_transom', makeRoundedBox(1.12 * S, 0.44 * S, 0.06 * S, 0.02 * S, 1, 2.6), matGlow, false);
    transomGlow.position.set(0, L.wallBaseY + 1.66 * S, frontWallZ + 0.13 * S);
    animGroup.add(transomGlow);

    const archBrowPts = [
        [-0.86 * S, 0], [-0.86 * S, 0.24 * S], [-0.46 * S, 0.52 * S],
        [0, 0.68 * S], [0.46 * S, 0.52 * S], [0.86 * S, 0.24 * S], [0.86 * S, 0]
    ];
    const archBrow = makeMesh('bazaar_portal_arch_crown', makeBeveledExtrude(archBrowPts, 0.26 * S, 0.03 * S, { axis: 'z', cornerRadius: 0.02 * S }), matMosaic);
    archBrow.position.set(0, L.wallBaseY + 1.98 * S, frontWallZ + 0.12 * S);
    animGroup.add(archBrow);

    const colGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.11 * S, 0.14 * S], [0.075 * S, 0.20 * S],
        [0.07 * S, 1.72 * S], [0.115 * S, 1.84 * S], [0.12 * S, 1.96 * S], [0, 1.96 * S]
    ], 10, null, 35);
    for (const sgn of [-1, 1]) {
        const col = makeMesh(`bazaar_portal_column_${sgn > 0 ? 'l' : 'r'}`, colGeo, matBrass);
        col.position.set(sgn * 0.76 * S, L.wallBaseY + 0.02 * S, frontWallZ + 0.24 * S);
        animGroup.add(col);
    }
    colGeo.dispose();

    const sunburstMat = makeCanvasDecal('mat_bazaar_sunburst_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
            bgColor: pal.mosaic, primaryColor: '#F4C95D', accentColor: pal.trim
        });
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.22, clipCircle: true });
    mountSurfaceDecal('bazaar_portal_medallion', archBrow, sunburstMat, [0.42 * S, 0.42 * S], {
        face: '+z', shape: 'circle', offsetUV: [0, 0.02 * S], surfaceOffset: 0.015 * S, parent: animGroup
    });

    // ---- 4. Mashrabiya Lattice Windows (Sides & Rear) + Back Terrace Detail ----
    const winY = L.wallBaseY + 1.56 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - L.wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);

    const winFrameGeo = makeRecessedPanel(0.86 * S, 0.96 * S, 0.20 * S, 0.09 * S, 0.10 * S, 0.018 * S);
    const winGlassGeo = makeRoundedBox(0.64 * S, 0.74 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const barVGeo = makeRoundedBox(0.04 * S, 0.74 * S, 0.03 * S, 0.008 * S, 1, 2.6);
    const barHGeo = makeRoundedBox(0.64 * S, 0.04 * S, 0.03 * S, 0.008 * S, 1, 2.6);

    const windowSpecs = [
        [1, L.wallW * 0.5 * taperAtWin + 0.04 * S, 0, Math.PI * 0.5, -slopeX],
        [2, -(L.wallW * 0.5 * taperAtWin + 0.04 * S), 0, -Math.PI * 0.5, -slopeX],
        [3, -0.75 * S, -(L.wallD * 0.5 * taperAtWin + 0.04 * S), Math.PI, -slopeZ],
        [4, 0.75 * S, -(L.wallD * 0.5 * taperAtWin + 0.04 * S), Math.PI, -slopeZ]
    ];
    for (const [wi, wx, wz, ry, tilt] of windowSpecs) {
        const wf = makeMesh(`bazaar_win_frame_${wi}`, winFrameGeo, matTrim);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`bazaar_win_glow_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, winY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const bv = makeMesh(`bazaar_win_mullion_v_${wi}`, barVGeo, matBrass);
        bv.position.set(wx + Math.sin(ry) * 0.055 * S, winY, wz + Math.cos(ry) * 0.055 * S);
        bv.rotation.set(0, ry, 0);
        bv.rotateX(tilt);
        const bh = makeMesh(`bazaar_win_mullion_h_${wi}`, barHGeo, matBrass);
        bh.position.set(wx + Math.sin(ry) * 0.068 * S, winY, wz + Math.cos(ry) * 0.068 * S);
        bh.rotation.set(0, ry, 0);
        bh.rotateX(tilt);
        animGroup.add(wf, wg, bv, bh);
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    barVGeo.dispose();
    barHGeo.dispose();

    // Rear loading crates & woven spice sacks (Back-3/4 storytelling, clamped inside plinth)
    const rearCrateZ = -(L.wallD * 0.5 + 0.34 * S);
    const crate1 = makeMesh('bazaar_rear_spice_crate', makeRoundedBox(0.62 * S, 0.44 * S, 0.48 * S, 0.04 * S, 1, 2.5), matTimber);
    crate1.position.set(0.85 * S, L.plinthH + L.stepPlinthH + 0.20 * S, rearCrateZ);
    crate1.rotation.y = (rand() - 0.5) * 0.14;
    const sack1 = makeMesh('bazaar_rear_spice_sack_1', makeSmoothBlob(0.26 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.0, scaleY: 1.25, scaleZ: 0.92 }), matAwning);
    sack1.position.set(0.24 * S, L.plinthH + L.stepPlinthH + 0.24 * S, rearCrateZ - 0.02 * S);
    const sack2 = makeMesh('bazaar_rear_spice_sack_2', makeSmoothBlob(0.22 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.05, scaleY: 1.15, scaleZ: 0.95 }), matTrim);
    sack2.position.set(-0.18 * S, L.plinthH + L.stepPlinthH + 0.20 * S, rearCrateZ + 0.04 * S);
    animGroup.add(crate1, sack1, sack2);

    // ---- 5. Front Amphorae Cluster (Clamped Strictly Inside Plinth) ----
    const jarGeo = makeLatheProfile([
        [0, 0], [0.12 * S, 0], [0.22 * S, 0.20 * S], [0.24 * S, 0.42 * S],
        [0.14 * S, 0.58 * S], [0.10 * S, 0.68 * S], [0.15 * S, 0.74 * S], [0.09 * S, 0.74 * S], [0, 0.68 * S]
    ], 12, null, 35);
    const jarBaseY = L.plinthH + L.stepPlinthH - 0.02 * S;
    const jar1 = makeMesh('bazaar_amphora_large', jarGeo, matTerracotta);
    jar1.position.set(-L.wallW * 0.36, jarBaseY, L.wallD * 0.5 + 0.28 * S);
    const jar2 = makeMesh('bazaar_amphora_small', jarGeo, matMosaic);
    jar2.position.set(-L.wallW * 0.36 - 0.36 * S, jarBaseY, L.wallD * 0.5 + 0.16 * S);
    jar2.scale.set(0.76, 0.78, 0.76);
    animGroup.add(jar1, jar2);
    jarGeo.dispose();

    // ---- 6. Structure Knob: Hero Asymmetric Corner Minaret + Cantilevered Spice Stall ----
    if (L.hasMinaretAndStall) {
        const minX = -(L.wallW * 0.44);
        const minZ = -(L.wallD * 0.42);
        const minShaftH = L.wallH + 1.45 * S;
        const rMinaret = 0.44 * S;

        const minShaft = markNamedPart(makeMesh('bazaar_corner_minaret', makeLatheProfile([
            [0, 0], [rMinaret * 1.16, 0], [rMinaret * 1.06, minShaftH * 0.35],
            [rMinaret * 0.92, minShaftH], [0, minShaftH]
        ], 8, null, 28), matSandstone));
        minShaft.position.set(minX, L.wallBaseY, minZ);
        animGroup.add(minShaft);

        const galleryY = L.wallBaseY + minShaftH;
        const galleryDeck = makeMesh('bazaar_minaret_balcony', makeLatheProfile([
            [0, 0], [rMinaret * 0.94, 0], [rMinaret * 1.32, 0.14 * S],
            [rMinaret * 1.34, 0.30 * S], [rMinaret * 1.18, 0.30 * S], [0, 0.22 * S]
        ], 8, null, 30), matBrass);
        galleryDeck.position.set(minX, galleryY - 0.06 * S, minZ);
        animGroup.add(galleryDeck);

        const lanternBaseY = galleryY + 0.22 * S;
        const lanternH = 0.62 * S;
        const lanternCore = makeMesh('bazaar_minaret_lantern_glow', makeLatheProfile([
            [0, 0], [rMinaret * 0.52, 0], [rMinaret * 0.56, lanternH * 0.5],
            [rMinaret * 0.48, lanternH], [0, lanternH]
        ], 8, null, 35), matGlow, false);
        lanternCore.position.set(minX, lanternBaseY, minZ);
        animGroup.add(lanternCore);

        for (let c = 0; c < 4; c++) {
            const ang = (c * Math.PI * 0.5) + Math.PI * 0.25;
            const cx = minX + Math.cos(ang) * rMinaret * 0.78;
            const cz = minZ + Math.sin(ang) * rMinaret * 0.78;
            makeStrutBetween(`bazaar_minaret_pillar_${c + 1}`, [cx, lanternBaseY, cz], [cx, lanternBaseY + lanternH + 0.04 * S, cz], 0.036 * S, matBrass, { parent: animGroup, embed: 0.03 * S });
        }

        const minCupola = makeMesh('bazaar_minaret_cupola', makeLatheProfile([
            [0, 0], [rMinaret * 0.96, 0], [rMinaret * 0.90, 0.22 * S],
            [rMinaret * 0.54, 0.58 * S], [0.06 * S, 0.86 * S], [0.02 * S, 1.12 * S], [0, 1.16 * S]
        ], 12, null, 40), matMosaic);
        minCupola.position.set(minX, lanternBaseY + lanternH - 0.02 * S, minZ);
        animGroup.add(minCupola);

        // Front-Left Cantilevered Spice Market Stall & Awning (+X, +Z)
        const stallX = L.wallW * 0.34;
        const stallZ = L.wallD * 0.5 + 0.36 * S;
        const awningGeo = makeSubdividedSheet(1.56 * S, 0.94 * S, 0.045 * S, {
            segX: 10, segY: 4, pleatAmp: 0.026 * S, pleatCount: 5, centered: true
        });
        const awningMesh = markNamedPart(makeMesh('bazaar_spice_stall_awning', awningGeo, matAwning));
        awningMesh.position.set(stallX, L.wallBaseY + 1.92 * S, stallZ);
        awningMesh.rotation.x = -Math.PI * 0.5 + 0.32;
        animGroup.add(awningMesh);

        const awningBeam = makeMesh('bazaar_awning_brass_bar', makeRoundedBox(1.62 * S, 0.06 * S, 0.06 * S, 0.015 * S, 1, 2.5), matBrass);
        awningBeam.position.set(stallX, L.wallBaseY + 1.76 * S, stallZ + 0.42 * S);
        animGroup.add(awningBeam);

        for (const sgn of [-1, 1]) {
            const bx = stallX + sgn * 0.68 * S;
            makeStrutBetween(`bazaar_awning_brace_${sgn > 0 ? 'l' : 'r'}`, [bx, L.wallBaseY + 1.38 * S, L.wallD * 0.48], [bx, L.wallBaseY + 1.76 * S, stallZ + 0.42 * S], 0.032 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
        }

        const counterW = 1.36 * S;
        const counterH = 0.66 * S;
        const counterD = 0.52 * S;
        const counterY = L.plinthH + L.stepPlinthH + counterH * 0.5 - 0.02 * S;
        const stallCounter = markNamedPart(makeMesh('bazaar_spice_counter', makeRoundedBox(counterW, counterH, counterD, 0.04 * S, 2, 2.45), matTimber));
        stallCounter.position.set(stallX, counterY, stallZ - 0.04 * S);
        animGroup.add(stallCounter);

        const counterTopY = L.plinthH + L.stepPlinthH + counterH - 0.03 * S;
        const bowlGeo = makeLatheProfile([
            [0, 0], [0.11 * S, 0], [0.18 * S, 0.12 * S], [0.19 * S, 0.19 * S], [0.16 * S, 0.19 * S], [0, 0.11 * S]
        ], 12, null, 35);
        const moundGeo = makeSmoothBlob(0.15 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.0, scaleY: 0.68, scaleZ: 1.0 });
        for (const [si, dx, spiceMat] of [
            [1, -0.40 * S, matSpiceSaffron],
            [2, 0.0, matSpicePaprika],
            [3, 0.40 * S, matSpiceTurmeric]
        ]) {
            const bowl = makeMesh(`bazaar_spice_bowl_${si}`, bowlGeo, matTerracotta);
            bowl.position.set(stallX + dx, counterTopY, stallZ - 0.04 * S);
            const mound = makeMesh(`bazaar_spice_mound_${si}`, moundGeo, spiceMat);
            mound.position.set(stallX + dx, counterTopY + 0.16 * S, stallZ - 0.04 * S);
            animGroup.add(bowl, mound);
        }
        bowlGeo.dispose();
        moundGeo.dispose();

        // Hanging Brass Bazaar Sign bridged with twin chains
        const signX = -(L.wallW * 0.34);
        const signZ = L.wallD * 0.5 + 0.36 * S;
        makeStrutBetween('bazaar_sign_arm', [signX, L.wallBaseY + 2.18 * S, L.wallD * 0.46], [signX, L.wallBaseY + 2.18 * S, signZ + 0.36 * S], 0.032 * S, matBrass, { parent: animGroup, embed: 0.03 * S });
        const signPlaque = markNamedPart(makeMesh('bazaar_hanging_sign', makeRoundedBox(0.10 * S, 0.46 * S, 0.58 * S, 0.025 * S, 2, 2.5), matBrass));
        signPlaque.position.set(signX, L.wallBaseY + 1.74 * S, signZ + 0.12 * S);
        animGroup.add(signPlaque);
        for (const dz of [-0.16 * S, 0.16 * S]) {
            makeStrutBetween(`bazaar_sign_chain_${dz > 0 ? 'f' : 'b'}`, [signX, L.wallBaseY + 2.18 * S, signZ + 0.12 * S + dz], [signX, L.wallBaseY + 1.96 * S, signZ + 0.12 * S + dz], 0.012 * S, matBrass, { parent: animGroup, embed: 0.015 * S });
        }
    } else {
        // Alternate Twin Corner Cupolas when Minaret & Stall are toggled off
        const miniCupolaGeo = makeLatheProfile([
            [0, 0], [0.42 * S, 0], [0.44 * S, 0.20 * S], [0.28 * S, 0.52 * S], [0.05 * S, 0.72 * S], [0, 0.76 * S]
        ], 12, null, 40);
        for (const sx of [-1, 1]) {
            const cup = makeMesh(`bazaar_corner_cupola_${sx > 0 ? 'l' : 'r'}`, miniCupolaGeo, matMosaic);
            cup.position.set(sx * (parapetW * 0.36), L.roofDeckY + 0.16 * S, -(parapetD * 0.34));
            animGroup.add(cup);
        }
        miniCupolaGeo.dispose();
    }

    // ---- 7. Standard Building Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthH + L.stepPlinthH, L.wallD * 0.5 + 0.36 * S], [0, 0, 0], {
        accepts: ['character_npc', 'prop_small']
    });
    addSocket('roof_mount', animGroup, [0, L.domeApexY + 0.72 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('wall_mount', animGroup, [-L.wallW * 0.34, L.wallBaseY + 1.56 * S, frontWallZ + 0.10 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(wallMesh, { name: 'col_bazaar_hall', type: 'box', parentNode: animGroup, pad: 0.08 * S, layer: 'architecture' });
    addCollider({
        name: 'col_bazaar_dome',
        type: 'sphere',
        parentNode: animGroup,
        center: [0, L.domeBaseY + L.domeH * 0.45, 0],
        radius: L.rDome * 1.06,
        layer: 'architecture'
    });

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