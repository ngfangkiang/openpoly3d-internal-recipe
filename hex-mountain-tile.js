// Asset: hex_mountain_tile | Pack: hex_strategy_pack | OpenPoly3D V1.0 Recipe
// Pointy-top 1.732m hex mountain tile with stepped cliff strata, faceted alpine peaks, pine groves, and watch beacon.
// Rig: static_diorama | Pivot: top-center (locked, y=0 mating plane, -0.40m bedrock skirt).

export const meta = {
    id: 'hex_mountain_tile',
    name: 'Hex Mountain Tile',
    pack: 'hex_strategy_pack',
    archetype: 'hex_tile',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 1.732,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['hex_grid_tile', 'biome_terrain'],
    sceneTags: ['hex', 'tile', 'strategy', 'mountain', 'alpine', 'peak', 'cliff', 'terrain'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'alpine_snow', options: ['alpine_snow', 'volcanic_basalt', 'autumn_highland'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        elevationLevel: { type: 'number', group: 'proportion', default: 3, min: 1, max: 4, step: 1 },
        peakCount: { type: 'number', group: 'structure', default: 3, min: 1, max: 4, step: 1 },
        hasPineGroves: { type: 'boolean', group: 'structure', default: true },
        hasWatchBeacon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Alpine Snow Peaks',
            values: { colorway: 'alpine_snow', accentColor: '', elevationLevel: 3, peakCount: 3, hasPineGroves: true, hasWatchBeacon: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Rocky Foothill',
            values: { colorway: 'alpine_snow', accentColor: '', elevationLevel: 1, peakCount: 1, hasPineGroves: false, hasWatchBeacon: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Highland Range',
            values: { colorway: 'autumn_highland', accentColor: '', elevationLevel: 4, peakCount: 4, hasPineGroves: true, hasWatchBeacon: true, nightMode: false }
        },
        night_or_state: {
            label: 'Volcanic Night Beacon',
            values: { colorway: 'volcanic_basalt', accentColor: '#FF9E2C', elevationLevel: 3, peakCount: 3, hasPineGroves: false, hasWatchBeacon: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Twin Timber Ridge',
            values: { colorway: 'autumn_highland', accentColor: '#00E5FF', elevationLevel: 2, peakCount: 2, hasPineGroves: true, hasWatchBeacon: false, nightMode: false }
        }
    },
    relatedAssets: ['hex_forest_tile', 'hex_river_bridge_tile', 'hex_mining_outpost_tile', 'hex_alpine_fortress_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clampInt, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile, makeMat, makeMesh,
        makeBeveledExtrude, makeLatheProfile, makeRoundedBox, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['alpine_snow', 'volcanic_basalt', 'autumn_highland'], 'alpine_snow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const elevationLevel = clampInt(options.elevationLevel, 1, 4, 3);
    const peakCount = clampInt(options.peakCount, 1, 4, 3);
    const hasPineGroves = options.hasPineGroves !== undefined ? Boolean(options.hasPineGroves) : true;
    const hasWatchBeacon = options.hasWatchBeacon !== undefined ? Boolean(options.hasWatchBeacon) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, elevationLevel, peakCount, hasPineGroves, hasWatchBeacon, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'hex_tile', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        alpine_snow: {
            bedrock: '#464E59', cap: '#56A846', rock: '#76808E', snow: '#EEF5FB',
            foliage: '#2E6F40', wood: '#7C5332', metal: '#4B535E', glint: '#8FD3F4', glow: '#FF9E2C'
        },
        volcanic_basalt: {
            bedrock: '#2B2A32', cap: '#524644', rock: '#3F3C46', snow: '#6B6572',
            foliage: '#6E4632', wood: '#4D3628', metal: '#3A414A', glint: '#C94E3B', glow: '#FF9E2C'
        },
        autumn_highland: {
            bedrock: '#4E4844', cap: '#7E9644', rock: '#7F7872', snow: '#E6DEC8',
            foliage: '#B85C32', wood: '#8A5B36', metal: '#6E5A44', glint: '#D4A24C', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.alpine_snow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tierH = 0.13;
    const capTopY = 0.004;
    const topY = (elevationLevel - 1) * tierH + capTopY;
    const L = strictLayout({
        R: 1.0,
        skirtDepth: 0.40,
        capH: 0.056,
        capTopY,
        tierH,
        topY,
        peakBaseH: 0.42 + elevationLevel * 0.09,
        elevationLevel,
        peakCount
    });

    const matBedrock = makeMat('mat_hex_bedrock', 'stone_mineral', {
        color: pal.bedrock, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matCap = makeMat('mat_hex_cap', 'primary_surface', {
        color: pal.cap, roughness: 0.85, metalness: 0.02
    });
    const matRock = makeMat('mat_mountain_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.88, metalness: 0.04, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matSnow = makeMat('mat_snow_cap', 'secondary_trim', {
        color: pal.snow, roughness: 0.72, metalness: 0.02
    });
    const matFoliage = makeMat('mat_pine_foliage', 'primary_surface', {
        color: pal.foliage, roughness: 0.82, metalness: 0.02
    });
    const matWood = makeMat('mat_timber_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'bark'
    });
    const matMetal = makeMat('mat_beacon_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56
    });
    const matGlint = makeMat('mat_mineral_glint', 'glass_clear', {
        color: pal.glint, roughness: 0.14, metalness: 0.26
    });
    const matGlow = makeMat('mat_beacon_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.alpine_snow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hex_bedrock) matByName.mat_hex_bedrock.color.set(p.bedrock);
        if (matByName.mat_hex_cap) matByName.mat_hex_cap.color.set(p.cap);
        if (matByName.mat_mountain_rock) matByName.mat_mountain_rock.color.set(p.rock);
        if (matByName.mat_snow_cap) matByName.mat_snow_cap.color.set(p.snow);
        if (matByName.mat_pine_foliage) matByName.mat_pine_foliage.color.set(p.foliage);
        if (matByName.mat_timber_wood) matByName.mat_timber_wood.color.set(p.wood);
        if (matByName.mat_beacon_metal) matByName.mat_beacon_metal.color.set(p.metal);
        if (matByName.mat_mineral_glint) matByName.mat_mineral_glint.color.set(p.glint);
        if (matByName.mat_beacon_glow) {
            matByName.mat_beacon_glow.color.set(g);
            setDayEmissive(matByName.mat_beacon_glow, g, 0.35);
            setNightEmissive(matByName.mat_beacon_glow, g, 1.55);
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

    const evalSurfaceY = (x, z, rFoot = 0.04) => {
        const hNorm = Math.max(Math.abs(x), Math.abs(x) * 0.5 + Math.abs(z) * 0.8660254) / 0.8660254;
        let ySurf = L.capTopY;
        for (let lv = 1; lv < elevationLevel; lv++) {
            const rTier = L.R * (0.82 - (lv - 1) * 0.13);
            if (hNorm + rFoot * 0.65 <= rTier) ySurf = lv * L.tierH + L.capTopY;
        }
        return ySurf;
    };

    // Primary: Pointy-top 1.732m bedrock skirt & inset biome cap
    const skirtGeo = makeBeveledExtrude(makeHexPts(L.R), L.skirtDepth, 0.014, { axis: 'y', bevelSegments: 2 });
    const skirtMesh = markNamedPart(makeMesh('hex_bedrock_skirt', skirtGeo, matBedrock));
    skirtMesh.position.set(0, -L.skirtDepth * 0.5, 0);
    animGroup.add(skirtMesh);
    skirtGeo.dispose();

    const capGeo = makeBeveledExtrude(makeHexPts(L.R * 0.986), L.capH, 0.012, { axis: 'y', bevelSegments: 2 });
    const capMesh = markNamedPart(makeMesh('hex_biome_cap', capGeo, matCap));
    capMesh.position.set(0, L.capTopY - L.capH * 0.5, 0);
    animGroup.add(capMesh);
    capGeo.dispose();

    // Secondary: Stepped cliff terraces for elevationLevel >= 2
    for (let lv = 1; lv < elevationLevel; lv++) {
        const rTier = L.R * (0.82 - (lv - 1) * 0.13);
        const tGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHexPts(rTier), L.tierH + 0.02, 0.014, { axis: 'y', bevelSegments: 2 }));
        const tMesh = markNamedPart(makeMesh(`hex_terrace_${lv}`, tGeo, lv === elevationLevel - 1 ? matCap : matRock));
        tMesh.position.set(0, lv * L.tierH + L.capTopY - (L.tierH + 0.02) * 0.5, 0);
        animGroup.add(tMesh);
        tGeo.dispose();
    }

    // Hero Mountain Peaks (faceted alpine spires + conforming snow caps + buttress spurs)
    const peakDefs = [
        { x: -0.12, z: -0.34, rBase: 0.28, hMult: 1.00, rotY: 0.35, sx: 1.06, sz: 0.94 },
        { x: 0.28, z: -0.18, rBase: 0.22, hMult: 0.78, rotY: 1.25, sx: 0.96, sz: 1.08 },
        { x: -0.36, z: 0.06, rBase: 0.20, hMult: 0.66, rotY: 2.40, sx: 1.04, sz: 0.92 },
        { x: -0.22, z: 0.30, rBase: 0.17, hMult: 0.54, rotY: 3.75, sx: 0.95, sz: 1.05 }
    ];

    for (let i = 0; i < peakCount; i++) {
        const pd = peakDefs[i];
        const peakTopY = L.topY + L.peakBaseH * pd.hMult;
        const peakBaseY = -0.016;
        const totalH = peakTopY - peakBaseY;

        const rockProfile = [
            [0, 0],
            [pd.rBase, 0],
            [pd.rBase * 0.90, totalH * 0.22],
            [pd.rBase * 0.66, totalH * 0.52],
            [pd.rBase * 0.38, totalH * 0.78],
            [pd.rBase * 0.11, totalH * 0.95],
            [0, totalH]
        ];
        const peakGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(rockProfile, 7, [pd.sx, 1.0, pd.sz])));
        const peakMesh = markNamedPart(makeMesh(`mountain_peak_${i + 1}`, peakGeo, matRock));
        peakMesh.position.set(pd.x, peakBaseY, pd.z);
        peakMesh.rotation.y = pd.rotY;
        animGroup.add(peakMesh);
        peakGeo.dispose();

        const snowStartH = totalH * 0.58;
        const snowProfile = [
            [0, snowStartH],
            [pd.rBase * 0.58 + 0.010, snowStartH + totalH * 0.03],
            [pd.rBase * 0.40 + 0.011, totalH * 0.78],
            [pd.rBase * 0.13 + 0.009, totalH * 0.955],
            [0, totalH + 0.012]
        ];
        const snowGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(snowProfile, 7, [pd.sx, 1.0, pd.sz])));
        const snowMesh = markNamedPart(makeMesh(`mountain_snowcap_${i + 1}`, snowGeo, matSnow));
        snowMesh.position.set(pd.x, peakBaseY, pd.z);
        snowMesh.rotation.y = pd.rotY;
        animGroup.add(snowMesh);
        snowGeo.dispose();

        const spurH = totalH * 0.42;
        const spurGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [pd.rBase * 0.52, 0], [pd.rBase * 0.34, spurH * 0.58], [pd.rBase * 0.10, spurH * 0.92], [0, spurH]
        ], 6, [1.1, 1.0, 0.85])));
        const spurAng = pd.rotY + 1.1;
        const spurMesh = makeMesh(`mountain_ridge_spur_${i + 1}`, spurGeo, matBedrock);
        spurMesh.position.set(pd.x + Math.cos(spurAng) * pd.rBase * 0.52, peakBaseY, pd.z + Math.sin(spurAng) * pd.rBase * 0.52);
        spurMesh.rotation.y = spurAng;
        animGroup.add(spurMesh);
        spurGeo.dispose();
    }

    // Center Alpine Pass Stepping Stones (keeps tile_center clear & grounded at L.topY)
    const passStoneGeo = makeRoundedBox(0.14, 0.036, 0.11, 0.014, 2);
    const passCoords = [
        [0.0, 0.0, 0.12, 1.18],
        [0.14, 0.14, 0.45, 0.92],
        [0.24, 0.30, -0.30, 0.85],
        [-0.08, 0.18, 0.62, 0.88],
        [0.10, -0.14, -0.55, 0.86]
    ];
    for (let s = 0; s < passCoords.length; s++) {
        const [sx, sz, sRot, sScale] = passCoords[s];
        const sy = evalSurfaceY(sx, sz, 0.05);
        const stMesh = makeMesh(`pass_stone_${s + 1}`, passStoneGeo, s === 0 ? matRock : matBedrock);
        stMesh.position.set(sx, sy - 0.014, sz);
        stMesh.scale.set(sScale, 1.0, sScale);
        stMesh.rotation.y = sRot;
        animGroup.add(stMesh);
    }
    passStoneGeo.dispose();

    // Scree Boulders & Glossy Alpine Quartz / Ice Seams (guarantees >= 0.22 PBR roughness spread)
    const boulderGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.085, 0)));
    const boulderCoords = [
        [0.06, -0.38, 1.15, 0.82],
        [-0.30, -0.16, 1.05, 0.78],
        [0.38, 0.04, 0.92, 0.72],
        [0.08, 0.42, 0.96, 0.68]
    ];
    for (let b = 0; b < boulderCoords.length; b++) {
        const [bx, bz, bsx, bsy] = boulderCoords[b];
        const by = evalSurfaceY(bx, bz, 0.07);
        const bMesh = makeMesh(`scree_boulder_${b + 1}`, boulderGeo, b % 2 === 0 ? matRock : matBedrock);
        bMesh.position.set(bx, by + 0.022, bz);
        bMesh.scale.set(bsx, bsy, 0.94);
        bMesh.rotation.set((rand() - 0.5) * 0.2, b * 1.15, (rand() - 0.5) * 0.2);
        animGroup.add(bMesh);
    }
    boulderGeo.dispose();

    const glintGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052, 0)));
    const glintCoords = [
        [0.16, -0.32, 0.4],
        [-0.24, -0.08, 1.6],
        [0.22, 0.08, 2.7]
    ];
    for (let g = 0; g < glintCoords.length; g++) {
        const [gx, gz, gAng] = glintCoords[g];
        const gy = evalSurfaceY(gx, gz, 0.04);
        const gMesh = makeMesh(`glint_vein_${g + 1}`, glintGeo, matGlint, false);
        gMesh.position.set(gx, gy + 0.032, gz);
        gMesh.scale.set(0.68, 1.38, 0.68);
        gMesh.rotation.set(0.22, gAng, -0.18);
        animGroup.add(gMesh);
    }
    glintGeo.dispose();

    // Perimeter Rim Pebbles (strictly inside apothem <= 0.72m)
    const pebbleGeo = makeFaceted(new THREE.DodecahedronGeometry(0.052, 0));
    for (let p = 0; p < 6; p++) {
        const pa = (p / 6) * Math.PI * 2 + 0.24;
        const pr = 0.58 + (p % 2) * 0.08;
        const px = Math.cos(pa) * pr;
        const pz = Math.sin(pa) * pr;
        const py = evalSurfaceY(px, pz, 0.04);
        const peb = makeMesh(`rim_pebble_${p + 1}`, pebbleGeo, p % 2 === 0 ? matRock : matBedrock);
        peb.position.set(px, py + 0.008, pz);
        peb.scale.set(1.12, 0.56, 0.88);
        peb.rotation.y = pa;
        animGroup.add(peb);
    }
    pebbleGeo.dispose();

    // Optional Structure: Miniature Tiered Alpine Pine Groves
    if (hasPineGroves) {
        const trunkGeo = new THREE.CylinderGeometry(0.016, 0.026, 0.11, 6);
        const tierLowGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [0.095, 0], [0.055, 0.08], [0, 0.14]
        ], 6)));
        const tierHighGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [0.072, 0], [0.036, 0.07], [0, 0.13]
        ], 6)));

        const pineSpots = [
            [0.44, -0.34, 1.05],
            [0.48, -0.14, 0.90],
            [-0.46, 0.28, 1.00],
            [-0.08, 0.50, 0.92]
        ];
        for (let t = 0; t < pineSpots.length; t++) {
            const [tx, tz, tScale] = pineSpots[t];
            const ty = evalSurfaceY(tx, tz, 0.04);
            const tiltX = (rand() - 0.5) * 0.06;
            const tiltZ = (rand() - 0.5) * 0.06;

            const trk = makeMesh(`alpine_pine_trunk_${t + 1}`, trunkGeo, matWood);
            trk.position.set(tx, ty + 0.036 * tScale, tz);
            trk.scale.setScalar(tScale);
            trk.rotation.set(tiltX, t * 0.9, tiltZ);

            const canLow = makeMesh(`alpine_pine_canopy_low_${t + 1}`, tierLowGeo, matFoliage);
            canLow.position.set(tx, ty + 0.078 * tScale, tz);
            canLow.scale.setScalar(tScale);
            canLow.rotation.set(tiltX, t * 1.1, tiltZ);

            const canHigh = makeMesh(`alpine_pine_canopy_high_${t + 1}`, tierHighGeo, matFoliage);
            canHigh.position.set(tx, ty + 0.155 * tScale, tz);
            canHigh.scale.setScalar(tScale);
            canHigh.rotation.set(tiltX, t * 1.1 + 0.5, tiltZ);

            animGroup.add(trk, canLow, canHigh);
        }
        trunkGeo.dispose();
        tierLowGeo.dispose();
        tierHighGeo.dispose();
    }

    // Optional Structure: Miniature Alpine Watch-Beacon Cairn & Lantern
    if (hasWatchBeacon) {
        const bx = 0.34;
        const bz = 0.26;
        const by = evalSurfaceY(bx, bz, 0.07);

        const cairnGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [0.095, 0], [0.082, 0.045], [0.068, 0.085], [0, 0.085]
        ], 6)));
        const cairnMesh = markNamedPart(makeMesh('watch_beacon_cairn', cairnGeo, matRock));
        cairnMesh.position.set(bx, by - 0.016, bz);
        animGroup.add(cairnMesh);
        cairnGeo.dispose();

        const postGeo = makeRoundedBox(0.038, 0.16, 0.038, 0.008, 2);
        const postMesh = makeMesh('watch_beacon_post', postGeo, matWood);
        postMesh.position.set(bx, by + 0.13, bz);
        animGroup.add(postMesh);
        postGeo.dispose();

        const frameGeo = makeRoundedBox(0.078, 0.088, 0.078, 0.010, 2);
        const frameMesh = markNamedPart(makeMesh('watch_beacon_frame', frameGeo, matMetal));
        frameMesh.position.set(bx, by + 0.23, bz);
        animGroup.add(frameMesh);
        frameGeo.dispose();

        const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044, 0)));
        const coreMesh = markNamedPart(makeMesh('watch_beacon_core', coreGeo, matGlow, false));
        coreMesh.position.set(bx, by + 0.235, bz);
        coreMesh.scale.set(0.95, 1.15, 0.95);
        animGroup.add(coreMesh);
        coreGeo.dispose();

        const capBGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [0.068, 0], [0.056, 0.018], [0.016, 0.052], [0, 0.062]
        ], 6)));
        const capBMesh = makeMesh('watch_beacon_cap', capBGeo, matMetal);
        capBMesh.position.set(bx, by + 0.270, bz);
        animGroup.add(capBMesh);
        capBGeo.dispose();
    }

    addSocket('tile_center', animGroup, [0, L.topY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_hex_mountain', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}