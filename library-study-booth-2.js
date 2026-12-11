// Asset: library_study_booth | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Blueprint: Enclosed acoustic library study carrel booth with sliding supply drawer, hinged bookrest, optional hutch/canopy & task lighting.

export const meta = {
    id: 'library_study_booth',
    name: 'Library Study Booth',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.92, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'hinged_bookrest', 'surface_placement'],
    sceneTags: ['library', 'study', 'booth', 'carrel', 'desk', 'school', 'campus', 'furniture', 'wood', 'acoustic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oxford_walnut', options: ['oxford_walnut', 'nordic_oak', 'modern_charcoal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.30, min: 1.15, max: 1.55, step: 0.10 },
        boothTier: { type: 'select', group: 'structure', default: 'full_canopy', options: ['full_canopy', 'open_hutch', 'minimal_carrel'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Oxford Full Canopy Booth',
            values: { colorway: 'oxford_walnut', accentColor: '', widthSpan: 1.30, boothTier: 'full_canopy', openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Nordic Carrel',
            values: { colorway: 'nordic_oak', accentColor: '', widthSpan: 1.15, boothTier: 'minimal_carrel', openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Wide Charcoal Study Pod',
            values: { colorway: 'modern_charcoal', accentColor: '', widthSpan: 1.55, boothTier: 'full_canopy', openAmount: 0.8, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Late Night Cram Session',
            values: { colorway: 'oxford_walnut', accentColor: '#FF9E2C', widthSpan: 1.35, boothTier: 'full_canopy', openAmount: 0.4, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Hutch Reading Carrel',
            values: { colorway: 'nordic_oak', accentColor: '#FFE8A3', widthSpan: 1.40, boothTier: 'open_hutch', openAmount: 0.6, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['library_reading_chair', 'campus_book_trolley', 'librarian_check_in_counter', 'wooden_library_bookshelf'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oxford_walnut', 'nordic_oak', 'modern_charcoal'], 'oxford_walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.15, 1.55, 1.30);
    const boothTier = pick(options.boothTier, ['full_canopy', 'open_hutch', 'minimal_carrel'], 'full_canopy');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, boothTier, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        oxford_walnut: {
            wood: '#7A4F2B',
            woodDark: '#4D311A',
            felt: '#4A6B5D',
            pad: '#3B4B44',
            brass: '#D4A24C',
            frame: '#2E343E',
            mug: '#EFE4D2',
            glow: '#FF9E2C',
            books: ['#A83842', '#2E5B88', '#3E7A56', '#C68B3C', '#5C447A']
        },
        nordic_oak: {
            wood: '#C89E6B',
            woodDark: '#9A7245',
            felt: '#4D6B82',
            pad: '#384E61',
            brass: '#B8C4D0',
            frame: '#444D5A',
            mug: '#F4F7FA',
            glow: '#FFE699',
            books: ['#D15B47', '#3D7EA6', '#56946F', '#D9A441', '#6D5A88']
        },
        modern_charcoal: {
            wood: '#4B525E',
            woodDark: '#2C313A',
            felt: '#B35D44',
            pad: '#262B33',
            brass: '#D0A65E',
            frame: '#1E2229',
            mug: '#E5DDD3',
            glow: '#6EE7FF',
            books: ['#C94A38', '#336B87', '#4B8378', '#D49A3A', '#75526B']
        }
    };
    const pal = PALETTES[colorway] || PALETTES.oxford_walnut;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasHutch = boothTier === 'full_canopy' || boothTier === 'open_hutch';
    const hasCanopy = boothTier === 'full_canopy';
    const baseWallH = hasCanopy ? 1.66 : (hasHutch ? 1.44 : 1.22);

    const L = strictLayout({
        S,
        boothW: widthSpan * S,
        boothD: 0.82 * S,
        wallH: baseWallH * S,
        wallT: 0.052 * S,
        runnerH: 0.044 * S,
        deskH: 0.75 * S,
        topThick: 0.048 * S,
        deskD: 0.64 * S,
        apronH: 0.115 * S,
        drawerW: 0.38 * S,
        drawerH: 0.098 * S,
        drawerD: 0.46 * S,
        drawerStroke: 0.28 * S,
        hutchY: 1.14 * S,
        hutchD: 0.26 * S,
        bookrestW: 0.34 * S,
        bookrestD: 0.22 * S,
        bookrestT: 0.018 * S,
        smooth: roleProfile.smoothness || 2.35
    });

    const innerW = L.boothW - L.wallT * 2;
    const backInnerZ = -L.boothD * 0.5 + L.wallT;
    const deskFrontZ = backInnerZ + L.deskD;
    const deskCenterZ = backInnerZ + L.deskD * 0.5;

    const matWood = makeMat('mat_booth_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.72,
        metalness: 0.02,
        weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_booth_wood_dark', 'wood_natural', {
        color: pal.woodDark,
        roughness: 0.76,
        metalness: 0.03
    });
    const matFelt = makeMat('mat_booth_felt', 'cloth_accent', {
        color: pal.felt,
        roughness: 0.88,
        metalness: 0.0,
        microKind: 'cloth_fold'
    });
    const matPad = makeMat('mat_booth_pad', 'secondary_trim', {
        color: pal.pad,
        roughness: 0.80,
        metalness: 0.02,
        microKind: 'leather'
    });
    const matBrass = makeMat('mat_booth_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.25,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matFrame = makeMat('mat_booth_frame', 'metal_hardware', {
        color: pal.frame,
        roughness: 0.34,
        metalness: 0.50,
        hdrMetalness: 0.84
    });
    const matMug = makeMat('mat_booth_ceramic', 'primary_surface', {
        color: pal.mug,
        roughness: 0.18,
        metalness: 0.05
    });
    const matPaper = makeMat('mat_booth_paper', 'secondary_trim', {
        color: '#F5EFE2',
        roughness: 0.84,
        metalness: 0.0
    });
    const matGlow = makeMat('mat_booth_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const bookMats = pal.books.map((hex, i) =>
        makeMat(`mat_book_${i}`, 'cloth_accent', {
            color: hex,
            roughness: 0.74,
            metalness: 0.02,
            microKind: 'cloth_fold'
        })
    );

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oxford_walnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_booth_wood) matByName.mat_booth_wood.color.set(p.wood);
        if (matByName.mat_booth_wood_dark) matByName.mat_booth_wood_dark.color.set(p.woodDark);
        if (matByName.mat_booth_felt) matByName.mat_booth_felt.color.set(p.felt);
        if (matByName.mat_booth_pad) matByName.mat_booth_pad.color.set(p.pad);
        if (matByName.mat_booth_brass) matByName.mat_booth_brass.color.set(p.brass);
        if (matByName.mat_booth_frame) matByName.mat_booth_frame.color.set(p.frame);
        if (matByName.mat_booth_ceramic) matByName.mat_booth_ceramic.color.set(p.mug);
        p.books.forEach((hex, idx) => {
            const bm = matByName[`mat_book_${idx}`];
            if (bm) bm.color.set(hex);
        });
        if (matByName.mat_booth_glow) {
            matByName.mat_booth_glow.color.set(g);
            setDayEmissive(matByName.mat_booth_glow, g, 0.22);
            setNightEmissive(matByName.mat_booth_glow, g, 1.55);
        }
    });

    // ---- 1. Base Runners, Brass Leveling Glides & Rear Kick Plinth ----
    const footGeo = makeLatheProfile([
        [0, 0],
        [0.022 * S, 0],
        [0.020 * S, 0.012 * S],
        [0.014 * S, 0.028 * S],
        [0, 0.028 * S]
    ], 10);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const wx = sx * (L.boothW * 0.5 - L.wallT * 0.5);
        const runner = markNamedPart(makeMesh(
            `booth_base_runner_${tag}`,
            makeRoundedBox(L.wallT + 0.014 * S, L.runnerH, L.boothD + 0.012 * S, 0.010 * S, 2, L.smooth),
            matWoodDark
        ));
        runner.position.set(wx, 0.012 * S + L.runnerH * 0.5, 0);
        animGroup.add(runner);

        for (const sz of [-1, 1]) {
            const fz = sz * (L.boothD * 0.5 - 0.075 * S);
            const glide = makeMesh(`booth_glide_${tag}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
            glide.position.set(wx, 0, fz);
            animGroup.add(glide);
        }
    }
    footGeo.dispose();

    const rearPlinth = makeMesh(
        'booth_rear_plinth',
        makeRoundedBox(innerW + 0.02 * S, 0.075 * S, 0.048 * S, 0.008 * S, 2, 2.4),
        matWoodDark
    );
    rearPlinth.position.set(0, 0.016 * S + 0.0375 * S, -L.boothD * 0.5 + 0.032 * S);
    animGroup.add(rearPlinth);

    // ---- 2. Sculpted 3-Sided Privacy Carrel Walls ----
    const topFrontZ = hasCanopy ? (L.boothD * 0.42) : (hasHutch ? L.boothD * 0.24 : L.boothD * 0.16);
    const wingProfile = [
        [-L.boothD * 0.5, L.runnerH],
        [L.boothD * 0.5, L.runnerH],
        [L.boothD * 0.5, L.deskH + 0.08 * S],
        [topFrontZ, L.wallH],
        [-L.boothD * 0.5, L.wallH]
    ];
    const sideWallGeo = makeBeveledExtrude(wingProfile, L.wallT, 0.009 * S, {
        axis: 'x',
        cornerRadius: 0.055 * S,
        cornerSegments: 4,
        bevelSegments: 2
    });

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const wx = sx * (L.boothW * 0.5 - L.wallT * 0.5);
        const sideWall = markNamedPart(makeMesh(`booth_wall_${tag}`, sideWallGeo, matWood));
        sideWall.position.set(wx, 0, 0);
        animGroup.add(sideWall);

        // Inner acoustic felt panel above desktop
        const feltH = (L.wallH - L.deskH - 0.12 * S);
        const feltD = L.deskD * 0.72;
        const sideFelt = makeMesh(
            `booth_felt_side_${tag}`,
            makeRoundedBox(0.016 * S, feltH, feltD, 0.006 * S, 2, 2.4),
            matFelt
        );
        sideFelt.position.set(
            sx * (innerW * 0.5 - 0.007 * S),
            L.deskH + 0.05 * S + feltH * 0.5,
            backInnerZ + feltD * 0.5 + 0.025 * S
        );
        animGroup.add(sideFelt);

        // Brass front wing edge bumper accent
        const bumper = makeMesh(
            `booth_wing_trim_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.wallT + 0.010 * S, 0.11 * S, 0.022 * S, 0.006 * S, 2, 2.4)),
            matBrass
        );
        bumper.position.set(wx, L.deskH + 0.01 * S, L.boothD * 0.5 + 0.002 * S);
        animGroup.add(bumper);
    }
    sideWallGeo.dispose();

    const backWallH = L.wallH - L.runnerH + 0.01 * S;
    const backWall = markNamedPart(makeMesh(
        'booth_wall_back',
        makeRoundedBox(innerW + 0.024 * S, backWallH, L.wallT, 0.012 * S, 2, L.smooth),
        matWood
    ));
    backWall.position.set(0, L.runnerH + backWallH * 0.5 - 0.005 * S, -L.boothD * 0.5 + L.wallT * 0.5);
    animGroup.add(backWall);

    // Inner back acoustic felt & vertical wood diffuser slats
    const backFeltH = L.wallH - L.deskH - 0.10 * S;
    const backFelt = markNamedPart(makeMesh(
        'booth_felt_back',
        makeRoundedBox(innerW - 0.04 * S, backFeltH, 0.020 * S, 0.008 * S, 2, 2.3),
        matFelt
    ));
    backFelt.position.set(0, L.deskH + 0.04 * S + backFeltH * 0.5, backInnerZ + 0.008 * S);
    animGroup.add(backFelt);

    const slatOffsets = [-0.32, 0, 0.32];
    slatOffsets.forEach((frac, idx) => {
        const slat = makeMesh(
            `booth_acoustic_slat_${idx}`,
            makeRoundedBox(0.022 * S, backFeltH - 0.04 * S, 0.014 * S, 0.004 * S, 1, 2.4),
            matWoodDark
        );
        slat.position.set(frac * innerW, L.deskH + 0.04 * S + backFeltH * 0.5, backInnerZ + 0.022 * S);
        animGroup.add(slat);
    });

    // ---- 3. Rear Exterior Wainscoting, Cable Channel & Booth Number Plaque (BACK 3/4 Polish) ----
    const rearPanelW = (innerW - 0.08 * S) * 0.48;
    const rearPanelH = backWallH * 0.54;
    for (const sx of [-1, 1]) {
        const wainscot = makeMesh(
            `booth_rear_wainscot_${sx > 0 ? 'l' : 'r'}`,
            makeRecessedPanel(rearPanelW, rearPanelH, 0.024 * S, 0.026 * S, 0.012 * S, 0.005 * S, { face: '-z' }),
            matWoodDark
        );
        wainscot.position.set(
            sx * (rearPanelW * 0.5 + 0.018 * S),
            L.runnerH + rearPanelH * 0.5 + 0.08 * S,
            -L.boothD * 0.5 - 0.008 * S
        );
        animGroup.add(wainscot);
    }

    const rearCableBox = makeMesh(
        'booth_rear_cable_duct',
        makeRecessedPanel(innerW * 0.52, 0.095 * S, 0.042 * S, 0.014 * S, 0.022 * S, 0.005 * S, { face: '-z' }),
        matFrame
    );
    rearCableBox.position.set(0, 0.30 * S, -L.boothD * 0.5 - 0.018 * S);
    animGroup.add(rearCableBox);

    const plaqueFrame = markNamedPart(makeMesh(
        'booth_rear_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.11 * S, 0.016 * S, 0.006 * S, 2, 2.4)),
        matBrass
    ));
    mountOnBounds(plaqueFrame, backWall, '-z', 0.002 * S, [0, backWallH * 0.34, 0], animGroup);

    const plaqueDecalMat = makeCanvasDecal('decal_booth_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#232830';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F5E6C8';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BOOTH 04', w * 0.5, h * 0.40, w - 44);
        ctx.fillStyle = '#D4A24C';
        ctx.font = '600 22px sans-serif';
        ctx.fillText('QUIET STUDY ZONE', w * 0.5, h * 0.74, w - 44);
    }, { width: 256, height: 128, roughness: 0.32, metalness: 0.20, transparent: false });
    mountSurfaceDecal('booth_rear_plaque_face', plaqueFrame, plaqueDecalMat, [0.24 * S, 0.082 * S], {
        face: '-z',
        surfaceOffset: 0.0045
    });

    // ---- 4. Pinned Interior Study Notice Card ----
    const noticeCard = makeMesh(
        'booth_notice_card',
        makeRoundedBox(0.20 * S, 0.15 * S, 0.008 * S, 0.003 * S, 1, 2.4),
        matPaper
    );
    noticeCard.position.set(-innerW * 0.24, L.deskH + 0.22 * S, backInnerZ + 0.022 * S);
    noticeCard.rotation.z = 0.04;
    animGroup.add(noticeCard);

    const noticeDecalMat = makeCanvasDecal('decal_study_notice', (ctx, w, h) => {
        ctx.fillStyle = '#FAF4E6';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#3B6E5C';
        ctx.fillRect(0, 0, w, 46);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 24px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LIBRARY RULES', w * 0.5, 24, w - 24);
        ctx.fillStyle = '#333A42';
        ctx.font = '600 17px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('1. Silent Mode Only', 20, 78, w - 40);
        ctx.fillText('2. 2-Hour Booking', 20, 108, w - 40);
        ctx.fillText('3. Wi-Fi: CampusLib', 20, 138, w - 40);
        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(20, 160, w - 40, 6);
    }, { width: 256, height: 192, roughness: 0.80, metalness: 0.0, transparent: false });
    mountSurfaceDecal('booth_notice_face', noticeCard, noticeDecalMat, [0.185 * S, 0.136 * S], {
        face: '+z',
        surfaceOffset: 0.0045
    });

    for (const px of [-0.072 * S, 0.072 * S]) {
        const pin = makeMesh(`booth_notice_pin_${px > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(0.007 * S, 8, 6), matBrass);
        pin.position.set(-innerW * 0.24 + px, L.deskH + 0.28 * S, backInnerZ + 0.028 * S);
        animGroup.add(pin);
    }

    // ---- 5. Ergonomic Hardwood Desktop, Apron, Blotter & Power Dock ----
    const desktop = markNamedPart(makeMesh(
        'booth_desktop',
        makeRoundedBox(innerW + 0.018 * S, L.topThick, L.deskD, 0.016 * S, 2, L.smooth),
        matWood
    ));
    desktop.position.set(0, L.deskH - L.topThick * 0.5, deskCenterZ);
    animGroup.add(desktop);

    const apronY = L.deskH - L.topThick - L.apronH * 0.5 + 0.006 * S;
    const underRearBeam = makeMesh(
        'booth_under_beam_rear',
        makeRoundedBox(innerW + 0.01 * S, L.apronH, 0.038 * S, 0.008 * S, 1, 2.4),
        matWoodDark
    );
    underRearBeam.position.set(0, apronY, backInnerZ + 0.03 * S);
    animGroup.add(underRearBeam);

    const underFrontRail = makeMesh(
        'booth_under_front_rail',
        makeRoundedBox(innerW + 0.01 * S, 0.036 * S, 0.032 * S, 0.006 * S, 1, 2.4),
        matFrame
    );
    underFrontRail.position.set(0, L.deskH - L.topThick - 0.016 * S, deskFrontZ - 0.08 * S);
    animGroup.add(underFrontRail);

    // Desk blotter mat
    const blotter = makeMesh(
        'desk_leather_blotter',
        makeRoundedBox(innerW * 0.50, 0.008 * S, L.deskD * 0.58, 0.004 * S, 1, 2.6),
        matPad
    );
    blotter.position.set(-innerW * 0.14, L.deskH + 0.004 * S, deskCenterZ + 0.03 * S);
    animGroup.add(blotter);

    // Recessed desktop power/USB grommet dock
    const dockX = innerW * 0.30;
    const dockZ = backInnerZ + 0.10 * S;
    const powerDock = markNamedPart(makeMesh(
        'desk_power_dock',
        makeRecessedPanel(0.15 * S, 0.022 * S, 0.085 * S, 0.012 * S, 0.012 * S, 0.004 * S, { upAxis: '+y' }),
        matFrame
    ));
    powerDock.position.set(dockX, L.deskH + 0.008 * S, dockZ);
    const powerLed = makeMesh('desk_power_led', makeRoundedBox(0.024 * S, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.4), matGlow, false);
    powerLed.position.set(dockX + 0.044 * S, L.deskH + 0.018 * S, dockZ);
    const usbPort = makeMesh('desk_usb_port', makeRoundedBox(0.022 * S, 0.008 * S, 0.010 * S, 0.002 * S, 1, 2.4), matBrass);
    usbPort.position.set(dockX - 0.028 * S, L.deskH + 0.010 * S, dockZ);
    animGroup.add(powerDock, powerLed, usbPort);

    // ---- 6. Articulated Under-Desk Sliding Drawer (prismatic_slide) ----
    const drawerX = innerW * 0.5 - L.drawerW * 0.5 - 0.035 * S;
    const drawerY = L.deskH - L.topThick - L.drawerH * 0.5 - 0.018 * S;
    for (const dx of [-1, 1]) {
        const rail = makeMesh(
            `drawer_slide_rail_${dx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.016 * S, L.drawerH + 0.018 * S, L.drawerD + 0.02 * S, 0.004 * S, 1, 2.4),
            matFrame
        );
        rail.position.set(drawerX + dx * (L.drawerW * 0.5 + 0.012 * S), drawerY + 0.008 * S, deskFrontZ - 0.03 * S - L.drawerD * 0.5);
        animGroup.add(rail);
    }

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_supply_pivot', animGroup, [drawerX, drawerY, deskFrontZ - 0.03 * S], {
        role: 'drawer_slide',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] },
        defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'booth_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }),
        matWoodDark
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh(
        'booth_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH + 0.010 * S, 0.022 * S, 0.007 * S, 2, 2.4)),
        matWood
    );
    drawerFront.position.set(0, 0, 0.008 * S);
    const drawerPull = makeMesh(
        'booth_drawer_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.020 * S, 0.022 * S, 0.006 * S, 1, 2.5)),
        matBrass
    );
    drawerPull.position.set(0, 0, 0.024 * S);
    const drawerNote = makeMesh(
        'drawer_interior_notebook',
        makeRoundedBox(0.16 * S, 0.018 * S, 0.22 * S, 0.004 * S, 1, 2.4),
        bookMats[0]
    );
    drawerNote.position.set(-0.04 * S, -L.drawerH * 0.25, -L.drawerD * 0.48);
    drawerNote.rotation.y = 0.08;
    drawerOff.add(drawerBox, drawerFront, drawerPull, drawerNote);

    // ---- 7. Articulated Hinged Tilting Bookrest (lid_pivot) ----
    const bookrestX = -innerW * 0.14;
    const bookrestHingeZ = deskCenterZ - L.bookrestD * 0.45;
    const bookrestBase = makeMesh(
        'bookrest_base_frame',
        makeRoundedBox(L.bookrestW, 0.012 * S, L.bookrestD, 0.004 * S, 1, 2.4),
        matWoodDark
    );
    bookrestBase.position.set(bookrestX, L.deskH + 0.010 * S, bookrestHingeZ + L.bookrestD * 0.5);
    animGroup.add(bookrestBase);

    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [bookrestX, L.deskH + 0.018 * S, bookrestHingeZ], {
        role: 'bookrest_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-50, 0] },
        defaultOpenRatio: openAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 0.72, 0, 0] });

    const easelBoard = markNamedPart(makeMesh(
        'bookrest_easel_board',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bookrestW, L.bookrestT, L.bookrestD, 0.006 * S, 2, 2.4)),
        matWood
    ));
    easelBoard.position.set(0, L.bookrestT * 0.5, L.bookrestD * 0.5);
    const easelLip = makeMesh(
        'bookrest_ledge_lip',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bookrestW, 0.022 * S, 0.018 * S, 0.005 * S, 1, 2.5)),
        matBrass
    );
    easelLip.position.set(0, L.bookrestT + 0.008 * S, L.bookrestD - 0.008 * S);

    const studyTome = makeMesh(
        'bookrest_study_tome',
        makeRoundedBox(L.bookrestW * 0.72, 0.016 * S, L.bookrestD * 0.76, 0.004 * S, 1, 2.4),
        matPaper
    );
    studyTome.position.set(0, L.bookrestT + 0.008 * S, L.bookrestD * 0.52);
    const tomeCover = makeMesh(
        'bookrest_tome_cover',
        makeRoundedBox(L.bookrestW * 0.76, 0.006 * S, L.bookrestD * 0.80, 0.003 * S, 1, 2.4),
        bookMats[1]
    );
    tomeCover.position.set(0, L.bookrestT + 0.003 * S, L.bookrestD * 0.52);
    lidOff.add(easelBoard, easelLip, studyTome, tomeCover);

    // ---- 8. Upper Bookshelf Hutch, Curated Books & Overhead Canopy ----
    if (hasHutch) {
        const shelfBoard = markNamedPart(makeMesh(
            'hutch_shelf_board',
            makeRoundedBox(innerW + 0.014 * S, 0.034 * S, L.hutchD, 0.010 * S, 2, 2.4),
            matWood
        ));
        shelfBoard.position.set(0, L.hutchY, backInnerZ + L.hutchD * 0.5);
        animGroup.add(shelfBoard);

        const shelfDivider = makeMesh(
            'hutch_shelf_divider',
            makeRoundedBox(0.026 * S, 0.24 * S, L.hutchD - 0.02 * S, 0.006 * S, 1, 2.4),
            matWoodDark
        );
        shelfDivider.position.set(innerW * 0.14, L.hutchY + 0.125 * S, backInnerZ + L.hutchD * 0.5);
        animGroup.add(shelfDivider);

        for (const sx of [-1, 1]) {
            makeStrutBetween(
                `hutch_bracket_${sx > 0 ? 'l' : 'r'}`,
                [sx * (innerW * 0.5 - 0.015 * S), L.hutchY - 0.11 * S, backInnerZ + 0.04 * S],
                [sx * (innerW * 0.5 - 0.015 * S), L.hutchY - 0.01 * S, backInnerZ + L.hutchD - 0.04 * S],
                0.011 * S,
                matBrass,
                { parent: animGroup, embed: 0.012 * S }
            );
        }

        // Under-shelf warm LED reading light bar
        const lightBarHousing = markNamedPart(makeMesh(
            'hutch_light_housing',
            makeRoundedBox(innerW * 0.64, 0.022 * S, 0.042 * S, 0.006 * S, 2, 2.4),
            matFrame
        ));
        lightBarHousing.position.set(0, L.hutchY - 0.024 * S, backInnerZ + L.hutchD - 0.045 * S);
        const lightBarStrip = makeMesh(
            'hutch_light_strip',
            makeRoundedBox(innerW * 0.58, 0.009 * S, 0.022 * S, 0.003 * S, 1, 2.4),
            matGlow,
            false
        );
        lightBarStrip.position.set(0, L.hutchY - 0.034 * S, backInnerZ + L.hutchD - 0.045 * S);
        animGroup.add(lightBarHousing, lightBarStrip);

        // Curated row of tilted hardcover books on left-center shelf
        const bookSpecs = [
            { w: 0.036, h: 0.21, d: 0.16, tilt: 0.0 },
            { w: 0.042, h: 0.23, d: 0.17, tilt: 0.02 },
            { w: 0.032, h: 0.19, d: 0.15, tilt: -0.02 },
            { w: 0.046, h: 0.22, d: 0.17, tilt: 0.03 },
            { w: 0.034, h: 0.20, d: 0.16, tilt: -0.05 }
        ];
        let cursorX = -innerW * 0.44;
        bookSpecs.forEach((bk, idx) => {
            const bw = bk.w * S;
            const bh = bk.h * S;
            const bd = bk.d * S;
            const bookMesh = makeMesh(
                `hutch_book_${idx}`,
                makeRoundedBox(bw, bh, bd, 0.005 * S, 1, 2.4),
                bookMats[idx % bookMats.length]
            );
            bookMesh.position.set(cursorX + bw * 0.5, L.hutchY + 0.017 * S + bh * 0.5, backInnerZ + bd * 0.5 + 0.03 * S);
            bookMesh.rotation.z = bk.tilt + (rand() - 0.5) * 0.03;
            animGroup.add(bookMesh);
            cursorX += bw + 0.007 * S;
        });

        // Brass bookend supporting the row
        const bookend = makeMesh(
            'hutch_brass_bookend',
            bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.14 * S, 0.13 * S, 0.004 * S, 2, 2.4)),
            matBrass
        );
        bookend.position.set(cursorX + 0.014 * S, L.hutchY + 0.017 * S + 0.07 * S, backInnerZ + 0.11 * S);
        animGroup.add(bookend);
    } else {
        // Minimal carrel: classic articulated brass librarian lamp on rear-left desktop
        const lx = -innerW * 0.36;
        const lz = backInnerZ + 0.11 * S;
        const lampBase = makeMesh('carrel_lamp_base', makeRoundedBox(0.13 * S, 0.022 * S, 0.13 * S, 0.008 * S, 2, 2.4), matBrass);
        lampBase.position.set(lx, L.deskH + 0.011 * S, lz);
        animGroup.add(lampBase);
        makeStrutBetween('carrel_lamp_stem', [lx, L.deskH + 0.02 * S, lz], [lx + 0.02 * S, L.deskH + 0.32 * S, lz + 0.04 * S], 0.010 * S, matBrass, { parent: animGroup });
        const shadeGeo = makeLatheProfile([
            [0, 0.085 * S],
            [0.028 * S, 0.085 * S],
            [0.080 * S, 0],
            [0.068 * S, 0],
            [0.020 * S, 0.072 * S],
            [0, 0.072 * S]
        ], 12);
        const shade = makeMesh('carrel_lamp_shade', shadeGeo, matFelt);
        shade.position.set(lx + 0.04 * S, L.deskH + 0.27 * S, lz + 0.06 * S);
        shade.rotation.set(0.28, 0, -0.22);
        const bulb = makeMesh('carrel_lamp_bulb', new THREE.SphereGeometry(0.026 * S, 8, 6), matGlow, false);
        bulb.position.set(lx + 0.045 * S, L.deskH + 0.285 * S, lz + 0.065 * S);
        animGroup.add(shade, bulb);
        shadeGeo.dispose();
    }

    if (hasCanopy) {
        const canopyD = L.boothD * 0.92;
        const canopyRoof = markNamedPart(makeMesh(
            'booth_canopy_roof',
            makeRoundedBox(L.boothW + 0.024 * S, 0.052 * S, canopyD, 0.018 * S, 2, L.smooth),
            matWood
        ));
        canopyRoof.position.set(0, L.wallH - 0.018 * S, -L.boothD * 0.5 + canopyD * 0.5);
        const canopyFelt = makeMesh(
            'booth_canopy_felt',
            makeRoundedBox(innerW - 0.04 * S, 0.018 * S, canopyD - 0.12 * S, 0.006 * S, 1, 2.4),
            matFelt
        );
        canopyFelt.position.set(0, L.wallH - 0.046 * S, -L.boothD * 0.5 + canopyD * 0.5 - 0.02 * S);
        const canopyValence = makeMesh(
            'booth_canopy_valence',
            makeRoundedBox(innerW + 0.012 * S, 0.064 * S, 0.028 * S, 0.008 * S, 2, 2.4),
            matWoodDark
        );
        canopyValence.position.set(0, L.wallH - 0.052 * S, -L.boothD * 0.5 + canopyD - 0.025 * S);
        const canopyLight = makeMesh(
            'booth_canopy_light',
            makeRoundedBox(innerW * 0.56, 0.010 * S, 0.024 * S, 0.003 * S, 1, 2.4),
            matGlow,
            false
        );
        canopyLight.position.set(0, L.wallH - 0.054 * S, -L.boothD * 0.5 + canopyD - 0.065 * S);
        animGroup.add(canopyRoof, canopyFelt, canopyValence, canopyLight);
    }

    // ---- 9. Cozy Asymmetric Study Props (Ceramic Mug & Brass Headphone Hook) ----
    const mugX = innerW * 0.30;
    const mugZ = deskFrontZ - 0.17 * S;
    const mugGeo = makeLatheProfile([
        [0, 0],
        [0.036 * S, 0],
        [0.041 * S, 0.012 * S],
        [0.042 * S, 0.088 * S],
        [0.035 * S, 0.092 * S],
        [0.033 * S, 0.018 * S],
        [0, 0.018 * S]
    ], 12);
    const mugMesh = makeMesh('desk_study_mug', mugGeo, matMug);
    mugMesh.position.set(mugX, L.deskH, mugZ);
    const mugHandle = makeMesh('desk_study_mug_handle', new THREE.TorusGeometry(0.024 * S, 0.006 * S, 6, 10, Math.PI), matMug);
    mugHandle.position.set(mugX + 0.038 * S, L.deskH + 0.048 * S, mugZ);
    mugHandle.rotation.z = -Math.PI * 0.5;
    animGroup.add(mugMesh, mugHandle);
    mugGeo.dispose();

    // Brass headphone / bag hook on inner right wall
    const hookBase = makeMesh('booth_headphone_hook_base', makeRoundedBox(0.014 * S, 0.055 * S, 0.036 * S, 0.004 * S, 1, 2.4), matBrass);
    hookBase.position.set(innerW * 0.5 - 0.004 * S, L.deskH + 0.22 * S, deskCenterZ + 0.08 * S);
    const hookPeg = makeMesh('booth_headphone_hook_peg', makeRoundedBox(0.055 * S, 0.014 * S, 0.016 * S, 0.005 * S, 1, 2.4), matBrass);
    hookPeg.position.set(innerW * 0.5 - 0.030 * S, L.deskH + 0.21 * S, deskCenterZ + 0.08 * S);
    animGroup.add(hookBase, hookPeg);

    // ---- 10. Standard Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [0, L.deskH, deskCenterZ], [0, 0, 0], {
        accepts: ['prop_small', 'pickup', 'tome']
    });
    addSocket('interior_socket', drawerOff, [0, -0.018 * S, -L.drawerD * 0.46], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addSocket('top_stack', lidOff, [0, L.bookrestT + 0.016 * S, L.bookrestD * 0.52], [0, 0, 0], {
        accepts: ['tome', 'prop_small', 'pickup']
    });
    addSocket('slot_1', animGroup, [innerW * 0.30, hasHutch ? L.hutchY + 0.017 * S : L.deskH, backInnerZ + 0.13 * S], [0, 0, 0], {
        accepts: ['prop_small', 'tome', 'pickup']
    });

    addAutoCollider(animGroup, { name: 'col_booth_shell', type: 'box', parentNode: animGroup, layer: 'prop' });
    addCollider({
        name: 'col_booth_desktop',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.deskH - L.topThick * 0.5, deskCenterZ],
        halfExtents: [innerW * 0.5, L.topThick * 0.5, L.deskD * 0.5],
        layer: 'prop'
    });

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