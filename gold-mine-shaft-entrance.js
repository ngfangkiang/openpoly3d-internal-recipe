// Asset: gold_mine_shaft_entrance | Pack: wild_west | OpenPoly3D V1.0 Recipe
// Standalone frontier gold mine shaft entrance diorama with timber portal, rails, gold veins, lantern, and optional hoist.
// Rig: static_diorama | Pivot: bottom-center | Align: bottom-only

export const meta = {
    id: 'gold_mine_shaft_entrance',
    name: 'Gold Mine Shaft Entrance',
    pack: 'wild_west',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['mine', 'gold_mine', 'shaft', 'entrance', 'wild_west', 'frontier', 'mining', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'canyon_ochre', options: ['canyon_ochre', 'granite_slate', 'crimson_mesa'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        portalWidth: { type: 'number', group: 'proportion', default: 4.4, min: 3.8, max: 5.0, step: 0.3 },
        hasHoistAndProps: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Canyon Gold Mine', values: { colorway: 'canyon_ochre', accentColor: '', portalWidth: 4.4, hasHoistAndProps: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Slate Tunnel', values: { colorway: 'granite_slate', accentColor: '', portalWidth: 3.8, hasHoistAndProps: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Mesa Excavation', values: { colorway: 'crimson_mesa', accentColor: '', portalWidth: 5.0, hasHoistAndProps: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Shaft', values: { colorway: 'canyon_ochre', accentColor: '#FF9E2C', portalWidth: 4.7, hasHoistAndProps: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Bare Portal', values: { colorway: 'granite_slate', accentColor: '#FFB833', portalWidth: 4.7, hasHoistAndProps: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['frontier_mine_ore_cart', 'stylized_miner_lantern', 'wild_west_water_tower', 'frontier_pickaxe_prop'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, makeSmoothBlob, makeImplicitBlob, makeTaperedTube,
        makeFaceted, makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['canyon_ochre', 'granite_slate', 'crimson_mesa'], 'canyon_ochre');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const portalWidth = clamp(options.portalWidth, 3.8, 5.0, 4.4);
    const hasHoistAndProps = options.hasHoistAndProps !== undefined ? Boolean(options.hasHoistAndProps) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, portalWidth, hasHoistAndProps, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        canyon_ochre: { rock: '#B8784E', rockDark: '#6A4430', dirt: '#D4A46A', timber: '#8F5B32', timberDark: '#5A371E', glow: '#FF9E2C' },
        granite_slate: { rock: '#7A828E', rockDark: '#474E58', dirt: '#9C8F7E', timber: '#7E5434', timberDark: '#4E331F', glow: '#FFB038' },
        crimson_mesa: { rock: '#A8523E', rockDark: '#5E2D24', dirt: '#C9895B', timber: '#7A4726', timberDark: '#4B2A16', glow: '#FF9628' }
    };
    const pal = PALETTES[colorway] || PALETTES.canyon_ochre;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (portalWidth + 1.0) * S,
        plinthH: 0.24 * S,
        plinthD: 4.5 * S,
        wallBaseY: 0.22 * S,
        cliffW: (portalWidth + 0.15) * S,
        cliffH: 3.15 * S,
        cliffD: 2.35 * S,
        cliffZ: -0.68 * S,
        cliffTopY: 3.37 * S,
        portalOuterW: 2.32 * S,
        portalOuterH: 2.38 * S,
        portalD: 0.82 * S,
        portalFrontZ: 0.88 * S,
        postW: 0.28 * S,
        postH: 2.42 * S,
        portalPostX: 1.04 * S,
        lintelW: 2.72 * S,
        lintelH: 0.30 * S,
        lintelD: 0.34 * S,
        signW: 1.88 * S,
        signH: 0.56 * S,
        signD: 0.10 * S,
        railGauge: 0.92 * S,
        railStartZ: 0.18 * S,
        railEndZ: 2.02 * S,
        rLantern: 0.14 * S,
        rPulley: 0.24 * S,
        rBarrel: 0.24 * S
    });

    const matRock = makeMat('mat_mine_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matRockDark = makeMat('mat_mine_rock_dark', 'stone_mineral', {
        color: pal.rockDark, roughness: 0.92, metalness: 0.02, microKind: 'stone'
    });
    const matTunnelVoid = makeMat('mat_mine_tunnel_void', 'stone_mineral', {
        color: '#191618', roughness: 0.96, metalness: 0.0
    });
    const matDirt = makeMat('mat_mine_dirt', 'primary_surface', {
        color: pal.dirt, roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matTimber = makeMat('mat_mine_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.74, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matTimberDark = makeMat('mat_mine_timber_dark', 'wood_natural', {
        color: pal.timberDark, roughness: 0.78, metalness: 0.02, microKind: 'wood'
    });
    const matIron = makeMat('mat_mine_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matSteel = makeMat('mat_mine_steel', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGold = makeMat('mat_mine_gold', 'metal_hardware', {
        color: '#E8B838', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_mine_brass', 'secondary_trim', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matRope = makeMat('mat_mine_rope', 'cloth_accent', {
        color: '#C7A977', roughness: 0.84, metalness: 0.02, microKind: 'woven_basket'
    });
    const matScrub = makeMat('mat_mine_scrub', 'primary_surface', {
        color: '#5A8F49', roughness: 0.84, metalness: 0.02
    });
    const matGlass = makeMat('mat_mine_lantern_glass', 'glass_clear', {
        color: '#FFECC2', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_mine_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85,
        nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_mine_sign_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#5A371E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.strokeStyle = '#3A2312';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(26, 26, w - 52, h - 52);
        ctx2d.fillStyle = '#E8B838';
        for (const [rx, ry] of [[38, 38], [w - 38, 38], [38, h - 38], [w - 38, h - 38]]) {
            ctx2d.beginPath();
            ctx2d.arc(rx, ry, 7, 0, Math.PI * 2);
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#FFF2CC';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('GOLD MINE', w * 0.5, h * 0.44, w - 96);
        ctx2d.fillStyle = '#E8B838';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('NO. 49  ·  SHAFT A', w * 0.5, h * 0.75, w - 120);
    }, { width: 512, height: 256, roughness: 0.62, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.canyon_ochre;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mine_rock) matByName.mat_mine_rock.color.set(p.rock);
        if (matByName.mat_mine_rock_dark) matByName.mat_mine_rock_dark.color.set(p.rockDark);
        if (matByName.mat_mine_dirt) matByName.mat_mine_dirt.color.set(p.dirt);
        if (matByName.mat_mine_timber) matByName.mat_mine_timber.color.set(p.timber);
        if (matByName.mat_mine_timber_dark) matByName.mat_mine_timber_dark.color.set(p.timberDark);
        if (matByName.mat_mine_lantern_glow) {
            matByName.mat_mine_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_mine_lantern_glow, g, 0.35);
            setNightEmissive(matByName.mat_mine_lantern_glow, g, 1.85);
        }
    });

    // 1. Plinth base
    const plinth = markNamedPart(makeMesh('mine_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4), matDirt));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthTrim = makeMesh('mine_plinth_rim', makeRoundedBox(L.plinthW + 0.06 * S, 0.08 * S, L.plinthD + 0.06 * S, 0.03 * S, 2, 2.5), matRockDark);
    plinthTrim.position.set(0, 0.05 * S, 0);
    animGroup.add(plinthTrim);

    // 2. Rocky hillside core + sculpted chiseled boulders
    const cliffCore = markNamedPart(makeMesh('mine_hillside_core', makeRoundedBox(L.cliffW, L.cliffH, L.cliffD, 0.22 * S, 2, 2.35, 0.84), matRock));
    cliffCore.position.set(0, L.wallBaseY + L.cliffH * 0.5, L.cliffZ);
    animGroup.add(cliffCore);

    const cliffCap = makeMesh('mine_hillside_crest', bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [-0.95 * S, 0.05 * S, 0], r: 0.78 * S },
        { op: 'add', pos: [0.0, 0.24 * S, -0.08 * S], r: 0.92 * S },
        { op: 'add', pos: [0.98 * S, 0.08 * S, 0.04 * S], r: 0.74 * S }
    ], { resolution: 18, blend: 0.35, noiseAmp: 0.045, seed: 17 }))), matRock);
    cliffCap.position.set(0, L.wallBaseY + L.cliffH - 0.14 * S, L.cliffZ - 0.04 * S);
    animGroup.add(cliffCap);

    const boulderSpecs = [
        ['boulder_front_l', 1.62 * S, L.wallBaseY + 0.72 * S, 0.32 * S, 0.78 * S, 1.15, 1.05, 0.95, matRock],
        ['boulder_front_r', -1.66 * S, L.wallBaseY + 0.68 * S, 0.28 * S, 0.76 * S, 1.10, 1.0, 0.95, matRock],
        ['boulder_mid_l', 1.78 * S, L.wallBaseY + 1.72 * S, -0.35 * S, 0.72 * S, 1.05, 1.12, 1.0, matRockDark],
        ['boulder_mid_r', -1.74 * S, L.wallBaseY + 1.65 * S, -0.40 * S, 0.70 * S, 1.08, 1.08, 0.96, matRockDark],
        ['boulder_back_l', 1.12 * S, L.wallBaseY + 0.85 * S, -1.62 * S, 0.84 * S, 1.20, 1.02, 0.85, matRock],
        ['boulder_back_r', -1.08 * S, L.wallBaseY + 0.92 * S, -1.58 * S, 0.86 * S, 1.18, 1.10, 0.88, matRockDark],
        ['boulder_back_top', 0.18 * S, L.wallBaseY + 2.15 * S, -1.48 * S, 0.74 * S, 1.25, 0.92, 0.84, matRock]
    ];
    for (const [bName, bx, by, bz, br, sx, sy, sz, bMat] of boulderSpecs) {
        const clampedX = clamp(bx, -(L.plinthW * 0.5 - br * 0.75), L.plinthW * 0.5 - br * 0.75, bx);
        const clampedZ = clamp(bz, -(L.plinthD * 0.5 - br * 0.75), L.plinthD * 0.5 - br * 0.75, bz);
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(br, { wSeg: 9, hSeg: 7, amp: 0.14, scaleX: sx, scaleY: sy, scaleZ: sz, seed: bName.length * 13 })));
        const bMesh = makeMesh(bName, bGeo, bMat);
        bMesh.position.set(clampedX, Math.max(L.wallBaseY + br * sy * 0.45, by), clampedZ);
        bMesh.rotation.set((rand() - 0.5) * 0.08, (rand() - 0.5) * 0.3, (rand() - 0.5) * 0.08);
        animGroup.add(bMesh);
    }

    // 3. Recessed dark shaft tunnel portal
    const portalRecess = markNamedPart(makeMesh('mine_shaft_portal_recess', makeRecessedPanel(L.portalOuterW, L.portalOuterH, L.portalD, 0.24 * S, L.portalD - 0.14 * S, 0.03 * S), matRockDark));
    portalRecess.position.set(0, L.wallBaseY + L.portalOuterH * 0.5, L.portalFrontZ - L.portalD * 0.5);
    animGroup.add(portalRecess);

    const tunnelVoid = makeMesh('mine_tunnel_dark_back', makeRoundedBox(L.portalOuterW - 0.50 * S, L.portalOuterH - 0.34 * S, 0.08 * S, 0.02 * S, 1, 2.5), matTunnelVoid, false);
    tunnelVoid.position.set(0, L.wallBaseY + (L.portalOuterH - 0.34 * S) * 0.5 + 0.02 * S, L.portalFrontZ - L.portalD + 0.18 * S);
    animGroup.add(tunnelVoid);

    // Interior recessed timber support rib
    const innerRibGeo = makeRoundedBox(0.18 * S, L.portalOuterH - 0.28 * S, 0.18 * S, 0.025 * S, 1, 2.6);
    for (const sgn of [-1, 1]) {
        const rib = makeMesh(`tunnel_inner_rib_${sgn > 0 ? 'l' : 'r'}`, innerRibGeo, matTimberDark);
        rib.position.set(sgn * (L.portalPostX - 0.16 * S), L.wallBaseY + (L.portalOuterH - 0.28 * S) * 0.5, L.portalFrontZ - 0.34 * S);
        animGroup.add(rib);
    }
    innerRibGeo.dispose();
    const innerCross = makeMesh('tunnel_inner_crossbeam', makeRoundedBox(L.portalOuterW - 0.42 * S, 0.20 * S, 0.18 * S, 0.025 * S, 1, 2.6), matTimberDark);
    innerCross.position.set(0, L.wallBaseY + L.portalOuterH - 0.28 * S, L.portalFrontZ - 0.34 * S);
    animGroup.add(innerCross);

    // 4. Heavy timber portal frame, braces, iron brackets, overhang & signboard
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH, L.postW, 0.035 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const post = markNamedPart(makeMesh(`portal_timber_post_${sgn > 0 ? 'l' : 'r'}`, postGeo, matTimber));
        post.position.set(sgn * L.portalPostX, L.wallBaseY + L.postH * 0.5, L.portalFrontZ + 0.06 * S);
        post.rotation.z = sgn * -0.035;
        animGroup.add(post);

        const footBlock = makeMesh(`portal_post_foot_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(L.postW + 0.08 * S, 0.18 * S, L.postW + 0.08 * S, 0.03 * S, 1, 2.5), matRockDark);
        footBlock.position.set(sgn * L.portalPostX, L.wallBaseY + 0.09 * S, L.portalFrontZ + 0.06 * S);
        animGroup.add(footBlock);

        makeStrutBetween(
            `portal_knee_brace_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * (L.portalPostX - 0.04 * S), L.wallBaseY + L.postH - 0.72 * S, L.portalFrontZ + 0.06 * S],
            [sgn * (L.portalPostX - 0.56 * S), L.wallBaseY + L.postH - 0.04 * S, L.portalFrontZ + 0.06 * S],
            0.075 * S, matTimberDark, { parent: animGroup, embed: 0.04 * S }
        );

        const bracket = makeMesh(`portal_iron_bracket_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.32 * S, 0.34 * S, L.lintelD + 0.04 * S, 0.02 * S, 1, 2.6), matIron);
        bracket.position.set(sgn * L.portalPostX, L.wallBaseY + L.postH + 0.06 * S, L.portalFrontZ + 0.06 * S);
        animGroup.add(bracket);
    }
    postGeo.dispose();

    const lintelBeam = markNamedPart(makeMesh('portal_lintel_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.lintelW, L.lintelH, L.lintelD, 0.04 * S, 2, 2.5)), matTimber));
    lintelBeam.position.set(0, L.wallBaseY + L.postH + L.lintelH * 0.38, L.portalFrontZ + 0.06 * S);
    animGroup.add(lintelBeam);

    // Overhang timber canopy planks
    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, 0.10 * S, 0.96 * S, 0.025 * S, 2, 2.5));
    for (let i = -1; i <= 1; i++) {
        const plank = makeMesh(`portal_roof_plank_${i + 2}`, plankGeo, i === 0 ? matTimber : matTimberDark);
        plank.position.set(i * 0.86 * S, L.wallBaseY + L.postH + L.lintelH + 0.04 * S, L.portalFrontZ - 0.02 * S);
        plank.rotation.set(0.18 + (rand() - 0.5) * 0.04, 0, (rand() - 0.5) * 0.03);
        animGroup.add(plank);
    }
    plankGeo.dispose();

    // Front GOLD MINE wooden sign plaque + iron straps + 512px decal
    const signBoard = markNamedPart(makeMesh('mine_sign_board', bakeConvexEdgeHighlight(makeRoundedBox(L.signW, L.signH, L.signD, 0.025 * S, 2, 2.5)), matTimberDark));
    signBoard.position.set(0, L.wallBaseY + L.postH + L.lintelH + 0.36 * S, L.portalFrontZ + 0.20 * S);
    animGroup.add(signBoard);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `sign_strap_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.62 * S, L.wallBaseY + L.postH + L.lintelH * 0.5, L.portalFrontZ + 0.16 * S],
            [sgn * 0.62 * S, L.wallBaseY + L.postH + L.lintelH + 0.16 * S, L.portalFrontZ + 0.18 * S],
            0.024 * S, matIron, { parent: animGroup, embed: 0.03 * S }
        );
    }
    mountSurfaceDecal('mine_sign_decal', signBoard, matSignDecal, [L.signW * 0.92, L.signH * 0.86], {
        face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 5. Minecart railway sleepers & brushed steel rails
    const sleeperGeo = makeRoundedBox(1.38 * S, 0.08 * S, 0.18 * S, 0.02 * S, 1, 2.5);
    const sleeperCount = 6;
    for (let i = 0; i < sleeperCount; i++) {
        const sz = L.railStartZ + (i / (sleeperCount - 1)) * (L.railEndZ - L.railStartZ);
        const sleeper = makeMesh(`track_sleeper_${i + 1}`, sleeperGeo, matTimberDark);
        sleeper.position.set(0, L.plinthH + 0.025 * S, sz);
        sleeper.rotation.y = (rand() - 0.5) * 0.04;
        animGroup.add(sleeper);
    }
    sleeperGeo.dispose();

    const railLen = L.railEndZ - L.railStartZ + 0.22 * S;
    const railMidZ = (L.railStartZ + L.railEndZ) * 0.5;
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.075 * S, railLen, 0.015 * S, 1, 2.6));
    for (const sgn of [-1, 1]) {
        const rail = markNamedPart(makeMesh(`track_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matSteel));
        rail.position.set(sgn * (L.railGauge * 0.5), L.plinthH + 0.098 * S, railMidZ);
        animGroup.add(rail);
    }
    railGeo.dispose();

    // 6. Gold ore veins & nuggets embedded in rock faces + ore cluster
    const goldSpecs = [
        ['gold_vein_front_l', 1.38 * S, L.wallBaseY + 1.08 * S, 0.72 * S, 0.20 * S],
        ['gold_vein_front_r', -1.44 * S, L.wallBaseY + 1.24 * S, 0.66 * S, 0.18 * S],
        ['gold_vein_crest', 0.62 * S, L.wallBaseY + 2.98 * S, 0.18 * S, 0.22 * S],
        ['gold_vein_back', -0.92 * S, L.wallBaseY + 1.26 * S, -1.94 * S, 0.21 * S],
        ['gold_nugget_pile_1', -1.28 * S, L.plinthH + 0.12 * S, 1.48 * S, 0.16 * S],
        ['gold_nugget_pile_2', -1.46 * S, L.plinthH + 0.09 * S, 1.62 * S, 0.13 * S]
    ];
    for (const [gName, gx, gy, gz, gr] of goldSpecs) {
        const clampedX = clamp(gx, -(L.plinthW * 0.5 - gr), L.plinthW * 0.5 - gr, gx);
        const clampedZ = clamp(gz, -(L.plinthD * 0.5 - gr), L.plinthD * 0.5 - gr, gz);
        const gGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(gr, { wSeg: 7, hSeg: 5, amp: 0.22, scaleX: 1.2, scaleY: 0.85, scaleZ: 1.0, seed: gName.length * 19 })));
        const gMesh = makeMesh(gName, gGeo, matGold);
        gMesh.position.set(clampedX, gy, clampedZ);
        animGroup.add(gMesh);
    }

    // 7. Hero asymmetric hanging brass miner's lantern on viewer-right (-X) portal post
    const lanX = -L.portalPostX - 0.18 * S;
    const lanHookY = L.wallBaseY + 2.02 * S;
    const lanZ = L.portalFrontZ + 0.42 * S;
    makeStrutBetween('lantern_bracket_arm', [-L.portalPostX, lanHookY, L.portalFrontZ + 0.06 * S], [lanX, lanHookY, lanZ], 0.028 * S, matIron, { parent: animGroup, embed: 0.03 * S });
    makeStrutBetween('lantern_bracket_brace', [-L.portalPostX, lanHookY - 0.30 * S, L.portalFrontZ + 0.06 * S], [lanX, lanHookY - 0.02 * S, lanZ - 0.08 * S], 0.020 * S, matIron, { parent: animGroup, embed: 0.03 * S });
    makeStrutBetween('lantern_chain', [lanX, lanHookY, lanZ], [lanX, lanHookY - 0.22 * S, lanZ], 0.014 * S, matIron, { parent: animGroup, embed: 0.015 * S });

    const lanY = lanHookY - 0.42 * S;
    const lanCapGeo = makeLatheProfile([
        [0, 0.18 * S], [0.05 * S, 0.17 * S], [0.16 * S, 0.10 * S], [0.18 * S, 0.08 * S], [0, 0.08 * S]
    ], 12);
    const lanCap = markNamedPart(makeMesh('miner_lantern_cap', lanCapGeo, matBrass));
    lanCap.position.set(lanX, lanY, lanZ);
    animGroup.add(lanCap);

    const lanBaseGeo = makeLatheProfile([
        [0, -0.14 * S], [0.14 * S, -0.14 * S], [0.16 * S, -0.09 * S], [0.12 * S, -0.08 * S], [0, -0.08 * S]
    ], 12);
    const lanBase = makeMesh('miner_lantern_base', lanBaseGeo, matBrass);
    lanBase.position.set(lanX, lanY, lanZ);
    animGroup.add(lanBase);

    const lanGlass = makeMesh('miner_lantern_glass', makeLatheProfile([
        [0, -0.085 * S], [0.105 * S, -0.085 * S], [L.rLantern, 0], [0.105 * S, 0.085 * S], [0, 0.085 * S]
    ], 12), matGlass, false);
    lanGlass.position.set(lanX, lanY, lanZ);
    animGroup.add(lanGlass);

    const lanCore = markNamedPart(makeMesh('miner_lantern_core', makeSmoothBlob(0.068 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 0.85, scaleY: 1.25, scaleZ: 0.85 }), matGlow, false));
    lanCore.position.set(lanX, lanY, lanZ);
    animGroup.add(lanCore);

    // Desert scrub tufts on plinth & upper terrace
    const scrubGeo = makeSmoothBlob(0.24 * S, { wSeg: 8, hSeg: 6, amp: 0.18, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.15 });
    for (const [si, sx, sy, sz] of [
        [1, -1.68 * S, L.plinthH + 0.12 * S, 1.42 * S],
        [2, 1.56 * S, L.wallBaseY + 2.48 * S, -0.45 * S]
    ]) {
        const cx = clamp(sx, -(L.plinthW * 0.5 - 0.28 * S), L.plinthW * 0.5 - 0.28 * S, sx);
        const cz = clamp(sz, -(L.plinthD * 0.5 - 0.28 * S), L.plinthD * 0.5 - 0.28 * S, sz);
        const scrub = makeMesh(`mine_desert_scrub_${si}`, scrubGeo, matScrub);
        scrub.position.set(cx, sy, cz);
        animGroup.add(scrub);
    }
    scrubGeo.dispose();

    // 8. Optional structural assembly: overhead pulley hoist, ore bucket, supply crate, barrel, pickaxe & rear vent stack
    if (hasHoistAndProps) {
        const hoistX = 1.28 * S;
        const hoistY = L.wallBaseY + 2.86 * S;
        const hoistZ = L.portalFrontZ + 0.54 * S;

        const hoistBeam = markNamedPart(makeMesh('hoist_cantilever_beam', bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.20 * S, 1.52 * S, 0.03 * S, 2, 2.5)), matTimber));
        hoistBeam.position.set(hoistX, hoistY, hoistZ - 0.44 * S);
        animGroup.add(hoistBeam);

        makeStrutBetween('hoist_support_brace', [hoistX, hoistY - 0.72 * S, L.portalFrontZ - 0.18 * S], [hoistX, hoistY - 0.06 * S, hoistZ - 0.12 * S], 0.055 * S, matTimberDark, { parent: animGroup, embed: 0.04 * S });

        const pulleyY = hoistY - 0.30 * S;
        makeStrutBetween('hoist_clevis', [hoistX, hoistY - 0.08 * S, hoistZ], [hoistX, pulleyY, hoistZ], 0.032 * S, matIron, { parent: animGroup, embed: 0.02 * S });

        const pulleyGeo = makeLatheProfile([
            [0, -0.055 * S], [L.rPulley, -0.055 * S], [L.rPulley * 0.78, 0], [L.rPulley, 0.055 * S], [0, 0.055 * S]
        ], 14);
        const pulleyWheel = markNamedPart(makeMesh('hoist_pulley_wheel', pulleyGeo, matBrass));
        pulleyWheel.position.set(hoistX, pulleyY, hoistZ);
        pulleyWheel.rotation.z = -Math.PI * 0.5;
        animGroup.add(pulleyWheel);

        const bucketY = L.plinthH + 0.24 * S;
        const rope = makeMesh('hoist_rope', makeTaperedTube([
            [hoistX, pulleyY, hoistZ],
            [hoistX, (pulleyY + bucketY) * 0.5, hoistZ + 0.02 * S],
            [hoistX, bucketY + 0.18 * S, hoistZ]
        ], 0.026 * S, 10, 8), matRope);
        animGroup.add(rope);

        const bucket = markNamedPart(makeMesh('hoist_ore_bucket', makeLatheProfile([
            [0, -0.24 * S], [0.22 * S, -0.24 * S], [0.28 * S, 0.22 * S], [0.24 * S, 0.22 * S], [0, 0.14 * S]
        ], 12), matTimberDark));
        bucket.position.set(hoistX, bucketY, hoistZ);
        animGroup.add(bucket);

        const bucketGold = makeMesh('hoist_bucket_gold', bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.18 * S, { wSeg: 7, hSeg: 5, amp: 0.22, scaleX: 1.1, scaleY: 0.7, scaleZ: 1.1, seed: 41 }))), matGold);
        bucketGold.position.set(hoistX, bucketY + 0.19 * S, hoistZ);
        animGroup.add(bucketGold);

        // Wooden barrel + iron hoops on left-front plinth
        const barrelX = clamp(1.62 * S, -(L.plinthW * 0.5 - 0.34 * S), L.plinthW * 0.5 - 0.34 * S, 1.62 * S);
        const barrelZ = clamp(1.52 * S, -(L.plinthD * 0.5 - 0.34 * S), L.plinthD * 0.5 - 0.34 * S, 1.52 * S);
        const barrel = markNamedPart(makeMesh('mine_supply_barrel', makeLatheProfile([
            [0, -0.34 * S], [L.rBarrel * 0.86, -0.34 * S], [L.rBarrel, 0], [L.rBarrel * 0.86, 0.34 * S], [0, 0.34 * S]
        ], 12), matTimber));
        barrel.position.set(barrelX, L.plinthH + 0.32 * S, barrelZ);
        animGroup.add(barrel);

        for (const hy of [-0.18 * S, 0.18 * S]) {
            const hoop = makeMesh(`barrel_hoop_${hy > 0 ? 'top' : 'bot'}`, makeLatheProfile([
                [0, -0.025 * S], [L.rBarrel * 1.02, -0.025 * S], [L.rBarrel * 1.02, 0.025 * S], [0, 0.025 * S]
            ], 12), matIron);
            hoop.position.set(barrelX, L.plinthH + 0.32 * S + hy, barrelZ);
            animGroup.add(hoop);
        }

        // Timber supply crate on right-front plinth
        const crateX = clamp(-1.54 * S, -(L.plinthW * 0.5 - 0.36 * S), L.plinthW * 0.5 - 0.36 * S, -1.54 * S);
        const crateZ = clamp(1.06 * S, -(L.plinthD * 0.5 - 0.36 * S), L.plinthD * 0.5 - 0.36 * S, 1.06 * S);
        const crate = markNamedPart(makeMesh('mine_supply_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.52 * S, 0.56 * S, 0.03 * S, 2, 2.5)), matTimber));
        crate.position.set(crateX, L.plinthH + 0.24 * S, crateZ);
        crate.rotation.y = 0.22;
        animGroup.add(crate);

        // Leaned miner's pickaxe resting against left portal post
        const pickBase = [L.portalPostX + 0.34 * S, L.plinthH, L.portalFrontZ + 0.26 * S];
        const pickTop = [L.portalPostX + 0.12 * S, L.plinthH + 0.96 * S, L.portalFrontZ + 0.14 * S];
        makeStrutBetween('miner_pickaxe_handle', pickBase, pickTop, 0.028 * S, matTimberDark, { parent: animGroup, embed: 0.02 * S });
        const pickBladePts = [
            [-0.28 * S, -0.05 * S], [-0.08 * S, 0.04 * S], [0.08 * S, 0.04 * S],
            [0.28 * S, -0.05 * S], [0.06 * S, -0.02 * S], [-0.06 * S, -0.02 * S]
        ];
        const pickHead = makeMesh('miner_pickaxe_head', bakeConvexEdgeHighlight(makeBeveledExtrude(pickBladePts, 0.055 * S, 0.012 * S, { cornerRadius: 0.01 * S })), matSteel);
        pickHead.position.set(pickTop[0], pickTop[1] - 0.04 * S, pickTop[2]);
        pickHead.rotation.set(0.10, 0.45, 0.22);
        animGroup.add(pickHead);

        // Rear timber air-vent chimney for back-3/4 and top-down silhouette polish
        const ventX = -0.62 * S;
        const ventZ = L.cliffZ - 0.52 * S;
        const ventBaseY = L.wallBaseY + L.cliffH - 0.35 * S;
        const ventShaft = markNamedPart(makeMesh('mine_vent_shaft', makeRoundedBox(0.62 * S, 0.92 * S, 0.62 * S, 0.04 * S, 2, 2.5, 0.90), matTimberDark));
        ventShaft.position.set(ventX, ventBaseY + 0.46 * S, ventZ);
        animGroup.add(ventShaft);

        const ventRoof = makeMesh('mine_vent_roof', makeFlaredRoof(0.88 * S, 0.36 * S, 0.88 * S, 0.08 * S, 0.03 * S, { ridgeAxis: 'x' }), matTimber);
        ventRoof.position.set(ventX, ventBaseY + 0.90 * S, ventZ);
        animGroup.add(ventRoof);
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.railEndZ + 0.08 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.cliffTopY + 0.55 * S, L.cliffZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.portalPostX, L.wallBaseY + 1.55 * S, L.portalFrontZ + 0.22 * S], [0, 0, 0], { accepts: ['prop_small', 'tool'] });

    addAutoCollider(plinth, { name: 'col_mine_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(cliffCore, { name: 'col_mine_hillside', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}