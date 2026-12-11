// Asset: school_classroom_desk | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Blueprint: Flip-top student desk with recessed book cubby, sliding pencil tray, modesty panel & study props.
// Rig: hinge_mechanism (lid_pivot revolute -X, drawer_pencil_pivot prismatic +Z) | Pivot: bottom-center.

export const meta = {
    id: 'school_classroom_desk',
    name: 'School Classroom Desk',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_lid', 'openable_drawer', 'surface_placement'],
    sceneTags: ['school', 'classroom', 'desk', 'student', 'campus', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'maple_steel', options: ['maple_steel', 'classic_oak', 'academy_navy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 0.76, min: 0.64, max: 0.96, step: 0.08 },
        hasStudyProps: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.12, step: 0.04 }
    },
    presets: {
        default_hero: { label: 'Maple Classroom Desk', values: { colorway: 'maple_steel', accentColor: '', widthSpan: 0.76, hasStudyProps: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Elementary Desk', values: { colorway: 'classic_oak', accentColor: '', widthSpan: 0.64, hasStudyProps: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Open Study Desk', values: { colorway: 'academy_navy', accentColor: '', widthSpan: 0.96, hasStudyProps: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Study Session', values: { colorway: 'maple_steel', accentColor: '#FF9E2C', widthSpan: 0.80, hasStudyProps: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Classic Oak', values: { colorway: 'classic_oak', accentColor: '#00E5FF', widthSpan: 0.88, hasStudyProps: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['school_classroom_chair', 'classroom_chalkboard_wall', 'teacher_wooden_lectern', 'school_hallway_locker'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        mountPivotAtLocal, makeOffsetGroup, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['maple_steel', 'classic_oak', 'academy_navy'], 'maple_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.64, 0.96, 0.76);
    const hasStudyProps = options.hasStudyProps !== undefined ? Boolean(options.hasStudyProps) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.88, 1.12, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasStudyProps, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        maple_steel: {
            wood: '#D6AE7B', woodDark: '#A87C4B', frame: '#4E5B6B', hardware: '#C8D2DC',
            brass: '#D4A24C', rubber: '#2E333B', bookA: '#C93B4B', bookB: '#2F6FD6',
            paper: '#FFF6E5', cup: '#3B8C5A', glow: '#FF9E2C'
        },
        classic_oak: {
            wood: '#9C6B3F', woodDark: '#6E4726', frame: '#3A414A', hardware: '#D4A24C',
            brass: '#D4A24C', rubber: '#282C33', bookA: '#3B8C5A', bookB: '#C93B4B',
            paper: '#F7EEDB', cup: '#2F6FD6', glow: '#FFF0A8'
        },
        academy_navy: {
            wood: '#C8A882', woodDark: '#8F6F4C', frame: '#293D5A', hardware: '#B8C4D0',
            brass: '#D9AD5B', rubber: '#242930', bookA: '#E07A38', bookB: '#3B8C5A',
            paper: '#FFF8EC', cup: '#C93B4B', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.maple_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const deskW = widthSpan * S;
    const deskH = 0.75 * S;
    const deskD = 0.54 * S;
    const topThick = 0.034 * S;
    const boxW = deskW - 0.068 * S;
    const boxH = 0.132 * S;
    const boxD = deskD - 0.076 * S;
    const boxCenterY = deskH - topThick - boxH * 0.5 + 0.004 * S;
    const boxBottomY = boxCenterY - boxH * 0.5;
    const lidHingeZ = -boxD * 0.5 + 0.014 * S;
    const lidHingeY = deskH - topThick * 0.5;
    const lidCenterLocalZ = -lidHingeZ;
    const trayW = Math.min(0.32 * S, boxW * 0.52);
    const trayH = 0.042 * S;
    const trayD = 0.22 * S;
    const trayStroke = 0.16 * S;

    const L = strictLayout({
        S, deskW, deskH, deskD, topThick,
        boxW, boxH, boxD, boxCenterY, boxBottomY,
        lidHingeZ, lidHingeY, lidCenterLocalZ,
        legX: boxW * 0.5 - 0.036 * S,
        legZ: boxD * 0.5 - 0.036 * S,
        legTopY: boxBottomY + 0.018 * S,
        stretcherY: 0.17 * S,
        modestyH: 0.22 * S,
        modestyY: boxBottomY - 0.11 * S + 0.012 * S,
        trayW, trayH, trayD, trayStroke,
        trayX: boxW * 0.20,
        trayY: boxBottomY - trayH * 0.5 + 0.004 * S,
        rLegBot: 0.016 * S,
        rLegTop: 0.021 * S,
        rBulb: 0.020 * S,
        maxLidOpenRad: 48 * Math.PI / 180
    });

    const smooth = roleProfile.smoothness || 2.4;
    const bevSeg = roleProfile.bevelSegments || 2;
    const wMode = roleProfile.weatheringPreset || 'subtle';

    const matWood = makeMat('mat_desk_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.68, metalness: 0.02, weathering: wMode
    });
    const matWoodDark = makeMat('mat_desk_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.74, metalness: 0.02, weathering: wMode
    });
    const matFrame = makeMat('mat_desk_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.42, metalness: 0.36, hdrMetalness: 0.72, weathering: wMode
    });
    const matHardware = makeMat('mat_desk_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_desk_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_desk_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matBookA = makeMat('mat_book_cover_a', 'cloth_accent', {
        color: pal.bookA, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBookB = makeMat('mat_book_cover_b', 'cloth_accent', {
        color: pal.bookB, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matPaper = makeMat('mat_paper_pages', 'secondary_trim', {
        color: pal.paper, roughness: 0.86, metalness: 0.0
    });
    const matCup = makeMat('mat_pencil_cup', 'primary_surface', {
        color: pal.cup, roughness: 0.44, metalness: 0.06
    });
    const matGlow = makeMat('mat_lamp_bulb', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const plaqueDecalMat = makeCanvasDecal('mat_desk_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2B313B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = Math.max(4, w * 0.03);
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(h * 0.34)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ROOM 2B', w * 0.5, h * 0.36, w * 0.82);
        ctx.fillStyle = '#D4A24C';
        ctx.font = `bold ${Math.round(h * 0.26)}px sans-serif`;
        ctx.fillText('DESK · 04', w * 0.5, h * 0.70, w * 0.82);
    }, { width: 256, height: 128, roughness: 0.32, metalness: 0.20, transparent: false });

    const inkwellDecalMat = makeCanvasDecal('mat_inkwell_emblem', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#3A414A';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.08;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.38, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#1E232B';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.18, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.maple_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_desk_wood) matByName.mat_desk_wood.color.set(p.wood);
        if (matByName.mat_desk_wood_dark) matByName.mat_desk_wood_dark.color.set(p.woodDark);
        if (matByName.mat_desk_frame) matByName.mat_desk_frame.color.set(p.frame);
        if (matByName.mat_desk_hardware) matByName.mat_desk_hardware.color.set(p.hardware);
        if (matByName.mat_desk_brass) matByName.mat_desk_brass.color.set(p.brass);
        if (matByName.mat_book_cover_a) matByName.mat_book_cover_a.color.set(p.bookA);
        if (matByName.mat_book_cover_b) matByName.mat_book_cover_b.color.set(p.bookB);
        if (matByName.mat_pencil_cup) matByName.mat_pencil_cup.color.set(p.cup);
        if (matByName.mat_lamp_bulb) {
            matByName.mat_lamp_bulb.color.set(g);
            setDayEmissive(matByName.mat_lamp_bulb, g, 0.22);
            setNightEmissive(matByName.mat_lamp_bulb, g, 1.55);
        }
    });

    // 1. Structural Steel Frame, Turned Legs, Glides & Stretchers
    const legGeo = makeLatheProfile([
        [0, 0.026 * S], [L.rLegBot, 0.026 * S], [L.rLegBot * 1.06, 0.22 * S],
        [L.rLegTop, L.legTopY], [0, L.legTopY]
    ], 12);
    const glideGeo = makeLatheProfile([
        [0, 0], [L.rLegBot * 1.32, 0], [L.rLegBot * 1.32, 0.016 * S],
        [L.rLegBot * 1.12, 0.032 * S], [0, 0.032 * S]
    ], 12);
    const sleeveGeo = makeLatheProfile([
        [0, 0.14 * S], [L.rLegBot * 1.24, 0.14 * S],
        [L.rLegBot * 1.24, 0.20 * S], [0, 0.20 * S]
    ], 10);

    for (const sx of [-1, 1]) {
        const sTag = sx > 0 ? 'l' : 'r';
        for (const sz of [-1, 1]) {
            const tag = `${sTag}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * L.legX;
            const lz = sz * L.legZ;
            const leg = markNamedPart(makeMesh(`desk_leg_${tag}`, legGeo, matFrame));
            leg.position.set(lx, 0, lz);
            const glide = makeMesh(`desk_glide_${tag}`, glideGeo, matRubber);
            glide.position.set(lx, 0, lz);
            const sleeve = makeMesh(`desk_leg_sleeve_${tag}`, sleeveGeo, matHardware);
            sleeve.position.set(lx, 0, lz);
            animGroup.add(leg, glide, sleeve);
        }
        makeStrutBetween(
            `desk_stretcher_side_${sTag}`,
            [sx * L.legX, L.stretcherY, -L.legZ],
            [sx * L.legX, L.stretcherY, L.legZ],
            0.013 * S, matFrame, { parent: animGroup, embed: 0.015 * S }
        );
        makeStrutBetween(
            `desk_upper_rail_${sTag}`,
            [sx * L.legX, L.boxBottomY - 0.010 * S, -L.legZ],
            [sx * L.legX, L.boxBottomY - 0.010 * S, L.legZ],
            0.012 * S, matFrame, { parent: animGroup, embed: 0.015 * S }
        );
        makeStrutBetween(
            `desk_gusset_${sTag}`,
            [sx * L.legX, L.boxBottomY - 0.095 * S, -L.legZ],
            [sx * L.legX, L.boxBottomY - 0.008 * S, -L.legZ + 0.10 * S],
            0.009 * S, matHardware, { parent: animGroup, embed: 0.012 * S }
        );
    }
    makeStrutBetween(
        'desk_stretcher_rear',
        [-L.legX, L.stretcherY, -L.legZ],
        [L.legX, L.stretcherY, -L.legZ],
        0.014 * S, matFrame, { parent: animGroup, embed: 0.015 * S }
    );
    legGeo.dispose();
    glideGeo.dispose();
    sleeveGeo.dispose();

    // 2. Recessed Book-Box Cubby (+Y Cavity) & Rear Modesty Panel
    const cubbyMesh = markNamedPart(makeMesh(
        'desk_book_cubby',
        makeRecessedPanel(L.boxW, L.boxH, L.boxD, 0.022 * S, L.boxH * 0.78, 0.006 * S, { upAxis: '+y' }),
        matWoodDark
    ));
    cubbyMesh.position.set(0, L.boxCenterY, 0);
    animGroup.add(cubbyMesh);

    const modestyPanel = markNamedPart(makeMesh(
        'desk_rear_modesty_panel',
        makeRecessedPanel(L.boxW - 0.036 * S, L.modestyH, 0.026 * S, 0.026 * S, 0.012 * S, 0.005 * S),
        matWood
    ));
    modestyPanel.rotation.y = Math.PI;
    modestyPanel.position.set(0, L.modestyY, -L.legZ);
    animGroup.add(modestyPanel);

    const rearVentStrip = makeMesh(
        'desk_rear_vent_strip',
        makeRoundedBox(L.boxW * 0.42, 0.028 * S, 0.012 * S, 0.004 * S, 1, 2.5),
        matHardware
    );
    rearVentStrip.position.set(0, L.boxCenterY, -L.boxD * 0.5 - 0.004 * S);
    animGroup.add(rearVentStrip);

    const plaqueFrame = markNamedPart(makeMesh(
        'desk_nameplate_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.072 * S, 0.012 * S, 0.004 * S, 1, 2.5)),
        matBrass
    ));
    mountOnBounds(plaqueFrame, modestyPanel, '-z', 0.002 * S, [0, 0.015 * S, 0], animGroup);
    mountSurfaceDecal('desk_nameplate_decal', plaqueFrame, plaqueDecalMat, [0.132 * S, 0.058 * S], {
        face: '-z', surfaceOffset: 0.0045
    });

    // Interior Cubby Contents (visible when flip-top opens)
    const cubbyFloorY = L.boxBottomY + L.boxH * 0.22;
    const innerBookA = makeMesh('cubby_textbook_a', makeRoundedBox(0.19 * S, 0.028 * S, 0.25 * S, 0.005 * S, 1, 2.5), matBookA);
    innerBookA.position.set(-L.boxW * 0.20, cubbyFloorY + 0.014 * S, 0.01 * S);
    innerBookA.rotation.y = (rand() - 0.5) * 0.14;
    const innerBookB = makeMesh('cubby_textbook_b', makeRoundedBox(0.175 * S, 0.024 * S, 0.23 * S, 0.005 * S, 1, 2.5), matBookB);
    innerBookB.position.set(-L.boxW * 0.19, cubbyFloorY + 0.040 * S, 0.015 * S);
    innerBookB.rotation.y = 0.09 + (rand() - 0.5) * 0.08;
    const innerNotebook = makeMesh('cubby_notebook', makeRoundedBox(0.18 * S, 0.014 * S, 0.24 * S, 0.004 * S, 1, 2.5), matPaper);
    innerNotebook.position.set(L.boxW * 0.20, cubbyFloorY + 0.007 * S, -0.01 * S);
    innerNotebook.rotation.y = -0.07;
    const innerRuler = makeMesh('cubby_wooden_ruler', makeRoundedBox(0.28 * S, 0.006 * S, 0.028 * S, 0.002 * S, 1, 2.6), matBrass);
    innerRuler.position.set(0.02 * S, cubbyFloorY + 0.003 * S, L.boxD * 0.30);
    innerRuler.rotation.y = 0.04;
    animGroup.add(innerBookA, innerBookB, innerNotebook, innerRuler);

    // 3. Hinged Flip-Top Desktop (lid_pivot -> lid_open_offset)
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
        role: 'desk_lid', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-48, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * L.maxLidOpenRad, 0, 0] });

    const topMesh = markNamedPart(makeMesh(
        'desk_tabletop',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deskW, L.topThick, L.deskD, 0.014 * S, bevSeg, smooth)),
        matWood
    ));
    topMesh.position.set(0, 0, L.lidCenterLocalZ);
    lidOff.add(topMesh);

    const pencilGrooveTrim = makeMesh(
        'desk_pencil_groove_trim',
        makeRecessedPanel(L.deskW * 0.44, 0.012 * S, 0.036 * S, 0.007 * S, 0.008 * S, 0.002 * S, { upAxis: '+y' }),
        matWoodDark
    );
    pencilGrooveTrim.position.set(-L.deskW * 0.06, L.topThick * 0.5 - 0.003 * S, L.lidCenterLocalZ - L.deskD * 0.34);
    lidOff.add(pencilGrooveTrim);

    const fingerPullLip = makeMesh(
        'desk_lid_pull_lip',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.010 * S, 0.018 * S, 0.004 * S, 1, 2.5)),
        matBrass
    );
    fingerPullLip.position.set(0, -L.topThick * 0.5 + 0.002 * S, L.lidCenterLocalZ + L.deskD * 0.5 - 0.012 * S);
    lidOff.add(fingerPullLip);

    const inkwellCapGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.024 * S, 0.008 * S], [0.020 * S, 0.012 * S], [0, 0.012 * S]
    ], 14);
    const inkwellCap = markNamedPart(makeMesh('desk_inkwell_cap', inkwellCapGeo, matBrass));
    inkwellCap.position.set(-L.deskW * 0.36, L.topThick * 0.5 - 0.002 * S, L.lidCenterLocalZ - L.deskD * 0.34);
    lidOff.add(inkwellCap);
    inkwellCapGeo.dispose();
    mountSurfaceDecal('desk_inkwell_decal', inkwellCap, inkwellDecalMat, [0.034 * S, 0.034 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0035, parent: lidOff
    });

    const hingeBarrelGeo = makeLatheProfile([
        [0, -0.024 * S], [0.009 * S, -0.024 * S], [0.009 * S, 0.024 * S], [0, 0.024 * S]
    ], 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hx = sgn * (L.boxW * 0.32);
        const barrel = makeMesh(`desk_hinge_barrel_${tag}`, hingeBarrelGeo, matBrass);
        barrel.rotation.z = Math.PI * 0.5;
        barrel.position.set(hx, L.lidHingeY - L.topThick * 0.42, L.lidHingeZ - 0.006 * S);
        const leaf = makeMesh(`desk_hinge_leaf_${tag}`, makeRoundedBox(0.052 * S, 0.030 * S, 0.008 * S, 0.002 * S, 1, 2.5), matBrass);
        leaf.position.set(hx, L.lidHingeY - L.topThick * 0.5 - 0.014 * S, L.lidHingeZ - 0.012 * S);
        animGroup.add(barrel, leaf);
    }
    hingeBarrelGeo.dispose();

    // 4. Sliding Under-Desk Pencil Drawer (drawer_pencil_pivot -> prismatic_slide)
    for (const sgn of [-1, 1]) {
        const rail = makeMesh(
            `drawer_rail_${sgn > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.012 * S, 0.018 * S, L.trayD + 0.02 * S, 0.003 * S, 1, 2.5),
            matHardware
        );
        rail.position.set(L.trayX + sgn * (L.trayW * 0.5 + 0.008 * S), L.trayY + 0.006 * S, L.boxD * 0.5 - L.trayD * 0.5 - 0.015 * S);
        animGroup.add(rail);
    }

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_pencil_pivot', animGroup, [L.trayX, L.trayY, L.boxD * 0.5 - 0.015 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.trayStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.trayStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'drawer_pencil_box',
        makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.012 * S, L.trayH * 0.72, 0.004 * S, { upAxis: '+y' }),
        matFrame
    ));
    drawerBox.position.set(0, 0, -L.trayD * 0.5);
    const drawerFront = makeMesh(
        'drawer_pencil_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.trayW + 0.014 * S, L.trayH + 0.008 * S, 0.018 * S, 0.005 * S, 1, 2.5)),
        matWood
    );
    drawerFront.position.set(0, 0, 0.006 * S);
    const drawerPull = makeMesh(
        'drawer_pencil_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.6)),
        matBrass
    );
    drawerPull.position.set(0, 0, 0.018 * S);

    const pencilGeo = makeLatheProfile([[0, 0], [0.0045 * S, 0], [0.0045 * S, 0.14 * S], [0, 0.16 * S]], 6);
    const trayPencilA = makeMesh('drawer_pencil_a', pencilGeo, matBrass);
    trayPencilA.rotation.set(0, 0.08, Math.PI * 0.5);
    trayPencilA.position.set(0.07 * S, -L.trayH * 0.14, -L.trayD * 0.36);
    const trayPencilB = makeMesh('drawer_pencil_b', pencilGeo, matBookA);
    trayPencilB.rotation.set(0, -0.05, Math.PI * 0.5);
    trayPencilB.position.set(0.06 * S, -L.trayH * 0.14, -L.trayD * 0.54);
    const trayEraser = makeMesh('drawer_eraser', makeRoundedBox(0.042 * S, 0.012 * S, 0.022 * S, 0.003 * S, 1, 2.5), matPaper);
    trayEraser.position.set(-L.trayW * 0.24, -L.trayH * 0.12, -L.trayD * 0.26);
    drawerOff.add(drawerBox, drawerFront, drawerPull, trayPencilA, trayPencilB, trayEraser);

    // 5. Optional Study Props & Side Clip-On Reading Lamp (hasStudyProps structure knob)
    if (hasStudyProps) {
        const hookCurve = [
            [L.legX + 0.005 * S, L.boxCenterY - 0.01 * S, 0.04 * S],
            [L.legX + 0.052 * S, L.boxCenterY - 0.018 * S, 0.04 * S],
            [L.legX + 0.062 * S, L.boxCenterY - 0.056 * S, 0.04 * S],
            [L.legX + 0.048 * S, L.boxCenterY - 0.072 * S, 0.04 * S],
            [L.legX + 0.034 * S, L.boxCenterY - 0.058 * S, 0.04 * S]
        ];
        const bagHook = markNamedPart(makeMesh('desk_side_bag_hook', makeTaperedTube(hookCurve, 0.0065 * S, 14, 8), matHardware));
        animGroup.add(bagHook);

        const clampX = -L.deskW * 0.5 - 0.018 * S;
        const clampZ = -L.legZ;
        const lampClamp = markNamedPart(makeMesh(
            'desk_lamp_clamp',
            makeRoundedBox(0.044 * S, 0.064 * S, 0.046 * S, 0.008 * S, 1, 2.5),
            matFrame
        ));
        lampClamp.position.set(clampX + 0.012 * S, L.boxCenterY + 0.01 * S, clampZ);
        animGroup.add(lampClamp);

        makeStrutBetween(
            'desk_lamp_arm_low',
            [clampX, L.boxCenterY + 0.03 * S, clampZ],
            [clampX - 0.025 * S, L.deskH + 0.20 * S, clampZ - 0.02 * S],
            0.008 * S, matHardware, { parent: animGroup }
        );
        makeStrutBetween(
            'desk_lamp_arm_up',
            [clampX - 0.025 * S, L.deskH + 0.20 * S, clampZ - 0.02 * S],
            [clampX + 0.095 * S, L.deskH + 0.34 * S, clampZ + 0.08 * S],
            0.007 * S, matHardware, { parent: animGroup }
        );

        const shadeGeo = makeLatheProfile([
            [0.022 * S, 0.076 * S], [0.064 * S, 0], [0.056 * S, 0], [0.018 * S, 0.068 * S]
        ], 12);
        const lampShade = markNamedPart(makeMesh('desk_lamp_shade', shadeGeo, matFrame));
        lampShade.position.set(clampX + 0.105 * S, L.deskH + 0.285 * S, clampZ + 0.095 * S);
        lampShade.rotation.set(0.32, 0, 0.36);
        const lampBulb = makeMesh('desk_lamp_bulb', new THREE.SphereGeometry(L.rBulb, 8, 6), matGlow, false);
        lampBulb.position.set(clampX + 0.112 * S, L.deskH + 0.300 * S, clampZ + 0.100 * S);
        animGroup.add(lampShade, lampBulb);
        shadeGeo.dispose();

        const topY = L.topThick * 0.5;
        const topBook = markNamedPart(makeMesh('top_study_textbook', makeRoundedBox(0.18 * S, 0.026 * S, 0.23 * S, 0.005 * S, 1, 2.5), matBookB));
        topBook.position.set(L.deskW * 0.24, topY + 0.013 * S, L.lidCenterLocalZ - 0.02 * S);
        topBook.rotation.y = -0.14;
        const topNotebook = makeMesh('top_study_notebook', makeRoundedBox(0.15 * S, 0.012 * S, 0.20 * S, 0.004 * S, 1, 2.5), matPaper);
        topNotebook.position.set(L.deskW * 0.23, topY + 0.032 * S, L.lidCenterLocalZ - 0.015 * S);
        topNotebook.rotation.y = -0.06;

        const cupGeo = makeLatheProfile([
            [0, 0], [0.032 * S, 0], [0.036 * S, 0.088 * S], [0.030 * S, 0.088 * S],
            [0.027 * S, 0.010 * S], [0, 0.010 * S]
        ], 12);
        const pencilCup = markNamedPart(makeMesh('top_pencil_cup', cupGeo, matCup));
        pencilCup.position.set(-L.deskW * 0.26, topY, L.lidCenterLocalZ - L.deskD * 0.18);
        const cupPencilA = makeMesh('top_cup_pencil_a', pencilGeo, matBrass);
        cupPencilA.position.set(-L.deskW * 0.265, topY + 0.012 * S, L.lidCenterLocalZ - L.deskD * 0.185);
        cupPencilA.rotation.set(0.12, 0, 0.14);
        const cupPencilB = makeMesh('top_cup_pencil_b', pencilGeo, matBookA);
        cupPencilB.position.set(-L.deskW * 0.252, topY + 0.012 * S, L.lidCenterLocalZ - L.deskD * 0.175);
        cupPencilB.rotation.set(-0.10, 0, -0.16);
        lidOff.add(topBook, topNotebook, pencilCup, cupPencilA, cupPencilB);
        cupGeo.dispose();
    }
    pencilGeo.dispose();

    // 6. Standard Hardware Sockets & Analytical Colliders
    addSocket('tabletop_center', lidOff, [0, L.topThick * 0.5, L.lidCenterLocalZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', lidOff, [0, L.topThick * 0.5, L.lidCenterLocalZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, cubbyFloorY + 0.005 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tome'] });
    addSocket('slot_1', drawerOff, [0, -L.trayH * 0.12, -L.trayD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(animGroup, { name: 'col_desk_body', type: 'box', parentNode: animGroup, layer: 'prop' });
    addCollider({
        name: 'col_desk_lid',
        type: 'box',
        parentNode: lidOff,
        center: [0, 0, L.lidCenterLocalZ],
        halfExtents: [L.deskW * 0.5, L.topThick * 0.5, L.deskD * 0.5],
        layer: 'prop'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}