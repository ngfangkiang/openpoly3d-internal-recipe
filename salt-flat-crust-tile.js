// Asset: salt_flat_crust_tile | Pack: hex_strategy_pack | OpenPoly3D V1.0 Recipe
// Pointy-top 1.732m evaporative salt flat hex tile with polygonal crust ridges, glossy brine pools, halite crystals, and optional survey beacon.

export const meta = {
    id: 'salt_flat_crust_tile',
    name: 'Salt Flat Crust Tile',
    pack: 'hex_strategy_pack',
    archetype: 'hex_tile',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 1.732,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['hex_grid_tile', 'biome_wilderness', 'resource_deposit'],
    sceneTags: ['hex', 'tile', 'strategy', 'salt_flat', 'playa', 'desert', 'brine', 'crystal', 'arid'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'salar_ivory', options: ['salar_ivory', 'pink_brine', 'alkali_dusk'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        elevationLevel: { type: 'number', group: 'proportion', default: 2, min: 1, max: 4, step: 1 },
        crystalClusters: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 1 },
        hasBrinePools: { type: 'boolean', group: 'structure', default: true },
        hasSurveyBeacon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Salar Ivory Playa',
            values: { colorway: 'salar_ivory', accentColor: '', elevationLevel: 2, crystalClusters: 4, hasBrinePools: true, hasSurveyBeacon: true, nightMode: false }
        },
        compact_min: {
            label: 'Flat Evaporite Pan',
            values: { colorway: 'salar_ivory', accentColor: '', elevationLevel: 1, crystalClusters: 2, hasBrinePools: false, hasSurveyBeacon: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Rose Salt Terrace',
            values: { colorway: 'pink_brine', accentColor: '', elevationLevel: 4, crystalClusters: 6, hasBrinePools: true, hasSurveyBeacon: true, nightMode: false }
        },
        night_or_state: {
            label: 'Bioluminescent Alkali Dusk',
            values: { colorway: 'alkali_dusk', accentColor: '#00E5FF', elevationLevel: 3, crystalClusters: 5, hasBrinePools: true, hasSurveyBeacon: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Wild Pink Brine Flats',
            values: { colorway: 'pink_brine', accentColor: '#FF9E2C', elevationLevel: 3, crystalClusters: 3, hasBrinePools: true, hasSurveyBeacon: false, nightMode: false }
        }
    },
    relatedAssets: ['oasis_palm_hex_tile', 'red_mesa_canyon_hex_tile', 'ancient_sandstone_obelisk_hex', 'brine_harvester_cart'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clampInt, pick, resolveHex, strictLayout, rand, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeBeveledExtrude, makeRoundedBox, makeFaceted,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['salar_ivory', 'pink_brine', 'alkali_dusk'], 'salar_ivory');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const elevationLevel = clampInt(options.elevationLevel, 1, 4, 2);
    const crystalClusters = clampInt(options.crystalClusters, 2, 6, 4);
    const hasBrinePools = options.hasBrinePools !== undefined ? Boolean(options.hasBrinePools) : true;
    const hasSurveyBeacon = options.hasSurveyBeacon !== undefined ? Boolean(options.hasSurveyBeacon) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, elevationLevel, crystalClusters, hasBrinePools, hasSurveyBeacon, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        salar_ivory: {
            bedrock: '#8E7B6A',
            crust: '#F2EFE6',
            crustAlt: '#E5DFD0',
            terrace: '#C9B9A6',
            brine: '#58C4D4',
            wood: '#8F623B',
            brass: '#D4A24C',
            glow: '#7CEEFF',
            lantern: '#FF9E2C'
        },
        pink_brine: {
            bedrock: '#84655E',
            crust: '#F6EAE6',
            crustAlt: '#EBD3CE',
            terrace: '#C49F98',
            brine: '#E88DA2',
            wood: '#7E5434',
            brass: '#D9A752',
            glow: '#FF9EC4',
            lantern: '#FF9E2C'
        },
        alkali_dusk: {
            bedrock: '#545B6B',
            crust: '#DCE4EE',
            crustAlt: '#C5D1DF',
            terrace: '#8A96A8',
            brine: '#3E9AB8',
            wood: '#6A4C36',
            brass: '#C99B48',
            glow: '#00E5FF',
            lantern: '#FFAE42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.salar_ivory;
    const glowHex = resolveHex(accentColor, pal.glow);
    const lanternHex = resolveHex(accentColor, pal.lantern);

    const tierH = 0.13;
    const topY = (elevationLevel - 1) * tierH;
    const topTierRadius = elevationLevel === 1 ? 0.994 : (1.0 * (0.82 - (elevationLevel - 2) * 0.14));
    const topApothem = topTierRadius * 0.8660254;
    const topSafeR = Math.min(0.58, topApothem * 0.78);

    const L = strictLayout({
        R: 1.0,
        skirtDepth: 0.388,
        capDepth: 0.056,
        tierH,
        topY,
        topTierRadius,
        topApothem,
        topSafeR,
        apothemMax: 0.72,
        crustPlateH: 0.022,
        poolH: 0.020
    });

    const matBedrock = makeMat('mat_salt_bedrock', 'stone_mineral', {
        color: pal.bedrock, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matCrust = makeMat('mat_salt_crust', 'primary_surface', {
        color: pal.crust, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone'
    });
    const matCrustAlt = makeMat('mat_salt_crust_alt', 'secondary_trim', {
        color: pal.crustAlt, roughness: 0.84, metalness: 0.03,
        microTexture: true, microKind: 'stone'
    });
    const matTerrace = makeMat('mat_salt_terrace', 'stone_mineral', {
        color: pal.terrace, roughness: 0.89, metalness: 0.02,
        microTexture: true, microKind: 'stone'
    });
    const matBrine = makeMat('mat_brine_pool', 'glass_clear', {
        color: pal.brine, roughness: 0.10, metalness: 0.14,
        hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.08
    });
    const matWood = makeMat('mat_survey_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03,
        microTexture: true, microKind: 'wood'
    });
    const matBrass = makeMat('mat_survey_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56,
        hdrMetalness: 0.86
    });
    const matCrystal = makeMat('mat_halite_crystal', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    const matLantern = makeMat('mat_beacon_core', 'emissive_core', {
        color: lanternHex, roughness: 0.16, metalness: 0.08,
        emissive: lanternHex, emissiveIntensity: nightMode ? 1.60 : 0.35,
        dayEmissive: lanternHex, dayEmissiveIntensity: 0.35,
        nightEmissive: lanternHex, nightEmissiveIntensity: 1.60,
        nightUseAccent: true
    });

    const matBrineRipple = makeCanvasDecal('mat_brine_ripple_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        for (let r = 0; r < 3; r++) {
            ctx.beginPath();
            ctx.arc(cx, cy, w * (0.20 + r * 0.12), 0, Math.PI * 2);
            ctx.strokeStyle = r === 2 ? 'rgba(255,255,255,0.58)' : 'rgba(255,255,255,0.34)';
            ctx.lineWidth = r === 2 ? 8 : 5;
            ctx.stroke();
        }
        ctx.beginPath();
        ctx.arc(cx - w * 0.09, cy - h * 0.09, w * 0.08, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255,255,255,0.42)';
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.12, metalness: 0.10 });

    const matGaugeDecal = makeCanvasDecal('mat_brine_gauge_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F6F0E4';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#3A414A';
        ctx.lineWidth = 10;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        for (let i = 0; i < 6; i++) {
            const yy = 42 + i * 32;
            ctx.fillStyle = i % 2 === 0 ? '#2F6FD6' : '#3A414A';
            ctx.fillRect(24, yy, i % 2 === 0 ? 96 : 64, 10);
        }
        ctx.fillStyle = '#2E333B';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('NaCl', w * 0.68, h * 0.62, w * 0.45);
    }, { size: 256, transparent: false, roughness: 0.58, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.salar_ivory;
        const gHex = rHex(applied.accentColor, p.glow);
        const lHex = rHex(applied.accentColor, p.lantern);
        if (matByName.mat_salt_bedrock) matByName.mat_salt_bedrock.color.set(p.bedrock);
        if (matByName.mat_salt_crust) matByName.mat_salt_crust.color.set(p.crust);
        if (matByName.mat_salt_crust_alt) matByName.mat_salt_crust_alt.color.set(p.crustAlt);
        if (matByName.mat_salt_terrace) matByName.mat_salt_terrace.color.set(p.terrace);
        if (matByName.mat_brine_pool) matByName.mat_brine_pool.color.set(p.brine);
        if (matByName.mat_survey_wood) matByName.mat_survey_wood.color.set(p.wood);
        if (matByName.mat_survey_brass) matByName.mat_survey_brass.color.set(p.brass);
        if (matByName.mat_halite_crystal) {
            matByName.mat_halite_crystal.color.set(gHex);
            setDayEmissive(matByName.mat_halite_crystal, gHex, 0.18);
            setNightEmissive(matByName.mat_halite_crystal, gHex, 1.35);
        }
        if (matByName.mat_beacon_core) {
            matByName.mat_beacon_core.color.set(lHex);
            setDayEmissive(matByName.mat_beacon_core, lHex, 0.35);
            setNightEmissive(matByName.mat_beacon_core, lHex, 1.60);
        }
    });

    const makeHexPts = (rad, jitter = 0) => {
        const pts = [];
        for (let i = 0; i < 6; i++) {
            const ang = i * (Math.PI / 3) + Math.PI / 6;
            const rr = rad * (1 + (jitter > 0 ? (rand() - 0.5) * jitter : 0));
            pts.push([Math.cos(ang) * rr, Math.sin(ang) * rr]);
        }
        return pts;
    };

    const clampHexXZ = (x, z, maxApothem) => {
        const ap = Math.max(Math.abs(x), Math.abs(x) * 0.5 + Math.abs(z) * 0.8660254);
        if (ap <= maxApothem || ap < 1e-5) return [x, z];
        const s = maxApothem / ap;
        return [x * s, z * s];
    };

    // 1. Primary Dual-Strata 1.732m Pointy-Top Hex Base (skirt -0.40..-0.012m, cap -0.056..0.000m)
    const skirtGeo = makeBeveledExtrude(makeHexPts(L.R), L.skirtDepth, 0.015, { axis: 'y', bevelSegments: 2 });
    const skirtMesh = markNamedPart(makeMesh('hex_bedrock_skirt', skirtGeo, matBedrock));
    skirtMesh.position.set(0, -0.40 + L.skirtDepth * 0.5, 0);
    animGroup.add(skirtMesh);
    skirtGeo.dispose();

    const capGeo = makeBeveledExtrude(makeHexPts(L.R * 0.994), L.capDepth, 0.012, { axis: 'y', bevelSegments: 2 });
    const capMesh = markNamedPart(makeMesh('hex_salt_cap', capGeo, matCrust));
    capMesh.position.set(0, -L.capDepth * 0.5, 0);
    animGroup.add(capMesh);
    capGeo.dispose();

    // 2. Stepped Evaporative Salt Terraces (elevationLevel 2..4)
    for (let lv = 1; lv < elevationLevel; lv++) {
        const rTier = L.R * (0.82 - (lv - 1) * 0.14);
        const tDepth = L.tierH + 0.016;
        const tGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHexPts(rTier), tDepth, 0.015, { axis: 'y', bevelSegments: 2 }));
        const tMesh = markNamedPart(makeMesh(`hex_salt_terrace_${lv}`, tGeo, lv === elevationLevel - 1 ? matCrust : matTerrace));
        tMesh.position.set(0, lv * L.tierH - tDepth * 0.5, 0);
        animGroup.add(tMesh);
        tGeo.dispose();
    }

    // 3. Raised Polygonal Salt Crust Plates & Pressure Ridges on Top Plateau
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + 0.24;
        const dist = L.topSafeR * (0.56 + (i % 2) * 0.14);
        const [px, pz] = clampHexXZ(Math.cos(ang) * dist, Math.sin(ang) * dist, L.topSafeR * 0.86);
        const rPlate = Math.min(0.19, L.topSafeR * (0.31 + (i % 2) * 0.05));
        const plateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHexPts(rPlate, 0.08), L.crustPlateH, 0.006, { axis: 'y', bevelSegments: 1 }));
        const plateMesh = makeMesh(`salt_crust_plate_${i + 1}`, plateGeo, i % 2 === 0 ? matCrustAlt : matCrust);
        plateMesh.position.set(px, L.topY - L.crustPlateH * 0.5 + 0.009 + (i % 2) * 0.003, pz);
        plateMesh.rotation.set((rand() - 0.5) * 0.03, ang, (rand() - 0.5) * 0.03);
        animGroup.add(plateMesh);
        plateGeo.dispose();

        const ridgeLen = Math.min(0.22, L.topSafeR * 0.38);
        const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(ridgeLen, 0.024, 0.036, 0.009, 2));
        const ridgeMesh = makeMesh(`salt_pressure_ridge_${i + 1}`, ridgeGeo, matCrust);
        const rDist = L.topSafeR * 0.72;
        const [rx, rz] = clampHexXZ(Math.cos(ang + 0.52) * rDist, Math.sin(ang + 0.52) * rDist, L.topSafeR * 0.90);
        ridgeMesh.position.set(rx, L.topY + 0.004, rz);
        ridgeMesh.rotation.set((rand() - 0.5) * 0.06, ang + 1.05, (rand() - 0.5) * 0.06);
        animGroup.add(ridgeMesh);
        ridgeGeo.dispose();
    }

    // 4. Mirror-Glossy Shallow Brine Pools (with crust rims + concentric ripple decal)
    if (hasBrinePools) {
        const poolRadius = Math.min(0.18, L.topSafeR * 0.34);
        const [bx, bz] = clampHexXZ(L.topSafeR * 0.44, L.topSafeR * 0.32, L.topSafeR * 0.72);

        const rimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHexPts(poolRadius * 1.18, 0.06), 0.026, 0.007, { axis: 'y', bevelSegments: 1 }));
        const rimMesh = markNamedPart(makeMesh('brine_pool_rim_main', rimGeo, matCrust));
        rimMesh.position.set(bx, L.topY - 0.003, bz);
        animGroup.add(rimMesh);
        rimGeo.dispose();

        const poolGeo = makeBeveledExtrude(makeHexPts(poolRadius * 0.94, 0.05), L.poolH, 0.004, { axis: 'y', bevelSegments: 1 });
        const poolMesh = markNamedPart(makeMesh('brine_pool_main', poolGeo, matBrine, false));
        poolMesh.position.set(bx, L.topY + 0.004, bz);
        animGroup.add(poolMesh);
        poolGeo.dispose();

        mountSurfaceDecal('brine_ripple_main', poolMesh, matBrineRipple, [poolRadius * 1.35, poolRadius * 1.35], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        const subR = Math.min(0.12, L.topSafeR * 0.24);
        const [sx, sz] = clampHexXZ(-L.topSafeR * 0.36, L.topSafeR * 0.48, L.topSafeR * 0.74);
        const subRimGeo = makeBeveledExtrude(makeHexPts(subR * 1.20, 0.07), 0.022, 0.006, { axis: 'y', bevelSegments: 1 });
        const subRim = makeMesh('brine_pool_rim_sub', subRimGeo, matCrustAlt);
        subRim.position.set(sx, L.topY - 0.003, sz);
        animGroup.add(subRim);
        subRimGeo.dispose();

        const subPoolGeo = makeBeveledExtrude(makeHexPts(subR * 0.94, 0.05), 0.018, 0.003, { axis: 'y', bevelSegments: 1 });
        const subPool = makeMesh('brine_pool_sub', subPoolGeo, matBrine, false);
        subPool.position.set(sx, L.topY + 0.003, sz);
        animGroup.add(subPool);
        subPoolGeo.dispose();
    }

    // 5. Cubic & Faceted Halite Crystal Clusters + Evaporite Nodules
    const cubeCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.085, 0.14, 0.085, 0.012, 1)));
    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.062, 0)));
    const noduleGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.068, 0)));

    for (let i = 0; i < crystalClusters; i++) {
        const ang = (i / crystalClusters) * Math.PI * 2 + 0.85;
        const dist = L.topSafeR * (0.64 + (i % 2) * 0.14);
        const [cx, cz] = clampHexXZ(Math.cos(ang) * dist, Math.sin(ang) * dist, L.topSafeR * 0.86);

        const cMain = makeMesh(`halite_crystal_main_${i + 1}`, cubeCrystalGeo, matCrystal, false);
        const hScale = 0.85 + (i % 3) * 0.28;
        cMain.position.set(cx, L.topY + 0.045 * hScale, cz);
        cMain.scale.set(0.85, hScale, 0.85);
        cMain.rotation.set((rand() - 0.5) * 0.36, ang + 0.4, (rand() - 0.5) * 0.36);
        animGroup.add(cMain);

        const cSide = makeMesh(`halite_crystal_shard_${i + 1}`, shardGeo, matCrystal, false);
        const [sx, sz] = clampHexXZ(cx + Math.cos(ang + 1.2) * 0.055, cz + Math.sin(ang + 1.2) * 0.055, L.topSafeR * 0.90);
        cSide.position.set(sx, L.topY + 0.026, sz);
        cSide.scale.set(0.75, 1.25, 0.75);
        cSide.rotation.set(0.28, ang, -0.22);
        animGroup.add(cSide);
    }

    // Perimeter evaporite salt boulders on base shelf (4-view detail including back_34)
    for (let n = 0; n < 4; n++) {
        const na = (n / 4) * Math.PI * 2 + Math.PI / 6;
        const nr = elevationLevel > 1 ? 0.74 : 0.64;
        const [nx, nz] = clampHexXZ(Math.cos(na) * nr, Math.sin(na) * nr, L.apothemMax);
        const nod = makeMesh(`salt_evaporite_nodule_${n + 1}`, noduleGeo, n % 2 === 0 ? matTerrace : matCrustAlt);
        nod.position.set(nx, 0.018, nz);
        nod.scale.set(1.20, 0.58, 0.92);
        nod.rotation.set(0.08, na, -0.06);
        animGroup.add(nod);
    }
    cubeCrystalGeo.dispose();
    shardGeo.dispose();
    noduleGeo.dispose();

    // 6. Hero Asymmetric Focal Accent: Miniature Salt-Survey Beacon & Sample Crate
    if (hasSurveyBeacon) {
        const [bx, bz] = clampHexXZ(-L.topSafeR * 0.52, -L.topSafeR * 0.36, L.topSafeR * 0.76);
        const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.055, 0.16, 0.016, 2));
        const cairnBase = markNamedPart(makeMesh('survey_cairn_base', baseGeo, matTerrace));
        cairnBase.position.set(bx, L.topY + 0.016, bz);
        animGroup.add(cairnBase);
        baseGeo.dispose();

        const postH = 0.34;
        const postGeo = makeRoundedBox(0.044, postH, 0.044, 0.010, 2);
        const postMesh = markNamedPart(makeMesh('survey_beacon_post', postGeo, matWood));
        postMesh.position.set(bx, L.topY + postH * 0.5 + 0.015, bz);
        animGroup.add(postMesh);
        postGeo.dispose();

        const armGeo = makeRoundedBox(0.17, 0.036, 0.036, 0.008, 2);
        const armMesh = makeMesh('survey_beacon_arm', armGeo, matWood);
        armMesh.position.set(bx + 0.055, L.topY + postH - 0.025, bz);
        animGroup.add(armMesh);
        armGeo.dispose();

        makeStrutBetween(
            'survey_beacon_brace',
            [bx + 0.01, L.topY + postH - 0.12, bz],
            [bx + 0.10, L.topY + postH - 0.03, bz],
            0.012,
            matWood,
            { embed: 0.012, parent: animGroup }
        );

        const capLanternGeo = makeRoundedBox(0.082, 0.022, 0.082, 0.007, 2);
        const capLantern = makeMesh('survey_lantern_cap', capLanternGeo, matBrass);
        capLantern.position.set(bx + 0.115, L.topY + postH - 0.052, bz);
        animGroup.add(capLantern);
        capLanternGeo.dispose();

        const coreGeo = makeRoundedBox(0.056, 0.072, 0.056, 0.012, 2);
        const coreMesh = markNamedPart(makeMesh('survey_lantern_core', coreGeo, matLantern, false));
        coreMesh.position.set(bx + 0.115, L.topY + postH - 0.095, bz);
        animGroup.add(coreMesh);
        coreGeo.dispose();

        const footLanternGeo = makeRoundedBox(0.074, 0.018, 0.074, 0.006, 2);
        const footLantern = makeMesh('survey_lantern_base', footLanternGeo, matBrass);
        footLantern.position.set(bx + 0.115, L.topY + postH - 0.136, bz);
        animGroup.add(footLantern);
        footLanternGeo.dispose();

        const boardGeo = makeRoundedBox(0.11, 0.085, 0.020, 0.005, 2);
        const boardMesh = makeMesh('survey_gauge_board', boardGeo, matWood);
        boardMesh.position.set(bx, L.topY + 0.175, bz + 0.026);
        animGroup.add(boardMesh);
        boardGeo.dispose();

        mountSurfaceDecal('survey_gauge_face', boardMesh, matGaugeDecal, [0.092, 0.068], {
            face: '+z', surfaceOffset: 0.0045
        });

        const [kx, kz] = clampHexXZ(bx + 0.125, bz + 0.065, L.topSafeR * 0.84);
        const crateGeo = makeRoundedBox(0.115, 0.090, 0.095, 0.012, 2);
        const crateMesh = markNamedPart(makeMesh('salt_sample_crate', crateGeo, matWood));
        crateMesh.position.set(kx, L.topY + 0.036, kz);
        crateMesh.rotation.y = 0.32;
        animGroup.add(crateMesh);
        crateGeo.dispose();

        const bandGeo = makeRoundedBox(0.122, 0.020, 0.102, 0.005, 2);
        const bandMesh = makeMesh('salt_sample_crate_band', bandGeo, matBrass);
        bandMesh.position.set(kx, L.topY + 0.040, kz);
        bandMesh.rotation.y = 0.32;
        animGroup.add(bandMesh);
        bandGeo.dispose();
    }

    addSocket('tile_center', animGroup, [0, L.topY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_salt_flat_tile', type: 'box', parentNode: animGroup, layer: 'terrain' });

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