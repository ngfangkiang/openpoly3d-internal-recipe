// Asset: basalt_ocean_pillar | Pack: underwater | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'basalt_ocean_pillar',
    name: 'Basalt Ocean Pillar',
    pack: 'underwater',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.3, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['underwater_landmark', 'bioluminescent_night', 'equippable_sockets'],
    sceneTags: ['basalt', 'ocean', 'pillar', 'underwater', 'reef', 'volcanic', 'rock', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_basalt', options: ['abyssal_basalt', 'lagoon_slate', 'volcanic_trench'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pillarHeight: { type: 'number', group: 'proportion', default: 4.8, min: 3.4, max: 6.4, step: 0.5 },
        columnClusters: { type: 'number', group: 'structure', default: 7, min: 5, max: 9, step: 2 },
        hasCoralAndVents: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Abyssal Basalt Spire',
            values: { colorway: 'abyssal_basalt', accentColor: '', pillarHeight: 4.8, columnClusters: 7, hasCoralAndVents: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Shallow Reef Outcrop',
            values: { colorway: 'lagoon_slate', accentColor: '', pillarHeight: 3.4, columnClusters: 5, hasCoralAndVents: false, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Colossal Trench Monolith',
            values: { colorway: 'abyssal_basalt', accentColor: '', pillarHeight: 6.4, columnClusters: 9, hasCoralAndVents: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Bioluminescent Midnight Reef',
            values: { colorway: 'volcanic_trench', accentColor: '#00E5FF', pillarHeight: 5.3, columnClusters: 7, hasCoralAndVents: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Weathered Bare Columns',
            values: { colorway: 'lagoon_slate', accentColor: '#FF9E2C', pillarHeight: 4.3, columnClusters: 9, hasCoralAndVents: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['abyssal_coral_arch', 'hydrothermal_vent_spire', 'bioluminescent_kelp_grove', 'sunken_mariner_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeImplicitBlob, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_basalt', 'lagoon_slate', 'volcanic_trench'], 'abyssal_basalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pillarHeight = clamp(options.pillarHeight, 3.4, 6.4, 4.8);
    const columnClusters = clampInt(options.columnClusters, 5, 9, 7);
    const hasCoralAndVents = options.hasCoralAndVents !== undefined ? Boolean(options.hasCoralAndVents) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, pillarHeight, columnClusters, hasCoralAndVents, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        abyssal_basalt: {
            basalt: '#3E4854', basaltRim: '#586675', seabed: '#B8A88A',
            moss: '#2E7D6B', coral: '#E86A58', barnacle: '#DCD6C6',
            bronze: '#B88944', water: '#4BC8DF', glow: '#00E5FF'
        },
        lagoon_slate: {
            basalt: '#4B5B66', basaltRim: '#6D818E', seabed: '#D8C59A',
            moss: '#3B9472', coral: '#F28B50', barnacle: '#EAE4D3',
            bronze: '#C89B52', water: '#5FE0EB', glow: '#40F2D0'
        },
        volcanic_trench: {
            basalt: '#2E323A', basaltRim: '#49505C', seabed: '#62666E',
            moss: '#265E58', coral: '#D94B6A', barnacle: '#B8B4AC',
            bronze: '#A6783C', water: '#2F94B8', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_basalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        pillarH: pillarHeight * S,
        rPlinth: 2.05 * S,
        plinthH: 0.44 * S,
        rCore: 0.62 * S,
        capH: 0.16 * S,
        rShelf: 0.44 * S,
        shelfH: pillarHeight * 0.56 * S,
        columnClusters
    });

    const matBasalt = makeMat('mat_pillar_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.88, metalness: 0.04, microKind: 'stone', weathering: 'subtle'
    });
    const matBasaltRim = makeMat('mat_pillar_basalt_rim', 'secondary_trim', {
        color: pal.basaltRim, roughness: 0.82, metalness: 0.04, microKind: 'stone', weathering: 'subtle'
    });
    const matSeabed = makeMat('mat_pillar_seabed', 'stone_mineral', {
        color: pal.seabed, roughness: 0.91, metalness: 0.01, microKind: 'stone'
    });
    const matMoss = makeMat('mat_pillar_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.64, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCoral = makeMat('mat_pillar_coral', 'organic_skin', {
        color: pal.coral, roughness: 0.44, metalness: 0.04
    });
    const matBarnacle = makeMat('mat_pillar_barnacle', 'secondary_trim', {
        color: pal.barnacle, roughness: 0.74, metalness: 0.02
    });
    const matBronze = makeMat('mat_pillar_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matWater = makeMat('mat_pillar_tidepool', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.70, depthWrite: false
    });
    const matGlow = makeMat('mat_pillar_biolum', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.5 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.45, pulseAmpRange: [0.85, 1.15] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_basalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pillar_basalt) matByName.mat_pillar_basalt.color.set(p.basalt);
        if (matByName.mat_pillar_basalt_rim) matByName.mat_pillar_basalt_rim.color.set(p.basaltRim);
        if (matByName.mat_pillar_seabed) matByName.mat_pillar_seabed.color.set(p.seabed);
        if (matByName.mat_pillar_moss) matByName.mat_pillar_moss.color.set(p.moss);
        if (matByName.mat_pillar_coral) matByName.mat_pillar_coral.color.set(p.coral);
        if (matByName.mat_pillar_barnacle) matByName.mat_pillar_barnacle.color.set(p.barnacle);
        if (matByName.mat_pillar_bronze) matByName.mat_pillar_bronze.color.set(p.bronze);
        if (matByName.mat_pillar_tidepool) matByName.mat_pillar_tidepool.color.set(p.water);
        if (matByName.mat_pillar_biolum) {
            matByName.mat_pillar_biolum.color.set(g);
            setDayEmissive(matByName.mat_pillar_biolum, g, 0.24);
            setNightEmissive(matByName.mat_pillar_biolum, g, 1.5);
        }
    });

    const hexPts = (radius) => {
        const pts = [];
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
            pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
        }
        return pts;
    };

    const makeHexColumnGeo = (radius, height, bevelSize) => {
        const raw = makeBeveledExtrude(hexPts(radius), height, bevelSize, {
            axis: 'y', cornerRadius: radius * 0.14, cornerSegments: 2, bevelSegments: 2
        });
        return bakeConvexEdgeHighlight(raw, 0.14, 0.22);
    };

    // 1. Stepped Organic Seabed Plinth & Sea-Eroded Reef Skirt
    const plinthProfile = [
        [0, 0],
        [L.rPlinth * 0.98, 0],
        [L.rPlinth, L.plinthH * 0.28],
        [L.rPlinth * 0.93, L.plinthH * 0.72],
        [L.rPlinth * 0.80, L.plinthH],
        [0, L.plinthH]
    ];
    const plinthMesh = markNamedPart(makeMesh(
        'seabed_plinth',
        bakeConvexEdgeHighlight(makeLatheProfile(plinthProfile, lodSeg(22, 14))),
        matSeabed
    ));
    animGroup.add(plinthMesh);

    const reefBaseGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0.42 * S, 0], r: [1.32 * S, 0.48 * S, 1.24 * S] },
        { op: 'add', pos: [0.82 * S, 0.36 * S, 0.48 * S], r: [0.68 * S, 0.36 * S, 0.62 * S] },
        { op: 'add', pos: [-0.88 * S, 0.48 * S, -0.34 * S], r: [0.76 * S, 0.44 * S, 0.70 * S] },
        { op: 'add', pos: [0.16 * S, 0.38 * S, -0.92 * S], r: [0.72 * S, 0.40 * S, 0.62 * S] },
        { op: 'sub', pos: [-0.18 * S, 0.54 * S, -1.08 * S], r: 0.42 * S },
        { op: 'sub', pos: [0.96 * S, 0.46 * S, -0.58 * S], r: 0.34 * S }
    ], { resolution: 18, blend: 0.26 * S, noiseAmp: 0.032 * S, noiseFreq: 2.2, seed: 19 })));
    const reefBaseMesh = markNamedPart(makeMesh('basalt_reef_skirt', reefBaseGeo, matBasalt));
    reefBaseMesh.position.set(0, L.plinthH * 0.42, 0);
    animGroup.add(reefBaseMesh);

    // 2. Hero Central Hexagonal Basalt Pillar & Crown Tidepool
    const coreBotY = L.plinthH * 0.55;
    const coreShaftH = L.pillarH - coreBotY - L.capH * 0.65;
    const coreShaft = markNamedPart(makeMesh(
        'basalt_core_pillar',
        makeHexColumnGeo(L.rCore, coreShaftH, 0.048 * S),
        matBasalt
    ));
    coreShaft.position.set(0, coreBotY + coreShaftH * 0.5, 0);
    animGroup.add(coreShaft);

    const coreCapMesh = markNamedPart(makeMesh(
        'basalt_core_cap',
        makeHexColumnGeo(L.rCore * 0.90, L.capH, 0.032 * S),
        matBasaltRim
    ));
    coreCapMesh.position.set(0, L.pillarH - L.capH * 0.5, 0);
    animGroup.add(coreCapMesh);

    const tidepoolRim = makeMesh(
        'crown_tidepool_rim',
        makeHexColumnGeo(L.rCore * 0.72, 0.08 * S, 0.018 * S),
        matMoss
    );
    tidepoolRim.position.set(0, L.pillarH + 0.025 * S, 0);
    animGroup.add(tidepoolRim);

    const poolProfile = [
        [0, 0],
        [L.rCore * 0.62, 0],
        [L.rCore * 0.60, 0.045 * S],
        [0, 0.045 * S]
    ];
    const tidepoolWater = markNamedPart(makeMesh(
        'crown_tidepool_water',
        makeLatheProfile(poolProfile, lodSeg(16, 10)),
        matWater,
        false
    ));
    tidepoolWater.position.set(0, L.pillarH + 0.035 * S, 0);
    animGroup.add(tidepoolWater);

    // 3. Clustered Stepped Hexagonal Satellite Columns
    const colSpecs = [
        { ang: 0.35, dist: 0.88, rScale: 0.66, hFrac: 0.76, cap: true },
        { ang: 1.28, dist: 0.96, rScale: 0.58, hFrac: 0.52, cap: true },
        { ang: 2.15, dist: 0.90, rScale: 0.70, hFrac: 0.64, cap: true },
        { ang: 3.10, dist: 0.94, rScale: 0.62, hFrac: 0.82, cap: true },
        { ang: 4.18, dist: 0.86, rScale: 0.64, hFrac: 0.44, cap: false },
        { ang: 5.20, dist: 0.95, rScale: 0.56, hFrac: 0.68, cap: true },
        { ang: 0.82, dist: 1.38, rScale: 0.48, hFrac: 0.32, cap: false },
        { ang: 2.68, dist: 1.34, rScale: 0.52, hFrac: 0.38, cap: true },
        { ang: 4.72, dist: 1.36, rScale: 0.46, hFrac: 0.27, cap: false }
    ];

    const colAnchors = [];
    for (let i = 0; i < L.columnClusters; i++) {
        const sp = colSpecs[i];
        const rCol = L.rCore * sp.rScale;
        const colTopY = L.pillarH * sp.hFrac;
        const colH = Math.max(0.55 * S, colTopY - coreBotY);
        const cx = Math.cos(sp.ang) * sp.dist * S;
        const cz = Math.sin(sp.ang) * sp.dist * S;
        const tiltX = (rand() - 0.5) * 0.06;
        const tiltZ = (rand() - 0.5) * 0.06;

        const colMesh = markNamedPart(makeMesh(
            `basalt_col_${i + 1}`,
            makeHexColumnGeo(rCol, colH, 0.036 * S),
            i % 3 === 0 ? matBasaltRim : matBasalt
        ));
        colMesh.position.set(cx, coreBotY + colH * 0.5, cz);
        colMesh.rotation.set(tiltX, sp.ang * 0.35, tiltZ);
        animGroup.add(colMesh);

        let topSurfaceY = coreBotY + colH;
        if (sp.cap) {
            const capSlabH = 0.11 * S;
            const capSlab = makeMesh(
                `basalt_col_cap_${i + 1}`,
                makeHexColumnGeo(rCol * 0.86, capSlabH, 0.022 * S),
                matBasaltRim
            );
            capSlab.position.set(cx, topSurfaceY + capSlabH * 0.35, cz);
            capSlab.rotation.set(tiltX, sp.ang * 0.35, tiltZ);
            animGroup.add(capSlab);
            topSurfaceY += capSlabH * 0.85;
        }
        colAnchors.push({ x: cx, z: cz, topY: topSurfaceY, r: rCol, ang: sp.ang });
    }

    // 4. Hero Asymmetric Focal Accents: Overhanging Sea-Shelf & Sunken Mariner Mooring Ring + Medallion
    const shelfX = -L.rCore * 1.15;
    const shelfZ = -0.15 * S;
    const shelfButtressGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0, 0], r: [0.58 * S, 0.24 * S, 0.52 * S] },
        { op: 'add', pos: [0.34 * S, -0.22 * S, 0.05 * S], r: [0.42 * S, 0.36 * S, 0.40 * S] },
        { op: 'sub', pos: [-0.26 * S, -0.28 * S, 0.18 * S], r: 0.24 * S }
    ], { resolution: 14, blend: 0.16 * S, noiseAmp: 0.02 * S, seed: 41 })));
    const shelfButtress = markNamedPart(makeMesh('basalt_overhang_shelf', shelfButtressGeo, matBasaltRim));
    shelfButtress.position.set(shelfX, L.shelfH, shelfZ);
    animGroup.add(shelfButtress);

    const anchorCol = colAnchors[0];
    const bandY = anchorCol.topY * 0.58;
    const bandGeo = makeHexColumnGeo(anchorCol.r * 1.07, 0.16 * S, 0.02 * S);
    const bronzeBand = markNamedPart(makeMesh('mariner_bronze_band', bandGeo, matBronze));
    bronzeBand.position.set(anchorCol.x, bandY, anchorCol.z);
    bronzeBand.rotation.y = anchorCol.ang * 0.35;
    animGroup.add(bronzeBand);

    const ringMountPos = [anchorCol.x + 0.08 * S, bandY, anchorCol.z + anchorCol.r * 1.06];
    const ringLug = makeMesh('mariner_ring_lug', makeRoundedBox(0.14 * S, 0.16 * S, 0.14 * S, 0.025 * S, 2, 2.5), matBronze);
    ringLug.position.set(ringMountPos[0], ringMountPos[1], ringMountPos[2]);
    animGroup.add(ringLug);

    const ringPts = [];
    const rRing = 0.17 * S;
    for (let k = 0; k < 14; k++) {
        const a = (k / 14) * Math.PI * 2;
        ringPts.push([
            ringMountPos[0] + Math.cos(a) * rRing,
            ringMountPos[1] - rRing * 0.72 + Math.sin(a) * rRing,
            ringMountPos[2] + 0.08 * S + Math.sin(a) * 0.03 * S
        ]);
    }
    const mooringRing = markNamedPart(makeMesh(
        'mariner_mooring_ring',
        makeTaperedTube(ringPts, 0.034 * S, 16, 8, { closed: true }),
        matBronze
    ));
    animGroup.add(mooringRing);

    const chainEndPos = [anchorCol.x + 0.24 * S, L.plinthH + 0.14 * S, anchorCol.z + anchorCol.r * 1.32];
    const chainMidPos = [
        (ringMountPos[0] + chainEndPos[0]) * 0.5 + 0.06 * S,
        (ringMountPos[1] - rRing * 1.6 + chainEndPos[1]) * 0.5 - 0.14 * S,
        (ringMountPos[2] + 0.08 * S + chainEndPos[2]) * 0.5 + 0.06 * S
    ];
    makeStrutBetween('mariner_chain_upper', [ringMountPos[0], ringMountPos[1] - rRing * 1.65, ringMountPos[2] + 0.08 * S], chainMidPos, 0.032 * S, matBronze, { parent: animGroup, embed: 0.025 * S });
    makeStrutBetween('mariner_chain_lower', chainMidPos, chainEndPos, 0.032 * S, matBronze, { parent: animGroup, embed: 0.03 * S });

    // Sunken Maritime Compass Medallion on Front Basalt Core
    const rPlaque = 0.26 * S;
    const plaqueGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.04 * S],
        [rPlaque, -0.04 * S],
        [rPlaque * 1.03, 0.015 * S],
        [rPlaque * 0.94, 0.045 * S],
        [0, 0.045 * S]
    ], lodSeg(18, 12)));
    plaqueGeo.rotateX(Math.PI * 0.5);
    const plaqueMesh = markNamedPart(makeMesh('mariner_compass_plaque', plaqueGeo, matBronze));
    plaqueMesh.position.set(0, L.pillarH * 0.64, L.rCore * 0.89);
    animGroup.add(plaqueMesh);

    const compassDecalMat = makeCanvasDecal('mat_mariner_compass_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
            bgColor: '#2B3A46', primaryColor: '#E5BC64', accentColor: glowHex
        });
    }, {
        width: 512, height: 512, clipCircle: true, roughness: 0.34, metalness: 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    mountSurfaceDecal('mariner_compass_face', plaqueMesh, compassDecalMat, [rPlaque * 1.68, rPlaque * 1.68], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
    });

    // 5. Moss Pads & Sea Pebbles (Always Present for Grounding)
    const pebbleGeo = makeSmoothBlob(0.18 * S, { wSeg: 9, hSeg: 7, amp: 0.14, scaleX: 1.35, scaleY: 0.68, scaleZ: 1.12 });
    const pebbleCoords = [
        [1.36, 0.84, 0.92], [-1.38, 0.78, 1.05], [0.42, 1.48, 0.86],
        [-0.58, -1.42, 1.02], [1.22, -1.04, 0.82], [-1.42, -0.58, 0.90]
    ];
    for (let p = 0; p < pebbleCoords.length; p++) {
        const [px, pz, ps] = pebbleCoords[p];
        const peb = makeMesh(`seabed_pebble_${p + 1}`, pebbleGeo, p % 2 === 0 ? matBasaltRim : matMoss);
        peb.position.set(px * S, L.plinthH + 0.04 * S, pz * S);
        peb.scale.setScalar(ps);
        peb.rotation.set(0.08 * (p - 2), p * 1.1, -0.06 * (p - 3));
        animGroup.add(peb);
    }
    pebbleGeo.dispose();

    // 6. Optional Coral Colonies, Bioluminescent Vent Buds, Barnacles & Kelp Fronds
    if (hasCoralAndVents) {
        const coralHostA = colAnchors[2] || colAnchors[0];
        const coralHostB = colAnchors[3] || colAnchors[1];
        const coralBranches = [
            { ox: coralHostA.x, oy: coralHostA.topY - 0.03 * S, oz: coralHostA.z, dx: -0.22, dy: 0.56, dz: 0.14, r: 0.075 },
            { ox: coralHostA.x, oy: coralHostA.topY - 0.03 * S, oz: coralHostA.z, dx: 0.18, dy: 0.44, dz: 0.18, r: 0.062 },
            { ox: coralHostA.x, oy: coralHostA.topY - 0.03 * S, oz: coralHostA.z, dx: -0.08, dy: 0.38, dz: -0.20, r: 0.056 },
            { ox: coralHostB.x, oy: coralHostB.topY - 0.03 * S, oz: coralHostB.z, dx: 0.24, dy: 0.50, dz: -0.16, r: 0.068 },
            { ox: coralHostB.x, oy: coralHostB.topY - 0.03 * S, oz: coralHostB.z, dx: -0.15, dy: 0.40, dz: -0.18, r: 0.058 },
            { ox: shelfX - 0.12 * S, oy: L.shelfH + 0.16 * S, oz: shelfZ + 0.06 * S, dx: -0.20, dy: 0.46, dz: 0.12, r: 0.064 }
        ];
        const polypTipGeo = makeSmoothBlob(0.082 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.1, scaleY: 0.9, scaleZ: 1.1 });
        for (let b = 0; b < coralBranches.length; b++) {
            const br = coralBranches[b];
            const p0 = [br.ox, br.oy, br.oz];
            const p1 = [br.ox + br.dx * 0.52 * S, br.oy + br.dy * 0.56 * S, br.oz + br.dz * 0.52 * S];
            const p2 = [br.ox + br.dx * S, br.oy + br.dy * S, br.oz + br.dz * S];
            const branchMesh = markNamedPart(makeMesh(
                `coral_branch_${b + 1}`,
                makeTaperedTube([p0, p1, p2], [br.r * S, br.r * 0.72 * S, br.r * 0.42 * S], 8, 7),
                matCoral
            ));
            animGroup.add(branchMesh);

            const tip = makeMesh(`coral_polyp_tip_${b + 1}`, polypTipGeo, b % 2 === 0 ? matGlow : matCoral, false);
            tip.position.set(p2[0], p2[1], p2[2]);
            animGroup.add(tip);
        }
        polypTipGeo.dispose();

        // Bioluminescent Vent Crystal Buds (Localized <= 10% Accent Area)
        const budGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0],
            [0.065 * S, 0],
            [0.082 * S, 0.10 * S],
            [0.052 * S, 0.28 * S],
            [0, 0.36 * S]
        ], 6)));
        const budSpots = [
            [0.14 * S, L.pillarH + 0.02 * S, -0.18 * S, 0.18, 0.25, 1.0],
            [-0.16 * S, L.pillarH + 0.02 * S, 0.12 * S, -0.22, -0.18, 0.85],
            [shelfX + 0.14 * S, L.shelfH + 0.14 * S, shelfZ - 0.14 * S, 0.24, -0.20, 0.92],
            [-0.14 * S, L.plinthH + 0.30 * S, -0.98 * S, -0.35, 0.15, 1.12],
            [0.18 * S, L.plinthH + 0.28 * S, -0.92 * S, -0.28, -0.22, 0.88]
        ];
        for (let c = 0; c < budSpots.length; c++) {
            const [bx, by, bz, rx, rz, bs] = budSpots[c];
            const bud = markNamedPart(makeMesh(`biolum_vent_bud_${c + 1}`, budGeo, matGlow, false));
            bud.position.set(bx, by, bz);
            bud.rotation.set(rx, c * 0.9, rz);
            bud.scale.setScalar(bs);
            animGroup.add(bud);
        }
        budGeo.dispose();

        // Calcified Barnacle Clusters Along Lower Tidal Zone
        const barnacleGeo = makeLatheProfile([
            [0, 0],
            [0.11 * S, 0],
            [0.085 * S, 0.08 * S],
            [0.055 * S, 0.11 * S],
            [0, 0.06 * S]
        ], 8);
        const barnacleSpots = [
            [L.rCore * 0.96, L.plinthH + 0.65 * S, 0.16 * S, 0, 0, -Math.PI * 0.44, 1.0],
            [L.rCore * 0.92, L.plinthH + 0.86 * S, 0.24 * S, 0.12, 0, -Math.PI * 0.42, 0.78],
            [-0.22 * S, L.plinthH + 0.78 * S, L.rCore * 0.95, Math.PI * 0.44, 0, 0.15, 0.92],
            [colAnchors[1].x, L.plinthH + 0.56 * S, colAnchors[1].z + colAnchors[1].r * 0.92, Math.PI * 0.42, 0, 0, 0.86]
        ];
        for (let k = 0; k < barnacleSpots.length; k++) {
            const [kx, ky, kz, rx, ry, rz, ks] = barnacleSpots[k];
            const bMesh = makeMesh(`tidal_barnacle_${k + 1}`, barnacleGeo, matBarnacle);
            bMesh.position.set(kx, ky, kz);
            bMesh.rotation.set(rx, ry, rz);
            bMesh.scale.setScalar(ks);
            animGroup.add(bMesh);
        }
        barnacleGeo.dispose();

        // Sweeping Kelp Ribbon Fronds Clamped Inside Seabed Plinth
        const kelpRoots = [
            [-1.18, 0.86, 1.65, 0.26, -0.18],
            [-1.36, 0.52, 1.25, 0.18, -0.24],
            [1.14, -0.82, 1.52, -0.22, 0.20],
            [0.72, -1.24, 1.38, -0.16, 0.26],
            [-0.86, -1.16, 1.48, 0.24, 0.18]
        ];
        for (let f = 0; f < kelpRoots.length; f++) {
            const [fx, fz, fh, swayX, swayZ] = kelpRoots[f];
            const y0 = L.plinthH - 0.04 * S;
            const pts = [
                [fx * S, y0, fz * S],
                [(fx + swayX * 0.45) * S, y0 + fh * 0.38 * S, (fz + swayZ * 0.45) * S],
                [(fx - swayX * 0.25) * S, y0 + fh * 0.74 * S, (fz + swayZ * 0.85) * S],
                [(fx + swayX * 0.55) * S, y0 + fh * S, (fz + swayZ * 1.15) * S]
            ];
            const frond = markNamedPart(makeMesh(
                `ocean_kelp_frond_${f + 1}`,
                makeTaperedTube(pts, [0.065 * S, 0.115 * S, 0.092 * S, 0.025 * S], 10, 6, { profile: 'ribbon', aspect: 0.22, normalHint: [0, 0, 1] }),
                matMoss
            ));
            animGroup.add(frond);
        }
    }

    // 7. Standard Hardware Interface Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.84], [0, 0, 0], { accepts: ['prop_small', 'vfx_status', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.pillarH + 0.08 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status', 'pickup'] });
    addSocket('familiar_perch', animGroup, [shelfX - 0.10 * S, L.shelfH + 0.24 * S, shelfZ], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });

    addAutoCollider([plinthMesh, reefBaseMesh], { name: 'col_basalt_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([coreShaft, coreCapMesh], { name: 'col_basalt_pillar', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'terrain' });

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