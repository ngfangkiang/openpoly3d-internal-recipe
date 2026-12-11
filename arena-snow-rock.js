// Asset: arena_snow_rock | Pack: arctic_tundra | OpenPoly3D V1.0 Recipe
// Tactical snow-capped arena cover monolith with chiseled implicit boulder massing, snowdrifts & optional frost crystals/banner.

export const meta = {
    id: 'arena_snow_rock',
    name: 'Arena Snow Rock',
    pack: 'arctic_tundra',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['arena_cover', 'night_glow_crystals', 'equippable_sockets'],
    sceneTags: ['rock', 'snow', 'arena', 'arctic', 'tundra', 'boulder', 'cover', 'ice', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'glacier_slate', options: ['glacier_slate', 'obsidian_frost', 'granite_powder'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boulderSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        snowDepth: { type: 'number', group: 'proportion', default: 1.0, min: 0.6, max: 1.4, step: 0.1 },
        hasArenaCrystalsAndBanner: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.3, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Glacier Arena Cover',
            values: { colorway: 'glacier_slate', accentColor: '', boulderSpread: 1.0, snowDepth: 1.0, hasArenaCrystalsAndBanner: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Snow Outcrop',
            values: { colorway: 'granite_powder', accentColor: '', boulderSpread: 0.8, snowDepth: 0.7, hasArenaCrystalsAndBanner: false, nightMode: false, scale: 0.75 }
        },
        grand_max: {
            label: 'Grand Frost Bastion',
            values: { colorway: 'obsidian_frost', accentColor: '#38D9FF', boulderSpread: 1.25, snowDepth: 1.3, hasArenaCrystalsAndBanner: true, nightMode: false, scale: 1.3 }
        },
        night_or_state: {
            label: 'Aurora Rune Monolith',
            values: { colorway: 'glacier_slate', accentColor: '#00E5FF', boulderSpread: 1.05, snowDepth: 1.1, hasArenaCrystalsAndBanner: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Bare Tundra Rock',
            values: { colorway: 'granite_powder', accentColor: '#FF9E2C', boulderSpread: 1.15, snowDepth: 0.8, hasArenaCrystalsAndBanner: false, nightMode: false, scale: 1.1 }
        }
    },
    relatedAssets: ['arena_ice_pillar', 'arena_snow_barricade', 'arctic_frost_brazier', 'tundra_pine_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeSmoothBlob,
        makeImplicitBlob, makeLatheProfile, makeSubdividedSheet, makeStrutBetween,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['glacier_slate', 'obsidian_frost', 'granite_powder'], 'glacier_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boulderSpread = clamp(options.boulderSpread, 0.8, 1.25, 1.0);
    const snowDepth = clamp(options.snowDepth, 0.6, 1.4, 1.0);
    const hasArenaCrystalsAndBanner = options.hasArenaCrystalsAndBanner !== undefined ? Boolean(options.hasArenaCrystalsAndBanner) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.75, 1.3, 1.0);

    setAppliedOptions({ colorway, accentColor, boulderSpread, snowDepth, hasArenaCrystalsAndBanner, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway, season: 'winter'
    });

    const PALETTES = {
        glacier_slate: { rock: '#697788', rockDark: '#475261', snow: '#EEF5FB', ice: '#8FD3F4', banner: '#C93B4B', glow: '#00E5FF' },
        obsidian_frost: { rock: '#4C5361', rockDark: '#323844', snow: '#E6F1FA', ice: '#7EC8F2', banner: '#2F6FD6', glow: '#38D9FF' },
        granite_powder: { rock: '#828994', rockDark: '#5B626D', snow: '#F3F7FC', ice: '#A2DDF7', banner: '#D48A2C', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.glacier_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        spread: boulderSpread,
        snowK: snowDepth,
        baseW: 2.75 * boulderSpread * S,
        baseD: 2.20 * boulderSpread * S,
        moundH: 0.34 * snowDepth * S,
        heroH: 1.88 * S,
        heroCenterY: 0.92 * S,
        flankLX: -0.96 * boulderSpread * S,
        flankLZ: 0.24 * boulderSpread * S,
        flankRX: 0.92 * boulderSpread * S,
        flankRZ: -0.18 * boulderSpread * S,
        rearX: -0.16 * boulderSpread * S,
        rearZ: -0.78 * boulderSpread * S,
        shelfX: 0.52 * boulderSpread * S,
        shelfY: 0.62 * S,
        shelfZ: 0.66 * boulderSpread * S,
        shelfW: 0.78 * S,
        shelfH: 0.68 * S,
        shelfD: 0.56 * S,
        heroTopY: (1.76 + 0.16 * snowDepth) * S
    });

    const matRock = makeMat('mat_rock_primary', 'stone_mineral', {
        color: pal.rock, roughness: 0.88, metalness: 0.03, microKind: 'stone',
        aoMode: 'cool', aoBottom: 0.62, weathering: roleProfile.weatheringPreset
    });
    const matRockDark = makeMat('mat_rock_dark', 'stone_mineral', {
        color: pal.rockDark, roughness: 0.91, metalness: 0.04, microKind: 'stone',
        aoMode: 'cool', aoBottom: 0.56
    });
    const matSnow = makeMat('mat_snow_cap', 'primary_surface', {
        color: pal.snow, roughness: 0.76, metalness: 0.02, aoMode: 'cool', aoBottom: 0.78
    });
    const matIce = makeMat('mat_ice_glaze', 'glass_clear', {
        color: pal.ice, roughness: 0.14, metalness: 0.12, transparent: true, opacity: 0.82,
        depthWrite: false, side: THREE.FrontSide
    });
    const matIron = makeMat('mat_iron_hardware', 'metal_hardware', {
        color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matTimber = makeMat('mat_timber_stake', 'wood_natural', {
        color: '#6E4726', roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matBanner = makeMat('mat_banner_cloth', 'cloth_accent', {
        color: pal.banner, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matCrystalCore = makeMat('mat_crystal_core', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.38 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.38, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.glacier_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rock_primary) matByName.mat_rock_primary.color.set(p.rock);
        if (matByName.mat_rock_dark) matByName.mat_rock_dark.color.set(p.rockDark);
        if (matByName.mat_snow_cap) matByName.mat_snow_cap.color.set(p.snow);
        if (matByName.mat_ice_glaze) matByName.mat_ice_glaze.color.set(p.ice);
        if (matByName.mat_banner_cloth) matByName.mat_banner_cloth.color.set(p.banner);
        if (matByName.mat_crystal_core) {
            matByName.mat_crystal_core.color.set(g);
            setDayEmissive(matByName.mat_crystal_core, g, 0.18);
            setNightEmissive(matByName.mat_crystal_core, g, 1.38);
        }
    });

    const snowBaseGeo = makeSmoothBlob(1.0 * S, {
        wSeg: 14, hSeg: 10, amp: 0.07, freq: 2.2,
        scaleX: 1.38 * L.spread, scaleY: 0.24 * L.snowK, scaleZ: 1.12 * L.spread, seed: 11
    });
    const snowMound = markNamedPart(makeMesh('snow_mound_base', snowBaseGeo, matSnow));
    snowMound.position.set(0, 0.22 * L.snowK * S, 0);
    animGroup.add(snowMound);

    const driftDefs = [
        ['snow_drift_front', -0.42 * L.spread * S, 0.16 * L.snowK * S, 0.86 * L.spread * S, 0.62, 0.22, 0.44, 0.18, 21],
        ['snow_drift_rear', 0.36 * L.spread * S, 0.18 * L.snowK * S, -0.82 * L.spread * S, 0.68, 0.24, 0.48, -0.22, 22],
        ['snow_drift_side_l', -1.12 * L.spread * S, 0.15 * L.snowK * S, -0.18 * L.spread * S, 0.52, 0.20, 0.58, 0.35, 23],
        ['snow_drift_side_r', 1.08 * L.spread * S, 0.15 * L.snowK * S, 0.34 * L.spread * S, 0.50, 0.20, 0.52, -0.30, 24]
    ];
    for (const [dName, dx, dy, dz, sx, sy, sz, ry, dSeed] of driftDefs) {
        const dGeo = makeSmoothBlob(1.0 * S, {
            wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.6,
            scaleX: sx * L.spread, scaleY: sy * L.snowK, scaleZ: sz * L.spread, seed: dSeed
        });
        const dMesh = makeMesh(dName, dGeo, matSnow);
        dMesh.position.set(dx, dy, dz);
        dMesh.rotation.y = ry;
        animGroup.add(dMesh);
    }

    const heroImplicit = makeImplicitBlob([
        { op: 'add', pos: [0, 0.68 * S, 0.02 * S], rx: 0.82 * L.spread * S, ry: 0.72 * S, rz: 0.68 * L.spread * S },
        { op: 'add', pos: [-0.24 * L.spread * S, 1.24 * S, -0.06 * S], rx: 0.56 * L.spread * S, ry: 0.58 * S, rz: 0.48 * L.spread * S },
        { op: 'add', pos: [0.34 * L.spread * S, 1.04 * S, -0.14 * S], rx: 0.48 * L.spread * S, ry: 0.46 * S, rz: 0.44 * L.spread * S },
        { op: 'add', pos: [-0.04 * S, 0.44 * S, 0.42 * L.spread * S], rx: 0.58 * L.spread * S, ry: 0.42 * S, rz: 0.38 * L.spread * S },
        { op: 'sub', pos: [0.54 * L.spread * S, 1.48 * S, 0.32 * L.spread * S], r: 0.36 * S },
        { op: 'sub', pos: [-0.62 * L.spread * S, 0.96 * S, 0.52 * L.spread * S], r: 0.28 * S }
    ], { resolution: 20, blend: 0.16 * S, noiseAmp: 0.032 * S, noiseFreq: 3.1, creaseAO: 0.35, seed: 101 });
    const heroRockGeo = bakeConvexEdgeHighlight(makeFaceted(heroImplicit), 0.14, 0.22);
    const heroRock = markNamedPart(makeMesh('rock_hero_main', heroRockGeo, matRock));
    heroRock.position.set(0, 0.04 * S, 0);
    animGroup.add(heroRock);

    const flankLGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.56 * S, {
        wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.8, scaleX: 1.05 * L.spread, scaleY: 0.92, scaleZ: 0.96 * L.spread, seed: 31
    })), 0.13, 0.22);
    const flankL = markNamedPart(makeMesh('rock_flank_l', flankLGeo, matRockDark));
    flankL.position.set(L.flankLX, 0.54 * S, L.flankLZ);
    flankL.rotation.set((rand() - 0.5) * 0.09, 0.42, 0.14);
    animGroup.add(flankL);

    const flankRGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.52 * S, {
        wSeg: 10, hSeg: 8, amp: 0.13, freq: 2.6, scaleX: 1.08 * L.spread, scaleY: 0.84, scaleZ: 1.02 * L.spread, seed: 32
    })), 0.13, 0.22);
    const flankR = markNamedPart(makeMesh('rock_flank_r', flankRGeo, matRock));
    flankR.position.set(L.flankRX, 0.48 * S, L.flankRZ);
    flankR.rotation.set((rand() - 0.5) * 0.08, -0.52, -0.12);
    animGroup.add(flankR);

    const rearButtressGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.62 * S, {
        wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.5, scaleX: 1.18 * L.spread, scaleY: 0.96, scaleZ: 0.88 * L.spread, seed: 33
    })), 0.13, 0.22);
    const rearButtress = markNamedPart(makeMesh('rock_rear_buttress', rearButtressGeo, matRockDark));
    rearButtress.position.set(L.rearX, 0.58 * S, L.rearZ);
    rearButtress.rotation.set(-0.08, 0.18, (rand() - 0.5) * 0.08);
    animGroup.add(rearButtress);

    const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW, L.shelfH, L.shelfD, 0.08 * S, 2, 2.4, 0.88), 0.10, 0.24);
    const shelfRock = markNamedPart(makeMesh('rock_tactical_shelf', shelfGeo, matRockDark));
    shelfRock.position.set(L.shelfX, L.shelfY * 0.5 + 0.12 * S, L.shelfZ);
    shelfRock.rotation.y = 0.24;
    animGroup.add(shelfRock);

    const runeTablet = markNamedPart(makeMesh(
        'arena_rune_tablet',
        makeRecessedPanel(0.46 * S, 0.44 * S, 0.12 * S, 0.06 * S, 0.05 * S, 0.014 * S),
        matRock
    ));
    const tabletAngle = 0.24;
    const tabletOutDist = L.shelfD * 0.5 + 0.03 * S;
    runeTablet.position.set(
        L.shelfX + Math.sin(tabletAngle) * tabletOutDist,
        L.shelfY * 0.5 + 0.14 * S,
        L.shelfZ + Math.cos(tabletAngle) * tabletOutDist
    );
    runeTablet.rotation.y = tabletAngle;
    animGroup.add(runeTablet);

    const runeDecalMat = makeCanvasDecal('mat_arena_rune_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.44;
        ctx2d.fillStyle = '#2B3442';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = w * 0.035;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad * 0.82, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 - Math.PI * 0.5;
            ctx2d.moveTo(cx, cy);
            ctx2d.lineTo(cx + Math.cos(a) * rad * 0.72, cy + Math.sin(a) * rad * 0.72);
        }
        ctx2d.stroke();
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = `bold ${Math.round(w * 0.13)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ARENA', cx, cy, w * 0.52);
    }, {
        width: 512, height: 512, clipCircle: true, roughness: 0.24, metalness: 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('arena_rune_emblem', runeTablet, runeDecalMat, [0.30 * S, 0.30 * S], {
        face: '+z', shape: 'circle', insideRecess: true, recessDepth: 0.05 * S, surfaceOffset: 0.005 * S, parent: animGroup
    });

    const snowCapDefs = [
        ['snow_cap_crown', -0.18 * L.spread * S, 1.66 * S, -0.05 * L.spread * S, 0.60 * L.spread, 0.24 * L.snowK, 0.54 * L.spread, 0.12, -0.06, 41],
        ['snow_cap_shoulder', 0.36 * L.spread * S, 1.38 * S, -0.12 * L.spread * S, 0.44 * L.spread, 0.18 * L.snowK, 0.42 * L.spread, -0.16, 0.10, 42],
        ['snow_cap_flank_l', L.flankLX, 0.96 * S, L.flankLZ, 0.46 * L.spread, 0.19 * L.snowK, 0.44 * L.spread, 0.20, 0.08, 43],
        ['snow_cap_flank_r', L.flankRX, 0.84 * S, L.flankRZ, 0.44 * L.spread, 0.18 * L.snowK, 0.42 * L.spread, -0.22, -0.09, 44],
        ['snow_cap_rear', L.rearX, 1.08 * S, L.rearZ, 0.54 * L.spread, 0.20 * L.snowK, 0.44 * L.spread, 0.06, -0.14, 45],
        ['snow_cap_shelf', L.shelfX, L.shelfY + 0.14 * S, L.shelfZ, 0.38, 0.12 * L.snowK, 0.30, 0.24, 0.04, 46]
    ];
    for (const [cName, cx, cy, cz, sx, sy, sz, ry, rz, cSeed] of snowCapDefs) {
        const capGeo = makeSmoothBlob(1.0 * S, {
            wSeg: 12, hSeg: 9, amp: 0.08, freq: 2.5, scaleX: sx, scaleY: sy, scaleZ: sz, seed: cSeed
        });
        const capMesh = makeMesh(cName, capGeo, matSnow);
        capMesh.position.set(cx, cy, cz);
        capMesh.rotation.set(0, ry, rz);
        animGroup.add(capMesh);
    }

    const rearIceGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [0.22 * S, 0.03 * S], [0.28 * S, 0.22 * S], [0.16 * S, 0.52 * S], [0, 0.68 * S]
    ], 6, [1.25, 1.0, 0.72])), 0.12, 0.24);
    const rearIceShelf = markNamedPart(makeMesh('ice_ledge_rear', rearIceGeo, matIce, false));
    rearIceShelf.position.set(0.36 * L.spread * S, 0.36 * S, -0.82 * L.spread * S);
    rearIceShelf.rotation.set(-0.34, 0.48, -0.22);
    animGroup.add(rearIceShelf);

    const pebbleDefs = [
        [1, -0.88 * L.spread * S, 0.14 * S, 0.88 * L.spread * S, 0.20 * S, 51],
        [2, 1.18 * L.spread * S, 0.12 * S, 0.68 * L.spread * S, 0.17 * S, 52],
        [3, -1.16 * L.spread * S, 0.13 * S, -0.62 * L.spread * S, 0.19 * S, 53],
        [4, 0.96 * L.spread * S, 0.13 * S, -0.76 * L.spread * S, 0.18 * S, 54]
    ];
    for (const [pi, px, py, pz, rPebble, pSeed] of pebbleDefs) {
        const pebGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rPebble, {
            wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.8, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.08, seed: pSeed
        })), 0.12, 0.24);
        const pebMesh = makeMesh(`rock_pebble_${pi}`, pebGeo, pi % 2 === 0 ? matRock : matRockDark);
        pebMesh.position.set(px, py, pz);
        pebMesh.rotation.set((rand() - 0.5) * 0.2, rand() * Math.PI, (rand() - 0.5) * 0.2);
        animGroup.add(pebMesh);
    }

    if (hasArenaCrystalsAndBanner) {
        const crystalDefs = [
            [1, -0.58 * L.spread * S, 1.24 * S, 0.24 * L.spread * S, 0.13 * S, 0.62 * S, 0.24, 0.36, 0.44, true],
            [2, -0.78 * L.spread * S, 1.02 * S, 0.36 * L.spread * S, 0.10 * S, 0.44 * S, 0.34, 0.82, 0.64, true],
            [3, -0.44 * L.spread * S, 1.32 * S, 0.08 * L.spread * S, 0.09 * S, 0.38 * S, -0.14, 0.22, 0.32, false],
            [4, 0.62 * L.spread * S, 0.72 * S, -0.64 * L.spread * S, 0.10 * S, 0.42 * S, -0.36, -0.52, -0.42, false]
        ];
        for (const [ci, cx, cy, cz, rCrystal, hCrystal, rx, ry, rz, hasCore] of crystalDefs) {
            const outerGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                [0, 0], [rCrystal * 0.85, 0.02 * S], [rCrystal, hCrystal * 0.62], [rCrystal * 0.58, hCrystal * 0.84], [0, hCrystal]
            ], 6)), 0.14, 0.24);
            const cMesh = markNamedPart(makeMesh(`frost_crystal_${ci}`, outerGeo, matIce, false));
            cMesh.position.set(cx, cy, cz);
            cMesh.rotation.set(rx, ry, rz);
            animGroup.add(cMesh);

            if (hasCore) {
                const coreGeo = makeFaceted(makeLatheProfile([
                    [0, 0.04 * S], [rCrystal * 0.44, 0.08 * S], [rCrystal * 0.48, hCrystal * 0.58], [0, hCrystal * 0.84]
                ], 6));
                const coreMesh = makeMesh(`frost_crystal_core_${ci}`, coreGeo, matCrystalCore, false);
                coreMesh.position.set(cx, cy, cz);
                coreMesh.rotation.set(rx, ry, rz);
                animGroup.add(coreMesh);
            }
        }

        const poleBase = [0.64 * L.spread * S, 0.86 * S, -0.16 * L.spread * S];
        const poleTop = [0.84 * L.spread * S, 2.34 * S, -0.22 * L.spread * S];
        const bannerPole = markNamedPart(makeStrutBetween('arena_banner_pole', poleBase, poleTop, [0.048 * S, 0.036 * S], matTimber, {
            parent: animGroup, embed: 0.06 * S, radialSeg: 8
        }));
        bannerPole.name = 'arena_banner_pole';

        const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.058 * S, 0.03 * S], [0.044 * S, 0.11 * S], [0.066 * S, 0.16 * S], [0, 0.26 * S]
        ], 8), 0.12, 0.24);
        const finialMesh = makeMesh('arena_pole_finial', finialGeo, matIron);
        finialMesh.position.set(poleTop[0], poleTop[1] - 0.02 * S, poleTop[2]);
        finialMesh.rotation.z = -0.13;
        animGroup.add(finialMesh);

        const armEnd = [poleTop[0] + 0.58 * S, poleTop[1] - 0.12 * S, poleTop[2] + 0.08 * S];
        makeStrutBetween('arena_banner_arm', [poleTop[0] - 0.02 * S, poleTop[1] - 0.10 * S, poleTop[2]], armEnd, 0.024 * S, matIron, {
            parent: animGroup, embed: 0.025 * S, radialSeg: 8
        });

        const bannerGeo = makeSubdividedSheet(0.52 * S, 0.84 * S, 0.018 * S, {
            segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.64,
            curveZ: 0.05 * S, pleatAmp: 0.022 * S, pleatCount: 2, centered: false
        });
        const bannerMesh = markNamedPart(makeMesh('arena_banner_cloth', bannerGeo, matBanner));
        bannerMesh.receiveShadow = false;
        bannerMesh.position.set(poleTop[0] + 0.28 * S, poleTop[1] - 0.12 * S, poleTop[2] + 0.04 * S);
        bannerMesh.rotation.y = -0.14;
        animGroup.add(bannerMesh);

        const collarGeo = makeTaperedTube([
            [0.64 * L.spread * S, 1.06 * S, -0.16 * L.spread * S],
            [0.69 * L.spread * S, 1.24 * S, -0.17 * L.spread * S]
        ], [0.062 * S, 0.056 * S], 6, 8);
        const poleCollar = makeMesh('arena_pole_collar', collarGeo, matIron);
        animGroup.add(poleCollar);

        const pitonDefs = [
            [1, -0.66 * L.spread * S, 0.62 * S, 0.56 * L.spread * S, -0.35],
            [2, 0.78 * L.spread * S, 0.52 * S, 0.34 * L.spread * S, 0.52]
        ];
        for (const [ti, tx, ty, tz, tryaw] of pitonDefs) {
            const spike = makeMesh(`iron_piton_${ti}`, makeRoundedBox(0.08 * S, 0.08 * S, 0.18 * S, 0.02 * S, 1, 2.5), matIron);
            spike.position.set(tx, ty, tz);
            spike.rotation.y = tryaw;
            const ring = makeMesh(`iron_ring_${ti}`, makeLatheProfile([
                [0.032 * S, -0.014 * S], [0.052 * S, -0.014 * S], [0.052 * S, 0.014 * S], [0.032 * S, 0.014 * S], [0.032 * S, -0.014 * S]
            ], 10), matIron);
            ring.position.set(tx + Math.sin(tryaw) * 0.09 * S, ty - 0.02 * S, tz + Math.cos(tryaw) * 0.09 * S);
            ring.rotation.set(Math.PI * 0.5, 0, tryaw);
            animGroup.add(spike, ring);
        }
    }

    addSocket('front_entry', animGroup, [0, 0.12 * S, L.baseD * 0.52], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [-0.14 * L.spread * S, L.heroTopY, -0.04 * L.spread * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [
        L.shelfX + Math.sin(tabletAngle) * (L.shelfD * 0.5 + 0.10 * S),
        L.shelfY * 0.5 + 0.14 * S,
        L.shelfZ + Math.cos(tabletAngle) * (L.shelfD * 0.5 + 0.10 * S)
    ], [0, tabletAngle, 0], { accepts: ['prop_small', 'vfx_impact'] });

    addAutoCollider([heroRock, flankL, flankR, rearButtress, shelfRock], {
        name: 'col_arena_rock_main', type: 'box', parentNode: animGroup, layer: 'terrain'
    });
    addAutoCollider(snowMound, {
        name: 'col_arena_snow_base', type: 'box', parentNode: animGroup, layer: 'terrain'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}