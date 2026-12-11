// Asset: glowing_lotus_flower | Pack: fantasy_elven | OpenPoly3D V1.0 Recipe
// Grounded bioluminescent vinyl lotus diorama with cupped multi-tier petals, sculpted lily pads & floating energy core
// Rig: static_diorama + core_pivot (energy_core) | 5 presets | 100% procedural OpenPoly3D V1.0

export const meta = {
    id: 'glowing_lotus_flower',
    name: 'Glowing Lotus Flower',
    pack: 'fantasy_elven',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['bioluminescent_core', 'night_glow', 'pond_flora'],
    sceneTags: ['lotus', 'flower', 'glowing', 'elven', 'nature', 'pond', 'bioluminescent', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'celestial_cyan', options: ['celestial_cyan', 'sakura_rose', 'golden_sun'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bloomOpen: { type: 'number', group: 'proportion', default: 0.72, min: 0.35, max: 1.0, step: 0.05 },
        petalCount: { type: 'number', group: 'structure', default: 7, min: 6, max: 8, step: 1 },
        hasSideBudAndDew: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Celestial Lotus', values: { colorway: 'celestial_cyan', accentColor: '', bloomOpen: 0.72, petalCount: 7, hasSideBudAndDew: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sakura Bud', values: { colorway: 'sakura_rose', accentColor: '', bloomOpen: 0.35, petalCount: 6, hasSideBudAndDew: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Sunburst Bloom', values: { colorway: 'golden_sun', accentColor: '', bloomOpen: 1.0, petalCount: 8, hasSideBudAndDew: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Moonlit Sanctuary', values: { colorway: 'celestial_cyan', accentColor: '#00E5FF', bloomOpen: 0.82, petalCount: 7, hasSideBudAndDew: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open Rose Crown', values: { colorway: 'sakura_rose', accentColor: '#FF3B6B', bloomOpen: 0.9, petalCount: 8, hasSideBudAndDew: false, nightMode: false, scale: 1.1 } }
    },
    relatedAssets: ['elven_pond_lantern', 'bioluminescent_crystal_cluster', 'mossy_stepping_stones', 'floating_lily_pad_raft'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        inferWorldTerrainRoleProfile, cloneGeoSafe, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeLoftSurface, makeTaperedTube, makeSmoothBlob,
        makeVolumetricShellPair, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['celestial_cyan', 'sakura_rose', 'golden_sun'], 'celestial_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bloomOpen = clamp(options.bloomOpen, 0.35, 1.0, 0.72);
    const petalCount = clampInt(options.petalCount, 6, 8, 7);
    const hasSideBudAndDew = options.hasSideBudAndDew !== undefined ? Boolean(options.hasSideBudAndDew) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, bloomOpen, petalCount, hasSideBudAndDew, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        celestial_cyan: {
            petalOuter: '#EAF6FF', petalInner: '#A8F0FF', leaf: '#2E7D5B',
            stem: '#245E48', stone: '#586472', water: '#2A7B9B',
            gold: '#E5B95C', glow: '#00E5FF', halo: '#6DF4FF'
        },
        sakura_rose: {
            petalOuter: '#FFD1E0', petalInner: '#FF9AB8', leaf: '#3B8C5A',
            stem: '#2B6944', stone: '#686A75', water: '#3489A0',
            gold: '#E8BC5E', glow: '#FF4D88', halo: '#FFA3C4'
        },
        golden_sun: {
            petalOuter: '#FFF3D1', petalInner: '#FFD27A', leaf: '#458B4A',
            stem: '#2F6B3B', stone: '#6B6862', water: '#2C8294',
            gold: '#F0B843', glow: '#FFB833', halo: '#FFE08A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.celestial_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bloomOpen,
        petalCount,
        rPlinth: 0.56 * S,
        plinthH: 0.095 * S,
        rWater: 0.485 * S,
        waterY: 0.088 * S,
        padThick: 0.026 * S,
        rPadMain: 0.34 * S,
        rPadSubA: 0.24 * S,
        rPadSubB: 0.20 * S,
        calyxY: 0.135 * S,
        rCalyx: 0.115 * S,
        rPodBot: 0.055 * S,
        rPodTop: 0.092 * S,
        podH: 0.135 * S,
        outerLen: 0.31 * S,
        midLen: 0.275 * S,
        innerLen: 0.22 * S,
        coreY: 0.38 * S,
        rCore: 0.062 * S,
        rHalo: 0.088 * S
    });

    const matStone = makeMat('mat_lotus_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matWater = makeMat('mat_lotus_water', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.82, depthWrite: false
    });
    const matLeaf = makeMat('mat_lotus_leaf', 'primary_surface', {
        color: pal.leaf, roughness: 0.56, metalness: 0.02, aoBottom: 0.58, aoTop: 1.06
    });
    const matStem = makeMat('mat_lotus_stem', 'wood_natural', {
        color: pal.stem, roughness: 0.70, metalness: 0.02, microKind: 'bark'
    });
    const matPetalOuter = makeMat('mat_lotus_petal_outer', 'primary_surface', {
        color: pal.petalOuter, roughness: 0.44, metalness: 0.03,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.16 : 0.04,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.04,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.16, nightUseAccent: true
    });
    const matPetalInner = makeMat('mat_lotus_petal_inner', 'cloth_accent', {
        color: pal.petalInner, roughness: 0.36, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.34 : 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.34, nightUseAccent: true
    });
    const matGold = makeMat('mat_lotus_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matDew = makeMat('mat_lotus_dew', 'glass_clear', {
        color: '#E6F9FF', roughness: 0.08, metalness: 0.14, transparent: true, opacity: 0.72, depthWrite: false
    });
    const matGlow = makeMat('mat_lotus_glow_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.55,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.55,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matHalo = makeMat('mat_lotus_glow_halo', 'emissive_core', {
        color: pal.halo, roughness: 0.12, metalness: 0.0,
        transparent: true, opacity: nightMode ? 0.34 : 0.18, depthWrite: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerMaterialEffect(matGlow, { pulseHz: 0.65, pulseAmpRange: [0.78, 1.32] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.celestial_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lotus_stone) matByName.mat_lotus_stone.color.set(p.stone);
        if (matByName.mat_lotus_water) matByName.mat_lotus_water.color.set(p.water);
        if (matByName.mat_lotus_leaf) matByName.mat_lotus_leaf.color.set(p.leaf);
        if (matByName.mat_lotus_stem) matByName.mat_lotus_stem.color.set(p.stem);
        if (matByName.mat_lotus_gold) matByName.mat_lotus_gold.color.set(p.gold);
        if (matByName.mat_lotus_petal_outer) {
            matByName.mat_lotus_petal_outer.color.set(p.petalOuter);
            setDayEmissive(matByName.mat_lotus_petal_outer, g, 0.04);
            setNightEmissive(matByName.mat_lotus_petal_outer, g, 0.16);
        }
        if (matByName.mat_lotus_petal_inner) {
            matByName.mat_lotus_petal_inner.color.set(p.petalInner);
            setDayEmissive(matByName.mat_lotus_petal_inner, g, 0.08);
            setNightEmissive(matByName.mat_lotus_petal_inner, g, 0.34);
        }
        if (matByName.mat_lotus_glow_core) {
            matByName.mat_lotus_glow_core.color.set(g);
            setDayEmissive(matByName.mat_lotus_glow_core, g, 0.55);
            setNightEmissive(matByName.mat_lotus_glow_core, g, 1.65);
        }
        if (matByName.mat_lotus_glow_halo) {
            matByName.mat_lotus_glow_halo.color.set(p.halo);
            setDayEmissive(matByName.mat_lotus_glow_halo, g, 0.35);
            setNightEmissive(matByName.mat_lotus_glow_halo, g, 1.15);
        }
    });

    // ---- 1. Grounded Miniature Pond Plinth & Water Surface ----
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, L.plinthH * 0.32],
        [L.rPlinth * 0.98, L.plinthH * 0.85],
        [L.rPlinth * 0.90, L.plinthH],
        [L.rWater, L.plinthH * 0.96],
        [L.rWater * 0.95, L.plinthH * 0.62],
        [0, L.plinthH * 0.62]
    ], 24);
    const plinthMesh = markNamedPart(makeMesh('lotus_pond_plinth', plinthGeo, matStone));
    animGroup.add(plinthMesh);

    const waterDiscGeo = makeLatheProfile([
        [0, L.plinthH * 0.60],
        [L.rWater * 0.99, L.plinthH * 0.60],
        [L.rWater * 0.99, L.waterY],
        [0, L.waterY]
    ], 24);
    const waterMesh = markNamedPart(makeMesh('lotus_water_surface', waterDiscGeo, matWater, false));
    animGroup.add(waterMesh);

    const ripplePts = [];
    for (let i = 0; i <= 20; i++) {
        const ang = (i / 20) * Math.PI * 2;
        ripplePts.push([Math.cos(ang) * L.rWater * 0.72, L.waterY + 0.004 * S, Math.sin(ang) * L.rWater * 0.72]);
    }
    const rippleMesh = makeMesh('lotus_water_ripple', makeTaperedTube(ripplePts, 0.007 * S, 24, 6, { closed: true }), matGlow, false);
    animGroup.add(rippleMesh);

    // ---- 2. Asymmetric Sculpted Lily Pads with V-Notch & Veins ----
    const makePadGeo = (rPad, notchAng) => {
        const pts = [[0, 0]];
        const segs = 16;
        const startA = notchAng + 0.24;
        const endA = notchAng + Math.PI * 2 - 0.24;
        for (let i = 0; i <= segs; i++) {
            const a = startA + (i / segs) * (endA - startA);
            const wobble = 1.0 + 0.035 * Math.sin(a * 5);
            pts.push([Math.cos(a) * rPad * wobble, Math.sin(a) * rPad * wobble]);
        }
        return makeBeveledExtrude(pts, L.padThick, 0.008 * S, { axis: 'y', cornerRadius: 0.015 * S, bevelSegments: 2 });
    };

    const padSpecs = [
        { name: 'lily_pad_main', r: L.rPadMain, x: -0.06 * S, z: 0.04 * S, y: L.waterY - 0.004 * S, notch: 0.55, tiltX: 0.02, tiltZ: -0.02 },
        { name: 'lily_pad_side_a', r: L.rPadSubA, x: 0.22 * S, z: -0.14 * S, y: L.waterY - 0.008 * S, notch: -1.1, tiltX: -0.03, tiltZ: 0.03 },
        { name: 'lily_pad_side_b', r: L.rPadSubB, x: -0.22 * S, z: -0.18 * S, y: L.waterY - 0.006 * S, notch: 2.3, tiltX: 0.025, tiltZ: 0.02 }
    ];
    for (const ps of padSpecs) {
        const padMesh = markNamedPart(makeMesh(ps.name, makePadGeo(ps.r, ps.notch), matLeaf));
        padMesh.position.set(ps.x, ps.y, ps.z);
        padMesh.rotation.set(ps.tiltX, 0, ps.tiltZ);
        animGroup.add(padMesh);
        for (let v = 0; v < 4; v++) {
            const va = ps.notch + 0.95 + v * 1.15;
            const veinPts = [
                [ps.x, ps.y + L.padThick * 0.9, ps.z],
                [ps.x + Math.cos(va) * ps.r * 0.45, ps.y + L.padThick * 1.02, ps.z + Math.sin(va) * ps.r * 0.45],
                [ps.x + Math.cos(va) * ps.r * 0.82, ps.y + L.padThick * 0.88, ps.z + Math.sin(va) * ps.r * 0.82]
            ];
            animGroup.add(makeMesh(`${ps.name}_vein_${v}`, makeTaperedTube(veinPts, [0.008 * S, 0.006 * S, 0.003 * S], 6, 5), matStem));
        }
    }

    // ---- 3. Calyx Pedestal & Outer Sepals ----
    const stemBaseGeo = makeLatheProfile([
        [0, L.plinthH * 0.55],
        [L.rCalyx * 0.55, L.plinthH * 0.55],
        [L.rCalyx * 0.42, L.calyxY * 0.78],
        [L.rCalyx * 0.92, L.calyxY],
        [L.rCalyx, L.calyxY + 0.032 * S],
        [0, L.calyxY + 0.032 * S]
    ], 16);
    const calyxBase = markNamedPart(makeMesh('lotus_calyx_base', stemBaseGeo, matStem));
    animGroup.add(calyxBase);

    const cuppedProfile = [
        [-1.0, 0.22], [-0.62, -0.14], [0.0, -0.26], [0.62, -0.14], [1.0, 0.22],
        [0.62, 0.28], [0.0, 0.24], [-0.62, 0.28]
    ];

    const buildPetalLoft = (len, maxW, maxThick, splayDeg, cupCurve) => {
        const rad = (splayDeg * Math.PI) / 180;
        const path = [];
        for (let i = 0; i <= 5; i++) {
            const t = i / 5;
            const bend = rad * (0.55 + 0.55 * t) - cupCurve * t * t;
            const dist = len * t;
            path.push([0, Math.cos(bend) * dist, Math.sin(bend) * dist]);
        }
        const stations = [
            { t: 0.0, profile: cuppedProfile, scaleX: maxW * 0.30, scaleY: maxThick * 0.85 },
            { t: 0.25, profile: cuppedProfile, scaleX: maxW * 0.78, scaleY: maxThick * 1.0 },
            { t: 0.52, profile: cuppedProfile, scaleX: maxW * 1.0, scaleY: maxThick * 0.92 },
            { t: 0.80, profile: cuppedProfile, scaleX: maxW * 0.64, scaleY: maxThick * 0.65 },
            { t: 1.0, profile: cuppedProfile, scaleX: maxW * 0.10, scaleY: maxThick * 0.25 }
        ];
        return makeLoftSurface(path, stations, { tubularSeg: 9, radialSeg: 8, normalHint: [1, 0, 0], smoothCapNormals: true });
    };

    const sepalSplay = 58 + 20 * bloomOpen;
    const sepalTemplate = buildPetalLoft(L.outerLen * 0.62, 0.056 * S, 0.022 * S, sepalSplay, 0.14);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + 0.18;
        const sep = makeMesh(`lotus_sepal_${i}`, cloneGeoSafe(sepalTemplate), matStem);
        sep.position.set(Math.sin(ang) * L.rCalyx * 0.55, L.calyxY + 0.008 * S, Math.cos(ang) * L.rCalyx * 0.55);
        sep.rotation.y = ang;
        animGroup.add(sep);
    }
    sepalTemplate.dispose();

    // ---- 4. Multi-Tier Sculpted Lotus Petals (Outer, Mid, Inner) ----
    const outerSplay = 38 + 38 * bloomOpen;
    const midSplay = 22 + 30 * bloomOpen;
    const innerSplay = 10 + 18 * bloomOpen;

    const outerTemplate = buildPetalLoft(L.outerLen, 0.088 * S, 0.030 * S, outerSplay, 0.30);
    const midTemplate = buildPetalLoft(L.midLen, 0.078 * S, 0.028 * S, midSplay, 0.34);
    const innerTemplate = buildPetalLoft(L.innerLen, 0.062 * S, 0.024 * S, innerSplay, 0.38);

    for (let i = 0; i < petalCount; i++) {
        const ang = (i / petalCount) * Math.PI * 2;
        const jitter = (rand() - 0.5) * 0.04;
        const pOut = makeMesh(`lotus_petal_outer_${i}`, cloneGeoSafe(outerTemplate), matPetalOuter);
        pOut.position.set(Math.sin(ang) * L.rCalyx * 0.42, L.calyxY + 0.018 * S, Math.cos(ang) * L.rCalyx * 0.42);
        pOut.rotation.set(jitter, ang, 0);
        animGroup.add(pOut);

        const midAng = ang + Math.PI / petalCount;
        const pMid = makeMesh(`lotus_petal_mid_${i}`, cloneGeoSafe(midTemplate), matPetalOuter);
        pMid.position.set(Math.sin(midAng) * L.rCalyx * 0.34, L.calyxY + 0.030 * S, Math.cos(midAng) * L.rCalyx * 0.34);
        pMid.rotation.set(-jitter * 0.7, midAng, 0);
        animGroup.add(pMid);
    }

    const innerCount = Math.max(5, petalCount - 1);
    for (let i = 0; i < innerCount; i++) {
        const ang = (i / innerCount) * Math.PI * 2 + 0.25;
        const pIn = makeMesh(`lotus_petal_inner_${i}`, cloneGeoSafe(innerTemplate), matPetalInner);
        pIn.position.set(Math.sin(ang) * L.rCalyx * 0.22, L.calyxY + 0.042 * S, Math.cos(ang) * L.rCalyx * 0.22);
        pIn.rotation.y = ang;
        animGroup.add(pIn);
    }
    outerTemplate.dispose();
    midTemplate.dispose();
    innerTemplate.dispose();

    // ---- 5. Golden Seed Pod, Top Seed Decal & Glowing Stamen Crown ----
    const podBaseY = L.calyxY + 0.028 * S;
    const podGeo = makeLatheProfile([
        [0, 0],
        [L.rPodBot, 0],
        [L.rPodTop * 0.94, L.podH * 0.78],
        [L.rPodTop, L.podH * 0.94],
        [L.rPodTop * 0.88, L.podH],
        [0, L.podH]
    ], 18);
    const seedPod = markNamedPart(makeMesh('lotus_seed_pod', podGeo, matGold));
    seedPod.position.set(0, podBaseY, 0);
    animGroup.add(seedPod);

    const podDecalMat = makeCanvasDecal('mat_lotus_seed_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.gold;
        ctx2d.fillRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5;
        ctx2d.strokeStyle = '#FFF6D8';
        ctx2d.lineWidth = w * 0.04;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        const drawSeedDot = (x, y, r) => {
            ctx2d.fillStyle = '#3B2810';
            ctx2d.beginPath();
            ctx2d.arc(x, y, r, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = glowHex;
            ctx2d.beginPath();
            ctx2d.arc(x, y, r * 0.58, 0, Math.PI * 2);
            ctx2d.fill();
        };
        drawSeedDot(cx, cy, w * 0.085);
        for (let k = 0; k < 6; k++) {
            const a = (k / 6) * Math.PI * 2;
            drawSeedDot(cx + Math.cos(a) * w * 0.25, cy + Math.sin(a) * w * 0.25, w * 0.072);
        }
    }, {
        width: 512, height: 512, clipCircle: true, roughness: 0.30, metalness: 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    mountSurfaceDecal('lotus_seed_pod_decal', seedPod, podDecalMat, [L.rPodTop * 1.66, L.rPodTop * 1.66], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const stamenCount = 9;
    const antherTemplate = makeSmoothBlob(0.015 * S, { wSeg: 7, hSeg: 6, amp: 0.08, scaleX: 1.0, scaleY: 1.35, scaleZ: 1.0 });
    for (let i = 0; i < stamenCount; i++) {
        const a = (i / stamenCount) * Math.PI * 2;
        const rStart = L.rPodBot * 0.92;
        const rMid = L.rPodTop * (1.12 + 0.14 * bloomOpen);
        const rTip = L.rPodTop * (1.28 + 0.22 * bloomOpen);
        const yTip = podBaseY + L.podH + (0.045 + 0.015 * (i % 2)) * S;
        const pts = [
            [Math.cos(a) * rStart, podBaseY + 0.015 * S, Math.sin(a) * rStart],
            [Math.cos(a) * rMid, podBaseY + L.podH * 0.62, Math.sin(a) * rMid],
            [Math.cos(a) * rTip, yTip, Math.sin(a) * rTip]
        ];
        animGroup.add(makeMesh(`lotus_stamen_stem_${i}`, makeTaperedTube(pts, [0.006 * S, 0.005 * S, 0.004 * S], 6, 5), matGold));
        const anther = makeMesh(`lotus_stamen_tip_${i}`, cloneGeoSafe(antherTemplate), matGlow, false);
        anther.position.set(pts[2][0], pts[2][1], pts[2][2]);
        animGroup.add(anther);
    }
    antherTemplate.dispose();

    // ---- 6. Floating Bioluminescent Core Orb (`core_pivot`) ----
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.025 * S, bobHz: 0.8 }
    });
    const coreGeo = makeSmoothBlob(L.rCore, { wSeg: 12, hSeg: 10, amp: 0.07, scaleX: 1.0, scaleY: 1.18, scaleZ: 1.0 });
    const corePair = makeVolumetricShellPair('lotus_energy_core', coreGeo, matGlow, matHalo, { coreScale: 0.72, gltfSafeOpaqueCore: true });
    corePair.coreMesh.userData.allowFloat = true;
    corePair.haloMesh.userData.allowFloat = true;
    markNamedPart(corePair.coreMesh);
    corePivot.add(corePair.group);

    // ---- 7. Asymmetric Pond Stones, Rune Plaque, Side Bud & Morning Dew ----
    const pebbleGeoA = makeSmoothBlob(0.085 * S, { wSeg: 9, hSeg: 7, amp: 0.14, scaleX: 1.35, scaleY: 0.62, scaleZ: 1.05 });
    const pebbleA = makeMesh('lotus_pond_stone_a', pebbleGeoA, matStone);
    pebbleA.position.set(-0.34 * S, L.plinthH + 0.018 * S, 0.20 * S);
    pebbleA.rotation.y = 0.55;
    animGroup.add(pebbleA);

    const runeStone = markNamedPart(makeMesh('lotus_rune_stone', makeRoundedBox(0.16 * S, 0.14 * S, 0.09 * S, 0.024 * S, 2, 2.4, 0.88), matStone));
    runeStone.position.set(0.32 * S, L.plinthH + 0.052 * S, 0.24 * S);
    runeStone.rotation.set(-0.08, -0.45, 0.04);
    animGroup.add(runeStone);

    const filigreeMat = makeCanvasDecal('mat_lotus_elven_rune', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', { bgColor: pal.stone, primaryColor: pal.gold, accentColor: glowHex });
    }, {
        width: 512, height: 512, roughness: 0.42, metalness: 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.10,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.75, nightUseAccent: true
    });
    mountSurfaceDecal('lotus_rune_medallion', runeStone, filigreeMat, [0.11 * S, 0.095 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    if (hasSideBudAndDew) {
        const budStemPts = [
            [0.14 * S, L.plinthH * 0.65, -0.14 * S],
            [0.24 * S, L.plinthH + 0.10 * S, -0.20 * S],
            [0.28 * S, L.plinthH + 0.23 * S, -0.18 * S]
        ];
        const budStem = markNamedPart(makeMesh('lotus_side_bud_stem', makeTaperedTube(budStemPts, [0.022 * S, 0.016 * S, 0.013 * S], 8, 6), matStem));
        animGroup.add(budStem);

        const budTip = budStemPts[2];
        const budCalyx = makeMesh('lotus_side_bud_calyx', makeSmoothBlob(0.032 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleY: 0.85 }), matStem);
        budCalyx.position.set(budTip[0], budTip[1], budTip[2]);
        animGroup.add(budCalyx);

        const budPetalTemplate = buildPetalLoft(0.115 * S, 0.038 * S, 0.018 * S, 16, 0.36);
        for (let b = 0; b < 4; b++) {
            const ba = (b / 4) * Math.PI * 2 + 0.4;
            const bp = makeMesh(`lotus_side_bud_petal_${b}`, cloneGeoSafe(budPetalTemplate), matPetalInner);
            bp.position.set(budTip[0] + Math.sin(ba) * 0.012 * S, budTip[1] + 0.006 * S, budTip[2] + Math.cos(ba) * 0.012 * S);
            bp.rotation.y = ba;
            animGroup.add(bp);
        }
        budPetalTemplate.dispose();

        const dewTemplate = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.15 });
        for (const [di, dx, dz, sc] of [
            [0, -0.22 * S, 0.16 * S, 1.0],
            [1, 0.24 * S, -0.06 * S, 0.82],
            [2, -0.26 * S, -0.16 * S, 0.75]
        ]) {
            const dew = makeMesh(`lotus_dew_drop_${di}`, cloneGeoSafe(dewTemplate), matDew, false);
            dew.position.set(dx, L.waterY + L.padThick * 0.88, dz);
            dew.scale.setScalar(sc);
            animGroup.add(dew);
        }
        dewTemplate.dispose();

        const moteTemplate = makeSmoothBlob(0.016 * S, { wSeg: 6, hSeg: 5, amp: 0.08 });
        for (const [mi, mx, my, mz] of [
            [0, -0.20 * S, L.coreY + 0.09 * S, 0.14 * S],
            [1, 0.19 * S, L.coreY + 0.04 * S, -0.12 * S]
        ]) {
            const mote = makeMesh(`lotus_pollen_mote_${mi}`, cloneGeoSafe(moteTemplate), matGlow, false);
            mote.position.set(mx, my, mz);
            mote.userData.allowFloat = true;
            corePivot.add(mote);
        }
        moteTemplate.dispose();
    }

    // ---- 8. Sockets & Analytical Physics Collider ----
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth + 0.04 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('top_stack', corePivot, [0, L.rCore + 0.02 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_lotus_diorama', type: 'box', parentNode: animGroup, layer: 'foliage' });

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