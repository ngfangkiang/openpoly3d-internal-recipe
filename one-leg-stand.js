// Asset: one_leg_stand | Pack: interior | OpenPoly3D V1.0 Recipe
// Sculpted height-adjustable one-leg pedestal stand with tilting tabletop, cable clips, optional mid-shelf & clip-on lamp.

export const meta = {
    id: 'one_leg_stand',
    name: 'Artisan One-Leg Stand',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['pedestal_stand', 'height_adjustable', 'tilt_tabletop', 'surface_placement'],
    sceneTags: ['stand', 'pedestal', 'one_leg', 'side_table', 'lectern', 'furniture', 'interior', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_brass', options: ['walnut_brass', 'nordic_oak', 'obsidian_chrome'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        topWidth: { type: 'number', group: 'proportion', default: 0.54, min: 0.42, max: 0.68, step: 0.04 },
        hasMidShelf: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut Pedestal Stand', values: { colorway: 'walnut_brass', accentColor: '', topWidth: 0.54, hasMidShelf: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Minimal Stand', values: { colorway: 'nordic_oak', accentColor: '', topWidth: 0.42, hasMidShelf: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Elevated Studio Lectern', values: { colorway: 'obsidian_chrome', accentColor: '', topWidth: 0.68, hasMidShelf: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Reading Stand', values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', topWidth: 0.56, hasMidShelf: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Slim Nordic Bistro Stand', values: { colorway: 'nordic_oak', accentColor: '#00E5FF', topWidth: 0.50, hasMidShelf: false, openAmount: 0.2, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['swivel_lounge_chair', 'artisan_floor_lamp', 'modular_book_caddy', 'minimal_cafe_stool'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_brass', 'nordic_oak', 'obsidian_chrome'], 'walnut_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const topWidth = clamp(options.topWidth, 0.42, 0.68, 0.54);
    const hasMidShelf = options.hasMidShelf !== undefined ? Boolean(options.hasMidShelf) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, topWidth, hasMidShelf, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'ergonomic_furniture', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        walnut_brass: { wood: '#7D512D', woodDark: '#5A371C', brass: '#D4A24C', frame: '#2E343E', chrome: '#C4CED8', pad: '#364A44', rubber: '#262A30', glow: '#FF9E2C' },
        nordic_oak: { wood: '#D4B487', woodDark: '#A8865B', brass: '#C8A35A', frame: '#4A525E', chrome: '#D0D8E0', pad: '#2F6FD6', rubber: '#323740', glow: '#FFF0A8' },
        obsidian_chrome: { wood: '#3E4450', woodDark: '#272B33', brass: '#B8C4D0', frame: '#1E222A', chrome: '#D4DCE4', pad: '#C93B4B', rubber: '#1C1F24', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPad: 0.228 * S,
        rBase: 0.242 * S,
        baseH: 0.052 * S,
        rColBot: 0.048 * S,
        rColMid: 0.036 * S,
        rColTop: 0.044 * S,
        colTopY: 0.475 * S,
        rShaft: 0.023 * S,
        shaftExposeH: 0.172 * S,
        liftStroke: 0.14 * S,
        yokePivotY: 0.218 * S,
        topW: topWidth * S,
        topD: topWidth * 0.76 * S,
        topThick: 0.038 * S,
        midShelfY: 0.34 * S,
        midShelfZ: 0.105 * S,
        rShelf: 0.118 * S,
        hasMidShelf: hasMidShelf ? 1 : 0
    });

    const smooth = roleProfile.smoothness || 2.4;
    const matWood = makeMat('mat_stand_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle' });
    const matWoodDark = makeMat('mat_stand_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.02 });
    const matBrass = makeMat('mat_stand_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matFrame = makeMat('mat_stand_frame', 'metal_hardware', { color: pal.frame, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.82 });
    const matChrome = makeMat('mat_stand_chrome', 'metal_hardware', { color: pal.chrome, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92 });
    const matPad = makeMat('mat_stand_pad', 'secondary_trim', { color: pal.pad, roughness: 0.84, metalness: 0.02, microKind: 'leather' });
    const matRubber = makeMat('mat_stand_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matGlow = makeMat('mat_stand_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matTopMedallion = makeCanvasDecal('mat_stand_medallion', (ctx, w, h) => {
        ctx.fillStyle = '#B8893A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#FFF3D1';
        ctx.lineWidth = Math.max(4, w * 0.035);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#2B2014';
        ctx.font = `bold ${Math.round(h * 0.18)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MONO', w * 0.5, h * 0.43, w * 0.68);
        ctx.font = `600 ${Math.round(h * 0.11)}px sans-serif`;
        ctx.fillText('STUDIO 01', w * 0.5, h * 0.62, w * 0.64);
    }, { size: 256, clipCircle: true, roughness: 0.28, metalness: 0.54 });

    const matRearSpec = makeCanvasDecal('mat_stand_rear_spec', (ctx, w, h) => {
        ctx.fillStyle = '#232730';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#F2D08B';
        ctx.font = `bold ${Math.round(h * 0.24)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ONE-LEG PEDESTAL', w * 0.5, h * 0.36, w * 0.82);
        ctx.fillStyle = '#B8C4D0';
        ctx.font = `600 ${Math.round(h * 0.16)}px monospace`;
        ctx.fillText('MAX LOAD 18 KG', w * 0.5, h * 0.68, w * 0.80);
    }, { width: 256, height: 128, roughness: 0.36, metalness: 0.40 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
        if (matByName.mat_stand_wood_dark) matByName.mat_stand_wood_dark.color.set(p.woodDark);
        if (matByName.mat_stand_brass) matByName.mat_stand_brass.color.set(p.brass);
        if (matByName.mat_stand_frame) matByName.mat_stand_frame.color.set(p.frame);
        if (matByName.mat_stand_chrome) matByName.mat_stand_chrome.color.set(p.chrome);
        if (matByName.mat_stand_pad) matByName.mat_stand_pad.color.set(p.pad);
        if (matByName.mat_stand_glow) {
            matByName.mat_stand_glow.color.set(g);
            setDayEmissive(matByName.mat_stand_glow, g, 0.22);
            setNightEmissive(matByName.mat_stand_glow, g, 1.55);
        }
    });

    // ---- Primary Pedestal Base & Sculpted Single Column ----
    const padGeo = makeLatheProfile([
        [0, 0], [L.rPad, 0], [L.rPad, 0.008 * S], [L.rPad * 0.94, 0.011 * S], [0, 0.011 * S]
    ], 24);
    const padMesh = markNamedPart(makeMesh('stand_rubber_foot_pad', padGeo, matRubber));
    animGroup.add(padMesh);
    padGeo.dispose();

    const baseGeo = makeLatheProfile([
        [0, 0.007 * S],
        [L.rBase, 0.007 * S],
        [L.rBase, 0.022 * S],
        [L.rBase * 0.92, 0.034 * S],
        [L.rBase * 0.62, 0.045 * S],
        [0.072 * S, L.baseH],
        [0, L.baseH]
    ], 28);
    const baseMesh = markNamedPart(makeMesh('stand_base_plinth', baseGeo, matFrame));
    animGroup.add(baseMesh);
    baseGeo.dispose();

    const baseRingGeo = makeLatheProfile([
        [0, L.baseH - 0.006 * S],
        [0.076 * S, L.baseH - 0.006 * S],
        [0.076 * S, L.baseH + 0.010 * S],
        [0.064 * S, L.baseH + 0.016 * S],
        [0, L.baseH + 0.016 * S]
    ], 22);
    const baseRing = markNamedPart(makeMesh('stand_base_brass_ring', baseRingGeo, matBrass));
    animGroup.add(baseRing);
    baseRingGeo.dispose();

    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.020 * S, 0.145 * S, 0.007 * S, 2, smooth));
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5 + Math.PI * 0.25;
        const rib = makeMesh(`stand_base_rib_${i + 1}`, ribGeo, matWoodDark);
        rib.position.set(Math.sin(ang) * 0.13 * S, 0.025 * S, Math.cos(ang) * 0.13 * S);
        rib.rotation.set(0.14, ang, 0);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const colGeo = makeLatheProfile([
        [0, L.baseH - 0.008 * S],
        [L.rColBot * 1.18, L.baseH - 0.008 * S],
        [L.rColBot * 1.12, L.baseH + 0.028 * S],
        [L.rColBot, L.baseH + 0.065 * S],
        [L.rColMid, L.colTopY * 0.56],
        [L.rColTop * 0.94, L.colTopY - 0.055 * S],
        [L.rColTop, L.colTopY],
        [0, L.colTopY]
    ], 22);
    const colMesh = markNamedPart(makeMesh('stand_lower_column', colGeo, matWood));
    animGroup.add(colMesh);
    colGeo.dispose();

    const clampGeo = makeLatheProfile([
        [0, L.colTopY - 0.018 * S],
        [L.rColTop + 0.010 * S, L.colTopY - 0.018 * S],
        [L.rColTop + 0.012 * S, L.colTopY + 0.006 * S],
        [L.rColTop + 0.009 * S, L.colTopY + 0.032 * S],
        [L.rShaft + 0.012 * S, L.colTopY + 0.038 * S],
        [0, L.colTopY + 0.038 * S]
    ], 20);
    const clampMesh = markNamedPart(makeMesh('stand_height_clamp_collar', clampGeo, matBrass));
    animGroup.add(clampMesh);
    clampGeo.dispose();

    const leverStem = makeMesh('stand_height_clamp_stem', makeRoundedBox(0.044 * S, 0.014 * S, 0.014 * S, 0.005 * S, 1, 2.5), matBrass);
    leverStem.position.set(L.rColTop + 0.026 * S, L.colTopY + 0.010 * S, 0);
    const leverKnobGeo = makeLatheProfile([[0, -0.016 * S], [0.016 * S, -0.014 * S], [0.018 * S, 0.012 * S], [0, 0.016 * S]], 12);
    const leverKnob = makeMesh('stand_height_clamp_knob', leverKnobGeo, matFrame);
    leverKnob.rotation.z = -Math.PI * 0.5;
    leverKnob.position.set(L.rColTop + 0.048 * S, L.colTopY + 0.010 * S, 0);
    animGroup.add(leverStem, leverKnob);
    leverKnobGeo.dispose();

    // ---- Rear -Z Service Detail (Cable Clips & Spec Plate) ----
    const clipGeo = makeRoundedBox(0.028 * S, 0.022 * S, 0.028 * S, 0.006 * S, 1, 2.5);
    const clipLow = markNamedPart(makeMesh('stand_rear_cable_clip_low', clipGeo, matFrame));
    clipLow.position.set(0, 0.175 * S, -L.rColBot + 0.002 * S);
    const clipHigh = makeMesh('stand_rear_cable_clip_high', clipGeo, matFrame);
    clipHigh.position.set(0, 0.375 * S, -L.rColMid - 0.004 * S);
    animGroup.add(clipLow, clipHigh);
    clipGeo.dispose();

    const rearPlate = markNamedPart(makeMesh('stand_rear_spec_plate', makeRoundedBox(0.072 * S, 0.036 * S, 0.014 * S, 0.004 * S, 1, 2.5), matBrass));
    rearPlate.position.set(0, 0.275 * S, -L.rColMid - 0.004 * S);
    animGroup.add(rearPlate);
    mountSurfaceDecal('stand_rear_spec_decal', rearPlate, matRearSpec, [0.060 * S, 0.028 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // ---- Optional Mid-Column Utility Shelf (Structure Knob) ----
    if (hasMidShelf) {
        const midCollarGeo = makeLatheProfile([
            [0, L.midShelfY - 0.022 * S],
            [L.rColMid + 0.013 * S, L.midShelfY - 0.022 * S],
            [L.rColMid + 0.015 * S, L.midShelfY + 0.022 * S],
            [0, L.midShelfY + 0.022 * S]
        ], 18);
        const midCollar = markNamedPart(makeMesh('stand_mid_shelf_collar', midCollarGeo, matBrass));
        animGroup.add(midCollar);
        midCollarGeo.dispose();

        const shelfGeo = makeLatheProfile([
            [0, 0], [L.rShelf * 0.88, 0], [L.rShelf, 0.008 * S],
            [L.rShelf, 0.022 * S], [L.rShelf * 0.93, 0.022 * S],
            [L.rShelf * 0.90, 0.012 * S], [0, 0.012 * S]
        ], 24);
        const midShelf = markNamedPart(makeMesh('stand_mid_shelf_tray', shelfGeo, matWood));
        midShelf.position.set(0, L.midShelfY, L.midShelfZ);
        animGroup.add(midShelf);
        shelfGeo.dispose();

        makeStrutBetween('stand_mid_strut_l', [-0.022 * S, L.midShelfY - 0.012 * S, 0.018 * S], [-0.048 * S, L.midShelfY + 0.004 * S, L.midShelfZ + 0.015 * S], 0.009 * S, matFrame, { parent: animGroup, embed: 0.012 * S });
        makeStrutBetween('stand_mid_strut_r', [0.022 * S, L.midShelfY - 0.012 * S, 0.018 * S], [0.048 * S, L.midShelfY + 0.004 * S, L.midShelfZ + 0.015 * S], 0.009 * S, matFrame, { parent: animGroup, embed: 0.012 * S });

        const coasterGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.044 * S, 0.006 * S], [0, 0.006 * S]], 16);
        const coaster = makeMesh('stand_mid_coaster', coasterGeo, matPad);
        coaster.position.set(0.024 * S, L.midShelfY + 0.011 * S, L.midShelfZ + 0.010 * S);
        animGroup.add(coaster);
        coasterGeo.dispose();

        const pen = makeMesh('stand_mid_pen', makeRoundedBox(0.009 * S, 0.009 * S, 0.125 * S, 0.004 * S, 1, 2.5), matBrass);
        pen.position.set(-0.044 * S, L.midShelfY + 0.015 * S, L.midShelfZ - 0.004 * S);
        pen.rotation.y = 0.24 + (rand() - 0.5) * 0.08;
        animGroup.add(pen);
    }

    // ---- Telescoping Inner Shaft (Prismatic Slide Joint) ----
    const columnPivot = markNamedPart(mountPivotAtLocal('column_slide_pivot', animGroup, [0, L.colTopY + 0.02 * S, 0], {
        role: 'height_lift', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, L.liftStroke] }, defaultOpenRatio: openAmount
    }));
    const columnOff = makeOffsetGroup(columnPivot, 'column_slide_offset', { pos: [0, openAmount * L.liftStroke, 0] });

    const shaftGeo = makeLatheProfile([
        [0, -0.18 * S], [L.rShaft, -0.18 * S], [L.rShaft, L.shaftExposeH], [0, L.shaftExposeH]
    ], 18);
    const shaftMesh = markNamedPart(makeMesh('stand_inner_shaft', shaftGeo, matChrome));
    columnOff.add(shaftMesh);
    shaftGeo.dispose();

    const capGeo = makeLatheProfile([
        [0, L.shaftExposeH - 0.014 * S],
        [0.036 * S, L.shaftExposeH - 0.014 * S],
        [0.038 * S, L.shaftExposeH + 0.016 * S],
        [0, L.shaftExposeH + 0.016 * S]
    ], 18);
    const shaftCap = makeMesh('stand_shaft_top_cap', capGeo, matBrass);
    columnOff.add(shaftCap);
    capGeo.dispose();

    const yokeBase = markNamedPart(makeMesh('stand_yoke_base', makeRoundedBox(0.088 * S, 0.022 * S, 0.052 * S, 0.007 * S, 2, smooth), matFrame));
    yokeBase.position.set(0, L.shaftExposeH + 0.022 * S, 0);
    columnOff.add(yokeBase);

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.044 * S, 0.046 * S, 0.006 * S, 2, smooth));
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`stand_yoke_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matFrame);
        cheek.position.set(sgn * 0.036 * S, L.shaftExposeH + 0.042 * S, 0);
        columnOff.add(cheek);
    }
    cheekGeo.dispose();

    const axleGeo = makeLatheProfile([[0, -0.052 * S], [0.010 * S, -0.052 * S], [0.010 * S, 0.052 * S], [0, 0.052 * S]], 12);
    const axleMesh = makeMesh('stand_tilt_axle', axleGeo, matChrome);
    axleMesh.rotation.z = Math.PI * 0.5;
    axleMesh.position.set(0, L.yokePivotY, 0);
    const tiltKnobGeo = makeLatheProfile([[0, -0.014 * S], [0.020 * S, -0.012 * S], [0.022 * S, 0.012 * S], [0, 0.015 * S]], 14);
    const tiltKnob = makeMesh('stand_tilt_knob_r', tiltKnobGeo, matBrass);
    tiltKnob.rotation.z = Math.PI * 0.5;
    tiltKnob.position.set(-0.060 * S, L.yokePivotY, 0);
    columnOff.add(axleMesh, tiltKnob);
    axleGeo.dispose();
    tiltKnobGeo.dispose();

    // ---- Tilting Tabletop Assembly (Revolute Pitch Joint) ----
    const topPivot = markNamedPart(mountPivotAtLocal('top_tilt_pivot', columnOff, [0, L.yokePivotY, 0], {
        role: 'tabletop_tilt', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-12, 28] }, defaultOpenRatio: openAmount
    }));
    const topOff = makeOffsetGroup(topPivot, 'top_tilt_offset', { rot: [openAmount * 0.24, 0, 0] });

    const spiderBase = makeMesh('stand_under_spider', makeRoundedBox(0.054 * S, 0.026 * S, 0.14 * S, 0.007 * S, 2, smooth), matFrame);
    spiderBase.position.set(0, 0.008 * S, 0);
    topOff.add(spiderBase);

    const underRibGeo = makeRoundedBox(L.topW * 0.68, 0.016 * S, 0.028 * S, 0.005 * S, 1, 2.5);
    const underRibF = makeMesh('stand_under_rib_f', underRibGeo, matFrame);
    underRibF.position.set(0, 0.014 * S, 0.042 * S);
    const underRibB = makeMesh('stand_under_rib_b', underRibGeo, matFrame);
    underRibB.position.set(0, 0.014 * S, -0.042 * S);
    topOff.add(underRibF, underRibB);
    underRibGeo.dispose();

    const topY = 0.018 * S + L.topThick * 0.5;
    const topSurfaceY = 0.018 * S + L.topThick;
    const tabletop = markNamedPart(makeMesh('stand_tabletop', bakeConvexEdgeHighlight(makeRoundedBox(L.topW, L.topThick, L.topD, 0.016 * S, 3, smooth)), matWood));
    tabletop.position.set(0, topY, 0);
    topOff.add(tabletop);

    const inlayPad = markNamedPart(makeMesh('stand_inlay_pad', makeRoundedBox(L.topW * 0.80, 0.008 * S, L.topD * 0.72, 0.004 * S, 2, 2.5), matPad));
    inlayPad.position.set(0, topSurfaceY + 0.002 * S, -0.008 * S);
    topOff.add(inlayPad);

    // Front brass book/tablet retaining lip
    const railZ = L.topD * 0.5 - 0.028 * S;
    const railMesh = markNamedPart(makeMesh('stand_front_stopper_rail', bakeConvexEdgeHighlight(makeRoundedBox(L.topW * 0.74, 0.012 * S, 0.012 * S, 0.005 * S, 1, 2.6)), matBrass));
    railMesh.position.set(0, topSurfaceY + 0.013 * S, railZ);
    topOff.add(railMesh);
    const postGeo = makeLatheProfile([[0, 0], [0.007 * S, 0], [0.006 * S, 0.016 * S], [0, 0.016 * S]], 10);
    for (const sgn of [-1, 1]) {
        const post = makeMesh(`stand_stopper_post_${sgn > 0 ? 'l' : 'r'}`, postGeo, matBrass);
        post.position.set(sgn * L.topW * 0.30, topSurfaceY - 0.003 * S, railZ);
        topOff.add(post);
    }
    postGeo.dispose();

    // Circular brass brand medallion on rear-right tabletop corner
    const badgeGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.025 * S, 0.006 * S], [0, 0.006 * S]], 18);
    const badgeMesh = makeMesh('stand_top_badge_disc', badgeGeo, matBrass);
    badgeMesh.position.set(-L.topW * 0.36, topSurfaceY - 0.001 * S, -L.topD * 0.34);
    topOff.add(badgeMesh);
    badgeGeo.dispose();
    mountSurfaceDecal('stand_top_medallion_decal', badgeMesh, matTopMedallion, [0.044 * S, 0.044 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: topOff
    });

    // Asymmetric Clip-On Studio Reading Light (Rear-Left Corner)
    const lx = L.topW * 0.36;
    const lz = -L.topD * 0.38;
    const lampClamp = markNamedPart(makeMesh('stand_lamp_clamp', makeRoundedBox(0.048 * S, 0.056 * S, 0.046 * S, 0.009 * S, 2, smooth), matFrame));
    lampClamp.position.set(lx, topY + 0.004 * S, lz - 0.008 * S);
    topOff.add(lampClamp);

    const neckGeo = makeTaperedTube([
        [lx, topSurfaceY + 0.006 * S, lz - 0.006 * S],
        [lx + 0.02 * S, topSurfaceY + 0.13 * S, lz - 0.02 * S],
        [lx - 0.02 * S, topSurfaceY + 0.24 * S, lz + 0.04 * S],
        [lx - 0.08 * S, topSurfaceY + 0.23 * S, lz + 0.10 * S]
    ], [0.0085 * S, 0.0075 * S, 0.007 * S, 0.007 * S], 14, 10);
    const lampNeck = markNamedPart(makeMesh('stand_lamp_gooseneck', neckGeo, matBrass));
    topOff.add(lampNeck);
    neckGeo.dispose();

    const shadeGeo = makeLatheProfile([
        [0, 0.068 * S], [0.018 * S, 0.068 * S], [0.046 * S, 0.004 * S],
        [0.042 * S, 0], [0.036 * S, 0.006 * S], [0.014 * S, 0.060 * S], [0, 0.060 * S]
    ], 16);
    const lampShade = markNamedPart(makeMesh('stand_lamp_shade', shadeGeo, matFrame));
    lampShade.position.set(lx - 0.088 * S, topSurfaceY + 0.178 * S, lz + 0.112 * S);
    lampShade.rotation.set(0.32, 0, 0.26);
    const lampBulb = makeMesh('stand_lamp_bulb', new THREE.SphereGeometry(0.019 * S, 10, 8), matGlow, false);
    lampBulb.position.set(lx - 0.094 * S, topSurfaceY + 0.194 * S, lz + 0.118 * S);
    topOff.add(lampShade, lampBulb);
    shadeGeo.dispose();

    // ---- Sockets & Analytical Colliders ----
    addSocket('tabletop_center', topOff, [0, topSurfaceY + 0.006 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tome'] });
    addSocket('top_stack', topOff, [0, topSurfaceY + 0.006 * S, -0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    if (hasMidShelf) {
        addSocket('interior_socket', animGroup, [0, L.midShelfY + 0.016 * S, L.midShelfZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    }

    addAutoCollider([padMesh, baseMesh, colMesh, clampMesh], { name: 'col_stand_base_column', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([tabletop, railMesh, lampClamp], { name: 'col_stand_tabletop', type: 'box', parentNode: topOff, layer: 'prop' });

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