// Asset: japanese_maple_bonsai | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
// Informal upright (Moyogi) Acer palmatum in glazed ceramic pot on carved rosewood stand
// Supports seasonal palettes, multi-tier cloud-puff canopies, and optional night-lit stone toro lantern

export const meta = {
    id: 'japanese_maple_bonsai',
    name: 'Japanese Maple Bonsai',
    pack: 'feudal_japan',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.46, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['decorative_prop', 'night_glow', 'equippable_sockets'],
    sceneTags: ['bonsai', 'maple', 'tree', 'japanese', 'zen', 'garden', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'autumn_crimson', options: ['autumn_crimson', 'spring_sakura', 'summer_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 0.44, min: 0.34, max: 0.56, step: 0.04 },
        foliageSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        canopyTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasZenLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Autumn Crimson Hero',
            values: { season: 'autumn_crimson', accentColor: '', trunkHeight: 0.44, foliageSpread: 1.0, canopyTiers: 3, hasZenLantern: true, nightMode: false }
        },
        compact_min: {
            label: 'Shohin Minimalist',
            values: { season: 'autumn_crimson', accentColor: '', trunkHeight: 0.34, foliageSpread: 0.80, canopyTiers: 2, hasZenLantern: false, nightMode: false }
        },
        grand_max: {
            label: 'Master Exhibition',
            values: { season: 'autumn_crimson', accentColor: '', trunkHeight: 0.56, foliageSpread: 1.25, canopyTiers: 4, hasZenLantern: true, nightMode: false }
        },
        night_or_state: {
            label: 'Sakura Lantern Glow',
            values: { season: 'spring_sakura', accentColor: '#FF9E2C', trunkHeight: 0.46, foliageSpread: 1.05, canopyTiers: 3, hasZenLantern: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Summer Jade Cascade',
            values: { season: 'summer_jade', accentColor: '#7BE89A', trunkHeight: 0.50, foliageSpread: 1.15, canopyTiers: 4, hasZenLantern: false, nightMode: false }
        }
    },
    relatedAssets: ['japanese_stone_lantern', 'wooden_tea_table', 'zen_rock_garden_tray', 'bamboo_shishi_odoshi'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeGroup, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, makeFlaredRoof, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['autumn_crimson', 'spring_sakura', 'summer_jade'], 'autumn_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 0.34, 0.56, 0.44);
    const foliageSpread = clamp(options.foliageSpread, 0.80, 1.25, 1.0);
    const canopyTiers = clampInt(options.canopyTiers, 2, 4, 3);
    const hasZenLantern = options.hasZenLantern !== undefined ? Boolean(options.hasZenLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ season, accentColor, trunkHeight, foliageSpread, canopyTiers, hasZenLantern, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, season
    });

    const PALETTES = {
        autumn_crimson: {
            leafDeep: '#9E2332',
            leafMid: '#D43B34',
            leafBright: '#F0782E',
            potGlaze: '#2C4257',
            potRim: '#223548',
            moss: '#4F8F3D',
            glow: '#FF9E2C'
        },
        spring_sakura: {
            leafDeep: '#D66B8A',
            leafMid: '#F29AB3',
            leafBright: '#FFD4E2',
            potGlaze: '#4D6B63',
            potRim: '#3D5750',
            moss: '#5AA348',
            glow: '#FFB347'
        },
        summer_jade: {
            leafDeep: '#2C6B3F',
            leafMid: '#48994E',
            leafBright: '#7BC45A',
            potGlaze: '#6B3E2E',
            potRim: '#542F22',
            moss: '#4B8A3C',
            glow: '#88F2A6'
        }
    };
    const pal = PALETTES[season] || PALETTES.autumn_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        standW: hasZenLantern ? 0.72 : 0.54,
        standD: 0.42,
        standTopH: 0.032,
        standLegH: 0.048,
        standTopY: 0.074,
        potX: hasZenLantern ? -0.085 : 0.0,
        potZ: 0.0,
        potW: 0.44,
        potH: 0.125,
        potD: 0.31,
        potFootH: 0.022,
        potRimH: 0.024,
        trunkHeight,
        foliageSpread,
        canopyTiers,
        rTrunkBase: 0.048,
        rTrunkMid: 0.030,
        rTrunkTip: 0.015,
        lanternX: 0.245,
        lanternZ: 0.035,
        lanternHalfW: 0.072,
        lanternHalfD: 0.072
    });

    const matStandWood = makeMat('mat_bonsai_stand', 'wood_natural', {
        color: '#4E2E1E', roughness: 0.50, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_bonsai_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matPot = makeMat('mat_bonsai_pot', 'secondary_trim', {
        color: pal.potGlaze, roughness: 0.24, metalness: 0.08,
        clearcoat: 0.65, clearcoatRoughness: 0.16, surfaceFinish: 'glossy'
    });
    const matPotRim = makeMat('mat_bonsai_pot_rim', 'secondary_trim', {
        color: pal.potRim, roughness: 0.22, metalness: 0.08,
        clearcoat: 0.70, clearcoatRoughness: 0.14, surfaceFinish: 'glossy'
    });
    const matSoil = makeMat('mat_bonsai_soil', 'stone_mineral', {
        color: '#4A3A2E', roughness: 0.92, metalness: 0.01, microKind: 'stone'
    });
    const matStone = makeMat('mat_bonsai_stone', 'stone_mineral', {
        color: '#767D86', roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matStoneDark = makeMat('mat_bonsai_stone_dark', 'stone_mineral', {
        color: '#555C65', roughness: 0.90, metalness: 0.02, microKind: 'stone'
    });
    const matMoss = makeMat('mat_bonsai_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.86, metalness: 0.01, aoMode: 'warm', aoBottom: 0.58
    });
    const matBark = makeMat('mat_bonsai_bark', 'wood_natural', {
        color: '#6B4C38', roughness: 0.84, metalness: 0.02, microKind: 'bark', aoMode: 'warm', aoBottom: 0.60
    });
    const matLeafDeep = makeMat('mat_maple_leaf_deep', 'primary_surface', {
        color: pal.leafDeep, roughness: 0.62, metalness: 0.02, aoMode: 'warm', aoBottom: 0.64
    });
    const matLeafMid = makeMat('mat_maple_leaf_mid', 'primary_surface', {
        color: pal.leafMid, roughness: 0.58, metalness: 0.02, aoMode: 'warm', aoBottom: 0.68
    });
    const matLeafBright = makeMat('mat_maple_leaf_bright', 'cloth_accent', {
        color: pal.leafBright, roughness: 0.54, metalness: 0.02, aoMode: 'warm', aoBottom: 0.72
    });
    const matLanternGlow = makeMat('mat_lantern_shoji_glow', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.autumn_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_maple_leaf_deep) matByName.mat_maple_leaf_deep.color.set(p.leafDeep);
        if (matByName.mat_maple_leaf_mid) matByName.mat_maple_leaf_mid.color.set(p.leafMid);
        if (matByName.mat_maple_leaf_bright) matByName.mat_maple_leaf_bright.color.set(p.leafBright);
        if (matByName.mat_bonsai_pot) matByName.mat_bonsai_pot.color.set(p.potGlaze);
        if (matByName.mat_bonsai_pot_rim) matByName.mat_bonsai_pot_rim.color.set(p.potRim);
        if (matByName.mat_bonsai_moss) matByName.mat_bonsai_moss.color.set(p.moss);
        if (matByName.mat_lantern_shoji_glow) {
            matByName.mat_lantern_shoji_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_shoji_glow, g, 0.18);
            setNightEmissive(matByName.mat_lantern_shoji_glow, g, 1.55);
        }
    });

    const baseGroup = makeGroup('bonsai_base_group');
    const treeGroup = makeGroup('bonsai_tree_group');
    animGroup.add(baseGroup, treeGroup);

    // 1. Carved Rosewood Display Stand (Kadan)
    const standTop = markNamedPart(makeMesh(
        'bonsai_stand_top',
        bakeConvexEdgeHighlight(makeRoundedBox(L.standW, L.standTopH, L.standD, 0.010, 2, 2.45)),
        matStandWood
    ));
    standTop.position.set(0, L.standTopY - L.standTopH * 0.5, 0);
    baseGroup.add(standTop);

    const standApron = makeMesh(
        'bonsai_stand_apron',
        makeRoundedBox(L.standW - 0.056, 0.022, L.standD - 0.056, 0.006, 2, 2.4),
        matStandWood
    );
    standApron.position.set(0, L.standTopY - L.standTopH - 0.006, 0);
    baseGroup.add(standApron);

    const legGeo = makeRoundedBox(0.036, L.standLegH, 0.036, 0.008, 2, 2.35, 0.88);
    const legFootGeo = makeRoundedBox(0.044, 0.012, 0.044, 0.004, 1, 2.5);
    const legOffX = L.standW * 0.5 - 0.052;
    const legOffZ = L.standD * 0.5 - 0.046;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const leg = makeMesh(`stand_leg_${tag}`, legGeo, matStandWood);
            leg.position.set(sx * legOffX, L.standLegH * 0.5, sz * legOffZ);
            const cap = makeMesh(`stand_foot_cap_${tag}`, legFootGeo, matBrass);
            cap.position.set(sx * legOffX, 0.006, sz * legOffZ);
            baseGroup.add(leg, cap);
        }
    }
    legGeo.dispose();
    legFootGeo.dispose();

    for (const sz of [-1, 1]) {
        makeStrutBetween(
            `stand_stretcher_${sz > 0 ? 'f' : 'b'}`,
            [-legOffX, 0.022, sz * legOffZ],
            [legOffX, 0.022, sz * legOffZ],
            0.009, matStandWood, { parent: baseGroup, embed: 0.010 }
        );
    }

    // 2. Glazed Ceramic Bonsai Pot + Feet + Rim + Ceramic Seal Decal
    const potBodyBotY = L.standTopY + L.potFootH - 0.006;
    const potBodyTopY = potBodyBotY + L.potH;
    const potFootGeo = makeRoundedBox(0.056, L.potFootH + 0.008, 0.048, 0.010, 2, 2.35, 1.12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pf = makeMesh(`pot_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, potFootGeo, matPotRim);
            pf.position.set(L.potX + sx * (L.potW * 0.34), L.standTopY + L.potFootH * 0.5 - 0.002, L.potZ + sz * (L.potD * 0.32));
            baseGroup.add(pf);
        }
    }
    potFootGeo.dispose();

    const potBody = markNamedPart(makeMesh(
        'bonsai_ceramic_pot',
        bakeConvexEdgeHighlight(makeRoundedBox(L.potW, L.potH, L.potD, 0.032, 2, 2.35, 1.12)),
        matPot
    ));
    potBody.position.set(L.potX, potBodyBotY + L.potH * 0.5, L.potZ);
    baseGroup.add(potBody);

    const potRim = markNamedPart(makeMesh(
        'bonsai_pot_rim',
        bakeConvexEdgeHighlight(makeRoundedBox(L.potW * 1.12 + 0.026, L.potRimH, L.potD * 1.12 + 0.026, 0.010, 2, 2.35)),
        matPotRim
    ));
    potRim.position.set(L.potX, potBodyTopY - 0.004, L.potZ);
    baseGroup.add(potRim);

    const sealMat = makeCanvasDecal('mat_bonsai_pot_seal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
            bgColor: pal.potRim, primaryColor: '#E6B84C', accentColor: '#FFF6E5'
        });
    }, { width: 512, height: 512, roughness: 0.32, metalness: 0.24, clipCircle: true });
    mountSurfaceDecal('bonsai_pot_medallion', potBody, sealMat, [0.064, 0.064], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005, conformToSurface: 'auto', parent: baseGroup
    });

    // 3. Akadama Soil Mound, Emerald Moss Cushions & Viewing Stones (Suiseki)
    const soilTopY = potBodyTopY + 0.014;
    const soilMound = markNamedPart(makeMesh(
        'bonsai_soil_mound',
        makeSmoothBlob(0.18, { wSeg: 14, hSeg: 10, amp: 0.06, scaleX: 1.24, scaleY: 0.22, scaleZ: 0.88, seed: 11 }),
        matSoil
    ));
    soilMound.position.set(L.potX, potBodyTopY - 0.008, L.potZ);
    baseGroup.add(soilMound);

    const mossConfigs = [
        { x: -0.095, z: 0.055, r: 0.068, sx: 1.35, sy: 0.34, sz: 0.95, s: 21 },
        { x: 0.092, z: 0.042, r: 0.062, sx: 1.25, sy: 0.32, sz: 1.05, s: 22 },
        { x: -0.055, z: -0.064, r: 0.064, sx: 1.30, sy: 0.30, sz: 0.92, s: 23 },
        { x: 0.088, z: -0.052, r: 0.058, sx: 1.20, sy: 0.30, sz: 0.98, s: 24 }
    ];
    for (const [idx, mc] of mossConfigs.entries()) {
        const mossGeo = makeSmoothBlob(mc.r, {
            wSeg: 10, hSeg: 8, amp: 0.12, scaleX: mc.sx, scaleY: mc.sy, scaleZ: mc.sz, seed: mc.s
        });
        const moss = makeMesh(`bonsai_moss_pad_${idx + 1}`, mossGeo, matMoss);
        moss.position.set(L.potX + mc.x, soilTopY - 0.006, L.potZ + mc.z);
        baseGroup.add(moss);
    }

    const rockConfigs = [
        { x: 0.125, z: 0.058, r: 0.036, sx: 1.35, sy: 0.72, sz: 0.95, ry: 0.4, mat: matStoneDark, s: 31 },
        { x: -0.132, z: -0.038, r: 0.028, sx: 1.20, sy: 0.65, sz: 1.05, ry: -0.6, mat: matStone, s: 32 },
        { x: 0.045, z: -0.082, r: 0.024, sx: 1.25, sy: 0.58, sz: 0.90, ry: 1.1, mat: matStoneDark, s: 33 }
    ];
    for (const [idx, rc] of rockConfigs.entries()) {
        const rawRock = makeSmoothBlob(rc.r, {
            wSeg: 8, hSeg: 6, amp: 0.22, scaleX: rc.sx, scaleY: rc.sy, scaleZ: rc.sz, seed: rc.s
        });
        const rockGeo = bakeConvexEdgeHighlight(makeFaceted(rawRock));
        const rock = makeMesh(`bonsai_suiseki_rock_${idx + 1}`, rockGeo, rc.mat);
        rock.position.set(L.potX + rc.x, soilTopY + rc.r * rc.sy * 0.36, L.potZ + rc.z);
        rock.rotation.set((rand() - 0.5) * 0.08, rc.ry, (rand() - 0.5) * 0.08);
        baseGroup.add(rock);
    }

    // 4. Sweeping Moyogi Bonsai Trunk & Flared Nebari Roots
    const tx = L.potX - 0.025;
    const tz = L.potZ - 0.005;
    const tBaseY = soilTopY - 0.018;
    const h = L.trunkHeight;
    const trunkPts = [
        [tx, tBaseY, tz],
        [tx - 0.032, tBaseY + h * 0.22, tz + 0.018],
        [tx + 0.042, tBaseY + h * 0.48, tz - 0.012],
        [tx - 0.018, tBaseY + h * 0.76, tz + 0.014],
        [tx + 0.022, tBaseY + h * 1.00, tz - 0.004]
    ];
    const trunkRadii = [
        L.rTrunkBase * 1.48,
        L.rTrunkBase * 0.96,
        L.rTrunkMid * 1.02,
        L.rTrunkMid * 0.72,
        L.rTrunkTip
    ];
    const trunkMesh = markNamedPart(makeMesh(
        'bonsai_moyogi_trunk',
        makeTaperedTube(trunkPts, trunkRadii, 20, 10, { capEnds: true }),
        matBark
    ));
    treeGroup.add(trunkMesh);

    const rootAngles = [0.25, 1.45, 2.65, 3.95, 5.25];
    for (const [ri, ang] of rootAngles.entries()) {
        const reach = 0.095 + (ri % 2) * 0.024;
        const rPts = [
            [tx + Math.cos(ang) * 0.012, tBaseY + 0.034, tz + Math.sin(ang) * 0.012],
            [tx + Math.cos(ang) * (reach * 0.56), soilTopY + 0.014, tz + Math.sin(ang) * (reach * 0.56)],
            [tx + Math.cos(ang) * reach, soilTopY - 0.014, tz + Math.sin(ang) * reach]
        ];
        const rootMesh = makeMesh(
            `bonsai_nebari_root_${ri + 1}`,
            makeTaperedTube(rPts, [0.022, 0.014, 0.006], 10, 6, { capEnds: true }),
            matBark
        );
        treeGroup.add(rootMesh);
    }

    // 5. Primary & Secondary Boughs + Layered Cloud-Puff Maple Canopy Pads
    const sp = L.foliageSpread;
    const branchSpecs = [
        {
            name: 'lower_left',
            minTier: 2,
            pts: [
                [tx - 0.026, tBaseY + h * 0.30, tz + 0.014],
                [tx - 0.115 * sp, tBaseY + h * 0.42, tz + 0.048 * sp],
                [tx - 0.195 * sp, tBaseY + h * 0.47, tz + 0.062 * sp]
            ],
            radii: [0.024, 0.016, 0.009],
            padScale: [1.35 * sp, 0.46, 1.05 * sp],
            rPad: 0.092
        },
        {
            name: 'mid_right',
            minTier: 2,
            pts: [
                [tx + 0.034, tBaseY + h * 0.52, tz - 0.010],
                [tx + 0.132 * sp, tBaseY + h * 0.62, tz + 0.028 * sp],
                [tx + 0.205 * sp, tBaseY + h * 0.66, tz + 0.040 * sp]
            ],
            radii: [0.022, 0.014, 0.008],
            padScale: [1.30 * sp, 0.45, 1.00 * sp],
            rPad: 0.088
        },
        {
            name: 'rear_depth',
            minTier: 2,
            pts: [
                [tx + 0.016, tBaseY + h * 0.60, tz - 0.010],
                [tx - 0.025 * sp, tBaseY + h * 0.69, tz - 0.105 * sp],
                [tx - 0.048 * sp, tBaseY + h * 0.74, tz - 0.155 * sp]
            ],
            radii: [0.018, 0.012, 0.007],
            padScale: [1.18 * sp, 0.44, 0.96 * sp],
            rPad: 0.080
        },
        {
            name: 'upper_left',
            minTier: 3,
            pts: [
                [tx - 0.014, tBaseY + h * 0.76, tz + 0.010],
                [tx - 0.095 * sp, tBaseY + h * 0.84, tz - 0.018 * sp],
                [tx - 0.152 * sp, tBaseY + h * 0.88, tz - 0.028 * sp]
            ],
            radii: [0.017, 0.011, 0.007],
            padScale: [1.22 * sp, 0.44, 0.96 * sp],
            rPad: 0.082
        },
        {
            name: 'upper_right',
            minTier: 4,
            pts: [
                [tx + 0.010, tBaseY + h * 0.86, tz + 0.006],
                [tx + 0.088 * sp, tBaseY + h * 0.94, tz - 0.042 * sp],
                [tx + 0.138 * sp, tBaseY + h * 0.97, tz - 0.056 * sp]
            ],
            radii: [0.015, 0.010, 0.006],
            padScale: [1.15 * sp, 0.43, 0.92 * sp],
            rPad: 0.076
        },
        {
            name: 'front_accent',
            minTier: 4,
            pts: [
                [tx + 0.018, tBaseY + h * 0.44, tz + 0.008],
                [tx + 0.032 * sp, tBaseY + h * 0.50, tz + 0.105 * sp],
                [tx + 0.046 * sp, tBaseY + h * 0.54, tz + 0.148 * sp]
            ],
            radii: [0.016, 0.010, 0.006],
            padScale: [1.10 * sp, 0.42, 0.90 * sp],
            rPad: 0.072
        }
    ];

    const puffMats = [matLeafDeep, matLeafMid, matLeafBright];
    let padSeed = 101;
    let apexTopY = tBaseY + h;

    for (const b of branchSpecs) {
        if (L.canopyTiers < b.minTier) continue;
        const bMesh = markNamedPart(makeMesh(
            `bonsai_branch_${b.name}`,
            makeTaperedTube(b.pts, b.radii, 12, 7, { capEnds: true }),
            matBark
        ));
        treeGroup.add(bMesh);

        const tip = b.pts[b.pts.length - 1];
        const puffOffsets = [
            [0, 0.016, 0, 1.0, 0],
            [-b.rPad * 0.54 * sp, 0.026, b.rPad * 0.24 * sp, 0.78, 1],
            [b.rPad * 0.50 * sp, 0.030, -b.rPad * 0.22 * sp, 0.72, 2]
        ];
        for (const [pi, [ox, oy, oz, sc, mIdx]] of puffOffsets.entries()) {
            const pGeo = makeSmoothBlob(b.rPad * sc, {
                wSeg: 10, hSeg: 8, amp: 0.14,
                scaleX: b.padScale[0], scaleY: b.padScale[1], scaleZ: b.padScale[2],
                seed: padSeed++
            });
            const puff = makeMesh(`bonsai_pad_${b.name}_${pi + 1}`, pGeo, puffMats[mIdx]);
            puff.position.set(tip[0] + ox, tip[1] + oy, tip[2] + oz);
            puff.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI, (rand() - 0.5) * 0.08);
            treeGroup.add(puff);
            apexTopY = Math.max(apexTopY, tip[1] + oy + b.rPad * sc * b.padScale[1]);
        }
    }

    // Crown Apex Pad (always present, sculpted 3-puff dome crowning the S-trunk)
    const apexPt = trunkPts[trunkPts.length - 1];
    const apexOffsets = [
        [0, 0.026, 0, 0.106, 0],
        [-0.056 * sp, 0.044, 0.026 * sp, 0.082, 1],
        [0.054 * sp, 0.048, -0.022 * sp, 0.076, 2]
    ];
    for (const [ai, [ox, oy, oz, rApex, mIdx]] of apexOffsets.entries()) {
        const aGeo = makeSmoothBlob(rApex, {
            wSeg: 11, hSeg: 8, amp: 0.13,
            scaleX: 1.38 * sp, scaleY: 0.46, scaleZ: 1.08 * sp,
            seed: padSeed++
        });
        const crownPuff = markNamedPart(makeMesh(`bonsai_crown_pad_${ai + 1}`, aGeo, puffMats[mIdx]));
        crownPuff.position.set(apexPt[0] + ox, apexPt[1] + oy, apexPt[2] + oz);
        treeGroup.add(crownPuff);
        apexTopY = Math.max(apexTopY, apexPt[1] + oy + rApex * 0.46);
    }

    // 6. Optional Miniature Stone Toro Lantern + Fallen Maple Petals (Structure Knob)
    let lanternTopY = L.standTopY;
    if (hasZenLantern) {
        const lx = clamp(L.lanternX, -L.standW * 0.5 + L.lanternHalfW + 0.016, L.standW * 0.5 - L.lanternHalfW - 0.016, L.lanternX);
        const lz = clamp(L.lanternZ, -L.standD * 0.5 + L.lanternHalfD + 0.016, L.standD * 0.5 - L.lanternHalfD - 0.016, L.lanternZ);
        const ly = L.standTopY - 0.004;

        const lanternBase = markNamedPart(makeMesh(
            'zen_lantern_base',
            makeLatheProfile([
                [0, 0], [0.052, 0], [0.048, 0.016], [0.032, 0.028], [0, 0.028]
            ], 8),
            matStone
        ));
        lanternBase.position.set(lx, ly, lz);
        baseGroup.add(lanternBase);

        const lanternShaft = makeMesh(
            'zen_lantern_shaft',
            makeLatheProfile([
                [0, 0], [0.024, 0], [0.019, 0.040], [0.022, 0.072], [0, 0.072]
            ], 8),
            matStoneDark
        );
        lanternShaft.position.set(lx, ly + 0.022, lz);
        baseGroup.add(lanternShaft);

        const lanternDeck = makeMesh(
            'zen_lantern_deck',
            makeRoundedBox(0.088, 0.018, 0.088, 0.006, 2, 2.4, 1.12),
            matStone
        );
        lanternDeck.position.set(lx, ly + 0.098, lz);
        baseGroup.add(lanternDeck);

        const fireboxY = ly + 0.130;
        const lanternGlow = markNamedPart(makeMesh(
            'zen_lantern_firebox_glow',
            makeRoundedBox(0.050, 0.048, 0.050, 0.006, 1, 2.4),
            matLanternGlow,
            false
        ));
        lanternGlow.position.set(lx, fireboxY, lz);
        baseGroup.add(lanternGlow);

        const mullionGeo = makeRoundedBox(0.012, 0.054, 0.012, 0.003, 1, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const post = makeMesh(`zen_lantern_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, mullionGeo, matStoneDark);
                post.position.set(lx + sx * 0.026, fireboxY, lz + sz * 0.026);
                baseGroup.add(post);
            }
        }
        mullionGeo.dispose();

        const lanternRoof = markNamedPart(makeMesh(
            'zen_lantern_roof',
            makeFlaredRoof(0.136, 0.048, 0.136, 0.016, 0.014, { ridgeAxis: 'x' }),
            matStone
        ));
        lanternRoof.position.set(lx, ly + 0.152, lz);
        baseGroup.add(lanternRoof);

        const lanternFinial = makeMesh(
            'zen_lantern_finial',
            makeLatheProfile([
                [0, 0], [0.016, 0], [0.018, 0.010], [0.011, 0.020], [0.002, 0.032], [0, 0.034]
            ], 10),
            matStoneDark
        );
        lanternFinial.position.set(lx, ly + 0.194, lz);
        baseGroup.add(lanternFinial);
        lanternTopY = ly + 0.228;

        const petalGeo = makeSmoothBlob(0.014, { wSeg: 6, hSeg: 5, amp: 0.16, scaleX: 1.4, scaleY: 0.22, scaleZ: 1.1, seed: 77 });
        const petalSpots = [
            [lx - 0.052, L.standTopY + 0.003, lz + 0.088, matLeafBright],
            [lx + 0.038, L.standTopY + 0.003, lz - 0.095, matLeafMid],
            [L.potX + 0.115, soilTopY + 0.006, L.potZ + 0.072, matLeafBright],
            [L.potX - 0.105, soilTopY + 0.007, L.potZ + 0.068, matLeafMid]
        ];
        for (const [pi, [px, py, pz, pMat]] of petalSpots.entries()) {
            const petal = makeMesh(`bonsai_fallen_petal_${pi + 1}`, petalGeo, pMat, false);
            petal.position.set(px, py, pz);
            petal.rotation.y = rand() * Math.PI * 2;
            baseGroup.add(petal);
        }
        petalGeo.dispose();
    }

    // 7. Standard Hardware Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.standTopY, L.standD * 0.5], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', animGroup, [apexPt[0], apexTopY + 0.01, apexPt[2]], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    if (hasZenLantern) {
        addSocket('vfx_emitter', animGroup, [L.lanternX, lanternTopY + 0.02, L.lanternZ], [0, 0, 0], { accepts: ['vfx_status'] });
    }

    addAutoCollider(baseGroup, { name: 'col_bonsai_stand_pot', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(treeGroup, { name: 'col_bonsai_canopy', type: 'box', parentNode: animGroup, layer: 'foliage' });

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