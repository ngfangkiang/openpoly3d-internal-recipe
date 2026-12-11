// Asset: hanging_spanish_moss | Pack: swamp_marsh | OpenPoly3D V1.0 Recipe
// Grounded gnarled cypress bough arch on a marsh plinth draped in layered Tillandsia Spanish moss curtains.
// Features optional skinned breeze-sway drapes, cypress knees, shelf fungi, ferns, and bioluminescent spore pods.

export const meta = {
    id: 'hanging_spanish_moss',
    name: 'Hanging Spanish Moss',
    pack: 'swamp_marsh',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_canopy', 'swamp_diorama', 'night_bioluminescence', 'equippable_sockets'],
    sceneTags: ['moss', 'spanish_moss', 'swamp', 'marsh', 'bayou', 'cypress', 'hanging_foliage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'bayou_silver', options: ['bayou_silver', 'emerald_canopy', 'autumn_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        drapeLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.65, max: 1.35, step: 0.15 },
        curtainDensity: { type: 'select', group: 'structure', default: 'lush', options: ['sparse', 'lush', 'cathedral'] },
        hasBayouDetails: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.1 }
    },
    presets: {
        default_hero: { label: 'Bayou Silver Moss', values: { colorway: 'bayou_silver', accentColor: '', drapeLength: 1.0, curtainDensity: 'lush', hasBayouDetails: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Cypress Bough', values: { colorway: 'bayou_silver', accentColor: '', drapeLength: 0.65, curtainDensity: 'sparse', hasBayouDetails: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Grand Cathedral Arch', values: { colorway: 'emerald_canopy', accentColor: '', drapeLength: 1.35, curtainDensity: 'cathedral', hasBayouDetails: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Firefly Marsh Glow', values: { colorway: 'bayou_silver', accentColor: '#7CFF6B', drapeLength: 1.15, curtainDensity: 'lush', hasBayouDetails: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Autumn Amber Veil', values: { colorway: 'autumn_amber', accentColor: '#FFB347', drapeLength: 0.85, curtainDensity: 'cathedral', hasBayouDetails: false, nightMode: false, scale: 1.1 } }
    },
    relatedAssets: ['swamp_cypress_tree', 'glowing_marsh_mushrooms', 'wooden_bayou_dock', 'mossy_swamp_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeSmoothBlob, makeTaperedTube, makeLatheProfile,
        makeGroundFoliageClump, makeFoliageAlphaTexture, makeSkinnedTube,
        registerStyleUpdater, registerJoint, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['bayou_silver', 'emerald_canopy', 'autumn_amber'], 'bayou_silver');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const drapeLength = clamp(options.drapeLength, 0.65, 1.35, 1.0);
    const curtainDensity = pick(options.curtainDensity, ['sparse', 'lush', 'cathedral'], 'lush');
    const hasBayouDetails = options.hasBayouDetails !== undefined ? Boolean(options.hasBayouDetails) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, drapeLength, curtainDensity, hasBayouDetails, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'nature_structure',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        bayou_silver: {
            mossMain: '#8FA38A',
            mossTip: '#B8C9AE',
            bark: '#5A4534',
            stone: '#6B726E',
            fungi: '#EED9B7',
            fernBase: '#3A6B46',
            fernTip: '#6EA362',
            water: '#2E5654',
            glow: '#9EFF6E'
        },
        emerald_canopy: {
            mossMain: '#6E9B68',
            mossTip: '#9DC48B',
            bark: '#4E3B2C',
            stone: '#626C69',
            fungi: '#F3DFBE',
            fernBase: '#2F633E',
            fernTip: '#5FA665',
            water: '#274E52',
            glow: '#68F5C8'
        },
        autumn_amber: {
            mossMain: '#9C966E',
            mossTip: '#C9BE8F',
            bark: '#63432D',
            stone: '#736D66',
            fungi: '#F2C98A',
            fernBase: '#5C6B38',
            fernTip: '#9EA14E',
            water: '#3C544B',
            glow: '#FFB347'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.bayou_silver;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        drapeLength,
        plinthW: 2.55 * S,
        plinthH: 0.22 * S,
        plinthD: 1.82 * S,
        archH: 2.52 * S,
        trunkBaseX: -0.78 * S,
        trunkBaseZ: -0.14 * S,
        boughTipX: 0.96 * S,
        boughTipZ: 0.12 * S,
        rTrunkBase: 0.20 * S,
        rBoughMid: 0.115 * S,
        rBoughTip: 0.048 * S,
        rWaterPool: 0.62 * S,
        densityTier: curtainDensity === 'cathedral' ? 2 : (curtainDensity === 'lush' ? 1 : 0)
    });

    const matMossMain = makeMat('mat_moss_primary', 'primary_surface', {
        color: pal.mossMain,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'cloth_fold',
        aoBottom: 0.56,
        aoTop: 1.04
    });
    const matMossTip = makeMat('mat_moss_tip', 'secondary_trim', {
        color: pal.mossTip,
        roughness: 0.82,
        metalness: 0.02,
        microKind: 'cloth',
        aoBottom: 0.62,
        aoTop: 1.06
    });
    const matBark = makeMat('mat_cypress_bark', 'wood_natural', {
        color: pal.bark,
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'bark',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matStone = makeMat('mat_marsh_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.90,
        metalness: 0.02,
        microKind: 'stone'
    });
    const matFungi = makeMat('mat_fungi_cream', 'organic_skin', {
        color: pal.fungi,
        roughness: 0.44,
        metalness: 0.04
    });
    const matWater = makeMat('mat_marsh_water', 'glass_clear', {
        color: pal.water,
        roughness: 0.12,
        metalness: 0.18,
        hdrMetalness: 0.35
    });
    const matIron = makeMat('mat_iron_ring', 'metal_hardware', {
        color: '#3B4046',
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_spore_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.16,
        metalness: 0.06,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const fernTex = makeFoliageAlphaTexture('fern_frond', {
        size: 256,
        baseColor: pal.fernBase,
        tipColor: pal.fernTip
    });
    const matFern = makeMat('mat_marsh_fern', 'primary_surface', {
        color: '#FFFFFF',
        map: fernTex,
        alphaTest: 0.35,
        side: THREE.DoubleSide,
        depthWrite: true,
        roughness: 0.72,
        metalness: 0.02,
        aoBottom: 0.48
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.bayou_silver;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_moss_primary) matByName.mat_moss_primary.color.set(p.mossMain);
        if (matByName.mat_moss_tip) matByName.mat_moss_tip.color.set(p.mossTip);
        if (matByName.mat_cypress_bark) matByName.mat_cypress_bark.color.set(p.bark);
        if (matByName.mat_marsh_stone) matByName.mat_marsh_stone.color.set(p.stone);
        if (matByName.mat_fungi_cream) matByName.mat_fungi_cream.color.set(p.fungi);
        if (matByName.mat_marsh_water) matByName.mat_marsh_water.color.set(p.water);
        if (matByName.mat_spore_glow) {
            matByName.mat_spore_glow.color.set(g);
            setDayEmissive(matByName.mat_spore_glow, g, 0.18);
            setNightEmissive(matByName.mat_spore_glow, g, 1.55);
        }
    });

    // --- 1. Grounded Marsh Plinth & Bayou Water Pool ---
    const plinth = markNamedPart(makeMesh(
        'marsh_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.35, 0.94),
        matStone
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const waterPoolGeo = makeLatheProfile([
        [0, 0],
        [L.rWaterPool * 0.92, 0],
        [L.rWaterPool, 0.018 * S],
        [L.rWaterPool * 0.96, 0.028 * S],
        [0, 0.028 * S]
    ], 16, [1.22, 1.0, 0.86]);
    const waterPool = markNamedPart(makeMesh('bayou_water_pool', waterPoolGeo, matWater));
    waterPool.position.set(0.24 * S, L.plinthH - 0.008 * S, 0.10 * S);
    animGroup.add(waterPool);

    const boulderConfigs = [
        { name: 'marsh_stone_1', x: -0.96 * S, z: 0.42 * S, r: 0.24 * S, sx: 1.25, sy: 0.68, sz: 1.05, ry: 0.4 },
        { name: 'marsh_stone_2', x: 0.88 * S, z: -0.44 * S, r: 0.21 * S, sx: 1.18, sy: 0.64, sz: 0.96, ry: -0.6 },
        { name: 'marsh_stone_3', x: -0.22 * S, z: -0.56 * S, r: 0.18 * S, sx: 1.30, sy: 0.58, sz: 0.92, ry: 0.9 }
    ];
    for (const bc of boulderConfigs) {
        const bGeo = makeSmoothBlob(bc.r, { wSeg: 10, hSeg: 8, amp: 0.11, scaleX: bc.sx, scaleY: bc.sy, scaleZ: bc.sz, seed: Math.floor(rand() * 1000) });
        const bMesh = makeMesh(bc.name, bGeo, matStone);
        bMesh.position.set(bc.x, L.plinthH + bc.r * bc.sy * 0.42, bc.z);
        bMesh.rotation.y = bc.ry;
        animGroup.add(bMesh);
    }

    // --- 2. Gnarled Arching Cypress Bough & Flared Buttress Roots ---
    const boughPts = [
        [L.trunkBaseX, L.plinthH - 0.06 * S, L.trunkBaseZ],
        [L.trunkBaseX - 0.06 * S, L.plinthH + 0.62 * S, L.trunkBaseZ - 0.04 * S],
        [L.trunkBaseX + 0.14 * S, L.plinthH + 1.38 * S, L.trunkBaseZ + 0.02 * S],
        [-0.28 * S, L.archH * 0.88, -0.04 * S],
        [0.14 * S, L.archH, 0.04 * S],
        [0.58 * S, L.archH * 0.94, 0.10 * S],
        [L.boughTipX, L.archH * 0.82, L.boughTipZ]
    ];
    const boughRadii = [
        L.rTrunkBase * 1.15,
        L.rTrunkBase * 0.92,
        L.rTrunkBase * 0.76,
        L.rBoughMid * 1.12,
        L.rBoughMid,
        L.rBoughMid * 0.74,
        L.rBoughTip
    ];
    const boughCurve = new THREE.CatmullRomCurve3(boughPts.map((p) => new THREE.Vector3(p[0], p[1], p[2])));
    const evalBough = (u) => {
        const v = boughCurve.getPoint(clamp(u, 0, 1, 0.5));
        return [v.x, v.y, v.z];
    };

    const cypressBough = markNamedPart(makeMesh(
        'cypress_arching_bough',
        makeTaperedTube(boughPts, boughRadii, 18, 8, { capEnds: true }),
        matBark
    ));
    animGroup.add(cypressBough);

    const rootSpecs = [
        { name: 'buttress_root_front', dx: 0.28 * S, dz: 0.36 * S, midY: 0.34 * S },
        { name: 'buttress_root_left', dx: -0.34 * S, dz: 0.12 * S, midY: 0.30 * S },
        { name: 'buttress_root_back', dx: 0.14 * S, dz: -0.34 * S, midY: 0.36 * S }
    ];
    for (const rs of rootSpecs) {
        const rPts = [
            [L.trunkBaseX, L.plinthH + 0.44 * S, L.trunkBaseZ],
            [L.trunkBaseX + rs.dx * 0.55, L.plinthH + rs.midY * 0.52, L.trunkBaseZ + rs.dz * 0.55],
            [L.trunkBaseX + rs.dx, L.plinthH - 0.03 * S, L.trunkBaseZ + rs.dz]
        ];
        const rMesh = makeMesh(rs.name, makeTaperedTube(rPts, [0.11 * S, 0.08 * S, 0.045 * S], 8, 6, { capEnds: true }), matBark);
        animGroup.add(rMesh);
    }

    const pTwigA = evalBough(0.50);
    const twigAPts = [
        [pTwigA[0], pTwigA[1] - 0.02 * S, pTwigA[2]],
        [pTwigA[0] - 0.18 * S, pTwigA[1] + 0.24 * S, pTwigA[2] - 0.28 * S],
        [pTwigA[0] - 0.34 * S, pTwigA[1] + 0.32 * S, pTwigA[2] - 0.48 * S]
    ];
    const twigAMesh = makeMesh('cypress_twig_rear', makeTaperedTube(twigAPts, [0.068 * S, 0.046 * S, 0.024 * S], 8, 6, { capEnds: true }), matBark);
    animGroup.add(twigAMesh);

    const pTwigB = evalBough(0.76);
    const twigBPts = [
        [pTwigB[0], pTwigB[1] - 0.02 * S, pTwigB[2]],
        [pTwigB[0] + 0.18 * S, pTwigB[1] + 0.14 * S, pTwigB[2] + 0.26 * S],
        [pTwigB[0] + 0.34 * S, pTwigB[1] + 0.06 * S, pTwigB[2] + 0.44 * S]
    ];
    const twigBMesh = makeMesh('cypress_twig_front', makeTaperedTube(twigBPts, [0.056 * S, 0.038 * S, 0.020 * S], 8, 6, { capEnds: true }), matBark);
    animGroup.add(twigBMesh);

    // --- 3. Upper Bough Spanish Moss Mantle Cushions ---
    const mantleUs = [0.38, 0.54, 0.70, 0.86];
    for (const [mi, mu] of mantleUs.entries()) {
        const mp = evalBough(mu);
        const rM = (0.175 - mi * 0.015) * S;
        const mGeo = makeSmoothBlob(rM, {
            wSeg: 10,
            hSeg: 8,
            amp: 0.15,
            scaleX: 1.55,
            scaleY: 0.78,
            scaleZ: 1.22,
            seed: 100 + mi * 37
        });
        const mMesh = makeMesh(`moss_bough_mantle_${mi + 1}`, mGeo, mi % 2 === 0 ? matMossMain : matMossTip);
        mMesh.position.set(mp[0], mp[1] + 0.04 * S, mp[2]);
        mMesh.rotation.z = (rand() - 0.5) * 0.14;
        animGroup.add(mMesh);
    }

    // --- 4. Cascading Spanish Moss Curtains (Skinned Hero Drapes + Layered Festoons) ---
    const buildMossStrandPts = (anchor, dropLen, swayX, swayZ, wavePhase) => {
        const pts = [];
        const steps = 6;
        for (let i = 0; i <= steps; i++) {
            const t = i / steps;
            const wave = Math.sin(t * Math.PI * 2.2 + wavePhase) * 0.045 * S * t;
            const curlZ = Math.cos(t * Math.PI * 1.8 + wavePhase) * 0.038 * S * t;
            pts.push([
                anchor[0] + swayX * t + wave,
                anchor[1] + 0.025 * S - dropLen * t,
                anchor[2] + swayZ * t + curlZ
            ]);
        }
        return pts;
    };

    const addCurlTuft = (name, pos, rTuft, mat) => {
        const cGeo = makeSmoothBlob(rTuft, {
            wSeg: 8,
            hSeg: 6,
            amp: 0.16,
            scaleX: 0.88,
            scaleY: 1.48,
            scaleZ: 0.88,
            seed: Math.floor(rand() * 900)
        });
        const cMesh = makeMesh(name, cGeo, mat);
        cMesh.position.set(pos[0], pos[1], pos[2]);
        cMesh.rotation.set((rand() - 0.5) * 0.22, rand() * Math.PI, (rand() - 0.5) * 0.22);
        animGroup.add(cMesh);
    };

    // 2 Skinned Hero Swaying Curtains
    const heroSwayDefs = [
        { key: 'l', u: 0.46, dz: 0.06 * S, baseDrop: 1.48 * S, rTop: 0.095 * S, swayX: -0.04 * S, phase: 0.3 },
        { key: 'r', u: 0.78, dz: 0.05 * S, baseDrop: 1.38 * S, rTop: 0.088 * S, swayX: 0.05 * S, phase: 1.7 }
    ];
    for (const hs of heroSwayDefs) {
        const bp = evalBough(hs.u);
        const anchor = [bp[0], bp[1], bp[2] + hs.dz];
        const maxDrop = Math.max(0.45 * S, anchor[1] - L.plinthH - 0.24 * S);
        const drop = Math.min(maxDrop, hs.baseDrop * L.drapeLength);
        const pts = buildMossStrandPts(anchor, drop, hs.swayX, 0.03 * S, hs.phase);
        const radii = [hs.rTop, hs.rTop * 0.86, hs.rTop * 0.96, hs.rTop * 0.74, hs.rTop * 0.62, hs.rTop * 0.36, 0.016 * S];
        const skinned = makeSkinnedTube(`canopy_moss_${hs.key}_curtain`, pts, radii, matMossMain, {
            boneCount: 3,
            bonePrefix: `canopy_moss_${hs.key}`,
            parent: animGroup,
            pinRoot: true,
            tubularSeg: 14,
            radialSeg: 6
        });
        markNamedPart(skinned.mesh);
        registerJoint(skinned.bones[0], {
            role: 'foliage_sway',
            kind: 'skinned_bone',
            axes: ['x', 'z'],
            limitsDeg: { x: [-12, 12], z: [-10, 10] },
            idleMotion: { swayAmpDeg: 4.5, swayHz: 0.45 }
        });
        addCurlTuft(`moss_hero_curl_${hs.key}_a`, pts[1], 0.072 * S, matMossTip);
        addCurlTuft(`moss_hero_curl_${hs.key}_b`, pts[3], 0.058 * S, matMossMain);
    }

    // Core Rigid Layered Festoons (always present, >= 4 strands)
    const coreStrands = [
        { u: 0.34, dz: -0.05 * S, baseDrop: 1.18 * S, rTop: 0.082 * S, mat: matMossTip, phase: 0.9 },
        { u: 0.58, dz: -0.07 * S, baseDrop: 1.02 * S, rTop: 0.078 * S, mat: matMossMain, phase: 2.1 },
        { u: 0.66, dz: 0.07 * S, baseDrop: 1.24 * S, rTop: 0.080 * S, mat: matMossTip, phase: 3.0 },
        { u: 0.92, dz: -0.02 * S, baseDrop: 1.12 * S, rTop: 0.074 * S, mat: matMossMain, phase: 4.2 }
    ];
    for (const [si, st] of coreStrands.entries()) {
        const bp = evalBough(st.u);
        const anchor = [bp[0], bp[1], bp[2] + st.dz];
        const maxDrop = Math.max(0.42 * S, anchor[1] - L.plinthH - 0.24 * S);
        const drop = Math.min(maxDrop, st.baseDrop * L.drapeLength);
        const pts = buildMossStrandPts(anchor, drop, (rand() - 0.5) * 0.06 * S, (rand() - 0.5) * 0.05 * S, st.phase);
        const radii = [st.rTop, st.rTop * 0.84, st.rTop * 0.90, st.rTop * 0.68, st.rTop * 0.52, st.rTop * 0.30, 0.014 * S];
        const strandMesh = makeMesh(`moss_festoon_core_${si + 1}`, makeTaperedTube(pts, radii, 12, 6, { capEnds: true }), st.mat);
        animGroup.add(strandMesh);
        if (si % 2 === 0) {
            addCurlTuft(`moss_core_tuft_${si + 1}`, pts[2], 0.064 * S, st.mat === matMossMain ? matMossTip : matMossMain);
        }
    }

    // Lush Tier Strands (curtainDensity === 'lush' || 'cathedral')
    if (L.densityTier >= 1) {
        const lushStrands = [
            { pos: twigAPts[1], baseDrop: 1.16 * S, rTop: 0.074 * S, mat: matMossMain, phase: 1.1 },
            { pos: twigAPts[2], baseDrop: 0.94 * S, rTop: 0.064 * S, mat: matMossTip, phase: 2.6 },
            { pos: twigBPts[1], baseDrop: 1.10 * S, rTop: 0.072 * S, mat: matMossTip, phase: 3.8 },
            { pos: twigBPts[2], baseDrop: 0.88 * S, rTop: 0.062 * S, mat: matMossMain, phase: 5.0 }
        ];
        for (const [li, ls] of lushStrands.entries()) {
            const maxDrop = Math.max(0.40 * S, ls.pos[1] - L.plinthH - 0.24 * S);
            const drop = Math.min(maxDrop, ls.baseDrop * L.drapeLength);
            const pts = buildMossStrandPts(ls.pos, drop, (rand() - 0.5) * 0.05 * S, (rand() - 0.5) * 0.05 * S, ls.phase);
            const radii = [ls.rTop, ls.rTop * 0.82, ls.rTop * 0.88, ls.rTop * 0.66, ls.rTop * 0.48, ls.rTop * 0.28, 0.014 * S];
            animGroup.add(makeMesh(`moss_festoon_lush_${li + 1}`, makeTaperedTube(pts, radii, 10, 6, { capEnds: true }), ls.mat));
            addCurlTuft(`moss_lush_tuft_${li + 1}`, pts[2], 0.058 * S, ls.mat === matMossMain ? matMossTip : matMossMain);
        }
    }

    // Cathedral Tier Strands (curtainDensity === 'cathedral')
    if (L.densityTier >= 2) {
        const cathedralStrands = [
            { u: 0.41, dz: 0.11 * S, baseDrop: 1.36 * S, rTop: 0.078 * S, mat: matMossTip, phase: 0.5 },
            { u: 0.52, dz: 0.12 * S, baseDrop: 0.92 * S, rTop: 0.070 * S, mat: matMossMain, phase: 1.9 },
            { u: 0.72, dz: -0.12 * S, baseDrop: 1.32 * S, rTop: 0.076 * S, mat: matMossMain, phase: 3.3 },
            { u: 0.84, dz: -0.10 * S, baseDrop: 1.26 * S, rTop: 0.072 * S, mat: matMossTip, phase: 4.7 }
        ];
        for (const [ci, cs] of cathedralStrands.entries()) {
            const bp = evalBough(cs.u);
            const anchor = [bp[0], bp[1], bp[2] + cs.dz];
            const maxDrop = Math.max(0.42 * S, anchor[1] - L.plinthH - 0.24 * S);
            const drop = Math.min(maxDrop, cs.baseDrop * L.drapeLength);
            const pts = buildMossStrandPts(anchor, drop, (rand() - 0.5) * 0.06 * S, (rand() - 0.5) * 0.04 * S, cs.phase);
            const radii = [cs.rTop, cs.rTop * 0.85, cs.rTop * 0.90, cs.rTop * 0.68, cs.rTop * 0.50, cs.rTop * 0.28, 0.014 * S];
            animGroup.add(makeMesh(`moss_festoon_cathedral_${ci + 1}`, makeTaperedTube(pts, radii, 10, 6, { capEnds: true }), cs.mat));
            addCurlTuft(`moss_cathedral_tuft_${ci + 1}`, pts[1], 0.062 * S, cs.mat);
        }
    }

    // --- 5. Optional Bayou Details (Cypress Knees, Shelf Fungi, Ferns, Bioluminescent Dew-Pods) ---
    if (hasBayouDetails) {
        // Cypress Knees rising from the marsh edge
        const kneeSpecs = [
            { x: -0.44 * S, z: 0.48 * S, h: 0.34 * S, r: 0.068 * S },
            { x: 0.78 * S, z: 0.42 * S, h: 0.28 * S, r: 0.058 * S },
            { x: 0.48 * S, z: -0.52 * S, h: 0.31 * S, r: 0.062 * S }
        ];
        for (const [ki, kn] of kneeSpecs.entries()) {
            const kGeo = makeLatheProfile([
                [0, 0],
                [kn.r * 1.18, 0],
                [kn.r * 0.92, kn.h * 0.35],
                [kn.r * 0.62, kn.h * 0.78],
                [kn.r * 0.30, kn.h * 0.95],
                [0, kn.h]
            ], 10);
            const kMesh = makeMesh(`cypress_knee_${ki + 1}`, kGeo, matBark);
            kMesh.position.set(kn.x, L.plinthH - 0.02 * S, kn.z);
            kMesh.rotation.set((rand() - 0.5) * 0.10, rand() * Math.PI, (rand() - 0.5) * 0.10);
            animGroup.add(kMesh);
        }

        // Shelf Fungi on the left cypress trunk (Hero Asymmetry)
        const fungiSpecs = [
            { u: 0.16, dx: 0.13 * S, dz: 0.09 * S, r: 0.11 * S },
            { u: 0.21, dx: 0.11 * S, dz: 0.12 * S, r: 0.085 * S },
            { u: 0.27, dx: -0.11 * S, dz: 0.08 * S, r: 0.095 * S }
        ];
        for (const [fi, fn] of fungiSpecs.entries()) {
            const fp = evalBough(fn.u);
            const fGeo = makeSmoothBlob(fn.r, { wSeg: 10, hSeg: 6, amp: 0.08, scaleX: 1.32, scaleY: 0.34, scaleZ: 1.15, seed: 300 + fi * 19 });
            const fMesh = makeMesh(`trunk_shelf_fungus_${fi + 1}`, fGeo, matFungi);
            fMesh.position.set(fp[0] + fn.dx, fp[1], fp[2] + fn.dz);
            fMesh.rotation.z = fn.dx > 0 ? -0.14 : 0.14;
            animGroup.add(fMesh);
        }

        // Ground Marsh Ferns clamped inside plinth bounds
        const fernSpots = [
            { x: -0.58 * S, z: 0.24 * S, w: 0.42 * S, h: 0.34 * S },
            { x: -0.88 * S, z: -0.44 * S, w: 0.38 * S, h: 0.30 * S },
            { x: 0.84 * S, z: 0.14 * S, w: 0.40 * S, h: 0.32 * S }
        ];
        for (const [gi, gs] of fernSpots.entries()) {
            const fern = makeGroundFoliageClump(`marsh_fern_${gi + 1}`, matFern, {
                blades: 6,
                width: gs.w,
                height: gs.h,
                tiltDeg: 32,
                shadow: true
            });
            fern.position.set(gs.x, L.plinthH - 0.015 * S, gs.z);
            fern.rotation.y = gi * 1.15;
            animGroup.add(fern);
        }

        // Iron Hanger Ring & Bioluminescent Firefly Dew-Pods nested under the bough
        const ringPos = evalBough(0.62);
        const ironRingGeo = makeTaperedTube([
            [ringPos[0] - 0.07 * S, ringPos[1] - 0.03 * S, ringPos[2]],
            [ringPos[0], ringPos[1] - 0.15 * S, ringPos[2] + 0.02 * S],
            [ringPos[0] + 0.07 * S, ringPos[1] - 0.03 * S, ringPos[2]]
        ], 0.018 * S, 10, 6, { capEnds: true });
        animGroup.add(makeMesh('bough_iron_loop', ironRingGeo, matIron));

        const podUs = [0.43, 0.62, 0.74, 0.88];
        const podGeo = makeLatheProfile([
            [0, 0],
            [0.036 * S, 0.028 * S],
            [0.044 * S, 0.068 * S],
            [0.024 * S, 0.112 * S],
            [0, 0.132 * S]
        ], 10);
        for (const [pi, pu] of podUs.entries()) {
            const pp = evalBough(pu);
            const dropY = (pi === 1 ? 0.24 : 0.32 + (pi % 2) * 0.14) * S;
            const stemPts = [
                [pp[0], pp[1] + 0.01 * S, pp[2] + 0.02 * S],
                [pp[0], pp[1] - dropY + 0.02 * S, pp[2] + 0.03 * S]
            ];
            animGroup.add(makeMesh(`spore_stem_${pi + 1}`, makeTaperedTube(stemPts, [0.014 * S, 0.010 * S], 6, 5, { capEnds: true }), matMossTip));
            const pod = makeMesh(`biolum_dew_pod_${pi + 1}`, podGeo, matGlow, false);
            pod.position.set(pp[0], pp[1] - dropY - 0.10 * S, pp[2] + 0.03 * S);
            animGroup.add(pod);
        }
        podGeo.dispose();
    }

    // --- 6. Sockets & Analytical Colliders ---
    const peakPos = evalBough(0.56);
    addSocket('front_entry', animGroup, [0.18 * S, L.plinthH + 0.02 * S, L.plinthD * 0.36], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('roof_mount', animGroup, [peakPos[0], peakPos[1] + 0.16 * S, peakPos[2]], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(plinth, { name: 'col_marsh_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(cypressBough, { name: 'col_cypress_bough', type: 'box', parentNode: animGroup, layer: 'foliage' });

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