// Asset: pebble_cluster | Pack: ground_scatter | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi riverbed pebble cluster with implicit-blob hero stone,
// asymmetric cairn companion, crevice shingle chips, moss cushions, and night dew glow.

export const meta = {
    id: 'pebble_cluster',
    name: 'Pebble Cluster',
    pack: 'ground_scatter',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_scatter', 'biome_prop', 'night_glow'],
    sceneTags: ['pebble', 'rock', 'stone', 'cluster', 'scatter', 'nature', 'riverbed', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'river_slate', options: ['river_slate', 'coastal_sandstone', 'mossy_basalt', 'moonlit_quartz'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        clusterSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.05 },
        pebbleCount: { type: 'number', group: 'structure', default: 9, min: 5, max: 14, step: 1 },
        hasMossAndFlora: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Riverbed Pebbles',
            values: { colorway: 'river_slate', accentColor: '', clusterSpread: 1.0, pebbleCount: 9, hasMossAndFlora: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Stones',
            values: { colorway: 'coastal_sandstone', accentColor: '', clusterSpread: 0.75, pebbleCount: 5, hasMossAndFlora: false, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Grand Cairn Drift',
            values: { colorway: 'mossy_basalt', accentColor: '', clusterSpread: 1.3, pebbleCount: 14, hasMossAndFlora: true, nightMode: false, scale: 1.3 }
        },
        night_or_state: {
            label: 'Moonlit Dew Cluster',
            values: { colorway: 'moonlit_quartz', accentColor: '#00E5FF', clusterSpread: 1.05, pebbleCount: 10, hasMossAndFlora: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Dry Shingle',
            values: { colorway: 'coastal_sandstone', accentColor: '#FF9E2C', clusterSpread: 1.25, pebbleCount: 12, hasMossAndFlora: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['mossy_boulder', 'river_stepping_stones', 'forest_fern_clump', 'creek_driftwood_log'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeLatheProfile,
        makeSmoothBlob, makeImplicitBlob, makeGroundFoliageClump, makeFoliageAlphaTexture,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        packObjectsInBounds, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['river_slate', 'coastal_sandstone', 'mossy_basalt', 'moonlit_quartz'], 'river_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const clusterSpread = clamp(options.clusterSpread, 0.75, 1.35, 1.0);
    const pebbleCount = clampInt(options.pebbleCount, 5, 14, 9);
    const hasMossAndFlora = options.hasMossAndFlora !== undefined ? Boolean(options.hasMossAndFlora) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.75, 1.35, 1.0);

    setAppliedOptions({ colorway, accentColor, clusterSpread, pebbleCount, hasMossAndFlora, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        river_slate: {
            bed: '#6D655B',
            primary: '#7A828E',
            secondary: '#A69E92',
            wet: '#525B68',
            moss: '#56A846',
            floraTip: '#8ED168',
            dew: '#FF9E2C'
        },
        coastal_sandstone: {
            bed: '#C4A87E',
            primary: '#D8BC92',
            secondary: '#B8936C',
            wet: '#8E7D6B',
            moss: '#6BA052',
            floraTip: '#A4C878',
            dew: '#FF9E2C'
        },
        mossy_basalt: {
            bed: '#54514C',
            primary: '#525964',
            secondary: '#767D87',
            wet: '#3A414A',
            moss: '#3B8C5A',
            floraTip: '#76C46E',
            dew: '#7CE868'
        },
        moonlit_quartz: {
            bed: '#586070',
            primary: '#9EAAC0',
            secondary: '#CFD8E6',
            wet: '#647696',
            moss: '#468E7E',
            floraTip: '#7AD4C4',
            dew: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.river_slate;
    const dewHex = resolveHex(accentColor, pal.dew);

    const L = strictLayout({
        S,
        spread: clusterSpread,
        pebbleCount,
        hasMossAndFlora,
        rBed: 0.56 * clusterSpread * S,
        bedH: 0.068 * S,
        heroX: -0.07 * clusterSpread * S,
        heroZ: -0.04 * clusterSpread * S,
        rHero: 0.21 * S,
        heroH: 0.24 * S,
        compX: 0.20 * clusterSpread * S,
        compZ: 0.08 * clusterSpread * S,
        rComp: 0.145 * S,
        capX: -0.04 * clusterSpread * S,
        capZ: -0.02 * clusterSpread * S,
        rCap: 0.105 * S
    });

    const matBed = makeMat('mat_pebble_bed', 'stone_mineral', {
        color: pal.bed,
        roughness: 0.90,
        metalness: 0.01,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matPrimary = makeMat('mat_pebble_primary', 'stone_mineral', {
        color: pal.primary,
        roughness: 0.72,
        metalness: 0.03,
        microKind: 'stone',
        weathering: 'subtle'
    });
    const matSecondary = makeMat('mat_pebble_secondary', 'secondary_trim', {
        color: pal.secondary,
        roughness: 0.58,
        metalness: 0.04,
        microKind: 'stone',
        weathering: 'subtle'
    });
    const matWet = makeMat('mat_pebble_wet', 'primary_surface', {
        color: pal.wet,
        roughness: 0.26,
        metalness: 0.12,
        hdrClearcoat: 0.55,
        hdrClearcoatRoughness: 0.18,
        surfaceFinish: 'satin'
    });
    const matMoss = makeMat('mat_pebble_moss', 'cloth_accent', {
        color: pal.moss,
        roughness: 0.86,
        metalness: 0.01
    });
    const floraTex = makeFoliageAlphaTexture('grass_tuft', {
        size: 256,
        baseColor: pal.moss,
        tipColor: pal.floraTip
    });
    const matFlora = makeMat('mat_pebble_flora', 'primary_surface', {
        color: '#FFFFFF',
        map: floraTex,
        alphaTest: 0.35,
        roughness: 0.76,
        metalness: 0.01,
        side: THREE.DoubleSide,
        aoBottom: 0.48
    });
    const matDew = makeMat('mat_pebble_dew', 'emissive_core', {
        color: dewHex,
        roughness: 0.12,
        metalness: 0.16,
        emissive: dewHex,
        emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: dewHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: dewHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const lichenDecalMat = makeCanvasDecal('mat_pebble_lichen_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.40;
        ctx2d.strokeStyle = 'rgba(235, 240, 224, 0.52)';
        ctx2d.lineWidth = w * 0.045;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter, 0.3, Math.PI * 1.78);
        ctx2d.stroke();

        ctx2d.strokeStyle = 'rgba(130, 178, 112, 0.58)';
        ctx2d.lineWidth = w * 0.032;
        ctx2d.beginPath();
        ctx2d.arc(cx - w * 0.02, cy + h * 0.02, rOuter * 0.64, 1.1, Math.PI * 2.45);
        ctx2d.stroke();

        ctx2d.fillStyle = 'rgba(246, 244, 232, 0.45)';
        for (let i = 0; i < 14; i++) {
            const ang = (i / 14) * Math.PI * 2 + 0.25;
            const rad = rOuter * (0.25 + (i % 3) * 0.26);
            const dotR = w * (0.018 + (i % 2) * 0.012);
            ctx2d.beginPath();
            ctx2d.arc(cx + Math.cos(ang) * rad, cy + Math.sin(ang) * rad, dotR, 0, Math.PI * 2);
            ctx2d.fill();
        }
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.84, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.river_slate;
        const g = rHex(applied.accentColor, p.dew);
        if (matByName.mat_pebble_bed) matByName.mat_pebble_bed.color.set(p.bed);
        if (matByName.mat_pebble_primary) matByName.mat_pebble_primary.color.set(p.primary);
        if (matByName.mat_pebble_secondary) matByName.mat_pebble_secondary.color.set(p.secondary);
        if (matByName.mat_pebble_wet) matByName.mat_pebble_wet.color.set(p.wet);
        if (matByName.mat_pebble_moss) matByName.mat_pebble_moss.color.set(p.moss);
        if (matByName.mat_pebble_dew) {
            matByName.mat_pebble_dew.color.set(g);
            setDayEmissive(matByName.mat_pebble_dew, g, 0.18);
            setNightEmissive(matByName.mat_pebble_dew, g, 1.45);
        }
    });

    const bedProfile = [
        [0, 0],
        [L.rBed * 0.96, 0],
        [L.rBed, L.bedH * 0.24],
        [L.rBed * 0.91, L.bedH * 0.62],
        [L.rBed * 0.62, L.bedH * 0.90],
        [L.rBed * 0.26, L.bedH],
        [0, L.bedH]
    ];
    const bedGeo = makeLatheProfile(bedProfile, lodSeg(22, 14), [1.06, 1.0, 0.94]);
    const pebbleBed = markNamedPart(makeMesh('pebble_bed_mound', bedGeo, matBed));
    pebbleBed.position.set(0, 0, 0);
    animGroup.add(pebbleBed);

    const heroGeo = makeImplicitBlob([
        { op: 'add', pos: [0, 0.11 * S, 0], rx: L.rHero * 1.12, ry: L.heroH * 0.56, rz: L.rHero * 0.96, blend: 0.06 * S },
        { op: 'add', pos: [-0.07 * S, 0.095 * S, 0.04 * S], rx: L.rHero * 0.72, ry: L.heroH * 0.44, rz: L.rHero * 0.68, blend: 0.05 * S },
        { op: 'add', pos: [0.06 * S, 0.08 * S, -0.05 * S], rx: L.rHero * 0.64, ry: L.heroH * 0.40, rz: L.rHero * 0.62, blend: 0.05 * S },
        { op: 'sub', pos: [0.11 * S, 0.17 * S, 0.12 * S], r: 0.065 * S, blend: 0.03 * S }
    ], { resolution: lodSeg(18, 12), blend: 0.045 * S, noiseAmp: 0.008 * S, noiseFreq: 3.4, creaseAO: 0.22 });
    const heroMain = markNamedPart(makeMesh('hero_pebble_main', bakeConvexEdgeHighlight(heroGeo, 0.12), matPrimary));
    heroMain.position.set(L.heroX, L.bedH * 0.28, L.heroZ);
    heroMain.rotation.set(0.03, 0.22, -0.04);
    animGroup.add(heroMain);

    const compGeo = bakeConvexEdgeHighlight(makeSmoothBlob(L.rComp, {
        wSeg: lodSeg(14, 10),
        hSeg: lodSeg(10, 8),
        amp: 0.07,
        freq: 2.1,
        scaleX: 1.24,
        scaleY: 0.68,
        scaleZ: 0.94,
        seed: 17
    }), 0.10);
    const heroComp = markNamedPart(makeMesh('hero_pebble_companion', compGeo, matSecondary));
    heroComp.position.set(L.compX, L.bedH * 0.45 + L.rComp * 0.52, L.compZ);
    heroComp.rotation.set(0.06, -0.48, -0.14);
    animGroup.add(heroComp);

    const capGeo = bakeConvexEdgeHighlight(makeSmoothBlob(L.rCap, {
        wSeg: lodSeg(12, 8),
        hSeg: lodSeg(9, 6),
        amp: 0.05,
        freq: 2.4,
        scaleX: 1.32,
        scaleY: 0.42,
        scaleZ: 1.06,
        seed: 31
    }), 0.12);
    const heroCap = markNamedPart(makeMesh('hero_pebble_cap', capGeo, matWet));
    const capCenterY = L.bedH * 0.28 + L.heroH * 0.88 + L.rCap * 0.26;
    heroCap.position.set(L.capX, capCenterY, L.capZ);
    heroCap.rotation.set(-0.08, 0.65, 0.10);
    animGroup.add(heroCap);

    mountSurfaceDecal('pebble_lichen_ring', heroCap, lichenDecalMat, [L.rCap * 1.15, L.rCap * 1.15], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.004 * S,
        conformToSurface: 'auto',
        parent: animGroup
    });

    const packInputs = [
        { id: 'reserve_hero', radius: L.rHero * 1.18 },
        { id: 'reserve_comp', radius: L.rComp * 1.15 }
    ];
    for (let i = 0; i < L.pebbleCount; i++) {
        const tier = i % 3;
        const rItem = (tier === 0 ? 0.088 : tier === 1 ? 0.068 : 0.052) * S;
        packInputs.push({ id: `peb_${i}`, radius: rItem });
    }
    const packed = packObjectsInBounds(packInputs, L.rBed * 1.56, L.rBed * 1.44, 0.012 * S);

    const pebbleMats = [matPrimary, matSecondary, matWet];
    const pebbleMeshes = [];
    for (let i = 0; i < L.pebbleCount; i++) {
        const slot = packed.find((p) => p.id === `peb_${i}`);
        const angle = (i / Math.max(1, L.pebbleCount)) * Math.PI * 2 + 0.42;
        const rRing = (0.28 + (i % 3) * 0.095) * L.spread * S;
        const px = slot && !slot.overflow ? slot.x : Math.cos(angle) * rRing;
        const pz = slot && !slot.overflow ? slot.z : Math.sin(angle) * rRing * 0.88;
        const distNorm = Math.min(1, Math.hypot(px, pz) / Math.max(0.01, L.rBed));
        const clampedX = distNorm > 0.78 ? (px / distNorm) * 0.78 : px;
        const clampedZ = distNorm > 0.78 ? (pz / distNorm) * 0.78 : pz;

        const rPeb = (i % 3 === 0 ? 0.082 : i % 3 === 1 ? 0.064 : 0.048) * S;
        const sx = 1.05 + (i % 4) * 0.12;
        const sy = 0.46 + (i % 3) * 0.11;
        const sz = 0.86 + ((i + 1) % 3) * 0.12;
        const pGeo = makeSmoothBlob(rPeb, {
            wSeg: lodSeg(10, 8),
            hSeg: lodSeg(8, 6),
            amp: 0.065,
            freq: 2.2 + (i % 3) * 0.3,
            scaleX: sx,
            scaleY: sy,
            scaleZ: sz,
            seed: 50 + i * 13
        });
        const pMesh = makeMesh(`pebble_scatter_${i + 1}`, pGeo, pebbleMats[i % pebbleMats.length]);
        const moundY = L.bedH * Math.max(0.32, 1.0 - Math.pow(Math.min(1, Math.hypot(clampedX, clampedZ) / L.rBed), 2) * 0.68);
        const halfH = rPeb * sy;
        pMesh.position.set(clampedX, Math.max(halfH + 0.006 * S, moundY + halfH * 0.56), clampedZ);
        pMesh.rotation.set((rand() - 0.5) * 0.24, angle + rand() * 1.4, (rand() - 0.5) * 0.24);
        animGroup.add(pMesh);
        pebbleMeshes.push(pMesh);
    }

    const chipGeo = makeSmoothBlob(0.028 * S, {
        wSeg: lodSeg(8, 6),
        hSeg: lodSeg(6, 5),
        amp: 0.08,
        freq: 2.6,
        scaleX: 1.25,
        scaleY: 0.48,
        scaleZ: 0.92,
        seed: 109
    });
    const chipCoords = [
        [0.05 * L.spread * S, 0.17 * L.spread * S, 0.4],
        [-0.22 * L.spread * S, 0.14 * L.spread * S, 1.3],
        [-0.18 * L.spread * S, -0.21 * L.spread * S, 2.2],
        [0.14 * L.spread * S, -0.19 * L.spread * S, 3.1],
        [0.31 * L.spread * S, -0.05 * L.spread * S, 4.0],
        [-0.30 * L.spread * S, -0.02 * L.spread * S, 5.1]
    ];
    for (let c = 0; c < chipCoords.length; c++) {
        const [cx, cz, ry] = chipCoords[c];
        const chip = makeMesh(`shingle_chip_${c + 1}`, chipGeo, pebbleMats[(c + 1) % pebbleMats.length]);
        const moundY = L.bedH * Math.max(0.35, 1.0 - Math.pow(Math.min(1, Math.hypot(cx, cz) / L.rBed), 2) * 0.65);
        chip.position.set(cx, Math.max(0.018 * S, moundY + 0.008 * S), cz);
        chip.rotation.set((rand() - 0.5) * 0.18, ry, (rand() - 0.5) * 0.18);
        animGroup.add(chip);
    }
    chipGeo.dispose();

    if (L.hasMossAndFlora) {
        const mossSpots = [
            { x: L.heroX + 0.11 * S, y: L.bedH * 0.55 + 0.075 * S, z: L.heroZ + 0.10 * S, r: 0.068 * S, sx: 1.25, sy: 0.56, sz: 1.05 },
            { x: L.heroX - 0.14 * S, y: L.bedH * 0.55 + 0.055 * S, z: L.heroZ - 0.08 * S, r: 0.058 * S, sx: 1.15, sy: 0.52, sz: 1.12 },
            { x: L.compX - 0.08 * S, y: L.bedH * 0.55 + 0.062 * S, z: L.compZ - 0.08 * S, r: 0.052 * S, sx: 1.20, sy: 0.50, sz: 0.96 }
        ];
        for (let m = 0; m < mossSpots.length; m++) {
            const ms = mossSpots[m];
            const mGeo = makeSmoothBlob(ms.r, {
                wSeg: lodSeg(10, 8),
                hSeg: lodSeg(8, 6),
                amp: 0.11,
                freq: 2.8,
                scaleX: ms.sx,
                scaleY: ms.sy,
                scaleZ: ms.sz,
                seed: 210 + m * 17
            });
            const mossMesh = markNamedPart(makeMesh(`moss_cushion_${m + 1}`, mGeo, matMoss));
            mossMesh.position.set(ms.x, ms.y, ms.z);
            mossMesh.rotation.set(0.08 * (m - 1), m * 1.1, -0.06);
            animGroup.add(mossMesh);
        }

        const floraCoords = [
            [-0.25 * L.spread * S, 0.08 * L.spread * S, 0.15 * S, 0.18 * S],
            [0.24 * L.spread * S, -0.14 * L.spread * S, 0.13 * S, 0.15 * S],
            [0.04 * L.spread * S, -0.25 * L.spread * S, 0.12 * S, 0.14 * S]
        ];
        for (let f = 0; f < floraCoords.length; f++) {
            const [fx, fz, fw, fh] = floraCoords[f];
            const clump = makeGroundFoliageClump(`flora_tuft_${f + 1}`, matFlora, {
                blades: 5,
                width: fw,
                height: fh,
                tiltDeg: 18,
                shadow: true
            });
            const moundY = L.bedH * Math.max(0.36, 1.0 - Math.pow(Math.min(1, Math.hypot(fx, fz) / L.rBed), 2) * 0.64);
            clump.position.set(fx, moundY - 0.008 * S, fz);
            clump.rotation.y = f * 2.1;
            animGroup.add(clump);
        }

        const dewProfile = [
            [0, 0],
            [0.015 * S, 0.006 * S],
            [0.018 * S, 0.022 * S],
            [0.010 * S, 0.042 * S],
            [0, 0.052 * S]
        ];
        const dewGeo = makeLatheProfile(dewProfile, 8);
        const dewSpots = [
            [L.heroX + 0.12 * S, L.bedH * 0.55 + 0.095 * S, L.heroZ + 0.11 * S, 0.18, 0.25],
            [L.compX - 0.07 * S, L.bedH * 0.55 + 0.078 * S, L.compZ - 0.07 * S, -0.16, -0.22]
        ];
        for (let d = 0; d < dewSpots.length; d++) {
            const [dx, dy, dz, rx, rz] = dewSpots[d];
            const dew = makeMesh(`dew_crystal_${d + 1}`, dewGeo, matDew, false);
            dew.position.set(dx, dy, dz);
            dew.rotation.set(rx, d * 1.4, rz);
            animGroup.add(dew);
        }
        dewGeo.dispose();
    }

    const heroTopY = capCenterY + L.rCap * 0.44;
    addSocket('tile_center', animGroup, [0, L.bedH, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('top_stack', animGroup, [L.capX, heroTopY, L.capZ], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });

    addAutoCollider(pebbleBed, { name: 'col_pebble_bed', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([heroMain, heroComp, heroCap, ...pebbleMeshes], { name: 'col_pebble_rocks', type: 'box', parentNode: animGroup, layer: 'terrain' });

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