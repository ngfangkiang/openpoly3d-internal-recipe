// Asset: cafe_booth_seat | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (seating_lounge) | Rig: hinge_mechanism
// Cozy artisan wooden cafe banquette booth with channel-tufted leather cushions, sliding under-seat storage drawer, rear wainscoting, and optional brass sconces.

export const meta = {
    id: 'cafe_booth_seat',
    name: 'Cafe Booth Seat',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating', 'openable_drawer', 'surface_placement', 'ambient_lighting'],
    sceneTags: ['cafe', 'booth', 'seat', 'bench', 'furniture', 'interior', 'wood', 'leather', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'espresso_cognac', options: ['espresso_cognac', 'emerald_walnut', 'nordic_cream'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.44, min: 1.15, max: 1.80, step: 0.05 },
        hasSideSconces: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Espresso & Cognac Booth', values: { colorway: 'espresso_cognac', accentColor: '', widthSpan: 1.44, hasSideSconces: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Nordic Alcove', values: { colorway: 'nordic_cream', accentColor: '', widthSpan: 1.15, hasSideSconces: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Emerald Banquette', values: { colorway: 'emerald_walnut', accentColor: '', widthSpan: 1.80, hasSideSconces: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Late Night Bistro Glow', values: { colorway: 'espresso_cognac', accentColor: '#FF9E2C', widthSpan: 1.44, hasSideSconces: true, openAmount: 0.4, nightMode: true, scale: 0.95 } },
        alt_silhouette: { label: 'Clean Lounge Banquette', values: { colorway: 'emerald_walnut', accentColor: '#FFE08A', widthSpan: 1.55, hasSideSconces: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cafe_bistro_table', 'espresso_bar_counter', 'vintage_pendant_lamp', 'menu_chalkboard_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['espresso_cognac', 'emerald_walnut', 'nordic_cream'], 'espresso_cognac');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.15, 1.80, 1.44);
    const hasSideSconces = options.hasSideSconces !== undefined ? Boolean(options.hasSideSconces) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasSideSconces, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        espresso_cognac: { wood: '#6E4726', plinth: '#3B2618', leather: '#A65E34', pillow: '#EADBC8', hardware: '#D4A24C', glow: '#FF9E2C' },
        emerald_walnut: { wood: '#7D512D', plinth: '#33261E', leather: '#2C6B54', pillow: '#F2E6D0', hardware: '#D8A94F', glow: '#FFB347' },
        nordic_cream: { wood: '#C8A478', plinth: '#3A414A', leather: '#DECBB3', pillow: '#C2644A', hardware: '#B8C4D0', glow: '#FFE6A8' }
    };
    const pal = PALETTES[colorway] || PALETTES.espresso_cognac;
    const glowHex = resolveHex(accentColor, pal.glow);
    const channelCount = widthSpan >= 1.62 ? 6 : (widthSpan <= 1.24 ? 4 : 5);

    const L = strictLayout({
        S,
        boothW: widthSpan * S,
        boothD: 0.72 * S,
        boothH: 1.12 * S,
        plinthH: 0.12 * S,
        baseBoxH: 0.22 * S,
        seatCushionH: 0.11 * S,
        seatY: 0.45 * S,
        seatD: 0.50 * S,
        sidePanelW: 0.064 * S,
        armH: 0.68 * S,
        backWallD: 0.068 * S,
        backPadD: 0.096 * S,
        drawerBayW: (widthSpan - 0.24) * S,
        drawerW: (widthSpan - 0.26) * S,
        drawerH: 0.155 * S,
        drawerD: 0.46 * S,
        drawerStroke: 0.30 * S,
        channelCount,
        smooth: roleProfile.smoothness || 2.35
    });

    const matWood = makeMat('mat_booth_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood' });
    const matPlinth = makeMat('mat_booth_plinth', 'secondary_trim', { color: pal.plinth, roughness: 0.78, metalness: 0.04, microKind: 'wood' });
    const matLeather = makeMat('mat_booth_leather', 'primary_surface', { color: pal.leather, roughness: 0.70, metalness: 0.03, microKind: 'leather' });
    const matPillow = makeMat('mat_booth_pillow', 'cloth_accent', { color: pal.pillow, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matBrass = makeMat('mat_booth_brass', 'metal_hardware', { color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal' });
    const matGlass = makeMat('mat_booth_glass', 'glass_clear', { color: '#FFF4DF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.38, depthWrite: false });
    const matGlow = makeMat('mat_booth_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('decal_booth_number', (ctx, w, h) => {
        ctx.fillStyle = '#2B1F16';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#F2D388';
        ctx.lineWidth = 2;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.fillStyle = '#F7E7C4';
        ctx.font = 'bold 42px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BOOTH 04', w * 0.5, h * 0.44, w - 56);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('CAFE RESERVE', w * 0.5, h * 0.76, w - 56);
    }, { width: 256, height: 128, roughness: 0.28, metalness: 0.48, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.espresso_cognac;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_booth_wood) matByName.mat_booth_wood.color.set(p.wood);
        if (matByName.mat_booth_plinth) matByName.mat_booth_plinth.color.set(p.plinth);
        if (matByName.mat_booth_leather) matByName.mat_booth_leather.color.set(p.leather);
        if (matByName.mat_booth_pillow) matByName.mat_booth_pillow.color.set(p.pillow);
        if (matByName.mat_booth_brass) matByName.mat_booth_brass.color.set(p.hardware);
        if (matByName.mat_booth_glow) {
            matByName.mat_booth_glow.color.set(g);
            setDayEmissive(matByName.mat_booth_glow, g, 0.22);
            setNightEmissive(matByName.mat_booth_glow, g, 1.45);
        }
    });

    // 1. Recessed Toe-Kick Plinth, Turned Corner Feet & Subtle Night LED Strip
    const plinthMesh = markNamedPart(makeMesh(
        'booth_toe_kick_plinth',
        makeRoundedBox(L.boothW - 0.10 * S, L.plinthH + 0.01 * S, L.boothD - 0.12 * S, 0.012 * S, 2, 2.5),
        matPlinth
    ));
    plinthMesh.position.set(0, L.plinthH * 0.5, -0.025 * S);
    animGroup.add(plinthMesh);

    const kickPlate = makeMesh(
        'booth_brass_kickplate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.boothW - 0.12 * S, 0.042 * S, 0.012 * S, 0.004 * S, 1, 2.5)),
        matBrass
    );
    kickPlate.position.set(0, 0.024 * S, L.boothD * 0.5 - 0.082 * S);
    animGroup.add(kickPlate);

    const toeGlowStrip = makeMesh(
        'booth_toekick_led_strip',
        makeRoundedBox(L.boothW - 0.26 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.5),
        matGlow,
        false
    );
    toeGlowStrip.position.set(0, L.plinthH - 0.010 * S, L.boothD * 0.5 - 0.080 * S);
    animGroup.add(toeGlowStrip);

    const footGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.026 * S, 0.024 * S], [0.021 * S, 0.055 * S],
        [0.032 * S, 0.095 * S], [0.034 * S, L.plinthH + 0.018 * S], [0, L.plinthH + 0.018 * S]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.028 * S, 0.028 * S], [0.024 * S, 0.042 * S], [0, 0.042 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = sx * (L.boothW * 0.5 - 0.055 * S);
            const fz = sz * (L.boothD * 0.5 - 0.065 * S);
            const foot = markNamedPart(makeMesh(`booth_foot_${tag}`, footGeo, matPlinth));
            foot.position.set(fx, 0, fz);
            const fer = makeMesh(`booth_foot_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(fx, 0, fz);
            animGroup.add(foot, fer);
        }
    }
    footGeo.dispose();
    ferruleGeo.dispose();

    // 2. Lower Timber Cabinet Base with Open Drawer Cavity
    const baseY = L.plinthH + L.baseBoxH * 0.5;
    const baseDeckY = L.plinthH + L.baseBoxH - 0.018 * S;
    const baseDeck = markNamedPart(makeMesh(
        'booth_seat_deck',
        makeRoundedBox(L.boothW - 0.02 * S, 0.036 * S, L.boothD - 0.03 * S, 0.008 * S, 2, 2.5),
        matWood
    ));
    baseDeck.position.set(0, baseDeckY, 0);
    animGroup.add(baseDeck);

    const baseFloor = makeMesh(
        'booth_drawer_cavity_floor',
        makeRoundedBox(L.boothW - 0.04 * S, 0.028 * S, L.boothD - 0.05 * S, 0.006 * S, 1, 2.5),
        matWood
    );
    baseFloor.position.set(0, L.plinthH + 0.014 * S, -0.005 * S);
    animGroup.add(baseFloor);

    const baseRearWall = makeMesh(
        'booth_base_rear_wall',
        makeRoundedBox(L.boothW - 0.04 * S, L.baseBoxH, 0.048 * S, 0.006 * S, 1, 2.5),
        matWood
    );
    baseRearWall.position.set(0, baseY, -L.boothD * 0.5 + 0.040 * S);
    animGroup.add(baseRearWall);

    const sidePedW = (L.boothW - L.drawerBayW) * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ped = makeMesh(
            `booth_base_pillar_${tag}`,
            makeRoundedBox(sidePedW, L.baseBoxH, L.boothD - 0.05 * S, 0.008 * S, 2, 2.5),
            matWood
        );
        ped.position.set(sgn * (L.boothW * 0.5 - sidePedW * 0.5 - 0.01 * S), baseY, -0.005 * S);
        animGroup.add(ped);
    }

    // 3. Articulated Under-Seat Storage Drawer (prismatic_slide)
    const drawerPivot = markNamedPart(mountPivotAtLocal(
        'drawer_storage_pivot',
        animGroup,
        [0, baseY - 0.004 * S, L.boothD * 0.5 - 0.042 * S],
        {
            role: 'drawer_slide',
            kind: 'prismatic_slide',
            axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] },
            defaultOpenRatio: openAmount
        }
    ));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'booth_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const drawerFront = makeMesh(
        'booth_drawer_front',
        bakeConvexEdgeHighlight(makeRecessedPanel(L.drawerW + 0.022 * S, L.drawerH + 0.014 * S, 0.026 * S, 0.026 * S, 0.010 * S, 0.006 * S, { upAxis: '+z' })),
        matWood
    );
    drawerFront.position.set(0, 0, 0.010 * S);
    drawerOff.add(drawerBox, drawerFront);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * Math.min(0.28 * S, L.drawerW * 0.28);
        const pullBackplate = makeMesh(
            `booth_drawer_pull_plate_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.036 * S, 0.010 * S, 0.005 * S, 1, 2.5)),
            matBrass
        );
        pullBackplate.position.set(px, 0.004 * S, 0.025 * S);
        const pullBar = makeMesh(
            `booth_drawer_pull_bar_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.018 * S, 0.022 * S, 0.006 * S, 2, 2.4)),
            matBrass
        );
        pullBar.position.set(px, 0.004 * S, 0.036 * S);
        drawerOff.add(pullBackplate, pullBar);
    }

    // 4. Sculpted Side Timber End-Cheeks with Outer Wainscoting & Rolled Armrests
    const cheekH = L.armH - L.plinthH;
    const cheekCenterY = L.plinthH + cheekH * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cx = sgn * (L.boothW * 0.5 - L.sidePanelW * 0.5);
        const cheekPanel = markNamedPart(makeMesh(
            `booth_side_cheek_${tag}`,
            makeRecessedPanel(L.sidePanelW, cheekH, L.boothD - 0.02 * S, 0.044 * S, 0.016 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matWood
        ));
        cheekPanel.position.set(cx, cheekCenterY, 0);

        const armCap = makeMesh(
            `booth_armrest_cap_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.sidePanelW + 0.024 * S, 0.038 * S, L.boothD + 0.014 * S, 0.014 * S, 2, 2.4)),
            matWood
        );
        armCap.position.set(cx, L.armH + 0.012 * S, 0.004 * S);

        const armPad = makeMesh(
            `booth_armrest_pad_${tag}`,
            makeRoundedBox(L.sidePanelW + 0.008 * S, 0.036 * S, L.seatD - 0.06 * S, 0.016 * S, 2, 2.2),
            matLeather
        );
        armPad.position.set(cx, L.armH + 0.042 * S, 0.07 * S);

        const cornerBracket = makeMesh(
            `booth_arm_bracket_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.sidePanelW + 0.032 * S, 0.024 * S, 0.026 * S, 0.005 * S, 1, 2.5)),
            matBrass
        );
        cornerBracket.position.set(cx, L.armH + 0.012 * S, L.boothD * 0.5 - 0.008 * S);

        animGroup.add(cheekPanel, armCap, armPad, cornerBracket);
    }

    // 5. Channel-Tufted Plump Seat Cushions & Front Piping Welt
    const innerW = L.boothW - L.sidePanelW * 2 - 0.012 * S;
    const chGap = 0.004 * S;
    const chW = (innerW - chGap * (L.channelCount - 1)) / L.channelCount;
    const seatCenterZ = L.boothD * 0.5 - L.seatD * 0.5 + 0.015 * S;
    const seatMidY = L.seatY - L.seatCushionH * 0.5;

    const seatBaseSubframe = makeMesh(
        'booth_seat_welt_trim',
        makeRoundedBox(innerW + 0.012 * S, 0.020 * S, L.seatD - 0.01 * S, 0.009 * S, 2, 2.4),
        matPillow
    );
    seatBaseSubframe.position.set(0, L.plinthH + L.baseBoxH + 0.006 * S, seatCenterZ);
    animGroup.add(seatBaseSubframe);

    for (let i = 0; i < L.channelCount; i++) {
        const cx = -innerW * 0.5 + chW * 0.5 + i * (chW + chGap);
        const cushion = markNamedPart(makeMesh(
            `booth_seat_cushion_${i + 1}`,
            makeRoundedBox(chW + 0.004 * S, L.seatCushionH, L.seatD, 0.036 * S, 3, 2.18),
            matLeather
        ));
        cushion.position.set(cx, seatMidY, seatCenterZ);
        animGroup.add(cushion);
    }

    // 6. High-Back Timber Surround, Rear Wainscoting (BACK 3/4 Polish) & Top Brass Gallery Rail
    const backFrameH = L.boothH - L.plinthH;
    const backFrameY = L.plinthH + backFrameH * 0.5;
    const backWallZ = -L.boothD * 0.5 + L.backWallD * 0.5;

    const rearWainscotCount = 2;
    const rearPanelW = (L.boothW - 0.06 * S) / rearWainscotCount;
    for (let i = 0; i < rearWainscotCount; i++) {
        const rx = (i === 0 ? -0.5 : 0.5) * rearPanelW;
        const rearPanel = markNamedPart(makeMesh(
            `booth_rear_wainscot_${i + 1}`,
            makeRecessedPanel(rearPanelW - 0.008 * S, backFrameH - 0.04 * S, L.backWallD, 0.052 * S, 0.018 * S, 0.008 * S, { upAxis: '-z' }),
            matWood
        ));
        rearPanel.position.set(rx, backFrameY, backWallZ);
        animGroup.add(rearPanel);
    }

    const rearCenterStile = makeMesh(
        'booth_rear_center_stile',
        makeRoundedBox(0.054 * S, backFrameH - 0.02 * S, L.backWallD + 0.010 * S, 0.008 * S, 2, 2.5),
        matWood
    );
    rearCenterStile.position.set(0, backFrameY, backWallZ - 0.004 * S);

    const rearBaseRail = makeMesh(
        'booth_rear_base_rail',
        makeRoundedBox(L.boothW + 0.012 * S, 0.056 * S, 0.028 * S, 0.008 * S, 2, 2.5),
        matPlinth
    );
    rearBaseRail.position.set(0, L.plinthH + 0.026 * S, -L.boothD * 0.5 - 0.006 * S);

    const rearMidTrim = makeMesh(
        'booth_rear_brass_strip',
        bakeConvexEdgeHighlight(makeRoundedBox(L.boothW - 0.06 * S, 0.020 * S, 0.014 * S, 0.004 * S, 1, 2.5)),
        matBrass
    );
    rearMidTrim.position.set(0, L.armH + 0.012 * S, -L.boothD * 0.5 - 0.004 * S);
    animGroup.add(rearCenterStile, rearBaseRail, rearMidTrim);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const post = markNamedPart(makeMesh(
            `booth_back_post_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.sidePanelW + 0.014 * S, L.boothH - L.armH + 0.06 * S, 0.145 * S, 0.014 * S, 2, 2.45)),
            matWood
        ));
        post.position.set(sgn * (L.boothW * 0.5 - L.sidePanelW * 0.5), (L.armH + L.boothH) * 0.5 - 0.02 * S, -L.boothD * 0.5 + 0.072 * S);
        animGroup.add(post);
    }

    const crestRail = markNamedPart(makeMesh(
        'booth_top_crest_rail',
        bakeConvexEdgeHighlight(makeRoundedBox(L.boothW + 0.04 * S, 0.076 * S, 0.165 * S, 0.020 * S, 2, 2.4)),
        matWood
    ));
    crestRail.position.set(0, L.boothH - 0.038 * S, -L.boothD * 0.5 + 0.082 * S);
    animGroup.add(crestRail);

    // Top Brass Gallery Rail & Stanchions (TOP-DOWN Polish)
    const railZ = -L.boothD * 0.5 + 0.082 * S;
    const railY = L.boothH + 0.044 * S;
    const railHalfW = L.boothW * 0.5 - 0.12 * S;
    makeStrutBetween('booth_top_gallery_rail', [-railHalfW, railY, railZ], [railHalfW, railY, railZ], 0.011 * S, matBrass, { parent: animGroup, embed: 0.006 * S });
    const stanchionGeo = makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.018 * S, 0.010 * S], [0.009 * S, 0.018 * S],
        [0.010 * S, 0.042 * S], [0.016 * S, 0.052 * S], [0.014 * S, 0.062 * S], [0, 0.062 * S]
    ], 10);
    for (const [idx, fx] of [-railHalfW, 0, railHalfW].entries()) {
        const st = makeMesh(`booth_gallery_stanchion_${idx + 1}`, stanchionGeo, matBrass);
        st.position.set(fx, L.boothH - 0.008 * S, railZ);
        animGroup.add(st);
    }
    stanchionGeo.dispose();

    // Brass Booth Number Plaque mounted cleanly on front of crest rail
    const plaqueFrame = makeMesh(
        'booth_number_plaque_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(0.175 * S, 0.062 * S, 0.014 * S, 0.004 * S, 1, 2.5)),
        matBrass
    );
    mountOnBounds(plaqueFrame, crestRail, '+z', 0.003 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('booth_number_plaque_decal', plaqueFrame, matPlaqueDecal, [0.155 * S, 0.048 * S], {
        face: '+z', surfaceOffset: 0.0045
    });

    // 7. Reclined Channel-Tufted Leather Backrest & Headrest Bolster
    const backrestGroup = makeGroup('booth_backrest_group');
    backrestGroup.position.set(0, L.seatY - 0.02 * S, -L.boothD * 0.5 + L.backWallD + 0.062 * S);
    backrestGroup.rotation.x = -0.105;
    animGroup.add(backrestGroup);

    const backPadH = L.boothH - L.seatY - 0.065 * S;
    const buttonGeo = makeLatheProfile([
        [0, 0], [0.012 * S, 0], [0.013 * S, 0.008 * S], [0.008 * S, 0.014 * S], [0, 0.015 * S]
    ], 8);
    for (let i = 0; i < L.channelCount; i++) {
        const cx = -innerW * 0.5 + chW * 0.5 + i * (chW + chGap);
        const backRib = markNamedPart(makeMesh(
            `booth_back_rib_${i + 1}`,
            makeRoundedBox(chW + 0.004 * S, backPadH, L.backPadD, 0.034 * S, 3, 2.18),
            matLeather
        ));
        backRib.position.set(cx, backPadH * 0.5, 0);
        backrestGroup.add(backRib);

        if (i < L.channelCount - 1) {
            const bx = cx + (chW + chGap) * 0.5;
            const tuftBtn = makeMesh(`booth_tuft_button_${i + 1}`, buttonGeo, matBrass);
            tuftBtn.rotation.x = Math.PI * 0.5;
            tuftBtn.position.set(bx, backPadH * 0.68, L.backPadD * 0.44);
            backrestGroup.add(tuftBtn);
        }
    }
    buttonGeo.dispose();

    const headrestRoll = makeMesh(
        'booth_headrest_bolster',
        makeRoundedBox(innerW - 0.01 * S, 0.088 * S, 0.105 * S, 0.036 * S, 3, 2.15),
        matLeather
    );
    headrestRoll.position.set(0, backPadH - 0.035 * S, 0.014 * S);
    backrestGroup.add(headrestRoll);

    // 8. Conditional Structure: Twin Vintage Brass Sconces, Cozy Throw Pillows & Side Menu Pocket
    if (hasSideSconces) {
        const roseGeo = makeLatheProfile([
            [0, 0], [0.032 * S, 0], [0.030 * S, 0.014 * S], [0.018 * S, 0.024 * S], [0, 0.024 * S]
        ], 12);
        const socketCupGeo = makeLatheProfile([
            [0, 0], [0.014 * S, 0], [0.024 * S, 0.028 * S], [0.028 * S, 0.038 * S], [0, 0.038 * S]
        ], 10);
        const globeGeo = new THREE.SphereGeometry(0.056 * S, 12, 10);
        const bulbGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * (L.boothW * 0.5 - L.sidePanelW * 0.5);
            const sy = L.boothH - 0.16 * S;
            const sz = -L.boothD * 0.5 + 0.145 * S;

            const rose = makeMesh(`booth_sconce_rose_${tag}`, roseGeo, matBrass);
            rose.rotation.x = Math.PI * 0.5;
            rose.position.set(sx, sy, sz - 0.006 * S);

            const armPts = [
                [sx, sy, sz],
                [sx, sy + 0.022 * S, sz + 0.055 * S],
                [sx, sy + 0.068 * S, sz + 0.088 * S]
            ];
            const arm = makeMesh(`booth_sconce_arm_${tag}`, makeTaperedTube(armPts, [0.009 * S, 0.008 * S, 0.008 * S], 10, 8), matBrass);

            const cup = makeMesh(`booth_sconce_cup_${tag}`, socketCupGeo, matBrass);
            cup.position.set(sx, sy + 0.062 * S, sz + 0.088 * S);

            const bulb = makeMesh(`booth_sconce_bulb_${tag}`, bulbGeo, matGlow, false);
            bulb.position.set(sx, sy + 0.128 * S, sz + 0.088 * S);

            const globe = markNamedPart(makeMesh(`booth_sconce_globe_${tag}`, globeGeo, matGlass, false));
            globe.position.set(sx, sy + 0.132 * S, sz + 0.088 * S);

            animGroup.add(rose, arm, cup, bulb, globe);
        }
        roseGeo.dispose();
        socketCupGeo.dispose();
        globeGeo.dispose();
        bulbGeo.dispose();

        // Cozy Asymmetric Throw Pillows tucked into booth corners
        const pillowGeo = makeRoundedBox(0.28 * S, 0.25 * S, 0.095 * S, 0.038 * S, 3, 2.15);
        const pillowL = markNamedPart(makeMesh('booth_throw_pillow_l', pillowGeo, matPillow));
        pillowL.position.set(innerW * 0.5 - 0.155 * S, L.seatY + 0.105 * S, -0.055 * S);
        pillowL.rotation.set(-0.26, -0.44 + (rand() - 0.5) * 0.08, -0.10);

        const pillowR = markNamedPart(makeMesh('booth_throw_pillow_r', pillowGeo, matPillow));
        pillowR.position.set(-innerW * 0.5 + 0.175 * S, L.seatY + 0.102 * S, -0.062 * S);
        pillowR.rotation.set(-0.22, 0.36 + (rand() - 0.5) * 0.08, 0.08);
        animGroup.add(pillowL, pillowR);
        pillowGeo.dispose();

        // Asymmetric Wooden Side Menu Pocket on +X outer cheek
        const pocketX = L.boothW * 0.5 + 0.022 * S;
        const menuPocket = markNamedPart(makeMesh(
            'booth_side_menu_pocket',
            makeRecessedPanel(0.052 * S, 0.24 * S, 0.22 * S, 0.018 * S, 0.19 * S, 0.005 * S, { upAxis: '+y' }),
            matWood
        ));
        menuPocket.position.set(pocketX, L.seatY + 0.02 * S, 0.08 * S);

        const menuCard = makeMesh(
            'booth_side_menu_card',
            makeRoundedBox(0.010 * S, 0.23 * S, 0.155 * S, 0.003 * S, 1, 2.6),
            matPillow
        );
        menuCard.position.set(pocketX + 0.002 * S, L.seatY + 0.065 * S, 0.075 * S);
        menuCard.rotation.set(0.05, 0, -0.06);
        animGroup.add(menuPocket, menuCard);
    }

    // 9. Standard Sockets & L-Shaped Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.seatY, 0.08 * S], [0, 0, 0], { accepts: ['character_rider', 'character_driver', 'prop_small'] });
    addSocket('seat_point_1', animGroup, [-L.boothW * 0.24, L.seatY, 0.08 * S], [0, 0, 0], { accepts: ['character_rider', 'character_driver', 'prop_small'] });
    addSocket('seat_point_2', animGroup, [L.boothW * 0.24, L.seatY, 0.08 * S], [0, 0, 0], { accepts: ['character_rider', 'character_driver', 'prop_small'] });
    addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.48], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', animGroup, [0, L.boothH, -L.boothD * 0.5 + 0.082 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_booth_seat_base',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.seatY * 0.5, 0],
        halfExtents: [L.boothW * 0.5, L.seatY * 0.5, L.boothD * 0.5],
        layer: 'prop'
    });
    addCollider({
        name: 'col_booth_backrest',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.seatY + L.boothH) * 0.5, -L.boothD * 0.5 + 0.11 * S],
        halfExtents: [L.boothW * 0.5, (L.boothH - L.seatY) * 0.5, 0.11 * S],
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