// Asset: modular_wood_wall_window | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'modular_wood_wall_window',
    name: 'Modular Wood Wall Window',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_shutters', 'tiling_wall', 'window_sill_mount'],
    sceneTags: ['modular', 'wood', 'wall', 'window', 'cottage', 'timber', 'shutters'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_oak', options: ['warm_oak', 'nordic_pine', 'charred_cedar'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasFlowerBox: { type: 'boolean', group: 'structure', default: true },
        topTrimStyle: { type: 'select', group: 'structure', default: 'eave_beam', options: ['eave_beam', 'crown_dentil', 'clean_timber'] },
        openAmount: { type: 'number', group: 'state', default: 0.7, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Cottage Oak Window', values: { colorway: 'warm_oak', accentColor: '', wallHeight: 3.0, hasFlowerBox: true, topTrimStyle: 'eave_beam', openAmount: 0.7, nightMode: false } },
        compact_min: { label: 'Compact Closed Timber', values: { colorway: 'warm_oak', accentColor: '', wallHeight: 2.6, hasFlowerBox: false, topTrimStyle: 'clean_timber', openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Tall Nordic Crown', values: { colorway: 'nordic_pine', accentColor: '', wallHeight: 3.4, hasFlowerBox: true, topTrimStyle: 'crown_dentil', openAmount: 1.0, nightMode: false } },
        night_or_state: { label: 'Warm Hearth Night', values: { colorway: 'warm_oak', accentColor: '#FF9E2C', wallHeight: 3.0, hasFlowerBox: true, topTrimStyle: 'crown_dentil', openAmount: 0.6, nightMode: true } },
        alt_silhouette: { label: 'Charred Cedar Eave', values: { colorway: 'charred_cedar', accentColor: '#FF9E2C', wallHeight: 3.2, hasFlowerBox: false, topTrimStyle: 'eave_beam', openAmount: 0.8, nightMode: false } }
    },
    relatedAssets: ['modular_wood_wall_solid', 'modular_wood_wall_door', 'modular_wood_corner_post', 'modular_wood_roof_eave'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_oak', 'nordic_pine', 'charred_cedar'], 'warm_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hasFlowerBox = options.hasFlowerBox !== undefined ? Boolean(options.hasFlowerBox) : true;
    const topTrimStyle = pick(options.topTrimStyle, ['eave_beam', 'crown_dentil', 'clean_timber'], 'eave_beam');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.7);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasFlowerBox, topTrimStyle, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        warm_oak: { plank: '#A37042', beam: '#6B4425', shutter: '#7E512D', stone: '#7C838D', iron: '#383F48', brass: '#D4A24C', glow: '#FF9E2C', dayGlass: '#3C5468', foliage: '#4E9A44', bloom: '#E86B68' },
        nordic_pine: { plank: '#C9A272', beam: '#8A633C', shutter: '#4B7463', stone: '#89909A', iron: '#3A414A', brass: '#DCAD56', glow: '#FFB14A', dayGlass: '#4A687E', foliage: '#58A850', bloom: '#F2C94C' },
        charred_cedar: { plank: '#5B4638', beam: '#3B2D25', shutter: '#4C392E', stone: '#616873', iron: '#2B3038', brass: '#C99542', glow: '#FF8C24', dayGlass: '#324252', foliage: '#3B7C45', bloom: '#D95D4B' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.30,
        dadoH: 0.46,
        corniceH: 0.22,
        winW: 0.98,
        winH: 1.12,
        winBotY: 1.02,
        winTopY: 2.14,
        sidePierW: 0.51,
        lowerWallH: 0.56,
        headerH: wallHeight - 0.22 - 2.14,
        insetMaxW: 1.992,
        shutterW: 0.484,
        shutterH: 1.08,
        shutterD: 0.036,
        smooth: roleProfile.smoothness || 2.4
    });

    const matPlank = makeMat('mat_wood_plank', 'wood_natural', {
        color: pal.plank, roughness: 0.76, metalness: 0.02,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'wood'
    });
    const matBeam = makeMat('mat_timber_beam', 'secondary_trim', {
        color: pal.beam, roughness: 0.70, metalness: 0.03,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'wood'
    });
    const matShutter = makeMat('mat_shutter_wood', 'primary_surface', {
        color: pal.shutter, roughness: 0.72, metalness: 0.02,
        microTexture: true, microKind: 'wood'
    });
    const matStone = makeMat('mat_stone_dado', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone'
    });
    const matIron = makeMat('mat_iron_hw', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_brass_accent', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_window_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.22,
        transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
    });
    const matWinGlow = makeMat('mat_window_glow', 'emissive_core', {
        color: nightMode ? glowHex : pal.dayGlass, roughness: 0.22, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.06,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.06,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matSoil = makeMat('mat_potting_soil', 'stone_mineral', {
        color: '#4A3628', roughness: 0.92, metalness: 0.0
    });
    const matFoliage = makeMat('mat_planter_foliage', 'cloth_accent', {
        color: pal.foliage, roughness: 0.62, metalness: 0.02
    });
    const matBloom = makeMat('mat_planter_bloom', 'cloth_accent', {
        color: pal.bloom, roughness: 0.44, metalness: 0.02
    });

    const plaqueDecalMat = makeCanvasDecal('mat_lintel_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#4B311C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#FFF3D6';
        ctx.font = 'bold 48px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('NO. 12', w * 0.5, h * 0.52, w - 48);
    }, { width: 256, height: 96, roughness: 0.48, metalness: 0.12, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
        const gHex = rHex(applied.accentColor, p.glow);
        const isNight = Boolean(applied.nightMode);
        if (matByName.mat_wood_plank) matByName.mat_wood_plank.color.set(p.plank);
        if (matByName.mat_timber_beam) matByName.mat_timber_beam.color.set(p.beam);
        if (matByName.mat_shutter_wood) matByName.mat_shutter_wood.color.set(p.shutter);
        if (matByName.mat_stone_dado) matByName.mat_stone_dado.color.set(p.stone);
        if (matByName.mat_iron_hw) matByName.mat_iron_hw.color.set(p.iron);
        if (matByName.mat_brass_accent) matByName.mat_brass_accent.color.set(p.brass);
        if (matByName.mat_planter_foliage) matByName.mat_planter_foliage.color.set(p.foliage);
        if (matByName.mat_planter_bloom) matByName.mat_planter_bloom.color.set(p.bloom);
        if (matByName.mat_window_glow) {
            matByName.mat_window_glow.color.set(isNight ? gHex : p.dayGlass);
            setDayEmissive(matByName.mat_window_glow, gHex, 0.06);
            setNightEmissive(matByName.mat_window_glow, gHex, 1.35);
        }
    });

    // Primary 2.000m flush-mating architectural tiers (flatAxes: ['x'] at x = ±1.000)
    const dadoBase = markNamedPart(makeMesh('wall_dado_base', makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.036, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }), matStone));
    dadoBase.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoBase);

    const dadoCap = makeMesh('wall_dado_cap', makeRoundedBox(L.insetMaxW, 0.044, L.wallD + 0.056, 0.008, 1, L.smooth), matBeam);
    dadoCap.position.set(0, L.dadoH + 0.022, 0);
    animGroup.add(dadoCap);

    const lowerWall = markNamedPart(makeMesh('wall_lower_panel', makeRoundedBox(L.wallW, L.lowerWallH, L.wallD, 0.008, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }), matPlank));
    lowerWall.position.set(0, L.dadoH + L.lowerWallH * 0.5, 0);
    animGroup.add(lowerWall);

    const pierGeo = makeRoundedBox(L.sidePierW, L.winH, L.wallD, 0.008, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const pierMeshes = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matPlank));
        pier.position.set(sgn * (L.wallW * 0.5 - L.sidePierW * 0.5), L.winBotY + L.winH * 0.5, 0);
        animGroup.add(pier);
        pierMeshes.push(pier);
    }
    pierGeo.dispose();

    const headerWall = markNamedPart(makeMesh('wall_upper_header', makeRoundedBox(L.wallW, L.headerH, L.wallD, 0.008, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }), matPlank));
    headerWall.position.set(0, L.winTopY + L.headerH * 0.5, 0);
    animGroup.add(headerWall);

    const tieBeam = markNamedPart(makeMesh('wall_top_beam', makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.044, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }), matBeam));
    tieBeam.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(tieBeam);

    // Secondary half-timber posts, horizontal siding relief, stone blocks & diagonal braces (front + back)
    const postH = L.wallH - L.dadoH - L.corniceH - 0.044;
    const postY = L.dadoH + 0.044 + postH * 0.5;
    const endPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, postH, 0.032, 0.008, 1, L.smooth));
    for (const sgnX of [-1, 1]) {
        const tagX = sgnX < 0 ? 'l' : 'r';
        for (const sgnZ of [-1, 1]) {
            const tagZ = sgnZ > 0 ? 'front' : 'back';
            const post = makeMesh(`timber_post_${tagX}_${tagZ}`, endPostGeo, matBeam);
            post.position.set(sgnX * 0.925, postY, sgnZ * (L.wallD * 0.5 + 0.012));
            animGroup.add(post);
        }
    }
    endPostGeo.dispose();

    const plankStripFullGeo = makeRoundedBox(1.74, 0.022, 0.014, 0.004, 1, 2.2);
    const plankStripSideGeo = makeRoundedBox(0.36, 0.022, 0.014, 0.004, 1, 2.2);
    for (const sgnZ of [-1, 1]) {
        const tagZ = sgnZ > 0 ? 'f' : 'b';
        const zFace = sgnZ * (L.wallD * 0.5 + 0.007);
        for (let i = 0; i < 2; i++) {
            const b = makeMesh(`plank_seam_low_${tagZ}_${i + 1}`, plankStripFullGeo, matBeam);
            b.position.set(0, L.dadoH + 0.20 + i * 0.22, zFace);
            b.rotation.z = (rand() - 0.5) * 0.008;
            animGroup.add(b);
        }
        for (const sgnX of [-1, 1]) {
            const tagX = sgnX < 0 ? 'l' : 'r';
            for (let j = 0; j < 3; j++) {
                const sb = makeMesh(`plank_seam_side_${tagZ}_${tagX}_${j + 1}`, plankStripSideGeo, matBeam);
                sb.position.set(sgnX * 0.72, L.winBotY + 0.24 + j * 0.32, zFace);
                sb.rotation.z = (rand() - 0.5) * 0.012;
                animGroup.add(sb);
            }
        }
    }
    plankStripFullGeo.dispose();
    plankStripSideGeo.dispose();

    for (const sgnZ of [-1, 1]) {
        const tagZ = sgnZ > 0 ? 'f' : 'b';
        const zBrace = sgnZ * (L.wallD * 0.5 + 0.014);
        makeStrutBetween(`timber_brace_l_${tagZ}`, [-0.88, L.dadoH + 0.06, zBrace], [-0.46, L.winBotY - 0.05, zBrace], 0.028, matBeam, { embed: 0.012, radialSeg: 6, parent: animGroup });
        makeStrutBetween(`timber_brace_r_${tagZ}`, [0.88, L.dadoH + 0.06, zBrace], [0.46, L.winBotY - 0.05, zBrace], 0.028, matBeam, { embed: 0.012, radialSeg: 6, parent: animGroup });
    }

    const stoneBlockSpecs = [[-0.68, 0.24, 0.172], [0.12, 0.16, 0.172], [0.66, 0.30, 0.172], [-0.42, 0.22, -0.172], [0.54, 0.26, -0.172]];
    const stoneBlockGeo = makeRoundedBox(0.28, 0.14, 0.022, 0.008, 1, 2.5);
    for (let i = 0; i < stoneBlockSpecs.length; i++) {
        const s = makeMesh(`dado_stone_relief_${i + 1}`, stoneBlockGeo, matStone);
        s.position.set(stoneBlockSpecs[i][0], stoneBlockSpecs[i][1], stoneBlockSpecs[i][2]);
        s.rotation.z = (rand() - 0.5) * 0.03;
        animGroup.add(s);
    }
    stoneBlockGeo.dispose();

    // Window recessed jamb, sill, lintel, mullions & dual-sided glazing
    const winFrame = markNamedPart(makeMesh('window_jamb_frame', makeRecessedPanel(L.winW, L.winH, L.wallD + 0.024, 0.052, 0.15, 0.008, { omitBack: true }), matBeam));
    winFrame.position.set(0, L.winBotY + L.winH * 0.5, 0);
    winFrame.userData.aoOccluder = false;
    animGroup.add(winFrame);

    const winSill = markNamedPart(makeMesh('window_sill', bakeConvexEdgeHighlight(makeRoundedBox(L.winW + 0.20, 0.072, L.wallD + 0.14, 0.012, 2, L.smooth)), matBeam));
    winSill.position.set(0, L.winBotY - 0.036, 0.012);
    animGroup.add(winSill);

    const winLintel = markNamedPart(makeMesh('window_lintel', bakeConvexEdgeHighlight(makeRoundedBox(L.winW + 0.24, 0.096, L.wallD + 0.09, 0.012, 2, L.smooth)), matBeam));
    winLintel.position.set(0, L.winTopY + 0.048, 0.008);
    animGroup.add(winLintel);

    const lintelPlaque = makeMesh('window_lintel_plaque', makeRoundedBox(0.24, 0.072, 0.016, 0.004, 1, 2.4), matBeam);
    lintelPlaque.position.set(0, L.winTopY + 0.048, (L.wallD + 0.09) * 0.5 + 0.014);
    animGroup.add(lintelPlaque);
    mountSurfaceDecal('decal_house_number', lintelPlaque, plaqueDecalMat, [0.21, 0.058], { face: '+z', surfaceOffset: 0.0045 });

    const paneW = L.winW - 0.104;
    const paneH = L.winH - 0.104;
    const glowPane = markNamedPart(makeMesh('window_glow_pane', makeRoundedBox(paneW, paneH, 0.012, 0.002, 1, 2.2), matWinGlow, false));
    glowPane.position.set(0, L.winBotY + L.winH * 0.5, -0.012);
    animGroup.add(glowPane);

    const glassGeo = makeRoundedBox(paneW, paneH, 0.006, 0.001, 1, 2.0);
    const frontGlass = makeMesh('window_glass_front', glassGeo, matGlass, false);
    frontGlass.position.set(0, L.winBotY + L.winH * 0.5, 0.014);
    const backGlass = makeMesh('window_glass_back', glassGeo, matGlass, false);
    backGlass.position.set(0, L.winBotY + L.winH * 0.5, -0.036);
    backGlass.rotation.y = Math.PI;
    animGroup.add(frontGlass, backGlass);
    glassGeo.dispose();

    const mullionV = makeMesh('window_mullion_v', makeRoundedBox(0.042, paneH + 0.016, 0.068, 0.006, 1, 2.4), matBeam);
    mullionV.position.set(0, L.winBotY + L.winH * 0.5, -0.008);
    animGroup.add(mullionV);

    const mullionHGeo = makeRoundedBox(paneW + 0.016, 0.034, 0.052, 0.005, 1, 2.4);
    for (const [mi, my] of [[1, L.winBotY + L.winH * 0.36], [2, L.winBotY + L.winH * 0.68]]) {
        const mh = makeMesh(`window_mullion_h_${mi}`, mullionHGeo, matBeam);
        mh.position.set(0, my, -0.008);
        animGroup.add(mh);
    }
    mullionHGeo.dispose();

    // Dual articulated hinged wooden shutters (door_l_pivot & door_r_pivot)
    const openRad = openAmount * 2.45;
    const shutterPanelGeo = makeRoundedBox(L.shutterW, L.shutterH, L.shutterD, 0.008, 2, L.smooth);
    const shutterBattenGeo = makeRoundedBox(L.shutterW - 0.04, 0.072, L.shutterD + 0.018, 0.006, 1, 2.5);
    const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.044, L.shutterD + 0.026, 0.005, 1, 2.8));
    const knuckleGeo = new THREE.CylinderGeometry(0.015, 0.015, 0.088, 8);
    const pullRingGeo = new THREE.TorusGeometry(0.026, 0.007, 6, 12);

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const pivotX = sgn * (L.winW * 0.5 + 0.012);
        const pivotY = L.winBotY + L.winH * 0.5;
        const pivotZ = L.wallD * 0.5 + 0.028;

        const shutterPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [pivotX, pivotY, pivotZ], {
            role: 'shutter_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: sgn < 0 ? { y: [-155, 0] } : { y: [0, 155] }, defaultOpenRatio: openAmount
        }));
        const shutterOff = makeOffsetGroup(shutterPivot, `shutter_${tag}_open_offset`, {
            rot: [0, sgn < 0 ? -openRad : openRad, 0]
        });

        const dirIn = -sgn;
        const leaf = markNamedPart(makeMesh(`shutter_leaf_${tag}`, shutterPanelGeo, matShutter));
        leaf.position.set(dirIn * L.shutterW * 0.5, 0, 0);
        shutterOff.add(leaf);

        for (const [bi, by] of [[1, -L.shutterH * 0.34], [2, L.shutterH * 0.34]]) {
            const batten = makeMesh(`shutter_batten_${tag}_${bi}`, shutterBattenGeo, matBeam);
            batten.position.set(dirIn * L.shutterW * 0.5, by, 0);
            shutterOff.add(batten);

            const strap = makeMesh(`shutter_hinge_strap_${tag}_${bi}`, hingeStrapGeo, matIron);
            strap.position.set(dirIn * 0.125, by, 0);
            shutterOff.add(strap);

            const knuckle = makeMesh(`shutter_hinge_knuckle_${tag}_${bi}`, knuckleGeo, matIron);
            knuckle.position.set(0, by, 0);
            shutterOff.add(knuckle);
        }

        makeStrutBetween(
            `shutter_zbrace_${tag}`,
            [dirIn * 0.07, -L.shutterH * 0.30, L.shutterD * 0.5 + 0.004],
            [dirIn * (L.shutterW - 0.07), L.shutterH * 0.30, L.shutterD * 0.5 + 0.004],
            0.018, matBeam, { embed: 0.008, radialSeg: 6, parent: shutterOff }
        );

        const pullRing = makeMesh(`shutter_pull_${tag}`, pullRingGeo, matBrass);
        pullRing.position.set(dirIn * (L.shutterW - 0.068), -0.02, L.shutterD * 0.5 + 0.016);
        shutterOff.add(pullRing);
    }
    shutterPanelGeo.dispose();
    shutterBattenGeo.dispose();
    hingeStrapGeo.dispose();
    knuckleGeo.dispose();
    pullRingGeo.dispose();

    // Structure knob 1: Top trim style (strictly inset |x| <= 0.996)
    const topTrimMeshes = [];
    if (topTrimStyle === 'eave_beam') {
        const eaveBoard = markNamedPart(makeMesh('top_eave_overhang', bakeConvexEdgeHighlight(makeRoundedBox(L.insetMaxW, 0.078, L.wallD + 0.24, 0.012, 2, L.smooth)), matBeam));
        eaveBoard.position.set(0, L.wallH - 0.039, 0.042);
        animGroup.add(eaveBoard);
        topTrimMeshes.push(eaveBoard);

        const corbelGeo = makeBeveledExtrude([[0, 0], [0.16, 0], [0.16, -0.05], [0.04, -0.19], [0, -0.19]], 0.078, 0.008, { axis: 'x', cornerRadius: 0.008 });
        for (const [ci, cx] of [[1, -0.78], [2, 0], [3, 0.78]]) {
            const corbel = makeMesh(`top_eave_corbel_${ci}`, corbelGeo, matBeam);
            corbel.position.set(cx, L.wallH - 0.074, L.wallD * 0.5 - 0.01);
            animGroup.add(corbel);
        }
        corbelGeo.dispose();
    } else if (topTrimStyle === 'crown_dentil') {
        const crownCap = markNamedPart(makeMesh('top_crown_molding', bakeConvexEdgeHighlight(makeRoundedBox(L.insetMaxW, 0.068, L.wallD + 0.14, 0.012, 2, L.smooth)), matBeam));
        crownCap.position.set(0, L.wallH - 0.034, 0);
        animGroup.add(crownCap);
        topTrimMeshes.push(crownCap);

        const dentilGeo = makeRoundedBox(0.11, 0.072, 0.044, 0.006, 1, 2.4);
        for (let di = 0; di < 7; di++) {
            const dx = -0.81 + di * 0.27;
            for (const sgnZ of [-1, 1]) {
                const dentil = makeMesh(`top_dentil_${sgnZ > 0 ? 'f' : 'b'}_${di + 1}`, dentilGeo, matPlank);
                dentil.position.set(dx, L.wallH - 0.112, sgnZ * (L.wallD * 0.5 + 0.036));
                animGroup.add(dentil);
            }
        }
        dentilGeo.dispose();
    } else {
        const cleanCap = markNamedPart(makeMesh('top_clean_cap', makeRoundedBox(L.insetMaxW, 0.044, L.wallD + 0.064, 0.008, 1, L.smooth), matBeam));
        cleanCap.position.set(0, L.wallH - 0.022, 0);
        animGroup.add(cleanCap);
        topTrimMeshes.push(cleanCap);
    }

    const tiePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.016, L.wallD + 0.01, 0.004, 1, 2.6));
    for (const sgn of [-1, 1]) {
        const plate = makeMesh(`top_iron_tie_${sgn < 0 ? 'l' : 'r'}`, tiePlateGeo, matIron);
        plate.position.set(sgn * 0.64, L.wallH + 0.004, 0);
        animGroup.add(plate);
    }
    tiePlateGeo.dispose();

    // Structure knob 2: Wooden flower box with iron brackets & stylized foliage
    let flowerBoxGroup = null;
    if (hasFlowerBox) {
        const fbW = L.winW + 0.04;
        const fbH = 0.21;
        const fbD = 0.22;
        const fbY = L.winBotY - 0.185;
        const fbZ = L.wallD * 0.5 + fbD * 0.5 + 0.018;

        const trough = markNamedPart(makeMesh('flower_box_trough', makeRoundedBox(fbW, fbH, fbD, 0.012, { segments: 2, smoothness: L.smooth, taper: 1.12 }), matShutter));
        trough.position.set(0, fbY, fbZ);
        animGroup.add(trough);
        flowerBoxGroup = trough;

        const fbRim = makeMesh('flower_box_rim', makeRoundedBox(fbW + 0.05, 0.034, fbD + 0.044, 0.008, 1, 2.5), matBeam);
        fbRim.position.set(0, fbY + fbH * 0.5, fbZ);
        animGroup.add(fbRim);

        const soilBed = makeMesh('flower_box_soil', makeRoundedBox(fbW - 0.04, 0.045, fbD - 0.04, 0.008, 1, 2.2), matSoil);
        soilBed.position.set(0, fbY + fbH * 0.44, fbZ);
        animGroup.add(soilBed);

        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'l' : 'r';
            makeStrutBetween(`flower_box_bracket_${tag}`, [sgn * 0.36, fbY - fbH * 0.42, fbZ + 0.05], [sgn * 0.36, fbY - fbH * 0.95, L.wallD * 0.5 - 0.01], 0.018, matIron, { embed: 0.014, radialSeg: 6, parent: animGroup });
            const band = makeMesh(`flower_box_strap_${tag}`, makeRoundedBox(0.034, fbH + 0.012, fbD + 0.018, 0.005, 1, 2.6), matIron);
            band.position.set(sgn * 0.36, fbY, fbZ);
            animGroup.add(band);
        }

        const foliageSpots = [[-0.34, 0.085, 0.01], [-0.17, 0.105, -0.01], [0.0, 0.115, 0.015], [0.18, 0.10, -0.01], [0.35, 0.088, 0.008]];
        for (let fi = 0; fi < foliageSpots.length; fi++) {
            const tuft = makeMesh(`flower_foliage_${fi + 1}`, makeSmoothBlob(0.095 + (fi % 2) * 0.016, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.15, scaleY: 0.82, scaleZ: 1.0, seed: fi + 11 }), matFoliage);
            tuft.position.set(foliageSpots[fi][0], fbY + fbH * 0.46 + foliageSpots[fi][1] * 0.5, fbZ + foliageSpots[fi][2]);
            animGroup.add(tuft);
        }

        const bloomSpots = [[-0.28, 0.12, 0.04], [-0.06, 0.14, 0.03], [0.14, 0.135, 0.045], [0.30, 0.115, 0.025]];
        const bloomGeo = makeSmoothBlob(0.036, { wSeg: 6, hSeg: 5, amp: 0.12, scaleY: 0.72, seed: 29 });
        for (let bi = 0; bi < bloomSpots.length; bi++) {
            const bloom = makeMesh(`flower_bloom_${bi + 1}`, bloomGeo, matBloom);
            bloom.position.set(bloomSpots[bi][0], fbY + fbH * 0.48 + bloomSpots[bi][1], fbZ + bloomSpots[bi][2]);
            animGroup.add(bloom);
        }
        bloomGeo.dispose();
    }

    // Standard modular sockets & analytical colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('window_sill', animGroup, [0, L.winBotY, L.wallD * 0.5 + 0.045], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0.74, L.winBotY + L.winH * 0.64, L.wallD * 0.5 + 0.018], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([dadoBase, lowerWall, ...pierMeshes, headerWall, tieBeam, ...topTrimMeshes], {
        name: 'col_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture'
    });
    if (flowerBoxGroup) {
        addAutoCollider(flowerBoxGroup, { name: 'col_flower_box', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}