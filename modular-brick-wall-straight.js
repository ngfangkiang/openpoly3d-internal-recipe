// Asset: modular_brick_wall_straight | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.000m seamless tiling straight brick wall with 3-tier masonry facade, relief courses, and rear utility detailing.
// Grid-locked (alignMode: 'locked', gridSnap: 2.0, no scale knob) with continuous world-height AO.

export const meta = {
    id: 'modular_brick_wall_straight',
    name: 'Modular Brick Wall Straight',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'wall_mount_surface'],
    sceneTags: ['brick', 'wall', 'modular', 'straight', 'masonry', 'building', 'urban', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'red_clay', options: ['red_clay', 'weathered_ochre', 'charcoal_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        brickReliefRows: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'corbel_cornice', options: ['stone_coping', 'corbel_cornice', 'parapet_cap'] },
        hasWallLampAndPlaque: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Classic Red Brick',
            values: { colorway: 'red_clay', accentColor: '', wallHeight: 3.0, brickReliefRows: 5, topTrimStyle: 'corbel_cornice', hasWallLampAndPlaque: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Coping Wall',
            values: { colorway: 'red_clay', accentColor: '', wallHeight: 2.6, brickReliefRows: 3, topTrimStyle: 'stone_coping', hasWallLampAndPlaque: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Ochre Parapet',
            values: { colorway: 'weathered_ochre', accentColor: '', wallHeight: 3.4, brickReliefRows: 7, topTrimStyle: 'parapet_cap', hasWallLampAndPlaque: true, nightMode: false }
        },
        night_or_state: {
            label: 'Warm Lit Brick Night',
            values: { colorway: 'red_clay', accentColor: '#FF9E2C', wallHeight: 3.0, brickReliefRows: 6, topTrimStyle: 'corbel_cornice', hasWallLampAndPlaque: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Slate Industrial Parapet',
            values: { colorway: 'charcoal_slate', accentColor: '#00E5FF', wallHeight: 3.2, brickReliefRows: 4, topTrimStyle: 'parapet_cap', hasWallLampAndPlaque: false, nightMode: false }
        }
    },
    relatedAssets: [
        'modular_brick_wall_corner',
        'modular_brick_wall_window',
        'modular_brick_wall_doorway',
        'modular_brick_pillar_post'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['red_clay', 'weathered_ochre', 'charcoal_slate'], 'red_clay');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const brickReliefRows = clampInt(options.brickReliefRows, 3, 7, 5);
    const topTrimStyle = pick(options.topTrimStyle, ['stone_coping', 'corbel_cornice', 'parapet_cap'], 'corbel_cornice');
    const hasWallLampAndPlaque = options.hasWallLampAndPlaque !== undefined ? Boolean(options.hasWallLampAndPlaque) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, brickReliefRows, topTrimStyle, hasWallLampAndPlaque, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        red_clay: {
            brick: '#A34A38',
            brickAccent: '#873A2B',
            stoneTrim: '#B8B0A4',
            dadoStone: '#8E887E',
            iron: '#363C45',
            brass: '#C99A49',
            glass: '#D6EEF8',
            glow: '#FF9E2C',
            plaqueBg: '#273545',
            plaqueInk: '#F6EFE2'
        },
        weathered_ochre: {
            brick: '#BA854C',
            brickAccent: '#9A6938',
            stoneTrim: '#C9BFA8',
            dadoStone: '#998E79',
            iron: '#3B3F46',
            brass: '#D4A24C',
            glass: '#DCF0FA',
            glow: '#FFB14A',
            plaqueBg: '#3D3126',
            plaqueInk: '#FAF2E1'
        },
        charcoal_slate: {
            brick: '#5B626E',
            brickAccent: '#464C57',
            stoneTrim: '#8A929E',
            dadoStone: '#505762',
            iron: '#2C313A',
            brass: '#B88D48',
            glass: '#B8E4F7',
            glow: '#00E5FF',
            plaqueBg: '#202630',
            plaqueInk: '#E8F2F8'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.red_clay;
    const glowHex = resolveHex(accentColor, pal.glow);

    const topCapH = topTrimStyle === 'parapet_cap' ? 0.34 : (topTrimStyle === 'corbel_cornice' ? 0.26 : 0.16);
    const dadoH = 0.44;
    const sillH = 0.064;
    const shaftBotY = dadoH + sillH;
    const shaftTopY = wallHeight - topCapH;
    const shaftH = shaftTopY - shaftBotY;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.32,
        dadoH,
        sillH,
        shaftBotY,
        shaftTopY,
        shaftH,
        topCapH,
        bayW: 1.18,
        bayH: Math.max(1.12, shaftH * 0.56),
        bayCenterY: shaftBotY + shaftH * 0.48,
        pilasterX: 0.78,
        pilasterW: 0.22,
        rPipe: 0.028,
        rBulb: 0.044,
        rBoss: 0.026
    });

    const smooth = roleProfile.smoothness || 2.5;
    const matBrick = makeMat('mat_brick_main', 'stone_mineral', {
        color: pal.brick, roughness: 0.89, metalness: 0.02, microKind: 'stone', weathering: 'subtle', aoYRange: [0, L.wallH]
    });
    const matBrickAccent = makeMat('mat_brick_accent', 'stone_mineral', {
        color: pal.brickAccent, roughness: 0.86, metalness: 0.02, microKind: 'stone', weathering: 'subtle', aoYRange: [0, L.wallH]
    });
    const matDadoStone = makeMat('mat_dado_stone', 'stone_mineral', {
        color: pal.dadoStone, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: 'subtle', aoYRange: [0, L.wallH]
    });
    const matStoneTrim = makeMat('mat_stone_trim', 'stone_mineral', {
        color: pal.stoneTrim, roughness: 0.84, metalness: 0.03, microKind: 'stone', weathering: 'subtle', aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_iron_hw', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle'
    });
    const matBrass = makeMat('mat_brass_hw', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_lamp_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const plaqueMat = makeCanvasDecal('mat_block_plaque', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.plaqueBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.plaqueInk;
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.lineWidth = 3;
        ctx.strokeRect(30, 30, w - 60, h - 60);
        ctx.fillStyle = pal.plaqueInk;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 54px sans-serif';
        ctx.fillText('BLOCK 04', w * 0.5, h * 0.42, w - 96);
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('MASONRY ROW', w * 0.5, h * 0.70, w - 96);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.18, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.red_clay;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_brick_main) matByName.mat_brick_main.color.set(p.brick);
        if (matByName.mat_brick_accent) matByName.mat_brick_accent.color.set(p.brickAccent);
        if (matByName.mat_dado_stone) matByName.mat_dado_stone.color.set(p.dadoStone);
        if (matByName.mat_stone_trim) matByName.mat_stone_trim.color.set(p.stoneTrim);
        if (matByName.mat_iron_hw) matByName.mat_iron_hw.color.set(p.iron);
        if (matByName.mat_brass_hw) matByName.mat_brass_hw.color.set(p.brass);
        if (matByName.mat_lamp_glass) matByName.mat_lamp_glass.color.set(p.glass);
        if (matByName.mat_lamp_core) {
            matByName.mat_lamp_core.color.set(g);
            setDayEmissive(matByName.mat_lamp_core, g, 0.25);
            setNightEmissive(matByName.mat_lamp_core, g, 1.55);
        }
    });

    // --- Tier 1: Stone Dado Base & Water-Table Sill (2.000m flush flat X ends) ---
    const dadoMesh = markNamedPart(makeMesh(
        'wall_dado_base',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.044, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matDadoStone
    ));
    dadoMesh.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoMesh);

    const sillMesh = markNamedPart(makeMesh(
        'wall_dado_sill',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, L.sillH, L.wallD + 0.068, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] })),
        matStoneTrim
    ));
    sillMesh.position.set(0, L.dadoH + L.sillH * 0.5, 0);
    animGroup.add(sillMesh);

    // --- Tier 2: Main Brick Shaft (2.000m flush flat X ends) ---
    const shaftMesh = markNamedPart(makeMesh(
        'wall_brick_shaft',
        makeRoundedBox(L.wallW, L.shaftH, L.wallD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matBrick
    ));
    shaftMesh.position.set(0, L.shaftBotY + L.shaftH * 0.5, 0);
    animGroup.add(shaftMesh);

    // --- Front (+Z) Recessed Masonry Bay, Pilasters, Soldier Course & Keystone ---
    const bayPanel = markNamedPart(makeMesh(
        'wall_front_recess_bay',
        makeRecessedPanel(L.bayW, L.bayH, 0.052, 0.072, 0.032, 0.008, { upAxis: '+z' }),
        matBrickAccent
    ));
    bayPanel.position.set(0, L.bayCenterY, L.wallD * 0.5 + 0.016);
    animGroup.add(bayPanel);

    const baySill = markNamedPart(makeMesh(
        'wall_bay_sill',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bayW + 0.08, 0.058, 0.074, 0.010, 1, smooth)),
        matStoneTrim
    ));
    baySill.position.set(0, L.bayCenterY - L.bayH * 0.5 - 0.024, L.wallD * 0.5 + 0.030);
    animGroup.add(baySill);

    const pilasterGeo = makeRoundedBox(L.pilasterW, L.shaftH - 0.14, 0.044, 0.010, 1, smooth);
    const pilBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.032, 0.074, 0.058, 0.010, 1, smooth));
    const pilCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.040, 0.068, 0.064, 0.010, 1, smooth));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pilasterX;
        const pil = markNamedPart(makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matBrickAccent));
        pil.position.set(px, L.shaftBotY + L.shaftH * 0.5, L.wallD * 0.5 + 0.012);
        const pBase = makeMesh(`wall_pilaster_base_${tag}`, pilBaseGeo, matStoneTrim);
        pBase.position.set(px, L.shaftBotY + 0.038, L.wallD * 0.5 + 0.018);
        const pCap = makeMesh(`wall_pilaster_cap_${tag}`, pilCapGeo, matStoneTrim);
        pCap.position.set(px, L.shaftTopY - 0.036, L.wallD * 0.5 + 0.020);
        animGroup.add(pil, pBase, pCap);
    }
    pilasterGeo.dispose();
    pilBaseGeo.dispose();
    pilCapGeo.dispose();

    const soldierGeo = makeRoundedBox(0.082, 0.155, 0.032, 0.008, 1, smooth);
    const soldierY = L.bayCenterY + L.bayH * 0.5 + 0.086;
    for (let i = 0; i < 7; i++) {
        if (i === 3) continue;
        const sx = (i - 3) * 0.162;
        const sb = makeMesh(`wall_soldier_brick_${i + 1}`, soldierGeo, i % 2 === 0 ? matBrickAccent : matBrick);
        sb.position.set(sx, soldierY, L.wallD * 0.5 + 0.014 + (rand() - 0.5) * 0.004);
        sb.rotation.z = (rand() - 0.5) * 0.025;
        animGroup.add(sb);
    }
    soldierGeo.dispose();

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.082, 0.105], [0.082, 0.105], [0.056, -0.095], [-0.056, -0.095]],
        0.058, 0.009, { axis: 'z', cornerRadius: 0.008 }
    ));
    const keystone = markNamedPart(makeMesh('wall_bay_keystone', keystoneGeo, matStoneTrim));
    keystone.position.set(0, soldierY + 0.008, L.wallD * 0.5 + 0.024);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    // --- Running-Bond Protruding Brick Relief Courses (Structure Knob: brickReliefRows) ---
    const stretcherGeo = makeRoundedBox(0.21, 0.068, 0.026, 0.007, 1, smooth);
    const headerGeo = makeRoundedBox(0.108, 0.068, 0.026, 0.007, 1, smooth);
    const rowStepY = (L.bayH - 0.24) / Math.max(1, brickReliefRows - 1);
    for (let r = 0; r < brickReliefRows; r++) {
        const ry = (L.bayCenterY - L.bayH * 0.5 + 0.12) + r * rowStepY;
        const stagger = (r % 2 === 0) ? -0.06 : 0.06;
        const xs = [-0.34 + stagger, stagger * 0.4, 0.34 + stagger];
        for (let c = 0; c < xs.length; c++) {
            const useHeader = (r + c) % 3 === 1;
            const bm = makeMesh(
                `brick_relief_r${r + 1}_c${c + 1}`,
                useHeader ? headerGeo : stretcherGeo,
                (r + c) % 2 === 0 ? matBrick : matBrickAccent
            );
            const depthBoost = 0.005 + rand() * 0.007;
            bm.position.set(xs[c], ry, L.wallD * 0.5 + 0.010 + depthBoost);
            bm.rotation.z = (rand() - 0.5) * 0.028;
            animGroup.add(bm);
        }
    }
    stretcherGeo.dispose();
    headerGeo.dispose();

    // --- Tier 3: Top Cornice / Coping (Structure Knob: topTrimStyle, flush 2.000m X) ---
    if (topTrimStyle === 'stone_coping') {
        const dripBand = markNamedPart(makeMesh(
            'coping_drip_band',
            makeRoundedBox(L.wallW, 0.056, L.wallD + 0.044, 0.009, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
            matBrickAccent
        ));
        dripBand.position.set(0, L.shaftTopY + 0.028, 0);
        const capSlab = markNamedPart(makeMesh(
            'coping_cap_slab',
            bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, 0.104, L.wallD + 0.092, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['x'] })),
            matStoneTrim
        ));
        capSlab.position.set(0, L.wallH - 0.052, 0);
        animGroup.add(dripBand, capSlab);

        const jointGrooveGeo = makeRoundedBox(0.024, 0.022, L.wallD + 0.098, 0.004, 1, smooth);
        for (const [ji, jx] of [[-0.50, 'l'], [0.50, 'r']].entries()) {
            const jBar = makeMesh(`coping_stone_seam_${jx[1]}`, jointGrooveGeo, matDadoStone);
            jBar.position.set(jx[0], L.wallH - 0.014, 0);
            animGroup.add(jBar);
        }
        jointGrooveGeo.dispose();
    } else if (topTrimStyle === 'corbel_cornice') {
        const friezeBand = markNamedPart(makeMesh(
            'cornice_frieze_band',
            makeRoundedBox(L.wallW, 0.145, L.wallD + 0.036, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
            matBrickAccent
        ));
        friezeBand.position.set(0, L.shaftTopY + 0.0725, 0);
        const corniceCap = markNamedPart(makeMesh(
            'cornice_cap_slab',
            bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, 0.115, L.wallD + 0.112, 0.015, { segments: 1, smoothness: smooth, flatAxes: ['x'] })),
            matStoneTrim
        ));
        corniceCap.position.set(0, L.wallH - 0.0575, 0);
        animGroup.add(friezeBand, corniceCap);

        const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[-0.045, 0.065], [0.045, 0.065], [0.045, -0.02], [0.022, -0.065], [-0.045, -0.065]],
            0.092, 0.008, { axis: 'x', cornerRadius: 0.006 }
        ));
        const corbelXs = [-0.76, -0.38, 0, 0.38, 0.76];
        for (let i = 0; i < corbelXs.length; i++) {
            const cbF = makeMesh(`cornice_corbel_f_${i + 1}`, corbelGeo, matStoneTrim);
            cbF.position.set(corbelXs[i], L.shaftTopY + 0.082, L.wallD * 0.5 + 0.034);
            const cbB = makeMesh(`cornice_corbel_b_${i + 1}`, corbelGeo, matStoneTrim);
            cbB.position.set(corbelXs[i], L.shaftTopY + 0.082, -(L.wallD * 0.5 + 0.034));
            cbB.rotation.y = Math.PI;
            animGroup.add(cbF, cbB);
        }
        corbelGeo.dispose();
    } else {
        const stringCourse = markNamedPart(makeMesh(
            'parapet_stringcourse',
            bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, 0.072, L.wallD + 0.086, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] })),
            matStoneTrim
        ));
        stringCourse.position.set(0, L.shaftTopY + 0.036, 0);
        const parapetWall = markNamedPart(makeMesh(
            'parapet_dwarf_wall',
            makeRoundedBox(L.wallW, 0.172, L.wallD - 0.024, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
            matBrickAccent
        ));
        parapetWall.position.set(0, L.shaftTopY + 0.072 + 0.086, 0);
        const parapetCap = markNamedPart(makeMesh(
            'parapet_saddle_cap',
            bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, 0.096, L.wallD + 0.064, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['x'] })),
            matStoneTrim
        ));
        parapetCap.position.set(0, L.wallH - 0.048, 0);
        animGroup.add(stringCourse, parapetWall, parapetCap);

        const medallionGeo = new THREE.CylinderGeometry(0.042, 0.042, 0.024, 10);
        medallionGeo.rotateX(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const med = makeMesh(`parapet_tie_medallion_${tag}`, medallionGeo, matIron);
            med.position.set(sgn * 0.52, L.shaftTopY + 0.158, L.wallD * 0.5 - 0.008);
            animGroup.add(med);
        }
        medallionGeo.dispose();
    }

    // --- Optional Front Hero Asymmetry: Bulkhead Wall Lamp (Left) & Enamel Plaque (Right) ---
    if (hasWallLampAndPlaque) {
        const lampX = -L.pilasterX;
        const lampY = L.shaftTopY - 0.42;
        const lampZ = L.wallD * 0.5 + 0.034;

        const lampPlate = markNamedPart(makeMesh(
            'lamp_backplate',
            bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.17, 0.028, 0.010, 1, smooth)),
            matIron
        ));
        lampPlate.position.set(lampX, lampY, lampZ + 0.006);
        animGroup.add(lampPlate);

        const armGeo = makeTaperedTube(
            [[lampX, lampY + 0.03, lampZ + 0.008], [lampX, lampY + 0.06, lampZ + 0.085], [lampX, lampY + 0.02, lampZ + 0.145]],
            [0.015, 0.013, 0.014], 10, 8
        );
        const lampArm = makeMesh('lamp_gooseneck_arm', armGeo, matIron);
        animGroup.add(lampArm);

        const hoodGeo = new THREE.CylinderGeometry(0.042, 0.098, 0.052, 14);
        const lampHood = markNamedPart(makeMesh('lamp_shade_hood', hoodGeo, matBrass));
        lampHood.position.set(lampX, lampY + 0.014, lampZ + 0.145);
        animGroup.add(lampHood);

        const globeGeo = new THREE.SphereGeometry(0.062, 12, 10);
        const lampGlobe = makeMesh('lamp_glass_globe', globeGeo, matGlass, false);
        lampGlobe.position.set(lampX, lampY - 0.048, lampZ + 0.145);
        animGroup.add(lampGlobe);

        const bulbGeo = new THREE.SphereGeometry(L.rBulb, 10, 8);
        const lampCore = markNamedPart(makeMesh('lamp_emissive_core', bulbGeo, matGlow, false));
        lampCore.position.set(lampX, lampY - 0.046, lampZ + 0.145);
        animGroup.add(lampCore);

        const cageRingGeo = new THREE.TorusGeometry(0.066, 0.007, 6, 14);
        cageRingGeo.rotateX(Math.PI * 0.5);
        const cageRing = makeMesh('lamp_cage_ring', cageRingGeo, matIron);
        cageRing.position.set(lampX, lampY - 0.072, lampZ + 0.145);
        animGroup.add(cageRing);

        const plaqueX = L.pilasterX;
        const plaqueY = L.shaftTopY - 0.44;
        const plaqueHost = markNamedPart(makeMesh(
            'wall_plaque_frame',
            bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.15, 0.024, 0.008, 1, smooth)),
            matIron
        ));
        plaqueHost.position.set(plaqueX, plaqueY, L.wallD * 0.5 + 0.036);
        animGroup.add(plaqueHost);

        mountSurfaceDecal('wall_plaque_decal', plaqueHost, plaqueMat, [0.248, 0.122], {
            face: '+z',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto'
        });
    }

    // --- Back (-Z) Architectural Detail: Rear Pilasters, Service Hatch, Tie-Rod Anchors & Rainwater Conduit ---
    const rearPilGeo = makeRoundedBox(0.18, L.shaftH - 0.08, 0.036, 0.009, 1, smooth);
    const tiePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.11, 0.022, 0.006, 1, smooth));
    const bossGeo = new THREE.CylinderGeometry(L.rBoss, L.rBoss, 0.028, 8);
    bossGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rx = sgn * L.pilasterX;
        const rPil = makeMesh(`rear_pilaster_${tag}`, rearPilGeo, matBrickAccent);
        rPil.position.set(rx, L.shaftBotY + L.shaftH * 0.5, -(L.wallD * 0.5 + 0.010));

        const tiePlate = makeMesh(`rear_tie_plate_${tag}`, tiePlateGeo, matIron);
        tiePlate.position.set(sgn * 0.48, L.shaftTopY - 0.34, -(L.wallD * 0.5 + 0.008));
        tiePlate.rotation.z = Math.PI * 0.25;

        const tieBoss = makeMesh(`rear_tie_boss_${tag}`, bossGeo, matBrass);
        tieBoss.position.set(sgn * 0.48, L.shaftTopY - 0.34, -(L.wallD * 0.5 + 0.018));
        animGroup.add(rPil, tiePlate, tieBoss);
    }
    rearPilGeo.dispose();
    tiePlateGeo.dispose();
    bossGeo.dispose();

    const rearHatch = markNamedPart(makeMesh(
        'rear_service_hatch',
        makeRecessedPanel(0.46, 0.56, 0.044, 0.048, 0.024, 0.007, { upAxis: '-z' }),
        matIron
    ));
    rearHatch.position.set(-0.22, L.shaftBotY + 0.52, -(L.wallD * 0.5 + 0.014));
    animGroup.add(rearHatch);

    const pipeX = 0.56;
    const pipeZ = -(L.wallD * 0.5 + 0.042);
    const pipeGeo = makeTaperedTube(
        [[pipeX, L.dadoH + 0.08, pipeZ], [pipeX, L.shaftBotY + L.shaftH * 0.5, pipeZ], [pipeX, L.shaftTopY - 0.02, pipeZ]],
        [L.rPipe, L.rPipe, L.rPipe], 12, 10
    );
    const pipeMesh = markNamedPart(makeMesh('rear_conduit_pipe', pipeGeo, matIron));
    animGroup.add(pipeMesh);

    const clampGeo = makeRoundedBox(0.086, 0.032, 0.072, 0.006, 1, smooth);
    const clampYs = [L.shaftBotY + 0.24, L.shaftBotY + L.shaftH * 0.52, L.shaftTopY - 0.22];
    for (let i = 0; i < clampYs.length; i++) {
        const cl = makeMesh(`rear_pipe_clamp_${i + 1}`, clampGeo, matBrass);
        cl.position.set(pipeX, clampYs[i], -(L.wallD * 0.5 + 0.026));
        animGroup.add(cl);
    }
    clampGeo.dispose();

    // --- Modular Snap Sockets & Analytical Collider ---
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.bayCenterY, L.wallD * 0.5 + 0.046], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_brick_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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