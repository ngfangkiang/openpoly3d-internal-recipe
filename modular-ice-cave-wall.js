// Asset: modular_ice_cave_wall | Pack: cave_mining | OpenPoly3D V1.0 Recipe
// 2.000m seamless modular glacial cave wall with 3-tier rock/ice/overhang massing,
// recessed frost alcove, hanging icicles, optional bioluminescent crystals & mine timbering.

export const meta = {
    id: 'modular_ice_cave_wall',
    name: 'Modular Ice Cave Wall',
    pack: 'cave_mining',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'cave_biome'],
    sceneTags: ['ice', 'cave', 'wall', 'modular', 'glacier', 'crystal', 'mining', 'frozen'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'glacial_blue', options: ['glacial_blue', 'aurora_amethyst', 'frost_basalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasCrystalCluster: { type: 'boolean', group: 'structure', default: true },
        hasTimberSupport: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Glacial Mine Wall', values: { colorway: 'glacial_blue', accentColor: '', wallHeight: 3.0, hasCrystalCluster: true, hasTimberSupport: true, nightMode: false } },
        compact_min: { label: 'Low Bare Frost Wall', values: { colorway: 'frost_basalt', accentColor: '', wallHeight: 2.6, hasCrystalCluster: false, hasTimberSupport: false, nightMode: false } },
        grand_max: { label: 'Tall Reinforced Glacier', values: { colorway: 'glacial_blue', accentColor: '', wallHeight: 3.4, hasCrystalCluster: true, hasTimberSupport: true, nightMode: false } },
        night_or_state: { label: 'Aurora Crystal Night', values: { colorway: 'aurora_amethyst', accentColor: '#00E5FF', wallHeight: 3.0, hasCrystalCluster: true, hasTimberSupport: false, nightMode: true } },
        alt_silhouette: { label: 'Basalt Timber Shoring', values: { colorway: 'frost_basalt', accentColor: '#FF9E2C', wallHeight: 3.2, hasCrystalCluster: false, hasTimberSupport: true, nightMode: false } }
    },
    relatedAssets: ['modular_ice_cave_corner', 'modular_ice_cave_archway', 'modular_ice_cave_floor', 'frozen_mine_cart_prop'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['glacial_blue', 'aurora_amethyst', 'frost_basalt'], 'glacial_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hasCrystalCluster = options.hasCrystalCluster !== undefined ? Boolean(options.hasCrystalCluster) : true;
    const hasTimberSupport = options.hasTimberSupport !== undefined ? Boolean(options.hasTimberSupport) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasCrystalCluster, hasTimberSupport, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        glacial_blue: { rock: '#5A6B7C', ice: '#7EC8E3', snow: '#E6F2FA', wood: '#7A5438', iron: '#3A434E', crystal: '#00E5FF' },
        aurora_amethyst: { rock: '#51556E', ice: '#8FA9D9', snow: '#EAEAF8', wood: '#634636', iron: '#36394A', crystal: '#B366FF' },
        frost_basalt: { rock: '#474F59', ice: '#6898B0', snow: '#DCE7EF', wood: '#6E4A2E', iron: '#2F363E', crystal: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.glacial_blue;
    const crystalHex = resolveHex(accentColor, pal.crystal);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH: 0.56,
        dadoD: 0.44,
        overhangH: 0.28,
        overhangD: 0.46,
        snowCapH: 0.08,
        snowCapD: 0.48,
        midH: wallHeight - 0.56 - 0.28 - 0.08,
        alcoveW: 1.12,
        alcoveH: Math.max(1.18, wallHeight - 1.38),
        alcoveD: 0.14,
        postX: 0.80,
        postW: 0.13,
        postZ: 0.24
    });

    const matRock = makeMat('mat_ice_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.88, metalness: 0.02,
        aoYRange: [0, L.wallH], weathering: roleProfile.weatheringPreset
    });
    const matSnow = makeMat('mat_ice_snow', 'primary_surface', {
        color: pal.snow, roughness: 0.84, metalness: 0.0,
        aoYRange: [0, L.wallH], microKind: 'stone'
    });
    const matIce = makeMat('mat_ice_glacier', 'secondary_trim', {
        color: pal.ice, roughness: 0.22, metalness: 0.08,
        aoYRange: [0, L.wallH], hdrClearcoat: 0.45, hdrClearcoatRoughness: 0.14
    });
    const matWood = makeMat('mat_ice_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02,
        microKind: 'bark', weathering: 'subtle'
    });
    const matIron = makeMat('mat_ice_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCrystal = makeMat('mat_ice_crystal', 'emissive_core', {
        color: crystalHex, roughness: 0.12, metalness: 0.12,
        emissive: crystalHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: crystalHex, dayEmissiveIntensity: 0.30,
        nightEmissive: crystalHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_ice_sector_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2A333D';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#9BC4D8';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#E6F2FA';
        ctx.font = 'bold 44px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SECTOR 04', w * 0.5, h * 0.38, w - 40);
        ctx.fillStyle = '#7EC8E3';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('GLACIAL VEIN', w * 0.5, h * 0.72, w - 40);
    }, { width: 256, height: 128, roughness: 0.46, metalness: 0.18, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.glacial_blue;
        const c = rHex(applied.accentColor, p.crystal);
        if (matByName.mat_ice_rock) matByName.mat_ice_rock.color.set(p.rock);
        if (matByName.mat_ice_snow) matByName.mat_ice_snow.color.set(p.snow);
        if (matByName.mat_ice_glacier) matByName.mat_ice_glacier.color.set(p.ice);
        if (matByName.mat_ice_wood) matByName.mat_ice_wood.color.set(p.wood);
        if (matByName.mat_ice_iron) matByName.mat_ice_iron.color.set(p.iron);
        if (matByName.mat_ice_crystal) {
            matByName.mat_ice_crystal.color.set(c);
            setDayEmissive(matByName.mat_ice_crystal, c, 0.30);
            setNightEmissive(matByName.mat_ice_crystal, c, 1.55);
        }
    });

    // --- 1. Primary 3-Tier Seamless 2.000m Wall Core (Flat X mating faces, non-overlapping Y) ---
    const dadoGeo = makeRoundedBox(L.wallW, L.dadoH, L.dadoD, 0.014, { segments: 1, smoothness: roleProfile.smoothness, flatAxes: ['x'] });
    const dadoMesh = markNamedPart(makeMesh('wall_dado_rock', dadoGeo, matRock));
    dadoMesh.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoMesh);
    dadoGeo.dispose();

    const midGeo = makeRoundedBox(L.wallW, L.midH, L.wallD, 0.012, { segments: 1, smoothness: roleProfile.smoothness, flatAxes: ['x'] });
    const midMesh = markNamedPart(makeMesh('wall_mid_glacier', midGeo, matIce));
    midMesh.position.set(0, L.dadoH + L.midH * 0.5, 0);
    animGroup.add(midMesh);
    midGeo.dispose();

    const overhangY = L.dadoH + L.midH + L.overhangH * 0.5;
    const overhangGeo = makeRoundedBox(L.wallW, L.overhangH, L.overhangD, 0.018, { segments: 1, smoothness: roleProfile.smoothness, flatAxes: ['x'] });
    const overhangMesh = markNamedPart(makeMesh('wall_top_overhang', overhangGeo, matRock));
    overhangMesh.position.set(0, overhangY, 0);
    animGroup.add(overhangMesh);
    overhangGeo.dispose();

    const snowCapGeo = makeRoundedBox(L.wallW, L.snowCapH, L.snowCapD, 0.016, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const snowCapMesh = markNamedPart(makeMesh('wall_snow_cap', snowCapGeo, matSnow));
    snowCapMesh.position.set(0, L.wallH - L.snowCapH * 0.5, 0);
    animGroup.add(snowCapMesh);
    snowCapGeo.dispose();

    // --- 2. Secondary Front Glacial Alcove (Strictly proud of wall_mid_glacier) ---
    const alcoveCenterY = L.dadoH + L.midH * 0.50;
    const alcoveRecessD = 0.10;
    const alcoveZ = L.wallD * 0.5 + 0.010 + alcoveRecessD - L.alcoveD * 0.5;
    const alcoveGeo = makeRecessedPanel(L.alcoveW, L.alcoveH, L.alcoveD, 0.09, alcoveRecessD, 0.012);
    const alcoveFrame = markNamedPart(makeMesh('ice_alcove_frame', alcoveGeo, matRock));
    alcoveFrame.position.set(0, alcoveCenterY, alcoveZ);
    animGroup.add(alcoveFrame);
    alcoveGeo.dispose();

    const alcoveIceGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(L.alcoveW - 0.22, L.alcoveH - 0.22, 0.036, 0.008, 1, 2.3)));
    const alcoveIce = markNamedPart(makeMesh('ice_alcove_backing', alcoveIceGeo, matIce));
    alcoveIce.position.set(0, alcoveCenterY, L.wallD * 0.5 + 0.032);
    animGroup.add(alcoveIce);
    alcoveIceGeo.dispose();

    // --- 3. Sculpted Front & Back Permafrost Outcrops (Inboard of |x| <= 0.86m, 4-View Polish) ---
    const frontRocks = [
        { x: -0.68, y: 0.96, z: 0.19, w: 0.34, h: 0.52, d: 0.12, mat: matRock },
        { x: 0.68, y: 1.12, z: 0.19, w: 0.34, h: 0.60, d: 0.12, mat: matRock },
        { x: -0.64, y: 1.88, z: 0.18, w: 0.36, h: 0.44, d: 0.10, mat: matIce },
        { x: 0.66, y: 2.02, z: 0.18, w: 0.32, h: 0.42, d: 0.10, mat: matIce },
        { x: 0.04, y: 0.46, z: 0.22, w: 0.72, h: 0.16, d: 0.14, mat: matSnow }
    ];
    for (let i = 0; i < frontRocks.length; i++) {
        const r = frontRocks[i];
        const g = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(r.w, r.h, r.d, 0.016, 1, 2.2)));
        const m = makeMesh(`rock_outcrop_f_${i + 1}`, g, r.mat);
        m.position.set(r.x, Math.min(r.y, L.wallH - 0.52), r.z);
        m.rotation.set((rand() - 0.5) * 0.06, (rand() - 0.5) * 0.08, (rand() - 0.5) * 0.08);
        animGroup.add(m);
        g.dispose();
    }

    const backRocks = [
        { x: -0.58, y: 0.92, z: -0.19, w: 0.46, h: 0.66, d: 0.12, mat: matRock },
        { x: 0.56, y: 1.18, z: -0.19, w: 0.48, h: 0.74, d: 0.12, mat: matRock },
        { x: 0.0, y: 1.62, z: -0.18, w: 0.62, h: 0.52, d: 0.10, mat: matIce },
        { x: -0.34, y: 2.18, z: -0.19, w: 0.52, h: 0.36, d: 0.11, mat: matRock }
    ];
    for (let i = 0; i < backRocks.length; i++) {
        const b = backRocks[i];
        const g = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(b.w, b.h, b.d, 0.016, 1, 2.2)));
        const m = makeMesh(`rock_buttress_b_${i + 1}`, g, b.mat);
        m.position.set(b.x, Math.min(b.y, L.wallH - 0.48), b.z);
        m.rotation.set((rand() - 0.5) * 0.06, (rand() - 0.5) * 0.08, (rand() - 0.5) * 0.07);
        animGroup.add(m);
        g.dispose();
    }

    // --- 4. Top-Down Snow Drift Ridges (Strictly inboard of |x| <= 0.80m) ---
    const topDrifts = [
        { x: -0.52, z: 0.04, w: 0.54, h: 0.07, d: 0.28 },
        { x: 0.14, z: -0.05, w: 0.60, h: 0.08, d: 0.26 },
        { x: 0.58, z: 0.06, w: 0.44, h: 0.06, d: 0.24 }
    ];
    for (let i = 0; i < topDrifts.length; i++) {
        const d = topDrifts[i];
        const g = makeRoundedBox(d.w, d.h, d.d, 0.022, 1, 2.4);
        const m = makeMesh(`top_snow_drift_${i + 1}`, g, matSnow);
        m.position.set(d.x, L.wallH - 0.02, d.z);
        m.rotation.y = (rand() - 0.5) * 0.16;
        animGroup.add(m);
        g.dispose();
    }

    // --- 5. Hanging Icicles (Watertight Lathe + Faceted, embedded >= 0.03m into overhang) ---
    const icicleSpecs = [
        { x: -0.74, z: 0.19, len: 0.34, rBase: 0.042 },
        { x: -0.36, z: 0.20, len: 0.44, rBase: 0.048 },
        { x: 0.04, z: 0.21, len: 0.28, rBase: 0.036 },
        { x: 0.42, z: 0.20, len: 0.48, rBase: 0.050 },
        { x: 0.72, z: 0.19, len: 0.32, rBase: 0.040 },
        { x: -0.44, z: -0.19, len: 0.36, rBase: 0.042 },
        { x: 0.48, z: -0.19, len: 0.30, rBase: 0.038 }
    ];
    const overhangBotY = L.dadoH + L.midH;
    for (let i = 0; i < icicleSpecs.length; i++) {
        const ic = icicleSpecs[i];
        const icGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -ic.len],
            [ic.rBase * 0.35, -ic.len * 0.55],
            [ic.rBase * 0.78, -ic.len * 0.18],
            [ic.rBase, 0.04],
            [0, 0.04]
        ], 6)));
        const icMesh = makeMesh(`icicle_${i + 1}`, icGeo, matIce);
        icMesh.position.set(ic.x, overhangBotY + 0.02, ic.z);
        icMesh.rotation.z = (rand() - 0.5) * 0.05;
        animGroup.add(icMesh);
        icGeo.dispose();
    }

    // --- 6. Cave Sector Marker Plaque & Canvas Decal ---
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30, 0.15, 0.032, 0.008, 1, 2.6));
    const plaquePlate = markNamedPart(makeMesh('sector_plaque_plate', plaqueGeo, matIron));
    plaquePlate.position.set(-0.62, 0.32, L.dadoD * 0.5 + 0.006);
    animGroup.add(plaquePlate);
    plaqueGeo.dispose();

    mountSurfaceDecal('sector_plaque_decal', plaquePlate, matPlaqueDecal, [0.25, 0.115], {
        face: '+z', surfaceOffset: 0.0045
    });

    // --- 7. Optional Structure Knob: Glowing Glacial Crystal Clusters ---
    if (hasCrystalCluster) {
        const crystalSpecs = [
            { x: -0.34, y: L.dadoH + 0.24, z: 0.20, h: 0.38, rCrys: 0.058, rx: 0.32, rz: 0.24 },
            { x: -0.24, y: L.dadoH + 0.18, z: 0.22, h: 0.26, rCrys: 0.044, rx: 0.48, rz: -0.14 },
            { x: -0.42, y: L.dadoH + 0.16, z: 0.21, h: 0.22, rCrys: 0.038, rx: 0.25, rz: 0.44 },
            { x: 0.30, y: alcoveCenterY + 0.22, z: 0.20, h: 0.42, rCrys: 0.062, rx: 0.28, rz: -0.26 },
            { x: 0.40, y: alcoveCenterY + 0.14, z: 0.21, h: 0.28, rCrys: 0.046, rx: 0.44, rz: -0.46 },
            { x: 0.22, y: alcoveCenterY + 0.10, z: 0.21, h: 0.22, rCrys: 0.036, rx: 0.38, rz: 0.12 },
            { x: -0.16, y: alcoveCenterY - 0.12, z: -0.19, h: 0.32, rCrys: 0.050, rx: -0.36, rz: 0.22 },
            { x: 0.26, y: L.dadoH + 0.48, z: -0.19, h: 0.28, rCrys: 0.044, rx: -0.40, rz: -0.28 }
        ];
        for (let i = 0; i < crystalSpecs.length; i++) {
            const c = crystalSpecs[i];
            const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                [0, -0.06],
                [c.rCrys * 0.85, -0.02],
                [c.rCrys, c.h * 0.62],
                [c.rCrys * 0.45, c.h * 0.88],
                [0, c.h]
            ], 6)));
            const cMesh = markNamedPart(makeMesh(`crystal_shard_${i + 1}`, cGeo, matCrystal));
            cMesh.position.set(c.x, c.y, c.z);
            cMesh.rotation.set(c.rx, (rand() - 0.5) * 0.5, c.rz);
            animGroup.add(cMesh);
            cGeo.dispose();
        }
    }

    // --- 8. Optional Structure Knob: Mining Timber Shoring & Asymmetric Frost Lantern ---
    if (hasTimberSupport) {
        const postH = overhangBotY + 0.02;
        const postGeo = makeRoundedBox(L.postW, postH, L.postW, 0.012, 1, 2.5);
        const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.032, 0.14, L.postW + 0.032, 0.008, 1, 2.7));
        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.028, 0.09, L.postW + 0.028, 0.008, 1, 2.7));

        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'l' : 'r';
            const px = sgn * L.postX;
            const post = markNamedPart(makeMesh(`timber_post_${tag}`, postGeo, matWood));
            post.position.set(px, postH * 0.5, L.postZ);
            animGroup.add(post);

            const shoe = makeMesh(`iron_shoe_${tag}`, shoeGeo, matIron);
            shoe.position.set(px, 0.07, L.postZ);
            animGroup.add(shoe);

            const clampBand = makeMesh(`iron_clamp_${tag}`, clampGeo, matIron);
            clampBand.position.set(px, postH - 0.24, L.postZ);
            animGroup.add(clampBand);

            makeStrutBetween(
                `timber_brace_${tag}`,
                [px, postH - 0.46, L.postZ],
                [px - sgn * 0.36, postH - 0.06, L.postZ],
                [0.046, 0.046],
                matWood,
                { embed: 0.03, radialSeg: 6, parent: animGroup }
            );
        }
        postGeo.dispose();
        shoeGeo.dispose();
        clampGeo.dispose();

        const lintelW = L.postX * 2 + L.postW + 0.06;
        const lintelGeo = makeRoundedBox(lintelW, 0.14, 0.15, 0.012, 1, 2.5);
        const lintel = markNamedPart(makeMesh('timber_lintel', lintelGeo, matWood));
        lintel.position.set(0, overhangBotY - 0.05, L.postZ);
        animGroup.add(lintel);
        lintelGeo.dispose();

        // Asymmetric hanging frost-mine lantern on right post
        const lanX = L.postX - 0.18;
        const lanY = overhangBotY - 0.44;
        const lanZ = L.postZ + 0.06;
        makeStrutBetween(
            'lantern_hook_arm',
            [L.postX, lanY + 0.18, L.postZ],
            [lanX, lanY + 0.18, lanZ],
            [0.014, 0.014],
            matIron,
            { embed: 0.025, radialSeg: 6, parent: animGroup }
        );
        const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0.08], [0.09, 0.03], [0.09, 0], [0, 0]
        ], 8));
        const lanCap = markNamedPart(makeMesh('lantern_cap', capGeo, matIron));
        lanCap.position.set(lanX, lanY + 0.08, lanZ);
        animGroup.add(lanCap);
        capGeo.dispose();

        const baseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.04], [0.075, -0.02], [0.08, 0.02], [0, 0.02]
        ], 8));
        const lanBase = makeMesh('lantern_base', baseGeo, matIron);
        lanBase.position.set(lanX, lanY - 0.09, lanZ);
        animGroup.add(lanBase);
        baseGeo.dispose();

        const coreGeo = makeFaceted(makeRoundedBox(0.095, 0.15, 0.095, 0.014, 1, 2.2));
        const lanCore = markNamedPart(makeMesh('lantern_core', coreGeo, matCrystal, false));
        lanCore.position.set(lanX, lanY, lanZ);
        animGroup.add(lanCore);
        coreGeo.dispose();
    }

    // --- 9. Standard 2.000m Modular Snap Sockets & Architecture Collider ---
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, alcoveCenterY, L.wallD * 0.5 + 0.12], [0, 0, 0], { accepts: ['prop_small'] });
    addAutoCollider(animGroup, { name: 'col_ice_cave_wall', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}