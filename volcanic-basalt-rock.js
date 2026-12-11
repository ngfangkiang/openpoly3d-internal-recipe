// Asset: volcanic_basalt_rock | Pack: volcanic_lava | OpenPoly3D V1.0 Recipe
// Sculpted volcanic basalt column cluster with porous caldera base, magma fissures, and obsidian shards.
// Archetype: #15 nature_structure (biome_rock_scatter) | Rig: static_diorama

export const meta = {
    id: 'volcanic_basalt_rock',
    name: 'Volcanic Basalt Rock',
    pack: 'volcanic_lava',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['terrain_scatter', 'cover_rock', 'emissive_fissures', 'equippable_sockets'],
    sceneTags: ['rock', 'basalt', 'volcanic', 'lava', 'obsidian', 'biome', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_magma', options: ['obsidian_magma', 'ash_ember', 'sulfuric_caldera'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        columnHeight: { type: 'number', group: 'proportion', default: 1.35, min: 0.95, max: 1.85, step: 0.15 },
        columnCount: { type: 'number', group: 'structure', default: 7, min: 5, max: 9, step: 2 },
        hasObsidianAndVents: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Magma Spire', values: { colorway: 'obsidian_magma', accentColor: '', columnHeight: 1.35, columnCount: 7, hasObsidianAndVents: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Low Ash Outcrop', values: { colorway: 'ash_ember', accentColor: '', columnHeight: 0.95, columnCount: 5, hasObsidianAndVents: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Towering Basalt Organ', values: { colorway: 'obsidian_magma', accentColor: '', columnHeight: 1.85, columnCount: 9, hasObsidianAndVents: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Molten Caldera Glow', values: { colorway: 'sulfuric_caldera', accentColor: '#FF5511', columnHeight: 1.50, columnCount: 7, hasObsidianAndVents: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Broad Bare Columns', values: { colorway: 'ash_ember', accentColor: '#FF9E2C', columnHeight: 1.20, columnCount: 9, hasObsidianAndVents: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['volcanic_lava_geyser', 'obsidian_crystal_cluster', 'magma_stone_bridge', 'charred_ash_tree'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeRoundedBox,
        makeBeveledExtrude, makeLatheProfile, makeSmoothBlob, makeImplicitBlob,
        makeTaperedTube, makeDiamondBlade, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_magma', 'ash_ember', 'sulfuric_caldera'], 'obsidian_magma');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const columnHeight = clamp(options.columnHeight, 0.95, 1.85, 1.35);
    const columnCount = clampInt(options.columnCount, 5, 9, 7);
    const hasObsidianAndVents = options.hasObsidianAndVents !== undefined ? Boolean(options.hasObsidianAndVents) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, columnHeight, columnCount, hasObsidianAndVents, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_magma: { basalt: '#313640', crust: '#464C58', obsidian: '#1A1F29', sulfur: '#C9B349', glow: '#FF6A1A' },
        ash_ember: { basalt: '#4B505B', crust: '#676C77', obsidian: '#252932', sulfur: '#D4C36A', glow: '#FF3E24' },
        sulfuric_caldera: { basalt: '#2F3A44', crust: '#49565C', obsidian: '#1A232B', sulfur: '#E2C83B', glow: '#FFAA22' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_magma;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rBase: 1.08 * S,
        plinthH: 0.14 * S,
        moundH: 0.36 * S,
        colH: columnHeight * S,
        colBaseY: 0.08 * S,
        rColHero: 0.25 * S,
        heroX: -0.14 * S,
        heroZ: -0.06 * S,
        poolX: 0.38 * S,
        poolY: 0.23 * S,
        poolZ: 0.34 * S,
        rPool: 0.24 * S,
        columnCount,
        hasObsidianAndVents
    });

    const matBasalt = makeMat('mat_basalt_primary', 'stone_mineral', {
        color: pal.basalt, roughness: 0.90, metalness: 0.03,
        microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle',
        aoBottom: 0.50, aoTop: 1.04
    });
    const matCrust = makeMat('mat_basalt_crust', 'primary_surface', {
        color: pal.crust, roughness: 0.87, metalness: 0.02,
        microKind: 'stone', aoBottom: 0.46, aoTop: 1.02
    });
    const matSulfur = makeMat('mat_sulfur_deposit', 'secondary_trim', {
        color: pal.sulfur, roughness: 0.72, metalness: 0.04,
        microKind: 'stone', aoBottom: 0.56, aoTop: 1.04
    });
    const matObsidian = makeMat('mat_obsidian_glass', 'glass_clear', {
        color: pal.obsidian, roughness: 0.14, metalness: 0.26,
        hdrMetalness: 0.42, hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.10,
        surfaceFinish: 'glossy', aoBottom: 0.62, aoTop: 1.08
    });
    const matMagma = makeMat('mat_magma_core', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.80 : 0.48,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.48,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.80,
        nightUseAccent: true
    });
    registerMaterialEffect(matMagma, { pulseHz: 0.45, pulseAmpRange: [0.78, 1.22] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_magma;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_basalt_primary) matByName.mat_basalt_primary.color.set(p.basalt);
        if (matByName.mat_basalt_crust) matByName.mat_basalt_crust.color.set(p.crust);
        if (matByName.mat_sulfur_deposit) matByName.mat_sulfur_deposit.color.set(p.sulfur);
        if (matByName.mat_obsidian_glass) matByName.mat_obsidian_glass.color.set(p.obsidian);
        if (matByName.mat_magma_core) {
            matByName.mat_magma_core.color.set(g);
            setDayEmissive(matByName.mat_magma_core, g, 0.48);
            setNightEmissive(matByName.mat_magma_core, g, 1.80);
        }
    });

    const makePolygonPts = (sides, radius, jitter = 0) => {
        const pts = [];
        for (let i = 0; i < sides; i++) {
            const ang = (i / sides) * Math.PI * 2 + Math.PI / sides;
            const r = radius * (1 + (jitter > 0 ? (rand() - 0.5) * jitter : 0));
            pts.push([Math.cos(ang) * r, Math.sin(ang) * r]);
        }
        return pts;
    };

    const baseGroup = [];
    const spireGroup = [];

    // 1. Primary Base: Stepped Bedrock Plinth + Porous Implicit Caldera Mound
    const plinthPts = makePolygonPts(9, L.rBase, 0.14);
    const plinthGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(plinthPts, L.plinthH, 0.028 * S, { axis: 'y', cornerRadius: 0.09 * S, bevelSegments: 2 }),
        0.10
    );
    const plinthMesh = markNamedPart(makeMesh('basalt_bedrock_plinth', plinthGeo, matCrust));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);
    baseGroup.push(plinthMesh);

    const moundRaw = makeImplicitBlob([
        { op: 'add', pos: [0, 0.18 * S, 0], r: 0.62 * S },
        { op: 'add', pos: [-0.36 * S, 0.17 * S, -0.22 * S], r: 0.46 * S },
        { op: 'add', pos: [0.38 * S, 0.16 * S, 0.24 * S], r: 0.44 * S },
        { op: 'add', pos: [0.28 * S, 0.16 * S, -0.34 * S], r: 0.40 * S },
        { op: 'add', pos: [-0.34 * S, 0.15 * S, 0.34 * S], r: 0.38 * S },
        { op: 'sub', pos: [L.poolX, 0.36 * S, L.poolZ], r: 0.22 * S },
        { op: 'sub', pos: [-0.46 * S, 0.34 * S, 0.26 * S], r: 0.16 * S }
    ], { resolution: 20, blend: 0.14 * S, noiseAmp: 0.025 * S, noiseFreq: 3.2, creaseAO: 0.22, seed: 41 });
    moundRaw.scale(1.06, 0.62, 1.04);
    moundRaw.computeBoundingBox();
    if (moundRaw.boundingBox) {
        moundRaw.translate(0, 0.02 * S - moundRaw.boundingBox.min.y, 0);
    }
    const moundGeo = bakeConvexEdgeHighlight(makeFaceted(moundRaw, true), 0.12);
    const moundMesh = markNamedPart(makeMesh('volcanic_caldera_mound', moundGeo, matCrust));
    animGroup.add(moundMesh);
    baseGroup.push(moundMesh);

    // 2. Primary/Secondary Mass: Hexagonal Basalt Organ Columns
    const colSpecs = [
        { name: 'basalt_col_hero', x: L.heroX, z: L.heroZ, r: L.rColHero, hFrac: 1.00, rx: -0.025, rz: 0.042, ry: 0.15, cap: true },
        { name: 'basalt_col_north', x: -0.04 * S, z: -0.44 * S, r: 0.21 * S, hFrac: 0.76, rx: -0.048, rz: -0.018, ry: 0.42, cap: true },
        { name: 'basalt_col_east', x: 0.24 * S, z: -0.14 * S, r: 0.20 * S, hFrac: 0.66, rx: 0.022, rz: -0.052, ry: 0.68, cap: true },
        { name: 'basalt_col_west', x: -0.48 * S, z: 0.06 * S, r: 0.19 * S, hFrac: 0.56, rx: 0.032, rz: 0.060, ry: 0.24, cap: false },
        { name: 'basalt_col_front', x: -0.08 * S, z: 0.34 * S, r: 0.18 * S, hFrac: 0.44, rx: 0.050, rz: 0.015, ry: 0.52, cap: false },
        { name: 'basalt_col_rear_l', x: 0.34 * S, z: -0.46 * S, r: 0.17 * S, hFrac: 0.48, rx: -0.042, rz: -0.045, ry: 0.10, cap: false },
        { name: 'basalt_col_rear_r', x: -0.42 * S, z: -0.36 * S, r: 0.18 * S, hFrac: 0.38, rx: -0.038, rz: 0.052, ry: 0.31, cap: false },
        { name: 'basalt_col_step_fl', x: -0.44 * S, z: 0.42 * S, r: 0.16 * S, hFrac: 0.28, rx: 0.036, rz: 0.044, ry: 0.48, cap: false },
        { name: 'basalt_col_step_br', x: 0.56 * S, z: -0.18 * S, r: 0.16 * S, hFrac: 0.32, rx: -0.020, rz: -0.055, ry: 0.20, cap: false }
    ];

    let heroColMesh = null;
    for (let i = 0; i < L.columnCount; i++) {
        const sp = colSpecs[i];
        const colH = Math.max(0.32 * S, L.colH * sp.hFrac);
        const hexPts = makePolygonPts(6, sp.r, 0.05);
        const colGeo = bakeConvexEdgeHighlight(
            makeBeveledExtrude(hexPts, colH, 0.022 * S, { axis: 'y', cornerRadius: 0.028 * S, bevelSegments: 2 }),
            0.14
        );
        const colMesh = markNamedPart(makeMesh(sp.name, colGeo, matBasalt));
        colMesh.position.set(sp.x, L.colBaseY + colH * 0.5, sp.z);
        colMesh.rotation.set(sp.rx, sp.ry, sp.rz);
        animGroup.add(colMesh);
        if (i === 0) heroColMesh = colMesh;
        if (i < 3) spireGroup.push(colMesh);
        else baseGroup.push(colMesh);

        if (sp.cap) {
            const capH = 0.07 * S;
            const capPts = makePolygonPts(6, sp.r * 0.82, 0.06);
            const capGeo = bakeConvexEdgeHighlight(
                makeBeveledExtrude(capPts, capH, 0.014 * S, { axis: 'y', cornerRadius: 0.020 * S, bevelSegments: 2 }),
                0.12
            );
            const capMesh = makeMesh(`${sp.name}_cap`, capGeo, matCrust);
            capMesh.position.set(sp.x + sp.rz * colH * 0.46, L.colBaseY + colH + capH * 0.34, sp.z - sp.rx * colH * 0.46);
            capMesh.rotation.set(sp.rx * 1.1, sp.ry + 0.18, sp.rz * 1.1);
            animGroup.add(capMesh);
        }
    }

    // 3. Magma Fissure Veins & Recessed Caldera Pool (Localized <= 10% Surface Area)
    const fissureGeoA = makeTaperedTube([
        [-0.30 * S, 0.21 * S, 0.48 * S],
        [-0.12 * S, 0.26 * S, 0.18 * S],
        [0.08 * S, 0.25 * S, 0.14 * S],
        [L.poolX - 0.12 * S, L.poolY + 0.01 * S, L.poolZ - 0.06 * S]
    ], [0.022 * S, 0.036 * S, 0.032 * S, 0.028 * S], 14, 7, { profile: 'ribbon', aspect: 0.48, normalHint: [0, 1, 0] });
    const fissureA = markNamedPart(makeMesh('magma_fissure_front', fissureGeoA, matMagma, false));
    animGroup.add(fissureA);

    const fissureGeoB = makeTaperedTube([
        [0.10 * S, 0.24 * S, -0.18 * S],
        [0.02 * S, 0.23 * S, -0.42 * S],
        [-0.22 * S, 0.19 * S, -0.58 * S]
    ], [0.024 * S, 0.030 * S, 0.018 * S], 10, 6, { profile: 'ribbon', aspect: 0.45, normalHint: [0, 1, 0] });
    const fissureB = makeMesh('magma_fissure_back', fissureGeoB, matMagma, false);
    animGroup.add(fissureB);

    const rimProfile = [
        [0, 0], [L.rPool * 1.24, 0], [L.rPool * 1.30, 0.06 * S],
        [L.rPool * 1.08, 0.11 * S], [L.rPool * 0.86, 0.09 * S],
        [L.rPool * 0.82, 0.03 * S], [0, 0.03 * S]
    ];
    const poolRimGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(rimProfile, 12), true), 0.10);
    const poolRim = markNamedPart(makeMesh('caldera_lava_pool_rim', poolRimGeo, matBasalt));
    poolRim.position.set(L.poolX, L.poolY - 0.04 * S, L.poolZ);
    animGroup.add(poolRim);

    const poolLavaGeo = makeSmoothBlob(L.rPool * 0.86, { wSeg: 12, hSeg: 8, amp: 0.05, scaleX: 1.0, scaleY: 0.20, scaleZ: 0.96, seed: 19 });
    const poolLava = markNamedPart(makeMesh('caldera_lava_pool_core', poolLavaGeo, matMagma, false));
    poolLava.position.set(L.poolX, L.poolY + 0.025 * S, L.poolZ);
    animGroup.add(poolLava);

    // 4. Sculpted Volcanic Rune Tablet & 512px Engraved Geological Glyph Decal
    const tabletGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.30 * S, 0.08 * S, 0.016 * S, 2, 2.45), 0.10);
    const tabletMesh = markNamedPart(makeMesh('basalt_rune_tablet', tabletGeo, matBasalt));
    tabletMesh.position.set(L.heroX + 0.02 * S, L.colBaseY + L.colH * 0.56, L.heroZ + L.rColHero * 0.88);
    tabletMesh.rotation.set(-0.04, 0.14, 0.02);
    animGroup.add(tabletMesh);

    const runeDecalMat = makeCanvasDecal('mat_volcanic_rune_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.fillStyle = glowHex;
        ctx2d.lineWidth = w * 0.038;
        ctx2d.lineCap = 'round';
        ctx2d.lineJoin = 'round';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.50, h * 0.14);
        ctx2d.lineTo(w * 0.80, h * 0.68);
        ctx2d.lineTo(w * 0.20, h * 0.68);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.50, h * 0.30);
        ctx2d.lineTo(w * 0.50, h * 0.84);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.arc(w * 0.50, h * 0.50, w * 0.09, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#E2C83B';
        ctx2d.lineWidth = w * 0.022;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.28, h * 0.80);
        ctx2d.lineTo(w * 0.72, h * 0.80);
        ctx2d.stroke();
    }, {
        width: 512, height: 512, roughness: 0.28, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    mountSurfaceDecal('basalt_rune_glyph', tabletMesh, runeDecalMat, [0.18 * S, 0.22 * S], {
        face: '+z', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
    });

    // 5. Tertiary Asymmetric Details: Glossy Obsidian Shards & Sulfur Fumarole Vents
    if (L.hasObsidianAndVents) {
        const shardSpecs = [
            { name: 'obsidian_shard_hero', x: 0.56 * S, y: 0.15 * S, z: 0.12 * S, len: 0.52 * S, w: 0.11 * S, rx: 0.18, ry: 0.40, rz: -0.44 },
            { name: 'obsidian_shard_side', x: 0.66 * S, y: 0.13 * S, z: 0.28 * S, len: 0.36 * S, w: 0.085 * S, rx: 0.32, ry: 0.85, rz: -0.58 },
            { name: 'obsidian_shard_back', x: 0.44 * S, y: 0.16 * S, z: -0.26 * S, len: 0.40 * S, w: 0.09 * S, rx: -0.36, ry: -0.40, rz: -0.42 },
            { name: 'obsidian_shard_flank', x: -0.58 * S, y: 0.14 * S, z: -0.14 * S, len: 0.38 * S, w: 0.088 * S, rx: -0.16, ry: 0.25, rz: 0.52 }
        ];
        for (const sh of shardSpecs) {
            const bladeRaw = makeDiamondBlade(sh.len, sh.w * 0.72, sh.w, sh.w * 0.62, 0.26);
            const bladeGeo = bakeConvexEdgeHighlight(makeFaceted(bladeRaw, true), 0.16);
            const shardMesh = markNamedPart(makeMesh(sh.name, bladeGeo, matObsidian));
            shardMesh.position.set(sh.x, sh.y, sh.z);
            shardMesh.rotation.set(sh.rx, sh.ry, sh.rz);
            animGroup.add(shardMesh);
        }

        const ventProfile = [
            [0, 0], [0.16 * S, 0], [0.14 * S, 0.10 * S],
            [0.095 * S, 0.22 * S], [0.072 * S, 0.24 * S],
            [0.048 * S, 0.19 * S], [0, 0.19 * S]
        ];
        const ventGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(ventProfile, 9), true), 0.10);
        const crustGeo = makeSmoothBlob(0.085 * S, { wSeg: 10, hSeg: 7, amp: 0.14, scaleX: 1.25, scaleY: 0.46, scaleZ: 1.18, seed: 73 });
        const emberGeo = makeSmoothBlob(0.046 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.0, scaleY: 0.42, scaleZ: 1.0, seed: 88 });

        for (const [vi, vx, vy, vz, sc] of [
            [1, -0.52 * S, 0.13 * S, -0.46 * S, 1.0],
            [2, 0.08 * S, 0.14 * S, 0.62 * S, 0.84]
        ]) {
            const vent = markNamedPart(makeMesh(`sulfur_vent_${vi}`, ventGeo, matBasalt));
            vent.position.set(vx, vy, vz);
            vent.scale.setScalar(sc);
            const collar = makeMesh(`sulfur_crust_${vi}`, crustGeo, matSulfur);
            collar.position.set(vx, vy + 0.22 * S * sc, vz);
            collar.scale.setScalar(sc);
            const ember = makeMesh(`vent_ember_${vi}`, emberGeo, matMagma, false);
            ember.position.set(vx, vy + 0.21 * S * sc, vz);
            ember.scale.setScalar(sc);
            animGroup.add(vent, collar, ember);
        }
        ventGeo.dispose(); crustGeo.dispose(); emberGeo.dispose();
    }

    // 6. Grounded Perimeter Volcanic Boulders & Pumice Scatter (Zero Floating)
    const boulderSpecs = [
        { name: 'volcanic_boulder_fl', x: -0.68 * S, z: 0.36 * S, r: 0.16 * S, sy: 0.68, seed: 11 },
        { name: 'volcanic_boulder_fr', x: 0.68 * S, z: 0.52 * S, r: 0.13 * S, sy: 0.64, seed: 23 },
        { name: 'volcanic_boulder_bl', x: -0.18 * S, z: -0.78 * S, r: 0.17 * S, sy: 0.66, seed: 37 },
        { name: 'volcanic_boulder_br', x: 0.62 * S, z: -0.56 * S, r: 0.15 * S, sy: 0.70, seed: 53 }
    ];
    for (const b of boulderSpecs) {
        const bRaw = makeSmoothBlob(b.r, { wSeg: 9, hSeg: 7, amp: 0.18, scaleX: 1.18, scaleY: b.sy, scaleZ: 1.05, seed: b.seed });
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(bRaw, true), 0.11);
        const bMesh = makeMesh(b.name, bGeo, matBasalt);
        bMesh.position.set(b.x, Math.max(0.05 * S, b.r * b.sy * 0.72), b.z);
        bMesh.rotation.set((rand() - 0.5) * 0.16, rand() * Math.PI * 2, (rand() - 0.5) * 0.16);
        animGroup.add(bMesh);
        baseGroup.push(bMesh);
    }

    // 7. Standard Static Diorama Sockets & Analytical Colliders
    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('top_stack', animGroup, [L.heroX, L.colBaseY + L.colH + 0.06 * S, L.heroZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status', 'vfx_impact'] });
    addSocket('vent_fx', animGroup, [L.poolX, L.poolY + 0.06 * S, L.poolZ], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });

    addAutoCollider(baseGroup, { name: 'col_basalt_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(heroColMesh ? [heroColMesh, ...spireGroup] : spireGroup, { name: 'col_basalt_spire', type: 'capsule', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}