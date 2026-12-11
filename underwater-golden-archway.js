// Asset: underwater_golden_archway | Pack: underwater | OpenPoly3D V1.0 Recipe
// Monumental sunken golden archway on a seabed diorama plinth with porous coral colonies,
// twin chained pearl lanterns, 512px maritime keystone crests, and unobstructed walkthrough colliders.

export const meta = {
    id: 'underwater_golden_archway',
    name: 'Underwater Golden Archway',
    pack: 'underwater',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['walkthrough_arch', 'night_bioluminescence', 'equippable_sockets'],
    sceneTags: ['underwater', 'archway', 'golden', 'atlantis', 'ruin', 'coral', 'temple', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'imperial_gold', options: ['imperial_gold', 'verdigris_bronze', 'coral_gilt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archSpan: { type: 'number', group: 'proportion', default: 3.2, min: 2.6, max: 3.8, step: 0.3 },
        archHeight: { type: 'number', group: 'proportion', default: 4.4, min: 3.8, max: 5.0, step: 0.3 },
        hasCoralAndLanterns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Imperial Sunlit Arch',
            values: { colorway: 'imperial_gold', accentColor: '', archSpan: 3.2, archHeight: 4.4, hasCoralAndLanterns: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Sunken Shrine Gate',
            values: { colorway: 'verdigris_bronze', accentColor: '', archSpan: 2.6, archHeight: 3.8, hasCoralAndLanterns: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Atlantean Portal',
            values: { colorway: 'imperial_gold', accentColor: '#00E5FF', archSpan: 3.8, archHeight: 5.0, hasCoralAndLanterns: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Abyssal Biolume Gate',
            values: { colorway: 'verdigris_bronze', accentColor: '#00E5FF', archSpan: 3.2, archHeight: 4.4, hasCoralAndLanterns: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Wide Coral Ruin Arch',
            values: { colorway: 'coral_gilt', accentColor: '#FF3B6B', archSpan: 3.5, archHeight: 4.1, hasCoralAndLanterns: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['sunken_trident_pedestal', 'abyssal_pearl_lantern', 'coral_reef_pillar', 'atlantean_sea_turtle_mount'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSubdividedSheet, makeSmoothBlob,
        makeImplicitBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['imperial_gold', 'verdigris_bronze', 'coral_gilt'], 'imperial_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archSpan = clamp(options.archSpan, 2.6, 3.8, 3.2);
    const archHeight = clamp(options.archHeight, 3.8, 5.0, 4.4);
    const hasCoralAndLanterns = options.hasCoralAndLanterns !== undefined ? Boolean(options.hasCoralAndLanterns) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, archSpan, archHeight, hasCoralAndLanterns, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        imperial_gold: {
            gold: '#D8A648',
            bronze: '#2E6B6B',
            stone: '#8B989E',
            sand: '#DFC58E',
            coral: '#E56B6F',
            kelp: '#2E7D5E',
            banner: '#2A628F',
            glow: '#00E5FF'
        },
        verdigris_bronze: {
            gold: '#C49F52',
            bronze: '#285C5B',
            stone: '#738586',
            sand: '#C8B892',
            coral: '#E88D67',
            kelp: '#256B52',
            banner: '#3B6E68',
            glow: '#2EF2D6'
        },
        coral_gilt: {
            gold: '#E2B456',
            bronze: '#3B5E7A',
            stone: '#9A9288',
            sand: '#E4C896',
            coral: '#F06A82',
            kelp: '#388565',
            banner: '#9E3E58',
            glow: '#FF6B9D'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.imperial_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const spanS = archSpan * S;
    const heightS = archHeight * S;
    const pierXVal = spanS * 0.5;
    const plinthHVal = 0.28 * S;
    const stepHVal = 0.16 * S;
    const deckYVal = plinthHVal + stepHVal - 0.02 * S;
    const rArchVal = pierXVal;
    const crownYVal = deckYVal + heightS - 0.42 * S;
    const springYVal = Math.max(deckYVal + 1.55 * S, crownYVal - rArchVal * 0.92);

    const L = strictLayout({
        S,
        archSpan: spanS,
        archHeight: heightS,
        pierX: pierXVal,
        plinthW: spanS + 2.35 * S,
        plinthH: plinthHVal,
        plinthD: 2.95 * S,
        stepW: spanS + 1.75 * S,
        stepH: stepHVal,
        stepD: 2.35 * S,
        deckY: deckYVal,
        baseW: 0.96 * S,
        baseH: 0.52 * S,
        baseD: 0.96 * S,
        rPier: 0.34 * S,
        springY: springYVal,
        crownY: crownYVal,
        rArch: rArchVal,
        archTubeR: 0.23 * S,
        hasCoralAndLanterns
    });

    const matGold = makeMat('mat_arch_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        aoMode: 'warm', weathering: 'subtle'
    });
    const matBronze = makeMat('mat_arch_bronze', 'secondary_trim', {
        color: pal.bronze, roughness: 0.44, metalness: 0.38, hdrMetalness: 0.68,
        aoMode: 'cool', weathering: 'subtle'
    });
    const matStone = makeMat('mat_arch_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
    });
    const matSand = makeMat('mat_arch_sand', 'stone_mineral', {
        color: pal.sand, roughness: 0.90, metalness: 0.01, aoMode: 'warm'
    });
    const matCoral = makeMat('mat_arch_coral', 'organic_skin', {
        color: pal.coral, roughness: 0.48, metalness: 0.03, microKind: 'scales', aoMode: 'warm'
    });
    const matKelp = makeMat('mat_arch_kelp', 'cloth_accent', {
        color: pal.kelp, roughness: 0.62, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matBanner = makeMat('mat_arch_banner', 'cloth_accent', {
        color: pal.banner, roughness: 0.72, metalness: 0.03, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matGlass = makeMat('mat_arch_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
    });
    const matPearl = makeMat('mat_arch_pearl', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matPearl, { pulseHz: 0.55, pulseAmpRange: [0.85, 1.15] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.imperial_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_arch_gold) matByName.mat_arch_gold.color.set(p.gold);
        if (matByName.mat_arch_bronze) matByName.mat_arch_bronze.color.set(p.bronze);
        if (matByName.mat_arch_stone) matByName.mat_arch_stone.color.set(p.stone);
        if (matByName.mat_arch_sand) matByName.mat_arch_sand.color.set(p.sand);
        if (matByName.mat_arch_coral) matByName.mat_arch_coral.color.set(p.coral);
        if (matByName.mat_arch_kelp) matByName.mat_arch_kelp.color.set(p.kelp);
        if (matByName.mat_arch_banner) matByName.mat_arch_banner.color.set(p.banner);
        if (matByName.mat_arch_pearl) {
            matByName.mat_arch_pearl.color.set(g);
            setDayEmissive(matByName.mat_arch_pearl, g, 0.28);
            setNightEmissive(matByName.mat_arch_pearl, g, 1.55);
        }
    });

    // 1. Stepped Seabed Plinth & Ceremonial Walkthrough Flagstones
    const sandPlinth = markNamedPart(makeMesh(
        'arch_sand_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.12 * S, 2, 2.35),
        matSand
    ));
    sandPlinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(sandPlinth);

    const stoneTerrace = markNamedPart(makeMesh(
        'arch_stone_terrace',
        bakeConvexEdgeHighlight(makeRoundedBox(L.stepW, L.stepH, L.stepD, 0.06 * S, 2, 2.45, 0.96)),
        matStone
    ));
    stoneTerrace.position.set(0, L.plinthH + L.stepH * 0.5 - 0.02 * S, 0);
    animGroup.add(stoneTerrace);

    const flagGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.archSpan * 0.58, 0.07 * S, 0.54 * S, 0.025 * S, 2, 2.4));
    const flagTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.archSpan * 0.44, 0.04 * S, 0.36 * S, 0.015 * S, 1, 2.5));
    for (const [fi, fz] of [[1, 0.72 * S], [2, 0], [3, -0.72 * S]]) {
        const flag = makeMesh(`arch_flagstone_${fi}`, flagGeo, matStone);
        flag.position.set(0, L.deckY + 0.02 * S, fz);
        const trim = makeMesh(`arch_flag_inlay_${fi}`, flagTrimGeo, matGold);
        trim.position.set(0, L.deckY + 0.048 * S, fz);
        animGroup.add(flag, trim);
    }
    flagGeo.dispose();
    flagTrimGeo.dispose();

    // 2. Twin Fluted Golden Pillars, Recessed Rune Niches & Lotus Capitals
    const pierBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.05 * S, 2, 2.45, 0.92));
    const baseCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.86, 0.14 * S, L.baseD * 0.86, 0.03 * S, 2, 2.5));
    const colStartY = L.deckY + L.baseH + 0.06 * S;
    const colH = Math.max(0.95 * S, L.springY - colStartY - 0.34 * S);

    const colLatheGeo = makeLatheProfile([
        [0, 0],
        [L.rPier * 1.12, 0],
        [L.rPier * 1.12, colH * 0.07],
        [L.rPier * 0.98, colH * 0.14],
        [L.rPier * 1.03, colH * 0.42],
        [L.rPier * 0.92, colH * 0.48],
        [L.rPier * 1.02, colH * 0.54],
        [L.rPier * 0.95, colH * 0.88],
        [L.rPier * 1.08, colH * 0.95],
        [L.rPier * 1.08, colH],
        [0, colH]
    ], lodSeg(14, 10));

    const capY = colStartY + colH - 0.03 * S;
    const capH = 0.38 * S;
    const capLatheGeo = makeLatheProfile([
        [0, 0],
        [L.rPier * 0.98, 0],
        [L.rPier * 1.15, capH * 0.32],
        [L.rPier * 1.38, capH * 0.72],
        [L.rPier * 1.44, capH * 0.88],
        [L.rPier * 1.34, capH],
        [0, capH]
    ], lodSeg(14, 10));

    const abacusGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.96, 0.14 * S, L.baseD * 0.96, 0.03 * S, 2, 2.5));
    const fluteGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, colH * 0.84, 0.11 * S, 0.025 * S, 1, 2.5));
    const midBandGeo = makeLatheProfile([
        [0, 0],
        [L.rPier * 1.14, 0],
        [L.rPier * 1.18, 0.06 * S],
        [L.rPier * 1.14, 0.12 * S],
        [0, 0.12 * S]
    ], lodSeg(14, 10));
    const nicheGeo = makeRecessedPanel(0.46 * S, 0.34 * S, 0.14 * S, 0.06 * S, 0.08 * S, 0.015 * S);
    const finialGeo = makeLatheProfile([
        [0, 0],
        [0.16 * S, 0],
        [0.20 * S, 0.14 * S],
        [0.11 * S, 0.32 * S],
        [0.14 * S, 0.42 * S],
        [0.05 * S, 0.56 * S],
        [0, 0.62 * S]
    ], lodSeg(12, 8));
    const rFinialPearl = 0.075 * S;
    const finialPearlGeo = makeSmoothBlob(rFinialPearl, { wSeg: 10, hSeg: 8, amp: 0.01 });

    for (const sgn of [-1, 1]) {
        const side = sgn < 0 ? 'l' : 'r';
        const px = sgn * L.pierX;

        const pBase = markNamedPart(makeMesh(`arch_pier_base_${side}`, pierBaseGeo, matStone));
        pBase.position.set(px, L.deckY + L.baseH * 0.5 - 0.02 * S, 0);
        animGroup.add(pBase);

        const pCollar = makeMesh(`arch_pier_collar_${side}`, baseCollarGeo, matGold);
        pCollar.position.set(px, L.deckY + L.baseH + 0.04 * S, 0);
        animGroup.add(pCollar);

        const pCol = markNamedPart(makeMesh(`arch_column_${side}`, colLatheGeo, matGold));
        pCol.position.set(px, colStartY, 0);
        animGroup.add(pCol);

        const pBand = makeMesh(`arch_column_band_${side}`, midBandGeo, matBronze);
        pBand.position.set(px, colStartY + colH * 0.44, 0);
        animGroup.add(pBand);

        // 4-sided fluting ribs for crisp front_34, back_34 & side silhouettes
        for (const [ri, rx, rz, ry] of [
            ['f', 0, L.rPier * 0.96, 0],
            ['b', 0, -L.rPier * 0.96, 0],
            ['o', sgn * L.rPier * 0.96, 0, Math.PI * 0.5],
            ['i', -sgn * L.rPier * 0.96, 0, Math.PI * 0.5]
        ]) {
            const rib = makeMesh(`arch_flute_${side}_${ri}`, fluteGeo, matGold);
            rib.position.set(px + rx, colStartY + colH * 0.5, rz);
            rib.rotation.y = ry;
            animGroup.add(rib);
        }

        // Front & back recessed bronze plaques on pier pedestal (proud of tapered base)
        for (const [ni, nz, nry] of [['f', L.baseD * 0.48, 0], ['b', -L.baseD * 0.48, Math.PI]]) {
            const niche = makeMesh(`arch_pedestal_niche_${side}_${ni}`, nicheGeo, matBronze);
            niche.position.set(px, L.deckY + L.baseH * 0.52, nz);
            niche.rotation.y = nry;
            animGroup.add(niche);
        }

        const pCap = markNamedPart(makeMesh(`arch_capital_${side}`, capLatheGeo, matGold));
        pCap.position.set(px, capY, 0);
        animGroup.add(pCap);

        const pAbacus = makeMesh(`arch_abacus_${side}`, abacusGeo, matBronze);
        pAbacus.position.set(px, capY + capH + 0.04 * S, 0);
        animGroup.add(pAbacus);

        // Outer shoulder golden finials topped with glowing pearls
        const finX = px + sgn * (L.baseW * 0.34);
        const finY = capY + capH + 0.09 * S;
        const fin = makeMesh(`arch_finial_${side}`, finialGeo, matGold);
        fin.position.set(finX, finY, 0);
        const fPearl = makeMesh(`arch_finial_pearl_${side}`, finialPearlGeo, matPearl, false);
        fPearl.position.set(finX, finY + 0.64 * S, 0);
        animGroup.add(fin, fPearl);
    }

    pierBaseGeo.dispose();
    baseCollarGeo.dispose();
    colLatheGeo.dispose();
    capLatheGeo.dispose();
    abacusGeo.dispose();
    fluteGeo.dispose();
    midBandGeo.dispose();
    nicheGeo.dispose();
    finialGeo.dispose();
    finialPearlGeo.dispose();

    // 3. Sweeping Golden Arch Ring, Inner Bronze Soffit & 7 Radial Voussoirs
    const archCenterY = L.springY;
    const archRiseY = Math.max(0.95 * S, L.crownY - archCenterY);
    const archPts = [];
    const soffitPts = [];
    const archSteps = 20;
    for (let i = 0; i <= archSteps; i++) {
        const t = i / archSteps;
        const theta = Math.PI - t * Math.PI;
        const ax = Math.cos(theta) * L.rArch;
        const ay = archCenterY + Math.sin(theta) * archRiseY;
        archPts.push([ax, ay, 0]);
        soffitPts.push([Math.cos(theta) * (L.rArch - 0.16 * S), archCenterY + Math.sin(theta) * (archRiseY - 0.16 * S), 0]);
    }

    const mainArchGeo = makeTaperedTube(archPts, L.archTubeR, lodSeg(26, 18), lodSeg(12, 8), {
        profile: 'rect',
        aspect: 1.28,
        squareness: 0.72,
        normalHint: [0, 0, 1],
        capEnds: true
    });
    const mainArch = markNamedPart(makeMesh('arch_main_ring', mainArchGeo, matGold));
    animGroup.add(mainArch);

    const soffitGeo = makeTaperedTube(soffitPts, L.archTubeR * 0.56, lodSeg(24, 16), lodSeg(10, 8), {
        profile: 'rect',
        aspect: 1.05,
        squareness: 0.76,
        normalHint: [0, 0, 1],
        capEnds: true
    });
    const innerSoffit = markNamedPart(makeMesh('arch_inner_soffit', soffitGeo, matBronze));
    animGroup.add(innerSoffit);

    // 7 chunky beveled voussoir collar blocks radiating around the arch
    const voussoirGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.56 * S, 0.68 * S, 0.035 * S, 2, 2.45));
    const voussoirCount = 7;
    for (let vi = 0; vi < voussoirCount; vi++) {
        if (vi === 3) continue; // Center slot reserved for Hero Keystone
        const u = (vi + 0.5) / voussoirCount;
        const theta = Math.PI - u * Math.PI;
        const vx = Math.cos(theta) * (L.rArch + 0.02 * S);
        const vy = archCenterY + Math.sin(theta) * (archRiseY + 0.02 * S);
        const vMesh = makeMesh(`arch_voussoir_${vi + 1}`, voussoirGeo, vi % 2 === 0 ? matGold : matBronze);
        vMesh.position.set(vx, vy, 0);
        vMesh.rotation.z = theta - Math.PI * 0.5;
        animGroup.add(vMesh);
    }
    voussoirGeo.dispose();

    // Hero Keystone, Scalloped Trident Shell Crest & Dual 512px Maritime Decals
    const keystoneY = archCenterY + archRiseY + 0.05 * S;
    const keystoneMesh = markNamedPart(makeMesh(
        'arch_hero_keystone',
        bakeConvexEdgeHighlight(makeRoundedBox(0.66 * S, 0.78 * S, 0.82 * S, 0.05 * S, 2, 2.4, 1.14)),
        matGold
    ));
    keystoneMesh.position.set(0, keystoneY, 0);
    animGroup.add(keystoneMesh);

    const crestPts = [
        [-0.48 * S, 0],
        [-0.56 * S, 0.24 * S],
        [-0.36 * S, 0.44 * S],
        [-0.22 * S, 0.34 * S],
        [-0.14 * S, 0.62 * S],
        [0, 0.78 * S],
        [0.14 * S, 0.62 * S],
        [0.22 * S, 0.34 * S],
        [0.36 * S, 0.44 * S],
        [0.56 * S, 0.24 * S],
        [0.48 * S, 0]
    ];
    const crownCrest = markNamedPart(makeMesh(
        'arch_trident_crown',
        bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.24 * S, 0.03 * S, { axis: 'z', cornerRadius: 0.025 * S, bevelSegments: 2 })),
        matGold
    ));
    crownCrest.position.set(0, keystoneY + 0.34 * S, 0);
    animGroup.add(crownCrest);

    const crownBezel = makeMesh(
        'arch_crown_bezel',
        makeLatheProfile([
            [0, 0],
            [0.24 * S, 0],
            [0.26 * S, 0.08 * S],
            [0.21 * S, 0.14 * S],
            [0, 0.14 * S]
        ], lodSeg(14, 10)),
        matBronze
    );
    crownBezel.position.set(0, keystoneY + 0.56 * S, 0);
    crownBezel.rotation.x = Math.PI * 0.5;
    animGroup.add(crownBezel);

    const rCrownPearl = 0.16 * S;
    const crownPearl = markNamedPart(makeMesh(
        'arch_crown_pearl',
        makeSmoothBlob(rCrownPearl, { wSeg: 14, hSeg: 10, amp: 0.01 }),
        matPearl,
        false
    ));
    crownPearl.position.set(0, keystoneY + 0.56 * S, 0);
    animGroup.add(crownPearl);

    const crestDecalMat = makeCanvasDecal('mat_arch_maritime_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
            bgColor: pal.bronze,
            primaryColor: pal.gold,
            accentColor: glowHex
        });
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.22, clipCircle: true });

    mountSurfaceDecal('arch_keystone_medallion_front', keystoneMesh, crestDecalMat, [0.46 * S, 0.46 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.010 * S, parent: animGroup
    });
    mountSurfaceDecal('arch_keystone_medallion_back', keystoneMesh, crestDecalMat, [0.46 * S, 0.46 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.010 * S, parent: animGroup
    });

    // 4. Persistent Asymmetric Seabed Storytelling (Seabed Rocks + Tilted Sunken Amphora)
    const rockSpecs = [
        [1, -L.pierX - 0.52 * S, 0.62 * S, 0.34 * S, 1.35, 0.72, 1.15, 0.06],
        [2, L.pierX + 0.48 * S, -0.58 * S, 0.38 * S, 1.25, 0.78, 1.18, -0.05],
        [3, -L.pierX - 0.44 * S, -0.68 * S, 0.28 * S, 1.18, 0.68, 1.25, 0.04],
        [4, L.pierX + 0.56 * S, 0.54 * S, 0.26 * S, 1.20, 0.65, 1.10, -0.06]
    ];
    for (const [ri, rx, rz, rRad, sx, sy, sz, tilt] of rockSpecs) {
        const clampedX = Math.max(-(L.plinthW * 0.5 - rRad * sx), Math.min(L.plinthW * 0.5 - rRad * sx, rx));
        const clampedZ = Math.max(-(L.plinthD * 0.5 - rRad * sz), Math.min(L.plinthD * 0.5 - rRad * sz, rz));
        const rock = makeMesh(
            `arch_seabed_rock_${ri}`,
            makeSmoothBlob(rRad, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 31 + ri * 7 }),
            matStone
        );
        rock.position.set(clampedX, L.plinthH + rRad * sy * 0.35, clampedZ);
        rock.rotation.set(tilt, (rand() - 0.5) * 0.8, -tilt * 0.8);
        animGroup.add(rock);
    }

    // Asymmetric tilted golden relic amphora resting on the front-left terrace
    const amphoraGeo = makeLatheProfile([
        [0, 0],
        [0.10 * S, 0],
        [0.19 * S, 0.16 * S],
        [0.21 * S, 0.32 * S],
        [0.10 * S, 0.48 * S],
        [0.13 * S, 0.58 * S],
        [0.09 * S, 0.60 * S],
        [0, 0.56 * S]
    ], lodSeg(12, 8));
    const amphora = markNamedPart(makeMesh('arch_sunken_amphora', amphoraGeo, matGold));
    amphora.position.set(-L.pierX - 0.36 * S, L.deckY + 0.14 * S, 0.66 * S);
    amphora.rotation.set(0.32, 0.48, -0.58);
    animGroup.add(amphora);

    // 5. Optional Structure Group: Porous Coral Colonies, Chained Pearl Lanterns, Kelp & Sea-Banner
    if (L.hasCoralAndLanterns) {
        // Hero Porous Coral Colony (makeImplicitBlob with add branches + sub sea-erosion pores)
        const coralGeoRight = makeImplicitBlob([
            { op: 'add', a: [0, 0, 0], b: [0.22 * S, 0.72 * S, 0.12 * S], r: [0.22 * S, 0.13 * S] },
            { op: 'add', a: [0.06 * S, 0.24 * S, 0.04 * S], b: [0.46 * S, 0.86 * S, -0.06 * S], r: [0.16 * S, 0.10 * S] },
            { op: 'add', a: [-0.04 * S, 0.18 * S, 0.08 * S], b: [-0.22 * S, 0.64 * S, 0.28 * S], r: [0.15 * S, 0.09 * S] },
            { op: 'add', a: [0.16 * S, 0.48 * S, 0.08 * S], b: [0.34 * S, 1.08 * S, 0.18 * S], r: [0.12 * S, 0.08 * S] },
            { op: 'sub', pos: [0.18 * S, 0.42 * S, 0.14 * S], r: 0.10 * S },
            { op: 'sub', pos: [0.32 * S, 0.72 * S, 0.02 * S], r: 0.09 * S }
        ], { resolution: 20, blend: 0.12 * S, noiseAmp: 0.024 * S, seed: 42 });
        const coralRight = markNamedPart(makeMesh('arch_coral_colony_r', coralGeoRight, matCoral));
        coralRight.position.set(L.pierX + 0.34 * S, L.deckY + 0.04 * S, 0.26 * S);
        animGroup.add(coralRight);

        // Secondary Back-Left Coral Cluster for back_34 richness
        const coralGeoLeft = makeImplicitBlob([
            { op: 'add', a: [0, 0, 0], b: [-0.18 * S, 0.56 * S, -0.14 * S], r: [0.18 * S, 0.10 * S] },
            { op: 'add', a: [-0.05 * S, 0.16 * S, -0.04 * S], b: [-0.36 * S, 0.64 * S, 0.10 * S], r: [0.14 * S, 0.08 * S] },
            { op: 'add', a: [0.02 * S, 0.12 * S, -0.06 * S], b: [0.14 * S, 0.48 * S, -0.26 * S], r: [0.13 * S, 0.08 * S] },
            { op: 'sub', pos: [-0.14 * S, 0.34 * S, -0.10 * S], r: 0.08 * S }
        ], { resolution: 16, blend: 0.10 * S, noiseAmp: 0.02 * S, seed: 77 });
        const coralLeft = markNamedPart(makeMesh('arch_coral_colony_l', coralGeoLeft, matCoral));
        coralLeft.position.set(-L.pierX - 0.32 * S, L.deckY + 0.02 * S, -0.32 * S);
        animGroup.add(coralLeft);

        // Twin Hanging Abyssal Pearl Lanterns bridged by solid brackets & bronze chains
        const lanternCapGeo = makeLatheProfile([
            [0, 0],
            [0.16 * S, 0],
            [0.13 * S, 0.08 * S],
            [0.05 * S, 0.14 * S],
            [0, 0.16 * S]
        ], lodSeg(10, 8));
        const lanternBotGeo = makeLatheProfile([
            [0, 0],
            [0.05 * S, 0.05 * S],
            [0.14 * S, 0.12 * S],
            [0, 0.12 * S]
        ], lodSeg(10, 8));
        const rLanternGlass = 0.135 * S;
        const lanternGlassGeo = makeSmoothBlob(rLanternGlass, { wSeg: 12, hSeg: 10, amp: 0.01 });
        const lanternCoreGeo = makeSmoothBlob(rLanternGlass * 0.56, { wSeg: 10, hSeg: 8, amp: 0.01 });

        for (const sgn of [-1, 1]) {
            const side = sgn < 0 ? 'l' : 'r';
            const anchorX = sgn * (L.pierX - L.rPier * 0.86);
            const anchorY = capY - 0.06 * S;
            const hangX = sgn * (L.pierX - 0.72 * S);
            const tipY = anchorY + 0.10 * S;
            const lanternY = tipY - 0.44 * S;

            const bracketGeo = makeTaperedTube([
                [anchorX + sgn * 0.08 * S, anchorY - 0.10 * S, 0],
                [anchorX - sgn * 0.14 * S, anchorY + 0.06 * S, 0],
                [hangX, tipY, 0]
            ], [0.042 * S, 0.032 * S, 0.026 * S], 10, 8, { capEnds: true });
            animGroup.add(makeMesh(`arch_lantern_bracket_${side}`, bracketGeo, matBronze));

            makeStrutBetween(
                `arch_lantern_chain_${side}`,
                [hangX, tipY, 0],
                [hangX, lanternY + 0.14 * S, 0],
                0.016 * S,
                matGold,
                { parent: animGroup, embed: 0.02 * S }
            );

            const lCap = makeMesh(`arch_lantern_cap_${side}`, lanternCapGeo, matGold);
            lCap.position.set(hangX, lanternY + 0.08 * S, 0);
            const lBot = makeMesh(`arch_lantern_base_${side}`, lanternBotGeo, matGold);
            lBot.position.set(hangX, lanternY - 0.20 * S, 0);
            const lCore = makeMesh(`arch_lantern_pearl_${side}`, lanternCoreGeo, matPearl, false);
            lCore.position.set(hangX, lanternY - 0.02 * S, 0);
            const lGlass = makeMesh(`arch_lantern_glass_${side}`, lanternGlassGeo, matGlass, false);
            lGlass.position.set(hangX, lanternY - 0.02 * S, 0);
            animGroup.add(lCap, lBot, lCore, lGlass);
        }
        lanternCapGeo.dispose();
        lanternBotGeo.dispose();
        lanternGlassGeo.dispose();
        lanternCoreGeo.dispose();

        // Hero Asymmetric Royal Sea-Banner draped from left upper pier
        const rodY = capY - 0.12 * S;
        const rodStartX = -L.pierX - L.rPier * 0.85;
        const rodEndX = -L.pierX - 0.96 * S;
        makeStrutBetween('arch_banner_rod', [rodStartX, rodY, 0.04 * S], [rodEndX, rodY + 0.04 * S, 0.04 * S], 0.03 * S, matBronze, {
            parent: animGroup, embed: 0.04 * S
        });
        const bannerSheet = markNamedPart(makeMesh(
            'arch_sea_banner',
            makeSubdividedSheet(0.56 * S, 1.38 * S, 0.024 * S, {
                segX: 6, segY: 10, topWidthRatio: 1.0, bottomWidthRatio: 0.62,
                curveZ: 0.12 * S, pleatAmp: 0.03 * S, pleatCount: 2, centered: false
            }),
            matBanner
        ));
        bannerSheet.position.set((rodStartX + rodEndX) * 0.5 - 0.04 * S, rodY - 0.01 * S, 0.04 * S);
        bannerSheet.receiveShadow = false;
        animGroup.add(bannerSheet);

        // Grounded Kelp Fronds rising from seabed rock crevices
        const kelpGeo = makeSubdividedSheet(0.26 * S, 1.18 * S, 0.018 * S, {
            segX: 4, segY: 8, topWidthRatio: 0.25, bottomWidthRatio: 0.85,
            curveZ: 0.18 * S, pleatAmp: 0.025 * S, pleatCount: 2, centered: false
        });
        for (const [ki, kx, kz, kry, ks] of [
            [1, -L.pierX - 0.64 * S, -0.52 * S, 0.42, 1.0],
            [2, -L.pierX - 0.46 * S, -0.76 * S, 1.15, 0.82],
            [3, L.pierX + 0.62 * S, -0.44 * S, -0.68, 0.94]
        ]) {
            const kelp = makeMesh(`arch_kelp_frond_${ki}`, kelpGeo, matKelp);
            kelp.position.set(kx, L.plinthH + 1.12 * S * ks, kz);
            kelp.rotation.set(0, kry, 0);
            kelp.scale.set(ks, ks, ks);
            kelp.receiveShadow = false;
            animGroup.add(kelp);
        }
        kelpGeo.dispose();
    }

    // 6. Standard Architecture Sockets & Walkthrough-Safe Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.deckY + 0.06 * S, L.plinthD * 0.42], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('roof_mount', animGroup, [0, keystoneY + 1.12 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('arch_center', animGroup, [0, L.deckY + 0.06 * S, 0], [0, 0, 0], {
        accepts: ['pickup', 'prop_small', 'vfx_status']
    });

    // Walkthrough-safe colliders: ground plinth + left pier + right pier + upper arch lintel
    addCollider({
        name: 'col_arch_plinth',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.plinthH + L.stepH) * 0.5, 0],
        halfExtents: [L.plinthW * 0.5, (L.plinthH + L.stepH) * 0.5, L.plinthD * 0.5],
        layer: 'terrain'
    });
    const pierColH = Math.max(1.2 * S, L.springY - L.deckY + 0.25 * S);
    for (const sgn of [-1, 1]) {
        addCollider({
            name: `col_arch_pier_${sgn < 0 ? 'l' : 'r'}`,
            type: 'box',
            parentNode: animGroup,
            center: [sgn * L.pierX, L.deckY + pierColH * 0.5, 0],
            halfExtents: [L.baseW * 0.52, pierColH * 0.5, L.baseD * 0.52],
            layer: 'architecture'
        });
    }
    const lintelH = Math.max(0.65 * S, (keystoneY + 0.85 * S) - (L.crownY - 0.28 * S));
    addCollider({
        name: 'col_arch_lintel',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.crownY - 0.28 * S + lintelH * 0.5, 0],
        halfExtents: [L.pierX + L.baseW * 0.45, lintelH * 0.5, 0.46 * S],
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