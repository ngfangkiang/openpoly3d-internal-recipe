// Asset: comedy_club_brick_wall | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Blueprint: 2.000m seamless modular comedy club stage brick wall with 3-tier dado/brick/cornice,
// sculpted running-bond relief bricks, neon marquee + gooseneck spots / velvet curtains, and backstage conduit.

export const meta = {
    id: 'comedy_club_brick_wall',
    name: 'Comedy Club Brick Wall',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'stage_backdrop', 'neon_signage'],
    sceneTags: ['comedy_club', 'brick_wall', 'stage', 'neon', 'modular', 'interior', 'venue'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_red_brick', options: ['classic_red_brick', 'smoky_cellar_brick', 'vintage_loft_whitewash'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        brickReliefRows: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        stageTrimStyle: { type: 'select', group: 'structure', default: 'neon_and_spots', options: ['neon_and_spots', 'velvet_curtains', 'bare_brick'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Classic Club Stage', values: { colorway: 'classic_red_brick', accentColor: '', wallHeight: 3.0, brickReliefRows: 5, stageTrimStyle: 'neon_and_spots', nightMode: false } },
        compact_min: { label: 'Compact Bare Brick', values: { colorway: 'classic_red_brick', accentColor: '', wallHeight: 2.6, brickReliefRows: 3, stageTrimStyle: 'bare_brick', nightMode: false } },
        grand_max: { label: 'Grand Cellar Wall', values: { colorway: 'smoky_cellar_brick', accentColor: '', wallHeight: 3.4, brickReliefRows: 7, stageTrimStyle: 'neon_and_spots', nightMode: false } },
        night_or_state: { label: 'Showtime Neon Night', values: { colorway: 'classic_red_brick', accentColor: '#FF3B6B', wallHeight: 3.0, brickReliefRows: 6, stageTrimStyle: 'neon_and_spots', nightMode: true } },
        alt_silhouette: { label: 'Loft Velvet Drapes', values: { colorway: 'vintage_loft_whitewash', accentColor: '#00E5FF', wallHeight: 3.2, brickReliefRows: 5, stageTrimStyle: 'velvet_curtains', nightMode: false } }
    },
    relatedAssets: ['vintage_stage_mic_stand', 'comedy_club_bar_stool', 'neon_marquee_signboard', 'velvet_stage_curtain_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSubdividedSheet, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_red_brick', 'smoky_cellar_brick', 'vintage_loft_whitewash'], 'classic_red_brick');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const brickReliefRows = clampInt(options.brickReliefRows, 3, 7, 5);
    const stageTrimStyle = pick(options.stageTrimStyle, ['neon_and_spots', 'velvet_curtains', 'bare_brick'], 'neon_and_spots');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, brickReliefRows, stageTrimStyle, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        classic_red_brick: {
            brick: '#9E4739', brickAlt: '#7C352A', mortar: '#594E47', wood: '#5E3A22',
            curtain: '#8C1D2C', iron: '#2E333B', brass: '#D4A24C', neon: '#FF3B6B', spotBulb: '#FFE09E', posterBg: '#F4E7CE'
        },
        smoky_cellar_brick: {
            brick: '#6E3B33', brickAlt: '#522A25', mortar: '#3F3936', wood: '#42291A',
            curtain: '#5E1929', iron: '#262B33', brass: '#C99642', neon: '#FF9E2C', spotBulb: '#FFD480', posterBg: '#EAD9BC'
        },
        vintage_loft_whitewash: {
            brick: '#C9BFB4', brickAlt: '#ADA194', mortar: '#887F76', wood: '#7B5434',
            curtain: '#2A4E6E', iron: '#353C46', brass: '#D4A24C', neon: '#00E5FF', spotBulb: '#FFF0C4', posterBg: '#F7EFE2'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_red_brick;
    const neonHex = resolveHex(accentColor, pal.neon);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.30,
        dadoH: 0.56,
        baseboardH: 0.11,
        chairRailH: 0.075,
        corniceH: 0.18,
        capH: 0.045,
        brickRows: brickReliefRows,
        hasNeonAndSpots: stageTrimStyle === 'neon_and_spots',
        hasCurtains: stageTrimStyle === 'velvet_curtains',
        hasBareBrick: stageTrimStyle === 'bare_brick',
        neonY: Math.min(wallHeight - 0.72, 2.12),
        smoothness: roleProfile.smoothness || 2.5
    });

    const matBrick = makeMat('mat_cc_brick', 'stone_mineral', {
        color: pal.brick, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', weathering: 'subtle', aoYRange: [0, L.wallH]
    });
    const matBrickAlt = makeMat('mat_cc_brick_alt', 'stone_mineral', {
        color: pal.brickAlt, roughness: 0.90, metalness: 0.02,
        microKind: 'stone', weathering: 'subtle', aoYRange: [0, L.wallH]
    });
    const matMortar = makeMat('mat_cc_mortar', 'stone_mineral', {
        color: pal.mortar, roughness: 0.92, metalness: 0.02,
        aoYRange: [0, L.wallH]
    });
    const matWood = makeMat('mat_cc_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03,
        microKind: 'wood', aoYRange: [0, L.wallH]
    });
    const matCurtain = makeMat('mat_cc_curtain', 'cloth_accent', {
        color: pal.curtain, roughness: 0.84, metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matIron = makeMat('mat_cc_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_cc_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matNeon = makeMat('mat_cc_neon', 'emissive_core', {
        color: neonHex, roughness: 0.12, metalness: 0.08,
        emissive: neonHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: neonHex, dayEmissiveIntensity: 0.42,
        nightEmissive: neonHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    const matSpotLens = makeMat('mat_cc_spot_lens', 'emissive_core', {
        color: pal.spotBulb, roughness: 0.10, metalness: 0.12,
        emissive: pal.spotBulb, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: pal.spotBulb, dayEmissiveIntensity: 0.35,
        nightEmissive: pal.spotBulb, nightEmissiveIntensity: 1.55
    });

    const matMarqueeDecal = makeCanvasDecal('mat_cc_marquee_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1B141A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = neonHex;
        ctx.lineWidth = 4;
        ctx.strokeRect(26, 26, w - 52, h - 52);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 74px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LIVE COMEDY', w * 0.5, h * 0.44, w - 76);
        ctx.fillStyle = neonHex;
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('★  OPEN MIC NIGHT  ★', w * 0.5, h * 0.75, w - 84);
    }, {
        width: 512, height: 256, roughness: 0.28, metalness: 0.05, transparent: false,
        emissive: neonHex, emissiveIntensity: nightMode ? 0.85 : 0.18,
        dayEmissive: neonHex, dayEmissiveIntensity: 0.18,
        nightEmissive: neonHex, nightEmissiveIntensity: 0.85,
        nightUseAccent: true
    });

    const matPosterDecal = makeCanvasDecal('mat_cc_poster_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.posterBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#3A261A';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#9E2A2B';
        ctx.fillRect(26, 26, w - 52, 58);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 32px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TONIGHT', w * 0.5, 56, w - 68);
        ctx.fillStyle = '#2B221E';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.48, 34, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(w * 0.5 - 6, h * 0.58, 12, 48);
        ctx.fillStyle = '#2B221E';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('STAND-UP', w * 0.5, h * 0.84, w - 56);
    }, { width: 256, height: 320, roughness: 0.58, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_red_brick;
        const nHex = rHex(applied.accentColor, p.neon);
        if (matByName.mat_cc_brick) matByName.mat_cc_brick.color.set(p.brick);
        if (matByName.mat_cc_brick_alt) matByName.mat_cc_brick_alt.color.set(p.brickAlt);
        if (matByName.mat_cc_mortar) matByName.mat_cc_mortar.color.set(p.mortar);
        if (matByName.mat_cc_wood) matByName.mat_cc_wood.color.set(p.wood);
        if (matByName.mat_cc_curtain) matByName.mat_cc_curtain.color.set(p.curtain);
        if (matByName.mat_cc_iron) matByName.mat_cc_iron.color.set(p.iron);
        if (matByName.mat_cc_brass) matByName.mat_cc_brass.color.set(p.brass);
        if (matByName.mat_cc_neon) {
            matByName.mat_cc_neon.color.set(nHex);
            setDayEmissive(matByName.mat_cc_neon, nHex, 0.42);
            setNightEmissive(matByName.mat_cc_neon, nHex, 1.65);
        }
        if (matByName.mat_cc_spot_lens) {
            matByName.mat_cc_spot_lens.color.set(p.spotBulb);
            setDayEmissive(matByName.mat_cc_spot_lens, p.spotBulb, 0.35);
            setNightEmissive(matByName.mat_cc_spot_lens, p.spotBulb, 1.55);
        }
        if (matByName.mat_cc_marquee_decal) {
            setDayEmissive(matByName.mat_cc_marquee_decal, nHex, 0.18);
            setNightEmissive(matByName.mat_cc_marquee_decal, nHex, 0.85);
        }
    });

    // 1. Primary 3-Tier Seamless 2.000m Wall Structure (flatAxes: ['x'] for zero V-groove seams)
    const dadoBodyH = L.dadoH - L.baseboardH;
    const baseboard = markNamedPart(makeMesh(
        'wall_baseboard',
        makeRoundedBox(L.wallW, L.baseboardH, L.wallD + 0.056, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matMortar
    ));
    baseboard.position.set(0, L.baseboardH * 0.5, 0);
    animGroup.add(baseboard);

    const dadoBase = markNamedPart(makeMesh(
        'wall_dado_base',
        makeRoundedBox(L.wallW, dadoBodyH, L.wallD + 0.036, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matWood
    ));
    dadoBase.position.set(0, L.baseboardH + dadoBodyH * 0.5, 0);
    animGroup.add(dadoBase);

    const chairRail = markNamedPart(makeMesh(
        'wall_chair_rail',
        makeRoundedBox(L.wallW, L.chairRailH, L.wallD + 0.068, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matWood
    ));
    chairRail.position.set(0, L.dadoH + L.chairRailH * 0.5, 0);
    animGroup.add(chairRail);

    const shaftBotY = L.dadoH + L.chairRailH;
    const shaftTopY = L.wallH - L.corniceH;
    const shaftH = shaftTopY - shaftBotY;
    const brickCore = markNamedPart(makeMesh(
        'wall_brick_core',
        makeRoundedBox(L.wallW, shaftH, L.wallD, 0.008, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matBrick
    ));
    brickCore.position.set(0, shaftBotY + shaftH * 0.5, 0);
    animGroup.add(brickCore);

    const corniceLowerH = L.corniceH - L.capH;
    const cornice = markNamedPart(makeMesh(
        'wall_crown_cornice',
        makeRoundedBox(L.wallW, corniceLowerH, L.wallD + 0.066, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matWood
    ));
    cornice.position.set(0, shaftTopY + corniceLowerH * 0.5, 0);
    animGroup.add(cornice);

    const topCap = markNamedPart(makeMesh(
        'wall_top_cap',
        makeRoundedBox(L.wallW, L.capH, L.wallD + 0.092, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matMortar
    ));
    topCap.position.set(0, L.wallH - L.capH * 0.5, 0);
    animGroup.add(topCap);

    // 2. Front Recessed Wainscoting Panels
    const wainscotGeo = makeRecessedPanel(0.48, 0.32, 0.034, 0.042, 0.016, 0.008);
    const dadoOuterZ = (L.wallD + 0.036) * 0.5;
    for (let i = 0; i < 3; i++) {
        const px = (i - 1) * 0.62;
        const panel = makeMesh(`dado_wainscot_panel_${i + 1}`, wainscotGeo, matWood);
        panel.position.set(px, L.baseboardH + dadoBodyH * 0.5, dadoOuterZ + 0.007);
        animGroup.add(panel);
    }
    wainscotGeo.dispose();

    // 3. Sculpted 3D Running-Bond Relief Brick Courses (Front + Back, strictly inboard of x = ±0.92)
    const brickGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.21, 0.080, 0.030, 0.009, 1, 2.4));
    const wallFrontZ = L.wallD * 0.5;
    const yStart = shaftBotY + 0.16;
    const yEnd = shaftTopY - 0.18;
    const rowSpan = Math.max(0.2, yEnd - yStart);

    for (let r = 0; r < L.brickRows; r++) {
        const t = L.brickRows > 1 ? r / (L.brickRows - 1) : 0.5;
        const rowY = yStart + t * rowSpan;
        const stagger = (r % 2 === 0) ? -0.11 : 0.11;
        const frontCols = [-0.72, -0.24, 0.24, 0.72];

        for (let c = 0; c < frontCols.length; c++) {
            const bx = frontCols[c] + stagger * 0.65;
            if (Math.abs(bx) > 0.84) continue;
            if (L.hasNeonAndSpots && Math.abs(bx) < 0.68 && Math.abs(rowY - L.neonY) < 0.34) continue;
            if (L.hasNeonAndSpots && bx < -0.32 && bx > -0.84 && Math.abs(rowY - 1.24) < 0.26) continue;
            if (L.hasCurtains && Math.abs(bx) > 0.44) continue;
            if (L.hasCurtains && Math.abs(bx) < 0.38 && Math.abs(rowY - L.neonY) < 0.32) continue;

            const matUse = ((r + c) % 3 === 0) ? matBrickAlt : matBrick;
            const bMesh = makeMesh(`brick_relief_f_${r + 1}_${c + 1}`, brickGeo, matUse);
            bMesh.position.set(bx, rowY, wallFrontZ + 0.003);
            bMesh.rotation.set((rand() - 0.5) * 0.04, (rand() - 0.5) * 0.03, (rand() - 0.5) * 0.04);
            animGroup.add(bMesh);
        }

        const backCols = (r % 2 === 0) ? [-0.62, 0.54] : [-0.18, 0.72];
        for (let bc = 0; bc < backCols.length; bc++) {
            const matUse = ((r + bc) % 2 === 0) ? matBrickAlt : matBrick;
            const backBrick = makeMesh(`brick_relief_b_${r + 1}_${bc + 1}`, brickGeo, matUse);
            backBrick.position.set(backCols[bc], rowY, -wallFrontZ - 0.003);
            backBrick.rotation.set((rand() - 0.5) * 0.04, (rand() - 0.5) * 0.03, (rand() - 0.5) * 0.04);
            animGroup.add(backBrick);
        }
    }
    brickGeo.dispose();

    // 4. Backstage Storytelling Detail (-Z: Electrical Conduit, Clamps & Junction Box)
    const conduitX = -0.44;
    const conduitZ = -wallFrontZ - 0.026;
    const conduitGeo = makeTaperedTube(
        [[conduitX, L.dadoH + 0.04, conduitZ], [conduitX, L.wallH - L.corniceH - 0.14, conduitZ], [conduitX + 0.22, L.wallH - L.corniceH - 0.14, conduitZ]],
        0.016, 14, 8
    );
    const backConduit = markNamedPart(makeMesh('backstage_conduit_pipe', conduitGeo, matIron));
    animGroup.add(backConduit);
    conduitGeo.dispose();

    const clampGeo = makeRoundedBox(0.056, 0.028, 0.044, 0.006, 1, 2.5);
    for (let ci = 0; ci < 3; ci++) {
        const cy = shaftBotY + 0.30 + ci * (shaftH * 0.34);
        const clampMesh = makeMesh(`backstage_conduit_clamp_${ci + 1}`, clampGeo, matBrass);
        clampMesh.position.set(conduitX, cy, -wallFrontZ - 0.018);
        animGroup.add(clampMesh);
    }
    clampGeo.dispose();

    const jBox = markNamedPart(makeMesh(
        'backstage_junction_box',
        makeRecessedPanel(0.24, 0.30, 0.068, 0.026, 0.024, 0.008, { upAxis: '-z' }),
        matIron
    ));
    jBox.position.set(conduitX + 0.02, shaftBotY + 0.58, -wallFrontZ - 0.022);
    animGroup.add(jBox);

    // 5. Stage Trim Variants
    if (L.hasNeonAndSpots) {
        const signFrame = markNamedPart(makeMesh(
            'comedy_neon_sign_frame',
            bakeConvexEdgeHighlight(makeRecessedPanel(1.16, 0.50, 0.066, 0.052, 0.030, 0.012)),
            matIron
        ));
        signFrame.position.set(0, L.neonY, wallFrontZ + 0.028);
        animGroup.add(signFrame);

        mountSurfaceDecal('comedy_marquee_decal', signFrame, matMarqueeDecal, [1.00, 0.35], {
            face: '+z', insideRecess: true, recessDepth: 0.030, surfaceOffset: 0.005
        });

        const boltGeo = makeLatheProfile([[0, -0.008], [0.018, -0.008], [0.018, 0.006], [0.012, 0.012], [0, 0.012]], 8);
        boltGeo.rotateX(Math.PI * 0.5);
        for (const [bi, bx, by] of [[1, -0.52, 0.19], [2, 0.52, 0.19], [3, -0.52, -0.19], [4, 0.52, -0.19]]) {
            const bolt = makeMesh(`sign_corner_bolt_${bi}`, boltGeo, matBrass);
            bolt.position.set(bx, L.neonY + by, wallFrontZ + 0.062);
            animGroup.add(bolt);
        }
        boltGeo.dispose();

        const neonZ = wallFrontZ + 0.078;
        const hw = 0.53;
        const hh = 0.20;
        const neonRingGeo = makeTaperedTube([
            [-hw, hh, neonZ], [0, hh, neonZ], [hw, hh, neonZ],
            [hw, 0, neonZ], [hw, -hh, neonZ], [0, -hh, neonZ],
            [-hw, -hh, neonZ], [-hw, 0, neonZ]
        ], 0.013, 32, 8, { closed: true });
        const neonRing = markNamedPart(makeMesh('comedy_neon_border_tube', neonRingGeo, matNeon, false));
        animGroup.add(neonRing);
        neonRingGeo.dispose();

        for (const [si, sx, sy] of [[1, -0.46, hh], [2, 0.46, hh], [3, -0.46, -hh], [4, 0.46, -hh]]) {
            makeStrutBetween(`neon_standoff_${si}`, [sx, L.neonY + sy, wallFrontZ + 0.056], [sx, L.neonY + sy, neonZ], 0.008, matBrass, { embed: 0.010, parent: animGroup });
        }

        // Overhead Stage Lighting Bar & Twin Vintage Gooseneck Spotlights
        const barY = shaftTopY - 0.10;
        const barZ = wallFrontZ + 0.15;
        const barGeo = makeTaperedTube([[-0.84, barY, barZ], [0.84, barY, barZ]], 0.018, 12, 8);
        const lightBar = markNamedPart(makeMesh('stage_lighting_bar', barGeo, matIron));
        animGroup.add(lightBar);
        barGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'l' : 'r';
            const sx = sgn * 0.56;
            makeStrutBetween(`light_bar_bracket_${tag}`, [sx, barY, wallFrontZ - 0.01], [sx, barY, barZ], 0.014, matIron, { embed: 0.015, parent: animGroup });

            const canGeo = makeLatheProfile([
                [0, -0.09], [0.048, -0.09], [0.056, -0.04], [0.076, 0.06], [0.082, 0.08], [0.068, 0.08], [0.058, 0.04], [0, 0.04]
            ], 12);
            const spotCan = markNamedPart(makeMesh(`stage_spotlight_can_${tag}`, canGeo, matIron));
            spotCan.position.set(sx, barY - 0.08, barZ + 0.04);
            spotCan.rotation.set(Math.PI * 0.68, sgn * -0.14, 0);
            animGroup.add(spotCan);
            canGeo.dispose();

            const lensGeo = makeLatheProfile([[0, 0], [0.062, 0], [0.056, 0.018], [0, 0.024]], 10);
            const spotLens = makeMesh(`stage_spotlight_lens_${tag}`, lensGeo, matSpotLens, false);
            spotLens.position.set(sx, barY - 0.11, barZ + 0.07);
            spotLens.rotation.set(Math.PI * 0.68, sgn * -0.14, 0);
            animGroup.add(spotLens);
            lensGeo.dispose();

            makeStrutBetween(`stage_spotlight_yoke_${tag}`, [sx, barY, barZ], [sx, barY - 0.08, barZ + 0.04], 0.012, matBrass, { embed: 0.012, parent: animGroup });
        }

        // Asymmetric Hero Accent: Framed Vintage "Tonight" Poster on Lower-Left + Brass Hook on Lower-Right
        const posterFrame = markNamedPart(makeMesh(
            'comedy_poster_frame',
            makeRecessedPanel(0.38, 0.46, 0.040, 0.032, 0.018, 0.008),
            matWood
        ));
        posterFrame.position.set(-0.58, 1.24, wallFrontZ + 0.016);
        posterFrame.rotation.z = 0.035;
        animGroup.add(posterFrame);

        mountSurfaceDecal('comedy_poster_decal', posterFrame, matPosterDecal, [0.30, 0.38], {
            face: '+z', insideRecess: true, recessDepth: 0.018, surfaceOffset: 0.005
        });

        const hookPlate = makeMesh('stage_cable_hook_plate', makeRoundedBox(0.12, 0.16, 0.026, 0.008, 1, 2.5), matBrass);
        hookPlate.position.set(0.62, 1.22, wallFrontZ + 0.010);
        animGroup.add(hookPlate);

        const cableCoilGeo = makeTaperedTube([
            [0.62, 1.24, wallFrontZ + 0.042], [0.69, 1.18, wallFrontZ + 0.048], [0.68, 1.06, wallFrontZ + 0.042],
            [0.62, 1.01, wallFrontZ + 0.040], [0.56, 1.06, wallFrontZ + 0.044], [0.55, 1.18, wallFrontZ + 0.048]
        ], 0.012, 20, 8, { closed: true });
        const cableCoil = makeMesh('stage_mic_cable_coil', cableCoilGeo, matIron);
        animGroup.add(cableCoil);
        cableCoilGeo.dispose();
    } else if (L.hasCurtains) {
        const rodY = shaftTopY - 0.08;
        const rodZ = wallFrontZ + 0.11;
        const rodGeo = makeTaperedTube([[-0.92, rodY, rodZ], [0.92, rodY, rodZ]], 0.018, 12, 8);
        const curtainRod = markNamedPart(makeMesh('stage_curtain_rod', rodGeo, matBrass));
        animGroup.add(curtainRod);
        rodGeo.dispose();

        for (const [bi, bx] of [[1, -0.82], [2, 0], [3, 0.82]]) {
            makeStrutBetween(`curtain_rod_bracket_${bi}`, [bx, rodY, wallFrontZ - 0.01], [bx, rodY, rodZ], 0.012, matIron, { embed: 0.015, parent: animGroup });
        }

        const drapeH = rodY - shaftBotY - 0.04;
        const drapeGeo = makeSubdividedSheet(0.42, drapeH, 0.032, {
            segX: 12, segY: 12, topWidthRatio: 0.96, bottomWidthRatio: 1.12,
            pleatAmp: 0.030, pleatCount: 4, centered: false
        });
        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'l' : 'r';
            const cx = sgn * 0.70;
            const drape = markNamedPart(makeMesh(`velvet_curtain_${tag}`, drapeGeo, matCurtain));
            drape.position.set(cx, rodY - 0.02, rodZ - 0.01);
            animGroup.add(drape);

            const tie = makeMesh(`curtain_tieback_${tag}`, makeRoundedBox(0.46, 0.056, 0.086, 0.012, 1, 2.5), matBrass);
            tie.position.set(cx, shaftBotY + drapeH * 0.44, rodZ - 0.01);
            animGroup.add(tie);
        }
        drapeGeo.dispose();

        const crestPts = [[-0.36, -0.22], [0.36, -0.22], [0.36, 0.12], [0.22, 0.24], [0, 0.28], [-0.22, 0.24], [-0.36, 0.12]];
        const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.052, 0.012, { axis: 'z', cornerRadius: 0.014 }));
        const crest = markNamedPart(makeMesh('comedy_club_crest_plaque', crestGeo, matIron));
        crest.position.set(0, L.neonY, wallFrontZ + 0.022);
        animGroup.add(crest);
        crestGeo.dispose();

        mountSurfaceDecal('comedy_crest_decal', crest, matMarqueeDecal, [0.58, 0.30], { face: '+z', surfaceOffset: 0.005 });

        const lampShade = makeMesh('plaque_picture_light', makeRoundedBox(0.44, 0.052, 0.072, 0.012, 1, 2.5), matBrass);
        lampShade.position.set(0, L.neonY + 0.34, wallFrontZ + 0.12);
        animGroup.add(lampShade);

        const lampBulb = makeMesh('plaque_picture_bulb', makeRoundedBox(0.36, 0.022, 0.036, 0.008, 1, 2.4), matSpotLens, false);
        lampBulb.position.set(0, L.neonY + 0.312, wallFrontZ + 0.12);
        animGroup.add(lampBulb);

        makeStrutBetween('plaque_light_arm', [0, L.neonY + 0.34, wallFrontZ - 0.01], [0, L.neonY + 0.34, wallFrontZ + 0.12], 0.011, matBrass, { embed: 0.015, parent: animGroup });
    } else {
        // Bare Brick Compact Variant: Compact Asymmetric "ON AIR" Stage Indicator Box
        const onAirBox = markNamedPart(makeMesh(
            'stage_on_air_box',
            makeRecessedPanel(0.42, 0.18, 0.058, 0.028, 0.022, 0.008),
            matIron
        ));
        onAirBox.position.set(0.46, L.neonY, wallFrontZ + 0.024);
        animGroup.add(onAirBox);

        const onAirLens = makeMesh('stage_on_air_lens', makeRoundedBox(0.34, 0.11, 0.022, 0.008, 1, 2.4), matNeon, false);
        onAirLens.position.set(0.46, L.neonY, wallFrontZ + 0.044);
        animGroup.add(onAirLens);
    }

    // 6. Standard 2m Modular Snap Sockets & Analytical Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, 1.32, wallFrontZ + 0.02], [0, 0, 0], { accepts: ['prop_small'] });
    addAutoCollider(animGroup, { name: 'col_comedy_brick_wall', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}