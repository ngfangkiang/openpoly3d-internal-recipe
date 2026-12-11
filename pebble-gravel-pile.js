// Asset: pebble_gravel_pile | Pack: ground_scatter | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (#15) | Rig: static_diorama | Vinyl Chibi Miniature Diorama
export const meta = {
    id: 'pebble_gravel_pile',
    name: 'Pebble Gravel Pile',
    pack: 'ground_scatter',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_scatter', 'terrain_detail', 'night_mineral_glint'],
    sceneTags: ['pebble', 'gravel', 'pile', 'rock', 'scatter', 'nature', 'riverstone', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'river_slate', options: ['river_slate', 'coastal_sand', 'volcanic_basalt', 'mossy_forest'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pileSpread: { type: 'number', group: 'proportion', default: 0.95, min: 0.70, max: 1.20, step: 0.05 },
        pileHeight: { type: 'number', group: 'proportion', default: 0.36, min: 0.24, max: 0.52, step: 0.04 },
        hasHeroCairnAndMoss: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'River Slate Pile', values: { colorway: 'river_slate', accentColor: '', pileSpread: 0.95, pileHeight: 0.36, hasHeroCairnAndMoss: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Sand Heap', values: { colorway: 'coastal_sand', accentColor: '', pileSpread: 0.70, pileHeight: 0.24, hasHeroCairnAndMoss: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Mossy Mound', values: { colorway: 'mossy_forest', accentColor: '', pileSpread: 1.20, pileHeight: 0.52, hasHeroCairnAndMoss: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Mineral Basalt', values: { colorway: 'volcanic_basalt', accentColor: '#00E5FF', pileSpread: 1.00, pileHeight: 0.40, hasHeroCairnAndMoss: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Bare Gravel Bed', values: { colorway: 'coastal_sand', accentColor: '#FF9E2C', pileSpread: 1.10, pileHeight: 0.28, hasHeroCairnAndMoss: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['mossy_forest_boulder', 'riverbank_stepping_stones', 'wooden_trail_signpost', 'wildflower_grass_tuft'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeLatheProfile,
        makeImplicitBlob, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeTaperedTube, makeFoliageAlphaTexture, makeGroundFoliageClump,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['river_slate', 'coastal_sand', 'volcanic_basalt', 'mossy_forest'], 'river_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pileSpread = clamp(options.pileSpread, 0.70, 1.20, 0.95);
    const pileHeight = clamp(options.pileHeight, 0.24, 0.52, 0.36);
    const hasHeroCairnAndMoss = options.hasHeroCairnAndMoss !== undefined ? Boolean(options.hasHeroCairnAndMoss) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, pileSpread, pileHeight, hasHeroCairnAndMoss, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'nature_structure', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        river_slate: {
            bed: '#6D6860', light: '#B4B9C2', mid: '#7A828E', wet: '#4B5563',
            moss: '#56A846', wood: '#8C6239', glow: '#66E3FF', decal: '#EEF5FB'
        },
        coastal_sand: {
            bed: '#C9AE82', light: '#E6D4B8', mid: '#B59B78', wet: '#7F7368',
            moss: '#6BA353', wood: '#9C7A54', glow: '#FFBE55', decal: '#FFF6E5'
        },
        volcanic_basalt: {
            bed: '#43464E', light: '#6B717D', mid: '#4A4F5A', wet: '#2B3038',
            moss: '#488852', wood: '#6E523A', glow: '#00E5FF', decal: '#A8F0FF'
        },
        mossy_forest: {
            bed: '#5C5748', light: '#9CA39B', mid: '#6E786E', wet: '#445249',
            moss: '#4B9E44', wood: '#7A5230', glow: '#8CFF66', decal: '#E8F7E1'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.river_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rBed = pileSpread * 0.52 * S;
    const moundH = pileHeight * 0.68 * S;
    const L = strictLayout({
        S,
        rBed,
        rBedX: rBed * 1.08,
        rBedZ: rBed * 0.94,
        moundH,
        pileHeight: pileHeight * S,
        hasHeroCairnAndMoss: hasHeroCairnAndMoss ? 1 : 0,
        cairnBaseX: rBed * 0.24,
        cairnBaseZ: -rBed * 0.10,
        rHero: 0.145 * S,
        rMed: 0.088 * S,
        rSmall: 0.048 * S
    });

    const matBed = makeMat('mat_gravel_bed', 'stone_mineral', {
        color: pal.bed, roughness: 0.90, metalness: 0.02,
        microKind: roleProfile.primaryMicroKind || 'stone', weathering: 'subtle', aoBottom: 0.58
    });
    const matPebbleLight = makeMat('mat_pebble_light', 'stone_mineral', {
        color: pal.light, roughness: 0.84, metalness: 0.02,
        microKind: 'stone', weathering: 'subtle', aoBottom: 0.66
    });
    const matPebbleMid = makeMat('mat_pebble_mid', 'primary_surface', {
        color: pal.mid, roughness: 0.60, metalness: 0.04,
        microKind: 'stone', weathering: 'subtle', aoBottom: 0.64
    });
    const matPebbleWet = makeMat('mat_pebble_wet', 'secondary_trim', {
        color: pal.wet, roughness: 0.24, metalness: 0.08,
        surfaceFinish: 'glossy', clearcoat: 0.35, clearcoatRoughness: 0.20, aoBottom: 0.68
    });
    const matMoss = makeMat('mat_moss_tuft', 'primary_surface', {
        color: pal.moss, roughness: 0.86, metalness: 0.02, aoBottom: 0.56
    });
    const matWood = makeMat('mat_driftwood', 'wood_natural', {
        color: pal.wood, roughness: 0.76, metalness: 0.02,
        microKind: 'bark', weathering: 'subtle'
    });
    const matMineralGlow = makeMat('mat_mineral_vein', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.10,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.10,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const grassTex = makeFoliageAlphaTexture('grass_tuft', {
        size: 256, seed: 41, baseColor: '#2E6F40', tipColor: pal.moss
    });
    const matGrassClump = makeMat('mat_grass_clump', 'primary_surface', {
        color: '#FFFFFF', map: grassTex, alphaTest: 0.35, depthWrite: true,
        side: THREE.DoubleSide, roughness: 0.82, metalness: 0.02, aoBottom: 0.48
    });

    const runeDecalMat = makeCanvasDecal('mat_cairn_emblem', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5;
        ctx2d.strokeStyle = pal.decal;
        ctx2d.lineWidth = w * 0.055;
        ctx2d.lineCap = 'round';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.36, 0.25, Math.PI * 1.85);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.20, Math.PI * 0.6, Math.PI * 2.15);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.decal;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.065, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.65, metalness: 0.04, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.river_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gravel_bed) matByName.mat_gravel_bed.color.set(p.bed);
        if (matByName.mat_pebble_light) matByName.mat_pebble_light.color.set(p.light);
        if (matByName.mat_pebble_mid) matByName.mat_pebble_mid.color.set(p.mid);
        if (matByName.mat_pebble_wet) matByName.mat_pebble_wet.color.set(p.wet);
        if (matByName.mat_moss_tuft) matByName.mat_moss_tuft.color.set(p.moss);
        if (matByName.mat_driftwood) matByName.mat_driftwood.color.set(p.wood);
        if (matByName.mat_mineral_vein) {
            matByName.mat_mineral_vein.color.set(g);
            setDayEmissive(matByName.mat_mineral_vein, g, 0.10);
            setNightEmissive(matByName.mat_mineral_vein, g, 1.35);
        }
    });

    const evalMoundY = (x, z) => {
        const nx = x / L.rBedX;
        const nz = z / L.rBedZ;
        const r2 = nx * nx + nz * nz;
        if (r2 >= 1.0) return 0.015 * S;
        return Math.max(0.015 * S, L.moundH * Math.pow(1.0 - r2, 1.25));
    };

    const baseProfile = [
        [0, 0],
        [L.rBed * 0.96, 0],
        [L.rBed * 1.00, L.moundH * 0.14],
        [L.rBed * 0.84, L.moundH * 0.36],
        [L.rBed * 0.58, L.moundH * 0.68],
        [L.rBed * 0.28, L.moundH * 0.92],
        [0, L.moundH]
    ];
    const moundBaseGeo = makeLatheProfile(baseProfile, lodSeg(22, 14), [1.08, 1.0, 0.94], 42);
    const moundBase = markNamedPart(makeMesh('gravel_mound_base', moundBaseGeo, matBed));
    moundBase.position.set(0, 0, 0);
    animGroup.add(moundBase);

    const heartGeo = makeImplicitBlob([
        { op: 'add', pos: [0.02 * S, L.moundH * 0.54, 0.02 * S], rx: L.rBedX * 0.56, ry: L.moundH * 0.44, rz: L.rBedZ * 0.54 },
        { op: 'add', pos: [-L.rBedX * 0.26, L.moundH * 0.40, L.rBedZ * 0.16], rx: L.rBedX * 0.34, ry: L.moundH * 0.30, rz: L.rBedZ * 0.32 },
        { op: 'add', pos: [L.rBedX * 0.24, L.moundH * 0.44, -L.rBedZ * 0.16], rx: L.rBedX * 0.32, ry: L.moundH * 0.32, rz: L.rBedZ * 0.30 }
    ], { resolution: lodSeg(14, 10), blend: 0.10 * S, noiseAmp: 0.018 * S, noiseFreq: 4.5, seed: 17 });
    const moundHeart = markNamedPart(makeMesh('gravel_mound_heart', heartGeo, matBed));
    moundHeart.position.set(0, 0.012 * S, 0);
    animGroup.add(moundHeart);

    const pebbleMats = [matPebbleLight, matPebbleMid, matPebbleWet];
    const heroSpecs = [
        { name: 'hero_cobble_crest', x: -0.06 * L.rBedX, z: 0.08 * L.rBedZ, r: L.rHero * 1.12, sx: 1.24, sy: 0.66, sz: 1.06, matIdx: 2, faceted: false, seed: 11 },
        { name: 'hero_cobble_front_l', x: 0.34 * L.rBedX, z: 0.32 * L.rBedZ, r: L.rHero * 0.94, sx: 1.18, sy: 0.72, sz: 0.96, matIdx: 0, faceted: true, seed: 23 },
        { name: 'hero_cobble_front_r', x: -0.36 * L.rBedX, z: 0.26 * L.rBedZ, r: L.rHero * 0.90, sx: 1.10, sy: 0.68, sz: 1.15, matIdx: 1, faceted: false, seed: 31 },
        { name: 'hero_cobble_back_l', x: 0.28 * L.rBedX, z: -0.36 * L.rBedZ, r: L.rHero * 0.98, sx: 1.22, sy: 0.70, sz: 0.98, matIdx: 1, faceted: true, seed: 47 },
        { name: 'hero_cobble_back_r', x: -0.32 * L.rBedX, z: -0.30 * L.rBedZ, r: L.rHero * 0.88, sx: 1.14, sy: 0.65, sz: 1.08, matIdx: 0, faceted: false, seed: 59 }
    ];

    let heroCrestMesh = null;
    for (const hs of heroSpecs) {
        const rawGeo = makeSmoothBlob(hs.r, {
            wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), amp: 0.085, freq: 2.2,
            scaleX: hs.sx, scaleY: hs.sy, scaleZ: hs.sz, seed: hs.seed
        });
        const geo = hs.faceted ? bakeConvexEdgeHighlight(makeFaceted(rawGeo), 0.14) : rawGeo;
        const m = markNamedPart(makeMesh(hs.name, geo, pebbleMats[hs.matIdx]));
        const surfY = evalMoundY(hs.x, hs.z);
        const halfH = hs.r * hs.sy;
        m.position.set(hs.x, Math.max(halfH * 0.82, surfY + halfH * 0.42), hs.z);
        m.rotation.set((rand() - 0.5) * 0.18, rand() * Math.PI * 2, (rand() - 0.5) * 0.18);
        animGroup.add(m);
        if (hs.name === 'hero_cobble_crest') heroCrestMesh = m;
    }

    if (heroCrestMesh) {
        mountSurfaceDecal('hero_cobble_emblem', heroCrestMesh, runeDecalMat, [L.rHero * 1.15, L.rHero * 1.15], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: heroCrestMesh
        });
    }

    const medCount = 10;
    for (let i = 0; i < medCount; i++) {
        const ang = (i / medCount) * Math.PI * 2 + 0.24 + (rand() - 0.5) * 0.22;
        const distFrac = 0.44 + (i % 2) * 0.18 + rand() * 0.08;
        const px = Math.cos(ang) * L.rBedX * distFrac;
        const pz = Math.sin(ang) * L.rBedZ * distFrac;
        const rPeb = L.rMed * (0.84 + rand() * 0.34);
        const sy = 0.58 + rand() * 0.22;
        const sx = 1.05 + rand() * 0.30;
        const sz = 0.92 + rand() * 0.26;
        const pGeo = makeSmoothBlob(rPeb, {
            wSeg: lodSeg(8, 6), hSeg: lodSeg(6, 5), amp: 0.08, freq: 2.5,
            scaleX: sx, scaleY: sy, scaleZ: sz, seed: 100 + i * 13
        });
        const pm = makeMesh(`pebble_mid_${i + 1}`, pGeo, pebbleMats[(i + 1) % 3]);
        const surfY = evalMoundY(px, pz);
        pm.position.set(px, Math.max(rPeb * sy * 0.80, surfY + rPeb * sy * 0.34), pz);
        pm.rotation.set((rand() - 0.5) * 0.26, rand() * Math.PI * 2, (rand() - 0.5) * 0.26);
        animGroup.add(pm);
    }

    const smallCount = 10;
    for (let j = 0; j < smallCount; j++) {
        const ang = (j / smallCount) * Math.PI * 2 + 0.52 + (rand() - 0.5) * 0.24;
        const distFrac = 0.72 + (j % 3) * 0.08;
        const px = Math.cos(ang) * L.rBedX * distFrac;
        const pz = Math.sin(ang) * L.rBedZ * distFrac;
        const rPeb = L.rSmall * (0.78 + rand() * 0.44);
        const sy = 0.56 + rand() * 0.24;
        const pGeo = makeSmoothBlob(rPeb, {
            wSeg: lodSeg(6, 5), hSeg: lodSeg(5, 4), amp: 0.09, freq: 2.8,
            scaleX: 1.12, scaleY: sy, scaleZ: 0.95, seed: 220 + j * 17
        });
        const pm = makeMesh(`pebble_small_${j + 1}`, pGeo, pebbleMats[(j + 2) % 3]);
        const surfY = evalMoundY(px, pz);
        pm.position.set(px, Math.max(rPeb * sy * 0.76, surfY + rPeb * sy * 0.30), pz);
        pm.rotation.set((rand() - 0.5) * 0.30, rand() * Math.PI * 2, (rand() - 0.5) * 0.30);
        animGroup.add(pm);
    }

    const mineralCoords = [
        [0.18 * L.rBedX, 0.42 * L.rBedZ, 0.038 * S],
        [-0.44 * L.rBedX, -0.06 * L.rBedZ, 0.034 * S],
        [0.06 * L.rBedX, -0.46 * L.rBedZ, 0.032 * S]
    ];
    for (const [mi, [mx, mz, mr]] of mineralCoords.entries()) {
        const chipGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(mr, {
            wSeg: 6, hSeg: 4, amp: 0.14, freq: 3.1, scaleX: 1.15, scaleY: 0.78, scaleZ: 0.92, seed: 340 + mi * 19
        })), 0.16);
        const chip = makeMesh(`mineral_glint_${mi + 1}`, chipGeo, matMineralGlow);
        const surfY = evalMoundY(mx, mz);
        chip.position.set(mx, Math.max(mr * 0.72, surfY + mr * 0.36), mz);
        chip.rotation.set((rand() - 0.5) * 0.35, rand() * Math.PI * 2, (rand() - 0.5) * 0.35);
        animGroup.add(chip);
    }

    if (hasHeroCairnAndMoss) {
        let curY = evalMoundY(L.cairnBaseX, L.cairnBaseZ);
        const cairnTiers = [
            { name: 'cairn_stone_base', r: 0.115 * S, sy: 0.52, mat: matPebbleMid, dx: 0, dz: 0 },
            { name: 'cairn_stone_mid', r: 0.082 * S, sy: 0.54, mat: matPebbleLight, dx: 0.008 * S, dz: -0.006 * S },
            { name: 'cairn_stone_top', r: 0.052 * S, sy: 0.62, mat: matPebbleWet, dx: -0.004 * S, dz: 0.005 * S }
        ];
        for (const [ci, ct] of cairnTiers.entries()) {
            const cGeo = makeSmoothBlob(ct.r, {
                wSeg: lodSeg(9, 7), hSeg: lodSeg(7, 5), amp: 0.06, freq: 2.2,
                scaleX: 1.14, scaleY: ct.sy, scaleZ: 1.04, seed: 410 + ci * 29
            });
            const cm = markNamedPart(makeMesh(ct.name, cGeo, ct.mat));
            const halfH = ct.r * ct.sy;
            const centerY = curY + halfH - 0.015 * S;
            cm.position.set(L.cairnBaseX + ct.dx, Math.max(halfH * 0.85, centerY), L.cairnBaseZ + ct.dz);
            cm.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI * 2, (rand() - 0.5) * 0.08);
            animGroup.add(cm);
            curY = cm.position.y + halfH;
        }

        const mossSpots = [
            [-0.46 * L.rBedX, 0.14 * L.rBedZ, 0.082 * S],
            [-0.24 * L.rBedX, -0.44 * L.rBedZ, 0.072 * S],
            [0.44 * L.rBedX, -0.18 * L.rBedZ, 0.064 * S]
        ];
        for (const [ki, [kx, kz, kr]] of mossSpots.entries()) {
            const mossGeo = makeSmoothBlob(kr, {
                wSeg: lodSeg(8, 6), hSeg: lodSeg(6, 5), amp: 0.12, freq: 3.0,
                scaleX: 1.32, scaleY: 0.54, scaleZ: 1.18, seed: 510 + ki * 23
            });
            const moss = makeMesh(`moss_cushion_${ki + 1}`, mossGeo, matMoss);
            const surfY = evalMoundY(kx, kz);
            moss.position.set(kx, Math.max(kr * 0.45, surfY + kr * 0.18), kz);
            moss.rotation.y = rand() * Math.PI * 2;
            animGroup.add(moss);
        }

        const grassSpots = [
            [-0.50 * L.rBedX, 0.06 * L.rBedZ, 0.18 * S, 0.16 * S],
            [-0.18 * L.rBedX, -0.48 * L.rBedZ, 0.15 * S, 0.14 * S]
        ];
        for (const [gi, [gx, gz, gw, gh]] of grassSpots.entries()) {
            const clump = makeGroundFoliageClump(`grass_tuft_${gi + 1}`, matGrassClump, {
                blades: 7, width: gw, height: gh, tiltDeg: 26, shadow: true
            });
            const surfY = evalMoundY(gx, gz);
            clump.position.set(gx, Math.max(0.008 * S, surfY - 0.012 * S), gz);
            clump.rotation.y = rand() * Math.PI * 2;
            animGroup.add(clump);
        }

        const twigPts = [
            [0.46 * L.rBedX, Math.max(0.024 * S, evalMoundY(0.46 * L.rBedX, 0.44 * L.rBedZ)), 0.44 * L.rBedZ],
            [0.24 * L.rBedX, evalMoundY(0.24 * L.rBedX, 0.54 * L.rBedZ) + 0.018 * S, 0.54 * L.rBedZ],
            [-0.02 * L.rBedX, Math.max(0.020 * S, evalMoundY(-0.02 * L.rBedX, 0.62 * L.rBedZ)), 0.62 * L.rBedZ]
        ];
        const twigGeo = makeTaperedTube(twigPts, [0.022 * S, 0.018 * S, 0.011 * S], lodSeg(10, 6), lodSeg(7, 5), { capEnds: true });
        const twig = markNamedPart(makeMesh('driftwood_twig', twigGeo, matWood));
        animGroup.add(twig);
    }

    addSocket('tile_center', animGroup, [0, L.moundH, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('front_entry', animGroup, [0, 0, L.rBedZ + 0.08 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addAutoCollider(animGroup, { name: 'col_gravel_pile_main', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}