// Asset: lowpoly_crystal_geode | Pack: nature | OpenPoly3D V1.0 Recipe
// Faceted volcanic basalt geode with recessed agate rim, radiating hexagonal crystal cluster, pyrite flecks & optional cracked half.
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'lowpoly_crystal_geode',
    name: 'Lowpoly Crystal Geode',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['environment_scatter', 'bioluminescent_night', 'mineral_specimen'],
    sceneTags: ['geode', 'crystal', 'rock', 'mineral', 'nature', 'cave', 'lowpoly', 'amethyst'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'amethyst_cavern', options: ['amethyst_cavern', 'citrine_sun', 'emerald_vein', 'frost_quartz'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        crystalDensity: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasSplitHalf: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Amethyst Geode', values: { colorway: 'amethyst_cavern', accentColor: '', crystalDensity: 2, hasSplitHalf: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Small Frost Nod', values: { colorway: 'frost_quartz', accentColor: '', crystalDensity: 1, hasSplitHalf: false, nightMode: false, scale: 0.75 } },
        grand_max: { label: 'Grand Citrine Cluster', values: { colorway: 'citrine_sun', accentColor: '', crystalDensity: 3, hasSplitHalf: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Glowing Cavern Core', values: { colorway: 'amethyst_cavern', accentColor: '#00E5FF', crystalDensity: 3, hasSplitHalf: false, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Emerald Monolith', values: { colorway: 'emerald_vein', accentColor: '#38F2A6', crystalDensity: 2, hasSplitHalf: false, nightMode: false, scale: 1.1 } }
    },
    relatedAssets: ['lowpoly_crystal_spire_cluster', 'mossy_cavern_boulder', 'glowing_mushroom_patch', 'miner_ore_cart_prop'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeGroup, makeMat, makeMesh,
        makeRoundedBox, makeSmoothBlob, makeImplicitBlob, makeLatheProfile,
        makeFaceted, bakeConvexEdgeHighlight, registerStyleUpdater,
        registerMaterialEffect, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['amethyst_cavern', 'citrine_sun', 'emerald_vein', 'frost_quartz'], 'amethyst_cavern');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const crystalDensity = clampInt(options.crystalDensity, 1, 3, 2);
    const hasSplitHalf = options.hasSplitHalf !== undefined ? Boolean(options.hasSplitHalf) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.75, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, crystalDensity, hasSplitHalf, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        amethyst_cavern: {
            basalt: '#4B505C', agate: '#B8A8C9', crystal: '#8E44EC',
            crystalDeep: '#5C23B8', coreGlow: '#D966FF', moss: '#4C8B48', pyrite: '#D8A94A'
        },
        citrine_sun: {
            basalt: '#57504A', agate: '#DFC7A2', crystal: '#F09B24',
            crystalDeep: '#C46812', coreGlow: '#FFD24C', moss: '#6E8C3E', pyrite: '#E0B454'
        },
        emerald_vein: {
            basalt: '#465252', agate: '#A7C7B8', crystal: '#28B872',
            crystalDeep: '#157A4E', coreGlow: '#4CF5A8', moss: '#488844', pyrite: '#CFA44C'
        },
        frost_quartz: {
            basalt: '#566170', agate: '#CFE0EC', crystal: '#59C2F0',
            crystalDeep: '#2C86C4', coreGlow: '#8AEBFF', moss: '#5E8A74', pyrite: '#C5CED8'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.amethyst_cavern;
    const glowHex = resolveHex(accentColor, pal.coreGlow);

    const L = strictLayout({
        S,
        plinthW: 1.08 * S,
        plinthH: 0.11 * S,
        plinthD: 0.96 * S,
        shellW: 0.78 * S,
        shellH: 0.72 * S,
        shellD: 0.68 * S,
        rShell: 0.36 * S,
        shellCenterX: hasSplitHalf ? -0.09 * S : 0,
        shellCenterY: 0.36 * S,
        shellCenterZ: -0.05 * S,
        cavityY: 0.37 * S,
        cavityZ: 0.08 * S,
        heroCrystalH: 0.34 * S,
        splitX: 0.38 * S,
        splitY: 0.16 * S,
        splitZ: 0.24 * S
    });

    const matBasalt = makeMat('mat_geode_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.90, metalness: 0.02,
        microKind: 'stone', weathering: 'subtle', aoBottom: 0.56, aoTop: 1.0
    });
    const matAgate = makeMat('mat_geode_agate', 'secondary_trim', {
        color: pal.agate, roughness: 0.60, metalness: 0.05,
        microKind: 'stone', aoBottom: 0.72, aoTop: 1.0
    });
    const matCrystal = makeMat('mat_geode_crystal', 'primary_surface', {
        color: pal.crystal, roughness: 0.14, metalness: 0.20, hdrMetalness: 0.38,
        clearcoat: 0.85, clearcoatRoughness: 0.10,
        emissive: pal.crystalDeep, emissiveIntensity: nightMode ? 0.32 : 0.06,
        dayEmissive: pal.crystalDeep, dayEmissiveIntensity: 0.06,
        nightEmissive: pal.crystalDeep, nightEmissiveIntensity: 0.32
    });
    const matCrystalDeep = makeMat('mat_geode_crystal_deep', 'glass_clear', {
        color: pal.crystalDeep, roughness: 0.12, metalness: 0.24, hdrMetalness: 0.42,
        clearcoat: 0.90, clearcoatRoughness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.48 : 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.48, nightUseAccent: true
    });
    const matCoreGlow = makeMat('mat_geode_core_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.26,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matMoss = makeMat('mat_geode_moss', 'cloth_accent', {
        color: pal.moss, roughness: 0.86, metalness: 0.02, aoBottom: 0.58, aoTop: 1.0
    });
    const matPyrite = makeMat('mat_geode_pyrite', 'metal_hardware', {
        color: pal.pyrite, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });

    registerMaterialEffect(matCoreGlow, {
        pulseHz: 0.45,
        pulseAmpRange: nightMode ? [1.25, 1.75] : [0.20, 0.34]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.amethyst_cavern;
        const g = rHex(applied.accentColor, p.coreGlow);
        if (matByName.mat_geode_basalt) matByName.mat_geode_basalt.color.set(p.basalt);
        if (matByName.mat_geode_agate) matByName.mat_geode_agate.color.set(p.agate);
        if (matByName.mat_geode_moss) matByName.mat_geode_moss.color.set(p.moss);
        if (matByName.mat_geode_pyrite) matByName.mat_geode_pyrite.color.set(p.pyrite);
        if (matByName.mat_geode_crystal) {
            matByName.mat_geode_crystal.color.set(p.crystal);
            setDayEmissive(matByName.mat_geode_crystal, p.crystalDeep, 0.06);
            setNightEmissive(matByName.mat_geode_crystal, p.crystalDeep, 0.32);
        }
        if (matByName.mat_geode_crystal_deep) {
            matByName.mat_geode_crystal_deep.color.set(p.crystalDeep);
            setDayEmissive(matByName.mat_geode_crystal_deep, g, 0.08);
            setNightEmissive(matByName.mat_geode_crystal_deep, g, 0.48);
        }
        if (matByName.mat_geode_core_glow) {
            matByName.mat_geode_core_glow.color.set(g);
            setDayEmissive(matByName.mat_geode_core_glow, g, 0.26);
            setNightEmissive(matByName.mat_geode_core_glow, g, 1.55);
        }
    });

    const makeCrystalPrismGeo = (height, rBase, tipRatio = 0.28, sides = 6) => {
        const yShoulder = height * (1 - tipRatio);
        const rMid = rBase * 0.92;
        const rNeck = rBase * 0.84;
        const pairs = [
            [0, 0],
            [rBase * 0.78, 0],
            [rBase, height * 0.14],
            [rMid, yShoulder * 0.62],
            [rNeck, yShoulder],
            [rNeck * 0.32, height * 0.92],
            [0, height]
        ];
        const raw = makeLatheProfile(pairs, sides);
        return bakeConvexEdgeHighlight(makeFaceted(raw), 0.18, 0.25);
    };

    const mainClusterGroup = makeGroup('geode_main_cluster');
    animGroup.add(mainClusterGroup);

    // 1. Grounded Chiseled Bedrock Plinth (keeps base rock bottom at y >= 0)
    const plinthRaw = makeImplicitBlob([
        { op: 'add', pos: [L.shellCenterX, 0.06 * S, -0.02 * S], rx: 0.44 * S, ry: 0.07 * S, rz: 0.38 * S },
        { op: 'add', pos: [L.shellCenterX - 0.18 * S, 0.07 * S, -0.14 * S], rx: 0.26 * S, ry: 0.08 * S, rz: 0.24 * S },
        { op: 'add', pos: [L.shellCenterX + 0.20 * S, 0.06 * S, 0.12 * S], rx: 0.24 * S, ry: 0.065 * S, rz: 0.22 * S }
    ], { resolution: 16, blend: 0.08 * S, noiseAmp: 0.015 * S, noiseFreq: 3.2, seed: 101 });
    const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(plinthRaw), 0.12, 0.3);
    const bedrockBase = markNamedPart(makeMesh('geode_bedrock_base', plinthGeo, matBasalt));
    bedrockBase.position.set(0, 0.02 * S, 0);
    mainClusterGroup.add(bedrockBase);

    // 2. Primary Cracked-Open Hollow Basalt Geode Shell (Implicit CSG cavity facing +Z/+Y)
    const cx = L.shellCenterX;
    const cy = L.shellCenterY;
    const cz = L.shellCenterZ;
    const shellRaw = makeImplicitBlob([
        { op: 'add', pos: [cx, cy, cz], rx: 0.38 * S, ry: 0.35 * S, rz: 0.33 * S },
        { op: 'add', pos: [cx - 0.12 * S, cy + 0.09 * S, cz - 0.08 * S], rx: 0.26 * S, ry: 0.28 * S, rz: 0.24 * S },
        { op: 'add', pos: [cx + 0.14 * S, cy - 0.05 * S, cz - 0.07 * S], rx: 0.25 * S, ry: 0.24 * S, rz: 0.23 * S },
        { op: 'add', pos: [cx, cy - 0.18 * S, cz + 0.04 * S], rx: 0.33 * S, ry: 0.18 * S, rz: 0.28 * S },
        { op: 'add', pos: [cx - 0.04 * S, cy + 0.22 * S, cz - 0.10 * S], rx: 0.21 * S, ry: 0.19 * S, rz: 0.20 * S },
        // Carved cavernous front-top opening
        { op: 'sub', pos: [cx + 0.02 * S, cy + 0.07 * S, cz + 0.22 * S], rx: 0.26 * S, ry: 0.24 * S, rz: 0.25 * S },
        { op: 'sub', pos: [cx + 0.01 * S, cy + 0.15 * S, cz + 0.14 * S], rx: 0.21 * S, ry: 0.18 * S, rz: 0.19 * S }
    ], { resolution: 22, blend: 0.07 * S, noiseAmp: 0.024 * S, noiseFreq: 3.4, seed: 204 });
    const shellGeo = bakeConvexEdgeHighlight(makeFaceted(shellRaw), 0.15, 0.28);
    const shellMesh = markNamedPart(makeMesh('geode_basalt_shell', shellGeo, matBasalt));
    mainClusterGroup.add(shellMesh);

    // 3. Banded Agate Rind & Inner Druzy Bed
    const bedRaw = makeSmoothBlob(0.21 * S, { wSeg: 10, hSeg: 7, amp: 0.08, scaleX: 1.15, scaleY: 0.72, scaleZ: 0.92, seed: 307 });
    const bedGeo = bakeConvexEdgeHighlight(makeFaceted(bedRaw), 0.14, 0.3);
    const druzyBed = markNamedPart(makeMesh('geode_agate_cavity_bed', bedGeo, matAgate));
    druzyBed.position.set(cx + 0.01 * S, cy - 0.04 * S, cz + 0.07 * S);
    druzyBed.rotation.set(0.32, -0.08, 0.05);
    mainClusterGroup.add(druzyBed);

    const rimCount = 10;
    for (let i = 0; i < rimCount; i++) {
        const ang = (i / rimCount) * Math.PI * 2 + 0.15;
        const rx = 0.245 * S * (0.94 + 0.12 * rand());
        const ry = 0.225 * S * (0.92 + 0.14 * rand());
        const px = cx + 0.01 * S + Math.cos(ang) * rx;
        const py = cy + 0.05 * S + Math.sin(ang) * ry;
        const pz = cz + 0.14 * S - Math.abs(Math.sin(ang)) * 0.045 * S + (Math.sin(ang) < 0 ? 0.05 * S : -0.02 * S);
        const rChunk = (0.058 + 0.020 * rand()) * S;
        const chunkRaw = makeSmoothBlob(rChunk, { wSeg: 7, hSeg: 5, amp: 0.14, scaleX: 1.25, scaleY: 0.85, scaleZ: 0.90, seed: 400 + i });
        const chunkGeo = bakeConvexEdgeHighlight(makeFaceted(chunkRaw), 0.14, 0.3);
        const chunk = makeMesh(`geode_agate_rim_${i + 1}`, chunkGeo, matAgate);
        chunk.position.set(px, Math.max(0.11 * S, py), pz);
        chunk.rotation.set((rand() - 0.5) * 0.5, ang * 0.4, ang + Math.PI * 0.5);
        mainClusterGroup.add(chunk);
    }

    // 4. Radiating Hexagonal Crystal Cluster (Big -> Medium -> Small Druzy)
    const cavityOrigin = [cx + 0.01 * S, cy - 0.03 * S, cz + 0.08 * S];

    // Hero Core Crystal Spire (emissive heart + deep translucent twin)
    const heroSpireGeo = makeCrystalPrismGeo(L.heroCrystalH, 0.068 * S, 0.28, 6);
    const heroSpire = markNamedPart(makeMesh('crystal_hero_spire', heroSpireGeo, matCrystal));
    heroSpire.position.set(cavityOrigin[0] - 0.02 * S, cavityOrigin[1] - 0.03 * S, cavityOrigin[2] - 0.02 * S);
    heroSpire.rotation.set(0.46, 0.18, -0.14);
    mainClusterGroup.add(heroSpire);

    const heartCoreGeo = makeCrystalPrismGeo(L.heroCrystalH * 0.72, 0.048 * S, 0.32, 6);
    const heartCore = markNamedPart(makeMesh('crystal_heart_core', heartCoreGeo, matCoreGlow));
    heartCore.position.set(cavityOrigin[0] + 0.035 * S, cavityOrigin[1] - 0.02 * S, cavityOrigin[2] + 0.01 * S);
    heartCore.rotation.set(0.62, -0.24, 0.22);
    mainClusterGroup.add(heartCore);

    // Medium Companion Prisms (explicit non-overlapping fan angles)
    const medSpecs = [
        { dx: -0.105, dy: 0.02, dz: 0.00, h: 0.24, r: 0.050, rx: 0.48, ry: 0.35, rz: 0.46, deep: true },
        { dx: 0.105, dy: 0.01, dz: 0.01, h: 0.22, r: 0.046, rx: 0.56, ry: -0.32, rz: -0.44, deep: false },
        { dx: -0.055, dy: 0.10, dz: -0.04, h: 0.25, r: 0.048, rx: 0.24, ry: 0.15, rz: 0.22, deep: false },
        { dx: 0.065, dy: 0.09, dz: -0.03, h: 0.21, r: 0.044, rx: 0.32, ry: -0.20, rz: -0.28, deep: true },
        { dx: -0.015, dy: -0.06, dz: 0.05, h: 0.19, r: 0.042, rx: 0.88, ry: 0.08, rz: 0.10, deep: false }
    ];
    const medCount = crystalDensity === 1 ? 3 : (crystalDensity === 2 ? 4 : 5);
    for (let i = 0; i < medCount; i++) {
        const sp = medSpecs[i];
        const geo = makeCrystalPrismGeo(sp.h * S, sp.r * S, 0.30, 6);
        const mesh = makeMesh(`crystal_medium_${i + 1}`, geo, sp.deep ? matCrystalDeep : matCrystal);
        mesh.position.set(
            cavityOrigin[0] + sp.dx * S,
            cavityOrigin[1] + sp.dy * S,
            cavityOrigin[2] + sp.dz * S
        );
        mesh.rotation.set(sp.rx, sp.ry, sp.rz);
        mainClusterGroup.add(mesh);
    }

    // Small Druzy Crystal Ring lining the inner walls
    const druzyCount = crystalDensity === 1 ? 5 : (crystalDensity === 2 ? 9 : 13);
    for (let i = 0; i < druzyCount; i++) {
        const ang = (i / druzyCount) * Math.PI * 2 + 0.3;
        const rRing = (0.135 + 0.035 * rand()) * S;
        const px = cavityOrigin[0] + Math.cos(ang) * rRing;
        const py = cavityOrigin[1] + 0.03 * S + Math.sin(ang) * rRing * 0.88;
        const pz = cavityOrigin[2] + 0.025 * S - Math.abs(Math.cos(ang)) * 0.02 * S;
        const hPoint = (0.095 + 0.065 * rand()) * S;
        const rPoint = (0.022 + 0.012 * rand()) * S;
        const geo = makeCrystalPrismGeo(hPoint, rPoint, 0.34, 6);
        const matPick = (i % 5 === 0) ? matCoreGlow : (i % 2 === 0 ? matCrystal : matCrystalDeep);
        const pt = makeMesh(`crystal_druzy_${i + 1}`, geo, matPick);
        pt.position.set(px, Math.max(0.14 * S, py), pz);
        pt.rotation.set(0.68 - Math.sin(ang) * 0.32, -Math.cos(ang) * 0.25, -Math.cos(ang) * 0.58);
        mainClusterGroup.add(pt);
    }

    // 5. Back-3/4 Polish: Basalt Buttress Ridge & Emerging Crystal Fissure Vein
    const backButtressRaw = makeSmoothBlob(0.18 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.1, scaleY: 1.35, scaleZ: 0.85, seed: 512 });
    const backButtressGeo = bakeConvexEdgeHighlight(makeFaceted(backButtressRaw), 0.14, 0.3);
    const backButtress = makeMesh('geode_back_buttress', backButtressGeo, matBasalt);
    backButtress.position.set(cx + 0.15 * S, 0.24 * S, cz - 0.26 * S);
    backButtress.rotation.set(-0.18, 0.42, -0.15);
    mainClusterGroup.add(backButtress);

    const fissureSpecs = [
        { pos: [cx - 0.14 * S, cy + 0.08 * S, cz - 0.26 * S], h: 0.13 * S, r: 0.028 * S, rot: [-1.15, -0.35, 0.45], glow: true },
        { pos: [cx - 0.18 * S, cy + 0.02 * S, cz - 0.24 * S], h: 0.095 * S, r: 0.022 * S, rot: [-1.30, -0.55, 0.62], glow: false },
        { pos: [cx - 0.09 * S, cy + 0.15 * S, cz - 0.25 * S], h: 0.085 * S, r: 0.020 * S, rot: [-0.95, -0.18, 0.24], glow: false }
    ];
    for (let i = 0; i < fissureSpecs.length; i++) {
        const fs = fissureSpecs[i];
        const fGeo = makeCrystalPrismGeo(fs.h, fs.r, 0.32, 6);
        const fMesh = makeMesh(`geode_back_fissure_${i + 1}`, fGeo, fs.glow ? matCoreGlow : matCrystalDeep);
        fMesh.position.set(fs.pos[0], fs.pos[1], fs.pos[2]);
        fMesh.rotation.set(fs.rot[0], fs.rot[1], fs.rot[2]);
        mainClusterGroup.add(fMesh);
    }

    // 6. Tertiary Storytelling: Metallic Pyrite Cubic Flecks & Low-Poly Moss Cushions
    const pyriteCoords = [
        [cx - 0.29 * S, 0.22 * S, cz + 0.08 * S, 0.048 * S],
        [cx - 0.25 * S, 0.16 * S, cz + 0.15 * S, 0.036 * S],
        [cx + 0.26 * S, 0.20 * S, cz - 0.10 * S, 0.044 * S],
        [cx + 0.10 * S, 0.58 * S, cz - 0.14 * S, 0.038 * S]
    ];
    for (let i = 0; i < pyriteCoords.length; i++) {
        const [px, py, pz, ps] = pyriteCoords[i];
        const pGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(ps, ps, ps, ps * 0.12, 1, 2.2)), 0.16, 0.25);
        const pyrite = makeMesh(`geode_pyrite_cube_${i + 1}`, pGeo, matPyrite);
        pyrite.position.set(px, py, pz);
        pyrite.rotation.set(0.35 + i * 0.4, 0.52 + i * 0.6, 0.28 * i);
        mainClusterGroup.add(pyrite);
    }

    const mossSpecs = [
        { pos: [cx - 0.28 * S, 0.09 * S, cz + 0.20 * S], r: 0.095 * S, sx: 1.35, sy: 0.58, sz: 1.05 },
        { pos: [cx + 0.22 * S, 0.08 * S, cz - 0.24 * S], r: 0.088 * S, sx: 1.25, sy: 0.54, sz: 1.15 },
        { pos: [cx - 0.16 * S, 0.54 * S, cz - 0.16 * S], r: 0.072 * S, sx: 1.30, sy: 0.50, sz: 1.00 }
    ];
    for (let i = 0; i < mossSpecs.length; i++) {
        const ms = mossSpecs[i];
        const mGeo = makeSmoothBlob(ms.r, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: ms.sx, scaleY: ms.sy, scaleZ: ms.sz, seed: 620 + i });
        const moss = makeMesh(`geode_moss_tuft_${i + 1}`, mGeo, matMoss);
        moss.position.set(ms.pos[0], ms.pos[1], ms.pos[2]);
        moss.rotation.set(0, i * 1.1, 0);
        mainClusterGroup.add(moss);
    }

    // 7. Optional Cracked-Off Companion Geode Half (Asymmetric Diorama Storytelling)
    let splitGroup = null;
    if (hasSplitHalf) {
        splitGroup = makeGroup('geode_split_half_group');
        splitGroup.position.set(L.splitX, 0, L.splitZ);
        splitGroup.rotation.y = -0.58;
        animGroup.add(splitGroup);

        const halfRaw = makeImplicitBlob([
            { op: 'add', pos: [0, 0.12 * S, 0], rx: 0.22 * S, ry: 0.13 * S, rz: 0.19 * S },
            { op: 'add', pos: [0.06 * S, 0.10 * S, -0.04 * S], rx: 0.15 * S, ry: 0.11 * S, rz: 0.14 * S },
            { op: 'sub', pos: [-0.02 * S, 0.21 * S, 0.03 * S], rx: 0.16 * S, ry: 0.11 * S, rz: 0.14 * S }
        ], { resolution: 18, blend: 0.05 * S, noiseAmp: 0.016 * S, noiseFreq: 3.6, seed: 740 });
        const halfGeo = bakeConvexEdgeHighlight(makeFaceted(halfRaw), 0.14, 0.28);
        const halfShell = markNamedPart(makeMesh('geode_split_half_shell', halfGeo, matBasalt));
        splitGroup.add(halfShell);

        const halfBedGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.115 * S, { wSeg: 8, hSeg: 5, amp: 0.10, scaleX: 1.25, scaleY: 0.52, scaleZ: 1.05, seed: 755 })), 0.12, 0.3);
        const halfBed = makeMesh('geode_split_half_agate', halfBedGeo, matAgate);
        halfBed.position.set(-0.01 * S, 0.115 * S, 0.01 * S);
        splitGroup.add(halfBed);

        const splitCrystals = [
            { pos: [-0.02 * S, 0.11 * S, 0.00], h: 0.15 * S, r: 0.032 * S, rot: [0.22, 0.2, 0.18], mat: matCrystal },
            { pos: [0.045 * S, 0.105 * S, -0.02 * S], h: 0.115 * S, r: 0.025 * S, rot: [0.16, -0.4, -0.35], mat: matCrystalDeep },
            { pos: [-0.065 * S, 0.105 * S, 0.03 * S], h: 0.095 * S, r: 0.022 * S, rot: [0.35, 0.4, 0.42], mat: matCoreGlow },
            { pos: [0.015 * S, 0.105 * S, 0.055 * S], h: 0.085 * S, r: 0.020 * S, rot: [0.58, 0.1, -0.12], mat: matCrystal }
        ];
        for (let i = 0; i < splitCrystals.length; i++) {
            const sc = splitCrystals[i];
            const sGeo = makeCrystalPrismGeo(sc.h, sc.r, 0.32, 6);
            const sMesh = makeMesh(`geode_split_crystal_${i + 1}`, sGeo, sc.mat);
            sMesh.position.set(sc.pos[0], sc.pos[1], sc.pos[2]);
            sMesh.rotation.set(sc.rot[0], sc.rot[1], sc.rot[2]);
            splitGroup.add(sMesh);
        }

        // Grounded loose crystal shard + pebble bridge between halves
        const looseShardGeo = makeCrystalPrismGeo(0.11 * S, 0.024 * S, 0.30, 6);
        const looseShard = makeMesh('geode_loose_shard', looseShardGeo, matCrystal);
        looseShard.position.set(-0.22 * S, 0.026 * S, 0.12 * S);
        looseShard.rotation.set(1.38, 0.45, -0.52);
        splitGroup.add(looseShard);
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('top_stack', animGroup, [cx, L.shellH + 0.02 * S, cz], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(mainClusterGroup, { name: 'col_geode_main', type: 'box', parentNode: animGroup, layer: 'terrain' });
    if (splitGroup) {
        addAutoCollider(splitGroup, { name: 'col_geode_split_half', type: 'box', parentNode: animGroup, layer: 'terrain' });
    }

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