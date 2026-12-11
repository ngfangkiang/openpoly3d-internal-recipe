// Asset: flagged_garden_path | Pack: modular_terrain | OpenPoly3D V1.0 Recipe
// 2m grid-locked modular flagged garden path diorama with sculpted polygonal flagstones,
// moss joints, gravel bedding, grass tufts, timber edging, and an asymmetric stone lantern.

export const meta = {
    id: 'flagged_garden_path',
    name: 'Flagged Garden Path',
    pack: 'modular_terrain',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.42, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_terrain_tile', 'walkable_path', 'garden_lantern_night', 'equippable_sockets'],
    sceneTags: ['garden', 'path', 'flagstone', 'stepping_stones', 'terrain', 'modular', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 36, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'moss_slate', options: ['moss_slate', 'cottage_sandstone', 'blossom_granite'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pathWidth: { type: 'number', group: 'proportion', default: 1.08, min: 0.86, max: 1.28, step: 0.14 },
        slabThickness: { type: 'number', group: 'proportion', default: 0.075, min: 0.055, max: 0.105, step: 0.025 },
        hasLanternAndEdging: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Moss Slate Walkway',
            values: { colorway: 'moss_slate', accentColor: '', pathWidth: 1.08, slabThickness: 0.075, hasLanternAndEdging: true, nightMode: false }
        },
        compact_min: {
            label: 'Narrow Stepping Trail',
            values: { colorway: 'moss_slate', accentColor: '', pathWidth: 0.86, slabThickness: 0.055, hasLanternAndEdging: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Cottage Flagstones',
            values: { colorway: 'cottage_sandstone', accentColor: '', pathWidth: 1.28, slabThickness: 0.105, hasLanternAndEdging: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lantern Lit Garden',
            values: { colorway: 'blossom_granite', accentColor: '#FF9E2C', pathWidth: 1.08, slabThickness: 0.105, hasLanternAndEdging: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Open Sandstone Walk',
            values: { colorway: 'cottage_sandstone', accentColor: '#FF8A80', pathWidth: 1.28, slabThickness: 0.055, hasLanternAndEdging: false, nightMode: false }
        }
    },
    relatedAssets: ['garden_stone_arch_gate', 'wooden_garden_bench', 'mossy_stone_birdbath', 'flagged_garden_corner'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeSmoothBlob, makeGroundFoliageClump, makeFoliageAlphaTexture,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        inferWorldTerrainRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['moss_slate', 'cottage_sandstone', 'blossom_granite'], 'moss_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pathWidth = clamp(options.pathWidth, 0.86, 1.28, 1.08);
    const slabThickness = clamp(options.slabThickness, 0.055, 0.105, 0.075);
    const hasLanternAndEdging = options.hasLanternAndEdging !== undefined ? Boolean(options.hasLanternAndEdging) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, pathWidth, slabThickness, hasLanternAndEdging, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        moss_slate: {
            soil: '#5E442F', turf: '#56A846', moss: '#3E8A42', gravel: '#C5BCAA',
            stoneMain: '#7E8792', stoneAlt: '#68717D', lanternStone: '#868F9A',
            timber: '#8C623B', blossom: '#FF8A80', glow: '#FF9E2C'
        },
        cottage_sandstone: {
            soil: '#664930', turf: '#63AD48', moss: '#4C9140', gravel: '#D8C7A6',
            stoneMain: '#C7B08A', stoneAlt: '#B09670', lanternStone: '#BFA988',
            timber: '#7A5230', blossom: '#F5C451', glow: '#FFAE38'
        },
        blossom_granite: {
            soil: '#584030', turf: '#4D9E49', moss: '#378246', gravel: '#CFCAC0',
            stoneMain: '#989EA6', stoneAlt: '#7F8690', lanternStone: '#9EA4AC',
            timber: '#6E4726', blossom: '#F48FB1', glow: '#FFB74D'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.moss_slate;
    const glowHex = resolveHex(accentColor, pal.glow);
    const blossomHex = resolveHex(accentColor, pal.blossom);

    const tileW = 2.0;
    const tileD = 2.0;
    const soilH = 0.065;
    const turfH = 0.075;
    const groundY = soilH + turfH;
    const bedH = 0.024;
    const bedTopY = groundY + 0.010;
    const lanternX = -Math.min(0.75, pathWidth * 0.5 + 0.22);
    const lanternZ = 0.30;

    const L = strictLayout({
        tileW, tileD, soilH, turfH, groundY,
        pathWidth, bedW: Math.min(1.52, pathWidth + 0.14), bedH, bedTopY,
        slabThickness, lanternX, lanternZ,
        smoothness: roleProfile.smoothness || 2.4
    });

    const matSoil = makeMat('mat_path_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.92, metalness: 0.0, microKind: 'stone', aoBottom: 0.55
    });
    const matTurf = makeMat('mat_path_turf', 'primary_surface', {
        color: pal.turf, roughness: 0.84, metalness: 0.02, aoBottom: 0.72
    });
    const matMoss = makeMat('mat_path_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.86, metalness: 0.02, aoBottom: 0.65
    });
    const matGravel = makeMat('mat_path_gravel', 'stone_mineral', {
        color: pal.gravel, roughness: 0.90, metalness: 0.02, microKind: 'stone'
    });
    const matStoneMain = makeMat('mat_flagstone_main', 'stone_mineral', {
        color: pal.stoneMain, roughness: 0.84, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matStoneAlt = makeMat('mat_flagstone_alt', 'stone_mineral', {
        color: pal.stoneAlt, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matLanternStone = makeMat('mat_lantern_stone', 'stone_mineral', {
        color: pal.lanternStone, roughness: 0.82, metalness: 0.03, microKind: 'stone'
    });
    const matTimber = makeMat('mat_edging_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.74, metalness: 0.02, microKind: 'bark'
    });
    const matBrass = makeMat('mat_lantern_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBlossom = makeMat('mat_path_blossom', 'cloth_accent', {
        color: blossomHex, roughness: 0.44, metalness: 0.04
    });
    const matLanternGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#FFF6E5', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.44, depthWrite: false
    });
    const matLanternGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const grassTex = makeFoliageAlphaTexture('grass_tuft', {
        size: 256, seed: 41, baseColor: '#3B7A36', tipColor: '#76C252'
    });
    const matGrassTuft = makeMat('mat_grass_tuft', 'primary_surface', {
        color: '#FFFFFF', map: grassTex, alphaTest: 0.35, roughness: 0.80, metalness: 0.0,
        side: THREE.DoubleSide, aoBottom: 0.48
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.moss_slate;
        const g = rHex(applied.accentColor, p.glow);
        const b = rHex(applied.accentColor, p.blossom);
        if (matByName.mat_path_soil) matByName.mat_path_soil.color.set(p.soil);
        if (matByName.mat_path_turf) matByName.mat_path_turf.color.set(p.turf);
        if (matByName.mat_path_moss) matByName.mat_path_moss.color.set(p.moss);
        if (matByName.mat_path_gravel) matByName.mat_path_gravel.color.set(p.gravel);
        if (matByName.mat_flagstone_main) matByName.mat_flagstone_main.color.set(p.stoneMain);
        if (matByName.mat_flagstone_alt) matByName.mat_flagstone_alt.color.set(p.stoneAlt);
        if (matByName.mat_lantern_stone) matByName.mat_lantern_stone.color.set(p.lanternStone);
        if (matByName.mat_edging_timber) matByName.mat_edging_timber.color.set(p.timber);
        if (matByName.mat_path_blossom) matByName.mat_path_blossom.color.set(b);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.22);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.55);
        }
    });

    // 1. Primary 2.000m x 2.000m Seamless Terrain Base (Soil + Turf + Gravel Bed)
    const soilGeo = makeRoundedBox(L.tileW, L.soilH, L.tileD, 0.014, { segments: 2, smoothness: 2.35, flatAxes: ['x', 'z'] });
    const soilMesh = markNamedPart(makeMesh('terrain_soil_base', soilGeo, matSoil));
    soilMesh.position.set(0, L.soilH * 0.5, 0);
    animGroup.add(soilMesh);

    const turfGeo = makeRoundedBox(L.tileW, L.turfH, L.tileD, 0.018, { segments: 2, smoothness: 2.35, flatAxes: ['x', 'z'] });
    const turfMesh = markNamedPart(makeMesh('terrain_turf_top', turfGeo, matTurf));
    turfMesh.position.set(0, L.soilH + L.turfH * 0.5, 0);
    animGroup.add(turfMesh);

    const bedGeo = makeRoundedBox(L.bedW, L.bedH, L.tileD, 0.010, { segments: 2, smoothness: 2.4, flatAxes: ['z'] });
    const bedMesh = markNamedPart(makeMesh('path_gravel_bed', bedGeo, matGravel));
    bedMesh.position.set(0, L.bedTopY - L.bedH * 0.5, 0);
    animGroup.add(bedMesh);

    // 2. Sculpted Polygonal Flagstone Slabs (9 staggered hand-laid stones within ±0.90m)
    const halfPath = L.pathWidth * 0.46;
    const slabDefs = [
        { name: 'flagstone_01', cx: -0.22 * halfPath, cz: -0.74, sx: 0.62 * halfPath, sz: 0.21, alt: false, shape: [[-1.0, -0.78], [0.88, -0.94], [1.02, 0.14], [0.76, 0.92], [-0.86, 0.84], [-1.04, -0.06]] },
        { name: 'flagstone_02', cx: 0.64 * halfPath, cz: -0.68, sx: 0.34 * halfPath, sz: 0.19, alt: true, shape: [[-0.92, -0.84], [0.84, -0.76], [0.98, 0.28], [0.68, 0.90], [-0.82, 0.82]] },
        { name: 'flagstone_03', cx: 0.24 * halfPath, cz: -0.34, sx: 0.64 * halfPath, sz: 0.22, alt: false, shape: [[-0.96, -0.82], [0.92, -0.88], [1.04, 0.08], [0.84, 0.90], [-0.78, 0.86], [-1.02, 0.16]] },
        { name: 'flagstone_04', cx: -0.64 * halfPath, cz: -0.30, sx: 0.34 * halfPath, sz: 0.18, alt: true, shape: [[-0.90, -0.86], [0.86, -0.74], [0.94, 0.32], [0.64, 0.92], [-0.84, 0.78]] },
        { name: 'flagstone_hero_05', cx: -0.06 * halfPath, cz: 0.04, sx: 0.72 * halfPath, sz: 0.25, alt: false, hero: true, shape: [[-1.02, -0.76], [0.12, -0.96], [0.98, -0.68], [1.04, 0.22], [0.78, 0.94], [-0.24, 0.98], [-0.98, 0.66]] },
        { name: 'flagstone_06', cx: 0.66 * halfPath, cz: 0.14, sx: 0.30 * halfPath, sz: 0.17, alt: true, shape: [[-0.86, -0.88], [0.88, -0.72], [0.96, 0.36], [0.62, 0.90], [-0.84, 0.74]] },
        { name: 'flagstone_07', cx: -0.32 * halfPath, cz: 0.44, sx: 0.56 * halfPath, sz: 0.20, alt: true, shape: [[-0.94, -0.84], [0.88, -0.86], [1.02, 0.10], [0.74, 0.92], [-0.86, 0.84]] },
        { name: 'flagstone_08', cx: 0.48 * halfPath, cz: 0.48, sx: 0.44 * halfPath, sz: 0.19, alt: false, shape: [[-0.88, -0.86], [0.90, -0.78], [0.98, 0.24], [0.70, 0.90], [-0.82, 0.80]] },
        { name: 'flagstone_09', cx: 0.04 * halfPath, cz: 0.78, sx: 0.68 * halfPath, sz: 0.18, alt: false, shape: [[-0.98, -0.80], [0.92, -0.88], [1.02, 0.18], [0.80, 0.88], [-0.88, 0.84]] }
    ];

    let heroSlabMesh = null;
    for (const sd of slabDefs) {
        const pts2D = sd.shape.map(([u, v]) => [u * sd.sx, v * sd.sz]);
        const geo = bakeConvexEdgeHighlight(makeBeveledExtrude(pts2D, L.slabThickness, 0.015, {
            axis: 'y', cornerRadius: 0.036, bevelSegments: 2
        }));
        geo.computeBoundingBox();
        const minY = geo.boundingBox ? geo.boundingBox.min.y : -L.slabThickness * 0.5;
        const slab = markNamedPart(makeMesh(sd.name, geo, sd.alt ? matStoneAlt : matStoneMain));
        const jitterY = (rand() - 0.5) * 0.008;
        slab.position.set(sd.cx, L.bedTopY - 0.014 - minY + jitterY, sd.cz);
        slab.rotation.set((rand() - 0.5) * 0.032, (rand() - 0.5) * 0.08, (rand() - 0.5) * 0.032);
        animGroup.add(slab);
        if (sd.hero) heroSlabMesh = slab;
    }

    // Carved circular botanical garden emblem decal on the central hero flagstone
    if (heroSlabMesh) {
        const emblemMat = makeCanvasDecal('mat_garden_emblem', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            const cx = w * 0.5, cy = h * 0.5, rOuter = w * 0.42;
            ctx2d.strokeStyle = 'rgba(52, 62, 54, 0.55)';
            ctx2d.lineWidth = 14;
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.lineWidth = 8;
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, rOuter * 0.82, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.fillStyle = 'rgba(62, 92, 58, 0.46)';
            for (let k = 0; k < 4; k++) {
                ctx2d.save();
                ctx2d.translate(cx, cy);
                ctx2d.rotate(k * Math.PI * 0.5 + Math.PI * 0.25);
                ctx2d.beginPath();
                ctx2d.moveTo(0, -18);
                ctx2d.quadraticCurveTo(56, -72, 0, -142);
                ctx2d.quadraticCurveTo(-56, -72, 0, -18);
                ctx2d.fill();
                ctx2d.restore();
            }
            ctx2d.fillStyle = 'rgba(212, 162, 76, 0.42)';
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, 22, 0, Math.PI * 2);
            ctx2d.fill();
        }, { width: 512, height: 512, roughness: 0.76, metalness: 0.04, clipCircle: true, polygonOffset: true });
        mountSurfaceDecal('hero_stone_emblem', heroSlabMesh, emblemMat, [0.30, 0.30], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, parent: animGroup
        });
    }

    // 3. Filler Cobble Pebbles & Moss Cushions in Flagstone Crevices
    const pebbleCoords = [
        [0.34 * halfPath, -0.52, 0.055],
        [-0.36 * halfPath, -0.14, 0.048],
        [0.44 * halfPath, 0.31, 0.052],
        [-0.42 * halfPath, 0.64, 0.050]
    ];
    for (const [idx, [px, pz, rPeb]] of pebbleCoords.entries()) {
        const pebGeo = makeSmoothBlob(rPeb, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.25, scaleY: 0.48, scaleZ: 1.05, seed: 10 + idx });
        const peb = makeMesh(`path_pebble_${idx + 1}`, pebGeo, idx % 2 === 0 ? matStoneAlt : matStoneMain);
        peb.position.set(px, L.bedTopY + rPeb * 0.22, pz);
        peb.rotation.y = rand() * Math.PI;
        animGroup.add(peb);
    }

    const mossCoords = [
        [-0.50 * halfPath, -0.52, 0.095],
        [0.42 * halfPath, -0.10, 0.105],
        [-0.12 * halfPath, 0.28, 0.088]
    ];
    for (const [idx, [mx, mz, rMoss]] of mossCoords.entries()) {
        const mossGeo = makeSmoothBlob(rMoss, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.35, scaleY: 0.36, scaleZ: 1.15, seed: 30 + idx });
        const moss = makeMesh(`joint_moss_${idx + 1}`, mossGeo, matMoss);
        moss.position.set(mx, L.bedTopY + rMoss * 0.16, mz);
        moss.rotation.y = rand() * Math.PI;
        animGroup.add(moss);
    }

    // 4. Grounded Grass Clumps & Plump Vinyl Shrubs (Within ±0.88m)
    const flankX = Math.min(0.84, L.bedW * 0.5 + 0.15);
    const grassSpots = [
        [-flankX, -0.68], [flankX, -0.58], [-flankX + 0.04, 0.72], [flankX - 0.03, 0.62]
    ];
    for (const [idx, [gx, gz]] of grassSpots.entries()) {
        const clump = makeGroundFoliageClump(`garden_grass_tuft_${idx + 1}`, matGrassTuft, {
            blades: 5, width: 0.18, height: 0.16 + (idx % 2) * 0.04, tiltDeg: 22
        });
        clump.position.set(gx, L.groundY - 0.012, gz);
        clump.rotation.y = idx * 1.15;
        animGroup.add(clump);
    }

    const shrubSpots = [
        { name: 'shrub_nw', x: -Math.min(0.76, L.bedW * 0.5 + 0.18), z: -0.44, rBase: 0.18 },
        { name: 'shrub_se', x: Math.min(0.76, L.bedW * 0.5 + 0.18), z: 0.42, rBase: 0.16 }
    ];
    for (const [si, sh] of shrubSpots.entries()) {
        const puffA = makeMesh(`${sh.name}_main`, makeSmoothBlob(sh.rBase, {
            wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.18, scaleY: 0.82, scaleZ: 1.12, seed: 60 + si
        }), matTurf);
        puffA.position.set(sh.x, L.groundY + sh.rBase * 0.56, sh.z);
        const puffB = makeMesh(`${sh.name}_side`, makeSmoothBlob(sh.rBase * 0.72, {
            wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.12, scaleY: 0.78, scaleZ: 1.08, seed: 70 + si
        }), matMoss);
        puffB.position.set(sh.x + (si === 0 ? 0.08 : -0.08), L.groundY + sh.rBase * 0.42, sh.z + 0.11);
        animGroup.add(puffA, puffB);
    }

    // 5. Structure Knob: Timber Edging Kerbs, Asymmetric Stone Garden Lantern & Flower Blooms
    let lanternGroup = null;
    if (hasLanternAndEdging) {
        const edgeX = Math.min(0.84, L.bedW * 0.5 + 0.02);
        const kerbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, 0.095, 0.46, 0.024, 2, 2.45));
        for (const [ki, [sx, kz]] of [[-1, -0.60], [-1, -0.08], [-1, 0.66], [1, -0.62], [1, -0.02], [1, 0.60]].entries()) {
            const kerb = makeMesh(`path_edging_kerb_${ki + 1}`, kerbGeo, matTimber);
            kerb.position.set(sx * edgeX, L.groundY + 0.024, kz);
            kerb.rotation.set((rand() - 0.5) * 0.04, (rand() - 0.5) * 0.08, (rand() - 0.5) * 0.04);
            animGroup.add(kerb);
        }
        kerbGeo.dispose();

        // Asymmetric Stone Garden Lantern (Toro / Cottage Bollard) on -X flank
        lanternGroup = makeGroup('garden_stone_lantern');
        lanternGroup.position.set(L.lanternX, L.groundY - 0.015, L.lanternZ);
        animGroup.add(lanternGroup);

        const lPlinth = markNamedPart(makeMesh('lantern_plinth', makeRoundedBox(0.28, 0.08, 0.28, 0.022, 2, 2.45), matLanternStone));
        lPlinth.position.set(0, 0.04, 0);
        lanternGroup.add(lPlinth);

        const shaftGeo = makeLatheProfile([
            [0, 0.07], [0.095, 0.07], [0.088, 0.11], [0.062, 0.24], [0.068, 0.34], [0.098, 0.37], [0, 0.37]
        ], 10);
        const lShaft = makeMesh('lantern_pedestal', shaftGeo, matLanternStone);
        lanternGroup.add(lShaft);

        const lShelf = makeMesh('lantern_shelf', makeRoundedBox(0.24, 0.055, 0.24, 0.016, 2, 2.45), matLanternStone);
        lShelf.position.set(0, 0.39, 0);
        lanternGroup.add(lShelf);

        const mullionGeo = makeRoundedBox(0.026, 0.16, 0.026, 0.006, 1, 2.5);
        for (const mx of [-0.075, 0.075]) {
            for (const mz of [-0.075, 0.075]) {
                const m = makeMesh(`lantern_post_${mx > 0 ? 'l' : 'r'}_${mz > 0 ? 'f' : 'b'}`, mullionGeo, matLanternStone);
                m.position.set(mx, 0.49, mz);
                lanternGroup.add(m);
            }
        }
        mullionGeo.dispose();

        const lGlass = makeMesh('lantern_glass_housing', makeRoundedBox(0.13, 0.14, 0.13, 0.012, 1, 2.4), matLanternGlass, false);
        lGlass.position.set(0, 0.49, 0);
        lanternGroup.add(lGlass);

        const lCore = markNamedPart(makeMesh('lantern_flame_core', makeSmoothBlob(0.042, {
            wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.9, scaleY: 1.35, scaleZ: 0.9
        }), matLanternGlow, false));
        lCore.position.set(0, 0.485, 0);
        lanternGroup.add(lCore);

        const roofGeo = makeLatheProfile([
            [0, 0.56], [0.185, 0.56], [0.195, 0.585], [0.13, 0.65], [0.06, 0.70], [0, 0.715]
        ], 8);
        const lRoof = markNamedPart(makeMesh('lantern_cap_roof', bakeConvexEdgeHighlight(roofGeo), matLanternStone));
        lRoof.rotation.y = Math.PI * 0.25;
        lanternGroup.add(lRoof);

        const collarGeo = makeLatheProfile([
            [0, 0.705], [0.042, 0.705], [0.046, 0.728], [0.024, 0.738], [0, 0.738]
        ], 10);
        const lCollar = makeMesh('lantern_brass_collar', collarGeo, matBrass);
        lanternGroup.add(lCollar);

        const lFinial = makeMesh('lantern_finial_orb', makeSmoothBlob(0.032, { wSeg: 8, hSeg: 6, amp: 0.04, scaleY: 1.2 }), matBrass);
        lFinial.position.set(0, 0.76, 0);
        lanternGroup.add(lFinial);

        // Opposite-side blooming flower cluster (+X flank) for balanced asymmetry
        const flowerCenterX = Math.min(0.74, L.bedW * 0.5 + 0.18);
        const flowerSpots = [
            [flowerCenterX, -0.26, 0.048],
            [flowerCenterX - 0.08, -0.34, 0.040],
            [flowerCenterX + 0.06, -0.38, 0.044]
        ];
        const stemGeo = makeRoundedBox(0.022, 0.11, 0.022, 0.006, 1, 2.4);
        for (const [fi, [fx, fz, rBloom]] of flowerSpots.entries()) {
            const stem = makeMesh(`garden_flower_stem_${fi + 1}`, stemGeo, matMoss);
            stem.position.set(fx, L.groundY + 0.042, fz);
            stem.rotation.z = (fi - 1) * 0.14;
            const bloom = makeMesh(`garden_flower_bloom_${fi + 1}`, makeSmoothBlob(rBloom, {
                wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.15, scaleY: 0.78, scaleZ: 1.15, seed: 90 + fi
            }), matBlossom);
            bloom.position.set(fx - (fi - 1) * 0.012, L.groundY + 0.105, fz);
            animGroup.add(stem, bloom);
        }
        stemGeo.dispose();
    }

    // 6. Modular Terrain Sockets & Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.bedTopY, -1.0], [0, Math.PI, 0], { accepts: ['prop_small'] });
    addSocket('exit_port', animGroup, [0, L.bedTopY, 1.0], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('tile_center', animGroup, [0, L.bedTopY + L.slabThickness, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });

    const totalWalkH = L.bedTopY + L.slabThickness;
    addCollider({
        name: 'col_path_base', type: 'box', parentNode: animGroup,
        center: [0, totalWalkH * 0.5, 0], halfExtents: [1.0, totalWalkH * 0.5, 1.0], layer: 'terrain'
    });
    if (lanternGroup) {
        addAutoCollider(lanternGroup, { name: 'col_garden_lantern', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}