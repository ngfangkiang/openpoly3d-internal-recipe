// Asset: modular_glass_greenhouse_roof | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.000m grid-locked Victorian conservatory roof bay with hinged skylight vent, ridge cresting, and grow-light rail.

export const meta = {
    id: 'modular_glass_greenhouse_roof',
    name: 'Modular Glass Greenhouse Roof',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_vent', 'tiling_roof'],
    sceneTags: ['greenhouse', 'glass', 'roof', 'modular', 'botanical', 'conservatory', 'skylight', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'victorian_iron', options: ['victorian_iron', 'botanical_sage', 'brass_conservatory'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        roofPitch: { type: 'number', group: 'proportion', default: 0.85, min: 0.55, max: 1.15, step: 0.15 },
        hasRidgeCresting: { type: 'boolean', group: 'structure', default: true },
        hasGrowLight: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.2, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Victorian Iron Bay',
            values: { colorway: 'victorian_iron', accentColor: '', roofPitch: 0.85, hasRidgeCresting: true, hasGrowLight: true, openAmount: 0.2, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Glazing',
            values: { colorway: 'victorian_iron', accentColor: '', roofPitch: 0.55, hasRidgeCresting: false, hasGrowLight: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Brass Conservatory',
            values: { colorway: 'brass_conservatory', accentColor: '', roofPitch: 1.15, hasRidgeCresting: true, hasGrowLight: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Night Grow-Light Glow',
            values: { colorway: 'victorian_iron', accentColor: '#FF9E2C', roofPitch: 1.0, hasRidgeCresting: true, hasGrowLight: true, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Botanical Sage Bay',
            values: { colorway: 'botanical_sage', accentColor: '#7CE8A0', roofPitch: 0.7, hasRidgeCresting: false, hasGrowLight: true, openAmount: 0.6, nightMode: false }
        }
    },
    relatedAssets: ['modular_greenhouse_wall', 'modular_greenhouse_door_frame', 'botanical_potting_bench', 'victorian_planter_bed'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeCanvasDecal,
        mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['victorian_iron', 'botanical_sage', 'brass_conservatory'], 'victorian_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const roofPitch = clamp(options.roofPitch, 0.55, 1.15, 0.85);
    const hasRidgeCresting = options.hasRidgeCresting !== undefined ? Boolean(options.hasRidgeCresting) : true;
    const hasGrowLight = options.hasGrowLight !== undefined ? Boolean(options.hasGrowLight) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, roofPitch, hasRidgeCresting, hasGrowLight, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        victorian_iron: { frame: '#343D46', curb: '#7A828C', wood: '#8B5E3C', brass: '#D4A24C', glass: '#9ADBF5', glow: '#FF9E2C' },
        botanical_sage: { frame: '#3F6352', curb: '#C8BFB0', wood: '#9C6B3F', brass: '#CCA052', glass: '#AEE8DF', glow: '#7CE8A0' },
        brass_conservatory: { frame: '#4A3C31', curb: '#B9A389', wood: '#754C29', brass: '#DFAF53', glass: '#A4D8F0', glow: '#FFB84D' }
    };
    const pal = PALETTES[colorway] || PALETTES.victorian_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const halfSpan = 0.94;
    const slopeLen = Math.hypot(halfSpan, roofPitch);
    const slopeAngle = Math.atan2(roofPitch, halfSpan);
    const eaveH = 0.14;
    const ridgeY = eaveH + roofPitch;
    const totalH = ridgeY + (hasRidgeCresting ? 0.22 : 0.06);

    const L = strictLayout({
        bayW: 2.0,
        roofD: 2.0,
        curbH: 0.065,
        beamH: 0.075,
        eaveH,
        eaveD: 0.13,
        halfSpan,
        roofPitch,
        slopeLen,
        slopeAngle,
        ridgeY,
        ridgeW: 0.095,
        ridgeH: 0.095,
        rafterW: 0.056,
        rafterH: 0.068,
        glassT: 0.014,
        ventW: 0.56,
        ventLen: slopeLen * 0.52,
        totalH
    });

    const matFrame = makeMat('mat_gh_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.46, metalness: 0.44, hdrMetalness: 0.74,
        microTexture: true, microKind: 'metal', aoYRange: [0, L.totalH]
    });
    const matCurb = makeMat('mat_gh_curb', 'stone_mineral', {
        color: pal.curb, roughness: 0.86, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.totalH]
    });
    const matWood = makeMat('mat_gh_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02,
        microTexture: true, microKind: 'wood', aoYRange: [0, L.totalH]
    });
    const matBrass = makeMat('mat_gh_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88,
        aoYRange: [0, L.totalH]
    });
    const matGlass = makeMat('mat_gh_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_gh_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_gh_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#382B1E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#F2D08A';
        ctx.lineWidth = 3;
        ctx.strokeRect(22, 22, w - 44, h - 44);
        ctx.fillStyle = '#F5DCA0';
        ctx.font = 'bold 46px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BOTANICA 02', w * 0.5, h * 0.52, w - 64);
    }, { width: 512, height: 128, roughness: 0.34, metalness: 0.48, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.victorian_iron;
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gh_frame) matByName.mat_gh_frame.color.set(p.frame);
        if (matByName.mat_gh_curb) matByName.mat_gh_curb.color.set(p.curb);
        if (matByName.mat_gh_wood) matByName.mat_gh_wood.color.set(p.wood);
        if (matByName.mat_gh_brass) matByName.mat_gh_brass.color.set(p.brass);
        if (matByName.mat_gh_glass) matByName.mat_gh_glass.color.set(p.glass);
        if (matByName.mat_gh_glow) {
            matByName.mat_gh_glow.color.set(gHex);
            setDayEmissive(matByName.mat_gh_glow, gHex, 0.28);
            setNightEmissive(matByName.mat_gh_glow, gHex, 1.55);
        }
    });

    // 1. Primary 2.000m Grid-Locked Eave Curbs, Eave Beams & Gutters (flatAxes: ['x'] for seamless tiling)
    const curbGeo = makeRoundedBox(L.bayW, L.curbH, L.eaveD + 0.02, 0.008, { segments: 1, smoothness: roleProfile.smoothness, flatAxes: ['x'] });
    const eaveBeamGeo = makeRoundedBox(L.bayW, L.beamH, L.eaveD, 0.010, { segments: 1, smoothness: roleProfile.smoothness, flatAxes: ['x'] });
    const gutterGeo = makeRoundedBox(L.bayW - 0.012, 0.046, 0.058, 0.012, { segments: 2, smoothness: 2.4 });
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032, 0.058, 0.072, 0.006, 1, 2.5));

    let frontEaveBeam = null;
    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'front' : 'back';
        const zEave = sgn * (L.roofD * 0.5 - L.eaveD * 0.5 - 0.02);

        const curb = markNamedPart(makeMesh(`eave_curb_${tag}`, curbGeo, matCurb));
        curb.position.set(0, L.curbH * 0.5, zEave);
        animGroup.add(curb);

        const beam = markNamedPart(makeMesh(`eave_beam_${tag}`, eaveBeamGeo, matFrame));
        beam.position.set(0, L.curbH + L.beamH * 0.5, zEave);
        animGroup.add(beam);
        if (sgn > 0) frontEaveBeam = beam;

        const gutter = markNamedPart(makeMesh(`rain_gutter_${tag}`, gutterGeo, matFrame));
        gutter.position.set(0, L.curbH + 0.036, zEave + sgn * (L.eaveD * 0.5 + 0.024));
        animGroup.add(gutter);

        for (const [bi, bx] of [-0.76, 0.0, 0.76].entries()) {
            const brk = makeMesh(`gutter_bracket_${tag}_${bi + 1}`, bracketGeo, matBrass);
            brk.position.set(bx, L.curbH + 0.028, zEave + sgn * (L.eaveD * 0.5 + 0.016));
            animGroup.add(brk);
        }
    }
    curbGeo.dispose();
    eaveBeamGeo.dispose();
    gutterGeo.dispose();
    bracketGeo.dispose();

    if (frontEaveBeam) {
        mountSurfaceDecal('conservatory_plaque', frontEaveBeam, matPlaque, [0.34, 0.062], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    // 2. Central 2.000m Ridge Beam & Wood Cap Strip
    const ridgeBeam = markNamedPart(makeMesh(
        'ridge_beam_main',
        makeRoundedBox(L.bayW, L.ridgeH, L.ridgeW, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matFrame
    ));
    ridgeBeam.position.set(0, L.ridgeY, 0);
    animGroup.add(ridgeBeam);

    const ridgeBatten = makeMesh(
        'ridge_wood_batten',
        makeRoundedBox(L.bayW - 0.016, 0.026, L.ridgeW - 0.026, 0.006, 1, 2.4),
        matWood
    );
    ridgeBatten.position.set(0, L.ridgeY - L.ridgeH * 0.5 - 0.012, 0);
    animGroup.add(ridgeBatten);

    // 3. Sloped Rafter Trusses, Interior King-Post Ties & Chunky Gusset Rivets
    const rafterXs = [-0.94, -0.32, 0.32, 0.94];
    const rafterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rafterW, L.rafterH, L.slopeLen + 0.04, 0.010, 1, 2.5));
    const rRivet = 0.014;
    const rivetGeo = new THREE.CylinderGeometry(rRivet, rRivet, 0.024, 8);
    rivetGeo.rotateX(Math.PI * 0.5);

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'f' : 'b';
        const midZ = sgn * (L.halfSpan * 0.5);
        const midY = L.eaveH + L.roofPitch * 0.5;
        for (const [ri, rx] of rafterXs.entries()) {
            const rafter = makeMesh(`rafter_${tag}_${ri + 1}`, rafterGeo, matFrame);
            rafter.position.set(rx, midY, midZ);
            rafter.rotation.x = sgn * L.slopeAngle;
            animGroup.add(rafter);

            const rivet = makeMesh(`rafter_rivet_${tag}_${ri + 1}`, rivetGeo, matBrass);
            rivet.position.set(rx, L.eaveH + 0.016, sgn * (L.halfSpan - 0.02));
            animGroup.add(rivet);
        }
    }
    rafterGeo.dispose();
    rivetGeo.dispose();

    const tieGeo = makeRoundedBox(0.052, 0.054, L.halfSpan * 1.88, 0.008, 1, 2.4);
    for (const [ti, tx] of [-0.94, 0.94].entries()) {
        const tie = markNamedPart(makeMesh(`truss_tie_beam_${ti + 1}`, tieGeo, matWood));
        tie.position.set(tx, L.eaveH + 0.012, 0);
        animGroup.add(tie);

        const kingPost = makeStrutBetween(`truss_king_post_${ti + 1}`, [tx, L.eaveH + 0.02, 0], [tx, L.ridgeY - 0.02, 0], [0.022, 0.022], matFrame, { embed: 0.015, parent: animGroup });
        markNamedPart(kingPost);

        for (const sgn of [1, -1]) {
            makeStrutBetween(
                `truss_diag_${ti + 1}_${sgn > 0 ? 'f' : 'b'}`,
                [tx, L.eaveH + 0.02, 0],
                [tx, L.eaveH + L.roofPitch * 0.52, sgn * L.halfSpan * 0.48],
                [0.016, 0.016], matFrame, { embed: 0.015, parent: animGroup }
            );
        }
    }
    tieGeo.dispose();

    // 4. Longitudinal Purlins (split on front slope so center vent opens cleanly into interior)
    const addSlopeBar = (name, xCenter, width, fracFromRidge, sgn, yOffset, thickY, depthZ, mat) => {
        const zPos = sgn * (L.halfSpan * fracFromRidge);
        const yPos = L.ridgeY - L.roofPitch * fracFromRidge;
        const bar = makeMesh(name, makeRoundedBox(width, thickY, depthZ, 0.006, 1, 2.4), mat);
        bar.position.set(xCenter, yPos + yOffset * Math.cos(L.slopeAngle), zPos + sgn * yOffset * Math.sin(L.slopeAngle));
        bar.rotation.x = sgn * L.slopeAngle;
        animGroup.add(bar);
        return bar;
    };

    addSlopeBar('purlin_front_l', -0.63, 0.58, 0.54, 1, -0.024, 0.028, 0.036, matWood);
    addSlopeBar('purlin_front_r', 0.63, 0.58, 0.54, 1, -0.024, 0.028, 0.036, matWood);
    addSlopeBar('vent_sill_transom', 0.0, 0.58, 0.54, 1, 0.0, 0.048, 0.046, matFrame);
    addSlopeBar('purlin_back_full', 0.0, 1.84, 0.54, -1, -0.024, 0.028, 0.036, matWood);

    // 5. Conservatory Glass Glazing Panes & Decorative Mullions
    const addGlassPane = (name, xCenter, paneW, fracStart, fracEnd, sgn) => {
        const fMid = (fracStart + fracEnd) * 0.5;
        const segLen = L.slopeLen * (fracEnd - fracStart);
        const zPos = sgn * (L.halfSpan * fMid);
        const yPos = L.ridgeY - L.roofPitch * fMid;
        const pane = makeMesh(name, makeRoundedBox(paneW, L.glassT, segLen, 0.003, 1, 2.2), matGlass, false);
        pane.position.set(xCenter, yPos, zPos);
        pane.rotation.x = sgn * L.slopeAngle;
        animGroup.add(pane);
        return pane;
    };

    const sideBayW = 0.56;
    const centerBayW = 0.58;
    markNamedPart(addGlassPane('glass_front_l', -0.63, sideBayW, 0.04, 0.96, 1));
    markNamedPart(addGlassPane('glass_front_r', 0.63, sideBayW, 0.04, 0.96, 1));
    markNamedPart(addGlassPane('glass_front_center_low', 0.0, centerBayW, 0.56, 0.96, 1));
    markNamedPart(addGlassPane('glass_back_l', -0.63, sideBayW, 0.04, 0.96, -1));
    markNamedPart(addGlassPane('glass_back_c', 0.0, centerBayW, 0.04, 0.96, -1));
    markNamedPart(addGlassPane('glass_back_r', 0.63, sideBayW, 0.04, 0.96, -1));

    const mullionGeo = makeRoundedBox(0.020, 0.024, L.slopeLen * 0.90, 0.004, 1, 2.4);
    for (const [mi, [mx, sgn]] of [[-0.63, 1], [0.63, 1], [-0.63, -1], [0.0, -1], [0.63, -1]].entries()) {
        const mullion = makeMesh(`glazing_mullion_${mi + 1}`, mullionGeo, matFrame);
        mullion.position.set(mx, L.eaveH + L.roofPitch * 0.5 + 0.018 * Math.cos(L.slopeAngle), sgn * (L.halfSpan * 0.5 + 0.018 * Math.sin(L.slopeAngle)));
        mullion.rotation.x = sgn * L.slopeAngle;
        animGroup.add(mullion);
    }
    mullionGeo.dispose();

    // 6. Articulated Hinged Roof Skylight Vent (`lid_pivot` at Z <= 0, sweeps upward cleanly via -X)
    const maxVentOpenRad = (42 * Math.PI) / 180;
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.ridgeY - 0.012, 0.0], {
        role: 'skylight_vent', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-42, 0] }, defaultOpenRatio: openAmount
    }));
    const ventOff = makeOffsetGroup(lidPivot, 'lid_open_offset', {
        rot: [L.slopeAngle - openAmount * maxVentOpenRad, 0, 0]
    });

    const sashThick = 0.036;
    const sashRailW = 0.036;
    const ventStartZ = 0.042;
    const ventEndZ = L.ventLen;
    const ventMidZ = (ventStartZ + ventEndZ) * 0.5;
    const ventSpanZ = ventEndZ - ventStartZ;

    const topRail = markNamedPart(makeMesh('vent_rail_top', makeRoundedBox(L.ventW, sashThick, sashRailW, 0.006, 1, 2.5), matFrame));
    topRail.position.set(0, 0.022, ventStartZ + sashRailW * 0.5);
    ventOff.add(topRail);

    const botRail = markNamedPart(makeMesh('vent_rail_bot', makeRoundedBox(L.ventW, sashThick, sashRailW, 0.006, 1, 2.5), matFrame));
    botRail.position.set(0, 0.022, ventEndZ - sashRailW * 0.5);
    ventOff.add(botRail);

    const sideRailGeo = makeRoundedBox(sashRailW, sashThick, ventSpanZ - sashRailW * 2 + 0.008, 0.006, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sRail = makeMesh(`vent_rail_${tag}`, sideRailGeo, matFrame);
        sRail.position.set(sgn * (L.ventW * 0.5 - sashRailW * 0.5), 0.022, ventMidZ);
        ventOff.add(sRail);

        const hingeKnuckle = makeMesh(`vent_hinge_${tag}`, makeRoundedBox(0.042, 0.030, 0.038, 0.008, 1, 2.5), matBrass);
        hingeKnuckle.position.set(sgn * 0.18, 0.024, ventStartZ - 0.008);
        ventOff.add(hingeKnuckle);
    }
    sideRailGeo.dispose();

    const ventGlass = markNamedPart(makeMesh(
        'vent_glass_pane',
        makeRoundedBox(L.ventW - sashRailW * 1.8, L.glassT, ventSpanZ - sashRailW * 1.8, 0.003, 1, 2.2),
        matGlass, false
    ));
    ventGlass.position.set(0, 0.022, ventMidZ);
    ventOff.add(ventGlass);

    const ventHandle = makeMesh('vent_brass_handle', makeRoundedBox(0.14, 0.018, 0.024, 0.005, 1, 2.5), matBrass);
    ventHandle.position.set(0, 0.046, ventEndZ - 0.022);
    ventOff.add(ventHandle);

    const stayRod = makeStrutBetween(
        'vent_opener_arm',
        [0, 0.012, ventEndZ - 0.04],
        [0, -0.095 - openAmount * 0.08, ventEndZ - 0.06],
        [0.009, 0.009], matBrass, { embed: 0.012, parent: ventOff }
    );
    markNamedPart(stayRod);

    // 7. Structural Knob 1: Victorian Cast-Iron Ridge Cresting & Gable Spandrel Brackets
    if (hasRidgeCresting) {
        const crestBar = markNamedPart(makeMesh(
            'ridge_crest_rail',
            makeRoundedBox(1.86, 0.032, 0.026, 0.006, 1, 2.4),
            matFrame
        ));
        crestBar.position.set(0, L.ridgeY + L.ridgeH * 0.5 + 0.038, 0);
        animGroup.add(crestBar);

        const finialGeo = makeLatheProfile([
            [0.0, 0.0], [0.024, 0.0], [0.026, 0.024], [0.014, 0.048],
            [0.024, 0.088], [0.012, 0.128], [0.0, 0.165]
        ], 10);
        const finialXs = [-0.84, -0.56, -0.28, 0.0, 0.28, 0.56, 0.84];
        for (const [fi, fx] of finialXs.entries()) {
            const finial = makeMesh(`ridge_finial_${fi + 1}`, finialGeo, fi % 2 === 0 ? matBrass : matFrame);
            finial.position.set(fx, L.ridgeY + L.ridgeH * 0.5 + 0.012, 0);
            animGroup.add(finial);
        }
        finialGeo.dispose();

        const spandrelPts = [[0, 0], [0.22, 0], [0.22, 0.035], [0.11, 0.08], [0.035, 0.19], [0, 0.19]];
        const spandrelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spandrelPts, 0.026, 0.005, { axis: 'x', cornerRadius: 0.008 }));
        for (const [si, [sx, sgn]] of [[-0.92, 1], [0.92, 1], [-0.92, -1], [0.92, -1]].entries()) {
            const spandrel = makeMesh(`eave_spandrel_${si + 1}`, spandrelGeo, matBrass);
            spandrel.position.set(sx, L.eaveH + 0.02, sgn * (L.halfSpan - 0.12));
            if (sgn > 0) spandrel.rotation.y = Math.PI;
            animGroup.add(spandrel);
        }
        spandrelGeo.dispose();
    }

    // 8. Structural Knob 2: Suspended Botanical Grow-Light Rail & Localized Emissive Pods
    if (hasGrowLight) {
        const railY = Math.max(L.eaveH + 0.18, L.ridgeY - 0.34);
        const lightRail = markNamedPart(makeMesh(
            'grow_light_rail',
            makeRoundedBox(1.36, 0.038, 0.095, 0.010, 2, 2.5),
            matFrame
        ));
        lightRail.position.set(0, railY, 0);
        animGroup.add(lightRail);

        for (const [ci, cx] of [-0.52, 0.52].entries()) {
            makeStrutBetween(
                `grow_light_hanger_${ci + 1}`,
                [cx, L.ridgeY - 0.03, 0],
                [cx, railY + 0.015, 0],
                [0.010, 0.010], matBrass, { embed: 0.015, parent: animGroup }
            );
        }

        const shadeGeo = makeLatheProfile([
            [0.0, 0.068], [0.026, 0.068], [0.044, 0.042], [0.072, 0.0], [0.0, 0.0]
        ], 12);
        const lensGeo = makeLatheProfile([
            [0.0, 0.0], [0.056, 0.0], [0.048, -0.024], [0.0, -0.032]
        ], 10);
        for (const [li, lx] of [-0.46, 0.0, 0.46].entries()) {
            const shade = makeMesh(`grow_lamp_shade_${li + 1}`, shadeGeo, matBrass);
            shade.position.set(lx, railY - 0.064, 0);
            animGroup.add(shade);

            const lens = markNamedPart(makeMesh(`grow_lamp_lens_${li + 1}`, lensGeo, matGlow, false));
            lens.position.set(lx, railY - 0.058, 0);
            animGroup.add(lens);
        }
        shadeGeo.dispose();
        lensGeo.dispose();
    }

    // 9. Standard 2m Modular Snap Sockets, Interior/Top Sockets & OBB Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.ridgeY + L.ridgeH * 0.5, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, L.eaveH + 0.04, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_roof_eaves', type: 'box', parentNode: animGroup,
        center: [0, L.eaveH * 0.5, 0], halfExtents: [1.0, L.eaveH * 0.5, L.roofD * 0.5], layer: 'architecture'
    });
    addCollider({
        name: 'col_roof_slope_front', type: 'box', parentNode: animGroup,
        center: [0, L.eaveH + L.roofPitch * 0.5, L.halfSpan * 0.5],
        rot: [L.slopeAngle, 0, 0],
        halfExtents: [1.0, 0.045, L.slopeLen * 0.5], layer: 'architecture'
    });
    addCollider({
        name: 'col_roof_slope_back', type: 'box', parentNode: animGroup,
        center: [0, L.eaveH + L.roofPitch * 0.5, -L.halfSpan * 0.5],
        rot: [-L.slopeAngle, 0, 0],
        halfExtents: [1.0, 0.045, L.slopeLen * 0.5], layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}