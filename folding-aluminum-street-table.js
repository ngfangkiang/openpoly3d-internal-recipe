// Asset: folding_aluminum_street_table | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'folding_aluminum_street_table',
    name: 'Folding Aluminum Street Table',
    pack: 'retail_shop',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['street_table', 'foldable_legs', 'openable_tray', 'surface_placement'],
    sceneTags: ['table', 'folding_table', 'aluminum', 'street_food', 'market', 'retail', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'raw_aluminum', options: ['raw_aluminum', 'anodized_teal', 'night_market_red'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.20, min: 0.90, max: 1.45, step: 0.05 },
        kitLevel: { type: 'select', group: 'structure', default: 'full_stall', options: ['bare', 'shelf', 'full_stall'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.92, max: 1.08, step: 0.02 }
    },
    presets: {
        default_hero: {
            label: 'Classic Street Stall',
            values: { colorway: 'raw_aluminum', accentColor: '', widthSpan: 1.20, kitLevel: 'full_stall', openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Bare Table',
            values: { colorway: 'anodized_teal', accentColor: '', widthSpan: 0.90, kitLevel: 'bare', openAmount: 0.0, nightMode: false, scale: 0.92 }
        },
        grand_max: {
            label: 'Wide Vendor Open Tray',
            values: { colorway: 'night_market_red', accentColor: '', widthSpan: 1.45, kitLevel: 'full_stall', openAmount: 0.85, nightMode: false, scale: 1.08 }
        },
        night_or_state: {
            label: 'Night Market Glow',
            values: { colorway: 'raw_aluminum', accentColor: '#FF9E2C', widthSpan: 1.25, kitLevel: 'full_stall', openAmount: 0.4, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Teal Utility Rack',
            values: { colorway: 'anodized_teal', accentColor: '#00E5FF', widthSpan: 1.10, kitLevel: 'shelf', openAmount: 0.25, nightMode: false, scale: 0.98 }
        }
    },
    relatedAssets: ['stacking_plastic_street_stool', 'portable_night_market_stall', 'folding_aluminum_display_rack', 'street_food_condiment_caddy'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['raw_aluminum', 'anodized_teal', 'night_market_red'], 'raw_aluminum');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.90, 1.45, 1.20);
    const kitLevel = pick(options.kitLevel, ['bare', 'shelf', 'full_stall'], 'full_stall');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.92, 1.08, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, kitLevel, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        raw_aluminum: {
            aluTop: '#CFD8E2',
            aluFrame: '#A9B6C4',
            trim: '#3D5A80',
            rubber: '#2B3038',
            hardware: '#D4A24C',
            caddy: '#C93B4B',
            bottleA: '#D94E34',
            bottleB: '#E2B646',
            glow: '#FF9E2C'
        },
        anodized_teal: {
            aluTop: '#C5D9DC',
            aluFrame: '#8EAAB0',
            trim: '#1E7A8C',
            rubber: '#262C34',
            hardware: '#CBD5E0',
            caddy: '#E07A38',
            bottleA: '#C93B4B',
            bottleB: '#3B8C5A',
            glow: '#00E5FF'
        },
        night_market_red: {
            aluTop: '#D4D9DF',
            aluFrame: '#9BA5B2',
            trim: '#B8323F',
            rubber: '#282C33',
            hardware: '#D4A24C',
            caddy: '#2F6FD6',
            bottleA: '#E59A28',
            bottleB: '#3B8C5A',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.raw_aluminum;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasShelf = kitLevel === 'shelf' || kitLevel === 'full_stall';
    const hasStallKit = kitLevel === 'full_stall';

    const L = strictLayout({
        S,
        tableW: widthSpan * S,
        tableH: 0.74 * S,
        tableD: 0.68 * S,
        railH: 0.044 * S,
        railThick: 0.032 * S,
        slatThick: 0.032 * S,
        apronDrop: 0.034 * S,
        legMountX: (widthSpan * 0.5 - 0.145) * S,
        legTopZ: 0.255 * S,
        legBotZ: 0.295 * S,
        legSplayX: 0.055 * S,
        rLeg: 0.0165 * S,
        rBrace: 0.0105 * S,
        footH: 0.036 * S,
        shelfY: 0.22 * S,
        trayW: Math.min(0.42, widthSpan * 0.36) * S,
        trayH: 0.072 * S,
        trayD: 0.36 * S,
        trayStroke: 0.24 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matAluTop = makeMat('mat_alu_top', 'primary_surface', {
        color: pal.aluTop, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        microKind: 'metal', weathering: 'subtle'
    });
    const matAluFrame = makeMat('mat_alu_frame', 'metal_hardware', {
        color: pal.aluFrame, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88,
        microKind: 'metal', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_corner_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.16, hdrMetalness: 0.32,
        microKind: 'panel_lines'
    });
    const matRubber = makeMat('mat_rubber_foot', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02,
        microKind: 'rubber'
    });
    const matHardware = makeMat('mat_hardware_bolt', 'metal_hardware', {
        color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matCaddy = makeMat('mat_caddy_body', 'cloth_accent', {
        color: pal.caddy, roughness: 0.72, metalness: 0.04,
        microKind: 'cloth_fold'
    });
    const matBottleA = makeMat('mat_sauce_a', 'secondary_trim', {
        color: pal.bottleA, roughness: 0.36, metalness: 0.04
    });
    const matBottleB = makeMat('mat_sauce_b', 'secondary_trim', {
        color: pal.bottleB, roughness: 0.36, metalness: 0.04
    });
    const matLampGlow = makeMat('mat_lamp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_street_table_sign', (ctx, w, h) => {
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = Math.round(w * 0.055);
        ctx.strokeRect(w * 0.05, h * 0.05, w * 0.90, h * 0.90);

        ctx.fillStyle = pal.trim;
        ctx.fillRect(w * 0.08, h * 0.09, w * 0.84, h * 0.22);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(h * 0.10)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('STREET STALL', w * 0.5, h * 0.20, w * 0.76);

        ctx.fillStyle = '#2B3038';
        ctx.font = `bold ${Math.round(h * 0.34)}px sans-serif`;
        ctx.fillText('08', w * 0.5, h * 0.56, w * 0.78);

        ctx.fillStyle = '#525964';
        ctx.font = `bold ${Math.round(h * 0.085)}px sans-serif`;
        ctx.fillText('TABLE · OPEN', w * 0.5, h * 0.82, w * 0.76);
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.04, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.raw_aluminum;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_alu_top) matByName.mat_alu_top.color.set(p.aluTop);
        if (matByName.mat_alu_frame) matByName.mat_alu_frame.color.set(p.aluFrame);
        if (matByName.mat_corner_trim) matByName.mat_corner_trim.color.set(p.trim);
        if (matByName.mat_rubber_foot) matByName.mat_rubber_foot.color.set(p.rubber);
        if (matByName.mat_hardware_bolt) matByName.mat_hardware_bolt.color.set(p.hardware);
        if (matByName.mat_caddy_body) matByName.mat_caddy_body.color.set(p.caddy);
        if (matByName.mat_sauce_a) matByName.mat_sauce_a.color.set(p.bottleA);
        if (matByName.mat_sauce_b) matByName.mat_sauce_b.color.set(p.bottleB);
        if (matByName.mat_lamp_glow) {
            matByName.mat_lamp_glow.color.set(g);
            setDayEmissive(matByName.mat_lamp_glow, g, 0.18);
            setNightEmissive(matByName.mat_lamp_glow, g, 1.55);
        }
    });

    const topCenterY = L.tableH - L.railH * 0.5;
    const innerW = L.tableW - L.railThick * 2;
    const innerD = L.tableD - L.railThick * 2;

    // 1. Primary Massing: Perimeter Extruded Aluminum Rails + Slatted Tabletop
    const railGeoFB = bakeConvexEdgeHighlight(makeRoundedBox(L.tableW - 0.016 * S, L.railH, L.railThick, 0.008 * S, 2, L.smooth));
    const railF = markNamedPart(makeMesh('table_rail_front', railGeoFB, matAluTop));
    railF.position.set(0, topCenterY, L.tableD * 0.5 - L.railThick * 0.5);
    const railB = markNamedPart(makeMesh('table_rail_back', railGeoFB, matAluTop));
    railB.position.set(0, topCenterY, -L.tableD * 0.5 + L.railThick * 0.5);
    animGroup.add(railF, railB);
    railGeoFB.dispose();

    const railGeoLR = bakeConvexEdgeHighlight(makeRoundedBox(L.railThick, L.railH, innerD + 0.012 * S, 0.008 * S, 2, L.smooth));
    for (const sgn of [-1, 1]) {
        const sideRail = markNamedPart(makeMesh(`table_rail_${sgn > 0 ? 'l' : 'r'}`, railGeoLR, matAluTop));
        sideRail.position.set(sgn * (L.tableW * 0.5 - L.railThick * 0.5), topCenterY, 0);
        animGroup.add(sideRail);
    }
    railGeoLR.dispose();

    const slatCount = 5;
    const slatGap = 0.0045 * S;
    const slatD = (innerD - slatGap * (slatCount + 1)) / slatCount;
    const slatY = L.tableH - L.slatThick * 0.5 - 0.003 * S;
    const slatGeo = makeRoundedBox(innerW + 0.012 * S, L.slatThick, slatD, 0.005 * S, 1, 2.5);
    for (let i = 0; i < slatCount; i++) {
        const sz = -innerD * 0.5 + slatGap * (i + 1) + slatD * (i + 0.5);
        const slat = makeMesh(`table_slat_${i}`, slatGeo, matAluTop);
        slat.position.set(0, slatY, sz);
        animGroup.add(slat);
    }
    slatGeo.dispose();

    // Center bi-fold seam strip & front/rear barrel hinges
    const seamStrip = makeMesh('table_fold_seam', makeRoundedBox(0.014 * S, L.slatThick + 0.004 * S, innerD + 0.008 * S, 0.003 * S, 1, 2.5), matAluFrame);
    seamStrip.position.set(0, slatY - 0.001 * S, 0);
    animGroup.add(seamStrip);

    const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.026 * S, 0.018 * S, 0.005 * S, 1, 2.5));
    const pinGeo = makeLatheProfile([[0, -0.016 * S], [0.006 * S, -0.016 * S], [0.006 * S, 0.016 * S], [0, 0.016 * S]], 8);
    for (const sz of [-1, 1]) {
        const hTag = sz > 0 ? 'front' : 'back';
        const hingeBlock = makeMesh(`table_fold_hinge_${hTag}`, hingeGeo, matTrim);
        hingeBlock.position.set(0, topCenterY - 0.004 * S, sz * (L.tableD * 0.5 + 0.003 * S));
        const pin = makeMesh(`table_fold_pin_${hTag}`, pinGeo, matHardware);
        pin.position.set(0, topCenterY - 0.004 * S, sz * (L.tableD * 0.5 + 0.010 * S));
        animGroup.add(hingeBlock, pin);
    }
    hingeGeo.dispose();
    pinGeo.dispose();

    // 4 Molded Corner Bumper Caps + Rivets
    const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.railH + 0.010 * S, 0.068 * S, 0.014 * S, 2, L.smooth));
    const rivetGeo = makeLatheProfile([[0, 0], [0.0075 * S, 0], [0.0075 * S, 0.0045 * S], [0.005 * S, 0.007 * S], [0, 0.007 * S]], 8);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const cTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const cx = sx * (L.tableW * 0.5 - 0.028 * S);
            const cz = sz * (L.tableD * 0.5 - 0.028 * S);
            const cap = markNamedPart(makeMesh(`table_corner_cap_${cTag}`, cornerGeo, matTrim));
            cap.position.set(cx, topCenterY, cz);
            const rivet = makeMesh(`table_corner_rivet_${cTag}`, rivetGeo, matHardware);
            rivet.position.set(cx, L.tableH + 0.004 * S, cz);
            animGroup.add(cap, rivet);
        }
    }
    cornerGeo.dispose();
    rivetGeo.dispose();

    // Under-table C-channel structural beams & rear carry handle (Back 3/4 detail)
    const apronY = L.tableH - L.railH - L.apronDrop * 0.5 + 0.008 * S;
    const beamGeo = makeRoundedBox(innerW - 0.04 * S, L.apronDrop, 0.032 * S, 0.006 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const beam = markNamedPart(makeMesh(`table_under_beam_${sz > 0 ? 'f' : 'b'}`, beamGeo, matAluFrame));
        beam.position.set(0, apronY, sz * L.legTopZ);
        animGroup.add(beam);
    }
    beamGeo.dispose();

    const rearHandleGrip = makeMesh('rear_carry_handle_grip', makeRoundedBox(0.14 * S, 0.020 * S, 0.020 * S, 0.008 * S, 2, 2.4), matRubber);
    rearHandleGrip.position.set(0.24 * S, topCenterY - 0.004 * S, -L.tableD * 0.5 - 0.028 * S);
    animGroup.add(rearHandleGrip);
    for (const dx of [-0.062 * S, 0.062 * S]) {
        makeStrutBetween(`rear_handle_ear_${dx > 0 ? 'l' : 'r'}`, [0.24 * S + dx, topCenterY - 0.004 * S, -L.tableD * 0.5 + 0.006 * S], [0.24 * S + dx, topCenterY - 0.004 * S, -L.tableD * 0.5 - 0.028 * S], 0.0065 * S, matHardware, { parent: animGroup, embed: 0.006 * S });
    }

    // 2. Articulated Folding Aluminum Leg Frames (Zeroed Rest Pose for Engine Folding)
    const legHingeY = apronY - 0.004 * S;
    const footGeo = makeLatheProfile([
        [0, 0],
        [0.022 * S, 0],
        [0.023 * S, 0.014 * S],
        [0.020 * S, L.footH],
        [0, L.footH]
    ], 10);
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.044 * S, 0.052 * S, 0.007 * S, 1, 2.5));
    const lockCollarGeo = makeRoundedBox(0.036 * S, 0.032 * S, 0.036 * S, 0.006 * S, 1, 2.5);

    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const legPivot = markNamedPart(mountPivotAtLocal(`leg_frame_${sideTag}_pivot`, animGroup, [sgn * L.legMountX, legHingeY, 0], {
            role: 'folding_leg',
            kind: 'rigid_pivot',
            axes: ['z'],
            limitsDeg: { z: sgn > 0 ? [-88, 0] : [0, 88] }
        }));

        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const bracket = makeMesh(`leg_hinge_bracket_${sideTag}_${zTag}`, bracketGeo, matTrim);
            bracket.position.set(sgn * L.legMountX, legHingeY + 0.006 * S, sz * L.legTopZ);
            animGroup.add(bracket);

            const pTop = [0, 0.004 * S, sz * L.legTopZ];
            const pBot = [sgn * L.legSplayX, -legHingeY + L.footH - 0.008 * S, sz * L.legBotZ];
            makeStrutBetween(`leg_tube_${sideTag}_${zTag}`, pTop, pBot, L.rLeg, matAluFrame, { parent: legPivot, embed: 0.012 * S, radialSeg: 10 });

            const foot = markNamedPart(makeMesh(`leg_rubber_foot_${sideTag}_${zTag}`, footGeo, matRubber));
            foot.position.set(sgn * L.legSplayX, -legHingeY, sz * L.legBotZ);
            legPivot.add(foot);
        }

        // Upper hinge axle & lower U-stretcher crossbar inside leg frame
        makeStrutBetween(`leg_top_axle_${sideTag}`, [0, 0, -L.legTopZ], [0, 0, L.legTopZ], L.rBrace, matHardware, { parent: legPivot, embed: 0.012 * S, radialSeg: 8 });

        const lowerFrac = (legHingeY - L.shelfY) / (legHingeY - L.footH);
        const lowX = sgn * L.legSplayX * lowerFrac;
        const lowZ = L.legTopZ + (L.legBotZ - L.legTopZ) * lowerFrac;
        const lowLocalY = L.shelfY - legHingeY;
        makeStrutBetween(`leg_low_bar_${sideTag}`, [lowX, lowLocalY, -lowZ], [lowX, lowLocalY, lowZ], L.rBrace * 1.15, matAluFrame, { parent: legPivot, embed: 0.014 * S, radialSeg: 8 });

        const midLocalY = (0.46 * S) - legHingeY;
        const midFrac = (legHingeY - 0.46 * S) / (legHingeY - L.footH);
        const midX = sgn * L.legSplayX * midFrac;
        const midZ = L.legTopZ + (L.legBotZ - L.legTopZ) * midFrac;
        makeStrutBetween(`leg_mid_bar_${sideTag}`, [midX, midLocalY, -midZ], [midX, midLocalY, midZ], L.rBrace, matAluFrame, { parent: legPivot, embed: 0.014 * S, radialSeg: 8 });

        // Diagonal folding lock struts from under-table center beam to leg mid-bar
        const collar = makeMesh(`leg_lock_collar_${sideTag}`, lockCollarGeo, matTrim);
        collar.position.set(midX, midLocalY, 0);
        legPivot.add(collar);
        makeStrutBetween(`fold_lock_strut_${sideTag}_f`, [sgn * 0.09 * S, apronY - 0.008 * S, L.legTopZ - 0.03 * S], [sgn * (L.legMountX + L.legSplayX * midFrac), 0.46 * S, midZ * 0.52], L.rBrace * 0.82, matHardware, { parent: animGroup, embed: 0.014 * S, radialSeg: 8 });
        makeStrutBetween(`fold_lock_strut_${sideTag}_b`, [sgn * 0.09 * S, apronY - 0.008 * S, -L.legTopZ + 0.03 * S], [sgn * (L.legMountX + L.legSplayX * midFrac), 0.46 * S, -midZ * 0.52], L.rBrace * 0.82, matHardware, { parent: animGroup, embed: 0.014 * S, radialSeg: 8 });
    }
    footGeo.dispose();
    bracketGeo.dispose();
    lockCollarGeo.dispose();

    // 3. Articulated Slide-Out Under-Table Utensil Tray (prismatic_slide) & Fold-Lock Lever
    const trayY = apronY - L.trayH * 0.5 - 0.010 * S;
    const trayX = 0.08 * S;
    const trayRailGeo = makeRoundedBox(0.016 * S, 0.022 * S, L.trayD + 0.04 * S, 0.004 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const tRail = makeMesh(`tray_slide_rail_${sx > 0 ? 'l' : 'r'}`, trayRailGeo, matAluFrame);
        tRail.position.set(trayX + sx * (L.trayW * 0.5 + 0.009 * S), trayY + 0.016 * S, L.tableD * 0.5 - L.trayD * 0.5 - 0.07 * S);
        animGroup.add(tRail);
    }
    trayRailGeo.dispose();

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [trayX, trayY, L.tableD * 0.5 - 0.055 * S], {
        role: 'drawer_slide',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [0, L.trayStroke] },
        defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_tray_offset', { pos: [0, 0, openAmount * L.trayStroke] });
    const trayBox = markNamedPart(makeMesh(
        'utensil_tray_box',
        makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.016 * S, L.trayH * 0.74, 0.005 * S, { upAxis: '+y' }),
        matAluTop
    ));
    trayBox.position.set(0, 0, -L.trayD * 0.5);
    const trayFrontLip = makeMesh('utensil_tray_lip', bakeConvexEdgeHighlight(makeRoundedBox(L.trayW + 0.012 * S, L.trayH * 0.62, 0.018 * S, 0.005 * S, 1, 2.5)), matTrim);
    trayFrontLip.position.set(0, -0.006 * S, 0.006 * S);
    const trayHandle = makeMesh('utensil_tray_pull', makeRoundedBox(0.095 * S, 0.016 * S, 0.020 * S, 0.006 * S, 1, 2.5), matRubber);
    trayHandle.position.set(0, -0.006 * S, 0.020 * S);
    drawerOff.add(trayBox, trayFrontLip, trayHandle);

    // Front-left folding lock lever
    const leverMountX = -L.tableW * 0.28;
    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [leverMountX, apronY - 0.004 * S, L.legTopZ + 0.016 * S], {
        role: 'lock_lever',
        kind: 'rigid_pivot',
        axes: ['x'],
        limitsDeg: { x: [0, 75] },
        defaultOpenRatio: openAmount
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [openAmount * 1.10, 0, 0] });
    const leverArm = makeMesh('lock_lever_arm', makeRoundedBox(0.022 * S, 0.056 * S, 0.014 * S, 0.005 * S, 1, 2.5), matHardware);
    leverArm.position.set(0, -0.022 * S, 0.006 * S);
    const leverKnob = makeMesh('lock_lever_knob', makeRoundedBox(0.032 * S, 0.018 * S, 0.024 * S, 0.006 * S, 1, 2.4), matRubber);
    leverKnob.position.set(0, -0.048 * S, 0.010 * S);
    leverOff.add(leverArm, leverKnob);

    // 4. Optional Structure: Lower Slatted Utility Rack (`kitLevel: 'shelf' | 'full_stall'`)
    if (hasShelf) {
        const lowFrac = (legHingeY - L.shelfY) / (legHingeY - L.footH);
        const shelfSpanX = (L.legMountX + L.legSplayX * lowFrac) * 2;
        const shelfD = 0.40 * S;
        const railY = L.shelfY + 0.012 * S;

        for (const sz of [-1, 1]) {
            const sRail = makeMesh(`shelf_rail_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(shelfSpanX + 0.014 * S, 0.020 * S, 0.022 * S, 0.005 * S, 1, 2.5), matAluFrame);
            sRail.position.set(0, railY, sz * (shelfD * 0.5 - 0.012 * S));
            animGroup.add(sRail);
        }

        const rackSlatCount = 4;
        const rackSlatW = (shelfSpanX - 0.10 * S) / rackSlatCount - 0.018 * S;
        const rackSlatGeo = makeRoundedBox(rackSlatW, 0.014 * S, shelfD - 0.022 * S, 0.004 * S, 1, 2.5);
        for (let i = 0; i < rackSlatCount; i++) {
            const rx = -(shelfSpanX - 0.10 * S) * 0.5 + (i + 0.5) * ((shelfSpanX - 0.10 * S) / rackSlatCount);
            const rSlat = makeMesh(`shelf_slat_${i}`, rackSlatGeo, matAluTop);
            rSlat.position.set(rx, railY + 0.006 * S, 0);
            animGroup.add(rSlat);
        }
        rackSlatGeo.dispose();

        // Twin side utility bag hooks on left rail
        const hookGeo = makeTaperedTube([[0, 0, 0], [0.022 * S, 0, 0], [0.028 * S, -0.028 * S, 0], [0.016 * S, -0.044 * S, 0]], 0.0045 * S, 8, 6);
        for (const hz of [-0.12 * S, 0.12 * S]) {
            const hook = makeMesh(`side_utility_hook_${hz > 0 ? 'f' : 'b'}`, hookGeo, matHardware);
            hook.position.set(L.tableW * 0.5 - 0.006 * S, topCenterY - 0.008 * S, hz);
            animGroup.add(hook);
        }
        hookGeo.dispose();
    }

    // 5. Optional Structure: Street-Stall Kit (Table Number Tent Sign + Condiment Caddy + Clip-On Market LED Lamp)
    if (hasStallKit) {
        // Table Number Tent Placard with 512px Canvas Decal
        const signX = L.tableW * 0.30;
        const signZ = L.tableD * 0.18;
        const signBase = makeMesh('table_sign_base', makeRoundedBox(0.135 * S, 0.016 * S, 0.072 * S, 0.005 * S, 1, 2.5), matTrim);
        signBase.position.set(signX, L.tableH + 0.005 * S, signZ);
        signBase.rotation.y = -0.18;
        const signFace = markNamedPart(makeMesh('table_sign_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.125 * S, 0.148 * S, 0.018 * S, 0.005 * S, 1, 2.5)), matTrim));
        signFace.position.set(signX, L.tableH + 0.078 * S, signZ);
        signFace.rotation.set(-0.14, -0.18, 0);
        animGroup.add(signBase, signFace);
        mountSurfaceDecal('table_sign_decal_f', signFace, matSignDecal, [0.108 * S, 0.130 * S], { face: '+z', surfaceOffset: 0.0045 });

        // Condiment & Napkin Caddy + Twin Street Sauce Bottles
        const cadX = L.tableW * 0.24;
        const cadZ = -L.tableD * 0.18;
        const caddy = markNamedPart(makeMesh('condiment_caddy_box', makeRecessedPanel(0.17 * S, 0.088 * S, 0.125 * S, 0.014 * S, 0.068 * S, 0.005 * S, { upAxis: '+y' }), matCaddy));
        caddy.position.set(cadX, L.tableH + 0.041 * S, cadZ);
        caddy.rotation.y = 0.06 + (rand() - 0.5) * 0.04;
        animGroup.add(caddy);

        const bottleGeo = makeLatheProfile([
            [0, 0], [0.022 * S, 0], [0.024 * S, 0.012 * S], [0.023 * S, 0.105 * S],
            [0.012 * S, 0.128 * S], [0.006 * S, 0.156 * S], [0, 0.156 * S]
        ], 10);
        const bottleA = makeMesh('condiment_bottle_a', bottleGeo, matBottleA);
        bottleA.position.set(cadX - 0.036 * S, L.tableH + 0.018 * S, cadZ - 0.008 * S);
        bottleA.rotation.set(0.02, 0, -0.03);
        const bottleB = makeMesh('condiment_bottle_b', bottleGeo, matBottleB);
        bottleB.position.set(cadX + 0.034 * S, L.tableH + 0.018 * S, cadZ + 0.006 * S);
        bottleB.rotation.set(-0.02, 0, 0.025);
        animGroup.add(bottleA, bottleB);
        bottleGeo.dispose();

        // Rechargeable Clip-On Night-Market LED Lamp on Rear-Left Rail
        const lampX = -L.tableW * 0.34;
        const lampZ = -L.tableD * 0.5 + 0.016 * S;
        const clampBody = markNamedPart(makeMesh('market_lamp_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.064 * S, 0.058 * S, 0.008 * S, 2, 2.5)), matRubber));
        clampBody.position.set(lampX, topCenterY + 0.008 * S, lampZ);
        const clampScrew = makeMesh('market_lamp_screw', makeLatheProfile([[0, 0], [0.012 * S, 0], [0.012 * S, 0.014 * S], [0.005 * S, 0.014 * S], [0.005 * S, 0.034 * S], [0, 0.034 * S]], 8), matHardware);
        clampScrew.position.set(lampX, topCenterY - 0.044 * S, lampZ);
        animGroup.add(clampBody, clampScrew);

        const neckPts = [
            [lampX, L.tableH + 0.010 * S, lampZ],
            [lampX - 0.025 * S, L.tableH + 0.16 * S, lampZ - 0.035 * S],
            [lampX + 0.020 * S, L.tableH + 0.30 * S, lampZ + 0.045 * S],
            [lampX + 0.075 * S, L.tableH + 0.33 * S, lampZ + 0.125 * S]
        ];
        const lampNeck = makeMesh('market_lamp_gooseneck', makeTaperedTube(neckPts, 0.0085 * S, 14, 8), matAluFrame);
        animGroup.add(lampNeck);

        const shadeGeo = makeLatheProfile([
            [0, 0.072 * S],
            [0.024 * S, 0.072 * S],
            [0.058 * S, 0.032 * S],
            [0.066 * S, 0],
            [0.056 * S, 0],
            [0.020 * S, 0.058 * S],
            [0, 0.058 * S]
        ], 12);
        const shade = markNamedPart(makeMesh('market_lamp_shade', shadeGeo, matTrim));
        shade.position.set(lampX + 0.082 * S, L.tableH + 0.275 * S, lampZ + 0.135 * S);
        shade.rotation.set(0.28, 0, -0.22);
        const diffuserGeo = makeLatheProfile([
            [0, 0], [0.046 * S, 0], [0.044 * S, 0.012 * S], [0.022 * S, 0.022 * S], [0, 0.022 * S]
        ], 10);
        const diffuser = makeMesh('market_lamp_diffuser', diffuserGeo, matLampGlow, false);
        diffuser.position.set(lampX + 0.088 * S, L.tableH + 0.272 * S, lampZ + 0.142 * S);
        diffuser.rotation.set(0.28, 0, -0.22);
        animGroup.add(shade, diffuser);
        shadeGeo.dispose();
        diffuserGeo.dispose();
    }

    // 6. Standard Sockets & Analytical Collider
    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [-L.tableW * 0.15, L.tableH, 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.trayD * 0.48], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(animGroup, { name: 'col_street_table_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}