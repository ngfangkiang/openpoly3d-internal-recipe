// Asset: roman_aqueduct | Pack: greco_roman | OpenPoly3D V1.0 Recipe
// Blueprint: Double-tier Roman travertine arcade with cutwaters, specus water conduit, SPQR plaque & asymmetric bronze braziers.
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'roman_aqueduct',
    name: 'Roman Aqueduct',
    pack: 'greco_roman',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['water_channel', 'archway_passage', 'night_braziers', 'equippable_sockets'],
    sceneTags: ['aqueduct', 'roman', 'greco_roman', 'arch', 'bridge', 'water', 'monument', 'architecture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'travertine_gold', options: ['travertine_gold', 'imperial_marble', 'weathered_tufa'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spanWidth: { type: 'number', group: 'proportion', default: 7.7, min: 6.4, max: 9.0, step: 0.65 },
        upperTier: { type: 'boolean', group: 'structure', default: true },
        hasBraziersAndFlora: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Travertine Double Arcade',
            values: { colorway: 'travertine_gold', accentColor: '', spanWidth: 7.7, upperTier: true, hasBraziersAndFlora: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Single-Tier Tufa Span',
            values: { colorway: 'weathered_tufa', accentColor: '', spanWidth: 6.4, upperTier: false, hasBraziersAndFlora: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Imperial Marble Aqueduct',
            values: { colorway: 'imperial_marble', accentColor: '', spanWidth: 9.0, upperTier: true, hasBraziersAndFlora: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Torchlit Aqueduct Crossing',
            values: { colorway: 'travertine_gold', accentColor: '#FF9E2C', spanWidth: 8.35, upperTier: true, hasBraziersAndFlora: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Bare Monumental Arcade',
            values: { colorway: 'imperial_marble', accentColor: '#FF9E2C', spanWidth: 7.05, upperTier: true, hasBraziersAndFlora: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['roman_marble_temple', 'roman_triumphal_arch', 'roman_stone_fountain', 'roman_cypress_plaza'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeGroup, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        placeOnPlinth, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['travertine_gold', 'imperial_marble', 'weathered_tufa'], 'travertine_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spanWidth = clamp(options.spanWidth, 6.4, 9.0, 7.7);
    const upperTier = options.upperTier !== undefined ? Boolean(options.upperTier) : true;
    const hasBraziersAndFlora = options.hasBraziersAndFlora !== undefined ? Boolean(options.hasBraziersAndFlora) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, spanWidth, upperTier, hasBraziersAndFlora, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'nature_structure', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        travertine_gold: {
            stone: '#DFC9A6', stoneDark: '#A68E6B', trim: '#EFE1C6',
            terracotta: '#B55B3E', bronze: '#C79344', foliage: '#3B7A43',
            water: '#2CA6C8', ember: '#FF9E2C', earth: '#8C7456'
        },
        imperial_marble: {
            stone: '#EAE4D8', stoneDark: '#B3AA9B', trim: '#F7F3EA',
            terracotta: '#9E3E3B', bronze: '#D4A24C', foliage: '#2E6F40',
            water: '#34B4D6', ember: '#FFB347', earth: '#7C7468'
        },
        weathered_tufa: {
            stone: '#B8A084', stoneDark: '#7D6A56', trim: '#CFC0AA',
            terracotta: '#9C523B', bronze: '#9E7843', foliage: '#4E7D44',
            water: '#2B8FA8', ember: '#FF8C24', earth: '#6D5B47'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.travertine_gold;
    const glowHex = resolveHex(accentColor, pal.ember);

    const lowerBays = 3;
    const upperBays = 6;
    const L = strictLayout({
        S,
        smoothness: roleProfile.smoothness || 2.45,
        spanW: spanWidth * S,
        plinthW: (spanWidth + 1.35) * S,
        plinthH: 0.34 * S,
        plinthD: 3.45 * S,
        lowerPierW: 0.68 * S,
        lowerPierD: 1.56 * S,
        lowerPierH: 2.25 * S,
        lowerArchH: 1.38 * S,
        lowerCorniceH: 0.24 * S,
        upperPierW: 0.36 * S,
        upperPierD: 1.24 * S,
        upperPierH: 1.22 * S,
        upperArchH: 0.78 * S,
        upperCorniceH: 0.22 * S,
        specusW: (spanWidth + 0.24) * S,
        specusD: 1.08 * S,
        specusWallH: 0.56 * S,
        specusWallT: 0.17 * S
    });

    const matStone = makeMat('mat_aq_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
    });
    const matStoneDark = makeMat('mat_aq_stone_dark', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.86, metalness: 0.03, weathering: 'subtle'
    });
    const matTrim = makeMat('mat_aq_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.80, metalness: 0.02
    });
    const matTerracotta = makeMat('mat_aq_terracotta', 'secondary_trim', {
        color: pal.terracotta, roughness: 0.70, metalness: 0.04, microKind: 'roof_tiles'
    });
    const matBronze = makeMat('mat_aq_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matFoliage = makeMat('mat_aq_foliage', 'primary_surface', {
        color: pal.foliage, roughness: 0.82, metalness: 0.02
    });
    const matEarth = makeMat('mat_aq_earth', 'stone_mineral', {
        color: pal.earth, roughness: 0.90, metalness: 0.01
    });
    const matWater = makeMat('mat_aq_water', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.16,
        emissive: pal.water, emissiveIntensity: nightMode ? 0.28 : 0.06,
        dayEmissive: pal.water, dayEmissiveIntensity: 0.06,
        nightEmissive: pal.water, nightEmissiveIntensity: 0.28
    });
    const matEmber = makeMat('mat_aq_ember', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.travertine_gold;
        const g = rHex(applied.accentColor, p.ember);
        if (matByName.mat_aq_stone) matByName.mat_aq_stone.color.set(p.stone);
        if (matByName.mat_aq_stone_dark) matByName.mat_aq_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_aq_trim) matByName.mat_aq_trim.color.set(p.trim);
        if (matByName.mat_aq_terracotta) matByName.mat_aq_terracotta.color.set(p.terracotta);
        if (matByName.mat_aq_bronze) matByName.mat_aq_bronze.color.set(p.bronze);
        if (matByName.mat_aq_foliage) matByName.mat_aq_foliage.color.set(p.foliage);
        if (matByName.mat_aq_earth) matByName.mat_aq_earth.color.set(p.earth);
        if (matByName.mat_aq_water) {
            matByName.mat_aq_water.color.set(p.water);
            setDayEmissive(matByName.mat_aq_water, p.water, 0.06);
            setNightEmissive(matByName.mat_aq_water, p.water, 0.28);
        }
        if (matByName.mat_aq_ember) {
            matByName.mat_aq_ember.color.set(g);
            setDayEmissive(matByName.mat_aq_ember, g, 0.24);
            setNightEmissive(matByName.mat_aq_ember, g, 1.65);
        }
    });

    const buildArchSpandrelGeo = (bayW, spandrelH, rArch, depthZ) => {
        const halfW = bayW * 0.5;
        const pts = [[-halfW, 0], [-rArch, 0]];
        const segs = 12;
        for (let i = 1; i < segs; i++) {
            const a = Math.PI - (i / segs) * Math.PI;
            pts.push([Math.cos(a) * rArch, Math.sin(a) * rArch]);
        }
        pts.push([rArch, 0], [halfW, 0], [halfW, spandrelH], [-halfW, spandrelH]);
        return bakeConvexEdgeHighlight(makeBeveledExtrude(pts, depthZ, 0.022 * S, {
            axis: 'z', cornerRadius: 0.015 * S, bevelSegments: 2
        }));
    };

    const plinth = markNamedPart(makeMesh(
        'aqueduct_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, L.smoothness),
        matStoneDark
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthCap = makeMesh(
        'aqueduct_plinth_terrace',
        makeRoundedBox(L.plinthW - 0.16 * S, 0.10 * S, L.plinthD - 0.16 * S, 0.04 * S, 2, L.smoothness),
        matEarth
    );
    plinthCap.position.set(0, L.plinthH + 0.03 * S, 0);
    animGroup.add(plinthCap);

    const groundY = L.plinthH + 0.07 * S;
    const lowerBaySpacing = (L.spanW - L.lowerPierW) / lowerBays;
    const riverW = lowerBaySpacing - L.lowerPierW - 0.12 * S;
    const streamMesh = markNamedPart(makeMesh(
        'aqueduct_river_stream',
        makeRoundedBox(riverW, 0.05 * S, L.plinthD - 0.24 * S, 0.02 * S, 2, 2.4),
        matWater,
        false
    ));
    streamMesh.position.set(0, groundY + 0.015 * S, 0);
    animGroup.add(streamMesh);

    const bankW = (L.plinthW - 0.28 * S - riverW) * 0.5 - 0.06 * S;
    const bankGeo = makeRoundedBox(bankW, 0.14 * S, L.plinthD - 0.30 * S, 0.05 * S, 2, 2.45);
    for (const sgn of [-1, 1]) {
        const bank = makeMesh(`aqueduct_embankment_${sgn > 0 ? 'l' : 'r'}`, bankGeo, matTrim);
        bank.position.set(sgn * (riverW * 0.5 + bankW * 0.5 + 0.04 * S), groundY + 0.06 * S, 0);
        animGroup.add(bank);
    }
    bankGeo.dispose();

    const lowerBaseY = groundY + 0.06 * S;
    const lowerPierGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lowerPierW, L.lowerPierH, L.lowerPierD, 0.045 * S, 2, L.smoothness, 0.94));
    const lowerFootGeo = makeRoundedBox(L.lowerPierW + 0.18 * S, 0.26 * S, L.lowerPierD + 0.18 * S, 0.04 * S, 2, 2.5);
    const lowerImpostGeo = makeRoundedBox(L.lowerPierW + 0.16 * S, 0.16 * S, L.lowerPierD + 0.16 * S, 0.03 * S, 2, 2.5);

    const cutwaterPts = [
        [-L.lowerPierW * 0.44, 0],
        [L.lowerPierW * 0.44, 0],
        [0, 0.34 * S]
    ];
    const cutwaterGeo = makeBeveledExtrude(cutwaterPts, 0.92 * S, 0.025 * S, { axis: 'y', cornerRadius: 0.02 * S });

    const lowerPierXs = [];
    for (let i = 0; i <= lowerBays; i++) {
        const px = -L.spanW * 0.5 + L.lowerPierW * 0.5 + i * lowerBaySpacing;
        lowerPierXs.push(px);

        const foot = makeMesh(`lower_pier_foot_${i + 1}`, lowerFootGeo, matStoneDark);
        foot.position.set(px, lowerBaseY + 0.11 * S, 0);
        const shaft = markNamedPart(makeMesh(`lower_pier_${i + 1}`, lowerPierGeo, matStone));
        shaft.position.set(px, lowerBaseY + L.lowerPierH * 0.5, 0);
        const impost = makeMesh(`lower_pier_impost_${i + 1}`, lowerImpostGeo, matTrim);
        impost.position.set(px, lowerBaseY + L.lowerPierH - 0.06 * S, 0);
        animGroup.add(foot, shaft, impost);

        if (i === 1 || i === 2) {
            for (const sz of [-1, 1]) {
                const cw = makeMesh(`pier_cutwater_${i}_${sz > 0 ? 'f' : 'b'}`, cutwaterGeo, matStoneDark);
                cw.position.set(px, lowerBaseY + 0.48 * S, sz * (L.lowerPierD * 0.5 - 0.02 * S));
                if (sz < 0) cw.rotation.y = Math.PI;
                animGroup.add(cw);
            }
        }
    }
    lowerPierGeo.dispose();
    lowerFootGeo.dispose();
    lowerImpostGeo.dispose();
    cutwaterGeo.dispose();

    const lowerArchBaseY = lowerBaseY + L.lowerPierH - 0.04 * S;
    const clearLowerSpan = lowerBaySpacing - L.lowerPierW;
    const rLowerArch = Math.min(clearLowerSpan * 0.46, L.lowerArchH - 0.24 * S);
    const lowerSpandrelGeo = buildArchSpandrelGeo(clearLowerSpan + 0.12 * S, L.lowerArchH, rLowerArch, L.lowerPierD - 0.10 * S);
    const keystoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.34 * S, L.lowerPierD + 0.02 * S, 0.03 * S, 1, 2.5, 1.18));

    let centralSpandrel = null;
    for (let b = 0; b < lowerBays; b++) {
        const bx = (lowerPierXs[b] + lowerPierXs[b + 1]) * 0.5;
        const spandrel = markNamedPart(makeMesh(`lower_arch_spandrel_${b + 1}`, lowerSpandrelGeo, matStone));
        spandrel.position.set(bx, lowerArchBaseY, 0);
        animGroup.add(spandrel);
        if (b === 1) centralSpandrel = spandrel;

        const ks = makeMesh(`lower_arch_keystone_${b + 1}`, keystoneGeo, matTrim);
        ks.position.set(bx, lowerArchBaseY + rLowerArch + 0.11 * S, 0);
        animGroup.add(ks);
    }
    lowerSpandrelGeo.dispose();
    keystoneGeo.dispose();

    const plaqueBacking = markNamedPart(makeMesh(
        'aqueduct_plaque_backing',
        makeRoundedBox(1.18 * S, 0.38 * S, 0.10 * S, 0.025 * S, 2, 2.5),
        matTrim
    ));
    plaqueBacking.position.set(0, lowerArchBaseY + L.lowerArchH - 0.26 * S, (L.lowerPierD - 0.10 * S) * 0.5 + 0.03 * S);
    animGroup.add(plaqueBacking);

    const matPlaque = makeCanvasDecal('mat_aq_spqr_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#EFE1C6';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#7D6A56';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.strokeStyle = '#B55B3E';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(26, 26, w - 52, h - 52);
        ctx2d.fillStyle = '#4B3A2A';
        ctx2d.font = 'bold 46px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('S · P · Q · R', w * 0.5, h * 0.38, w - 76);
        ctx2d.font = 'bold 28px Georgia, serif';
        ctx2d.fillStyle = '#8C432D';
        ctx2d.fillText('AQUA CLAUDIA · XLII', w * 0.5, h * 0.72, w - 76);
    }, { width: 512, height: 192, roughness: 0.72, metalness: 0.04 });
    mountSurfaceDecal('aqueduct_spqr_plaque', plaqueBacking, matPlaque, [1.06 * S, 0.32 * S], {
        face: '+z', surfaceOffset: 0.006 * S, parent: animGroup
    });

    const tier1TopY = lowerArchBaseY + L.lowerArchH;
    const tier1Cornice = markNamedPart(makeMesh(
        'aqueduct_tier1_cornice',
        bakeConvexEdgeHighlight(makeRoundedBox(L.spanW + 0.36 * S, L.lowerCorniceH, L.lowerPierD + 0.28 * S, 0.04 * S, 2, L.smoothness)),
        matTrim
    ));
    tier1Cornice.position.set(0, tier1TopY + L.lowerCorniceH * 0.5 - 0.02 * S, 0);
    animGroup.add(tier1Cornice);

    let conduitBaseY = tier1TopY + L.lowerCorniceH - 0.03 * S;

    if (upperTier) {
        const upperBaseY = conduitBaseY;
        const upperBaySpacing = (L.spanW - L.upperPierW) / upperBays;
        const upperPierGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.upperPierW, L.upperPierH, L.upperPierD, 0.032 * S, 2, L.smoothness, 0.95));
        const upperCapGeo = makeRoundedBox(L.upperPierW + 0.11 * S, 0.11 * S, L.upperPierD + 0.11 * S, 0.024 * S, 1, 2.5);
        const upperPierXs = [];

        for (let i = 0; i <= upperBays; i++) {
            const ux = -L.spanW * 0.5 + L.upperPierW * 0.5 + i * upperBaySpacing;
            upperPierXs.push(ux);
            const up = makeMesh(`upper_pier_${i + 1}`, upperPierGeo, matStone);
            up.position.set(ux, upperBaseY + L.upperPierH * 0.5, 0);
            const uc = makeMesh(`upper_pier_cap_${i + 1}`, upperCapGeo, matTrim);
            uc.position.set(ux, upperBaseY + L.upperPierH - 0.04 * S, 0);
            animGroup.add(up, uc);
        }
        upperPierGeo.dispose();
        upperCapGeo.dispose();

        const upperArchBaseY = upperBaseY + L.upperPierH - 0.03 * S;
        const clearUpperSpan = upperBaySpacing - L.upperPierW;
        const rUpperArch = Math.min(clearUpperSpan * 0.45, L.upperArchH - 0.16 * S);
        const upperSpandrelGeo = buildArchSpandrelGeo(clearUpperSpan + 0.08 * S, L.upperArchH, rUpperArch, L.upperPierD - 0.08 * S);
        const uKeyGeo = makeRoundedBox(0.15 * S, 0.21 * S, L.upperPierD + 0.02 * S, 0.02 * S, 1, 2.5);

        for (let b = 0; b < upperBays; b++) {
            const bx = (upperPierXs[b] + upperPierXs[b + 1]) * 0.5;
            const uSpandrel = makeMesh(`upper_arch_spandrel_${b + 1}`, upperSpandrelGeo, matStone);
            uSpandrel.position.set(bx, upperArchBaseY, 0);
            const uKey = makeMesh(`upper_arch_keystone_${b + 1}`, uKeyGeo, matTrim);
            uKey.position.set(bx, upperArchBaseY + rUpperArch + 0.06 * S, 0);
            animGroup.add(uSpandrel, uKey);
        }
        upperSpandrelGeo.dispose();
        uKeyGeo.dispose();

        const tier2TopY = upperArchBaseY + L.upperArchH;
        const tier2Cornice = markNamedPart(makeMesh(
            'aqueduct_tier2_cornice',
            bakeConvexEdgeHighlight(makeRoundedBox(L.spanW + 0.34 * S, L.upperCorniceH, L.upperPierD + 0.24 * S, 0.035 * S, 2, L.smoothness)),
            matTrim
        ));
        tier2Cornice.position.set(0, tier2TopY + L.upperCorniceH * 0.5 - 0.02 * S, 0);
        animGroup.add(tier2Cornice);

        const dentilGeo = makeRoundedBox(0.16 * S, 0.10 * S, 0.10 * S, 0.016 * S, 1, 2.5);
        const dentilCount = 12;
        for (let d = 0; d < dentilCount; d++) {
            const dx = -L.spanW * 0.46 + (d / (dentilCount - 1)) * (L.spanW * 0.92);
            for (const sz of [-1, 1]) {
                const den = makeMesh(`cornice_dentil_${d + 1}_${sz > 0 ? 'f' : 'b'}`, dentilGeo, matStoneDark);
                den.position.set(dx, tier2TopY - 0.06 * S, sz * (L.upperPierD * 0.5 + 0.06 * S));
                animGroup.add(den);
            }
        }
        dentilGeo.dispose();

        conduitBaseY = tier2TopY + L.upperCorniceH - 0.03 * S;
    }

    const specusFloor = markNamedPart(makeMesh(
        'aqueduct_specus_floor',
        makeRoundedBox(L.specusW, 0.14 * S, L.specusD, 0.025 * S, 2, 2.5),
        matStoneDark
    ));
    specusFloor.position.set(0, conduitBaseY + 0.06 * S, 0);
    animGroup.add(specusFloor);

    const specusWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.specusW, L.specusWallH, L.specusWallT, 0.028 * S, 2, L.smoothness));
    const copingGeo = makeRoundedBox(L.specusW + 0.08 * S, 0.10 * S, L.specusWallT + 0.08 * S, 0.022 * S, 2, 2.5);
    for (const sz of [-1, 1]) {
        const wZ = sz * (L.specusD * 0.5 - L.specusWallT * 0.5);
        const sw = markNamedPart(makeMesh(`aqueduct_specus_wall_${sz > 0 ? 'f' : 'b'}`, specusWallGeo, matStone));
        sw.position.set(0, conduitBaseY + 0.10 * S + L.specusWallH * 0.5, wZ);
        const cp = makeMesh(`aqueduct_specus_coping_${sz > 0 ? 'f' : 'b'}`, copingGeo, matTerracotta);
        cp.position.set(0, conduitBaseY + 0.10 * S + L.specusWallH + 0.03 * S, wZ);
        animGroup.add(sw, cp);
    }
    specusWallGeo.dispose();
    copingGeo.dispose();

    const waterChannelY = conduitBaseY + 0.10 * S + L.specusWallH * 0.62;
    const channelWater = markNamedPart(makeMesh(
        'aqueduct_water_channel',
        makeRoundedBox(L.specusW + 0.04 * S, 0.18 * S, L.specusD - L.specusWallT * 2 - 0.04 * S, 0.03 * S, 2, 2.4),
        matWater,
        false
    ));
    channelWater.position.set(0, waterChannelY, 0);
    animGroup.add(channelWater);

    const topConduitY = conduitBaseY + 0.10 * S + L.specusWallH + 0.08 * S;
    const capSlabGeo = makeRoundedBox(0.95 * S, 0.11 * S, L.specusD + 0.10 * S, 0.025 * S, 2, 2.5);
    for (const [ci, cx] of [[1, -L.spanW * 0.30], [2, L.spanW * 0.18]]) {
        const capSlab = makeMesh(`specus_inspection_slab_${ci}`, capSlabGeo, matTrim);
        capSlab.position.set(cx, topConduitY + 0.04 * S, 0);
        capSlab.rotation.y = (ci === 1 ? 0.02 : -0.025);
        animGroup.add(capSlab);
    }
    capSlabGeo.dispose();

    const sluiceFrame = makeMesh(
        'aqueduct_sluice_gate',
        makeRoundedBox(0.14 * S, L.specusWallH + 0.24 * S, L.specusD - 0.06 * S, 0.02 * S, 1, 2.5),
        matBronze
    );
    sluiceFrame.position.set(L.spanW * 0.36, conduitBaseY + 0.12 * S + (L.specusWallH + 0.20 * S) * 0.5, 0);
    animGroup.add(sluiceFrame);

    if (hasBraziersAndFlora) {
        const pedGeo = makeRoundedBox(0.56 * S, 0.36 * S, 0.56 * S, 0.04 * S, 2, 2.5, 0.90);
        const bowlGeo = makeLatheProfile([
            [0, 0], [0.10 * S, 0], [0.22 * S, 0.07 * S],
            [0.25 * S, 0.16 * S], [0.20 * S, 0.17 * S],
            [0.14 * S, 0.09 * S], [0, 0.08 * S]
        ], 14);
        const emberGeo = makeSmoothBlob(0.15 * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.0, scaleY: 0.65, scaleZ: 1.0 });

        for (const [bi, xr, zr] of [[1, -0.78, 0.72], [2, 0.76, -0.72]]) {
            const brazierGrp = makeGroup(`roman_brazier_${bi}`);
            const ped = makeMesh(`brazier_pedestal_${bi}`, pedGeo, matStoneDark);
            ped.position.set(0, 0.18 * S, 0);
            brazierGrp.add(ped);

            const bowlY = 0.62 * S;
            const bowl = makeMesh(`brazier_bowl_${bi}`, bowlGeo, matBronze);
            bowl.position.set(0, bowlY, 0);
            brazierGrp.add(bowl);

            for (let li = 0; li < 3; li++) {
                const ang = (li / 3) * Math.PI * 2 + 0.4;
                makeStrutBetween(
                    `brazier_leg_${bi}_${li + 1}`,
                    [Math.cos(ang) * 0.17 * S, 0.34 * S, Math.sin(ang) * 0.17 * S],
                    [Math.cos(ang) * 0.15 * S, bowlY + 0.08 * S, Math.sin(ang) * 0.15 * S],
                    0.022 * S, matBronze, { parent: brazierGrp, embed: 0.02 * S }
                );
            }

            const ember = makeMesh(`brazier_ember_${bi}`, emberGeo, matEmber, false);
            ember.position.set(0, bowlY + 0.15 * S, 0);
            brazierGrp.add(ember);

            placeOnPlinth(brazierGrp, plinth, { xRatio: xr, zRatio: zr, margin: 0.38 * S, embed: 0.02 * S });
            animGroup.add(brazierGrp);
        }
        pedGeo.dispose();
        bowlGeo.dispose();
        emberGeo.dispose();

        const cypressGrp = makeGroup('roman_cypress_tree');
        const trunkGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.11 * S, 0.55 * S], [0.06 * S, 1.45 * S], [0, 1.50 * S]
        ], 10);
        const trunk = makeMesh('cypress_trunk', trunkGeo, matEarth);
        cypressGrp.add(trunk);
        trunkGeo.dispose();

        const puff1 = makeMesh('cypress_canopy_low', makeSmoothBlob(0.46 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 0.82, scaleY: 1.35, scaleZ: 0.82, seed: 11 }), matFoliage);
        puff1.position.set(0, 1.05 * S, 0);
        const puff2 = makeMesh('cypress_canopy_mid', makeSmoothBlob(0.38 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 0.74, scaleY: 1.42, scaleZ: 0.74, seed: 23 }), matFoliage);
        puff2.position.set(0.02 * S, 1.82 * S, -0.02 * S);
        const puff3 = makeMesh('cypress_canopy_tip', makeSmoothBlob(0.24 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 0.65, scaleY: 1.55, scaleZ: 0.65, seed: 37 }), matFoliage);
        puff3.position.set(-0.01 * S, 2.48 * S, 0.01 * S);
        cypressGrp.add(puff1, puff2, puff3);
        placeOnPlinth(cypressGrp, plinth, { xRatio: 0.84, zRatio: 0.68, margin: 0.52 * S, embed: 0.03 * S });
        animGroup.add(cypressGrp);

        const milestoneGeo = makeLatheProfile([
            [0, 0], [0.22 * S, 0], [0.22 * S, 0.16 * S],
            [0.16 * S, 0.22 * S], [0.14 * S, 0.92 * S],
            [0.12 * S, 1.02 * S], [0, 1.06 * S]
        ], 12);
        const milestone = markNamedPart(makeMesh('roman_milestone_column', milestoneGeo, matTrim));
        placeOnPlinth(milestone, plinth, { xRatio: -0.82, zRatio: -0.66, margin: 0.36 * S, embed: 0.03 * S });
        milestone.rotation.z = 0.04;
        animGroup.add(milestone);
        milestoneGeo.dispose();

        const shrubGeo = makeSmoothBlob(0.28 * S, { wSeg: 9, hSeg: 7, amp: 0.14, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.15, seed: 41 });
        for (const [si, sx, sz] of [[1, 0.56, 0.72], [2, -0.52, -0.68], [3, -0.86, 0.52]]) {
            const sh = makeMesh(`mediterranean_shrub_${si}`, shrubGeo, matFoliage);
            placeOnPlinth(sh, plinth, { xRatio: sx, zRatio: sz, margin: 0.36 * S, embed: 0.04 * S });
            sh.rotation.y = (rand() - 0.5) * 0.8;
            animGroup.add(sh);
        }
        shrubGeo.dispose();

        const ivyGeo = makeSmoothBlob(0.18 * S, { wSeg: 8, hSeg: 6, amp: 0.15, scaleX: 1.1, scaleY: 1.35, scaleZ: 0.55, seed: 59 });
        const ivyBaseX = lowerPierXs[1] - L.lowerPierW * 0.42;
        for (let vi = 0; vi < 3; vi++) {
            const ivy = makeMesh(`pier_ivy_cluster_${vi + 1}`, ivyGeo, matFoliage);
            ivy.position.set(ivyBaseX + vi * 0.12 * S, tier1TopY - 0.26 * S - vi * 0.34 * S, L.lowerPierD * 0.5 + 0.05 * S);
            ivy.rotation.z = (vi - 1) * 0.12;
            animGroup.add(ivy);
        }
        ivyGeo.dispose();
    }

    const rockGeo = makeSmoothBlob(0.20 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.3, scaleY: 0.65, scaleZ: 1.0, seed: 73 });
    for (const [ri, rx, rz] of [
        [1, -riverW * 0.44, 0.92 * S],
        [2, riverW * 0.45, -0.88 * S],
        [3, riverW * 0.42, 0.65 * S]
    ]) {
        const rk = makeMesh(`riverbank_boulder_${ri}`, rockGeo, matStoneDark);
        rk.position.set(rx, groundY + 0.07 * S, rz);
        rk.rotation.y = ri * 1.1;
        animGroup.add(rk);
    }
    rockGeo.dispose();

    addSocket('front_entry', animGroup, [0, groundY + 0.04 * S, L.plinthD * 0.5 - 0.12 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('roof_mount', animGroup, [0, topConduitY + 0.08 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('entry_port', animGroup, [-L.specusW * 0.5, waterChannelY, 0], [0, -Math.PI * 0.5, 0], {
        accepts: ['pipe_port'], provides: 'pipe_port'
    });
    addSocket('exit_port', animGroup, [L.specusW * 0.5, waterChannelY, 0], [0, Math.PI * 0.5, 0], {
        accepts: ['pipe_port'], provides: 'pipe_port'
    });

    addAutoCollider(plinth, { name: 'col_aqueduct_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addCollider({
        name: 'col_aqueduct_upper_span',
        type: 'box',
        parentNode: animGroup,
        center: [0, (lowerArchBaseY + topConduitY) * 0.5, 0],
        halfExtents: [L.spanW * 0.52, (topConduitY - lowerArchBaseY) * 0.5, L.lowerPierD * 0.56],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_aqueduct_bank_l',
        type: 'box',
        parentNode: animGroup,
        center: [-(riverW * 0.5 + (L.spanW * 0.5 - riverW * 0.5) * 0.5), lowerBaseY + L.lowerPierH * 0.5, 0],
        halfExtents: [(L.spanW * 0.5 - riverW * 0.5) * 0.5, L.lowerPierH * 0.5, L.lowerPierD * 0.52],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_aqueduct_bank_r',
        type: 'box',
        parentNode: animGroup,
        center: [riverW * 0.5 + (L.spanW * 0.5 - riverW * 0.5) * 0.5, lowerBaseY + L.lowerPierH * 0.5, 0],
        halfExtents: [(L.spanW * 0.5 - riverW * 0.5) * 0.5, L.lowerPierH * 0.5, L.lowerPierD * 0.52],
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