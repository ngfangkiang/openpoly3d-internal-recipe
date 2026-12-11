// Asset: tall_meadow_grass | Pack: nature | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi meadow tuft with sculpted 3D curved grass blades, foxtail seed plumes, wildflowers, mossy pebbles & wind-sway pivot.
// Rig: static_diorama (canopy_grass_pivot) | Sockets: tile_center, vfx_emitter

export const meta = {
    id: 'tall_meadow_grass',
    name: 'Tall Meadow Grass',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_scatter', 'wind_sway_ready', 'seasonal_palette', 'night_fireflies'],
    sceneTags: ['grass', 'meadow', 'foliage', 'nature', 'scatter', 'wildflower', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'spring_lush', options: ['spring_lush', 'golden_autumn', 'dew_emerald', 'sunlit_savanna'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeHeight: { type: 'number', group: 'proportion', default: 0.92, min: 0.55, max: 1.20, step: 0.05 },
        foliageSpread: { type: 'number', group: 'proportion', default: 0.46, min: 0.32, max: 0.62, step: 0.05 },
        hasWildflowers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Spring Meadow Tuft', values: { season: 'spring_lush', accentColor: '', bladeHeight: 0.92, foliageSpread: 0.46, hasWildflowers: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Trimmed Dew Clump', values: { season: 'dew_emerald', accentColor: '', bladeHeight: 0.55, foliageSpread: 0.32, hasWildflowers: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Lush Wildflower Patch', values: { season: 'spring_lush', accentColor: '#FFD54F', bladeHeight: 1.15, foliageSpread: 0.60, hasWildflowers: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Firefly Twilight Grass', values: { season: 'dew_emerald', accentColor: '#8CFF66', bladeHeight: 0.98, foliageSpread: 0.50, hasWildflowers: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Golden Autumn Reed', values: { season: 'golden_autumn', accentColor: '#FF9E2C', bladeHeight: 1.05, foliageSpread: 0.42, hasWildflowers: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['meadow_wildflower_cluster', 'mossy_forest_boulder', 'stylized_oak_tree', 'wooden_meadow_fence'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeSmoothBlob, makeTaperedTube, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeFoliageAlphaTexture, makeGroundFoliageClump,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['spring_lush', 'golden_autumn', 'dew_emerald', 'sunlit_savanna'], 'spring_lush');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeHeight = clamp(options.bladeHeight, 0.55, 1.20, 0.92);
    const foliageSpread = clamp(options.foliageSpread, 0.32, 0.62, 0.46);
    const hasWildflowers = options.hasWildflowers !== undefined ? Boolean(options.hasWildflowers) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.20, 1.0);

    setAppliedOptions({ season, accentColor, bladeHeight, foliageSpread, hasWildflowers, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway: season, season
    });

    const PALETTES = {
        spring_lush: {
            grassMain: '#56A846', grassLight: '#82C95A', grassDark: '#367A39',
            plume: '#E2C285', moss: '#4A9442', soil: '#6B4E37', stone: '#7C858F',
            petal: '#FFF6E5', pollen: '#FFB830', glow: '#B8FF5C'
        },
        golden_autumn: {
            grassMain: '#B98C36', grassLight: '#D8B254', grassDark: '#825F26',
            plume: '#E8CC88', moss: '#7B8236', soil: '#5E4430', stone: '#7A7873',
            petal: '#FF9E2C', pollen: '#D95B38', glow: '#FFB84D'
        },
        dew_emerald: {
            grassMain: '#2E8B57', grassLight: '#58B978', grassDark: '#1F5E3F',
            plume: '#B8D4A8', moss: '#347C56', soil: '#524438', stone: '#687680',
            petal: '#E4F5FF', pollen: '#FFD166', glow: '#76FF9A'
        },
        sunlit_savanna: {
            grassMain: '#9FA842', grassLight: '#CAD064', grassDark: '#6D782C',
            plume: '#EFE0A8', moss: '#7E8E3E', soil: '#8A6340', stone: '#8E8475',
            petal: '#FFE47A', pollen: '#E67E22', glow: '#FFE066'
        }
    };
    const pal = PALETTES[season] || PALETTES.spring_lush;
    const accentHex = resolveHex(accentColor, pal.petal);
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bladeH: bladeHeight * S,
        spread: foliageSpread * S,
        rMound: foliageSpread * 0.76 * S,
        moundH: 0.11 * S,
        moundTopY: 0.085 * S,
        swayPivotY: 0.055 * S,
        rBladeBase: 0.032 * S,
        rStem: 0.011 * S,
        rPlume: 0.026 * S,
        plumeLen: 0.16 * S,
        rStone: 0.095 * S,
        rFlower: 0.046 * S,
        rDew: 0.013 * S,
        hasWildflowers
    });

    const matSoil = makeMat('mat_meadow_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02, microKind: 'stone', aoBottom: 0.45, aoTop: 0.98
    });
    const matStone = makeMat('mat_meadow_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.02, microKind: 'stone', aoBottom: 0.50, aoTop: 1.0
    });
    const matMoss = makeMat('mat_meadow_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.82, metalness: 0.02, aoBottom: 0.48, aoTop: 1.02
    });
    const matGrassMain = makeMat('mat_grass_primary', 'primary_surface', {
        color: pal.grassMain, roughness: Math.min(0.62, roleProfile.roughnessLadder.foliageOrCloth || 0.56),
        metalness: 0.02, aoBottom: 0.46, aoTop: 1.06
    });
    const matGrassLight = makeMat('mat_grass_tip', 'secondary_trim', {
        color: pal.grassLight, roughness: 0.48, metalness: 0.02, aoBottom: 0.52, aoTop: 1.08
    });
    const matPlume = makeMat('mat_seed_plume', 'secondary_trim', {
        color: pal.plume, roughness: 0.72, metalness: 0.02, aoBottom: 0.58, aoTop: 1.06
    });
    const tuftTex = makeFoliageAlphaTexture('grass_tuft', {
        size: 256, seed: 42, baseColor: pal.grassDark, tipColor: pal.grassLight
    });
    const matUnderstory = makeMat('mat_grass_understory', 'primary_surface', {
        color: '#FFFFFF', map: tuftTex, alphaTest: 0.35, depthWrite: true,
        side: THREE.DoubleSide, roughness: 0.68, metalness: 0.0, aoBottom: 0.48, aoTop: 1.02
    });
    const matPetal = makeMat('mat_flower_petal', 'cloth_accent', {
        color: accentHex, roughness: 0.44, metalness: 0.02, aoBottom: 0.68, aoTop: 1.04
    });
    const matPollen = makeMat('mat_flower_pollen', 'secondary_trim', {
        color: pal.pollen, roughness: 0.38, metalness: 0.04
    });
    const matDewGlow = makeMat('mat_dew_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.16,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.spring_lush;
        const aHex = rHex(applied.accentColor, p.petal);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_meadow_soil) matByName.mat_meadow_soil.color.set(p.soil);
        if (matByName.mat_meadow_stone) matByName.mat_meadow_stone.color.set(p.stone);
        if (matByName.mat_meadow_moss) matByName.mat_meadow_moss.color.set(p.moss);
        if (matByName.mat_grass_primary) matByName.mat_grass_primary.color.set(p.grassMain);
        if (matByName.mat_grass_tip) matByName.mat_grass_tip.color.set(p.grassLight);
        if (matByName.mat_seed_plume) matByName.mat_seed_plume.color.set(p.plume);
        if (matByName.mat_flower_petal) matByName.mat_flower_petal.color.set(aHex);
        if (matByName.mat_flower_pollen) matByName.mat_flower_pollen.color.set(p.pollen);
        if (matByName.mat_dew_glow) {
            matByName.mat_dew_glow.color.set(gHex);
            setDayEmissive(matByName.mat_dew_glow, gHex, 0.16);
            setNightEmissive(matByName.mat_dew_glow, gHex, 1.65);
        }
    });

    // 1. Grounded Soil & Moss Diorama Plinth (bottom seated cleanly at y >= 0)
    const moundGeo = makeSmoothBlob(L.rMound, {
        wSeg: 12, hSeg: 8, amp: 0.08, freq: 2.2,
        scaleX: 1.08, scaleY: L.moundH / L.rMound, scaleZ: 0.96, seed: 11
    });
    const moundMesh = markNamedPart(makeMesh('meadow_soil_mound', moundGeo, matSoil));
    moundMesh.position.set(0, L.moundH * 0.52, 0);
    animGroup.add(moundMesh);

    const mossCushionSpecs = [
        [0.14 * S, 0.055 * S, 0.12 * S, 1.35, 0.52, 1.10, 21],
        [-0.16 * S, 0.052 * S, -0.09 * S, 1.20, 0.48, 1.25, 29],
        [-0.04 * S, 0.050 * S, 0.17 * S, 1.15, 0.44, 0.95, 37]
    ];
    for (const [mi, spec] of mossCushionSpecs.entries()) {
        const [mx, my, mz, sx, sy, sz, mSeed] = spec;
        const mGeo = makeSmoothBlob(L.rMound * 0.42, {
            wSeg: 8, hSeg: 6, amp: 0.10, freq: 2.4, scaleX: sx, scaleY: sy, scaleZ: sz, seed: mSeed
        });
        const mMesh = makeMesh(`meadow_moss_pad_${mi + 1}`, mGeo, matMoss);
        mMesh.position.set(mx, my, mz);
        animGroup.add(mMesh);
    }

    // Asymmetric grounded river pebbles
    const pebbleMainGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rStone, {
        wSeg: 8, hSeg: 6, amp: 0.12, freq: 2.0, scaleX: 1.22, scaleY: 0.68, scaleZ: 0.94, seed: 53
    })));
    const pebbleMain = markNamedPart(makeMesh('meadow_pebble_hero', pebbleMainGeo, matStone));
    pebbleMain.position.set(-L.rMound * 0.54, L.rStone * 0.52, L.rMound * 0.36);
    pebbleMain.rotation.set(0.05, 0.42, -0.08);
    animGroup.add(pebbleMain);

    const pebbleSubGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rStone * 0.62, {
        wSeg: 7, hSeg: 5, amp: 0.11, freq: 2.1, scaleX: 1.10, scaleY: 0.62, scaleZ: 1.05, seed: 61
    })));
    const pebbleSub = makeMesh('meadow_pebble_accent', pebbleSubGeo, matStone);
    pebbleSub.position.set(L.rMound * 0.48, L.rStone * 0.34, -L.rMound * 0.40);
    pebbleSub.rotation.set(-0.06, -0.55, 0.07);
    animGroup.add(pebbleSub);

    // 2. Zeroed Wind-Sway Pivot for Foliage Mass
    const canopyPivot = markNamedPart(mountPivotAtLocal('canopy_grass_pivot', animGroup, [0, L.swayPivotY, 0], {
        role: 'foliage_sway', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-12, 12], z: [-12, 12] },
        idleMotion: { swayAmpDeg: 4.5, swayHz: 0.55 }
    }));

    // 3. Grounded Alpha-Cutout Understory Clumps (deep ground-contact density)
    const understoryOffsets = [
        [0, -0.012 * S, 0, 0.25],
        [L.spread * 0.26, -0.015 * S, L.spread * 0.14, 1.35],
        [-L.spread * 0.22, -0.015 * S, -L.spread * 0.18, 2.45]
    ];
    for (const [ui, uo] of understoryOffsets.entries()) {
        const [ux, uy, uz, uRotY] = uo;
        const clump = makeGroundFoliageClump(`meadow_understory_${ui + 1}`, matUnderstory, {
            blades: 5, width: L.spread * 0.68, height: L.bladeH * 0.42, tiltDeg: 28, shadow: true
        });
        clump.position.set(ux, uy, uz);
        clump.rotation.y = uRotY;
        canopyPivot.add(clump);
    }

    // 4. Sculpted 3D Vinyl Grass Blades (3 concentric rings: inner tall spire, mid arch, outer drape)
    const windBiasX = 0.075 * S;
    const windBiasZ = 0.045 * S;
    const bladeRings = [
        { count: 5, rMin: 0.02, rMax: 0.16, hMin: 0.86, hMax: 1.00, flareMin: 0.18, flareMax: 0.34, wScale: 1.08 },
        { count: 7, rMin: 0.18, rMax: 0.42, hMin: 0.64, hMax: 0.84, flareMin: 0.38, flareMax: 0.62, wScale: 0.96 },
        { count: 6, rMin: 0.36, rMax: 0.62, hMin: 0.42, hMax: 0.60, flareMin: 0.60, flareMax: 0.85, wScale: 0.86 }
    ];

    let bladeIdx = 0;
    const dewAnchors = [];
    for (const [ringIdx, ring] of bladeRings.entries()) {
        for (let i = 0; i < ring.count; i++) {
            bladeIdx++;
            const ang = (i / ring.count) * Math.PI * 2 + ringIdx * 0.68 + (rand() - 0.5) * 0.34;
            const rBasePos = L.spread * (ring.rMin + rand() * (ring.rMax - ring.rMin));
            const bx = Math.cos(ang) * rBasePos;
            const bz = Math.sin(ang) * rBasePos;
            const hBlade = L.bladeH * (ring.hMin + rand() * (ring.hMax - ring.hMin));
            const flareDist = L.spread * (ring.flareMin + rand() * (ring.flareMax - ring.flareMin));
            const dirX = Math.cos(ang);
            const dirZ = Math.sin(ang);

            const p0 = [bx, -0.015 * S, bz];
            const p1 = [bx + dirX * flareDist * 0.16 + windBiasX * 0.25, hBlade * 0.34, bz + dirZ * flareDist * 0.16 + windBiasZ * 0.25];
            const p2 = [bx + dirX * flareDist * 0.54 + windBiasX * 0.65, hBlade * 0.72, bz + dirZ * flareDist * 0.54 + windBiasZ * 0.65];
            const p3 = [bx + dirX * flareDist + windBiasX, hBlade * (ringIdx === 2 ? 0.84 : 0.96), bz + dirZ * flareDist + windBiasZ];

            const rBase = L.rBladeBase * ring.wScale;
            const bGeo = makeTaperedTube([p0, p1, p2, p3], [rBase, rBase * 0.84, rBase * 0.48, rBase * 0.08], 7, 5, {
                profile: 'ribbon', aspect: 0.24, normalHint: [dirX, 0.25, dirZ], capEnds: true
            });
            const matBlade = (bladeIdx % 3 === 0) ? matGrassLight : matGrassMain;
            const bMesh = makeMesh(`grass_blade_${bladeIdx}`, bGeo, matBlade);
            if (bladeIdx <= 3) markNamedPart(bMesh);
            canopyPivot.add(bMesh);

            if (ringIdx === 1 && i % 2 === 0 && dewAnchors.length < 4) {
                dewAnchors.push([
                    (p2[0] + p3[0]) * 0.5,
                    (p2[1] + p3[1]) * 0.5 + L.rDew * 0.35,
                    (p2[2] + p3[2]) * 0.5
                ]);
            }
        }
    }

    // 5. Tall Foxtail Seed Plumes (Asymmetric Vertical Silhouette Focal Anchors)
    const plumeProfile = [
        [0, 0],
        [L.rPlume * 0.42, L.plumeLen * 0.10],
        [L.rPlume * 0.95, L.plumeLen * 0.32],
        [L.rPlume * 1.00, L.plumeLen * 0.56],
        [L.rPlume * 0.72, L.plumeLen * 0.80],
        [L.rPlume * 0.28, L.plumeLen * 0.95],
        [0, L.plumeLen]
    ];
    const plumeHeadGeo = makeLatheProfile(plumeProfile, 8);
    const plumeSpecs = [
        { ang: 0.45, dist: 0.14, hRatio: 1.08, lean: 0.22 },
        { ang: 2.15, dist: 0.18, hRatio: 0.98, lean: 0.25 },
        { ang: 4.10, dist: 0.16, hRatio: 0.92, lean: 0.24 }
    ];

    for (const [pi, ps] of plumeSpecs.entries()) {
        const dx = Math.cos(ps.ang), dz = Math.sin(ps.ang);
        const sx = dx * L.spread * ps.dist, sz = dz * L.spread * ps.dist;
        const sh = L.bladeH * ps.hRatio;
        const tipX = sx + dx * L.spread * ps.lean + windBiasX * 1.25;
        const tipY = sh;
        const tipZ = sz + dz * L.spread * ps.lean + windBiasZ * 1.25;

        const stemPts = [
            [sx, -0.015 * S, sz],
            [sx + dx * L.spread * ps.lean * 0.25 + windBiasX * 0.35, sh * 0.38, sz + dz * L.spread * ps.lean * 0.25 + windBiasZ * 0.35],
            [sx + dx * L.spread * ps.lean * 0.65 + windBiasX * 0.82, sh * 0.74, sz + dz * L.spread * ps.lean * 0.65 + windBiasZ * 0.82],
            [tipX, tipY, tipZ]
        ];
        const stemGeo = makeTaperedTube(stemPts, [L.rStem, L.rStem * 0.82, L.rStem * 0.64, L.rStem * 0.48], 6, 6, { capEnds: true });
        const stemMesh = makeMesh(`meadow_stalk_${pi + 1}`, stemGeo, matGrassLight);
        canopyPivot.add(stemMesh);

        const plumeMesh = markNamedPart(makeMesh(`meadow_seed_plume_${pi + 1}`, plumeHeadGeo, matPlume));
        plumeMesh.position.set(tipX, tipY - 0.012 * S, tipZ);
        const tanX = tipX - stemPts[2][0], tanY = tipY - stemPts[2][1], tanZ = tipZ - stemPts[2][2];
        const dirVec = new THREE.Vector3(tanX, tanY, tanZ).normalize();
        plumeMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dirVec);
        canopyPivot.add(plumeMesh);
    }
    plumeHeadGeo.dispose();

    // 6. Optional Meadow Wildflowers (Structure Knob: adds/removes flower stems, blossoms & pollen buds)
    if (L.hasWildflowers) {
        const petalGeo = makeSmoothBlob(L.rFlower * 0.44, {
            wSeg: 6, hSeg: 5, amp: 0.05, scaleX: 1.45, scaleY: 0.38, scaleZ: 0.85, seed: 77
        });
        const pollenGeo = makeSmoothBlob(L.rFlower * 0.36, {
            wSeg: 7, hSeg: 6, amp: 0.04, scaleX: 1.0, scaleY: 0.65, scaleZ: 1.0, seed: 83
        });

        const flowerSpecs = [
            { ang: 0.88, dist: 0.44, hRatio: 0.56, lean: 0.24 },
            { ang: 2.75, dist: 0.40, hRatio: 0.48, lean: 0.20 },
            { ang: 4.85, dist: 0.46, hRatio: 0.62, lean: 0.26 },
            { ang: 5.72, dist: 0.36, hRatio: 0.42, lean: 0.18 }
        ];

        for (const [fi, fs] of flowerSpecs.entries()) {
            const dx = Math.cos(fs.ang), dz = Math.sin(fs.ang);
            const fx = dx * L.spread * fs.dist, fz = dz * L.spread * fs.dist;
            const fh = L.bladeH * fs.hRatio;
            const headX = fx + dx * L.spread * fs.lean + windBiasX * 0.5;
            const headY = fh;
            const headZ = fz + dz * L.spread * fs.lean + windBiasZ * 0.5;

            const fStemPts = [
                [fx, -0.015 * S, fz],
                [fx + dx * L.spread * fs.lean * 0.45, fh * 0.52, fz + dz * L.spread * fs.lean * 0.45],
                [headX, headY, headZ]
            ];
            const fStemMesh = makeMesh(`wildflower_stem_${fi + 1}`, makeTaperedTube(fStemPts, [L.rStem * 0.88, L.rStem * 0.72, L.rStem * 0.55], 5, 5, { capEnds: true }), matGrassMain);
            canopyPivot.add(fStemMesh);

            const headGroup = new THREE.Group();
            headGroup.name = `wildflower_head_${fi + 1}`;
            headGroup.position.set(headX, headY - 0.008 * S, headZ);
            headGroup.rotation.set(dz * 0.28, fs.ang, -dx * 0.28);

            const pollenMesh = markNamedPart(makeMesh(`wildflower_pollen_${fi + 1}`, pollenGeo, matPollen));
            pollenMesh.position.set(0, 0.006 * S, 0);
            headGroup.add(pollenMesh);

            for (let p = 0; p < 5; p++) {
                const pAng = (p / 5) * Math.PI * 2;
                const pMesh = makeMesh(`wildflower_petal_${fi + 1}_${p + 1}`, petalGeo, matPetal);
                pMesh.position.set(Math.cos(pAng) * L.rFlower * 0.52, 0, Math.sin(pAng) * L.rFlower * 0.52);
                pMesh.rotation.set(0, -pAng, 0.14);
                headGroup.add(pMesh);
            }
            canopyPivot.add(headGroup);
        }

        petalGeo.dispose();
        pollenGeo.dispose();
    }

    // 7. Glossy Dewdrop / Twilight Firefly Beads (perched on blade tips — localized <= 4% emissive accent)
    const dewGeo = makeSmoothBlob(L.rDew, { wSeg: 6, hSeg: 5, amp: 0.04, scaleX: 1.0, scaleY: 1.12, scaleZ: 1.0, seed: 97 });
    for (const [di, dPos] of dewAnchors.entries()) {
        const dewMesh = makeMesh(`meadow_dew_bead_${di + 1}`, dewGeo, matDewGlow, false);
        dewMesh.position.set(dPos[0], dPos[1], dPos[2]);
        if (di === 0) markNamedPart(dewMesh);
        canopyPivot.add(dewMesh);
    }
    dewGeo.dispose();

    // 8. Standard Sockets & Analytical Collider
    addSocket('tile_center', animGroup, [0, L.moundTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('vfx_emitter', canopyPivot, [0, L.bladeH * 0.72, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_meadow_grass_main', type: 'box', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}