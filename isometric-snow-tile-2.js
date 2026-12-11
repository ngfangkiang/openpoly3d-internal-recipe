// Asset: isometric_snow_tile | Pack: hex_strategy_pack | OpenPoly3D V1.0 Recipe
// Pointy-Top +Z 1.732m isometric snow hex tile with stepped permafrost cliffs, snowdrifts, tiered snow-dusted pines, frozen ice pond & Nordic lantern.

export const meta = {
    id: 'isometric_snow_tile',
    name: 'Isometric Snow Tile',
    pack: 'hex_strategy_pack',
    archetype: 'hex_tile',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 1.732,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['hex_grid_tile', 'biome_wilderness'],
    sceneTags: ['hex', 'tile', 'isometric', 'snow', 'arctic', 'fjord', 'winter', 'pine', 'ice', 'strategy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'arctic_fjord', options: ['arctic_fjord', 'twilight_glacier', 'alpine_frost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        elevationLevel: { type: 'number', group: 'proportion', default: 2, min: 1, max: 4, step: 1 },
        pineCount: { type: 'number', group: 'structure', default: 4, min: 1, max: 6, step: 1 },
        hasIcePondAndLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Arctic Fjord Snow Tile', values: { colorway: 'arctic_fjord', accentColor: '', elevationLevel: 2, pineCount: 4, hasIcePondAndLantern: true, nightMode: false } },
        compact_min: { label: 'Flat Tundra Clearing', values: { colorway: 'arctic_fjord', accentColor: '', elevationLevel: 1, pineCount: 1, hasIcePondAndLantern: false, nightMode: false } },
        grand_max: { label: 'High Alpine Summit', values: { colorway: 'alpine_frost', accentColor: '', elevationLevel: 4, pineCount: 6, hasIcePondAndLantern: true, nightMode: false } },
        night_or_state: { label: 'Twilight Frost Beacon', values: { colorway: 'twilight_glacier', accentColor: '#00E5FF', elevationLevel: 3, pineCount: 5, hasIcePondAndLantern: true, nightMode: true } },
        alt_silhouette: { label: 'Windy Pine Ridge', values: { colorway: 'alpine_frost', accentColor: '#FF9E2C', elevationLevel: 3, pineCount: 3, hasIcePondAndLantern: false, nightMode: false } }
    },
    relatedAssets: ['isometric_frozen_river_hex', 'isometric_tundra_cabin_hex', 'isometric_glacial_crystal_hex', 'isometric_snowy_pine_ridge_hex'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clampInt, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeFaceted, makeSmoothBlob, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['arctic_fjord', 'twilight_glacier', 'alpine_frost'], 'arctic_fjord');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const elevationLevel = clampInt(options.elevationLevel, 1, 4, 2);
    const pineCount = clampInt(options.pineCount, 1, 6, 4);
    const hasIcePondAndLantern = options.hasIcePondAndLantern !== undefined ? Boolean(options.hasIcePondAndLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, elevationLevel, pineCount, hasIcePondAndLantern, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway, season: 'winter'
    });

    const PALETTES = {
        arctic_fjord: {
            bedrock: '#46515E', permafrost: '#6C7D91', snow: '#EEF5FB',
            ice: '#8FD3F4', bark: '#6E4726', pine: '#2E6F40', iron: '#3A414A', glow: '#FF9E2C'
        },
        twilight_glacier: {
            bedrock: '#343D4F', permafrost: '#586985', snow: '#DCE9F7',
            ice: '#6EC5F0', bark: '#523A2A', pine: '#285852', iron: '#2F3642', glow: '#00E5FF'
        },
        alpine_frost: {
            bedrock: '#565D66', permafrost: '#7F8A96', snow: '#F4F8FC',
            ice: '#A3DCF7', bark: '#7D522D', pine: '#367A4B', iron: '#434B54', glow: '#FFB347'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.arctic_fjord;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tierH = 0.13;
    const topY = (elevationLevel - 1) * tierH;
    const topTierRad = elevationLevel === 1 ? 0.96 : 1.0 * (0.80 - (elevationLevel - 2) * 0.14);
    const L = strictLayout({
        R: 1.0,
        skirtDepth: 0.348,
        permafrostH: 0.044,
        snowCapH: 0.052,
        tierH,
        topY,
        topTierRad,
        topApothem: topTierRad * 0.8660254,
        maxApothem: 0.74,
        elevationLevel,
        pineCount
    });

    const matBedrock = makeMat('mat_snow_bedrock', 'stone_mineral', {
        color: pal.bedrock, roughness: 0.90, metalness: 0.03,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matPermafrost = makeMat('mat_snow_permafrost', 'secondary_trim', {
        color: pal.permafrost, roughness: 0.84, metalness: 0.04,
        microTexture: true, microKind: 'stone'
    });
    const matSnow = makeMat('mat_snow_surface', 'primary_surface', {
        color: pal.snow, roughness: 0.88, metalness: 0.02, aoMode: 'cool'
    });
    const matIce = makeMat('mat_ice_glacier', 'glass_clear', {
        color: pal.ice, roughness: 0.12, metalness: 0.18,
        hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.08
    });
    const matBark = makeMat('mat_pine_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.76, metalness: 0.02,
        microTexture: true, microKind: 'bark'
    });
    const matPine = makeMat('mat_pine_foliage', 'primary_surface', {
        color: pal.pine, roughness: 0.80, metalness: 0.02
    });
    const matIron = makeMat('mat_lantern_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.84
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60,
        nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_snow_waystone_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.42;
        ctx.strokeStyle = '#DCE9F7';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#8FD3F4';
        ctx.lineWidth = w * 0.032;
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(cx + Math.cos(a) * rad * 0.86, cy + Math.sin(a) * rad * 0.86);
            ctx.stroke();
        }
        ctx.fillStyle = '#EEF5FB';
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.18, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.55, metalness: 0.08,
        dayEmissive: '#8FD3F4', dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.arctic_fjord;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_snow_bedrock) matByName.mat_snow_bedrock.color.set(p.bedrock);
        if (matByName.mat_snow_permafrost) matByName.mat_snow_permafrost.color.set(p.permafrost);
        if (matByName.mat_snow_surface) matByName.mat_snow_surface.color.set(p.snow);
        if (matByName.mat_ice_glacier) matByName.mat_ice_glacier.color.set(p.ice);
        if (matByName.mat_pine_bark) matByName.mat_pine_bark.color.set(p.bark);
        if (matByName.mat_pine_foliage) matByName.mat_pine_foliage.color.set(p.pine);
        if (matByName.mat_lantern_iron) matByName.mat_lantern_iron.color.set(p.iron);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.35);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.60);
        }
        if (matByName.mat_snow_waystone_decal) {
            setDayEmissive(matByName.mat_snow_waystone_decal, p.ice, 0.12);
            setNightEmissive(matByName.mat_snow_waystone_decal, g, 0.85);
        }
    });

    const makeHexPts = (rad) => {
        const pts = [];
        for (let i = 0; i < 6; i++) {
            const ang = i * (Math.PI / 3) + Math.PI / 6;
            pts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
        }
        return pts;
    };

    const hexApothemDist = (x, z) => Math.max(Math.abs(x), Math.abs(x) * 0.5 + Math.abs(z) * 0.8660254);

    const tierRadiusAt = (lv) => L.R * (0.80 - (lv - 1) * 0.14);

    const evalSurfaceY = (x, z) => {
        const d = hexApothemDist(x, z);
        for (let lv = L.elevationLevel - 1; lv >= 1; lv--) {
            if (d <= tierRadiusAt(lv) * 0.8660254 - 0.04) return lv * L.tierH;
        }
        return 0;
    };

    const clampInsideHex = (x, z, rObj) => {
        const limit = Math.max(0.12, L.maxApothem - rObj);
        const d = hexApothemDist(x, z);
        if (d <= limit || d < 1e-5) return [x, z];
        const s = limit / d;
        return [x * s, z * s];
    };

    // Primary: 3-strata Pointy-Top +Z hex plinth (-0.40m to +0.006m, exact 1.732m flat-to-flat)
    const skirtGeo = makeBeveledExtrude(makeHexPts(L.R), L.skirtDepth, 0.015, { axis: 'y', bevelSegments: 2 });
    const skirtMesh = markNamedPart(makeMesh('hex_bedrock_skirt', skirtGeo, matBedrock));
    skirtMesh.position.set(0, -0.40 + L.skirtDepth * 0.5, 0);
    animGroup.add(skirtMesh);
    skirtGeo.dispose();

    const frostBandGeo = makeBeveledExtrude(makeHexPts(L.R * 0.992), L.permafrostH, 0.010, { axis: 'y', bevelSegments: 2 });
    const frostBandMesh = markNamedPart(makeMesh('hex_permafrost_band', frostBandGeo, matPermafrost));
    frostBandMesh.position.set(0, -0.046, 0);
    animGroup.add(frostBandMesh);
    frostBandGeo.dispose();

    const capGeo = makeBeveledExtrude(makeHexPts(L.R * 0.984), L.snowCapH, 0.014, { axis: 'y', bevelSegments: 2 });
    const capMesh = markNamedPart(makeMesh('hex_snow_cap', capGeo, matSnow));
    capMesh.position.set(0, -0.020, 0);
    animGroup.add(capMesh);
    capGeo.dispose();

    // Primary: Stepped frost-cliff terraces with inset snow blankets
    for (let lv = 1; lv < L.elevationLevel; lv++) {
        const rTier = tierRadiusAt(lv);
        const cliffGeo = bakeConvexEdgeHighlight(
            makeBeveledExtrude(makeHexPts(rTier), L.tierH + 0.024, 0.012, { axis: 'y', bevelSegments: 2 })
        );
        const cliffMesh = markNamedPart(makeMesh(`hex_frost_cliff_${lv}`, cliffGeo, lv % 2 === 1 ? matPermafrost : matBedrock));
        cliffMesh.position.set(0, (lv - 0.5) * L.tierH - 0.016, 0);
        animGroup.add(cliffMesh);
        cliffGeo.dispose();

        const tSnowGeo = makeBeveledExtrude(makeHexPts(rTier * 0.964), 0.044, 0.014, { axis: 'y', bevelSegments: 2 });
        const tSnowMesh = markNamedPart(makeMesh(`hex_snow_terrace_${lv}`, tSnowGeo, matSnow));
        tSnowMesh.position.set(0, lv * L.tierH - 0.016, 0);
        animGroup.add(tSnowMesh);
        tSnowGeo.dispose();
    }

    // Secondary: Pillowy sculpted snowdrifts for organic diorama contour
    const driftGeo = makeSmoothBlob(0.16, { wSeg: 10, hSeg: 7, amp: 0.12, scaleX: 1.45, scaleY: 0.36, scaleZ: 1.05, seed: 11 });
    const driftSpecs = [
        [-0.22, -0.18, 0.92, 0.4],
        [0.24, 0.14, 0.85, -0.7],
        [-0.14, 0.32, 0.78, 1.1]
    ];
    for (const [idx, [dxRaw, dzRaw, dScale, dRot]] of driftSpecs.entries()) {
        const topReach = Math.max(0.14, L.topApothem - 0.18);
        const [dx, dz] = [dxRaw * Math.min(1, topReach / 0.36), dzRaw * Math.min(1, topReach / 0.36)];
        const sy = evalSurfaceY(dx, dz);
        const drift = makeMesh(`hex_snowdrift_${idx + 1}`, driftGeo, matSnow);
        drift.position.set(dx, sy - 0.008, dz);
        drift.scale.set(dScale, dScale, dScale);
        drift.rotation.y = dRot;
        animGroup.add(drift);
    }
    driftGeo.dispose();

    // Secondary: Glossy frozen ice pond + Nordic trail lantern (structure toggle)
    if (hasIcePondAndLantern) {
        const pondPts = [];
        const rPond = Math.min(0.19, L.topApothem * 0.44);
        for (let i = 0; i < 10; i++) {
            const a = (i / 10) * Math.PI * 2;
            const wobble = 1.0 + 0.14 * Math.sin(a * 2 + 0.5) + 0.08 * Math.cos(a * 3);
            pondPts.push([Math.cos(a) * rPond * wobble, Math.sin(a) * rPond * 0.82 * wobble]);
        }
        const pondX = 0.06;
        const pondZ = 0.05;
        const pondGeo = makeBeveledExtrude(pondPts, 0.026, 0.005, { axis: 'y', bevelSegments: 1 });
        const pondMesh = markNamedPart(makeMesh('hex_frozen_pond', pondGeo, matIce));
        pondMesh.position.set(pondX, L.topY + 0.002, pondZ);
        animGroup.add(pondMesh);
        pondGeo.dispose();

        const rimGeo = makeSmoothBlob(0.065, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.5, scaleY: 0.45, scaleZ: 0.9, seed: 27 });
        for (let r = 0; r < 3; r++) {
            const ra = (r / 3) * Math.PI * 2 + 0.6;
            const rx = pondX + Math.cos(ra) * (rPond + 0.015);
            const rz = pondZ + Math.sin(ra) * (rPond * 0.85 + 0.015);
            const rim = makeMesh(`hex_pond_snowbank_${r + 1}`, rimGeo, matSnow);
            rim.position.set(rx, L.topY + 0.006, rz);
            rim.rotation.y = -ra;
            animGroup.add(rim);
        }
        rimGeo.dispose();

        // Miniature timber & iron snow lantern post on top terrace
        const lDist = Math.min(0.26, Math.max(0.16, L.topApothem - 0.12));
        const lx = -lDist * 0.78;
        const lz = lDist * 0.62;
        const lBaseY = evalSurfaceY(lx, lz);

        const lPlinthGeo = makeRoundedBox(0.078, 0.036, 0.078, 0.010, 2);
        const lPlinth = makeMesh('hex_lantern_plinth', lPlinthGeo, matPermafrost);
        lPlinth.position.set(lx, lBaseY + 0.006, lz);
        animGroup.add(lPlinth);
        lPlinthGeo.dispose();

        const lPostGeo = makeRoundedBox(0.030, 0.24, 0.030, 0.006, 2);
        const lPost = markNamedPart(makeMesh('hex_lantern_post', lPostGeo, matBark));
        lPost.position.set(lx, lBaseY + 0.125, lz);
        animGroup.add(lPost);
        lPostGeo.dispose();

        const lArmGeo = makeRoundedBox(0.095, 0.022, 0.024, 0.005, 2);
        const lArm = makeMesh('hex_lantern_arm', lArmGeo, matIron);
        lArm.position.set(lx + 0.034, lBaseY + 0.228, lz);
        animGroup.add(lArm);
        lArmGeo.dispose();

        const lCoreGeo = makeLatheProfile([
            [0, 0], [0.022, 0.006], [0.028, 0.026], [0.022, 0.048], [0, 0.054]
        ], 8);
        const lCore = markNamedPart(makeMesh('hex_lantern_core', lCoreGeo, matGlow, false));
        lCore.position.set(lx + 0.068, lBaseY + 0.162, lz);
        animGroup.add(lCore);
        lCoreGeo.dispose();

        const lHoodGeo = makeLatheProfile([
            [0, 0], [0.040, 0.004], [0.028, 0.022], [0.008, 0.036], [0, 0.040]
        ], 8);
        const lHood = makeMesh('hex_lantern_hood', lHoodGeo, matIron);
        lHood.position.set(lx + 0.068, lBaseY + 0.210, lz);
        animGroup.add(lHood);
        lHoodGeo.dispose();
    }

    // Secondary: Snow-dusted tiered pine trees placed cleanly on valid terrace shelves
    const trunkGeo = makeLatheProfile([
        [0, 0], [0.030, 0], [0.024, 0.055], [0.018, 0.115], [0, 0.120]
    ], 8);
    const tier1Geo = makeLatheProfile([
        [0, 0], [0.115, 0.008], [0.095, 0.042], [0.048, 0.110], [0, 0.125]
    ], 8);
    const tier2Geo = makeLatheProfile([
        [0, 0], [0.090, 0.008], [0.072, 0.038], [0.034, 0.096], [0, 0.108]
    ], 8);
    const tier3Geo = makeLatheProfile([
        [0, 0], [0.064, 0.006], [0.048, 0.032], [0.016, 0.084], [0, 0.096]
    ], 8);
    const crownSnowGeo = makeSmoothBlob(0.044, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.15, scaleY: 0.55, scaleZ: 1.15, seed: 33 });

    const pineSlots = [
        [-0.48, -0.26, 1.05],
        [-0.36, -0.44, 0.88],
        [0.46, -0.32, 0.96],
        [-0.50, 0.20, 0.92],
        [0.44, 0.30, 0.84],
        [0.14, -0.54, 0.90]
    ];
    for (let i = 0; i < L.pineCount; i++) {
        const [rawX, rawZ, pScale] = pineSlots[i];
        const [tx, tz] = clampInsideHex(rawX, rawZ, 0.13 * pScale);
        const baseY = evalSurfaceY(tx, tz);
        const tiltX = (rand() - 0.5) * 0.06;
        const tiltZ = (rand() - 0.5) * 0.06;
        const yaw = rand() * Math.PI * 2;

        const trk = makeMesh(`hex_pine_trunk_${i + 1}`, trunkGeo, matBark);
        trk.position.set(tx, baseY - 0.012, tz);
        trk.scale.set(pScale, pScale, pScale);
        trk.rotation.set(tiltX, yaw, tiltZ);
        animGroup.add(trk);

        const t1 = makeMesh(`hex_pine_bough_low_${i + 1}`, tier1Geo, matPine);
        t1.position.set(tx, baseY + 0.055 * pScale, tz);
        t1.scale.set(pScale, pScale, pScale);
        t1.rotation.set(tiltX, yaw, tiltZ);
        animGroup.add(t1);

        const t2 = makeMesh(`hex_pine_bough_mid_${i + 1}`, tier2Geo, matPine);
        t2.position.set(tx, baseY + 0.130 * pScale, tz);
        t2.scale.set(pScale, pScale, pScale);
        t2.rotation.set(tiltX, yaw + 0.4, tiltZ);
        animGroup.add(t2);

        const t3 = makeMesh(`hex_pine_bough_top_${i + 1}`, tier3Geo, matPine);
        t3.position.set(tx, baseY + 0.195 * pScale, tz);
        t3.scale.set(pScale, pScale, pScale);
        t3.rotation.set(tiltX, yaw + 0.8, tiltZ);
        animGroup.add(t3);

        const cap = makeMesh(`hex_pine_snowcap_${i + 1}`, crownSnowGeo, matSnow);
        cap.position.set(tx, baseY + 0.258 * pScale, tz);
        cap.scale.set(pScale, pScale, pScale);
        animGroup.add(cap);
    }
    trunkGeo.dispose(); tier1Geo.dispose(); tier2Geo.dispose(); tier3Geo.dispose(); crownSnowGeo.dispose();

    // Tertiary: Faceted frost boulders, translucent glacier shards, edge pebbles & carved waystone decal
    const boulderGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.105, 0)));
    const iceShardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068, 0)));
    const pebbleGeo = makeFaceted(new THREE.DodecahedronGeometry(0.052, 0));

    const boulderCoords = [
        [0.34, 0.02, 1.05],
        [-0.18, -0.36, 0.92],
        [0.20, 0.42, 0.88],
        [-0.30, 0.36, 0.80]
    ];
    for (const [bi, [bxRaw, bzRaw, bScale]] of boulderCoords.entries()) {
        const [bx, bz] = clampInsideHex(bxRaw, bzRaw, 0.12 * bScale);
        const by = evalSurfaceY(bx, bz);
        const bMesh = makeMesh(`hex_frost_boulder_${bi + 1}`, boulderGeo, bi % 2 === 0 ? matPermafrost : matBedrock);
        bMesh.position.set(bx, by + 0.024 * bScale, bz);
        bMesh.scale.set(1.15 * bScale, 0.68 * bScale, 0.96 * bScale);
        bMesh.rotation.set((rand() - 0.5) * 0.25, rand() * Math.PI * 2, (rand() - 0.5) * 0.25);
        animGroup.add(bMesh);
    }

    const shardCoords = [
        [0.26, -0.14, 1.15],
        [0.31, -0.09, 0.82],
        [-0.24, -0.28, 0.95]
    ];
    for (const [si, [sxRaw, szRaw, sScale]] of shardCoords.entries()) {
        const [sx, sz] = clampInsideHex(sxRaw, szRaw, 0.08 * sScale);
        const sy = evalSurfaceY(sx, sz);
        const sMesh = makeMesh(`hex_glacier_shard_${si + 1}`, iceShardGeo, matIce, false);
        sMesh.position.set(sx, sy + 0.048 * sScale, sz);
        sMesh.scale.set(0.58 * sScale, 1.50 * sScale, 0.58 * sScale);
        sMesh.rotation.set((rand() - 0.5) * 0.32, si * 1.1 + 0.4, (rand() - 0.5) * 0.32);
        animGroup.add(sMesh);
    }

    for (let p = 0; p < 5; p++) {
        const pa = (p / 5) * Math.PI * 2 + 0.32;
        const [px, pz] = clampInsideHex(Math.cos(pa) * 0.58, Math.sin(pa) * 0.58, 0.07);
        const py = evalSurfaceY(px, pz);
        const peb = makeMesh(`hex_frost_pebble_${p + 1}`, pebbleGeo, p % 2 === 0 ? matPermafrost : matSnow);
        peb.position.set(px, py + 0.008, pz);
        peb.scale.set(1.20, 0.52, 0.92);
        peb.rotation.y = pa;
        animGroup.add(peb);
    }

    // Carved flat waystone slab with circular Nordic snowflake compass decal
    const [wx, wz] = clampInsideHex(-0.04, 0.48, 0.10);
    const wy = evalSurfaceY(wx, wz);
    const waystoneGeo = makeLatheProfile([
        [0, 0], [0.095, 0], [0.092, 0.034], [0.082, 0.042], [0, 0.042]
    ], 12);
    const waystoneMesh = markNamedPart(makeMesh('hex_waystone_slab', waystoneGeo, matBedrock));
    waystoneMesh.position.set(wx, wy - 0.008, wz);
    animGroup.add(waystoneMesh);
    mountSurfaceDecal('hex_waystone_compass_decal', waystoneMesh, matRuneDecal, [0.145, 0.145], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });
    waystoneGeo.dispose();

    boulderGeo.dispose(); iceShardGeo.dispose(); pebbleGeo.dispose();

    // Standard dynamic hex tile socket tracking elevated top plateau + analytical terrain collider
    addSocket('tile_center', animGroup, [0, L.topY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_hex_snow_tile', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}