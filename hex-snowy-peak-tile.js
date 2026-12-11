// Asset: hex_snowy_peak_tile | Pack: hex_strategy_pack | OpenPoly3D V1.0 Recipe
// Archetype: hex_tile (#14) | Rig: static_diorama | Pointy-Top +Z (1.732m locked)

export const meta = {
    id: 'hex_snowy_peak_tile',
    name: 'Hex Snowy Peak Tile',
    pack: 'hex_strategy_pack',
    archetype: 'hex_tile',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 1.732,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['hex_grid_tile', 'mountain_barrier', 'alpine_peak'],
    sceneTags: ['hex', 'tile', 'strategy', 'snow', 'mountain', 'peak', 'arctic', 'alpine', 'tundra'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'alpine_glacier', options: ['alpine_glacier', 'frostbite_slate', 'twilight_aurora'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        elevationLevel: { type: 'number', group: 'proportion', default: 3, min: 1, max: 4, step: 1 },
        pineCount: { type: 'number', group: 'structure', default: 4, min: 0, max: 6, step: 1 },
        hasSummitCairn: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Alpine Glacier Peak', values: { colorway: 'alpine_glacier', accentColor: '', elevationLevel: 3, pineCount: 4, hasSummitCairn: true, nightMode: false } },
        compact_min: { label: 'Low Snow Foothills', values: { colorway: 'alpine_glacier', accentColor: '', elevationLevel: 1, pineCount: 0, hasSummitCairn: false, nightMode: false } },
        grand_max: { label: 'Grand Summit Massif', values: { colorway: 'frostbite_slate', accentColor: '', elevationLevel: 4, pineCount: 6, hasSummitCairn: true, nightMode: false } },
        night_or_state: { label: 'Aurora Beacon Peak', values: { colorway: 'twilight_aurora', accentColor: '#00E5FF', elevationLevel: 3, pineCount: 5, hasSummitCairn: true, nightMode: true } },
        alt_silhouette: { label: 'Windswept Frost Crag', values: { colorway: 'frostbite_slate', accentColor: '#FF9E2C', elevationLevel: 2, pineCount: 2, hasSummitCairn: false, nightMode: false } }
    },
    relatedAssets: ['hex_glacial_fjord_tile', 'hex_alpine_pine_forest_tile', 'hex_frozen_watchtower_tile', 'hex_ice_crystal_mine_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clampInt, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile, makeMat, makeMesh,
        makeBeveledExtrude, makeLatheProfile, makeFaceted, makeSmoothBlob,
        makeRoundedBox, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['alpine_glacier', 'frostbite_slate', 'twilight_aurora'], 'alpine_glacier');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const elevationLevel = clampInt(options.elevationLevel, 1, 4, 3);
    const pineCount = clampInt(options.pineCount, 0, 6, 4);
    const hasSummitCairn = options.hasSummitCairn !== undefined ? Boolean(options.hasSummitCairn) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, elevationLevel, pineCount, hasSummitCairn, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        alpine_glacier: {
            bedrock: '#46515E', rock: '#6C7A89', snow: '#EEF5FB', ice: '#8FD3F4',
            pine: '#2E6F40', bark: '#5A3A22', brass: '#D4A24C', glow: '#00E5FF'
        },
        frostbite_slate: {
            bedrock: '#353C46', rock: '#5A6573', snow: '#E4EFF7', ice: '#6EB8E6',
            pine: '#2B5B4A', bark: '#4B3220', brass: '#C79B4B', glow: '#FF9E2C'
        },
        twilight_aurora: {
            bedrock: '#3A3E54', rock: '#5C6482', snow: '#E8F0FA', ice: '#7CC6F2',
            pine: '#295F58', bark: '#4E3427', brass: '#D9A84E', glow: '#4DE8FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.alpine_glacier;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tierH = 0.105;
    const topY = (elevationLevel - 1) * tierH;
    const peakScale = 0.58 + elevationLevel * 0.16;
    const L = strictLayout({
        R: 1.0,
        skirtDepth: 0.355,
        capDepth: 0.055,
        tierH,
        topY,
        peakScale,
        mainPeakH: 0.62 * peakScale,
        twinPeakH: 0.44 * peakScale,
        rearSpurH: 0.34 * peakScale,
        apronY: 0.0
    });

    const matBedrock = makeMat('mat_hex_bedrock', 'stone_mineral', {
        color: pal.bedrock, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matRock = makeMat('mat_hex_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.86, metalness: 0.04,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matSnow = makeMat('mat_hex_snow', 'primary_surface', {
        color: pal.snow, roughness: 0.86, metalness: 0.01, aoMode: 'cool'
    });
    const matIce = makeMat('mat_hex_ice', 'secondary_trim', {
        color: pal.ice, roughness: 0.12, metalness: 0.18, hdrMetalness: 0.24, aoMode: 'cool'
    });
    const matPine = makeMat('mat_hex_pine', 'primary_surface', {
        color: pal.pine, roughness: 0.80, metalness: 0.02
    });
    const matBark = makeMat('mat_hex_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'bark'
    });
    const matBrass = makeMat('mat_hex_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.85
    });
    const matBeacon = makeMat('mat_hex_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.alpine_glacier;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hex_bedrock) matByName.mat_hex_bedrock.color.set(p.bedrock);
        if (matByName.mat_hex_rock) matByName.mat_hex_rock.color.set(p.rock);
        if (matByName.mat_hex_snow) matByName.mat_hex_snow.color.set(p.snow);
        if (matByName.mat_hex_ice) matByName.mat_hex_ice.color.set(p.ice);
        if (matByName.mat_hex_pine) matByName.mat_hex_pine.color.set(p.pine);
        if (matByName.mat_hex_bark) matByName.mat_hex_bark.color.set(p.bark);
        if (matByName.mat_hex_brass) matByName.mat_hex_brass.color.set(p.brass);
        if (matByName.mat_hex_beacon) {
            matByName.mat_hex_beacon.color.set(g);
            setDayEmissive(matByName.mat_hex_beacon, g, 0.35);
            setNightEmissive(matByName.mat_hex_beacon, g, 1.55);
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

    const skirtGeo = makeBeveledExtrude(makeHexPts(L.R), L.skirtDepth, 0.015, { axis: 'y', bevelSegments: 2 });
    const skirtMesh = markNamedPart(makeMesh('hex_bedrock_skirt', skirtGeo, matBedrock));
    skirtMesh.position.set(0, -0.40 + L.skirtDepth * 0.5, 0);
    animGroup.add(skirtMesh);
    skirtGeo.dispose();

    const capGeo = makeBeveledExtrude(makeHexPts(L.R * 0.992), L.capDepth, 0.012, { axis: 'y', bevelSegments: 2 });
    const capMesh = markNamedPart(makeMesh('hex_snow_cap', capGeo, matSnow));
    capMesh.position.set(0, -L.capDepth * 0.5, 0);
    animGroup.add(capMesh);
    capGeo.dispose();

    const tierRadii = [L.R * 0.992];
    for (let lv = 1; lv < elevationLevel; lv++) {
        const rTier = L.R * (0.81 - (lv - 1) * 0.13);
        tierRadii.push(rTier);
        const rockSlabH = L.tierH * 0.72 + 0.018;
        const snowSlabH = L.tierH * 0.36;
        const rockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHexPts(rTier), rockSlabH, 0.012, { axis: 'y', bevelSegments: 1 }));
        const rockTier = markNamedPart(makeMesh(`hex_terrace_rock_${lv}`, rockGeo, matRock));
        rockTier.position.set(0, (lv - 1) * L.tierH + rockSlabH * 0.5 - 0.016, 0);
        animGroup.add(rockTier);
        rockGeo.dispose();

        const snowGeo = makeBeveledExtrude(makeHexPts(rTier * 0.975), snowSlabH, 0.010, { axis: 'y', bevelSegments: 1 });
        const snowTier = markNamedPart(makeMesh(`hex_terrace_snow_${lv}`, snowGeo, matSnow));
        snowTier.position.set(0, lv * L.tierH - snowSlabH * 0.5, 0);
        animGroup.add(snowTier);
        snowGeo.dispose();
    }

    const evalTerrainY = (x, z) => {
        const dist = Math.hypot(x, z);
        for (let lv = elevationLevel - 1; lv >= 1; lv--) {
            if (dist <= tierRadii[lv] * 0.84) return lv * L.tierH;
        }
        return L.apronY;
    };

    const buildSnowyPeak = (prefix, px, pz, rBase, peakH, rotY, sx, sz) => {
        const baseY = evalTerrainY(px, pz) - 0.025;
        const spirePts = [
            [0, 0],
            [rBase, 0],
            [rBase * 0.88, peakH * 0.24],
            [rBase * 0.66, peakH * 0.50],
            [rBase * 0.38, peakH * 0.76],
            [rBase * 0.14, peakH * 0.93],
            [0, peakH]
        ];
        const spireGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(spirePts, 7, [sx, 1.0, sz])));
        const spireMesh = markNamedPart(makeMesh(`${prefix}_spire`, spireGeo, matRock));
        spireMesh.position.set(px, baseY, pz);
        spireMesh.rotation.y = rotY;
        animGroup.add(spireMesh);
        spireGeo.dispose();

        const capStart = peakH * 0.46;
        const capPts = [
            [0, capStart + 0.01],
            [rBase * 0.72, capStart],
            [rBase * 0.62, peakH * 0.58],
            [rBase * 0.42, peakH * 0.78],
            [rBase * 0.17, peakH * 0.94],
            [0, peakH + 0.018]
        ];
        const snowCapGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(capPts, 7, [sx, 1.0, sz])));
        const snowCapMesh = markNamedPart(makeMesh(`${prefix}_snowcap`, snowCapGeo, matSnow));
        snowCapMesh.position.set(px, baseY, pz);
        snowCapMesh.rotation.y = rotY + 0.12;
        animGroup.add(snowCapMesh);
        snowCapGeo.dispose();
    };

    buildSnowyPeak('hex_main_peak', -0.14, -0.22, 0.30, L.mainPeakH, 0.35, 1.08, 0.94);
    buildSnowyPeak('hex_twin_crag', 0.24, -0.18, 0.22, L.twinPeakH, 1.15, 0.96, 1.06);
    buildSnowyPeak('hex_rear_spur', -0.02, -0.44, 0.16, L.rearSpurH, 2.25, 1.12, 0.88);

    const icePoolPts = [
        [0.0, -0.14], [0.14, -0.10], [0.18, 0.02], [0.11, 0.13],
        [-0.06, 0.14], [-0.16, 0.04], [-0.13, -0.09]
    ];
    const icePoolGeo = makeBeveledExtrude(icePoolPts, 0.028, 0.008, { axis: 'y', bevelSegments: 1 });
    const icePoolMesh = markNamedPart(makeMesh('hex_glacial_pool', icePoolGeo, matIce));
    const poolBaseY = evalTerrainY(0.28, 0.28);
    icePoolMesh.position.set(0.28, poolBaseY + 0.004, 0.28);
    icePoolMesh.rotation.y = -0.32;
    animGroup.add(icePoolMesh);
    icePoolGeo.dispose();

    const bankGeo = makeSmoothBlob(0.11, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.5, scaleY: 0.42, scaleZ: 0.85, seed: 17 });
    const bankMesh = makeMesh('hex_glacial_bank', bankGeo, matSnow);
    bankMesh.position.set(0.40, poolBaseY + 0.015, 0.16);
    bankMesh.rotation.y = 0.65;
    animGroup.add(bankMesh);
    bankGeo.dispose();

    const crysGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.062, 0)));
    const crystalSpots = [
        [0.14, 0.36, 0.72, 1.55, 0.22],
        [0.24, 0.42, 0.56, 1.25, -0.30],
        [-0.36, -0.18, 0.64, 1.40, 0.18]
    ];
    for (let i = 0; i < crystalSpots.length; i++) {
        const [cx, cz, sx, sy, rz] = crystalSpots[i];
        const cy = evalTerrainY(cx, cz);
        const cMesh = makeMesh(`hex_ice_crystal_${i + 1}`, crysGeo, i === 0 ? matBeacon : matIce, false);
        cMesh.position.set(cx, cy + 0.045, cz);
        cMesh.scale.set(sx, sy, sx);
        cMesh.rotation.set((rand() - 0.5) * 0.28, i * 1.1, rz);
        animGroup.add(cMesh);
    }
    crysGeo.dispose();

    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.088, 0)));
    const boulderSpots = [
        [-0.44, 0.10, 1.10, 0.68, 0.92],
        [0.44, -0.06, 0.95, 0.62, 1.05],
        [-0.24, 0.42, 0.85, 0.55, 0.90],
        [0.18, -0.46, 1.00, 0.70, 0.88],
        [-0.34, -0.38, 0.90, 0.65, 0.96]
    ];
    for (let i = 0; i < boulderSpots.length; i++) {
        const [bx, bz, sx, sy, sz] = boulderSpots[i];
        const by = evalTerrainY(bx, bz);
        const bMesh = makeMesh(`hex_boulder_${i + 1}`, rockGeo, i % 2 === 0 ? matRock : matBedrock);
        bMesh.position.set(bx, by + 0.022, bz);
        bMesh.scale.set(sx, sy, sz);
        bMesh.rotation.set((rand() - 0.5) * 0.25, i * 1.25, (rand() - 0.5) * 0.25);
        animGroup.add(bMesh);
    }
    rockGeo.dispose();

    const driftGeo = makeSmoothBlob(0.10, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.35, scaleY: 0.36, scaleZ: 0.95, seed: 31 });
    const driftSpots = [
        [-0.18, 0.26, 0.4],
        [0.06, 0.48, -0.3],
        [0.36, -0.32, 1.1],
        [-0.46, -0.08, 0.8]
    ];
    for (let i = 0; i < driftSpots.length; i++) {
        const [dx, dz, ry] = driftSpots[i];
        const dy = evalTerrainY(dx, dz);
        const dMesh = makeMesh(`hex_snow_drift_${i + 1}`, driftGeo, matSnow);
        dMesh.position.set(dx, dy + 0.012, dz);
        dMesh.rotation.y = ry;
        animGroup.add(dMesh);
    }
    driftGeo.dispose();

    if (pineCount > 0) {
        const trunkGeo = new THREE.CylinderGeometry(0.016, 0.024, 0.08, 6);
        const lowerConeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [0.085, 0], [0.048, 0.085], [0, 0.11]
        ], 6)));
        const upperConeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [0.062, 0], [0.028, 0.075], [0, 0.105]
        ], 6)));
        const pineCapGeo = makeFaceted(makeLatheProfile([
            [0, 0.02], [0.050, 0.015], [0.024, 0.068], [0, 0.095]
        ], 6));

        const pineSpots = [
            [-0.46, 0.22, 1.05],
            [-0.34, 0.38, 0.92],
            [0.48, 0.10, 0.98],
            [-0.50, -0.14, 0.88],
            [0.42, -0.26, 0.95],
            [-0.10, 0.50, 0.86]
        ];
        for (let i = 0; i < pineCount; i++) {
            const [px, pz, sc] = pineSpots[i];
            const py = evalTerrainY(px, pz) - 0.01;
            const trk = makeMesh(`hex_pine_trunk_${i + 1}`, trunkGeo, matBark);
            trk.position.set(px, py + 0.036 * sc, pz);
            trk.scale.setScalar(sc);

            const low = makeMesh(`hex_pine_tier1_${i + 1}`, lowerConeGeo, matPine);
            low.position.set(px, py + 0.055 * sc, pz);
            low.scale.setScalar(sc);
            low.rotation.y = i * 0.9;

            const top = makeMesh(`hex_pine_tier2_${i + 1}`, upperConeGeo, matPine);
            top.position.set(px, py + 0.125 * sc, pz);
            top.scale.setScalar(sc);
            top.rotation.y = i * 0.9 + 0.5;

            const cap = makeMesh(`hex_pine_snow_${i + 1}`, pineCapGeo, matSnow);
            cap.position.set(px, py + 0.145 * sc, pz);
            cap.scale.setScalar(sc);
            cap.rotation.y = i * 0.9 + 0.5;

            animGroup.add(trk, low, top, cap);
        }
        trunkGeo.dispose(); lowerConeGeo.dispose(); upperConeGeo.dispose(); pineCapGeo.dispose();
    }

    if (hasSummitCairn) {
        const cx = 0.22;
        const cz = 0.16;
        const cy = evalTerrainY(cx, cz) - 0.012;

        const cairnBaseGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [0.072, 0], [0.064, 0.042], [0.048, 0.052], [0, 0.052]
        ], 6)));
        const cairnBase = markNamedPart(makeMesh('hex_cairn_base', cairnBaseGeo, matBedrock));
        cairnBase.position.set(cx, cy, cz);
        animGroup.add(cairnBase);
        cairnBaseGeo.dispose();

        const cairnMidGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [0.052, 0], [0.044, 0.038], [0, 0.042]
        ], 6)));
        const cairnMid = makeMesh('hex_cairn_mid', cairnMidGeo, matRock);
        cairnMid.position.set(cx, cy + 0.045, cz);
        cairnMid.rotation.y = 0.45;
        animGroup.add(cairnMid);
        cairnMidGeo.dispose();

        const lanternFrameGeo = makeRoundedBox(0.054, 0.068, 0.054, 0.008, { segments: 2, smoothness: 2.3 });
        const lanternFrame = markNamedPart(makeMesh('hex_beacon_frame', lanternFrameGeo, matBrass));
        lanternFrame.position.set(cx, cy + 0.112, cz);
        animGroup.add(lanternFrame);
        lanternFrameGeo.dispose();

        const lanternCoreGeo = makeRoundedBox(0.062, 0.038, 0.062, 0.006, { segments: 2, smoothness: 2.2 });
        const lanternCore = markNamedPart(makeMesh('hex_beacon_core', lanternCoreGeo, matBeacon, false));
        lanternCore.position.set(cx, cy + 0.112, cz);
        animGroup.add(lanternCore);
        lanternCoreGeo.dispose();

        const lanternCapGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [0.048, 0], [0.022, 0.026], [0, 0.036]
        ], 6)));
        const lanternCap = makeMesh('hex_beacon_cap', lanternCapGeo, matBrass);
        lanternCap.position.set(cx, cy + 0.142, cz);
        animGroup.add(lanternCap);
        lanternCapGeo.dispose();
    }

    addSocket('tile_center', animGroup, [0, L.topY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_hex_tile', type: 'box', parentNode: animGroup, layer: 'terrain' });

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