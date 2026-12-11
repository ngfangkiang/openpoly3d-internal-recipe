// Asset: tundra_lichen_boulder | Pack: arctic_tundra | OpenPoly3D V1.0 Recipe
// Sub-Category: biome_rock_scatter | Rig: static_diorama | Style: vinyl_chibi miniature diorama
// Features: chiseled implicit-blob hero boulder, layered tundra lichen colonies, snow drifts & night frost crystals

export const meta = {
    id: 'tundra_lichen_boulder',
    name: 'Tundra Lichen Boulder',
    pack: 'arctic_tundra',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['biome_scatter', 'cover_prop', 'night_frost_glow'],
    sceneTags: ['boulder', 'rock', 'lichen', 'tundra', 'arctic', 'moss', 'snow', 'scatter', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'basalt_chartreuse', options: ['basalt_chartreuse', 'granite_amber', 'slate_frost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boulderHeight: { type: 'number', group: 'proportion', default: 0.92, min: 0.68, max: 1.18, step: 0.05 },
        hasSnowCapAndCrystals: { type: 'boolean', group: 'structure', default: true },
        lichenDensity: { type: 'select', group: 'structure', default: 'lush', options: ['sparse', 'lush', 'overgrown'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Basalt Chartreuse Hero',
            values: { colorway: 'basalt_chartreuse', accentColor: '', boulderHeight: 0.92, hasSnowCapAndCrystals: true, lichenDensity: 'lush', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Bare Tundra Outcrop',
            values: { colorway: 'slate_frost', accentColor: '', boulderHeight: 0.68, hasSnowCapAndCrystals: false, lichenDensity: 'sparse', nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Overgrown Glacial Crag',
            values: { colorway: 'granite_amber', accentColor: '', boulderHeight: 1.18, hasSnowCapAndCrystals: true, lichenDensity: 'overgrown', nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Aurora Frost Boulder',
            values: { colorway: 'slate_frost', accentColor: '#4CE8FF', boulderHeight: 0.98, hasSnowCapAndCrystals: true, lichenDensity: 'lush', nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Amber Lichen Slab',
            values: { colorway: 'granite_amber', accentColor: '#FFB347', boulderHeight: 0.82, hasSnowCapAndCrystals: false, lichenDensity: 'overgrown', nightMode: false, scale: 1.1 }
        }
    },
    relatedAssets: ['arctic_ice_crystal_cluster', 'tundra_dwarf_birch', 'frozen_cairn_marker', 'snowy_pine_stump'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout,
        makeMat, makeMesh, makeImplicitBlob, makeSmoothBlob, makeLatheProfile,
        makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
        makeGroundFoliageClump, makeFoliageAlphaTexture,
        makeCanvasDecal, mountSurfaceDecal, inferWorldTerrainRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['basalt_chartreuse', 'granite_amber', 'slate_frost'], 'basalt_chartreuse');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boulderHeight = clamp(options.boulderHeight, 0.68, 1.18, 0.92);
    const hasSnowCapAndCrystals = options.hasSnowCapAndCrystals !== undefined ? Boolean(options.hasSnowCapAndCrystals) : true;
    const lichenDensity = pick(options.lichenDensity, ['sparse', 'lush', 'overgrown'], 'lush');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, boulderHeight, hasSnowCapAndCrystals, lichenDensity, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        basalt_chartreuse: {
            rock: '#555E6B', rockDark: '#3E4652', soil: '#5C544B',
            lichen: '#9BC148', lichenAlt: '#C9D86A', snow: '#EEF5FB',
            sedgeBase: '#5D6A44', sedgeTip: '#B8C486', crystal: '#6EE7FF', glow: '#3EE2FF'
        },
        granite_amber: {
            rock: '#74787F', rockDark: '#565A63', soil: '#6A5B4E',
            lichen: '#D48A34', lichenAlt: '#EAB959', snow: '#F2F6FA',
            sedgeBase: '#6C5F42', sedgeTip: '#D2B47A', crystal: '#8AE2FF', glow: '#FFAE42'
        },
        slate_frost: {
            rock: '#4C5A6B', rockDark: '#354150', soil: '#4F5760',
            lichen: '#6BB89A', lichenAlt: '#A4DEC8', snow: '#E9F4FD',
            sedgeBase: '#4B635E', sedgeTip: '#9AC6BC', crystal: '#5FD6FF', glow: '#4CE8FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.basalt_chartreuse;
    const crystalGlowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        boulderH: boulderHeight * S,
        boulderW: (0.98 + boulderHeight * 0.24) * S,
        boulderD: (0.86 + boulderHeight * 0.18) * S,
        rPlinth: (0.88 + boulderHeight * 0.16) * S,
        plinthH: 0.12 * S,
        rMain: 0.44 * S,
        rLichenBase: 0.14 * S,
        rCrystalBase: 0.055 * S,
        hasSnowCapAndCrystals: hasSnowCapAndCrystals ? 1 : 0,
        lichenTier: lichenDensity === 'overgrown' ? 3 : (lichenDensity === 'lush' ? 2 : 1)
    });

    const matRock = makeMat('mat_boulder_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.89, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matRockDark = makeMat('mat_boulder_rock_dark', 'stone_mineral', {
        color: pal.rockDark, roughness: 0.91, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matSoil = makeMat('mat_boulder_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.92, metalness: 0.01, microKind: 'stone', aoBottom: 0.56
    });
    const matLichen = makeMat('mat_boulder_lichen', 'organic_skin', {
        color: pal.lichen, roughness: 0.78, metalness: 0.02, microKind: 'cork'
    });
    const matLichenAlt = makeMat('mat_boulder_lichen_alt', 'cloth_accent', {
        color: pal.lichenAlt, roughness: 0.72, metalness: 0.02, microKind: 'cork'
    });
    const matSnow = makeMat('mat_boulder_snow', 'secondary_trim', {
        color: pal.snow, roughness: 0.44, metalness: 0.04, aoMode: 'cool'
    });
    const matCrystal = makeMat('mat_boulder_crystal', 'emissive_core', {
        color: pal.crystal, roughness: 0.12, metalness: 0.16, hdrMetalness: 0.36,
        emissive: crystalGlowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: crystalGlowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: crystalGlowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const sedgeTex = makeFoliageAlphaTexture('grass_tuft', { size: 256, baseColor: pal.sedgeBase, tipColor: pal.sedgeTip, seed: 42 });
    const matSedge = makeMat('mat_boulder_sedge', 'primary_surface', {
        color: '#FFFFFF', map: sedgeTex, alphaTest: 0.35, side: THREE.DoubleSide, roughness: 0.76, metalness: 0.01, aoBottom: 0.48
    });

    const matLichenDecal = makeCanvasDecal('mat_boulder_lichen_ring', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5;
        ctx2d.fillStyle = pal.lichen;
        for (let i = 0; i < 18; i++) {
            const ang = (i / 18) * Math.PI * 2;
            const rr = w * (0.28 + (i % 3) * 0.05);
            ctx2d.beginPath();
            ctx2d.arc(cx + Math.cos(ang) * rr, cy + Math.sin(ang) * rr, w * (0.075 + (i % 2) * 0.03), 0, Math.PI * 2);
            ctx2d.fill();
        }
        ctx2d.fillStyle = pal.lichenAlt;
        for (let i = 0; i < 12; i++) {
            const ang = (i / 12) * Math.PI * 2 + 0.25;
            const rr = w * (0.14 + (i % 2) * 0.08);
            ctx2d.beginPath();
            ctx2d.arc(cx + Math.cos(ang) * rr, cy + Math.sin(ang) * rr, w * 0.055, 0, Math.PI * 2);
            ctx2d.fill();
        }
        ctx2d.strokeStyle = pal.rockDark;
        ctx2d.lineWidth = w * 0.022;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.21, 0.3, Math.PI * 1.65);
        ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.80, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.basalt_chartreuse;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_boulder_rock) matByName.mat_boulder_rock.color.set(p.rock);
        if (matByName.mat_boulder_rock_dark) matByName.mat_boulder_rock_dark.color.set(p.rockDark);
        if (matByName.mat_boulder_soil) matByName.mat_boulder_soil.color.set(p.soil);
        if (matByName.mat_boulder_lichen) matByName.mat_boulder_lichen.color.set(p.lichen);
        if (matByName.mat_boulder_lichen_alt) matByName.mat_boulder_lichen_alt.color.set(p.lichenAlt);
        if (matByName.mat_boulder_snow) matByName.mat_boulder_snow.color.set(p.snow);
        if (matByName.mat_boulder_crystal) {
            matByName.mat_boulder_crystal.color.set(p.crystal);
            setDayEmissive(matByName.mat_boulder_crystal, g, 0.18);
            setNightEmissive(matByName.mat_boulder_crystal, g, 1.55);
        }
    });

    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.94, 0],
        [L.rPlinth, L.plinthH * 0.35],
        [L.rPlinth * 0.92, L.plinthH * 0.85],
        [L.rPlinth * 0.72, L.plinthH],
        [0, L.plinthH]
    ], 16, [1.08, 1.0, 0.94]);
    const plinth = markNamedPart(makeMesh('tundra_permafrost_plinth', plinthGeo, matSoil));
    plinth.position.set(0, 0, 0);
    animGroup.add(plinth);

    const hScale = L.boulderH / (0.92 * S);
    const mainBlobGeo = makeImplicitBlob([
        { op: 'add', pos: [0, 0.34 * S * hScale, 0.02 * S], rx: L.boulderW * 0.46, ry: L.boulderH * 0.42, rz: L.boulderD * 0.46 },
        { op: 'add', pos: [0.18 * S, 0.54 * S * hScale, -0.06 * S], rx: L.boulderW * 0.32, ry: L.boulderH * 0.34, rz: L.boulderD * 0.32 },
        { op: 'add', pos: [-0.22 * S, 0.28 * S * hScale, 0.10 * S], rx: L.boulderW * 0.30, ry: L.boulderH * 0.28, rz: L.boulderD * 0.30 },
        { op: 'add', pos: [-0.08 * S, 0.66 * S * hScale, -0.10 * S], rx: L.boulderW * 0.24, ry: L.boulderH * 0.24, rz: L.boulderD * 0.25 },
        { op: 'sub', pos: [0.36 * S, 0.24 * S * hScale, 0.28 * S], r: 0.16 * S },
        { op: 'sub', pos: [-0.34 * S, 0.56 * S * hScale, 0.24 * S], r: 0.14 * S },
        { op: 'sub', pos: [0.04 * S, 0.44 * S * hScale, -0.44 * S], r: 0.15 * S }
    ], { resolution: 22, blend: 0.14 * S, noiseAmp: 0.024 * S, noiseFreq: 3.2, creaseAO: 0.26, seed: 117 });
    const mainGeo = bakeConvexEdgeHighlight(makeFaceted(mainBlobGeo), 0.15);
    const boulderMain = markNamedPart(makeMesh('boulder_main_body', mainGeo, matRock));
    boulderMain.position.set(0, L.plinthH * 0.42, 0);
    animGroup.add(boulderMain);

    const buttressSpecs = [
        { name: 'boulder_buttress_l', pos: [L.boulderW * 0.40, L.plinthH + 0.14 * S, 0.18 * S], r: 0.24 * S, sx: 1.18, sy: 0.78, sz: 1.05, rot: [0.06, 0.45, -0.08], mat: matRockDark, seed: 21 },
        { name: 'boulder_buttress_r', pos: [-L.boulderW * 0.42, L.plinthH + 0.16 * S, -0.08 * S], r: 0.26 * S, sx: 1.12, sy: 0.84, sz: 1.22, rot: [-0.05, -0.62, 0.09], mat: matRockDark, seed: 34 },
        { name: 'boulder_rear_crag', pos: [0.14 * S, L.plinthH + 0.22 * S, -L.boulderD * 0.40], r: 0.28 * S, sx: 1.24, sy: 0.94, sz: 0.92, rot: [0.08, 2.65, -0.04], mat: matRock, seed: 55 }
    ];
    for (const bs of buttressSpecs) {
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(bs.r, { wSeg: 9, hSeg: 7, amp: 0.14, scaleX: bs.sx, scaleY: bs.sy, scaleZ: bs.sz, seed: bs.seed })), 0.14);
        const bm = markNamedPart(makeMesh(bs.name, bGeo, bs.mat));
        bm.position.set(bs.pos[0], bs.pos[1], bs.pos[2]);
        bm.rotation.set(bs.rot[0], bs.rot[1], bs.rot[2]);
        animGroup.add(bm);
    }

    const slabPts = [
        [-0.24 * S, 0], [0.22 * S, 0], [0.28 * S, 0.10 * S],
        [0.14 * S, 0.18 * S], [-0.18 * S, 0.16 * S], [-0.28 * S, 0.08 * S]
    ];
    const slabGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(slabPts, 0.34 * S, 0.025 * S, { axis: 'z', cornerRadius: 0.02 * S })), 0.14);
    const frontSlab = markNamedPart(makeMesh('boulder_front_slab', slabGeo, matRockDark));
    frontSlab.position.set(-0.22 * S, L.plinthH * 0.72, L.boulderD * 0.36);
    frontSlab.rotation.set(0.06, -0.32, 0.04);
    animGroup.add(frontSlab);

    mountSurfaceDecal('boulder_lichen_ring_decal', boulderMain, matLichenDecal, [0.30 * S, 0.30 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, offsetUV: [0.06 * S, 0.04 * S], conformToSurface: 'auto', parent: animGroup
    });

    const lichenColonies = [
        { pos: [0.16 * S, L.plinthH + L.boulderH * 0.56, L.boulderD * 0.34], r: L.rLichenBase * 1.10, sc: [1.35, 0.42, 1.15], rot: [0.58, 0.32, -0.22], alt: false },
        { pos: [-0.24 * S, L.plinthH + L.boulderH * 0.44, L.boulderD * 0.32], r: L.rLichenBase * 0.92, sc: [1.22, 0.38, 1.05], rot: [0.64, -0.45, 0.25], alt: true },
        { pos: [0.06 * S, L.plinthH + L.boulderH * 0.78, -0.02 * S], r: L.rLichenBase * 1.18, sc: [1.32, 0.38, 1.24], rot: [0.12, 0.85, -0.18], alt: false },
        { pos: [0.28 * S, L.plinthH + L.boulderH * 0.40, -L.boulderD * 0.30], r: L.rLichenBase * 1.02, sc: [1.28, 0.40, 1.10], rot: [-0.62, 0.48, -0.15], alt: true },
        { pos: [L.boulderW * 0.38, L.plinthH + 0.26 * S, 0.22 * S], r: L.rLichenBase * 0.86, sc: [1.20, 0.40, 1.12], rot: [0.35, 1.12, -0.35], alt: false },
        { pos: [-L.boulderW * 0.38, L.plinthH + 0.30 * S, -0.06 * S], r: L.rLichenBase * 0.88, sc: [1.18, 0.42, 1.22], rot: [0.18, -1.25, 0.42], alt: true },
        { pos: [-0.14 * S, L.plinthH + L.boulderH * 0.62, -L.boulderD * 0.34], r: L.rLichenBase * 0.96, sc: [1.30, 0.36, 1.08], rot: [-0.72, -0.30, 0.16], alt: false },
        { pos: [0.32 * S, L.plinthH + L.boulderH * 0.60, 0.04 * S], r: L.rLichenBase * 0.84, sc: [1.16, 0.40, 1.18], rot: [0.22, 1.40, -0.48], alt: true },
        { pos: [-0.26 * S, L.plinthH + 0.22 * S, L.boulderD * 0.40], r: L.rLichenBase * 0.78, sc: [1.34, 0.36, 1.04], rot: [0.28, -0.34, 0.14], alt: false },
        { pos: [0.14 * S, L.plinthH + 0.34 * S, -L.boulderD * 0.46], r: L.rLichenBase * 0.90, sc: [1.25, 0.38, 1.10], rot: [-0.46, 0.22, -0.12], alt: true },
        { pos: [-0.08 * S, L.plinthH + L.boulderH * 0.86, -0.10 * S], r: L.rLichenBase * 0.86, sc: [1.22, 0.40, 1.16], rot: [-0.18, -0.60, 0.12], alt: false },
        { pos: [0.02 * S, L.plinthH + L.boulderH * 0.30, L.boulderD * 0.42], r: L.rLichenBase * 0.82, sc: [1.30, 0.38, 0.98], rot: [0.76, 0.10, 0.05], alt: true }
    ];
    const activeLichenCount = L.lichenTier === 3 ? 12 : (L.lichenTier === 2 ? 8 : 4);
    for (let i = 0; i < activeLichenCount; i++) {
        const lc = lichenColonies[i];
        const lGeo = makeSmoothBlob(lc.r, { wSeg: 10, hSeg: 7, amp: 0.16, scaleX: lc.sc[0], scaleY: lc.sc[1], scaleZ: lc.sc[2], seed: 70 + i * 7 });
        const lm = makeMesh(`tundra_lichen_pad_${i + 1}`, lGeo, lc.alt ? matLichenAlt : matLichen);
        lm.position.set(lc.pos[0], lc.pos[1], lc.pos[2]);
        lm.rotation.set(lc.rot[0], lc.rot[1], lc.rot[2]);
        animGroup.add(lm);
    }

    const sedgeSpots = [
        [0.44 * S, L.plinthH * 0.82, 0.34 * S, 0.26 * S, 0.24 * S],
        [-0.48 * S, L.plinthH * 0.82, 0.24 * S, 0.24 * S, 0.22 * S],
        [0.36 * S, L.plinthH * 0.82, -0.44 * S, 0.28 * S, 0.26 * S],
        [-0.32 * S, L.plinthH * 0.82, -0.46 * S, 0.24 * S, 0.20 * S],
        [0.06 * S, L.plinthH * 0.82, 0.54 * S, 0.22 * S, 0.18 * S]
    ];
    const sedgeCount = L.lichenTier === 3 ? 5 : (L.lichenTier === 2 ? 3 : 2);
    for (let i = 0; i < sedgeCount; i++) {
        const [sx, sy, sz, sw, sh] = sedgeSpots[i];
        const clump = makeGroundFoliageClump(`tundra_sedge_clump_${i + 1}`, matSedge, { blades: 6, width: sw, height: sh, tiltDeg: 26 });
        clump.position.set(sx, sy, sz);
        clump.rotation.y = rand() * Math.PI * 2;
        animGroup.add(clump);
    }

    const pebbleSpecs = [
        [0.54 * S, L.plinthH * 0.88, 0.08 * S, 0.075 * S],
        [-0.52 * S, L.plinthH * 0.88, 0.36 * S, 0.065 * S],
        [0.24 * S, L.plinthH * 0.88, 0.56 * S, 0.070 * S],
        [-0.42 * S, L.plinthH * 0.88, -0.34 * S, 0.080 * S],
        [0.46 * S, L.plinthH * 0.88, -0.26 * S, 0.060 * S],
        [-0.08 * S, L.plinthH * 0.88, -0.58 * S, 0.072 * S]
    ];
    for (let i = 0; i < pebbleSpecs.length; i++) {
        const [px, py, pz, rPebble] = pebbleSpecs[i];
        const pGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rPebble, { wSeg: 7, hSeg: 5, amp: 0.14, scaleX: 1.25, scaleY: 0.65, scaleZ: 1.05, seed: 200 + i })), 0.12);
        const pm = makeMesh(`tundra_scree_pebble_${i + 1}`, pGeo, i % 2 === 0 ? matRock : matRockDark);
        pm.position.set(px, py + rPebble * 0.28, pz);
        pm.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
        animGroup.add(pm);
    }

    if (hasSnowCapAndCrystals) {
        const snowCapGeo = makeSmoothBlob(0.24 * S, { wSeg: 12, hSeg: 9, amp: 0.12, scaleX: 1.38, scaleY: 0.44, scaleZ: 1.18, seed: 301 });
        const snowCap = markNamedPart(makeMesh('tundra_snow_cap_crown', snowCapGeo, matSnow));
        snowCap.position.set(0.18 * S, L.plinthH + L.boulderH * 0.82, -0.04 * S);
        snowCap.rotation.set(0.08, 0.35, -0.22);
        animGroup.add(snowCap);

        const snowDrifts = [
            { name: 'tundra_snow_drift_l', pos: [0.42 * S, L.plinthH + 0.08 * S, 0.24 * S], r: 0.16 * S, sc: [1.32, 0.42, 1.12], rot: [0.05, 0.52, -0.06], seed: 302 },
            { name: 'tundra_snow_drift_r', pos: [-0.36 * S, L.plinthH + 0.12 * S, -0.24 * S], r: 0.15 * S, sc: [1.24, 0.40, 1.20], rot: [-0.04, -0.75, 0.05], seed: 303 }
        ];
        for (const sd of snowDrifts) {
            const dGeo = makeSmoothBlob(sd.r, { wSeg: 10, hSeg: 7, amp: 0.11, scaleX: sd.sc[0], scaleY: sd.sc[1], scaleZ: sd.sc[2], seed: sd.seed });
            const dm = makeMesh(sd.name, dGeo, matSnow);
            dm.position.set(sd.pos[0], sd.pos[1], sd.pos[2]);
            dm.rotation.set(sd.rot[0], sd.rot[1], sd.rot[2]);
            animGroup.add(dm);
        }

        const crystalAnchorX = -L.boulderW * 0.28;
        const crystalAnchorY = L.plinthH + L.boulderH * 0.42;
        const crystalAnchorZ = L.boulderD * 0.18;
        const crystalSpecs = [
            { h: 0.26 * S, r: L.rCrystalBase * 1.05, dx: 0, dy: 0, dz: 0, rot: [0.26, 0.20, 0.42] },
            { h: 0.19 * S, r: L.rCrystalBase * 0.82, dx: -0.05 * S, dy: -0.02 * S, dz: 0.04 * S, rot: [0.48, -0.35, 0.62] },
            { h: 0.16 * S, r: L.rCrystalBase * 0.72, dx: 0.05 * S, dy: -0.03 * S, dz: 0.03 * S, rot: [0.16, 0.72, 0.24] },
            { h: 0.13 * S, r: L.rCrystalBase * 0.64, dx: -0.02 * S, dy: -0.04 * S, dz: -0.04 * S, rot: [-0.22, 0.15, 0.56] }
        ];
        for (let i = 0; i < crystalSpecs.length; i++) {
            const cs = crystalSpecs[i];
            const cGeo = makeFaceted(makeLatheProfile([
                [0, -0.04 * S],
                [cs.r * 0.92, -0.04 * S],
                [cs.r, cs.h * 0.68],
                [cs.r * 0.46, cs.h * 0.88],
                [0, cs.h]
            ], 6));
            const cm = markNamedPart(makeMesh(`tundra_frost_crystal_${i + 1}`, cGeo, matCrystal));
            cm.position.set(crystalAnchorX + cs.dx, crystalAnchorY + cs.dy, crystalAnchorZ + cs.dz);
            cm.rotation.set(cs.rot[0], cs.rot[1], cs.rot[2]);
            animGroup.add(cm);
        }
    }

    addSocket('top_stack', animGroup, [0.06 * S, L.plinthH + L.boulderH * 0.86, -0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status', 'pickup'] });
    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(boulderMain, { name: 'col_boulder_main', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(plinth, { name: 'col_boulder_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}