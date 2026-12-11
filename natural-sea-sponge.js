// Asset: natural_sea_sponge | Pack: underwater | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (biome_rock_scatter) | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'natural_sea_sponge',
    name: 'Natural Sea Sponge',
    pack: 'underwater',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['underwater_reef', 'bioluminescent_night', 'equippable_sockets'],
    sceneTags: ['sea_sponge', 'sponge', 'coral', 'reef', 'underwater', 'ocean', 'nature', 'scatter', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'golden_honey', options: ['golden_honey', 'coral_peach', 'abyssal_violet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        colonySpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        chimneyCount: { type: 'select', group: 'structure', default: 'cluster_5', options: ['solo_3', 'cluster_5', 'reef_7'] },
        hasReefCompanions: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Golden Honey Reef', values: { colorway: 'golden_honey', accentColor: '', colonySpread: 1.0, chimneyCount: 'cluster_5', hasReefCompanions: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Solo Bud', values: { colorway: 'golden_honey', accentColor: '', colonySpread: 0.8, chimneyCount: 'solo_3', hasReefCompanions: false, nightMode: false, scale: 0.75 } },
        grand_max: { label: 'Grand Coral Colony', values: { colorway: 'coral_peach', accentColor: '', colonySpread: 1.25, chimneyCount: 'reef_7', hasReefCompanions: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Abyssal Biolume', values: { colorway: 'abyssal_violet', accentColor: '#00E5FF', colonySpread: 1.05, chimneyCount: 'cluster_5', hasReefCompanions: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Reef Crown', values: { colorway: 'coral_peach', accentColor: '#FF9E2C', colonySpread: 1.15, chimneyCount: 'reef_7', hasReefCompanions: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['staghorn_coral_cluster', 'giant_clam_shell', 'sea_anemone_patch', 'sunken_amphora_jar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeImplicitBlob, makeSmoothBlob, makeLatheProfile,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        registerStyleUpdater, registerMaterialEffect, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['golden_honey', 'coral_peach', 'abyssal_violet'], 'golden_honey');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const colonySpread = clamp(options.colonySpread, 0.8, 1.25, 1.0);
    const chimneyCount = pick(options.chimneyCount, ['solo_3', 'cluster_5', 'reef_7'], 'cluster_5');
    const hasReefCompanions = options.hasReefCompanions !== undefined ? Boolean(options.hasReefCompanions) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.75, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, colonySpread, chimneyCount, hasReefCompanions, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        golden_honey: {
            sponge: '#DFB14B', rim: '#F2CE74', inner: '#9E6822', rock: '#6B747E',
            sand: '#D9BF8E', barnacle: '#E8DFCF', seaFan: '#C95A4B', pebble: '#4D5C66', glow: '#FF9E2C'
        },
        coral_peach: {
            sponge: '#E38462', rim: '#F7AD8E', inner: '#A84836', rock: '#6E727C',
            sand: '#DFC79A', barnacle: '#F0E6DA', seaFan: '#3B8C78', pebble: '#55606C', glow: '#FF6B4A'
        },
        abyssal_violet: {
            sponge: '#8A5CA8', rim: '#B488D1', inner: '#4A2B66', rock: '#4F5768',
            sand: '#8F96A6', barnacle: '#D8DCE8', seaFan: '#2F88A8', pebble: '#3C4658', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.golden_honey;
    const glowHex = resolveHex(accentColor, pal.glow);

    const activeChimneys = chimneyCount === 'solo_3' ? 3 : (chimneyCount === 'reef_7' ? 7 : 5);
    const L = strictLayout({
        S,
        spread: colonySpread,
        activeChimneys,
        rockRx: 0.44 * S * colonySpread,
        rockRy: 0.14 * S,
        rockRz: 0.40 * S * colonySpread,
        sandRx: 0.50 * S * colonySpread,
        sandRy: 0.065 * S,
        sandRz: 0.46 * S * colonySpread,
        spongeBaseY: 0.16 * S,
        spongeRx: 0.30 * S * colonySpread,
        spongeRy: 0.22 * S,
        spongeRz: 0.27 * S * colonySpread,
        chimneyBaseR: 0.088 * S,
        chimneyHeroH: 0.36 * S
    });

    const matSponge = makeMat('mat_sponge_body', 'organic_skin', {
        color: pal.sponge, roughness: 0.84, metalness: 0.02,
        microTexture: true, microKind: 'cork', normalScale: 0.85,
        aoMode: 'warm', aoBottom: 0.56, aoTop: 1.02, weathering: roleProfile.weatheringPreset
    });
    const matSpongeRim = makeMat('mat_sponge_rim', 'secondary_trim', {
        color: pal.rim, roughness: 0.68, metalness: 0.02,
        microTexture: true, microKind: 'cork', normalScale: 0.55,
        aoMode: 'warm', aoBottom: 0.72, aoTop: 1.04
    });
    const matRock = makeMat('mat_reef_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: 'stone', normalScale: 0.75,
        aoMode: 'cool', aoBottom: 0.48, aoTop: 0.98, weathering: 'subtle'
    });
    const matSand = makeMat('mat_reef_sand', 'stone_mineral', {
        color: pal.sand, roughness: 0.88, metalness: 0.01,
        aoMode: 'warm', aoBottom: 0.62, aoTop: 1.0
    });
    const matBarnacle = makeMat('mat_reef_barnacle', 'primary_surface', {
        color: pal.barnacle, roughness: 0.44, metalness: 0.05,
        microTexture: true, microKind: 'horn_bone', normalScale: 0.45,
        aoMode: 'warm', aoBottom: 0.66, aoTop: 1.02
    });
    const matSeaFan = makeMat('mat_reef_seafan', 'cloth_accent', {
        color: pal.seaFan, roughness: 0.64, metalness: 0.03,
        aoMode: 'warm', aoBottom: 0.62, aoTop: 1.04
    });
    const matPebble = makeMat('mat_wet_pebble', 'glass_clear', {
        color: pal.pebble, roughness: 0.14, metalness: 0.18, hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.12,
        aoMode: 'cool', aoBottom: 0.68, aoTop: 1.04
    });
    const matGlow = makeMat('mat_sponge_biolume', 'emissive_core', {
        color: nightMode ? glowHex : pal.inner, roughness: 0.18, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.08,
        dayEmissive: pal.inner, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.42, pulseAmpRange: [0.84, 1.14] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.golden_honey;
        const g = rHex(applied.accentColor, p.glow);
        const isNight = Boolean(applied.nightMode);
        if (matByName.mat_sponge_body) matByName.mat_sponge_body.color.set(p.sponge);
        if (matByName.mat_sponge_rim) matByName.mat_sponge_rim.color.set(p.rim);
        if (matByName.mat_reef_rock) matByName.mat_reef_rock.color.set(p.rock);
        if (matByName.mat_reef_sand) matByName.mat_reef_sand.color.set(p.sand);
        if (matByName.mat_reef_barnacle) matByName.mat_reef_barnacle.color.set(p.barnacle);
        if (matByName.mat_reef_seafan) matByName.mat_reef_seafan.color.set(p.seaFan);
        if (matByName.mat_wet_pebble) matByName.mat_wet_pebble.color.set(p.pebble);
        if (matByName.mat_sponge_biolume) {
            matByName.mat_sponge_biolume.color.set(isNight ? g : p.inner);
            setDayEmissive(matByName.mat_sponge_biolume, p.inner, 0.08);
            setNightEmissive(matByName.mat_sponge_biolume, g, 1.45);
        }
    });

    const baseGroup = makeGroup('reef_base_group');
    const spongeGroup = makeGroup('sponge_colony_group');
    animGroup.add(baseGroup, spongeGroup);

    const sandGeo = makeSmoothBlob(1.0, {
        wSeg: 14, hSeg: 10, amp: 0.06, freq: 2.8,
        scaleX: L.sandRx, scaleY: L.sandRy, scaleZ: L.sandRz, seed: 11
    });
    const reefSand = markNamedPart(makeMesh('reef_sand_pad', sandGeo, matSand));
    reefSand.position.set(0, L.sandRy * 0.68, 0);
    baseGroup.add(reefSand);

    const rockGeo = makeImplicitBlob([
        { op: 'add', pos: [0, L.rockRy * 0.85, 0], rx: L.rockRx * 0.82, ry: L.rockRy * 0.92, rz: L.rockRz * 0.80 },
        { op: 'add', pos: [-L.rockRx * 0.36, L.rockRy * 0.65, L.rockRz * 0.24], rx: L.rockRx * 0.46, ry: L.rockRy * 0.72, rz: L.rockRz * 0.44 },
        { op: 'add', pos: [L.rockRx * 0.38, L.rockRy * 0.72, -L.rockRz * 0.22], rx: L.rockRx * 0.44, ry: L.rockRy * 0.78, rz: L.rockRz * 0.42 },
        { op: 'add', pos: [L.rockRx * 0.14, L.rockRy * 0.58, L.rockRz * 0.36], rx: L.rockRx * 0.36, ry: L.rockRy * 0.62, rz: L.rockRz * 0.34 },
        { op: 'sub', pos: [-L.rockRx * 0.22, L.rockRy * 0.95, L.rockRz * 0.46], r: 0.08 * S },
        { op: 'sub', pos: [L.rockRx * 0.42, L.rockRy * 0.92, L.rockRz * 0.12], r: 0.075 * S }
    ], { resolution: 20, blend: 0.07 * S, noiseAmp: 0.022, noiseFreq: 3.4, creaseAO: 0.34, seed: 23 });
    const reefRock = markNamedPart(makeMesh('reef_rock_base', bakeConvexEdgeHighlight(rockGeo, 0.12), matRock));
    reefRock.position.set(0, 0.015 * S, 0);
    baseGroup.add(reefRock);

    const ledgeLGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.11 * S, {
        wSeg: 9, hSeg: 7, amp: 0.14, freq: 3.2, scaleX: 1.25, scaleY: 0.68, scaleZ: 1.05, seed: 31
    })), 0.14);
    const ledgeL = makeMesh('reef_ledge_accent_l', ledgeLGeo, matRock);
    ledgeL.position.set(-L.rockRx * 0.72, L.rockRy * 0.52, L.rockRz * 0.34);
    ledgeL.rotation.set(0.06, 0.42, -0.08);
    const ledgeRGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.10 * S, {
        wSeg: 9, hSeg: 7, amp: 0.14, freq: 3.1, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.22, seed: 37
    })), 0.14);
    const ledgeR = makeMesh('reef_ledge_accent_r', ledgeRGeo, matRock);
    ledgeR.position.set(L.rockRx * 0.68, L.rockRy * 0.55, -L.rockRz * 0.36);
    ledgeR.rotation.set(-0.05, -0.58, 0.07);
    baseGroup.add(ledgeL, ledgeR);

    const wetBasePebble = makeMesh('reef_wet_pebble_anchor', makeSmoothBlob(0.052 * S, {
        wSeg: 10, hSeg: 8, amp: 0.07, scaleX: 1.32, scaleY: 0.62, scaleZ: 1.08, seed: 41
    }), matPebble);
    wetBasePebble.position.set(L.rockRx * 0.42, L.sandRy * 0.92, L.rockRz * 0.54);
    wetBasePebble.rotation.set(0.04, 0.75, -0.05);
    baseGroup.add(wetBasePebble);

    const bodyPrimitives = [
        { op: 'add', pos: [0, L.spongeRy * 0.95, 0], rx: L.spongeRx * 0.86, ry: L.spongeRy * 0.95, rz: L.spongeRz * 0.86 },
        { op: 'add', pos: [L.spongeRx * 0.48, L.spongeRy * 0.82, L.spongeRz * 0.22], rx: L.spongeRx * 0.58, ry: L.spongeRy * 0.78, rz: L.spongeRz * 0.56 },
        { op: 'add', pos: [-L.spongeRx * 0.52, L.spongeRy * 0.74, L.spongeRz * 0.18], rx: L.spongeRx * 0.54, ry: L.spongeRy * 0.72, rz: L.spongeRz * 0.52 },
        { op: 'add', pos: [-L.spongeRx * 0.22, L.spongeRy * 0.86, -L.spongeRz * 0.46], rx: L.spongeRx * 0.56, ry: L.spongeRy * 0.82, rz: L.spongeRz * 0.52 },
        { op: 'add', pos: [L.spongeRx * 0.28, L.spongeRy * 0.68, -L.spongeRz * 0.42], rx: L.spongeRx * 0.46, ry: L.spongeRy * 0.68, rz: L.spongeRz * 0.48 },
        { op: 'sub', pos: [0.02 * S, L.spongeRy * 1.12, L.spongeRz * 0.78], r: 0.068 * S },
        { op: 'sub', pos: [-L.spongeRx * 0.56, L.spongeRy * 0.96, L.spongeRz * 0.52], r: 0.062 * S },
        { op: 'sub', pos: [L.spongeRx * 0.64, L.spongeRy * 0.94, L.spongeRz * 0.44], r: 0.060 * S },
        { op: 'sub', pos: [-L.spongeRx * 0.78, L.spongeRy * 0.84, -L.spongeRz * 0.18], r: 0.058 * S },
        { op: 'sub', pos: [L.spongeRx * 0.74, L.spongeRy * 0.88, -L.spongeRz * 0.26], r: 0.056 * S },
        { op: 'sub', pos: [-L.spongeRx * 0.26, L.spongeRy * 1.08, -L.spongeRz * 0.74], r: 0.064 * S },
        { op: 'sub', pos: [L.spongeRx * 0.24, L.spongeRy * 0.92, -L.spongeRz * 0.72], r: 0.055 * S },
        { op: 'sub', pos: [-L.spongeRx * 0.16, L.spongeRy * 1.66, L.spongeRz * 0.14], r: 0.054 * S }
    ];
    const spongeBodyGeo = makeImplicitBlob(bodyPrimitives, {
        resolution: 24, blend: 0.11 * S, noiseAmp: 0.024, noiseFreq: 5.2, creaseAO: 0.36, seed: 53
    });
    const spongeBody = markNamedPart(makeMesh('sponge_main_body', spongeBodyGeo, matSponge));
    spongeBody.position.set(0, L.spongeBaseY, 0);
    spongeGroup.add(spongeBody);

    const chimneyConfigs = [
        { x: 0.06, z: 0.03, yOff: 0.14, hScale: 1.04, rScale: 1.08, tiltX: 0.06, tiltZ: -0.10, isHero: true },
        { x: -0.13, z: 0.08, yOff: 0.11, hScale: 0.78, rScale: 0.92, tiltX: 0.16, tiltZ: 0.22, isHero: false },
        { x: -0.05, z: -0.12, yOff: 0.13, hScale: 0.88, rScale: 0.96, tiltX: -0.18, tiltZ: 0.08, isHero: false },
        { x: 0.17, z: -0.06, yOff: 0.10, hScale: 0.72, rScale: 0.86, tiltX: -0.12, tiltZ: -0.24, isHero: false },
        { x: 0.08, z: 0.15, yOff: 0.09, hScale: 0.62, rScale: 0.80, tiltX: 0.24, tiltZ: -0.14, isHero: false },
        { x: -0.18, z: -0.05, yOff: 0.08, hScale: 0.64, rScale: 0.82, tiltX: -0.08, tiltZ: 0.28, isHero: false },
        { x: 0.02, z: -0.18, yOff: 0.09, hScale: 0.68, rScale: 0.84, tiltX: -0.26, tiltZ: -0.06, isHero: false }
    ];

    let heroTipWorld = [0.06 * S * L.spread, L.spongeBaseY + 0.14 * S + L.chimneyHeroH * 1.04, 0.03 * S * L.spread];

    for (let i = 0; i < L.activeChimneys; i++) {
        const cfg = chimneyConfigs[i];
        const chH = L.chimneyHeroH * cfg.hScale;
        const rBase = L.chimneyBaseR * cfg.rScale;
        const rMid = rBase * 1.14;
        const rNeck = rBase * 0.96;
        const rLipOut = rBase * 1.04;
        const rLipIn = rBase * 0.58;
        const craterY = chH * 0.74;

        const chimProfile = [
            [0, 0],
            [rBase * 0.94, 0],
            [rBase * 1.08, chH * 0.18],
            [rMid, chH * 0.44],
            [rNeck, chH * 0.74],
            [rLipOut, chH * 0.92],
            [rLipOut * 0.92, chH],
            [rLipIn * 1.14, chH * 0.99],
            [rLipIn, chH * 0.88],
            [rLipIn * 0.72, craterY],
            [0, craterY]
        ];
        const chimGeo = makeLatheProfile(chimProfile, 14, [1.0, 1.0, 0.94 + (i % 2) * 0.10]);
        const chimMesh = makeMesh(`sponge_chimney_${i + 1}`, chimGeo, matSponge);
        if (cfg.isHero) markNamedPart(chimMesh);

        const cx = cfg.x * S * L.spread;
        const cy = L.spongeBaseY + cfg.yOff * S;
        const cz = cfg.z * S * L.spread;
        chimMesh.position.set(cx, cy, cz);
        chimMesh.rotation.set(cfg.tiltX, i * 0.9, cfg.tiltZ);
        spongeGroup.add(chimMesh);

        const rimProfile = [
            [0, chH * 0.88],
            [rLipIn * 0.85, chH * 0.88],
            [rLipOut * 1.06, chH * 0.93],
            [rLipOut * 1.02, chH * 1.015],
            [rLipIn * 1.08, chH * 1.01],
            [rLipIn * 0.92, chH * 0.94],
            [0, chH * 0.94]
        ];
        const rimGeo = makeLatheProfile(rimProfile, 14, [1.0, 1.0, 0.94 + (i % 2) * 0.10]);
        const rimMesh = makeMesh(`sponge_osculum_rim_${i + 1}`, rimGeo, matSpongeRim);
        rimMesh.position.copy(chimMesh.position);
        rimMesh.rotation.copy(chimMesh.rotation);
        spongeGroup.add(rimMesh);

        const coreGeo = makeSmoothBlob(rLipIn * 0.82, {
            wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.0, scaleY: 0.65, scaleZ: 1.0, seed: 70 + i
        });
        const coreMesh = makeMesh(`sponge_osculum_core_${i + 1}`, coreGeo, matGlow, false);
        const dirY = new THREE.Vector3(0, chH * 0.82, 0).applyEuler(chimMesh.rotation);
        coreMesh.position.set(cx + dirY.x, cy + dirY.y, cz + dirY.z);
        coreMesh.rotation.copy(chimMesh.rotation);
        spongeGroup.add(coreMesh);

        if (cfg.isHero) {
            const topVec = new THREE.Vector3(0, chH * 1.04, 0).applyEuler(chimMesh.rotation);
            heroTipWorld = [cx + topVec.x, cy + topVec.y, cz + topVec.z];
        }
    }

    const poreSpots = [
        [0.19, 0.16, 0.16, 0.42, 0.68, -0.35],
        [-0.21, 0.15, 0.14, 0.38, -0.74, 0.42],
        [0.02, 0.14, 0.22, 0.68, 0.08, -0.10],
        [-0.14, 0.17, -0.19, -0.58, -0.55, 0.28],
        [0.16, 0.15, -0.17, -0.52, 0.64, -0.30]
    ];
    const rBud = 0.044 * S;
    const budGeo = makeLatheProfile([
        [0, 0],
        [rBud * 1.05, 0],
        [rBud * 1.14, rBud * 0.45],
        [rBud * 0.94, rBud * 0.95],
        [rBud * 0.52, rBud * 0.92],
        [rBud * 0.34, rBud * 0.56],
        [0, rBud * 0.56]
    ], 10);
    for (let pIdx = 0; pIdx < poreSpots.length; pIdx++) {
        const [px, py, pz, rx, ry, rz] = poreSpots[pIdx];
        const bud = makeMesh(`sponge_pore_bud_${pIdx + 1}`, budGeo, pIdx % 2 === 0 ? matSpongeRim : matSponge);
        bud.position.set(px * S * L.spread, L.spongeBaseY + py * S, pz * S * L.spread);
        bud.rotation.set(rx, ry, rz);
        spongeGroup.add(bud);
    }
    budGeo.dispose();

    const holdfastAngles = [0.45, 2.55, 4.55];
    for (let hIdx = 0; hIdx < holdfastAngles.length; hIdx++) {
        const ang = holdfastAngles[hIdx];
        const cosA = Math.cos(ang);
        const sinA = Math.sin(ang);
        const hfPts = [
            [cosA * L.spongeRx * 0.56, L.spongeBaseY + 0.09 * S, sinA * L.spongeRz * 0.56],
            [cosA * L.spongeRx * 0.88, L.spongeBaseY + 0.02 * S, sinA * L.spongeRz * 0.88],
            [cosA * L.rockRx * 0.72, L.rockRy * 0.62, sinA * L.rockRz * 0.72]
        ];
        const hfGeo = makeTaperedTube(hfPts, [0.046 * S, 0.036 * S, 0.022 * S], 8, 7, { capEnds: true });
        const hfMesh = makeMesh(`sponge_holdfast_${hIdx + 1}`, hfGeo, matSponge);
        spongeGroup.add(hfMesh);
    }

    if (hasReefCompanions) {
        const rBarn = 0.048 * S;
        const barnGeo = makeLatheProfile([
            [0, 0],
            [rBarn * 1.08, 0],
            [rBarn * 0.92, rBarn * 0.58],
            [rBarn * 0.58, rBarn * 1.15],
            [rBarn * 0.44, rBarn * 1.12],
            [rBarn * 0.28, rBarn * 0.72],
            [0, rBarn * 0.72]
        ], 9);
        const barnSpots = [
            [L.rockRx * 0.58, L.rockRy * 0.78, L.rockRz * 0.34, 1.0, 0.14, -0.18],
            [L.rockRx * 0.46, L.rockRy * 0.74, L.rockRz * 0.46, 0.76, 0.22, -0.10],
            [-L.rockRx * 0.52, L.rockRy * 0.82, -L.rockRz * 0.40, 0.88, -0.18, 0.16]
        ];
        for (let bIdx = 0; bIdx < barnSpots.length; bIdx++) {
            const [bx, by, bz, sc, rx, rz] = barnSpots[bIdx];
            const barn = makeMesh(`reef_barnacle_${bIdx + 1}`, barnGeo, matBarnacle);
            if (bIdx === 0) markNamedPart(barn);
            barn.position.set(bx, by, bz);
            barn.scale.setScalar(sc);
            barn.rotation.set(rx, bIdx * 1.1, rz);
            baseGroup.add(barn);
        }
        barnGeo.dispose();

        const pebSpots = [
            [-L.rockRx * 0.56, L.sandRy * 0.88, L.rockRz * 0.52, 0.044 * S],
            [L.rockRx * 0.62, L.sandRy * 0.86, -L.rockRz * 0.14, 0.038 * S],
            [-L.rockRx * 0.18, L.sandRy * 0.88, -L.rockRz * 0.62, 0.042 * S]
        ];
        for (let q = 0; q < pebSpots.length; q++) {
            const [qx, qy, qz, rPeb] = pebSpots[q];
            const pebGeo = makeSmoothBlob(rPeb, {
                wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.25, scaleY: 0.58, scaleZ: 1.08, seed: 91 + q
            });
            const peb = makeMesh(`reef_wet_pebble_${q + 1}`, pebGeo, matPebble);
            peb.position.set(qx, qy, qz);
            peb.rotation.y = rand() * Math.PI;
            baseGroup.add(peb);
        }

        const fanOriginX = -L.rockRx * 0.56;
        const fanOriginY = L.rockRy * 0.86;
        const fanOriginZ = -L.rockRz * 0.24;
        const fanA = makeMesh('reef_seafan_sprig_1', makeTaperedTube([
            [fanOriginX, fanOriginY - 0.02 * S, fanOriginZ],
            [fanOriginX - 0.05 * S, fanOriginY + 0.12 * S, fanOriginZ - 0.04 * S],
            [fanOriginX - 0.12 * S, fanOriginY + 0.26 * S, fanOriginZ - 0.07 * S]
        ], [0.024 * S, 0.018 * S, 0.010 * S], 10, 7, { capEnds: true }), matSeaFan);
        const fanB = makeMesh('reef_seafan_sprig_2', makeTaperedTube([
            [fanOriginX - 0.02 * S, fanOriginY + 0.05 * S, fanOriginZ - 0.01 * S],
            [fanOriginX - 0.01 * S, fanOriginY + 0.16 * S, fanOriginZ - 0.09 * S],
            [fanOriginX + 0.02 * S, fanOriginY + 0.24 * S, fanOriginZ - 0.14 * S]
        ], [0.018 * S, 0.014 * S, 0.008 * S], 9, 6, { capEnds: true }), matSeaFan);
        markNamedPart(fanA);
        baseGroup.add(fanA, fanB);

        const polypSpots = [
            [-L.rockRx * 0.34, L.rockRy * 0.96, L.rockRz * 0.36],
            [L.rockRx * 0.36, L.rockRy * 0.94, L.rockRz * 0.24],
            [L.rockRx * 0.22, L.rockRy * 0.96, -L.rockRz * 0.42]
        ];
        const polypGeo = makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleY: 0.78, seed: 109 });
        for (let k = 0; k < polypSpots.length; k++) {
            const [kx, ky, kz] = polypSpots[k];
            const polyp = makeMesh(`reef_glow_polyp_${k + 1}`, polypGeo, matGlow, false);
            polyp.position.set(kx, ky, kz);
            baseGroup.add(polyp);
        }
        polypGeo.dispose();
    }

    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('vfx_emitter', animGroup, heroTipWorld, [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });

    addAutoCollider(baseGroup, { name: 'col_reef_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(spongeGroup, { name: 'col_sponge_colony', type: 'box', parentNode: animGroup, layer: 'foliage' });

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