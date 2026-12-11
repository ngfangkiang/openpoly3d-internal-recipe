// Asset: translucent_ice_column | Pack: arctic_tundra | OpenPoly3D V1.0 Recipe
// Sculpted translucent glacial column with dual-layer optical core, snow-dusted permafrost plinth, and optional frost capital.

export const meta = {
    id: 'translucent_ice_column',
    name: 'Translucent Ice Column',
    pack: 'arctic_tundra',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['environment_pillar', 'translucent_ice', 'night_glow', 'equippable_sockets'],
    sceneTags: ['ice', 'column', 'pillar', 'arctic', 'glacier', 'crystal', 'translucent', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'glacial_cyan', options: ['glacial_cyan', 'aurora_mint', 'midnight_sapphire'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        columnHeight: { type: 'number', group: 'proportion', default: 3.6, min: 2.4, max: 4.8, step: 0.4 },
        shardClusters: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 1 },
        hasFrostCapital: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Glacial Cyan Pillar',
            values: { colorway: 'glacial_cyan', accentColor: '', columnHeight: 3.6, shardClusters: 4, hasFrostCapital: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Frost Spire',
            values: { colorway: 'glacial_cyan', accentColor: '', columnHeight: 2.4, shardClusters: 2, hasFrostCapital: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Sapphire Monolith',
            values: { colorway: 'midnight_sapphire', accentColor: '', columnHeight: 4.8, shardClusters: 6, hasFrostCapital: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Aurora Lit Column',
            values: { colorway: 'aurora_mint', accentColor: '#00E5FF', columnHeight: 4.0, shardClusters: 5, hasFrostCapital: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Shattered Glacier Spire',
            values: { colorway: 'midnight_sapphire', accentColor: '#5EEAD4', columnHeight: 4.4, shardClusters: 5, hasFrostCapital: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['arctic_ice_archway', 'frozen_rune_obelisk', 'glacier_crystal_cluster', 'nordic_frost_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
        makeSmoothBlob, makeImplicitBlob, makeTaperedTube, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['glacial_cyan', 'aurora_mint', 'midnight_sapphire'], 'glacial_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const columnHeight = clamp(options.columnHeight, 2.4, 4.8, 3.6);
    const shardClusters = clampInt(options.shardClusters, 2, 6, 4);
    const hasFrostCapital = options.hasFrostCapital !== undefined ? Boolean(options.hasFrostCapital) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, columnHeight, shardClusters, hasFrostCapital, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        glacial_cyan: {
            iceOuter: '#AEE8FF', iceCore: '#2B88B8', snow: '#EEF5FB',
            stone: '#6D7A8A', bronze: '#B89458', iron: '#3A4552', glow: '#00E5FF'
        },
        aurora_mint: {
            iceOuter: '#B8FFF0', iceCore: '#1F968B', snow: '#EAF9F6',
            stone: '#62787A', bronze: '#C4A05C', iron: '#32464B', glow: '#38F9D7'
        },
        midnight_sapphire: {
            iceOuter: '#9CC8FF', iceCore: '#2356A8', snow: '#E6EFFA',
            stone: '#5B6478', bronze: '#C89B54', iron: '#2F3647', glow: '#5EEAD4'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.glacial_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.28 * S;
    const collarH = 0.26 * S;
    const capitalTotalH = hasFrostCapital ? 0.56 * S : 0.72 * S;
    const shaftBaseY = plinthH + collarH - 0.07 * S;
    const shaftH = Math.max(1.35 * S, columnHeight * S - shaftBaseY - capitalTotalH * 0.78);
    const shaftTopY = shaftBaseY + shaftH;
    const coreCenterY = shaftBaseY + shaftH * 0.52;
    const bandY = shaftBaseY + shaftH * 0.27;
    const topMountY = hasFrostCapital ? shaftTopY + 0.52 * S : shaftTopY + 0.68 * S;

    const L = strictLayout({
        S,
        plinthH,
        rPlinth: 0.96 * S,
        collarH,
        rCollarBot: 0.68 * S,
        rCollarTop: 0.52 * S,
        shaftBaseY,
        shaftH,
        shaftTopY,
        rShaftBase: 0.44 * S,
        rShaftWaist: 0.34 * S,
        rShaftTop: 0.39 * S,
        rCore: 0.20 * S,
        coreCenterY,
        bandY,
        rBand: 0.385 * S,
        capNeckH: 0.24 * S,
        capSlabW: 1.06 * S,
        capSlabH: 0.18 * S,
        topMountY,
        shardClusters,
        hasFrostCapital
    });

    const matStone = makeMat('mat_permafrost_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matSnow = makeMat('mat_snow_drift', 'primary_surface', {
        color: pal.snow, roughness: 0.90, metalness: 0.0, aoMode: 'cool', aoBottom: 0.84, aoTop: 1.0
    });
    const matIceCore = makeMat('mat_ice_core', 'primary_surface', {
        color: pal.iceCore, roughness: 0.16, metalness: 0.16,
        clearcoat: 0.68, clearcoatRoughness: 0.12, transparentLayer: 'inner', aoMode: 'cool'
    });
    const matIceOuter = makeMat('mat_ice_translucent', 'glass_clear', {
        color: pal.iceOuter, roughness: 0.09, metalness: 0.12,
        transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide,
        clearcoat: 0.92, clearcoatRoughness: 0.06, renderOrder: 4, transparentLayer: 'outer', aoMode: 'cool'
    });
    const matBronze = makeMat('mat_arctic_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matIron = makeMat('mat_arctic_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84, microKind: 'metal'
    });
    const matFrostHeart = makeMat('mat_frost_heart', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matFrostHeart, { pulseHz: 0.55, pulseAmpRange: [0.84, 1.16] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.glacial_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_permafrost_stone) matByName.mat_permafrost_stone.color.set(p.stone);
        if (matByName.mat_snow_drift) matByName.mat_snow_drift.color.set(p.snow);
        if (matByName.mat_ice_core) matByName.mat_ice_core.color.set(p.iceCore);
        if (matByName.mat_ice_translucent) matByName.mat_ice_translucent.color.set(p.iceOuter);
        if (matByName.mat_arctic_bronze) matByName.mat_arctic_bronze.color.set(p.bronze);
        if (matByName.mat_arctic_iron) matByName.mat_arctic_iron.color.set(p.iron);
        if (matByName.mat_frost_heart) {
            matByName.mat_frost_heart.color.set(g);
            setDayEmissive(matByName.mat_frost_heart, g, 0.28);
            setNightEmissive(matByName.mat_frost_heart, g, 1.55);
        }
    });

    // 1. Stepped Permafrost Plinth & Snowdrift Base
    const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth * 1.02, L.plinthH * 0.28],
        [L.rPlinth * 0.94, L.plinthH * 0.86],
        [L.rPlinth * 0.86, L.plinthH],
        [0, L.plinthH]
    ], 8)), 0.12);
    const plinthStone = markNamedPart(makeMesh('ice_plinth_stone', plinthGeo, matStone));
    plinthStone.rotation.y = Math.PI / 8;
    animGroup.add(plinthStone);

    const snowMoundGeo = makeSmoothBlob(L.rPlinth * 0.82, {
        wSeg: 14, hSeg: 10, amp: 0.08, freq: 2.2, scaleX: 1.02, scaleY: 0.22, scaleZ: 0.98, seed: 11
    });
    const snowMound = markNamedPart(makeMesh('ice_snow_mound', snowMoundGeo, matSnow));
    snowMound.position.set(0, L.plinthH + 0.015 * S, 0);
    animGroup.add(snowMound);

    for (let i = 0; i < 3; i++) {
        const ang = i * ((Math.PI * 2) / 3) + 0.45;
        const dist = L.rPlinth * 0.56;
        const pGeo = makeSmoothBlob((0.20 + i * 0.025) * S, {
            wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.25, scaleY: 0.52, scaleZ: 1.05, seed: 21 + i
        });
        const pillow = makeMesh(`snow_pillow_${i + 1}`, pGeo, matSnow);
        pillow.position.set(Math.cos(ang) * dist, L.plinthH + 0.05 * S, Math.sin(ang) * dist);
        pillow.rotation.y = ang + (rand() - 0.5) * 0.2;
        animGroup.add(pillow);
    }

    // Chiseled permafrost accent boulders (asymmetric front-right and back-left)
    const boulderConfigs = [
        { name: 'frost_boulder_front', x: -0.54 * S, z: 0.44 * S, r: 0.21 * S, seed: 31 },
        { name: 'frost_boulder_back', x: 0.56 * S, z: -0.46 * S, r: 0.25 * S, seed: 47 }
    ];
    for (const bc of boulderConfigs) {
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
            { op: 'add', pos: [0, 0, 0], r: bc.r },
            { op: 'add', pos: [bc.r * 0.55, -bc.r * 0.15, bc.r * 0.2], r: bc.r * 0.72 },
            { op: 'sub', pos: [-bc.r * 0.3, bc.r * 0.65, -bc.r * 0.2], r: bc.r * 0.42 }
        ], { resolution: 16, blend: 0.08 * S, noiseAmp: 0.02 * S, seed: bc.seed })), 0.10);
        const bMesh = makeMesh(bc.name, bGeo, matStone);
        bMesh.position.set(bc.x, L.plinthH + bc.r * 0.34, bc.z);
        bMesh.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI, (rand() - 0.5) * 0.08);
        animGroup.add(bMesh);
    }

    // 2. Stepped Base Collar
    const collarGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rCollarBot, 0],
        [L.rCollarBot * 0.98, L.collarH * 0.45],
        [L.rCollarTop * 1.06, L.collarH * 0.85],
        [L.rCollarTop, L.collarH],
        [0, L.collarH]
    ], 8)), 0.14);
    const baseCollar = markNamedPart(makeMesh('ice_base_collar', collarGeo, matStone));
    baseCollar.position.set(0, L.plinthH - 0.02 * S, 0);
    baseCollar.rotation.y = Math.PI / 8;
    animGroup.add(baseCollar);

    // 3. Inner Glacial Prisms + Glowing Frost Heart Chamber (Visible through translucent outer shell)
    const lowerCoreH = L.shaftH * 0.38;
    const lowerCoreGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rCore * 1.18, 0],
        [L.rCore * 1.06, lowerCoreH * 0.55],
        [L.rCore * 0.76, lowerCoreH * 0.90],
        [L.rCore * 0.24, lowerCoreH],
        [0, lowerCoreH]
    ], 6)), 0.18);
    const lowerCore = markNamedPart(makeMesh('ice_core_lower', lowerCoreGeo, matIceCore));
    lowerCore.position.set(0, L.shaftBaseY + 0.04 * S, 0);
    lowerCore.rotation.y = Math.PI / 6;
    animGroup.add(lowerCore);

    const upperCoreH = L.shaftH * 0.32;
    const upperCoreBaseY = L.shaftBaseY + L.shaftH * 0.64;
    const upperCoreGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rCore * 0.26, 0],
        [L.rCore * 0.82, upperCoreH * 0.16],
        [L.rCore * 1.04, upperCoreH * 0.68],
        [L.rCore * 0.88, upperCoreH],
        [0, upperCoreH]
    ], 6)), 0.18);
    const upperCore = markNamedPart(makeMesh('ice_core_upper', upperCoreGeo, matIceCore));
    upperCore.position.set(0, upperCoreBaseY, 0);
    upperCore.rotation.y = Math.PI / 3;
    animGroup.add(upperCore);

    const heartH = L.shaftH * 0.24;
    const heartGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -heartH * 0.5],
        [L.rCore * 0.52, -heartH * 0.16],
        [L.rCore * 0.72, 0],
        [L.rCore * 0.48, heartH * 0.18],
        [0, heartH * 0.5]
    ], 6)), 0.22);
    const frostHeart = markNamedPart(makeMesh('ice_frost_heart', heartGeo, matFrostHeart, false));
    frostHeart.position.set(0, L.coreCenterY, 0);
    animGroup.add(frostHeart);

    // Physical glacial crystal veins bridging frostHeart to upper and lower inner cores
    makeStrutBetween('core_vein_lower', [0, L.shaftBaseY + lowerCoreH - 0.02 * S, 0], [0, L.coreCenterY - heartH * 0.36, 0], [0.032 * S, 0.022 * S], matIceCore, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('core_vein_upper', [0, L.coreCenterY + heartH * 0.36, 0], [0, upperCoreBaseY + 0.03 * S, 0], [0.022 * S, 0.032 * S], matIceCore, { parent: animGroup, embed: 0.02 * S });

    // 4. Hero Outer Translucent Ice Column Shell
    const outerShellGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rShaftBase, 0],
        [L.rShaftBase * 0.96, L.shaftH * 0.10],
        [L.rShaftWaist * 1.06, L.shaftH * 0.28],
        [L.rShaftWaist, L.shaftH * 0.52],
        [L.rShaftWaist * 1.04, L.shaftH * 0.74],
        [L.rShaftTop * 0.98, L.shaftH * 0.92],
        [L.rShaftTop, L.shaftH],
        [0, L.shaftH]
    ], 8)), 0.22);
    const outerShell = markNamedPart(makeMesh('ice_column_shell', outerShellGeo, matIceOuter));
    outerShell.position.set(0, L.shaftBaseY, 0);
    animGroup.add(outerShell);

    // Sculpted vertical glacial flute ribs hugging the outer translucent shell
    for (let i = 0; i < 4; i++) {
        const ang = i * (Math.PI * 0.5) + Math.PI * 0.25;
        const rRib = L.rShaftWaist * 0.96;
        const ribPts = [
            [Math.cos(ang) * (L.rShaftBase * 0.94), L.shaftBaseY + 0.04 * S, Math.sin(ang) * (L.rShaftBase * 0.94)],
            [Math.cos(ang) * rRib, L.shaftBaseY + L.shaftH * 0.50, Math.sin(ang) * rRib],
            [Math.cos(ang) * (L.rShaftTop * 0.94), L.shaftTopY - 0.05 * S, Math.sin(ang) * (L.rShaftTop * 0.94)]
        ];
        const ribGeo = makeTaperedTube(ribPts, [0.055 * S, 0.036 * S, 0.048 * S], 10, 6, { profile: 'd_trim', aspect: 0.85 });
        const ribMesh = makeMesh(`ice_flute_rib_${i + 1}`, ribGeo, matIceOuter, false);
        animGroup.add(ribMesh);
    }

    // 5. Flanking Crystal Shard Clusters (Structure Knob: shardClusters 2..6)
    for (let i = 0; i < L.shardClusters; i++) {
        const baseAng = (i / L.shardClusters) * Math.PI * 2 + 0.32;
        const hShard = (0.58 + (i % 3) * 0.22) * S;
        const rShard = (0.11 + (i % 2) * 0.032) * S;
        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0],
            [rShard, 0],
            [rShard * 0.92, hShard * 0.64],
            [rShard * 0.42, hShard * 0.86],
            [0, hShard]
        ], 6)), 0.20);
        const shard = makeMesh(`ice_base_shard_${i + 1}`, shardGeo, i % 2 === 0 ? matIceOuter : matIceCore);
        const dist = L.rCollarTop * 0.92;
        shard.position.set(Math.cos(baseAng) * dist, L.plinthH + L.collarH * 0.35, Math.sin(baseAng) * dist);
        const tilt = 0.26 + (i % 3) * 0.09;
        shard.rotation.set(Math.sin(baseAng) * tilt, baseAng, -Math.cos(baseAng) * tilt);
        animGroup.add(shard);
    }

    // 6. Mid-Shaft Arctic Bronze Collar Band, Rivets, Back Clasp & Front Rune Medallion
    const bandPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        bandPts.push([Math.cos(a) * L.rBand, Math.sin(a) * L.rBand]);
    }
    const bandHole = [];
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        bandHole.push([Math.cos(a) * (L.rBand - 0.055 * S), Math.sin(a) * (L.rBand - 0.055 * S)]);
    }
    const bandGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bandPts, 0.14 * S, 0.016 * S, {
        axis: 'y', cornerRadius: 0.015 * S, holes: [bandHole]
    }), 0.14);
    const bronzeBand = markNamedPart(makeMesh('arctic_bronze_band', bandGeo, matBronze));
    bronzeBand.position.set(0, L.bandY, 0);
    animGroup.add(bronzeBand);

    const rivetGeo = makeRoundedBox(0.048 * S, 0.048 * S, 0.036 * S, 0.012 * S, 1, 2.4);
    for (let i = 0; i < 4; i++) {
        const a = i * (Math.PI * 0.5) + Math.PI * 0.25;
        const rv = makeMesh(`band_rivet_${i + 1}`, rivetGeo, matIron);
        rv.position.set(Math.cos(a) * (L.rBand + 0.008 * S), L.bandY, Math.sin(a) * (L.rBand + 0.008 * S));
        rv.rotation.y = -a + Math.PI * 0.5;
        animGroup.add(rv);
    }
    rivetGeo.dispose();

    // Back-left asymmetric heavy iron clasp for back_34 richness
    const backClasp = makeMesh('band_clasp_back', makeRoundedBox(0.16 * S, 0.20 * S, 0.07 * S, 0.02 * S, 2, 2.5), matIron);
    backClasp.position.set(0, L.bandY, -(L.rBand + 0.012 * S));
    animGroup.add(backClasp);

    // Proud front +Z frost-rune medallion housing + 512px circular decal
    const rPlaque = 0.16 * S;
    const plaqueGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [rPlaque, 0],
        [rPlaque * 0.96, 0.045 * S],
        [rPlaque * 0.88, 0.058 * S],
        [0, 0.058 * S]
    ], 16), 0.14);
    const runePlaque = markNamedPart(makeMesh('arctic_rune_plaque', plaqueGeo, matBronze));
    runePlaque.rotation.x = Math.PI * 0.5;
    runePlaque.position.set(0, L.bandY, L.rBand - 0.008 * S);
    animGroup.add(runePlaque);

    const runeDecalMat = makeCanvasDecal('mat_arctic_rune_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
            bgColor: '#22364A', primaryColor: '#B8F2FF', accentColor: glowHex
        });
        ctx2d.save();
        ctx2d.translate(w * 0.5, h * 0.5);
        ctx2d.strokeStyle = '#EEF8FF';
        ctx2d.lineWidth = w * 0.028;
        for (let k = 0; k < 6; k++) {
            const a = (k / 6) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(0, 0);
            ctx2d.lineTo(Math.cos(a) * w * 0.34, Math.sin(a) * w * 0.34);
            ctx2d.stroke();
        }
        ctx2d.restore();
    }, {
        width: 512, height: 512, clipCircle: true, roughness: 0.28, metalness: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    mountSurfaceDecal('ice_col_rune_medallion', runePlaque, runeDecalMat, [rPlaque * 1.56, rPlaque * 1.56], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 7. Upper Termination: Frost Capital + Icicles + Asymmetric Side Lantern vs Natural Glacier Spire Crown
    if (L.hasFrostCapital) {
        const capNeckGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0],
            [L.rShaftTop * 1.04, 0],
            [L.rShaftTop * 1.32, L.capNeckH * 0.55],
            [L.rShaftTop * 1.48, L.capNeckH],
            [0, L.capNeckH]
        ], 8)), 0.14);
        const capitalNeck = markNamedPart(makeMesh('ice_capital_neck', capNeckGeo, matStone));
        capitalNeck.position.set(0, L.shaftTopY - 0.05 * S, 0);
        capitalNeck.rotation.y = Math.PI / 8;
        animGroup.add(capitalNeck);

        const capSlabY = L.shaftTopY + L.capNeckH - 0.06 * S;
        const capitalSlab = markNamedPart(makeMesh('ice_capital_slab', bakeConvexEdgeHighlight(makeRoundedBox(
            L.capSlabW, L.capSlabH, L.capSlabW, 0.045 * S, 2, 2.45
        ), 0.12), matStone));
        capitalSlab.position.set(0, capSlabY + L.capSlabH * 0.5, 0);
        animGroup.add(capitalSlab);

        const topSnowGeo = makeSmoothBlob(L.capSlabW * 0.44, {
            wSeg: 12, hSeg: 8, amp: 0.08, scaleX: 1.04, scaleY: 0.34, scaleZ: 1.02, seed: 73
        });
        const topSnow = makeMesh('capital_snow_cap', topSnowGeo, matSnow);
        topSnow.position.set(0, capSlabY + L.capSlabH + 0.02 * S, 0);
        animGroup.add(topSnow);

        // Hanging translucent icicles embedded into capital slab underside
        for (let i = 0; i < L.shardClusters; i++) {
            const ang = (i / L.shardClusters) * Math.PI * 2 + 0.4;
            const icicleLen = (0.30 + (i % 3) * 0.11) * S;
            const rIcicle = (0.046 + (i % 2) * 0.012) * S;
            const icGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                [0, 0],
                [rIcicle * 0.35, icicleLen * 0.25],
                [rIcicle * 0.85, icicleLen * 0.78],
                [rIcicle, icicleLen],
                [0, icicleLen]
            ], 6)), 0.16);
            const icicle = makeMesh(`capital_icicle_${i + 1}`, icGeo, matIceOuter, false);
            const rPos = L.capSlabW * 0.42;
            icicle.position.set(Math.cos(ang) * rPos, capSlabY - icicleLen + 0.03 * S, Math.sin(ang) * rPos);
            animGroup.add(icicle);
        }

        // Hero asymmetric side frost-lantern hanging from the +X capital eaves
        const armX0 = L.capSlabW * 0.46;
        const armX1 = L.capSlabW * 0.46 + 0.34 * S;
        const armY = capSlabY + L.capSlabH * 0.48;
        makeStrutBetween('lantern_bracket_arm', [armX0, armY, 0.14 * S], [armX1, armY + 0.04 * S, 0.14 * S], 0.026 * S, matIron, { parent: animGroup, embed: 0.025 * S });
        makeStrutBetween('lantern_bracket_brace', [armX0, capSlabY - 0.10 * S, 0.14 * S], [armX1 - 0.06 * S, armY + 0.02 * S, 0.14 * S], 0.020 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('lantern_chain', [armX1 - 0.03 * S, armY + 0.03 * S, 0.14 * S], [armX1 - 0.03 * S, armY - 0.18 * S, 0.14 * S], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });

        const lanCap = makeMesh('frost_lantern_cap', makeLatheProfile([
            [0, 0], [0.11 * S, 0], [0.06 * S, 0.08 * S], [0, 0.10 * S]
        ], 6), matBronze);
        lanCap.position.set(armX1 - 0.03 * S, armY - 0.24 * S, 0.14 * S);
        const lanCore = markNamedPart(makeMesh('frost_lantern_core', makeFaceted(makeLatheProfile([
            [0, 0], [0.068 * S, 0.02 * S], [0.075 * S, 0.14 * S], [0, 0.16 * S]
        ], 6)), matFrostHeart, false));
        lanCore.position.set(armX1 - 0.03 * S, armY - 0.39 * S, 0.14 * S);
        const lanBase = makeMesh('frost_lantern_base', makeLatheProfile([
            [0, 0], [0.06 * S, 0.03 * S], [0.095 * S, 0.06 * S], [0, 0.06 * S]
        ], 6), matBronze);
        lanBase.position.set(armX1 - 0.03 * S, armY - 0.43 * S, 0.14 * S);
        animGroup.add(lanCap, lanCore, lanBase);
    } else {
        // Natural jagged glacier spire crown (3 asymmetric translucent crystal peaks)
        const spireSpecs = [
            { name: 'glacier_spire_main', x: 0.02 * S, z: -0.02 * S, h: 0.78 * S, r: L.rShaftTop * 0.74, rx: 0.05, rz: -0.04, mat: matIceOuter },
            { name: 'glacier_spire_side_l', x: 0.18 * S, z: 0.10 * S, h: 0.54 * S, r: L.rShaftTop * 0.48, rx: 0.12, rz: -0.22, mat: matIceOuter },
            { name: 'glacier_spire_side_r', x: -0.17 * S, z: -0.12 * S, h: 0.46 * S, r: L.rShaftTop * 0.44, rx: -0.14, rz: 0.20, mat: matIceCore }
        ];
        for (const sp of spireSpecs) {
            const spGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                [0, 0],
                [sp.r, 0],
                [sp.r * 0.86, sp.h * 0.56],
                [sp.r * 0.36, sp.h * 0.84],
                [0, sp.h]
            ], 6)), 0.22);
            const spMesh = markNamedPart(makeMesh(sp.name, spGeo, sp.mat));
            spMesh.position.set(sp.x, L.shaftTopY - 0.12 * S, sp.z);
            spMesh.rotation.set(sp.rx, rand() * Math.PI, sp.rz);
            animGroup.add(spMesh);
        }
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.topMountY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('vfx_emitter', animGroup, [0, L.coreCenterY, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });

    addAutoCollider([plinthStone, baseCollar], { name: 'col_ice_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([outerShell], { name: 'col_ice_column', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'architecture' });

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