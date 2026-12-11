// Asset: carnivorous_plant | Pack: nature | OpenPoly3D V1.0 Recipe
// Vinyl chibi botanical flytrap on mossy earth plinth with articulated stem & snapping jaws.
// Knobs: colorway, accentColor, stemHeight, jawOpen, hasMiniBuds, nightMode, scale.

export const meta = {
    id: 'carnivorous_plant',
    name: 'Carnivorous Plant',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.78, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['articulated_jaws', 'bioluminescent_lure', 'equippable_sockets'],
    sceneTags: ['plant', 'carnivorous', 'flytrap', 'flora', 'nature', 'swamp', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_crimson', options: ['emerald_crimson', 'venom_violet', 'sunburst_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stemHeight: { type: 'number', group: 'proportion', default: 0.78, min: 0.55, max: 1.05, step: 0.05 },
        jawOpen: { type: 'number', group: 'state', default: 0.55, min: 0.1, max: 1.0, step: 0.1 },
        hasMiniBuds: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Flytrap', values: { colorway: 'emerald_crimson', accentColor: '', stemHeight: 0.78, jawOpen: 0.55, hasMiniBuds: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Snapped Sprout', values: { colorway: 'emerald_crimson', accentColor: '', stemHeight: 0.55, jawOpen: 0.2, hasMiniBuds: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Giant Suntrap', values: { colorway: 'sunburst_amber', accentColor: '', stemHeight: 1.05, jawOpen: 0.85, hasMiniBuds: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Nocturnal Venomtrap', values: { colorway: 'venom_violet', accentColor: '#00E5FF', stemHeight: 0.85, jawOpen: 0.9, hasMiniBuds: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Tall Solo Stalk', values: { colorway: 'sunburst_amber', accentColor: '#FF9E2C', stemHeight: 0.95, jawOpen: 0.4, hasMiniBuds: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['giant_glowing_mushroom', 'swamp_lily_pad_cluster', 'mossy_totem_lantern', 'poison_spore_pod'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeLatheProfile, makeLoftSurface, makeTaperedTube, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal, inferWorldTerrainRoleProfile,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_crimson', 'venom_violet', 'sunburst_amber'], 'emerald_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stemHeight = clamp(options.stemHeight, 0.55, 1.05, 0.78);
    const jawOpen = clamp(options.jawOpen, 0.1, 1.0, 0.55);
    const hasMiniBuds = options.hasMiniBuds !== undefined ? Boolean(options.hasMiniBuds) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, stemHeight, jawOpen, hasMiniBuds, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        emerald_crimson: {
            soil: '#52443A', moss: '#4A8C3F', stem: '#3B8C4A', head: '#2F7D43',
            lip: '#D64550', gullet: '#8E1F34', fang: '#FFF4DE', glow: '#9CFF2E', spot: '#F5E46B'
        },
        venom_violet: {
            soil: '#3E3846', moss: '#3B6E5C', stem: '#386B5E', head: '#5D3A82',
            lip: '#C9448C', gullet: '#4E1747', fang: '#EDE8F8', glow: '#00E5FF', spot: '#FF5CA8'
        },
        sunburst_amber: {
            soil: '#5C4838', moss: '#5D8F3B', stem: '#4B8A3E', head: '#C95D28',
            lip: '#F2A33C', gullet: '#7D221D', fang: '#FFF6E5', glow: '#FF9E2C', spot: '#FFE169'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rMound: 0.56 * S,
        moundH: 0.18 * S,
        rootCrownY: 0.15 * S,
        stemH: stemHeight * S,
        stemFwd: 0.12 * S,
        rStemBase: 0.088 * S,
        rStemTop: 0.068 * S,
        headLen: 0.56 * S,
        headW: 0.28 * S,
        headH: 0.24 * S,
        jawOpenRad: (0.14 + jawOpen * 0.72),
        hasMiniBuds
    });

    const matSoil = makeMat('mat_plant_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matMoss = makeMat('mat_plant_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.86, metalness: 0.02, microKind: 'bark', aoMode: 'warm'
    });
    const matStem = makeMat('mat_plant_stem', 'organic_skin', {
        color: pal.stem, roughness: 0.48, metalness: 0.04, aoMode: 'warm', aoBottom: 0.62, aoTop: 1.04
    });
    const matHead = makeMat('mat_plant_head', 'primary_surface', {
        color: pal.head, roughness: 0.40, metalness: 0.06, aoMode: 'warm', aoBottom: 0.66, aoTop: 1.05
    });
    const matLip = makeMat('mat_plant_lip', 'secondary_trim', {
        color: pal.lip, roughness: 0.36, metalness: 0.05, aoMode: 'warm'
    });
    const matGullet = makeMat('mat_plant_gullet', 'organic_skin', {
        color: pal.gullet, roughness: 0.16, metalness: 0.08, clearcoat: 0.4, clearcoatRoughness: 0.18
    });
    const matFang = makeMat('mat_plant_fang', 'secondary_trim', {
        color: pal.fang, roughness: 0.24, metalness: 0.08, microKind: 'horn_bone'
    });
    const matSpot = makeMat('mat_plant_spot', 'secondary_trim', {
        color: pal.spot, roughness: 0.32, metalness: 0.05
    });
    const matNectar = makeMat('mat_plant_nectar', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matNectar, { pulseHz: 0.6, pulseAmpRange: [0.82, 1.18] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_plant_soil) matByName.mat_plant_soil.color.set(p.soil);
        if (matByName.mat_plant_moss) matByName.mat_plant_moss.color.set(p.moss);
        if (matByName.mat_plant_stem) matByName.mat_plant_stem.color.set(p.stem);
        if (matByName.mat_plant_head) matByName.mat_plant_head.color.set(p.head);
        if (matByName.mat_plant_lip) matByName.mat_plant_lip.color.set(p.lip);
        if (matByName.mat_plant_gullet) matByName.mat_plant_gullet.color.set(p.gullet);
        if (matByName.mat_plant_fang) matByName.mat_plant_fang.color.set(p.fang);
        if (matByName.mat_plant_spot) matByName.mat_plant_spot.color.set(p.spot);
        if (matByName.mat_plant_nectar) {
            matByName.mat_plant_nectar.color.set(g);
            setDayEmissive(matByName.mat_plant_nectar, g, 0.18);
            setNightEmissive(matByName.mat_plant_nectar, g, 1.55);
        }
    });

    // 1. Base Earth Plinth, Moss Cushions, Pebbles & Flared Vinyl Roots
    const moundGeo = makeLatheProfile([
        [0, 0],
        [L.rMound * 0.96, 0],
        [L.rMound, L.moundH * 0.28],
        [L.rMound * 0.92, L.moundH * 0.68],
        [L.rMound * 0.64, L.moundH * 0.96],
        [0, L.moundH]
    ], lodSeg(18, 12));
    const moundMesh = markNamedPart(makeMesh('plant_earth_mound', moundGeo, matSoil));
    animGroup.add(moundMesh);

    const mossGeo = makeSmoothBlob(0.18 * S, { wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), amp: 0.12, scaleX: 1.35, scaleY: 0.42, scaleZ: 1.15 });
    for (let i = 0; i < 4; i++) {
        const a = i * (Math.PI * 0.5) + 0.35 + (rand() - 0.5) * 0.2;
        const rOff = L.rMound * 0.52;
        const moss = makeMesh(`plant_moss_pad_${i + 1}`, mossGeo, matMoss);
        moss.position.set(Math.cos(a) * rOff, L.moundH * 0.72, Math.sin(a) * rOff);
        moss.rotation.y = a;
        animGroup.add(moss);
    }
    mossGeo.dispose();

    const pebbleGeo = makeSmoothBlob(0.085 * S, { wSeg: lodSeg(9, 6), hSeg: lodSeg(7, 6), amp: 0.14, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.0 });
    for (const [pi, px, pz, sc] of [
        [1, 0.34 * S, 0.24 * S, 1.05],
        [2, -0.36 * S, 0.18 * S, 0.85],
        [3, -0.18 * S, -0.36 * S, 0.95]
    ]) {
        const stone = makeMesh(`plant_pebble_${pi}`, pebbleGeo, matSoil);
        stone.position.set(px, L.moundH * 0.48, pz);
        stone.scale.setScalar(sc);
        stone.rotation.set((rand() - 0.5) * 0.15, rand() * Math.PI, (rand() - 0.5) * 0.15);
        animGroup.add(stone);
    }
    pebbleGeo.dispose();

    for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2 + 0.18;
        const c = Math.cos(a), s = Math.sin(a);
        const rEnd = L.rMound * (0.64 + rand() * 0.12);
        const rootPts = [
            [c * 0.03 * S, L.rootCrownY + 0.04 * S, s * 0.03 * S],
            [c * rEnd * 0.46, L.moundH * 0.98, s * rEnd * 0.46],
            [c * rEnd * 0.82, L.moundH * 0.68, s * rEnd * 0.82],
            [c * rEnd, L.moundH * 0.24, s * rEnd]
        ];
        const rootGeo = makeTaperedTube(rootPts, [0.056 * S, 0.044 * S, 0.032 * S, 0.014 * S], lodSeg(10, 7), lodSeg(7, 5));
        animGroup.add(makeMesh(`plant_root_${i + 1}`, rootGeo, matStem));
    }

    const rosetteLeafPath = [
        [0, -0.01 * S, 0.03 * S],
        [0, 0.09 * S, 0.18 * S],
        [0, 0.14 * S, 0.36 * S],
        [0, 0.08 * S, 0.52 * S]
    ];
    const rosetteLeafGeo = makeLoftSurface(rosetteLeafPath, [
        { t: 0.0, profile: 'circle', scaleX: 0.058 * S, scaleY: 0.026 * S },
        { t: 0.35, profile: 'circle', scaleX: 0.125 * S, scaleY: 0.030 * S },
        { t: 0.72, profile: 'circle', scaleX: 0.108 * S, scaleY: 0.022 * S },
        { t: 1.0, profile: 'circle', scaleX: 0.016 * S, scaleY: 0.010 * S }
    ], { tubularSeg: lodSeg(10, 7), radialSeg: lodSeg(8, 6), normalHint: [1, 0, 0], binormalHint: [0, 1, 0] });

    const leafRibGeo = makeTaperedTube([
        [0, 0.012 * S, 0.05 * S],
        [0, 0.112 * S, 0.19 * S],
        [0, 0.158 * S, 0.36 * S],
        [0, 0.092 * S, 0.48 * S]
    ], [0.016 * S, 0.014 * S, 0.010 * S, 0.005 * S], lodSeg(8, 6), lodSeg(6, 5));

    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + 0.28;
        const leafGroup = new THREE.Group();
        leafGroup.name = `rosette_leaf_grp_${i + 1}`;
        leafGroup.position.set(0, L.rootCrownY, 0);
        leafGroup.rotation.set((rand() - 0.5) * 0.08, a, (rand() - 0.5) * 0.08);
        leafGroup.add(makeMesh(`plant_rosette_leaf_${i + 1}`, rosetteLeafGeo, matStem));
        leafGroup.add(makeMesh(`plant_rosette_rib_${i + 1}`, leafRibGeo, matLip));
        animGroup.add(leafGroup);
    }
    rosetteLeafGeo.dispose();
    leafRibGeo.dispose();

    // 2. Articulated S-Curved Stem & Calyx Bracts
    const stemPivot = markNamedPart(mountPivotAtLocal('stem_pivot', animGroup, [0, L.rootCrownY, 0], {
        role: 'plant_stem_sway',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 22], y: [-35, 35], z: [-20, 20] },
        idleMotion: { swayAmpDeg: 4, swayHz: 0.45 }
    }));

    const stemPts = [
        [0, -0.04 * S, 0],
        [0.018 * S, L.stemH * 0.32, -0.08 * S],
        [-0.012 * S, L.stemH * 0.70, -0.03 * S],
        [0, L.stemH + 0.03 * S, L.stemFwd]
    ];
    const stemGeo = makeTaperedTube(stemPts, [L.rStemBase, L.rStemBase * 0.86, L.rStemTop * 1.06, L.rStemTop], lodSeg(14, 10), lodSeg(10, 8));
    stemPivot.add(markNamedPart(makeMesh('plant_main_stem', stemGeo, matStem)));

    const nodeRingGeo = makeLatheProfile([
        [0, -0.022 * S],
        [L.rStemBase * 1.16, -0.012 * S],
        [L.rStemBase * 1.24, 0],
        [L.rStemBase * 1.12, 0.016 * S],
        [0, 0.024 * S]
    ], lodSeg(12, 8));
    const nodeRing = makeMesh('plant_stem_node_ring', nodeRingGeo, matLip);
    nodeRing.position.set(0.012 * S, L.stemH * 0.36, -0.075 * S);
    nodeRing.rotation.x = 0.22;
    stemPivot.add(nodeRing);

    for (const sgn of [-1, 1]) {
        const tendrilPts = [
            [sgn * L.rStemBase * 0.6, L.stemH * 0.44, -0.05 * S],
            [sgn * 0.16 * S, L.stemH * 0.52, -0.02 * S],
            [sgn * 0.23 * S, L.stemH * 0.44, 0.08 * S],
            [sgn * 0.19 * S, L.stemH * 0.36, 0.14 * S],
            [sgn * 0.14 * S, L.stemH * 0.40, 0.11 * S]
        ];
        const tendrilGeo = makeTaperedTube(tendrilPts, [0.024 * S, 0.018 * S, 0.014 * S, 0.010 * S, 0.006 * S], lodSeg(12, 8), lodSeg(6, 5));
        stemPivot.add(makeMesh(`plant_stem_tendril_${sgn > 0 ? 'l' : 'r'}`, tendrilGeo, matStem));
    }

    // 3. Articulated Hero Trap Head (Upper & Lower Snapping Jaws)
    const headPivot = markNamedPart(mountPivotAtLocal('head_pivot', stemPivot, [0, L.stemH, L.stemFwd], {
        role: 'plant_head_aim',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 24], y: [-30, 30], z: [-18, 18] }
    }));

    const calyxCupGeo = makeSmoothBlob(L.headW * 0.58, { wSeg: lodSeg(12, 8), hSeg: lodSeg(10, 8), amp: 0.06, scaleX: 1.05, scaleY: 0.96, scaleZ: 1.08 });
    const calyxCup = markNamedPart(makeMesh('plant_calyx_bulb', calyxCupGeo, matHead));
    calyxCup.position.set(0, 0, -0.02 * S);
    headPivot.add(calyxCup);

    const sepalGeo = makeLoftSurface([
        [0, 0, -0.02 * S],
        [0, -0.04 * S, -0.10 * S],
        [0, -0.11 * S, -0.18 * S]
    ], [
        { t: 0.0, profile: 'circle', scaleX: 0.046 * S, scaleY: 0.020 * S },
        { t: 0.5, profile: 'circle', scaleX: 0.062 * S, scaleY: 0.018 * S },
        { t: 1.0, profile: 'circle', scaleX: 0.012 * S, scaleY: 0.008 * S }
    ], { tubularSeg: lodSeg(7, 5), radialSeg: lodSeg(6, 5), normalHint: [1, 0, 0], binormalHint: [0, 1, 0] });
    for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2 + 0.3;
        const sp = makeMesh(`plant_calyx_sepal_${i + 1}`, sepalGeo, matStem);
        sp.position.set(Math.cos(a) * 0.07 * S, Math.sin(a) * 0.06 * S, -0.03 * S);
        sp.rotation.z = a - Math.PI * 0.5;
        headPivot.add(sp);
    }
    sepalGeo.dispose();

    const makeJawProfile = (isUpper) => {
        const pts = [];
        const steps = 6;
        if (isUpper) {
            for (let i = 0; i <= steps; i++) {
                const ang = (i / steps) * Math.PI;
                pts.push([Math.cos(ang), Math.sin(ang) * 0.94]);
            }
            for (let i = steps; i >= 0; i--) {
                const ang = (i / steps) * Math.PI;
                pts.push([Math.cos(ang) * 0.76, Math.sin(ang) * 0.46 + 0.06]);
            }
        } else {
            for (let i = steps; i >= 0; i--) {
                const ang = (i / steps) * Math.PI;
                pts.push([Math.cos(ang), -Math.sin(ang) * 0.92]);
            }
            for (let i = 0; i <= steps; i++) {
                const ang = (i / steps) * Math.PI;
                pts.push([Math.cos(ang) * 0.76, -(Math.sin(ang) * 0.46 + 0.06)]);
            }
        }
        return pts;
    };

    const jawPath = [
        [0, 0, -0.03 * S],
        [0, 0, L.headLen * 0.32],
        [0, 0, L.headLen * 0.68],
        [0, 0, L.headLen]
    ];
    const jawStations = (prof) => [
        { t: 0.0, profile: prof, scaleX: L.headW * 0.46, scaleY: L.headH * 0.48 },
        { t: 0.28, profile: prof, scaleX: L.headW * 0.92, scaleY: L.headH * 0.94 },
        { t: 0.62, profile: prof, scaleX: L.headW * 1.0, scaleY: L.headH * 1.0 },
        { t: 0.88, profile: prof, scaleX: L.headW * 0.74, scaleY: L.headH * 0.72 },
        { t: 1.0, profile: prof, scaleX: L.headW * 0.20, scaleY: L.headH * 0.22 }
    ];

    const evalJawRimPos = (u) => {
        const ang = (u - 0.5) * Math.PI;
        return [
            Math.sin(ang) * L.headW * 0.93,
            0,
            L.headLen * (0.14 + Math.cos(ang) * 0.82)
        ];
    };

    const fangGeo = makeLatheProfile([
        [0, 0],
        [0.024 * S, 0.004 * S],
        [0.020 * S, 0.032 * S],
        [0.010 * S, 0.072 * S],
        [0, 0.098 * S]
    ], lodSeg(8, 6));

    // Upper Jaw Pivot + Offset
    const jawUpperPivot = markNamedPart(mountPivotAtLocal('jaw_upper_pivot', headPivot, [0, 0.015 * S, 0], {
        role: 'jaw_upper_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-48, 8] }
    }));
    const jawUpperOffset = makeOffsetGroup(jawUpperPivot, 'jaw_upper_offset', { rot: [-L.jawOpenRad * 0.56, 0, 0] });

    const upperJawGeo = makeLoftSurface(jawPath, jawStations(makeJawProfile(true)), {
        tubularSeg: lodSeg(14, 10), radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0]
    });
    const upperJawMesh = markNamedPart(makeMesh('plant_upper_jaw', upperJawGeo, matHead));
    jawUpperOffset.add(upperJawMesh);

    const upperLipPts = [];
    for (let i = 0; i <= 10; i++) {
        const p = evalJawRimPos(i / 10);
        upperLipPts.push([p[0], 0.016 * S, p[2]]);
    }
    const upperLipGeo = makeTaperedTube(upperLipPts, [0.024 * S, 0.034 * S, 0.038 * S, 0.034 * S, 0.024 * S], lodSeg(16, 12), lodSeg(8, 6));
    jawUpperOffset.add(markNamedPart(makeMesh('plant_upper_lip', upperLipGeo, matLip)));

    for (let i = 0; i < 7; i++) {
        const u = 0.10 + (i / 6) * 0.80;
        const p = evalJawRimPos(u);
        const f = makeMesh(`plant_upper_fang_${i + 1}`, fangGeo, matFang);
        const sc = 0.78 + Math.sin(u * Math.PI) * 0.34;
        f.position.set(p[0] * 0.94, 0.012 * S, p[2] * 0.97);
        f.rotation.x = Math.PI + 0.14;
        f.rotation.z = (u - 0.5) * 0.25;
        f.scale.setScalar(sc);
        jawUpperOffset.add(f);
    }

    const dorsalSpineGeo = makeSmoothBlob(0.036 * S, { wSeg: lodSeg(8, 6), hSeg: lodSeg(6, 5), amp: 0.08, scaleX: 0.65, scaleY: 1.45, scaleZ: 1.35 });
    for (let i = 0; i < 4; i++) {
        const t = 0.14 + i * 0.18;
        const sp = makeMesh(`plant_dorsal_ridge_${i + 1}`, dorsalSpineGeo, matLip);
        sp.position.set(0, L.headH * (0.72 + Math.sin(t * Math.PI) * 0.22), L.headLen * t);
        sp.rotation.x = -0.35 + t * 0.55;
        sp.scale.setScalar(1.05 - i * 0.14);
        jawUpperOffset.add(sp);
    }
    dorsalSpineGeo.dispose();

    const wartGeo = makeSmoothBlob(0.034 * S, { wSeg: lodSeg(8, 6), hSeg: lodSeg(6, 5), amp: 0.06, scaleX: 1.1, scaleY: 0.55, scaleZ: 1.1 });
    for (const [wi, wx, wy, wz, rz, isGlow] of [
        [1, 0.18 * S, L.headH * 0.68, L.headLen * 0.42, -0.58, true],
        [2, -0.17 * S, L.headH * 0.70, L.headLen * 0.52, 0.55, false],
        [3, 0.14 * S, L.headH * 0.72, L.headLen * 0.72, -0.45, false],
        [4, -0.19 * S, L.headH * 0.56, L.headLen * 0.28, 0.72, true],
        [5, 0.21 * S, L.headH * 0.48, L.headLen * 0.24, -0.78, false]
    ]) {
        const w = makeMesh(`plant_jaw_spot_${wi}`, wartGeo, isGlow ? matNectar : matSpot);
        w.position.set(wx, wy, wz);
        w.rotation.z = rz;
        jawUpperOffset.add(w);
    }
    wartGeo.dispose();

    const spotDecalMat = makeCanvasDecal('mat_plant_crown_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5;
        ctx2d.fillStyle = pal.spot;
        ctx2d.globalAlpha = 0.88;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.22, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.lip;
        ctx2d.lineWidth = w * 0.06;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.34, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.gullet;
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.arc(cx + Math.cos(a) * w * 0.34, cy + Math.sin(a) * w * 0.34, w * 0.045, 0, Math.PI * 2);
            ctx2d.fill();
        }
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.36, metalness: 0.04 });
    mountSurfaceDecal('plant_crown_pattern', upperJawMesh, spotDecalMat, [0.16 * S, 0.16 * S], {
        face: '+y', shape: 'circle', offsetUV: [0, -0.02 * S], surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: jawUpperOffset
    });

    // Lower Jaw Pivot + Offset
    const jawLowerPivot = markNamedPart(mountPivotAtLocal('jaw_lower_pivot', headPivot, [0, -0.015 * S, 0], {
        role: 'jaw_lower_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-8, 48] }
    }));
    const jawLowerOffset = makeOffsetGroup(jawLowerPivot, 'jaw_lower_offset', { rot: [L.jawOpenRad * 0.44, 0, 0] });

    const lowerJawGeo = makeLoftSurface(jawPath, jawStations(makeJawProfile(false)), {
        tubularSeg: lodSeg(14, 10), radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0]
    });
    jawLowerOffset.add(markNamedPart(makeMesh('plant_lower_jaw', lowerJawGeo, matHead)));

    const lowerLipPts = [];
    for (let i = 0; i <= 10; i++) {
        const p = evalJawRimPos(i / 10);
        lowerLipPts.push([p[0], -0.016 * S, p[2]]);
    }
    const lowerLipGeo = makeTaperedTube(lowerLipPts, [0.024 * S, 0.032 * S, 0.036 * S, 0.032 * S, 0.024 * S], lodSeg(16, 12), lodSeg(8, 6));
    jawLowerOffset.add(markNamedPart(makeMesh('plant_lower_lip', lowerLipGeo, matLip)));

    for (let i = 0; i < 6; i++) {
        const u = 0.16 + (i / 5) * 0.68;
        const p = evalJawRimPos(u);
        const f = makeMesh(`plant_lower_fang_${i + 1}`, fangGeo, matFang);
        const sc = 0.72 + Math.sin(u * Math.PI) * 0.30;
        f.position.set(p[0] * 0.92, -0.012 * S, p[2] * 0.96);
        f.rotation.x = -0.14;
        f.rotation.z = -(u - 0.5) * 0.22;
        f.scale.setScalar(sc);
        jawLowerOffset.add(f);
    }
    fangGeo.dispose();

    const gulletGeo = makeSmoothBlob(L.headW * 0.56, { wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), amp: 0.05, scaleX: 1.05, scaleY: 0.44, scaleZ: 1.25 });
    const gulletMesh = markNamedPart(makeMesh('plant_inner_gullet', gulletGeo, matGullet));
    gulletMesh.position.set(0, -0.055 * S, L.headLen * 0.42);
    jawLowerOffset.add(gulletMesh);

    const tonguePts = [
        [0, -0.03 * S, L.headLen * 0.24],
        [0.015 * S, 0.01 * S, L.headLen * 0.56],
        [0.028 * S, -0.01 * S, L.headLen * 0.86],
        [0.012 * S, -0.065 * S, L.headLen * 0.96]
    ];
    const tongueGeo = makeTaperedTube(tonguePts, [0.036 * S, 0.032 * S, 0.024 * S, 0.012 * S], lodSeg(12, 8), lodSeg(8, 6), {
        profile: 'ribbon', aspect: 0.45, normalHint: [0, 1, 0]
    });
    jawLowerOffset.add(markNamedPart(makeMesh('plant_tongue', tongueGeo, matGullet)));

    const lureBulbGeo = makeSmoothBlob(0.048 * S, { wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), amp: 0.06, scaleX: 1.0, scaleY: 1.15, scaleZ: 1.0 });
    const lureBulb = markNamedPart(makeMesh('plant_nectar_lure', lureBulbGeo, matNectar));
    lureBulb.position.set(0, 0.008 * S, L.headLen * 0.30);
    jawLowerOffset.add(lureBulb);

    // 4. Optional Asymmetric Juvenile Offshoot Buds (Structure Knob)
    if (L.hasMiniBuds) {
        const budPodGeo = makeSmoothBlob(0.115 * S, { wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), amp: 0.08, scaleX: 0.95, scaleY: 0.88, scaleZ: 1.24 });
        const budLipGeo = makeTaperedTube([
            [-0.085 * S, 0, 0.03 * S],
            [-0.06 * S, 0, 0.11 * S],
            [0, 0, 0.135 * S],
            [0.06 * S, 0, 0.11 * S],
            [0.085 * S, 0, 0.03 * S]
        ], 0.018 * S, lodSeg(10, 8), lodSeg(6, 5));
        const dewGeo = makeSmoothBlob(0.024 * S, { wSeg: lodSeg(8, 6), hSeg: lodSeg(6, 5), amp: 0.04 });

        const budSpecs = [
            { tag: 'l', base: [0.16 * S, L.rootCrownY - 0.02 * S, 0.10 * S], mid: [0.34 * S, L.rootCrownY + 0.22 * S, 0.16 * S], tip: [0.40 * S, L.rootCrownY + 0.36 * S, 0.26 * S], rot: [-0.28, 0.52, -0.22], sc: 1.0 },
            { tag: 'r', base: [-0.15 * S, L.rootCrownY - 0.02 * S, -0.08 * S], mid: [-0.32 * S, L.rootCrownY + 0.30 * S, -0.14 * S], tip: [-0.36 * S, L.rootCrownY + 0.48 * S, -0.02 * S], rot: [-0.22, -0.82, 0.18], sc: 0.82 }
        ];
        for (const b of budSpecs) {
            const bStemGeo = makeTaperedTube([b.base, b.mid, b.tip], [0.042 * S * b.sc, 0.032 * S * b.sc, 0.026 * S * b.sc], lodSeg(10, 7), lodSeg(7, 5));
            animGroup.add(makeMesh(`plant_mini_stem_${b.tag}`, bStemGeo, matStem));

            const budGrp = new THREE.Group();
            budGrp.name = `plant_mini_bud_${b.tag}`;
            budGrp.position.set(b.tip[0], b.tip[1], b.tip[2]);
            budGrp.rotation.set(b.rot[0], b.rot[1], b.rot[2]);
            budGrp.scale.setScalar(b.sc);
            budGrp.add(markNamedPart(makeMesh(`plant_mini_pod_${b.tag}`, budPodGeo, matHead)));
            budGrp.add(makeMesh(`plant_mini_lip_${b.tag}`, budLipGeo, matLip));
            const dew = makeMesh(`plant_mini_dew_${b.tag}`, dewGeo, matNectar);
            dew.position.set(0, 0.068 * S, 0.075 * S);
            budGrp.add(dew);
            animGroup.add(budGrp);
        }
        budPodGeo.dispose();
        budLipGeo.dispose();
        dewGeo.dispose();
    }

    // 5. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.moundH * 0.22, L.rMound + 0.14 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('mouth_fx', jawLowerOffset, [0, 0.04 * S, L.headLen * 0.48], [0, 0, 0], { accepts: ['vfx_breath', 'vfx_status'] });
    addSocket('roof_mount', jawUpperOffset, [0, L.headH * 0.92, L.headLen * 0.42], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider(moundMesh, { name: 'col_plant_base', type: 'box', parentNode: animGroup, layer: 'foliage' });
    addAutoCollider(headPivot, { name: 'col_plant_head', type: 'sphere', parentNode: headPivot, layer: 'foliage' });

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