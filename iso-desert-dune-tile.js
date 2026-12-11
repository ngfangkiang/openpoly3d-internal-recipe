// Asset: iso_desert_dune_tile | Pack: hex_strategy_pack | OpenPoly3D V1.0 Recipe
// Pointy-Top 1.732m isometric desert dune hex tile with stepped sandstone strata, crescent barchan dunes, oasis palms, and waystone shrine.

export const meta = {
    id: 'iso_desert_dune_tile',
    name: 'Isometric Desert Dune Tile',
    pack: 'hex_strategy_pack',
    archetype: 'hex_tile',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 1.732,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['hex_grid_tile', 'biome_wilderness'],
    sceneTags: ['hex', 'tile', 'isometric', 'desert', 'dune', 'sand', 'oasis', 'arid', 'strategy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'golden_sahara', options: ['golden_sahara', 'red_mesa', 'moonlit_erg'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        elevationLevel: { type: 'number', group: 'proportion', default: 2, min: 1, max: 4, step: 1 },
        duneRidgeCount: { type: 'number', group: 'structure', default: 3, min: 1, max: 4, step: 1 },
        hasOasisShrine: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Golden Sahara Oasis',
            values: { colorway: 'golden_sahara', accentColor: '', elevationLevel: 2, duneRidgeCount: 3, hasOasisShrine: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Flat Erg',
            values: { colorway: 'golden_sahara', accentColor: '', elevationLevel: 1, duneRidgeCount: 1, hasOasisShrine: false, nightMode: false }
        },
        grand_max: {
            label: 'Red Mesa Citadel Dune',
            values: { colorway: 'red_mesa', accentColor: '', elevationLevel: 4, duneRidgeCount: 4, hasOasisShrine: true, nightMode: false }
        },
        night_or_state: {
            label: 'Moonlit Waystone Erg',
            values: { colorway: 'moonlit_erg', accentColor: '#FF9E2C', elevationLevel: 3, duneRidgeCount: 3, hasOasisShrine: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Wind-Swept Red Ridge',
            values: { colorway: 'red_mesa', accentColor: '#00E5FF', elevationLevel: 3, duneRidgeCount: 2, hasOasisShrine: false, nightMode: false }
        }
    },
    relatedAssets: ['iso_desert_oasis_tile', 'iso_sandstone_ruins_tile', 'iso_canyon_mesa_tile', 'desert_caravan_tent'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clampInt, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeLoftSurface, makeTaperedTube, makeCurvedPatch, makeFaceted, makeSmoothBlob,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['golden_sahara', 'red_mesa', 'moonlit_erg'], 'golden_sahara');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const elevationLevel = clampInt(options.elevationLevel, 1, 4, 2);
    const duneRidgeCount = clampInt(options.duneRidgeCount, 1, 4, 3);
    const hasOasisShrine = options.hasOasisShrine !== undefined ? Boolean(options.hasOasisShrine) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, elevationLevel, duneRidgeCount, hasOasisShrine, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        golden_sahara: {
            bedrock: '#6E4F3A', sand: '#E2C285', crest: '#F2DCAD', sandstone: '#B88B5A',
            foliage: '#4B8B46', bark: '#7D5434', brass: '#D4A24C', water: '#3BBAD6', glow: '#FF9E2C'
        },
        red_mesa: {
            bedrock: '#5C382E', sand: '#D68C59', crest: '#E9AF7E', sandstone: '#9E553B',
            foliage: '#5A7D3E', bark: '#6E432B', brass: '#D4A24C', water: '#46A8B8', glow: '#FF7B2C'
        },
        moonlit_erg: {
            bedrock: '#3B4254', sand: '#B8B3A6', crest: '#D4D0C4', sandstone: '#72798A',
            foliage: '#3B6E64', bark: '#524943', brass: '#C8A458', water: '#2D8EB8', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.golden_sahara;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tierH = 0.12;
    const topY = (elevationLevel - 1) * tierH;
    const rTop = elevationLevel > 1 ? 1.0 * (0.82 - (elevationLevel - 2) * 0.14) : 0.88;
    const topScale = Math.min(1.0, rTop / 0.82);

    const L = strictLayout({
        R: 1.0,
        skirtDepth: 0.40,
        capThick: 0.06,
        tierH,
        topY,
        rTop,
        topScale,
        duneHeight: 0.11 + elevationLevel * 0.015,
        rOasis: 0.135 * Math.max(0.80, topScale)
    });

    const matBedrock = makeMat('mat_hex_bedrock', 'stone_mineral', {
        color: pal.bedrock, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matSand = makeMat('mat_hex_sand', 'primary_surface', {
        color: pal.sand, roughness: 0.86, metalness: 0.02, aoMode: 'warm'
    });
    const matCrest = makeMat('mat_hex_sand_crest', 'secondary_trim', {
        color: pal.crest, roughness: 0.82, metalness: 0.02, aoMode: 'warm'
    });
    const matSandstone = makeMat('mat_hex_sandstone', 'stone_mineral', {
        color: pal.sandstone, roughness: 0.88, metalness: 0.04,
        microTexture: true, microKind: 'stone'
    });
    const matFoliage = makeMat('mat_hex_foliage', 'primary_surface', {
        color: pal.foliage, roughness: 0.78, metalness: 0.02, aoMode: 'warm'
    });
    const matBark = makeMat('mat_hex_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.76, metalness: 0.03,
        microTexture: true, microKind: 'bark'
    });
    const matBrass = makeMat('mat_hex_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.86
    });
    const matWater = makeMat('mat_hex_water', 'glass_clear', {
        color: pal.water, roughness: 0.12, metalness: 0.14
    });
    const matLantern = makeMat('mat_hex_lantern', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matMotif = makeCanvasDecal('mat_hex_motif', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'desert_sunburst', {
            bgColor: pal.sandstone, primaryColor: pal.brass, accentColor: glowHex, transparentBg: true
        });
    }, { size: 256, roughness: 0.55, metalness: 0.20, transparent: true, alphaTest: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.golden_sahara;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hex_bedrock) matByName.mat_hex_bedrock.color.set(p.bedrock);
        if (matByName.mat_hex_sand) matByName.mat_hex_sand.color.set(p.sand);
        if (matByName.mat_hex_sand_crest) matByName.mat_hex_sand_crest.color.set(p.crest);
        if (matByName.mat_hex_sandstone) matByName.mat_hex_sandstone.color.set(p.sandstone);
        if (matByName.mat_hex_foliage) matByName.mat_hex_foliage.color.set(p.foliage);
        if (matByName.mat_hex_bark) matByName.mat_hex_bark.color.set(p.bark);
        if (matByName.mat_hex_brass) matByName.mat_hex_brass.color.set(p.brass);
        if (matByName.mat_hex_water) matByName.mat_hex_water.color.set(p.water);
        if (matByName.mat_hex_lantern) {
            matByName.mat_hex_lantern.color.set(g);
            setDayEmissive(matByName.mat_hex_lantern, g, 0.35);
            setNightEmissive(matByName.mat_hex_lantern, g, 1.55);
        }
    });

    const makeHexPts = (rad) => {
        const pts = [];
        for (let i = 0; i < 6; i++) {
            const ang = i * (Math.PI / 3) + Math.PI / 6;
            pts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
        }
        return pts;
    };

    const hexApothemDist = (x, z) => Math.max(Math.abs(x), Math.abs(x) * 0.5 + Math.abs(z) * 0.8660254);

    const evalSurfaceY = (x, z) => {
        const d = hexApothemDist(x, z);
        for (let lv = elevationLevel - 1; lv >= 1; lv--) {
            const rTier = L.R * (0.82 - (lv - 1) * 0.14);
            if (d <= rTier * 0.8660254 * 0.92) return lv * L.tierH;
        }
        return 0;
    };

    // Primary: Dual-strata Pointy-Top 1.732m hex base (y = 0 mating plane, -0.40m skirt)
    const skirtGeo = makeBeveledExtrude(makeHexPts(L.R), L.skirtDepth, 0.015, { axis: 'y', bevelSegments: 2 });
    const skirtMesh = markNamedPart(makeMesh('hex_bedrock_skirt', skirtGeo, matBedrock));
    skirtMesh.position.set(0, -L.skirtDepth * 0.5, 0);
    animGroup.add(skirtMesh);
    skirtGeo.dispose();

    const capGeo = makeBeveledExtrude(makeHexPts(L.R * 0.992), L.capThick, 0.012, { axis: 'y', bevelSegments: 2 });
    const capMesh = markNamedPart(makeMesh('hex_sand_cap', capGeo, matSand));
    capMesh.position.set(0, -0.028, 0);
    animGroup.add(capMesh);
    capGeo.dispose();

    // Stepped sandstone & sand terraces for elevationLevel >= 2
    for (let lv = 1; lv < elevationLevel; lv++) {
        const rTier = L.R * (0.82 - (lv - 1) * 0.14);
        const tGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHexPts(rTier), L.tierH + 0.02, 0.014, { axis: 'y', bevelSegments: 2 }));
        const tMesh = markNamedPart(makeMesh(`hex_terrace_${lv}`, tGeo, lv === elevationLevel - 1 ? matSand : matSandstone));
        tMesh.position.set(0, (lv - 0.5) * L.tierH, 0);
        animGroup.add(tMesh);
        tGeo.dispose();
    }

    // Secondary: Sculpted barchan crescent dune ridges via makeLoftSurface
    const duneSpecs = [
        { cx: -0.10 * L.topScale, cz: -0.24 * L.topScale, span: 0.44 * L.topScale, bow: 0.11 * L.topScale, h: L.duneHeight * 1.10, w: 0.14 * L.topScale, yaw: 0.22 },
        { cx: 0.24 * L.topScale, cz: -0.14 * L.topScale, span: 0.36 * L.topScale, bow: -0.09 * L.topScale, h: L.duneHeight * 0.88, w: 0.12 * L.topScale, yaw: -0.68 },
        { cx: -0.22 * L.topScale, cz: 0.20 * L.topScale, span: 0.34 * L.topScale, bow: 0.08 * L.topScale, h: L.duneHeight * 0.82, w: 0.11 * L.topScale, yaw: 0.85 },
        { cx: 0.06 * L.topScale, cz: 0.32 * L.topScale, span: 0.30 * L.topScale, bow: -0.07 * L.topScale, h: L.duneHeight * 0.72, w: 0.10 * L.topScale, yaw: -0.18 }
    ];
    const duneProfile = [
        [-1.0, -0.18], [-0.45, 0.32], [0.05, 1.0], [0.42, 0.52], [1.0, -0.18]
    ];
    for (let i = 0; i < duneRidgeCount; i++) {
        const ds = duneSpecs[i];
        const pathPts = [];
        for (let k = 0; k <= 6; k++) {
            const u = k / 6;
            const s = (u - 0.5) * 2.0;
            const lx = s * ds.span * 0.5;
            const lz = (1.0 - s * s) * ds.bow;
            pathPts.push([lx, 0, lz]);
        }
        const stations = [
            { t: 0.0, profile: duneProfile, scaleX: ds.w * 0.22, scaleY: ds.h * 0.18 },
            { t: 0.22, profile: duneProfile, scaleX: ds.w * 0.85, scaleY: ds.h * 0.80 },
            { t: 0.50, profile: duneProfile, scaleX: ds.w, scaleY: ds.h },
            { t: 0.78, profile: duneProfile, scaleX: ds.w * 0.82, scaleY: ds.h * 0.76 },
            { t: 1.0, profile: duneProfile, scaleX: ds.w * 0.22, scaleY: ds.h * 0.18 }
        ];
        const duneGeo = makeLoftSurface(pathPts, stations, {
            tubularSeg: 14, radialSeg: 8, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
        });
        const duneMesh = markNamedPart(makeMesh(`hex_dune_ridge_${i + 1}`, duneGeo, i % 2 === 0 ? matCrest : matSand));
        duneMesh.position.set(ds.cx, L.topY - 0.015, ds.cz);
        duneMesh.rotation.y = ds.yaw;
        animGroup.add(duneMesh);
        duneGeo.dispose();
    }

    // Wind-rippled sand ribs for top-down & isometric readability
    const rippleSpecs = [
        [-0.36, 0.04, 0.26, 0.35],
        [0.08, -0.44, 0.28, -0.25],
        [0.38, 0.06, 0.24, 0.62],
        [-0.08, 0.42, 0.26, -0.42]
    ];
    for (let r = 0; r < rippleSpecs.length; r++) {
        const [rx, rz, rLen, rYaw] = rippleSpecs[r];
        const sx = rx * Math.min(1.0, L.topScale + 0.12);
        const sz = rz * Math.min(1.0, L.topScale + 0.12);
        const sy = evalSurfaceY(sx, sz);
        const ripGeo = makeTaperedTube(
            [[-rLen * 0.5, 0, 0], [0, 0, 0.03], [rLen * 0.5, 0, 0]],
            [0.006, 0.018, 0.006],
            8, 6, { profile: 'd_trim', aspect: 0.55, normalHint: [0, 1, 0] }
        );
        const ripMesh = makeMesh(`hex_sand_ripple_${r + 1}`, ripGeo, matCrest, false);
        ripMesh.position.set(sx, sy - 0.004, sz);
        ripMesh.rotation.y = rYaw;
        animGroup.add(ripMesh);
        ripGeo.dispose();
    }

    // Tertiary: Weathered sandstone boulders & perimeter pebbles
    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.115, 0)));
    const rockCoords = [
        [-0.46, -0.20, 1.15, 0.62, 0.92],
        [0.44, -0.24, 0.95, 0.72, 1.05],
        [-0.14, 0.48, 1.08, 0.58, 0.88]
    ];
    for (let i = 0; i < rockCoords.length; i++) {
        const [bx, bz, scX, scY, scZ] = rockCoords[i];
        const by = evalSurfaceY(bx, bz);
        const bMesh = makeMesh(`hex_sandstone_rock_${i + 1}`, rockGeo, matSandstone);
        bMesh.position.set(bx, by + 0.025, bz);
        bMesh.scale.set(scX, scY, scZ);
        bMesh.rotation.set((rand() - 0.5) * 0.18, rand() * Math.PI * 2, (rand() - 0.5) * 0.18);
        animGroup.add(bMesh);
    }
    rockGeo.dispose();

    const pebbleGeo = makeFaceted(new THREE.DodecahedronGeometry(0.048, 0));
    for (let p = 0; p < 6; p++) {
        const pa = (p / 6) * Math.PI * 2 + 0.24;
        const pr = 0.54 + (p % 2) * 0.08;
        const px = Math.cos(pa) * pr;
        const pz = Math.sin(pa) * pr;
        const py = evalSurfaceY(px, pz);
        const peb = makeMesh(`hex_desert_pebble_${p + 1}`, pebbleGeo, p % 2 === 0 ? matSandstone : matBedrock);
        peb.position.set(px, py + 0.008, pz);
        peb.scale.set(1.2, 0.50, 0.88);
        peb.rotation.y = pa;
        animGroup.add(peb);
    }
    pebbleGeo.dispose();

    // Arid desert agave / scrub tufts (present on all presets for silhouette richness)
    const scrubGeo = makeSmoothBlob(0.052, { wSeg: 7, hSeg: 5, amp: 0.18, scaleX: 1.15, scaleY: 0.82, scaleZ: 1.15 });
    const scrubPts = [[0.46, 0.24], [-0.42, 0.26]];
    for (let s = 0; s < scrubPts.length; s++) {
        const [sx, sz] = scrubPts[s];
        const sy = evalSurfaceY(sx, sz);
        const scMesh = makeMesh(`hex_desert_scrub_${s + 1}`, scrubGeo, matFoliage);
        scMesh.position.set(sx, sy + 0.022, sz);
        scMesh.rotation.y = s * 1.4 + 0.3;
        animGroup.add(scMesh);
    }
    scrubGeo.dispose();

    if (hasOasisShrine) {
        // Miniature oasis spring pool on top plateau
        const ox = 0.20 * L.topScale;
        const oz = 0.16 * L.topScale;
        const basinGeo = makeLatheProfile([
            [0, 0.0], [L.rOasis * 1.14, 0.0], [L.rOasis * 1.18, 0.036],
            [L.rOasis * 0.96, 0.044], [L.rOasis * 0.88, 0.014], [0, 0.014]
        ], 14);
        const basinMesh = markNamedPart(makeMesh('hex_oasis_basin', basinGeo, matSandstone));
        basinMesh.position.set(ox, L.topY - 0.012, oz);
        animGroup.add(basinMesh);
        basinGeo.dispose();

        const waterGeo = makeLatheProfile([
            [0, 0.0], [L.rOasis * 0.92, 0.0], [L.rOasis * 0.92, 0.018], [0, 0.018]
        ], 14);
        const waterMesh = markNamedPart(makeMesh('hex_oasis_water', waterGeo, matWater, false));
        waterMesh.position.set(ox, L.topY + 0.008, oz);
        animGroup.add(waterMesh);
        waterGeo.dispose();

        // Twin curved desert palms flanking the oasis
        const palmSpecs = [
            { dx: L.rOasis * 0.82, dz: -L.rOasis * 0.56, h: 0.27, leanX: 0.055, leanZ: -0.04, rBase: 0.022 },
            { dx: L.rOasis * 0.98, dz: L.rOasis * 0.32, h: 0.19, leanX: 0.045, leanZ: 0.035, rBase: 0.017 }
        ];
        const frondGeo = makeCurvedPatch(0.052, 0.145, 0.008, 0.8, 4.2, { segX: 3, segY: 5, oval: 0.75 });
        for (let pi = 0; pi < palmSpecs.length; pi++) {
            const pm = palmSpecs[pi];
            const px = ox + pm.dx;
            const pz = oz + pm.dz;
            const py = evalSurfaceY(px, pz);
            const trunkPts = [
                [0, -0.02, 0],
                [pm.leanX * 0.45, pm.h * 0.48, pm.leanZ * 0.45],
                [pm.leanX, pm.h, pm.leanZ]
            ];
            const trunkGeo = makeTaperedTube(trunkPts, [pm.rBase, pm.rBase * 0.76, pm.rBase * 0.54], 8, 6);
            const trunkMesh = markNamedPart(makeMesh(`hex_palm_trunk_${pi + 1}`, trunkGeo, matBark));
            trunkMesh.position.set(px, py, pz);
            animGroup.add(trunkMesh);
            trunkGeo.dispose();

            const frondCount = 5;
            for (let fi = 0; fi < frondCount; fi++) {
                const fang = (fi / frondCount) * Math.PI * 2 + pi * 0.55;
                const frond = makeMesh(`hex_palm_frond_${pi + 1}_${fi + 1}`, frondGeo, matFoliage);
                frond.position.set(
                    px + pm.leanX + Math.cos(fang) * 0.055,
                    py + pm.h + 0.005,
                    pz + pm.leanZ + Math.sin(fang) * 0.055
                );
                frond.rotation.set(1.18, -fang + Math.PI * 0.5, 0);
                animGroup.add(frond);
            }
        }
        frondGeo.dispose();

        // Sandstone desert waystone obelisk & glowing brazier shrine
        const wx = -0.25 * L.topScale;
        const wz = -0.18 * L.topScale;
        const plinthGeo = makeRoundedBox(0.16, 0.055, 0.16, 0.012, 2);
        const plinthMesh = markNamedPart(makeMesh('hex_waystone_plinth', plinthGeo, matSandstone));
        plinthMesh.position.set(wx, L.topY + 0.018, wz);
        plinthMesh.rotation.y = 0.35;
        animGroup.add(plinthMesh);
        plinthGeo.dispose();

        const obeliskGeo = makeRoundedBox(0.105, 0.21, 0.105, 0.014, { segments: 2, taper: 0.74 });
        const obeliskMesh = markNamedPart(makeMesh('hex_waystone_obelisk', obeliskGeo, matSandstone));
        obeliskMesh.position.set(wx, L.topY + 0.145, wz);
        obeliskMesh.rotation.y = 0.35;
        animGroup.add(obeliskMesh);
        obeliskGeo.dispose();

        mountSurfaceDecal('hex_waystone_motif', obeliskMesh, matMotif, [0.072, 0.072], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        const capCollarGeo = makeLatheProfile([
            [0, 0.0], [0.058, 0.0], [0.064, 0.016], [0.044, 0.032], [0, 0.032]
        ], 10);
        const capCollar = markNamedPart(makeMesh('hex_waystone_brass_cap', capCollarGeo, matBrass));
        capCollar.position.set(wx, L.topY + 0.244, wz);
        animGroup.add(capCollar);
        capCollarGeo.dispose();

        const lanternGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036, 0)));
        const lanternMesh = markNamedPart(makeMesh('hex_waystone_lantern', lanternGeo, matLantern, false));
        lanternMesh.position.set(wx, L.topY + 0.295, wz);
        lanternMesh.scale.set(0.85, 1.25, 0.85);
        animGroup.add(lanternMesh);
        lanternGeo.dispose();
    } else {
        // Bare desert trail cairn marker with subtle glowing amber beacon stone
        const cx = -0.22 * L.topScale;
        const cz = -0.14 * L.topScale;
        const cairnBaseGeo = makeRoundedBox(0.13, 0.048, 0.12, 0.014, 2);
        const cairnBase = markNamedPart(makeMesh('hex_cairn_base', cairnBaseGeo, matSandstone));
        cairnBase.position.set(cx, L.topY + 0.014, cz);
        cairnBase.rotation.y = 0.4;
        animGroup.add(cairnBase);
        cairnBaseGeo.dispose();

        const cairnMidGeo = makeRoundedBox(0.095, 0.044, 0.09, 0.012, 2);
        const cairnMid = markNamedPart(makeMesh('hex_cairn_mid', cairnMidGeo, matBedrock));
        cairnMid.position.set(cx + 0.004, L.topY + 0.054, cz - 0.004);
        cairnMid.rotation.y = 0.85;
        animGroup.add(cairnMid);
        cairnMidGeo.dispose();

        const cairnRingGeo = makeLatheProfile([
            [0, 0.0], [0.042, 0.0], [0.045, 0.014], [0.032, 0.022], [0, 0.022]
        ], 10);
        const cairnRing = markNamedPart(makeMesh('hex_cairn_brass_ring', cairnRingGeo, matBrass));
        cairnRing.position.set(cx + 0.004, L.topY + 0.072, cz - 0.004);
        animGroup.add(cairnRing);
        cairnRingGeo.dispose();

        const cairnGlowGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026, 0)));
        const cairnGlow = markNamedPart(makeMesh('hex_cairn_beacon', cairnGlowGeo, matLantern, false));
        cairnGlow.position.set(cx + 0.004, L.topY + 0.106, cz - 0.004);
        animGroup.add(cairnGlow);
        cairnGlowGeo.dispose();
    }

    addSocket('tile_center', animGroup, [0, L.topY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_hex_tile', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}