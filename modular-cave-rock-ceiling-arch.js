// Asset: modular_cave_rock_ceiling_arch | Pack: cave_mining | OpenPoly3D V1.0 Recipe
// Modular 2.000m grid-locked cave rock ceiling arch with optional mine timber framing, stalactites, and glowing mineral veins.

export const meta = {
    id: 'modular_cave_rock_ceiling_arch',
    name: 'Modular Cave Rock Ceiling Arch',
    pack: 'cave_mining',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tunnel_arch', 'tiling_wall'],
    sceneTags: ['cave', 'mining', 'rock', 'ceiling', 'arch', 'modular', 'tunnel'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'granite_mine', options: ['granite_mine', 'basalt_crystal', 'mossy_limestone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 3.2, min: 2.8, max: 3.6, step: 0.2 },
        archDepth: { type: 'number', group: 'proportion', default: 1.6, min: 1.4, max: 2.0, step: 0.2 },
        hasTimberSupport: { type: 'boolean', group: 'structure', default: true },
        hasStalactites: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Granite Mine Arch',
            values: { colorway: 'granite_mine', accentColor: '', archHeight: 3.2, archDepth: 1.6, hasTimberSupport: true, hasStalactites: true, nightMode: false }
        },
        compact_min: {
            label: 'Bare Low Rock Arch',
            values: { colorway: 'granite_mine', accentColor: '', archHeight: 2.8, archDepth: 1.4, hasTimberSupport: false, hasStalactites: false, nightMode: false }
        },
        grand_max: {
            label: 'Deep Basalt Cavern',
            values: { colorway: 'basalt_crystal', accentColor: '#00E5FF', archHeight: 3.6, archDepth: 2.0, hasTimberSupport: true, hasStalactites: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Night Shaft',
            values: { colorway: 'basalt_crystal', accentColor: '#FF9E2C', archHeight: 3.2, archDepth: 1.8, hasTimberSupport: true, hasStalactites: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Natural Grotto',
            values: { colorway: 'mossy_limestone', accentColor: '#56A846', archHeight: 3.4, archDepth: 1.6, hasTimberSupport: false, hasStalactites: true, nightMode: false }
        }
    },
    relatedAssets: ['modular_cave_rock_wall', 'modular_cave_minecart_rail', 'cave_mining_support_beam', 'cave_glowing_crystal_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeSmoothBlob, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['granite_mine', 'basalt_crystal', 'mossy_limestone'], 'granite_mine');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 2.8, 3.6, 3.2);
    const archDepth = clamp(options.archDepth, 1.4, 2.0, 1.6);
    const hasTimberSupport = options.hasTimberSupport !== undefined ? Boolean(options.hasTimberSupport) : true;
    const hasStalactites = options.hasStalactites !== undefined ? Boolean(options.hasStalactites) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, archDepth, hasTimberSupport, hasStalactites, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        granite_mine: { rockMain: '#747B86', rockDark: '#525864', rockAccent: '#8C919B', timber: '#8A5C35', iron: '#3A414A', brass: '#D4A24C', crystal: '#FF9E2C' },
        basalt_crystal: { rockMain: '#4F5563', rockDark: '#353A46', rockAccent: '#636B7C', timber: '#6B4629', iron: '#343B44', brass: '#C99848', crystal: '#00E5FF' },
        mossy_limestone: { rockMain: '#8A8B7E', rockDark: '#5E6359', rockAccent: '#567D4B', timber: '#7E5734', iron: '#3C434A', brass: '#C49A4A', crystal: '#56E39F' }
    };
    const pal = PALETTES[colorway] || PALETTES.granite_mine;
    const crystalHex = resolveHex(accentColor, pal.crystal);

    const L = strictLayout({
        wallW: 2.0,
        archH: archHeight,
        archD: archDepth,
        pierW: 0.36,
        crownH: 0.24,
        openW: 1.24,
        springY: archHeight - 0.92,
        archRise: 0.54,
        timberPostW: 0.14,
        timberPostX: 0.56,
        timberFrontZ: archDepth * 0.5 - 0.22
    });

    const matRockMain = makeMat('mat_cave_rock_main', 'stone_mineral', {
        color: pal.rockMain, roughness: 0.89, metalness: 0.02,
        aoYRange: [0, L.archH], microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matRockDark = makeMat('mat_cave_rock_dark', 'stone_mineral', {
        color: pal.rockDark, roughness: 0.86, metalness: 0.04,
        aoYRange: [0, L.archH], microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matRockAccent = makeMat('mat_cave_rock_accent', 'stone_mineral', {
        color: pal.rockAccent, roughness: 0.84, metalness: 0.03,
        aoYRange: [0, L.archH], microKind: 'stone'
    });
    const matTimber = makeMat('mat_cave_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.74, metalness: 0.03, microKind: 'wood'
    });
    const matIron = makeMat('mat_cave_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_cave_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matCrystal = makeMat('mat_cave_crystal', 'emissive_core', {
        color: crystalHex, roughness: 0.14, metalness: 0.18,
        emissive: crystalHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: crystalHex, dayEmissiveIntensity: 0.25,
        nightEmissive: crystalHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matLanternGlass = makeMat('mat_cave_lantern_glass', 'glass_clear', {
        color: '#CFE8F7', roughness: 0.10, metalness: 0.10,
        transparent: true, opacity: 0.48, depthWrite: false
    });

    const matSignDecal = makeCanvasDecal('mat_cave_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#E8C547';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#2B2620';
        ctx.lineWidth = 10;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#2B2620';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SECTOR 04', w * 0.5, h * 0.40, w * 0.80);
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('ARCH TUNNEL', w * 0.5, h * 0.72, w * 0.80);
    }, { width: 256, height: 128, roughness: 0.68, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.granite_mine;
        const cHex = rHex(applied.accentColor, p.crystal);
        if (matByName.mat_cave_rock_main) matByName.mat_cave_rock_main.color.set(p.rockMain);
        if (matByName.mat_cave_rock_dark) matByName.mat_cave_rock_dark.color.set(p.rockDark);
        if (matByName.mat_cave_rock_accent) matByName.mat_cave_rock_accent.color.set(p.rockAccent);
        if (matByName.mat_cave_timber) matByName.mat_cave_timber.color.set(p.timber);
        if (matByName.mat_cave_crystal) {
            matByName.mat_cave_crystal.color.set(cHex);
            setDayEmissive(matByName.mat_cave_crystal, cHex, 0.25);
            setNightEmissive(matByName.mat_cave_crystal, cHex, 1.45);
        }
    });

    const evalVaultY = (xVal) => {
        const u = Math.max(-1, Math.min(1, xVal / (L.openW * 0.5)));
        return L.springY + Math.sqrt(Math.max(0, 1 - u * u)) * L.archRise;
    };

    const pierGeo = makeRoundedBox(L.pierW, L.archH - L.crownH, L.archD, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const pierMeshes = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pier = markNamedPart(makeMesh(`rock_pier_${tag}`, pierGeo, matRockMain));
        pier.position.set(sgn * (L.wallW * 0.5 - L.pierW * 0.5), (L.archH - L.crownH) * 0.5, 0);
        animGroup.add(pier);
        pierMeshes.push(pier);

        const plinth = makeMesh(`rock_plinth_${tag}`, bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(L.pierW + 0.06, 0.34, L.archD - 0.06, 0.025, 2, 2.3))), matRockDark);
        plinth.position.set(sgn * (L.wallW * 0.5 - L.pierW * 0.5 - 0.035), 0.17, 0);
        animGroup.add(plinth);
    }
    pierGeo.dispose();

    const crownGeo = makeRoundedBox(L.wallW, L.crownH, L.archD - 0.02, 0.016, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const ceilingCrown = markNamedPart(makeMesh('rock_ceiling_crown', crownGeo, matRockMain));
    ceilingCrown.position.set(0, L.archH - L.crownH * 0.5, 0);
    animGroup.add(ceilingCrown);
    crownGeo.dispose();

    const halfOuterX = 0.976;
    const halfOpenX = L.openW * 0.5;
    const archTopY = L.archH - L.crownH + 0.06;
    const archPts = [[-halfOuterX, 0.02], [-halfOpenX, 0.02], [-halfOpenX, L.springY]];
    const archSteps = 10;
    for (let i = 1; i < archSteps; i++) {
        const theta = Math.PI - (i / archSteps) * Math.PI;
        const jRad = (i % 2 === 0 ? 0.018 : -0.014);
        const ax = Math.cos(theta) * (halfOpenX + jRad);
        const ay = L.springY + Math.sin(theta) * (L.archRise + jRad);
        archPts.push([ax, ay]);
    }
    archPts.push([halfOpenX, L.springY], [halfOpenX, 0.02], [halfOuterX, 0.02], [halfOuterX, archTopY], [-halfOuterX, archTopY]);

    const archExtrudeGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(archPts, L.archD - 0.08, 0.016, { axis: 'z', cornerRadius: 0.018, bevelSegments: 2 })));
    const archVault = markNamedPart(makeMesh('rock_arch_vault', archExtrudeGeo, matRockMain));
    archVault.position.set(0, 0, 0);
    animGroup.add(archVault);
    archExtrudeGeo.dispose();

    const buttressSpecs = [
        { name: 'rock_buttress_fl', x: -0.78, y: 1.05, z: L.archD * 0.5 - 0.03, sx: 0.34, sy: 0.88, sz: 0.16, rz: 0.06 },
        { name: 'rock_buttress_fr', x: 0.77, y: 1.18, z: L.archD * 0.5 - 0.03, sx: 0.36, sy: 0.96, sz: 0.18, rz: -0.05 },
        { name: 'rock_buttress_bl', x: -0.77, y: 1.22, z: -(L.archD * 0.5 - 0.03), sx: 0.36, sy: 0.92, sz: 0.17, rz: -0.05 },
        { name: 'rock_buttress_br', x: 0.78, y: 1.02, z: -(L.archD * 0.5 - 0.03), sx: 0.34, sy: 0.86, sz: 0.16, rz: 0.06 }
    ];
    for (let i = 0; i < buttressSpecs.length; i++) {
        const b = buttressSpecs[i];
        const geo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.5, { wSeg: 7, hSeg: 6, amp: 0.14, freq: 2.2, scaleX: b.sx, scaleY: b.sy, scaleZ: b.sz, seed: 11 + i * 7 })));
        const m = makeMesh(b.name, geo, i % 2 === 0 ? matRockDark : matRockAccent);
        m.position.set(b.x, b.y, b.z);
        m.rotation.set(0, 0, b.rz);
        animGroup.add(m);
        geo.dispose();
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const haunchGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.45, { wSeg: 7, hSeg: 6, amp: 0.16, freq: 2.4, scaleX: 0.38, scaleY: 0.44, scaleZ: L.archD * 0.84, seed: sgn > 0 ? 31 : 47 })));
        const haunch = markNamedPart(makeMesh(`rock_haunch_${tag}`, haunchGeo, matRockDark));
        haunch.position.set(sgn * 0.72, L.springY + 0.12, 0);
        haunch.rotation.set(0, 0, -sgn * 0.18);
        animGroup.add(haunch);
        haunchGeo.dispose();
    }

    const ribZs = [-L.archD * 0.32, 0, L.archD * 0.32];
    for (let i = 0; i < ribZs.length; i++) {
        const rz = ribZs[i];
        const ribGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(1.56, 0.20, 0.24, 0.03, 2, 2.3)));
        const rib = markNamedPart(makeMesh(`rock_vault_rib_${i + 1}`, ribGeo, i === 1 ? matRockDark : matRockAccent));
        rib.position.set((i - 1) * 0.04, L.springY + L.archRise + 0.08, rz);
        rib.rotation.set((rand() - 0.5) * 0.05, 0, (rand() - 0.5) * 0.06);
        animGroup.add(rib);
        ribGeo.dispose();
    }

    const capSpecs = [
        { x: -0.46, z: 0.18, sx: 0.62, sy: 0.20, sz: 0.78, seed: 61 },
        { x: 0.38, z: -0.14, sx: 0.68, sy: 0.24, sz: 0.82, seed: 73 },
        { x: -0.05, z: -0.26, sx: 0.54, sy: 0.18, sz: 0.64, seed: 89 }
    ];
    for (let i = 0; i < capSpecs.length; i++) {
        const c = capSpecs[i];
        const capGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.5, { wSeg: 7, hSeg: 5, amp: 0.14, freq: 2.1, scaleX: c.sx, scaleY: c.sy, scaleZ: c.sz, seed: c.seed })));
        const cap = makeMesh(`rock_crown_ridge_${i + 1}`, capGeo, i === 1 ? matRockAccent : matRockDark);
        cap.position.set(c.x, L.archH + 0.04, c.z);
        animGroup.add(cap);
        capGeo.dispose();
    }

    const rubbleSpecs = [
        { x: -0.60, z: L.archD * 0.32, r: 0.14, sy: 0.65, seed: 101 },
        { x: 0.58, z: -L.archD * 0.28, r: 0.16, sy: 0.60, seed: 109 },
        { x: -0.56, z: -L.archD * 0.34, r: 0.12, sy: 0.70, seed: 113 },
        { x: 0.62, z: L.archD * 0.26, r: 0.13, sy: 0.62, seed: 127 }
    ];
    for (let i = 0; i < rubbleSpecs.length; i++) {
        const rb = rubbleSpecs[i];
        const rGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rb.r, { wSeg: 6, hSeg: 5, amp: 0.18, freq: 2.5, scaleX: 1.15, scaleY: rb.sy, scaleZ: 1.05, seed: rb.seed })));
        const rm = makeMesh(`rock_rubble_${i + 1}`, rGeo, i % 2 === 0 ? matRockDark : matRockAccent);
        rm.position.set(rb.x, rb.r * rb.sy * 0.55, rb.z);
        animGroup.add(rm);
        rGeo.dispose();
    }

    const veinGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.085, 0)));
    for (const [vi, vx, vy, vz] of [[1, -0.61, 1.48, 0.24], [2, 0.61, 1.76, -0.18]]) {
        const vein = makeMesh(`cave_mineral_vein_${vi}`, veinGeo, matCrystal);
        vein.position.set(vx, vy, vz);
        vein.scale.set(0.65, 1.35, 0.85);
        vein.rotation.set(0.25, vi * 0.8, vx > 0 ? 0.32 : -0.32);
        animGroup.add(vein);
    }
    veinGeo.dispose();

    if (hasTimberSupport) {
        const postH = L.springY + 0.10;
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.timberPostW, postH, L.timberPostW, 0.012, 1, 2.5));
        const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.timberPostW + 0.026, 0.09, L.timberPostW + 0.026, 0.008, 1, 2.7));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const post = markNamedPart(makeMesh(`timber_post_${tag}`, postGeo, matTimber));
            post.position.set(sgn * L.timberPostX, postH * 0.5, L.timberFrontZ);
            animGroup.add(post);

            const collarBot = makeMesh(`iron_collar_bot_${tag}`, collarGeo, matIron);
            collarBot.position.set(sgn * L.timberPostX, 0.22, L.timberFrontZ);
            const collarTop = makeMesh(`iron_collar_top_${tag}`, collarGeo, matIron);
            collarTop.position.set(sgn * L.timberPostX, postH - 0.16, L.timberFrontZ);
            animGroup.add(collarBot, collarTop);

            makeStrutBetween(`timber_brace_${tag}`, [sgn * L.timberPostX, postH - 0.56, L.timberFrontZ], [sgn * 0.18, postH + 0.02, L.timberFrontZ], 0.055, matTimber, { embed: 0.03, radialSeg: 6, parent: animGroup });

            const stringer = makeMesh(`timber_stringer_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.11, L.archD - 0.16, 0.010, 1, 2.5)), matTimber);
            stringer.position.set(sgn * (L.timberPostX - 0.04), postH + 0.08, 0);
            animGroup.add(stringer);
        }
        postGeo.dispose();
        collarGeo.dispose();

        const lintelW = L.timberPostX * 2 + L.timberPostW + 0.08;
        const lintel = markNamedPart(makeMesh('timber_lintel_top', bakeConvexEdgeHighlight(makeRoundedBox(lintelW, 0.15, L.timberPostW + 0.03, 0.012, 1, 2.5)), matTimber));
        lintel.position.set(0, postH + 0.04, L.timberFrontZ);
        animGroup.add(lintel);

        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20, 0.17, L.timberPostW + 0.046, 0.008, 1, 2.8));
        const plateMid = makeMesh('iron_lintel_plate', plateGeo, matIron);
        plateMid.position.set(0, postH + 0.04, L.timberFrontZ);
        animGroup.add(plateMid);
        plateGeo.dispose();

        const placard = markNamedPart(makeMesh('mine_sector_placard', makeRoundedBox(0.26, 0.14, 0.028, 0.006, 1, 2.6), matTimber));
        placard.position.set(-L.timberPostX, 1.62, L.timberFrontZ + L.timberPostW * 0.5 + 0.012);
        animGroup.add(placard);
        mountSurfaceDecal('mine_sector_sign_decal', placard, matSignDecal, [0.23, 0.115], { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

        const lx = L.timberPostX - 0.02;
        const ly = 1.92;
        const lz = L.timberFrontZ + L.timberPostW * 0.5 + 0.12;
        makeStrutBetween('lantern_bracket_arm', [lx, ly + 0.08, L.timberFrontZ], [lx, ly + 0.08, lz], 0.014, matIron, { embed: 0.02, radialSeg: 6, parent: animGroup });
        const lanternHoodGeo = makeLatheProfile([[0, 0.08], [0.065, 0.03], [0.072, 0.0], [0, 0.0]], 8);
        const lanternHood = markNamedPart(makeMesh('miner_lantern_hood', lanternHoodGeo, matBrass));
        lanternHood.position.set(lx, ly + 0.01, lz);
        const lanternBase = makeMesh('miner_lantern_base', makeLatheProfile([[0, 0.0], [0.058, 0.0], [0.052, 0.035], [0, 0.035]], 8), matBrass);
        lanternBase.position.set(lx, ly - 0.145, lz);
        const lanternGlass = makeMesh('miner_lantern_glass', makeLatheProfile([[0, -0.06], [0.048, -0.055], [0.050, 0.055], [0, 0.06]], 8), matLanternGlass, false);
        lanternGlass.position.set(lx, ly - 0.05, lz);
        const lanternCore = makeMesh('miner_lantern_core', makeFaceted(new THREE.OctahedronGeometry(0.028, 0)), matCrystal, false);
        lanternCore.position.set(lx, ly - 0.05, lz);
        animGroup.add(lanternHood, lanternBase, lanternGlass, lanternCore);
        lanternHoodGeo.dispose();
    }

    if (hasStalactites) {
        const stalSpecs = [
            { x: -0.34, z: -0.18, len: 0.42, rBase: 0.078 },
            { x: -0.14, z: 0.24, len: 0.34, rBase: 0.062 },
            { x: 0.08, z: -0.34, len: 0.46, rBase: 0.082 },
            { x: 0.26, z: 0.16, len: 0.32, rBase: 0.064 },
            { x: 0.44, z: -0.12, len: 0.28, rBase: 0.058 },
            { x: -0.46, z: 0.30, len: 0.26, rBase: 0.054 }
        ];
        for (let i = 0; i < stalSpecs.length; i++) {
            const st = stalSpecs[i];
            const stGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                [0, -st.len], [st.rBase * 0.22, -st.len * 0.72], [st.rBase * 0.62, -st.len * 0.36], [st.rBase, 0], [0, 0]
            ], 6)));
            const stMesh = markNamedPart(makeMesh(`cave_stalactite_${i + 1}`, stGeo, i % 2 === 0 ? matRockDark : matRockMain));
            stMesh.position.set(st.x, evalVaultY(st.x) + 0.05, st.z);
            stMesh.rotation.set((rand() - 0.5) * 0.06, i * 0.7, (rand() - 0.5) * 0.06);
            animGroup.add(stMesh);
            stGeo.dispose();
        }

        for (const [si, sx, sz, sLen, rBase] of [[1, -0.58, 0.10, 0.34, 0.082], [2, 0.58, -0.14, 0.28, 0.074]]) {
            const smGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                [0, 0], [rBase, 0], [rBase * 0.66, sLen * 0.45], [rBase * 0.24, sLen * 0.80], [0, sLen]
            ], 6)));
            const sm = makeMesh(`cave_stalagmite_${si}`, smGeo, matRockDark);
            sm.position.set(sx, 0, sz);
            animGroup.add(sm);
            smGeo.dispose();
        }

        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [0.042, 0.02], [0.036, 0.16], [0, 0.24]
        ], 5)));
        const shardSpecs = [
            { x: -0.50, y: L.springY - 0.08, z: -0.14, rx: 0.22, rz: -0.68, s: 1.0 },
            { x: -0.48, y: L.springY - 0.14, z: -0.04, rx: -0.18, rz: -0.92, s: 0.78 },
            { x: 0.50, y: L.springY - 0.04, z: 0.22, rx: -0.20, rz: 0.72, s: 0.95 },
            { x: 0.48, y: L.springY - 0.12, z: 0.30, rx: 0.16, rz: 0.95, s: 0.72 }
        ];
        for (let i = 0; i < shardSpecs.length; i++) {
            const sh = shardSpecs[i];
            const shard = makeMesh(`cave_crystal_shard_${i + 1}`, shardGeo, matCrystal);
            shard.position.set(sh.x, sh.y, sh.z);
            shard.rotation.set(sh.rx, i * 0.6, sh.rz);
            shard.scale.setScalar(sh.s);
            animGroup.add(shard);
        }
        shardGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, L.archD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(pierMeshes[0], { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierMeshes[1], { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([ceilingCrown, archVault], { name: 'col_ceiling_vault', type: 'box', parentNode: animGroup, layer: 'architecture' });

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