// Asset: modular_wooden_mine_junction | Pack: cave_mining | OpenPoly3D V1.0 Recipe
// Blueprint: 2.0m x 2.0m grid-locked modular timber mine junction (4-way / T-junction / L-corner)
// Features: flat tiling floor slab, heavy oak cribbing, optional minecart frog rails, hanging lantern & shaft stencil sign

export const meta = {
    id: 'modular_wooden_mine_junction',
    name: 'Modular Wooden Mine Junction',
    pack: 'cave_mining',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'mine_tunnel_junction', 'minecart_track_crossing', 'tiling_module'],
    sceneTags: ['mine', 'cave', 'wooden', 'timber', 'junction', 'modular', 'underground', 'rails'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_pine', options: ['warm_pine', 'charred_oak', 'mossy_timber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tunnelHeight: { type: 'number', group: 'proportion', default: 2.8, min: 2.4, max: 3.2, step: 0.2 },
        junctionType: { type: 'select', group: 'structure', default: 't_junction', options: ['t_junction', 'four_way', 'l_corner'] },
        hasRails: { type: 'boolean', group: 'structure', default: true },
        hasLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Timber T-Junction', values: { colorway: 'warm_pine', accentColor: '', tunnelHeight: 2.8, junctionType: 't_junction', hasRails: true, hasLantern: true, nightMode: false } },
        compact_min: { label: 'Low Bare 4-Way', values: { colorway: 'warm_pine', accentColor: '', tunnelHeight: 2.4, junctionType: 'four_way', hasRails: false, hasLantern: false, nightMode: false } },
        grand_max: { label: 'Tall Charred Shaft', values: { colorway: 'charred_oak', accentColor: '', tunnelHeight: 3.2, junctionType: 't_junction', hasRails: true, hasLantern: true, nightMode: false } },
        night_or_state: { label: 'Lantern L-Corner Night', values: { colorway: 'warm_pine', accentColor: '#FF9E2C', tunnelHeight: 2.8, junctionType: 'l_corner', hasRails: true, hasLantern: true, nightMode: true } },
        alt_silhouette: { label: 'Mossy 4-Way Crystal', values: { colorway: 'mossy_timber', accentColor: '#00E5FF', tunnelHeight: 3.0, junctionType: 'four_way', hasRails: true, hasLantern: true, nightMode: false } }
    },
    relatedAssets: [
        'modular_wooden_mine_straight',
        'wooden_mine_ore_cart',
        'mine_shaft_support_arch',
        'hanging_miner_lantern'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_pine', 'charred_oak', 'mossy_timber'], 'warm_pine');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tunnelHeight = clamp(options.tunnelHeight, 2.4, 3.2, 2.8);
    const junctionType = pick(options.junctionType, ['t_junction', 'four_way', 'l_corner'], 't_junction');
    const hasRails = options.hasRails !== undefined ? Boolean(options.hasRails) : true;
    const hasLantern = options.hasLantern !== undefined ? Boolean(options.hasLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, tunnelHeight, junctionType, hasRails, hasLantern, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        warm_pine: { wood: '#9C6B3F', darkWood: '#6E4726', stone: '#686F7A', darkStone: '#4B525C', iron: '#3A414A', brass: '#D4A24C', glow: '#FF9E2C', ore: '#D4A24C' },
        charred_oak: { wood: '#6B4A32', darkWood: '#473020', stone: '#585E68', darkStone: '#3E434C', iron: '#2F353E', brass: '#C4923E', glow: '#FF8A2B', ore: '#E07A38' },
        mossy_timber: { wood: '#7C623E', darkWood: '#52442C', stone: '#5E6B62', darkStone: '#424D46', iron: '#353C44', brass: '#BFA054', glow: '#00E5FF', ore: '#38D6B8' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_pine;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        floorH: 0.14,
        tunnelH: tunnelHeight,
        postW: 0.20,
        postOffset: 0.85,
        plinthW: 0.26,
        plinthH: 0.20,
        headerY: tunnelHeight - 0.20,
        railGauge: 0.64,
        frogHalfW: 0.40,
        blockBackZ: junctionType === 't_junction' || junctionType === 'l_corner',
        blockRightX: junctionType === 'l_corner'
    });

    const matStone = makeMat('mat_mine_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.tunnelH],
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matDarkStone = makeMat('mat_mine_dark_stone', 'stone_mineral', {
        color: pal.darkStone, roughness: 0.90, metalness: 0.02, aoYRange: [0, L.tunnelH],
        microTexture: true, microKind: 'stone'
    });
    const matTimber = makeMat('mat_mine_timber', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, aoYRange: [0, L.tunnelH],
        microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matDarkWood = makeMat('mat_mine_dark_wood', 'wood_natural', {
        color: pal.darkWood, roughness: 0.78, metalness: 0.02, aoYRange: [0, L.tunnelH],
        microTexture: true, microKind: 'wood'
    });
    const matIron = makeMat('mat_mine_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_mine_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_mine_glass', 'glass_clear', {
        color: '#D8EEF8', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
    });
    const matLanternGlow = makeMat('mat_mine_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matOre = makeMat('mat_mine_ore', 'emissive_core', {
        color: pal.ore, roughness: 0.22, metalness: 0.38,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.08,
        dayEmissive: pal.ore, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    const signDecalMat = makeCanvasDecal('mat_mine_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#4E341D';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#FFF2D6';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SHAFT 04', w * 0.5, h * 0.38, w - 52);
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('ORE JUNCTION', w * 0.5, h * 0.72, w - 52);
    }, { width: 512, height: 256, roughness: 0.74, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_pine;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mine_stone) matByName.mat_mine_stone.color.set(p.stone);
        if (matByName.mat_mine_dark_stone) matByName.mat_mine_dark_stone.color.set(p.darkStone);
        if (matByName.mat_mine_timber) matByName.mat_mine_timber.color.set(p.wood);
        if (matByName.mat_mine_dark_wood) matByName.mat_mine_dark_wood.color.set(p.darkWood);
        if (matByName.mat_mine_brass) matByName.mat_mine_brass.color.set(p.brass);
        if (matByName.mat_mine_glow) {
            matByName.mat_mine_glow.color.set(g);
            setDayEmissive(matByName.mat_mine_glow, g, 0.35);
            setNightEmissive(matByName.mat_mine_glow, g, 1.65);
        }
        if (matByName.mat_mine_ore) {
            matByName.mat_mine_ore.color.set(p.ore);
            setDayEmissive(matByName.mat_mine_ore, p.ore, 0.08);
            setNightEmissive(matByName.mat_mine_ore, g, 0.85);
        }
    });

    // 1. Primary 2.0m x 2.0m flat-mating rock floor slab
    const floorMesh = markNamedPart(makeMesh(
        'mine_floor_slab',
        makeRoundedBox(L.tileW, L.floorH, L.tileD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x', 'z'] }),
        matStone
    ));
    floorMesh.position.set(0, L.floorH * 0.5, 0);
    animGroup.add(floorMesh);

    // Subtle inboard ballast flagstones for floor relief
    const flagCoords = [[-0.48, -0.48, 0.38, 0.34], [0.50, -0.46, 0.36, 0.32], [-0.46, 0.50, 0.34, 0.36], [0.48, 0.48, 0.38, 0.36]];
    for (let i = 0; i < flagCoords.length; i++) {
        const [fx, fz, fw, fd] = flagCoords[i];
        const flag = makeMesh(`floor_flagstone_${i + 1}`, makeRoundedBox(fw, 0.026, fd, 0.008, 1, 2.5), matDarkStone);
        flag.position.set(fx, L.floorH + 0.004, fz);
        flag.rotation.y = (rand() - 0.5) * 0.14;
        animGroup.add(flag);
    }

    // 2. Four corner timber support posts, stone plinth footings, and bolted iron collars
    const postH = L.tunnelH - L.floorH - 0.18;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postW, 0.018, 2, 2.5));
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.016, 1, 2.5));
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.036, 0.075, L.postW + 0.036, 0.008, 1, 2.8));
    const boltGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.022, 6);

    const corners = [
        { tag: 'fl', sx: 1, sz: 1 },
        { tag: 'fr', sx: -1, sz: 1 },
        { tag: 'bl', sx: 1, sz: -1 },
        { tag: 'br', sx: -1, sz: -1 }
    ];

    for (const c of corners) {
        const px = c.sx * L.postOffset;
        const pz = c.sz * L.postOffset;

        const plinth = makeMesh(`corner_plinth_${c.tag}`, plinthGeo, matDarkStone);
        plinth.position.set(px, L.floorH + L.plinthH * 0.5 - 0.015, pz);
        animGroup.add(plinth);

        const post = markNamedPart(makeMesh(`timber_post_${c.tag}`, postGeo, matTimber));
        post.position.set(px, L.floorH + postH * 0.5 - 0.01, pz);
        animGroup.add(post);

        const collarBot = makeMesh(`post_collar_bot_${c.tag}`, collarGeo, matIron);
        collarBot.position.set(px, L.floorH + L.plinthH + 0.04, pz);
        animGroup.add(collarBot);

        const collarTop = makeMesh(`post_collar_top_${c.tag}`, collarGeo, matIron);
        collarTop.position.set(px, L.headerY - 0.16, pz);
        animGroup.add(collarTop);

        const bolt = makeMesh(`post_bolt_${c.tag}`, boltGeo, matBrass);
        bolt.rotation.x = Math.PI * 0.5;
        bolt.position.set(px, L.headerY - 0.16, pz + c.sz * (L.postW * 0.5 + 0.020));
        animGroup.add(bolt);
    }
    postGeo.dispose();
    plinthGeo.dispose();
    collarGeo.dispose();
    boltGeo.dispose();

    // 3. Perimeter overhead timber cap beams (stepped heights to prevent coplanar Z-fighting)
    const beamXGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.92, 0.20, 0.21, 0.016, 2, 2.5));
    const beamZGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20, 0.17, 1.92, 0.016, 2, 2.5));
    for (const sz of [-1, 1]) {
        const b = markNamedPart(makeMesh(`header_beam_z_${sz > 0 ? 'front' : 'back'}`, beamXGeo, matTimber));
        b.position.set(0, L.headerY, sz * L.postOffset);
        animGroup.add(b);
    }
    for (const sx of [-1, 1]) {
        const b = markNamedPart(makeMesh(`header_beam_x_${sx > 0 ? 'left' : 'right'}`, beamZGeo, matDarkWood));
        b.position.set(sx * L.postOffset, L.headerY - 0.005, 0);
        animGroup.add(b);
    }
    beamXGeo.dispose();
    beamZGeo.dispose();

    // Central coffered cross-beams
    const crossX = markNamedPart(makeMesh('ceiling_cross_beam_x', makeRoundedBox(1.74, 0.15, 0.16, 0.014, 1, 2.5), matDarkWood));
    crossX.position.set(0, L.headerY + 0.01, 0);
    animGroup.add(crossX);

    const crossZ = markNamedPart(makeMesh('ceiling_cross_beam_z', makeRoundedBox(0.15, 0.13, 1.74, 0.014, 1, 2.5), matTimber));
    crossZ.position.set(0, L.headerY + 0.01, 0);
    animGroup.add(crossZ);

    // 8 diagonal timber knee braces linking posts to perimeter headers
    const braceDrop = 0.44;
    const braceReach = 0.40;
    const braceTopY = L.headerY - 0.05;
    const braceBotY = L.headerY - 0.05 - braceDrop;
    for (const c of corners) {
        const px = c.sx * L.postOffset;
        const pz = c.sz * L.postOffset;
        makeStrutBetween(
            `knee_brace_x_${c.tag}`,
            [px, braceBotY, pz],
            [px - c.sx * braceReach, braceTopY, pz],
            [0.058, 0.058], matDarkWood, { embed: 0.03, radialSeg: 6, parent: animGroup }
        );
        makeStrutBetween(
            `knee_brace_z_${c.tag}`,
            [px, braceBotY, pz],
            [px, braceTopY, pz - c.sz * braceReach],
            [0.055, 0.055], matDarkWood, { embed: 0.03, radialSeg: 6, parent: animGroup }
        );
    }

    // 4. Overhead roof cribbing / lagging planks (visible in top_down & 3/4 views)
    const plankCount = 6;
    const plankGeo = makeRoundedBox(1.88, 0.065, 0.24, 0.010, 1, 2.5);
    for (let i = 0; i < plankCount; i++) {
        const zPos = -0.78 + (i / (plankCount - 1)) * 1.56;
        const plank = makeMesh(`roof_lagging_plank_${i + 1}`, plankGeo, i % 2 === 0 ? matTimber : matDarkWood);
        plank.position.set((rand() - 0.5) * 0.03, L.tunnelH - 0.045, zPos);
        plank.rotation.y = (rand() - 0.5) * 0.03;
        animGroup.add(plank);
    }
    plankGeo.dispose();

    // Small overhead mine rubble chunks resting on roof planks for top-down richness
    const roofRockCoords = [[-0.52, -0.35, 0.16], [0.46, 0.28, 0.14], [-0.18, 0.54, 0.12]];
    for (let i = 0; i < roofRockCoords.length; i++) {
        const [rx, rz, rRock] = roofRockCoords[i];
        const rockGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(rRock, 0)));
        const rock = makeMesh(`roof_rubble_${i + 1}`, rockGeo, matDarkStone);
        rock.scale.set(1.2, 0.45, 1.0);
        rock.position.set(rx, L.tunnelH - 0.01, rz);
        rock.rotation.set(0.2 * i, 0.7 * i, 0.15);
        animGroup.add(rock);
        rockGeo.dispose();
    }

    // 5. Shored rock face walls for T-junction (-Z) and L-corner (-Z and -X)
    const wallOpenH = L.headerY - L.floorH - 0.08;
    const wallSpanW = 1.48;
    if (L.blockBackZ) {
        const backRock = markNamedPart(makeMesh(
            'shored_rock_wall_back',
            makeRecessedPanel(wallSpanW, wallOpenH, 0.20, 0.10, 0.08, 0.014, { upAxis: '+z' }),
            matDarkStone
        ));
        backRock.position.set(0, L.floorH + wallOpenH * 0.5, -0.84);
        animGroup.add(backRock);

        const lagGeo = makeRoundedBox(wallSpanW - 0.04, 0.14, 0.055, 0.008, 1, 2.5);
        for (let i = 0; i < 4; i++) {
            const ly = L.floorH + 0.34 + i * ((wallOpenH - 0.62) / 3);
            const lag = makeMesh(`back_shoring_plank_${i + 1}`, lagGeo, matDarkWood);
            lag.position.set(0, ly, -0.74);
            animGroup.add(lag);
        }
        lagGeo.dispose();

        const boulders = [[-0.38, 0.62, 0.22], [0.28, 1.18, 0.24], [-0.14, 1.65, 0.20], [0.42, 0.55, 0.18]];
        for (let i = 0; i < boulders.length; i++) {
            const [bx, by, rB] = boulders[i];
            const bGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(rB, 0)));
            const bMesh = makeMesh(`back_rock_boulder_${i + 1}`, bGeo, matStone);
            bMesh.scale.set(1.15, 0.95, 0.65);
            bMesh.position.set(bx, L.floorH + by, -0.74);
            bMesh.rotation.set(0.3 * i, 0.6 * i, 0.2);
            animGroup.add(bMesh);
            bGeo.dispose();
        }

        // Embedded ore crystal vein on back rock wall
        const oreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.095, 0)));
        for (let i = 0; i < 3; i++) {
            const ore = makeMesh(`back_ore_vein_${i + 1}`, oreGeo, matOre);
            ore.scale.set(0.7, 1.5, 0.7);
            ore.position.set(0.24 + (i - 1) * 0.09, L.floorH + 1.15 + (i % 2) * 0.07, -0.66);
            ore.rotation.set(0.45, 0.4 * i, (i - 1) * 0.35);
            animGroup.add(ore);
        }
        oreGeo.dispose();
    }

    if (L.blockRightX) {
        const rightRock = markNamedPart(makeMesh(
            'shored_rock_wall_right',
            makeRecessedPanel(0.20, wallOpenH, wallSpanW, 0.10, 0.08, 0.014, { upAxis: '+x' }),
            matDarkStone
        ));
        rightRock.position.set(-0.84, L.floorH + wallOpenH * 0.5, 0);
        animGroup.add(rightRock);

        const lagXGeo = makeRoundedBox(0.055, 0.14, wallSpanW - 0.04, 0.008, 1, 2.5);
        for (let i = 0; i < 4; i++) {
            const ly = L.floorH + 0.34 + i * ((wallOpenH - 0.62) / 3);
            const lag = makeMesh(`right_shoring_plank_${i + 1}`, lagXGeo, matDarkWood);
            lag.position.set(-0.74, ly, 0);
            animGroup.add(lag);
        }
        lagXGeo.dispose();

        const bouldersX = [[-0.32, 0.78, 0.21], [0.34, 1.32, 0.23], [0.05, 0.52, 0.19]];
        for (let i = 0; i < bouldersX.length; i++) {
            const [bz, by, rB] = bouldersX[i];
            const bGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(rB, 0)));
            const bMesh = makeMesh(`right_rock_boulder_${i + 1}`, bGeo, matStone);
            bMesh.scale.set(0.65, 0.95, 1.15);
            bMesh.position.set(-0.74, L.floorH + by, bz);
            bMesh.rotation.set(0.25, 0.5 * i, 0.3 * i);
            animGroup.add(bMesh);
            bGeo.dispose();
        }
    }

    // 6. Optional minecart rail junction with central cast-iron diamond frog plate
    if (hasRails) {
        const sleeperY = L.floorH + 0.012;
        const railY = L.floorH + 0.044;
        const railHalfG = L.railGauge * 0.5;
        const spurLen = 0.995 - L.frogHalfW;
        const spurMid = L.frogHalfW + spurLen * 0.5;

        const frogPlate = markNamedPart(makeMesh(
            'rail_junction_frog',
            bakeConvexEdgeHighlight(makeRoundedBox(L.frogHalfW * 2, 0.048, L.frogHalfW * 2, 0.010, 1, 2.6)),
            matIron
        ));
        frogPlate.position.set(0, L.floorH + 0.022, 0);
        animGroup.add(frogPlate);

        const rivetGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.018, 6);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const riv = makeMesh(`frog_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
                riv.position.set(sx * 0.30, L.floorH + 0.048, sz * 0.30);
                animGroup.add(riv);
            }
        }
        rivetGeo.dispose();

        const sleeperXGeo = makeRoundedBox(0.11, 0.038, L.railGauge + 0.24, 0.006, 1, 2.5);
        const sleeperZGeo = makeRoundedBox(L.railGauge + 0.24, 0.038, 0.11, 0.006, 1, 2.5);
        const railXGeo = bakeConvexEdgeHighlight(makeRoundedBox(spurLen, 0.044, 0.048, 0.006, 1, 2.8));
        const railZGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048, 0.044, spurLen, 0.006, 1, 2.8));

        // +Z (front) spur: always open
        for (const zOff of [0.58, 0.84]) {
            const sl = makeMesh(`sleeper_front_${zOff > 0.7 ? 2 : 1}`, sleeperZGeo, matDarkWood);
            sl.position.set(0, sleeperY, zOff);
            animGroup.add(sl);
        }
        for (const sx of [-1, 1]) {
            const rl = makeMesh(`rail_front_${sx > 0 ? 'l' : 'r'}`, railZGeo, matIron);
            rl.position.set(sx * railHalfG, railY, spurMid);
            animGroup.add(rl);
        }

        // +X (left) spur: always open
        for (const xOff of [0.58, 0.84]) {
            const sl = makeMesh(`sleeper_left_${xOff > 0.7 ? 2 : 1}`, sleeperXGeo, matDarkWood);
            sl.position.set(xOff, sleeperY, 0);
            animGroup.add(sl);
        }
        for (const sz of [-1, 1]) {
            const rl = makeMesh(`rail_left_${sz > 0 ? 'f' : 'b'}`, railXGeo, matIron);
            rl.position.set(spurMid, railY, sz * railHalfG);
            animGroup.add(rl);
        }

        // -Z (back) spur: open in four_way, buffer stop in t_junction/l_corner
        if (!L.blockBackZ) {
            for (const zOff of [-0.58, -0.84]) {
                const sl = makeMesh(`sleeper_back_${zOff < -0.7 ? 2 : 1}`, sleeperZGeo, matDarkWood);
                sl.position.set(0, sleeperY, zOff);
                animGroup.add(sl);
            }
            for (const sx of [-1, 1]) {
                const rl = makeMesh(`rail_back_${sx > 0 ? 'l' : 'r'}`, railZGeo, matIron);
                rl.position.set(sx * railHalfG, railY, -spurMid);
                animGroup.add(rl);
            }
        } else {
            const bufStop = markNamedPart(makeMesh('rail_buffer_stop_back', makeRoundedBox(L.railGauge + 0.18, 0.16, 0.12, 0.012, 1, 2.5), matTimber));
            bufStop.position.set(0, L.floorH + 0.08, -0.52);
            animGroup.add(bufStop);
        }

        // -X (right) spur: open in four_way & t_junction, buffer stop in l_corner
        if (!L.blockRightX) {
            for (const xOff of [-0.58, -0.84]) {
                const sl = makeMesh(`sleeper_right_${xOff < -0.7 ? 2 : 1}`, sleeperXGeo, matDarkWood);
                sl.position.set(xOff, sleeperY, 0);
                animGroup.add(sl);
            }
            for (const sz of [-1, 1]) {
                const rl = makeMesh(`rail_right_${sz > 0 ? 'f' : 'b'}`, railXGeo, matIron);
                rl.position.set(-spurMid, railY, sz * railHalfG);
                animGroup.add(rl);
            }
        } else {
            const bufStopX = markNamedPart(makeMesh('rail_buffer_stop_right', makeRoundedBox(0.12, 0.16, L.railGauge + 0.18, 0.012, 1, 2.5), matTimber));
            bufStopX.position.set(-0.52, L.floorH + 0.08, 0);
            animGroup.add(bufStopX);
        }

        // Asymmetric rail switch lever box tucked on front-left corner
        const switchBox = markNamedPart(makeMesh('rail_switch_box', makeRoundedBox(0.16, 0.12, 0.16, 0.010, 1, 2.6), matIron));
        switchBox.position.set(0.56, L.floorH + 0.055, 0.56);
        animGroup.add(switchBox);

        makeStrutBetween(
            'rail_switch_lever',
            [0.56, L.floorH + 0.09, 0.56],
            [0.64, L.floorH + 0.42, 0.62],
            [0.016, 0.014], matIron, { embed: 0.015, radialSeg: 6, parent: animGroup }
        );
        const leverKnob = makeMesh('rail_switch_knob', new THREE.SphereGeometry(0.032, 8, 6), matBrass);
        leverKnob.position.set(0.64, L.floorH + 0.42, 0.62);
        animGroup.add(leverKnob);

        sleeperXGeo.dispose();
        sleeperZGeo.dispose();
        railXGeo.dispose();
        railZGeo.dispose();
    }

    // 7. Directional wooden shaft signboard with painted stencil decal (front-left post)
    const signBoard = markNamedPart(makeMesh('shaft_signboard', makeRoundedBox(0.46, 0.22, 0.042, 0.008, 1, 2.5), matDarkWood));
    signBoard.position.set(0.56, 1.82, L.postOffset + 0.04);
    animGroup.add(signBoard);
    mountSurfaceDecal('shaft_sign_decal', signBoard, signDecalMat, [0.42, 0.19], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 8. Optional hanging overhead miner's lantern at central beam intersection
    if (hasLantern) {
        const hookY = L.headerY - 0.06;
        const lanternTopY = L.headerY - 0.28;
        const lanternBotY = lanternTopY - 0.28;

        makeStrutBetween(
            'lantern_chain_rod',
            [0, hookY, 0],
            [0, lanternTopY, 0],
            [0.014, 0.014], matIron, { embed: 0.02, radialSeg: 6, parent: animGroup }
        );

        const capGeo = makeLatheProfile([
            [0, 0.08], [0.04, 0.075], [0.11, 0.03], [0.125, 0.0], [0, 0.0]
        ], 12);
        const lanternCap = markNamedPart(makeMesh('lantern_brass_cap', capGeo, matBrass));
        lanternCap.position.set(0, lanternTopY - 0.06, 0);
        animGroup.add(lanternCap);
        capGeo.dispose();

        const baseGeo = makeLatheProfile([
            [0, 0.045], [0.095, 0.045], [0.105, 0.015], [0.08, 0.0], [0, 0.0]
        ], 12);
        const lanternBase = makeMesh('lantern_brass_base', baseGeo, matBrass);
        lanternBase.position.set(0, lanternBotY, 0);
        animGroup.add(lanternBase);
        baseGeo.dispose();

        const glassCylGeo = new THREE.CylinderGeometry(0.078, 0.072, 0.18, 10);
        const lanternGlass = makeMesh('lantern_glass_globe', glassCylGeo, matGlass, false);
        lanternGlass.position.set(0, lanternBotY + 0.13, 0);
        animGroup.add(lanternGlass);
        glassCylGeo.dispose();

        const coreGeo = makeFaceted(new THREE.OctahedronGeometry(0.044, 0));
        const lanternCore = markNamedPart(makeMesh('lantern_glow_core', coreGeo, matLanternGlow, false));
        lanternCore.position.set(0, lanternBotY + 0.13, 0);
        animGroup.add(lanternCore);
        coreGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
            const cx = Math.cos(ang) * 0.092;
            const cz = Math.sin(ang) * 0.092;
            makeStrutBetween(
                `lantern_cage_bar_${i + 1}`,
                [cx, lanternBotY + 0.03, cz],
                [cx, lanternTopY - 0.05, cz],
                [0.009, 0.009], matIron, { embed: 0.012, radialSeg: 6, parent: animGroup }
            );
        }
    }

    // 9. Standard 2m modular snap sockets & analytical colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], {});
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], {});
    addSocket('front_entry', animGroup, [0, 0, 1.0], [0, 0, 0], {});
    addSocket('exit_port', animGroup, [0, 0, -1.0], [0, Math.PI, 0], {});
    addSocket('tile_center', animGroup, [0, L.floorH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(floorMesh, { name: 'col_mine_floor', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(animGroup, { name: 'col_mine_frame', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}