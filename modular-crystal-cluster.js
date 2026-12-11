// Asset: modular_crystal_cluster | Pack: ground_scatter | OpenPoly3D V1.0 Recipe
// Modular faceted crystal formation on sculpted basalt bedrock with rune survey tablet & optional satellite nodes.
// Rig: static_diorama | 5-tier PBR roughness ladder | 360-degree diorama polish.

export const meta = {
    id: 'modular_crystal_cluster',
    name: 'Modular Crystal Cluster',
    pack: 'ground_scatter',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_scatter', 'bioluminescent_night', 'equippable_sockets'],
    sceneTags: ['crystal', 'cluster', 'modular', 'mineral', 'rock', 'scatter', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aether_cyan', options: ['aether_cyan', 'amethyst_arcane', 'solar_citrine', 'emerald_mana'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireHeight: { type: 'number', group: 'proportion', default: 1.55, min: 1.15, max: 2.05, step: 0.15 },
        clusterSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.15 },
        hasSatelliteNodes: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.10 }
    },
    presets: {
        default_hero: { label: 'Aether Crystal Cluster', values: { colorway: 'aether_cyan', accentColor: '', spireHeight: 1.55, clusterSpread: 1.0, hasSatelliteNodes: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Shard Node', values: { colorway: 'emerald_mana', accentColor: '', spireHeight: 1.15, clusterSpread: 0.80, hasSatelliteNodes: false, nightMode: false, scale: 0.75 } },
        grand_max: { label: 'Grand Arcane Formation', values: { colorway: 'amethyst_arcane', accentColor: '', spireHeight: 2.05, clusterSpread: 1.25, hasSatelliteNodes: true, nightMode: false, scale: 1.35 } },
        night_or_state: { label: 'Bioluminescent Cavern', values: { colorway: 'aether_cyan', accentColor: '#00E5FF', spireHeight: 1.60, clusterSpread: 1.05, hasSatelliteNodes: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Tall Citrine Monolith', values: { colorway: 'solar_citrine', accentColor: '#FF9E2C', spireHeight: 1.90, clusterSpread: 0.85, hasSatelliteNodes: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['glowing_cavern_mushroom_cluster', 'arcane_rune_obelisk', 'mining_ore_cart', 'crystal_vein_boulder'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeSmoothBlob, makeImplicitBlob, makeFaceted,
        bakeConvexEdgeHighlight, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aether_cyan', 'amethyst_arcane', 'solar_citrine', 'emerald_mana'], 'aether_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireHeight = clamp(options.spireHeight, 1.15, 2.05, 1.55);
    const clusterSpread = clamp(options.clusterSpread, 0.80, 1.25, 1.0);
    const hasSatelliteNodes = options.hasSatelliteNodes !== undefined ? Boolean(options.hasSatelliteNodes) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.75, 1.35, 1.0);

    setAppliedOptions({ colorway, accentColor, spireHeight, clusterSpread, hasSatelliteNodes, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        aether_cyan: { crystalMain: '#36C8E8', crystalDeep: '#1E7EA6', core: '#00E5FF', rock: '#5A6270', rockDark: '#3E4552', moss: '#4C9A52', brass: '#D4A24C' },
        amethyst_arcane: { crystalMain: '#9B5DE5', crystalDeep: '#5E2B97', core: '#E040FB', rock: '#5B5668', rockDark: '#3E3A4A', moss: '#4A8C64', brass: '#CFA052' },
        solar_citrine: { crystalMain: '#F4A236', crystalDeep: '#B86218', core: '#FFBE42', rock: '#6C645C', rockDark: '#4B453F', moss: '#6B9442', brass: '#D8A64A' },
        emerald_mana: { crystalMain: '#2EC486', crystalDeep: '#187A54', core: '#38F2A6', rock: '#55635E', rockDark: '#3A4642', moss: '#56A846', brass: '#CCA050' }
    };
    const pal = PALETTES[colorway] || PALETTES.aether_cyan;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        spread: clusterSpread,
        baseR: 0.76 * clusterSpread * S,
        baseH: 0.22 * S,
        moundH: 0.34 * S,
        heroH: spireHeight * S,
        rHeroBase: 0.21 * S,
        heroX: -0.05 * clusterSpread * S,
        heroZ: -0.04 * clusterSpread * S,
        snapX: (hasSatelliteNodes ? 1.12 : 0.78) * clusterSpread * S,
        satDist: 0.84 * clusterSpread * S,
        hasSat: hasSatelliteNodes ? 1 : 0
    });

    const matRock = makeMat('mat_crystal_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.88, metalness: 0.03,
        microKind: 'stone', aoMode: 'cool', aoBottom: 0.56, aoTop: 1.0,
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matRockDark = makeMat('mat_crystal_rock_dark', 'stone_mineral', {
        color: pal.rockDark, roughness: 0.91, metalness: 0.04,
        microKind: 'stone', aoMode: 'cool', aoBottom: 0.50, aoTop: 0.96
    });
    const matMoss = makeMat('mat_crystal_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.82, metalness: 0.02,
        aoMode: 'warm', aoBottom: 0.62, aoTop: 1.02
    });
    const matBrass = makeMat('mat_crystal_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        aoMode: 'warm', aoBottom: 0.68, aoTop: 1.02
    });
    const matCrystalMain = makeMat('mat_crystal_primary', 'primary_surface', {
        color: pal.crystalMain, roughness: 0.14, metalness: 0.18, hdrMetalness: 0.32,
        clearcoat: 0.85, clearcoatRoughness: 0.10, aoMode: 'cool', aoBottom: 0.72, aoTop: 1.06,
        emissive: pal.crystalMain, emissiveIntensity: nightMode ? 0.22 : 0.06,
        dayEmissive: pal.crystalMain, dayEmissiveIntensity: 0.06,
        nightEmissive: pal.crystalMain, nightEmissiveIntensity: 0.22
    });
    const matCrystalDeep = makeMat('mat_crystal_secondary', 'secondary_trim', {
        color: pal.crystalDeep, roughness: 0.16, metalness: 0.16, hdrMetalness: 0.28,
        clearcoat: 0.72, clearcoatRoughness: 0.12, aoMode: 'cool', aoBottom: 0.68, aoTop: 1.02,
        emissive: pal.crystalDeep, emissiveIntensity: nightMode ? 0.16 : 0.04,
        dayEmissive: pal.crystalDeep, dayEmissiveIntensity: 0.04,
        nightEmissive: pal.crystalDeep, nightEmissiveIntensity: 0.16
    });
    const matCrystalCore = makeMat('mat_crystal_core', 'emissive_core', {
        color: coreHex, roughness: 0.10, metalness: 0.10,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.28,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matCrystalCore, { pulseHz: 0.45, pulseAmpRange: [0.85, 1.15] });

    const runeDecalMat = makeCanvasDecal('mat_crystal_rune_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.rockDark, primaryColor: pal.brass, accentColor: coreHex
        });
    }, {
        width: 512, height: 512, roughness: 0.36, metalness: 0.22,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.12,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aether_cyan;
        const cHex = rHex(applied.accentColor, p.core);
        if (matByName.mat_crystal_rock) matByName.mat_crystal_rock.color.set(p.rock);
        if (matByName.mat_crystal_rock_dark) matByName.mat_crystal_rock_dark.color.set(p.rockDark);
        if (matByName.mat_crystal_moss) matByName.mat_crystal_moss.color.set(p.moss);
        if (matByName.mat_crystal_brass) matByName.mat_crystal_brass.color.set(p.brass);
        if (matByName.mat_crystal_primary) {
            matByName.mat_crystal_primary.color.set(p.crystalMain);
            setDayEmissive(matByName.mat_crystal_primary, p.crystalMain, 0.06);
            setNightEmissive(matByName.mat_crystal_primary, p.crystalMain, 0.22);
        }
        if (matByName.mat_crystal_secondary) {
            matByName.mat_crystal_secondary.color.set(p.crystalDeep);
            setDayEmissive(matByName.mat_crystal_secondary, p.crystalDeep, 0.04);
            setNightEmissive(matByName.mat_crystal_secondary, p.crystalDeep, 0.16);
        }
        if (matByName.mat_crystal_core) {
            matByName.mat_crystal_core.color.set(cHex);
            setDayEmissive(matByName.mat_crystal_core, cHex, 0.28);
            setNightEmissive(matByName.mat_crystal_core, cHex, 1.55);
        }
        if (matByName.mat_crystal_rune_decal) {
            setDayEmissive(matByName.mat_crystal_rune_decal, cHex, 0.12);
            setNightEmissive(matByName.mat_crystal_rune_decal, cHex, 0.95);
        }
    });

    const makeCrystalPrismGeo = (height, rBase, sides, flareRatio, tipFrac, scaleZ) => {
        const rMid = rBase * flareRatio;
        const rShoulder = rBase * (flareRatio * 0.92);
        const hMid = height * (tipFrac * 0.62);
        const hShoulder = height * tipFrac;
        const raw = makeLatheProfile([
            [0, 0],
            [rBase, 0],
            [rMid, hMid],
            [rShoulder, hShoulder],
            [0.002 * S, height],
            [0, height]
        ], sides, [1.0, 1.0, scaleZ]);
        return bakeConvexEdgeHighlight(makeFaceted(raw), 0.24, 0.34);
    };

    const baseColliderTargets = [];
    const spireColliderTargets = [];

    // 1. Stepped octagonal basalt plinth (grounded cleanly at y = 0)
    const plinthPts = [];
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + 0.18;
        const rad = L.baseR * (i % 2 === 0 ? 1.0 : 0.88);
        plinthPts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
    }
    const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plinthPts, L.baseH, 0.032 * S, {
        axis: 'y', cornerRadius: 0.09 * S, cornerSegments: 2, bevelSegments: 2
    }), 0.14, 0.42);
    const rockPlinth = markNamedPart(makeMesh('crystal_rock_plinth', plinthGeo, matRockDark));
    rockPlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(rockPlinth);
    baseColliderTargets.push(rockPlinth);

    // 2. Sculpted organic basalt mound (makeImplicitBlob + faceted chiseled finish, seated above y >= 0.02*S)
    const moundRaw = makeImplicitBlob([
        { op: 'add', pos: [0, 0.14 * S, 0], r: [0.54 * L.spread * S, 0.24 * S, 0.50 * L.spread * S] },
        { op: 'add', pos: [-0.28 * L.spread * S, 0.11 * S, 0.22 * L.spread * S], r: [0.30 * L.spread * S, 0.18 * S, 0.28 * L.spread * S] },
        { op: 'add', pos: [0.30 * L.spread * S, 0.12 * S, -0.18 * L.spread * S], r: [0.32 * L.spread * S, 0.20 * S, 0.30 * L.spread * S] },
        { op: 'add', pos: [-0.16 * L.spread * S, 0.15 * S, -0.28 * L.spread * S], r: [0.26 * L.spread * S, 0.19 * S, 0.26 * L.spread * S] },
        { op: 'sub', pos: [0.06 * L.spread * S, 0.34 * S, 0.16 * L.spread * S], r: 0.15 * S }
    ], { resolution: 16, blend: 0.14, noiseAmp: 0.018, noiseFreq: 3.4, seed: 17 });
    moundRaw.computeBoundingBox();
    const moundMinY = moundRaw.boundingBox ? moundRaw.boundingBox.min.y : 0;
    moundRaw.translate(0, -moundMinY + 0.03 * S, 0);
    const rockMound = markNamedPart(makeMesh('crystal_rock_mound', bakeConvexEdgeHighlight(makeFaceted(moundRaw), 0.16, 0.40), matRock));
    animGroup.add(rockMound);
    baseColliderTargets.push(rockMound);

    // Flanking stepped basalt ledges (embedded cleanly, >= 0.012*S step clearance)
    const rockShelfSpecs = [
        { name: 'rock_shelf_fl', pos: [-0.42 * L.spread * S, 0.15 * S, 0.36 * L.spread * S], rad: 0.20 * S, sx: 1.25, sy: 0.68, sz: 1.05, ry: 0.42 },
        { name: 'rock_shelf_fr', pos: [0.44 * L.spread * S, 0.14 * S, 0.32 * L.spread * S], rad: 0.19 * S, sx: 1.18, sy: 0.64, sz: 1.10, ry: -0.55 },
        { name: 'rock_shelf_bk', pos: [0.08 * L.spread * S, 0.17 * S, -0.46 * L.spread * S], rad: 0.22 * S, sx: 1.32, sy: 0.72, sz: 0.96, ry: 0.18 }
    ];
    for (const rs of rockShelfSpecs) {
        const shelfGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rs.rad, {
            wSeg: 8, hSeg: 6, amp: 0.14, scaleX: rs.sx, scaleY: rs.sy, scaleZ: rs.sz, seed: Math.round(rs.rad * 1000)
        })), 0.14, 0.42);
        const shelfMesh = makeMesh(rs.name, shelfGeo, matRockDark);
        shelfMesh.position.set(rs.pos[0], rs.pos[1], rs.pos[2]);
        shelfMesh.rotation.y = rs.ry;
        animGroup.add(shelfMesh);
    }

    // 3. Hero primary spire + 4 asymmetric supporting spires (non-overlapping angular sectors)
    const heroTiltX = 0.07;
    const heroTiltZ = -0.09;
    const heroBaseY = 0.16 * S;
    const heroSpire = markNamedPart(makeMesh(
        'crystal_spire_hero',
        makeCrystalPrismGeo(L.heroH, L.rHeroBase, 6, 1.12, 0.74, 0.92),
        matCrystalMain
    ));
    heroSpire.position.set(L.heroX, heroBaseY, L.heroZ);
    heroSpire.rotation.set(heroTiltX, 0.24, heroTiltZ);
    animGroup.add(heroSpire);
    spireColliderTargets.push(heroSpire);

    const midSpires = [
        { name: 'crystal_spire_fr', x: 0.26 * L.spread * S, y: 0.14 * S, z: 0.22 * L.spread * S, h: L.heroH * 0.68, r: 0.145 * S, sides: 6, rx: 0.26, ry: 0.65, rz: -0.30, mat: matCrystalMain },
        { name: 'crystal_spire_bl', x: -0.28 * L.spread * S, y: 0.15 * S, z: -0.24 * L.spread * S, h: L.heroH * 0.64, r: 0.14 * S, sides: 6, rx: -0.32, ry: -0.45, rz: 0.28, mat: matCrystalDeep },
        { name: 'crystal_spire_br', x: 0.25 * L.spread * S, y: 0.13 * S, z: -0.26 * L.spread * S, h: L.heroH * 0.54, r: 0.125 * S, sides: 5, rx: -0.36, ry: 1.10, rz: -0.34, mat: matCrystalDeep },
        { name: 'crystal_spire_fl', x: -0.30 * L.spread * S, y: 0.12 * S, z: 0.16 * L.spread * S, h: L.heroH * 0.48, r: 0.115 * S, sides: 5, rx: 0.22, ry: -1.05, rz: 0.38, mat: matCrystalMain }
    ];
    for (const sp of midSpires) {
        const mesh = markNamedPart(makeMesh(sp.name, makeCrystalPrismGeo(sp.h, sp.r, sp.sides, 1.08, 0.72, 0.94), sp.mat));
        mesh.position.set(sp.x, sp.y, sp.z);
        mesh.rotation.set(sp.rx, sp.ry, sp.rz);
        animGroup.add(mesh);
        spireColliderTargets.push(mesh);
    }

    // 4. Localized glowing heart crystals (emissive_core <= 10% surface area)
    const heartShards = [
        { name: 'crystal_heart_center', x: 0.06 * L.spread * S, y: 0.24 * S, z: 0.12 * L.spread * S, h: 0.42 * S, r: 0.072 * S, rx: 0.18, ry: 0.35, rz: -0.14 },
        { name: 'crystal_heart_left', x: -0.14 * L.spread * S, y: 0.22 * S, z: 0.16 * L.spread * S, h: 0.32 * S, r: 0.056 * S, rx: 0.28, ry: -0.52, rz: 0.24 },
        { name: 'crystal_heart_back', x: 0.02 * L.spread * S, y: 0.23 * S, z: -0.18 * L.spread * S, h: 0.34 * S, r: 0.058 * S, rx: -0.26, ry: 0.92, rz: -0.12 }
    ];
    for (const hs of heartShards) {
        const hm = markNamedPart(makeMesh(hs.name, makeCrystalPrismGeo(hs.h, hs.r, 5, 1.15, 0.68, 0.90), matCrystalCore));
        hm.position.set(hs.x, hs.y, hs.z);
        hm.rotation.set(hs.rx, hs.ry, hs.rz);
        animGroup.add(hm);
    }

    // 5. Tertiary crystal growth chips nestled around the base
    const chipSpecs = [
        [0.42 * L.spread * S, 0.14 * S, 0.04 * L.spread * S, 0.28 * S, 0.055 * S, 0.10, 0.4, -0.52, matCrystalDeep],
        [-0.44 * L.spread * S, 0.13 * S, -0.04 * L.spread * S, 0.26 * S, 0.052 * S, -0.14, 1.2, 0.56, matCrystalMain],
        [0.14 * L.spread * S, 0.15 * S, 0.42 * L.spread * S, 0.25 * S, 0.050 * S, 0.54, 0.2, -0.18, matCrystalDeep],
        [-0.12 * L.spread * S, 0.15 * S, -0.44 * L.spread * S, 0.29 * S, 0.056 * S, -0.48, 0.8, 0.16, matCrystalMain],
        [0.34 * L.spread * S, 0.14 * S, -0.34 * L.spread * S, 0.22 * S, 0.046 * S, -0.42, -0.6, -0.44, matCrystalMain],
        [-0.32 * L.spread * S, 0.13 * S, 0.38 * L.spread * S, 0.23 * S, 0.048 * S, 0.46, -0.9, 0.40, matCrystalDeep]
    ];
    for (let i = 0; i < chipSpecs.length; i++) {
        const [cx, cy, cz, ch, cr, rx, ry, rz, cmat] = chipSpecs[i];
        const chip = makeMesh(`crystal_chip_${i + 1}`, makeCrystalPrismGeo(ch, cr, 5, 1.06, 0.66, 0.92), cmat);
        chip.position.set(cx, cy, cz);
        chip.rotation.set(rx + (rand() - 0.5) * 0.05, ry, rz + (rand() - 0.5) * 0.05);
        animGroup.add(chip);
    }

    // 6. Brass harmonic containment collar & survey pins (1.6x chunky hardware contrast)
    const collarRing = markNamedPart(makeMesh(
        'brass_hero_collar',
        bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rHeroBase * 1.02, 0],
            [L.rHeroBase * 1.26, 0.015 * S],
            [L.rHeroBase * 1.26, 0.085 * S],
            [L.rHeroBase * 1.04, 0.10 * S],
            [L.rHeroBase * 1.02, 0]
        ], 6)),
        matBrass
    ));
    collarRing.position.set(L.heroX, heroBaseY + 0.26 * S, L.heroZ);
    collarRing.rotation.set(heroTiltX, 0.24, heroTiltZ);
    animGroup.add(collarRing);

    const rivetGeo = makeRoundedBox(0.046 * S, 0.046 * S, 0.046 * S, 0.012 * S, 1, 2.4);
    for (let k = 0; k < 3; k++) {
        const ang = (k / 3) * Math.PI * 2 + 0.52;
        const px = L.heroX + Math.cos(ang) * (L.rHeroBase * 1.22);
        const pz = L.heroZ + Math.sin(ang) * (L.rHeroBase * 1.22);
        const anchorX = L.heroX + Math.cos(ang) * (L.rHeroBase * 1.95);
        const anchorZ = L.heroZ + Math.sin(ang) * (L.rHeroBase * 1.95);
        makeStrutBetween(`brass_collar_strut_${k + 1}`, [px, heroBaseY + 0.30 * S, pz], [anchorX, 0.16 * S, anchorZ], [0.022 * S, 0.026 * S], matBrass, { parent: animGroup, embed: 0.03 * S });
        const rivet = makeMesh(`brass_anchor_rivet_${k + 1}`, rivetGeo, matBrass);
        rivet.position.set(anchorX, 0.20 * S, anchorZ);
        rivet.rotation.y = -ang;
        animGroup.add(rivet);
    }
    rivetGeo.dispose();

    // 7. Recessed front Rune Survey Tablet (strictly proud of front-left rock face) + 512px filigree decal
    const runeTablet = markNamedPart(makeMesh(
        'crystal_rune_tablet',
        makeRecessedPanel(0.32 * S, 0.36 * S, 0.11 * S, 0.042 * S, 0.032 * S, 0.014 * S),
        matRockDark
    ));
    runeTablet.position.set(-0.20 * L.spread * S, 0.22 * S, 0.56 * L.spread * S);
    runeTablet.rotation.set(-0.24, -0.22, 0.04);
    animGroup.add(runeTablet);
    mountSurfaceDecal('crystal_rune_tablet_decal', runeTablet, runeDecalMat, [0.22 * S, 0.26 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.032 * S, surfaceOffset: 0.0045 * S, parent: runeTablet
    });

    // 8. Plump vinyl moss cushions tucked into crevices (all 4 views)
    const mossGeo = makeSmoothBlob(0.13 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.35, scaleY: 0.48, scaleZ: 1.15 });
    const mossSpots = [
        [0.34 * L.spread * S, 0.22 * S, 0.38 * L.spread * S, 0.35],
        [-0.46 * L.spread * S, 0.20 * S, 0.14 * L.spread * S, 1.12],
        [0.38 * L.spread * S, 0.21 * S, -0.34 * L.spread * S, -0.68],
        [-0.24 * L.spread * S, 0.22 * S, -0.44 * L.spread * S, 2.15]
    ];
    for (let i = 0; i < mossSpots.length; i++) {
        const [mx, my, mz, mry] = mossSpots[i];
        const moss = makeMesh(`crystal_moss_${i + 1}`, mossGeo, matMoss);
        moss.position.set(mx, my, mz);
        moss.rotation.y = mry;
        animGroup.add(moss);
    }
    mossGeo.dispose();

    // 9. Optional modular satellite crystal nodes (structure knob adds/removes 12 meshes)
    if (hasSatelliteNodes) {
        const satDefs = [
            { tag: 'l', x: -L.satDist, z: 0.18 * L.spread * S, ry: 0.32, sgn: -1 },
            { tag: 'r', x: L.satDist, z: -0.16 * L.spread * S, ry: -2.45, sgn: 1 }
        ];
        for (const sat of satDefs) {
            const satRockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.28 * S, {
                wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.24, scaleY: 0.56, scaleZ: 1.08, seed: sat.sgn > 0 ? 41 : 73
            })), 0.14, 0.42);
            satRockGeo.computeBoundingBox();
            const srMinY = satRockGeo.boundingBox ? satRockGeo.boundingBox.min.y : 0;
            satRockGeo.translate(0, -srMinY + 0.01 * S, 0);
            const satRock = markNamedPart(makeMesh(`sat_rock_${sat.tag}`, satRockGeo, matRock));
            satRock.position.set(sat.x, 0, sat.z);
            satRock.rotation.y = sat.ry;
            animGroup.add(satRock);
            baseColliderTargets.push(satRock);

            const satSpireA = markNamedPart(makeMesh(
                `sat_crystal_main_${sat.tag}`,
                makeCrystalPrismGeo(L.heroH * 0.44, 0.105 * S, 6, 1.10, 0.72, 0.92),
                matCrystalMain
            ));
            satSpireA.position.set(sat.x + sat.sgn * 0.03 * S, 0.11 * S, sat.z);
            satSpireA.rotation.set(sat.sgn * 0.14, sat.ry + 0.4, -sat.sgn * 0.28);
            animGroup.add(satSpireA);

            const satSpireB = makeMesh(
                `sat_crystal_sub_${sat.tag}`,
                makeCrystalPrismGeo(L.heroH * 0.28, 0.072 * S, 5, 1.08, 0.68, 0.94),
                matCrystalDeep
            );
            satSpireB.position.set(sat.x - sat.sgn * 0.11 * S, 0.10 * S, sat.z + 0.10 * S);
            satSpireB.rotation.set(0.32, sat.ry - 0.6, sat.sgn * 0.22);
            animGroup.add(satSpireB);

            const satVein = makeMesh(
                `sat_crystal_vein_${sat.tag}`,
                makeCrystalPrismGeo(0.22 * S, 0.044 * S, 5, 1.12, 0.65, 0.90),
                matCrystalCore
            );
            satVein.position.set(sat.x + sat.sgn * 0.12 * S, 0.12 * S, sat.z - 0.08 * S);
            satVein.rotation.set(-0.22, sat.ry, -sat.sgn * 0.36);
            animGroup.add(satVein);

            const satPin = makeMesh(
                `sat_brass_pin_${sat.tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.18 * S, 0.055 * S, 0.012 * S, 1, 2.4)),
                matBrass
            );
            satPin.position.set(sat.x - sat.sgn * 0.16 * S, 0.14 * S, sat.z - 0.10 * S);
            satPin.rotation.set(-0.18, sat.ry, sat.sgn * 0.24);
            animGroup.add(satPin);

            const satMoss = makeMesh(
                `sat_moss_${sat.tag}`,
                makeSmoothBlob(0.10 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.3, scaleY: 0.45, scaleZ: 1.1 }),
                matMoss
            );
            satMoss.position.set(sat.x - sat.sgn * 0.06 * S, 0.16 * S, sat.z + 0.16 * S);
            animGroup.add(satMoss);
        }
    }

    // 10. Modular snap sockets & VFX apex anchor
    addSocket('snap_left', animGroup, [-L.snapX, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small'], provides: 'prop_small' });
    addSocket('snap_right', animGroup, [L.snapX, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small'], provides: 'prop_small' });
    addSocket('vfx_apex', animGroup, [
        L.heroX - Math.sin(heroTiltZ) * L.heroH,
        heroBaseY + Math.cos(heroTiltZ) * Math.cos(heroTiltX) * L.heroH + 0.04 * S,
        L.heroZ + Math.sin(heroTiltX) * L.heroH
    ], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });

    // 11. Analytical physics colliders
    addAutoCollider(baseColliderTargets, { name: 'col_crystal_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(spireColliderTargets, { name: 'col_crystal_spires', type: 'capsule', parentNode: animGroup, layer: 'terrain' });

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