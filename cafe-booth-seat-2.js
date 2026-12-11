// Asset: cafe_booth_seat | Pack: interior | OpenPoly3D V1.0 Recipe
// Blueprint: Cozy bistro high-back banquette with channel-tufted leather, sculpted walnut plinth,
// prismatic under-seat storage drawer, optional wing armrests & brass gallery rail with sconce light.

export const meta = {
    id: 'cafe_booth_seat',
    name: 'Cafe Booth Seat',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.92, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_bench', 'openable_drawer', 'cafe_booth'],
    sceneTags: ['cafe', 'booth', 'seat', 'banquette', 'diner', 'bistro', 'furniture', 'interior', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'espresso_burgundy', options: ['espresso_burgundy', 'bistro_emerald', 'retro_caramel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.40, min: 1.10, max: 1.70, step: 0.15 },
        boothTrim: { type: 'select', group: 'structure', default: 'full_bistro', options: ['full_bistro', 'arms_only', 'rail_only', 'clean_banquette'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.90, max: 1.10, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Espresso Bistro Booth', values: { colorway: 'espresso_burgundy', accentColor: '', widthSpan: 1.40, boothTrim: 'full_bistro', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Banquette', values: { colorway: 'bistro_emerald', accentColor: '', widthSpan: 1.10, boothTrim: 'clean_banquette', openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Diner Booth', values: { colorway: 'retro_caramel', accentColor: '', widthSpan: 1.70, boothTrim: 'full_bistro', openAmount: 0.75, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Lounge Glow', values: { colorway: 'espresso_burgundy', accentColor: '#FF9E2C', widthSpan: 1.40, boothTrim: 'rail_only', openAmount: 0.35, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Emerald Wing Booth', values: { colorway: 'bistro_emerald', accentColor: '#FFE082', widthSpan: 1.55, boothTrim: 'arms_only', openAmount: 0.0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cafe_bistro_table', 'espresso_bar_counter', 'vintage_pendant_lamp', 'menu_chalkboard_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountOnBounds, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['espresso_burgundy', 'bistro_emerald', 'retro_caramel'], 'espresso_burgundy');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.10, 1.70, 1.40);
    const boothTrim = pick(options.boothTrim, ['full_bistro', 'arms_only', 'rail_only', 'clean_banquette'], 'full_bistro');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.90, 1.10, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, boothTrim, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        espresso_burgundy: { wood: '#5B3A24', leather: '#8C2D38', piping: '#EDE0CC', brass: '#D4A24C', iron: '#343A44', pillow: '#C97B4B', glow: '#FF9E2C' },
        bistro_emerald: { wood: '#8B5E3C', leather: '#246A52', piping: '#F3E7D3', brass: '#D8AA54', iron: '#3B3632', pillow: '#D49A4A', glow: '#FFE082' },
        retro_caramel: { wood: '#A67244', leather: '#C4753B', piping: '#F7EEDB', brass: '#C0CBD6', iron: '#2E333B', pillow: '#3B6E8C', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.espresso_burgundy;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasArmrests = boothTrim === 'full_bistro' || boothTrim === 'arms_only';
    const hasGalleryRail = boothTrim === 'full_bistro' || boothTrim === 'rail_only';
    const channelCount = Math.max(4, Math.round(widthSpan / 0.25));
    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);

    const L = strictLayout({
        S,
        boothW: widthSpan * S,
        boothD: 0.68 * S,
        legH: 0.095 * S,
        plinthH: 0.235 * S,
        plinthTopY: 0.33 * S,
        seatCushionH: 0.13 * S,
        seatH: 0.46 * S,
        backH: 1.04 * S,
        backThick: 0.115 * S,
        backLeanRad: 0.11,
        armW: 0.075 * S,
        armTopY: 0.68 * S,
        drawerW: Math.min(widthSpan * 0.62, 0.92) * S,
        drawerH: 0.145 * S,
        drawerD: 0.46 * S,
        drawerStroke: 0.28 * S,
        drawerY: 0.205 * S,
        railH: 0.11 * S,
        channelCount
    });

    const matWood = makeMat('mat_booth_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle'
    });
    const matLeather = makeMat('mat_booth_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.74, metalness: 0.02, microKind: 'leather', aoMode: 'warm'
    });
    const matPiping = makeMat('mat_booth_piping', 'secondary_trim', {
        color: pal.piping, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matPillow = makeMat('mat_booth_pillow', 'cloth_accent', {
        color: pal.pillow, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matBrass = makeMat('mat_booth_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_booth_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82
    });
    const matGlow = makeMat('mat_booth_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_booth_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2B1D14';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#F3E5C8';
        ctx.font = 'bold 42px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BOOTH 04', w * 0.5, h * 0.44, w - 56);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('ROASTERY & CAFE', w * 0.5, h * 0.74, w - 56);
    }, { width: 256, height: 128, roughness: 0.38, metalness: 0.35, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.espresso_burgundy;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_booth_wood) matByName.mat_booth_wood.color.set(p.wood);
        if (matByName.mat_booth_leather) matByName.mat_booth_leather.color.set(p.leather);
        if (matByName.mat_booth_piping) matByName.mat_booth_piping.color.set(p.piping);
        if (matByName.mat_booth_pillow) matByName.mat_booth_pillow.color.set(p.pillow);
        if (matByName.mat_booth_brass) matByName.mat_booth_brass.color.set(p.brass);
        if (matByName.mat_booth_iron) matByName.mat_booth_iron.color.set(p.iron);
        if (matByName.mat_booth_glow) {
            matByName.mat_booth_glow.color.set(g);
            setDayEmissive(matByName.mat_booth_glow, g, 0.22);
            setNightEmissive(matByName.mat_booth_glow, g, 1.55);
        }
    });

    // 1. Turned Feet, Ferrules & Structural Lower Frame
    const rLegBot = 0.022 * S;
    const rLegTop = 0.036 * S;
    const legGeo = makeLatheProfile([
        [0, 0], [rLegBot, 0], [rLegBot * 1.15, 0.035 * S],
        [rLegTop, L.legH + 0.02 * S], [0, L.legH + 0.02 * S]
    ], 10);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [rLegBot * 1.06, 0], [rLegBot * 1.22, 0.038 * S], [0, 0.038 * S]
    ], 10);

    const legX = L.boothW * 0.5 - 0.085 * S;
    const legZFront = L.boothD * 0.5 - 0.095 * S;
    const legZBack = -L.boothD * 0.5 + 0.085 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * legX;
            const lz = sz > 0 ? legZFront : legZBack;
            const leg = markNamedPart(makeMesh(`booth_leg_${tag}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);
            const fer = makeMesh(`booth_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(lx, 0, lz);
            animGroup.add(leg, fer);
        }
        makeStrutBetween(
            `booth_side_stretcher_${sx > 0 ? 'l' : 'r'}`,
            [sx * legX, L.legH * 0.52, legZBack],
            [sx * legX, L.legH * 0.52, legZFront],
            0.014 * S, matIron, { parent: animGroup, embed: 0.015 * S }
        );
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    const frontKickBar = makeMesh('booth_front_kick_rail', makeRoundedBox(L.boothW - 0.14 * S, 0.032 * S, 0.024 * S, 0.006 * S, 1, 2.5), matIron);
    frontKickBar.position.set(0, L.legH * 0.55, legZFront - 0.01 * S);
    const kickGlowStrip = makeMesh('booth_under_kick_led', makeRoundedBox(L.boothW * 0.68, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.4), matGlow, false);
    kickGlowStrip.position.set(0, L.legH + 0.004 * S, L.boothD * 0.5 - 0.068 * S);
    const rearKickBar = makeMesh('booth_rear_kick_rail', makeRoundedBox(L.boothW - 0.14 * S, 0.036 * S, 0.028 * S, 0.006 * S, 1, 2.5), matIron);
    rearKickBar.position.set(0, L.legH * 0.55, legZBack);
    animGroup.add(frontKickBar, kickGlowStrip, rearKickBar);

    // 2. Wooden Plinth Box with Recessed Front Drawer Cavity
    const plinthCenterY = L.legH + L.plinthH * 0.5;
    const plinthD = L.boothD - 0.07 * S;
    const plinthZ = -0.015 * S;
    const plinthBody = markNamedPart(makeMesh(
        'booth_plinth_base',
        makeRecessedPanel(L.boothW - 0.02 * S, L.plinthH, plinthD, Math.max(0.04 * S, (L.boothW - L.drawerW) * 0.5 - 0.025 * S), L.drawerD * 0.65, 0.010 * S, { upAxis: '+z' }),
        matWood
    ));
    plinthBody.position.set(0, plinthCenterY, plinthZ);
    animGroup.add(plinthBody);

    const plinthLip = makeMesh('booth_plinth_top_molding', bakeConvexEdgeHighlight(makeRoundedBox(L.boothW + 0.012 * S, 0.026 * S, plinthD + 0.024 * S, 0.008 * S, 2, smoothVal)), matWood);
    plinthLip.position.set(0, L.plinthTopY - 0.010 * S, plinthZ + 0.006 * S);
    animGroup.add(plinthLip);

    // 3. Articulated Under-Seat Storage Drawer (prismatic_slide)
    const drawerFrontZ = plinthZ + plinthD * 0.5 - 0.008 * S;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_storage_pivot', animGroup, [0, L.drawerY, drawerFrontZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'booth_drawer_box',
        makeRecessedPanel(L.drawerW - 0.016 * S, L.drawerH - 0.012 * S, L.drawerD, 0.020 * S, L.drawerH * 0.72, 0.005 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFace = makeMesh('booth_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.010 * S, L.drawerH + 0.008 * S, 0.022 * S, 0.007 * S, 2, smoothVal)), matWood);
    drawerFace.position.set(0, 0, 0.006 * S);
    const drawerTrim = makeMesh('booth_drawer_trim', makeRoundedBox(L.drawerW - 0.04 * S, L.drawerH - 0.036 * S, 0.008 * S, 0.003 * S, 1, 2.5), matBrass);
    drawerTrim.position.set(0, 0, 0.017 * S);
    drawerOff.add(drawerBox, drawerFace, drawerTrim);

    for (const sx of [-1, 1]) {
        const pull = makeMesh(`booth_drawer_pull_${sx > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.024 * S, 0.022 * S, 0.007 * S, 1, 2.5)), matBrass);
        pull.position.set(sx * L.drawerW * 0.24, 0.005 * S, 0.028 * S);
        drawerOff.add(pull);
    }

    const foldedNapkins = makeMesh('booth_drawer_napkin_stack', makeRoundedBox(0.18 * S, 0.038 * S, 0.16 * S, 0.008 * S, 2, 2.4), matPiping);
    foldedNapkins.position.set(-L.drawerW * 0.16, -L.drawerH * 0.22, -L.drawerD * 0.45);
    foldedNapkins.rotation.y = 0.06;
    const menuFolder = makeMesh('booth_drawer_menu_folder', makeRoundedBox(0.17 * S, 0.022 * S, 0.22 * S, 0.006 * S, 1, 2.5), matLeather);
    menuFolder.position.set(L.drawerW * 0.18, -L.drawerH * 0.28, -L.drawerD * 0.42);
    menuFolder.rotation.y = -0.08;
    drawerOff.add(foldedNapkins, menuFolder);

    // 4. Plump Channel-Tufted Seat Cushion & Bullnose Piping
    const seatInnerW = hasArmrests ? (L.boothW - L.armW * 2 - 0.012 * S) : (L.boothW - 0.016 * S);
    const seatD = L.boothD - L.backThick * 0.55;
    const seatZ = 0.045 * S;
    const seatBase = markNamedPart(makeMesh(
        'booth_seat_base_cushion',
        makeRoundedBox(seatInnerW, L.seatCushionH * 0.86, seatD, 0.048 * S, 3, 2.2),
        matLeather
    ));
    seatBase.position.set(0, L.plinthTopY + L.seatCushionH * 0.44, seatZ);
    animGroup.add(seatBase);

    const seatRibW = (seatInnerW - 0.03 * S) / L.channelCount;
    for (let i = 0; i < L.channelCount; i++) {
        const rx = -seatInnerW * 0.5 + 0.015 * S + (i + 0.5) * seatRibW;
        const rib = makeMesh(
            `booth_seat_rib_${i + 1}`,
            makeRoundedBox(seatRibW - 0.008 * S, L.seatCushionH * 0.48, seatD - 0.04 * S, 0.026 * S, 2, 2.15),
            matLeather
        );
        rib.position.set(rx, L.seatH - L.seatCushionH * 0.24, seatZ + 0.004 * S);
        animGroup.add(rib);
    }

    const frontPiping = makeMesh(
        'booth_seat_front_piping',
        makeTaperedTube(
            [[-seatInnerW * 0.47, L.seatH - 0.038 * S, seatZ + seatD * 0.48], [0, L.seatH - 0.036 * S, seatZ + seatD * 0.495], [seatInnerW * 0.47, L.seatH - 0.038 * S, seatZ + seatD * 0.48]],
            0.009 * S, 12, 8
        ),
        matPiping
    );
    animGroup.add(frontPiping);

    // 5. High Contoured Backrest Shell, Channel Tufting & Rear Wainscoting
    const backSpanH = L.backH - L.plinthTopY + 0.04 * S;
    const backCenterY = L.plinthTopY + backSpanH * 0.5 - 0.02 * S;
    const backShellZ = -L.boothD * 0.5 + L.backThick * 0.5 + 0.01 * S;

    const backFrameGroup = makeOffsetGroup(animGroup, 'booth_backrest_recline', { rot: [-L.backLeanRad, 0, 0], pos: [0, L.plinthTopY, backShellZ] });
    const backShell = markNamedPart(makeMesh(
        'booth_back_wood_shell',
        makeRoundedBox(L.boothW, backSpanH, L.backThick * 0.68, 0.018 * S, 2, smoothVal),
        matWood
    ));
    backShell.position.set(0, backSpanH * 0.5 - 0.02 * S, -0.012 * S);
    backFrameGroup.add(backShell);

    const backCapRail = markNamedPart(makeMesh(
        'booth_back_top_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.boothW + 0.024 * S, 0.048 * S, L.backThick + 0.045 * S, 0.014 * S, 2, smoothVal)),
        matWood
    ));
    backCapRail.position.set(0, backSpanH - 0.012 * S, 0.012 * S);
    backFrameGroup.add(backCapRail);

    const backCushionH = backSpanH - 0.14 * S;
    const backCushionY = backCushionH * 0.5 + 0.075 * S;
    const backRibW = (seatInnerW - 0.024 * S) / L.channelCount;
    const rButton = 0.010 * S;
    const btnGeo = makeLatheProfile([[0, 0], [rButton, 0.002 * S], [rButton * 0.85, 0.008 * S], [0, 0.010 * S]], 8);

    for (let i = 0; i < L.channelCount; i++) {
        const bx = -seatInnerW * 0.5 + 0.012 * S + (i + 0.5) * backRibW;
        const bRib = makeMesh(
            `booth_back_channel_${i + 1}`,
            makeRoundedBox(backRibW - 0.009 * S, backCushionH, 0.088 * S, 0.032 * S, 2, 2.15),
            matLeather
        );
        bRib.position.set(bx, backCushionY, 0.044 * S);
        backFrameGroup.add(bRib);

        const tuftBtn = makeMesh(`booth_tuft_button_${i + 1}`, btnGeo, matBrass);
        tuftBtn.rotation.x = Math.PI * 0.5;
        tuftBtn.position.set(bx, backCushionY + backCushionH * 0.22, 0.084 * S);
        backFrameGroup.add(tuftBtn);
    }
    btnGeo.dispose();

    const lumbarRoll = makeMesh(
        'booth_lumbar_bolster',
        makeRoundedBox(seatInnerW - 0.01 * S, 0.095 * S, 0.092 * S, 0.042 * S, 2, 2.15),
        matLeather
    );
    lumbarRoll.position.set(0, 0.145 * S, 0.056 * S);
    backFrameGroup.add(lumbarRoll);

    const topPiping = makeMesh(
        'booth_back_top_piping',
        makeTaperedTube(
            [[-seatInnerW * 0.48, backSpanH - 0.046 * S, 0.068 * S], [0, backSpanH - 0.044 * S, 0.072 * S], [seatInnerW * 0.48, backSpanH - 0.046 * S, 0.068 * S]],
            0.009 * S, 12, 8
        ),
        matPiping
    );
    backFrameGroup.add(topPiping);

    // Back 3/4 Wainscoting Panels & Booth Number Plaque (Zero Blank Back!)
    const rearPanelW = L.boothW * 0.42;
    const rearPanelH = backSpanH * 0.68;
    for (const sx of [-1, 1]) {
        const rearWainscot = makeMesh(
            `booth_rear_wainscot_${sx > 0 ? 'l' : 'r'}`,
            makeRecessedPanel(rearPanelW, rearPanelH, 0.024 * S, 0.034 * S, 0.012 * S, 0.005 * S, { upAxis: '+z' }),
            matWood
        );
        rearWainscot.rotation.y = Math.PI;
        rearWainscot.position.set(sx * (L.boothW * 0.24), backSpanH * 0.46, -L.backThick * 0.34 - 0.018 * S);
        backFrameGroup.add(rearWainscot);
    }

    const plaqueFrame = markNamedPart(makeMesh(
        'booth_rear_plaque_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, 0.095 * S, 0.014 * S, 0.004 * S, 1, 2.5)),
        matBrass
    ));
    mountOnBounds(plaqueFrame, backShell, '-z', 0.002 * S, [0, backSpanH * 0.30, 0], backFrameGroup);
    mountSurfaceDecal('booth_rear_plaque_face', plaqueFrame, matPlaqueDecal, [0.165 * S, 0.076 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: backFrameGroup
    });

    // 6. Optional Sculpted Side Wing Armrests + Right Handbag Hook
    if (hasArmrests) {
        const armProfile = [
            [-L.boothD * 0.44, L.plinthTopY - 0.03 * S],
            [L.boothD * 0.42, L.plinthTopY - 0.03 * S],
            [L.boothD * 0.44, L.armTopY - 0.06 * S],
            [L.boothD * 0.36, L.armTopY],
            [-L.boothD * 0.34, L.armTopY + 0.04 * S],
            [-L.boothD * 0.44, L.armTopY + 0.04 * S]
        ];
        const armGeo = makeBeveledExtrude(armProfile, L.armW, 0.010 * S, { axis: 'x', cornerRadius: 0.025 * S, bevelSegments: 2 });
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const ax = sx * (L.boothW * 0.5 - L.armW * 0.5 + 0.004 * S);
            const armWing = markNamedPart(makeMesh(`booth_arm_wing_${tag}`, armGeo, matWood));
            armWing.position.set(ax, 0, 0);
            const armPad = makeMesh(
                `booth_arm_pad_${tag}`,
                makeRoundedBox(L.armW + 0.014 * S, 0.044 * S, L.boothD * 0.72, 0.018 * S, 2, 2.2),
                matLeather
            );
            armPad.position.set(ax, L.armTopY + 0.022 * S, 0.03 * S);
            const armCap = makeMesh(`booth_arm_brass_cap_${tag}`, makeRoundedBox(L.armW + 0.004 * S, 0.038 * S, 0.016 * S, 0.005 * S, 1, 2.5), matBrass);
            armCap.position.set(ax, L.armTopY - 0.055 * S, L.boothD * 0.44);
            animGroup.add(armWing, armPad, armCap);
        }
        armGeo.dispose();

        // Asymmetric Right-Side Brass Handbag Hook
        const hookX = -(L.boothW * 0.5 + 0.006 * S);
        const hookBase = makeMesh('booth_bag_hook_plate', makeRoundedBox(0.012 * S, 0.055 * S, 0.036 * S, 0.004 * S, 1, 2.5), matBrass);
        hookBase.position.set(hookX, L.seatH + 0.06 * S, L.boothD * 0.24);
        const hookArm = makeMesh(
            'booth_bag_hook_prong',
            makeTaperedTube(
                [[hookX, L.seatH + 0.06 * S, L.boothD * 0.24], [hookX - 0.034 * S, L.seatH + 0.046 * S, L.boothD * 0.24], [hookX - 0.038 * S, L.seatH + 0.072 * S, L.boothD * 0.24]],
                0.0065 * S, 10, 8
            ),
            matBrass
        );
        animGroup.add(hookBase, hookArm);
    }

    // 7. Optional Bistro Brass Gallery Rail & Asymmetric Corner Sconce Lamp
    if (hasGalleryRail) {
        const postCount = widthSpan >= 1.50 ? 4 : 3;
        const rPost = 0.011 * S;
        const postGeo = makeLatheProfile([
            [0, 0], [rPost * 1.65, 0], [rPost * 1.5, 0.016 * S],
            [rPost * 0.9, 0.025 * S], [rPost * 0.9, L.railH],
            [rPost * 1.45, L.railH + 0.016 * S], [0, L.railH + 0.024 * S]
        ], 10);
        const railSpanW = L.boothW - 0.14 * S;
        const railBaseY = backSpanH + 0.008 * S;
        const railZ = 0.012 * S;
        for (let i = 0; i < postCount; i++) {
            const u = postCount === 1 ? 0 : (i / (postCount - 1)) - 0.5;
            const px = u * railSpanW;
            const post = makeMesh(`booth_gallery_post_${i + 1}`, postGeo, matBrass);
            post.position.set(px, railBaseY, railZ);
            backFrameGroup.add(post);
        }
        postGeo.dispose();

        makeStrutBetween(
            'booth_gallery_top_bar',
            [-railSpanW * 0.5 - 0.02 * S, railBaseY + L.railH * 0.86, railZ],
            [railSpanW * 0.5 + 0.02 * S, railBaseY + L.railH * 0.86, railZ],
            0.0095 * S, matBrass, { parent: backFrameGroup }
        );
        makeStrutBetween(
            'booth_gallery_mid_bar',
            [-railSpanW * 0.5, railBaseY + L.railH * 0.42, railZ],
            [railSpanW * 0.5, railBaseY + L.railH * 0.42, railZ],
            0.006 * S, matBrass, { parent: backFrameGroup }
        );

        // Asymmetric Left-Corner Cafe Booth Sconce Lamp
        const sxLamp = railSpanW * 0.5;
        const lampStem = makeMesh(
            'booth_sconce_arm',
            makeTaperedTube(
                [[sxLamp, railBaseY + L.railH * 0.86, railZ], [sxLamp + 0.02 * S, railBaseY + L.railH + 0.09 * S, railZ + 0.06 * S], [sxLamp - 0.01 * S, railBaseY + L.railH + 0.075 * S, railZ + 0.13 * S]],
                0.008 * S, 10, 8
            ),
            matBrass
        );
        const shadeGeo = makeLatheProfile([
            [0, 0.072 * S], [0.024 * S, 0.072 * S], [0.062 * S, 0],
            [0.054 * S, 0], [0.020 * S, 0.064 * S], [0, 0.064 * S]
        ], 12);
        const lampShade = markNamedPart(makeMesh('booth_sconce_shade', shadeGeo, matBrass));
        lampShade.position.set(sxLamp - 0.01 * S, railBaseY + L.railH + 0.012 * S, railZ + 0.13 * S);
        lampShade.rotation.set(0.18, 0, 0.08);
        const rBulb = 0.026 * S;
        const bulbGeo = makeLatheProfile([
            [0, -rBulb], [rBulb * 0.85, -rBulb * 0.55], [rBulb, 0],
            [rBulb * 0.78, rBulb * 0.65], [0, rBulb]
        ], 10);
        const lampBulb = makeMesh('booth_sconce_bulb', bulbGeo, matGlow, false);
        lampBulb.position.set(sxLamp - 0.01 * S, railBaseY + L.railH + 0.022 * S, railZ + 0.135 * S);
        backFrameGroup.add(lampStem, lampShade, lampBulb);
        shadeGeo.dispose();
        bulbGeo.dispose();
    }

    // 8. Asymmetric Cozy Accent Throw Pillow (Left Corner)
    const pillowW = 0.28 * S;
    const pillowH = 0.24 * S;
    const pillowMesh = markNamedPart(makeMesh(
        'booth_accent_pillow',
        makeRoundedBox(pillowW, pillowH, 0.095 * S, 0.042 * S, 3, 2.15),
        matPillow
    ));
    const pillowTilt = (rand() - 0.5) * 0.06;
    pillowMesh.position.set(seatInnerW * 0.5 - pillowW * 0.54, L.seatH + pillowH * 0.40, -0.105 * S);
    pillowMesh.rotation.set(-0.26, -0.34 + pillowTilt, 0.08);
    animGroup.add(pillowMesh);

    // 9. Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.seatH, 0.06 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('seat_point_1', animGroup, [-seatInnerW * 0.26, L.seatH, 0.06 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('seat_point_2', animGroup, [seatInnerW * 0.26, L.seatH, 0.06 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('interior_socket', drawerOff, [0, -0.01 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', animGroup, [0, L.backH + (hasGalleryRail ? L.railH : 0), -L.boothD * 0.42], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_booth_seat_base', type: 'box', parentNode: animGroup,
        center: [0, L.seatH * 0.5, 0.02 * S],
        halfExtents: [L.boothW * 0.5, L.seatH * 0.5, L.boothD * 0.48],
        layer: 'prop'
    });
    addCollider({
        name: 'col_booth_backrest', type: 'box', parentNode: animGroup,
        center: [0, (L.backH + L.plinthTopY) * 0.5, -L.boothD * 0.36],
        halfExtents: [L.boothW * 0.5, (L.backH - L.plinthTopY) * 0.52, L.backThick * 0.85],
        layer: 'prop'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}