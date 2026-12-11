// Asset: cafe_sofa_booth | Pack: interior | OpenPoly3D V1.0 Recipe
// Cozy artisan cafe sofa booth banquette with channel-tufted upholstery, rear wainscoting, optional privacy rail & brass sconce.
// Ergonomic seat height 0.45m, 5-tier PBR roughness ladder, localized night cove/sconce glow.

export const meta = {
    id: 'cafe_sofa_booth',
    name: 'Cafe Sofa Booth',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_bench', 'cozy_lounge', 'surface_placement'],
    sceneTags: ['cafe', 'sofa', 'booth', 'banquette', 'seating', 'furniture', 'interior', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'espresso_terracotta', options: ['espresso_terracotta', 'matcha_oak', 'midnight_velvet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.50, min: 1.20, max: 1.85, step: 0.05 },
        backHeight: { type: 'select', group: 'structure', default: 'high_privacy', options: ['standard', 'high_privacy'] },
        hasSconceAndPillows: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Espresso Bistro Booth', values: { colorway: 'espresso_terracotta', accentColor: '', widthSpan: 1.50, backHeight: 'high_privacy', hasSconceAndPillows: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Oak Two-Seater', values: { colorway: 'matcha_oak', accentColor: '', widthSpan: 1.20, backHeight: 'standard', hasSconceAndPillows: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Velvet Banquette', values: { colorway: 'midnight_velvet', accentColor: '', widthSpan: 1.85, backHeight: 'high_privacy', hasSconceAndPillows: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Lounge Glow', values: { colorway: 'espresso_terracotta', accentColor: '#FF9E2C', widthSpan: 1.55, backHeight: 'high_privacy', hasSconceAndPillows: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Low-Back Matcha Bench', values: { colorway: 'matcha_oak', accentColor: '#FFF2A6', widthSpan: 1.60, backHeight: 'standard', hasSconceAndPillows: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cafe_bistro_table', 'espresso_coffee_bar', 'cafe_pendant_lamp', 'cozy_pastry_display'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['espresso_terracotta', 'matcha_oak', 'midnight_velvet'], 'espresso_terracotta');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.20, 1.85, 1.50);
    const backHeight = pick(options.backHeight, ['standard', 'high_privacy'], 'high_privacy');
    const hasSconceAndPillows = options.hasSconceAndPillows !== undefined ? Boolean(options.hasSconceAndPillows) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, backHeight, hasSconceAndPillows, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        espresso_terracotta: {
            wood: '#6E4726', woodTrim: '#8A5A32', upholstery: '#A64B35',
            pillowMain: '#F4E6D0', pillowSub: '#D98C45', brass: '#D4A24C',
            plinth: '#2E333B', glass: '#FFF4E0', glow: '#FF9E2C'
        },
        matcha_oak: {
            wood: '#B48858', woodTrim: '#CFA372', upholstery: '#527355',
            pillowMain: '#FFF6E5', pillowSub: '#C98A5B', brass: '#C99B4E',
            plinth: '#3C424A', glass: '#FFF9EC', glow: '#FFE29A'
        },
        midnight_velvet: {
            wood: '#4B3629', woodTrim: '#6A4D3B', upholstery: '#2B4A62',
            pillowMain: '#E8D9C5', pillowSub: '#B84A52', brass: '#DFB15B',
            plinth: '#23272F', glass: '#F2F7FF', glow: '#FFB85C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.espresso_terracotta;
    const glowHex = resolveHex(accentColor, pal.glow);

    const isHighBack = backHeight === 'high_privacy';
    const channelCount = widthSpan >= 1.70 ? 6 : (widthSpan <= 1.30 ? 4 : 5);
    const rearBayCount = widthSpan >= 1.65 ? 3 : 2;

    const L = strictLayout({
        S,
        boothW: widthSpan * S,
        boothD: 0.78 * S,
        plinthH: 0.13 * S,
        baseBoxH: 0.19 * S,
        seatY: 0.45 * S,
        seatCushionH: 0.135 * S,
        backH: (isHighBack ? 1.18 : 0.94) * S,
        armH: 0.65 * S,
        wingThick: 0.072 * S,
        backThick: 0.095 * S,
        innerW: (widthSpan - 0.144) * S,
        seatD: 0.56 * S,
        backCushionH: (isHighBack ? 0.54 : 0.44) * S,
        railH: 0.11 * S,
        channelCount,
        rearBayCount,
        isHighBack: isHighBack ? 1 : 0,
        hasSconceAndPillows: hasSconceAndPillows ? 1 : 0
    });

    const matWood = makeMat('mat_booth_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
    });
    const matWoodTrim = makeMat('mat_booth_wood_trim', 'secondary_trim', {
        color: pal.woodTrim, roughness: 0.66, metalness: 0.03, microKind: 'wood', aoMode: 'warm'
    });
    const matUpholstery = makeMat('mat_booth_upholstery', 'primary_surface', {
        color: pal.upholstery, roughness: 0.78, metalness: 0.02,
        microKind: roleProfile.primaryMicroKind === 'cloth_fold' ? 'cloth_fold' : 'leather', aoMode: 'warm'
    });
    const matPillowMain = makeMat('mat_booth_pillow_main', 'cloth_accent', {
        color: pal.pillowMain, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matPillowSub = makeMat('mat_booth_pillow_sub', 'cloth_accent', {
        color: pal.pillowSub, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matBrass = makeMat('mat_booth_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoMode: 'warm'
    });
    const matPlinth = makeMat('mat_booth_plinth', 'metal_hardware', {
        color: pal.plinth, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.80, aoMode: 'cool'
    });
    const matGlass = makeMat('mat_booth_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.14, metalness: 0.08,
        transparent: true, opacity: 0.78, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_booth_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_booth_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2A221C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BOOTH 04', w * 0.5, h * 0.42, w - 36);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('CAFE RESERVE', w * 0.5, h * 0.74, w - 44);
    }, { width: 256, height: 128, roughness: 0.36, metalness: 0.20, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.espresso_terracotta;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_booth_wood) matByName.mat_booth_wood.color.set(p.wood);
        if (matByName.mat_booth_wood_trim) matByName.mat_booth_wood_trim.color.set(p.woodTrim);
        if (matByName.mat_booth_upholstery) matByName.mat_booth_upholstery.color.set(p.upholstery);
        if (matByName.mat_booth_pillow_main) matByName.mat_booth_pillow_main.color.set(p.pillowMain);
        if (matByName.mat_booth_pillow_sub) matByName.mat_booth_pillow_sub.color.set(p.pillowSub);
        if (matByName.mat_booth_brass) matByName.mat_booth_brass.color.set(p.brass);
        if (matByName.mat_booth_plinth) matByName.mat_booth_plinth.color.set(p.plinth);
        if (matByName.mat_booth_glass) matByName.mat_booth_glass.color.set(p.glass);
        if (matByName.mat_booth_glow) {
            matByName.mat_booth_glow.color.set(g);
            setDayEmissive(matByName.mat_booth_glow, g, 0.22);
            setNightEmissive(matByName.mat_booth_glow, g, 1.55);
        }
    });

    const halfW = L.boothW * 0.5;
    const halfD = L.boothD * 0.5;
    const seatBaseTopY = L.plinthH + L.baseBoxH;

    // 1. Recessed Toe-Kick Plinth + Brass Kickplate + Localized Cove Strip
    const plinthW = L.boothW - 0.08 * S;
    const plinthD = L.boothD - 0.09 * S;
    const plinthMesh = markNamedPart(makeMesh(
        'booth_toe_plinth',
        makeRoundedBox(plinthW, L.plinthH, plinthD, 0.012 * S, 2, 2.4),
        matPlinth
    ));
    plinthMesh.position.set(0, L.plinthH * 0.5, -0.025 * S);
    animGroup.add(plinthMesh);

    const kickplate = markNamedPart(makeMesh(
        'booth_brass_kickplate',
        bakeConvexEdgeHighlight(makeRoundedBox(plinthW - 0.04 * S, 0.052 * S, 0.014 * S, 0.004 * S, 1, 2.6)),
        matBrass
    ));
    kickplate.position.set(0, 0.036 * S, -0.025 * S + plinthD * 0.5 + 0.004 * S);
    animGroup.add(kickplate);

    const coveStrip = makeMesh(
        'booth_cove_light_strip',
        makeRoundedBox(plinthW * 0.82, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.5),
        matGlow,
        false
    );
    coveStrip.position.set(0, L.plinthH - 0.012 * S, -0.025 * S + plinthD * 0.5 + 0.008 * S);
    animGroup.add(coveStrip);

    // 2. Solid Wood Seat Base Apron + Front Wainscoting
    const seatBox = markNamedPart(makeMesh(
        'booth_seat_box',
        makeRoundedBox(L.boothW - 0.016 * S, L.baseBoxH + 0.012 * S, L.boothD - 0.02 * S, 0.018 * S, 2, 2.4),
        matWood
    ));
    seatBox.position.set(0, L.plinthH + L.baseBoxH * 0.5 - 0.004 * S, 0);
    animGroup.add(seatBox);

    const frontApronPanel = markNamedPart(makeMesh(
        'booth_front_wainscot',
        makeRecessedPanel(L.innerW - 0.02 * S, L.baseBoxH - 0.045 * S, 0.028 * S, 0.024 * S, 0.014 * S, 0.005 * S, { upAxis: '+z' }),
        matWoodTrim
    ));
    frontApronPanel.position.set(0, L.plinthH + L.baseBoxH * 0.5, halfD - 0.008 * S);
    animGroup.add(frontApronPanel);

    // 3. Sculpted Side Wings (Beveled Extrude) + Arm Caps + Side Recessed Panels
    const wingPts = [
        [-halfD, L.plinthH - 0.008 * S],
        [halfD - 0.01 * S, L.plinthH - 0.008 * S],
        [halfD - 0.01 * S, L.armH - 0.02 * S],
        [halfD - 0.14 * S, L.armH],
        [-halfD + 0.24 * S, L.armH + 0.03 * S],
        [-halfD + 0.14 * S, L.backH - 0.02 * S],
        [-halfD, L.backH - 0.02 * S]
    ];
    const wingGeo = makeBeveledExtrude(wingPts, L.wingThick, 0.012 * S, {
        axis: 'x', cornerRadius: 0.032 * S, cornerSegments: 3, bevelSegments: 2
    });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wx = sgn * (halfW - L.wingThick * 0.5);
        const wing = markNamedPart(makeMesh(`booth_wing_${tag}`, wingGeo, matWood));
        wing.position.set(wx, 0, 0);
        animGroup.add(wing);

        const armCap = makeMesh(
            `booth_armcap_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.wingThick + 0.018 * S, 0.036 * S, L.boothD * 0.62, 0.014 * S, 2, 2.3)),
            matWoodTrim
        );
        armCap.position.set(wx, L.armH + 0.012 * S, 0.09 * S);
        animGroup.add(armCap);

        const sidePanel = makeMesh(
            `booth_side_wainscot_${tag}`,
            makeRecessedPanel(0.024 * S, L.armH - L.plinthH - 0.12 * S, L.boothD * 0.62, 0.026 * S, 0.012 * S, 0.005 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matWoodTrim
        );
        sidePanel.position.set(sgn * (halfW + 0.004 * S), L.plinthH + (L.armH - L.plinthH) * 0.48, 0.02 * S);
        animGroup.add(sidePanel);
    }
    wingGeo.dispose();

    // 4. Rear Wooden Shell + Back-3/4 Wainscoting Bays + Top Cap Rail + Rear Brass Bumper
    const backFrame = markNamedPart(makeMesh(
        'booth_back_frame',
        makeRoundedBox(L.boothW, L.backH - L.plinthH + 0.01 * S, L.backThick, 0.018 * S, 2, 2.4),
        matWood
    ));
    backFrame.position.set(0, L.plinthH + (L.backH - L.plinthH) * 0.5 - 0.005 * S, -halfD + L.backThick * 0.5);
    animGroup.add(backFrame);

    const topCapRail = markNamedPart(makeMesh(
        'booth_top_cap_rail',
        bakeConvexEdgeHighlight(makeRoundedBox(L.boothW + 0.024 * S, 0.044 * S, L.backThick + 0.036 * S, 0.014 * S, 2, 2.3)),
        matWoodTrim
    ));
    topCapRail.position.set(0, L.backH + 0.012 * S, -halfD + L.backThick * 0.5);
    animGroup.add(topCapRail);

    const rearBayTotalW = L.boothW - 0.14 * S;
    const rearBayGap = 0.036 * S;
    const rearBayW = (rearBayTotalW - rearBayGap * (L.rearBayCount - 1)) / L.rearBayCount;
    const rearBayH = (L.backH - L.plinthH) * 0.66;
    const rearBayY = L.plinthH + (L.backH - L.plinthH) * 0.52;
    for (let i = 0; i < L.rearBayCount; i++) {
        const bx = -rearBayTotalW * 0.5 + rearBayW * 0.5 + i * (rearBayW + rearBayGap);
        const bay = makeMesh(
            `booth_rear_wainscot_${i + 1}`,
            makeRecessedPanel(rearBayW, rearBayH, 0.026 * S, 0.028 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' }),
            matWoodTrim
        );
        bay.position.set(bx, rearBayY, -halfD - 0.004 * S);
        animGroup.add(bay);
    }

    const rearRailY = L.plinthH + 0.14 * S;
    makeStrutBetween('booth_rear_bumper_rail', [-halfW + 0.08 * S, rearRailY, -halfD - 0.034 * S], [halfW - 0.08 * S, rearRailY, -halfD - 0.034 * S], 0.011 * S, matBrass, { parent: animGroup, embed: 0.004 * S });
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`booth_rear_bumper_post_${sgn > 0 ? 'l' : 'r'}`, [sgn * (halfW - 0.12 * S), rearRailY, -halfD + 0.01 * S], [sgn * (halfW - 0.12 * S), rearRailY, -halfD - 0.034 * S], 0.009 * S, matBrass, { parent: animGroup, embed: 0.008 * S });
    }

    // 5. Ergonomic Channel-Tufted Seat & Backrest Cushions (0.45m Seat Height)
    const seatSubDeck = makeMesh(
        'booth_seat_deck',
        makeRoundedBox(L.innerW + 0.01 * S, L.seatCushionH * 0.55, L.seatD, 0.028 * S, 2, 2.3),
        matUpholstery
    );
    seatSubDeck.position.set(0, seatBaseTopY + L.seatCushionH * 0.25, 0.075 * S);
    animGroup.add(seatSubDeck);

    const chanGap = 0.005 * S;
    const chanW = (L.innerW - 0.012 * S - chanGap * (L.channelCount - 1)) / L.channelCount;
    const seatTopCenterY = L.seatY - L.seatCushionH * 0.42;
    const backBottomY = L.seatY - 0.02 * S;
    const backCenterY = backBottomY + L.backCushionH * 0.5;
    const backCushionZ = -halfD + L.backThick + 0.068 * S;

    const seatChanGeo = makeRoundedBox(chanW, L.seatCushionH * 0.88, L.seatD + 0.028 * S, 0.036 * S, 2, 2.2);
    const backChanGeo = makeRoundedBox(chanW, L.backCushionH, 0.135 * S, 0.038 * S, 2, 2.2);

    for (let i = 0; i < L.channelCount; i++) {
        const cx = -(L.innerW - 0.012 * S) * 0.5 + chanW * 0.5 + i * (chanW + chanGap);
        const sChan = markNamedPart(makeMesh(`booth_seat_channel_${i + 1}`, seatChanGeo, matUpholstery));
        sChan.position.set(cx, seatTopCenterY, 0.088 * S);
        animGroup.add(sChan);

        const bChan = markNamedPart(makeMesh(`booth_back_channel_${i + 1}`, backChanGeo, matUpholstery));
        bChan.position.set(cx, backCenterY, backCushionZ);
        bChan.rotation.x = -0.10;
        animGroup.add(bChan);
    }
    seatChanGeo.dispose();
    backChanGeo.dispose();

    const frontBolster = markNamedPart(makeMesh(
        'booth_seat_bullnose',
        makeRoundedBox(L.innerW - 0.008 * S, L.seatCushionH * 0.78, 0.095 * S, 0.038 * S, 2, 2.15),
        matUpholstery
    ));
    frontBolster.position.set(0, L.seatY - L.seatCushionH * 0.46, halfD - 0.028 * S);
    animGroup.add(frontBolster);

    const lumbarRoll = makeMesh(
        'booth_lumbar_bolster',
        makeRoundedBox(L.innerW - 0.02 * S, 0.10 * S, 0.105 * S, 0.044 * S, 2, 2.15),
        matUpholstery
    );
    lumbarRoll.position.set(0, L.seatY + 0.048 * S, backCushionZ + 0.042 * S);
    animGroup.add(lumbarRoll);

    // Brass decorative corner studs along seat apron
    const studGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.012 * S, 0.008 * S], [0.006 * S, 0.014 * S], [0, 0.015 * S]], 8);
    for (const sgn of [-1, 1]) {
        const stud = makeMesh(`booth_apron_stud_${sgn > 0 ? 'l' : 'r'}`, studGeo, matBrass);
        stud.rotation.x = Math.PI * 0.5;
        stud.position.set(sgn * (halfW - 0.036 * S), L.plinthH + L.baseBoxH * 0.5, halfD - 0.006 * S);
        animGroup.add(stud);
    }
    studGeo.dispose();

    // 6. High-Privacy Upper Slatted Divider + Brass Parisian Gallery Rail
    if (isHighBack) {
        const slatCount = Math.max(5, Math.round(widthSpan * 4));
        const slatSpanW = L.innerW - 0.04 * S;
        const slatH = 0.145 * S;
        const slatY = L.backH - slatH * 0.5 - 0.01 * S;
        const slatGeo = makeRoundedBox(0.032 * S, slatH, 0.024 * S, 0.006 * S, 1, 2.5);
        for (let i = 0; i < slatCount; i++) {
            const u = slatCount > 1 ? i / (slatCount - 1) : 0.5;
            const sx = -slatSpanW * 0.5 + u * slatSpanW;
            const slat = makeMesh(`booth_privacy_slat_${i + 1}`, slatGeo, matWoodTrim);
            slat.position.set(sx, slatY, -halfD + L.backThick + 0.016 * S);
            animGroup.add(slat);
        }
        slatGeo.dispose();

        const postGeo = makeLatheProfile([
            [0, 0], [0.019 * S, 0], [0.018 * S, 0.018 * S], [0.010 * S, 0.028 * S],
            [0.010 * S, L.railH - 0.022 * S], [0.015 * S, L.railH - 0.008 * S], [0.011 * S, L.railH + 0.006 * S], [0, L.railH + 0.010 * S]
        ], 10);
        const postCount = widthSpan >= 1.65 ? 4 : 3;
        const railSpanW = L.boothW - 0.14 * S;
        const railZ = -halfD + L.backThick * 0.5;
        const railBaseY = L.backH + 0.030 * S;
        for (let i = 0; i < postCount; i++) {
            const u = i / (postCount - 1);
            const px = -railSpanW * 0.5 + u * railSpanW;
            const post = markNamedPart(makeMesh(`booth_gallery_post_${i + 1}`, postGeo, matBrass));
            post.position.set(px, railBaseY, railZ);
            animGroup.add(post);
        }
        postGeo.dispose();

        makeStrutBetween('booth_gallery_rail_top', [-railSpanW * 0.5 - 0.02 * S, railBaseY + L.railH - 0.008 * S, railZ], [railSpanW * 0.5 + 0.02 * S, railBaseY + L.railH - 0.008 * S], 0.011 * S, matBrass, { parent: animGroup, embed: 0.005 * S });
        makeStrutBetween('booth_gallery_rail_mid', [-railSpanW * 0.5, railBaseY + L.railH * 0.48, railZ], [railSpanW * 0.5, railBaseY + L.railH * 0.48, railZ], 0.007 * S, matBrass, { parent: animGroup, embed: 0.005 * S });
    }

    // 7. Asymmetric Cafe Accents: Brass Wall Sconce, Plush Throw Pillows & Cafe Plaque
    if (hasSconceAndPillows) {
        // Right-side brass cafe sconce lamp (warm localized focal light)
        const sconceX = -halfW + L.wingThick + 0.055 * S;
        const sconceY = L.backH - (isHighBack ? 0.12 : 0.08) * S;
        const sconceZ = -halfD + L.backThick;

        const rosetteGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.042 * S, 0.014 * S], [0.022 * S, 0.026 * S], [0, 0.028 * S]], 12);
        const rosette = markNamedPart(makeMesh('booth_sconce_rosette', rosetteGeo, matBrass));
        rosette.rotation.x = Math.PI * 0.5;
        rosette.position.set(sconceX, sconceY, sconceZ - 0.006 * S);
        animGroup.add(rosette);
        rosetteGeo.dispose();

        const armPts = [
            [sconceX, sconceY, sconceZ + 0.01 * S],
            [sconceX, sconceY + 0.03 * S, sconceZ + 0.095 * S],
            [sconceX, sconceY + 0.09 * S, sconceZ + 0.145 * S],
            [sconceX, sconceY + 0.125 * S, sconceZ + 0.155 * S]
        ];
        const sconceArm = makeMesh('booth_sconce_arm', makeTaperedTube(armPts, 0.009 * S, 12, 8), matBrass);
        animGroup.add(sconceArm);

        const collarGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.028 * S, 0.026 * S], [0.018 * S, 0.036 * S], [0, 0.036 * S]], 10);
        const collar = makeMesh('booth_sconce_collar', collarGeo, matBrass);
        collar.position.set(sconceX, sconceY + 0.115 * S, sconceZ + 0.155 * S);
        animGroup.add(collar);
        collarGeo.dispose();

        const globe = markNamedPart(makeMesh('booth_sconce_globe', new THREE.SphereGeometry(0.068 * S, 16, 12), matGlass, false));
        globe.position.set(sconceX, sconceY + 0.195 * S, sconceZ + 0.155 * S);
        animGroup.add(globe);

        const bulb = makeMesh('booth_sconce_bulb', new THREE.SphereGeometry(0.026 * S, 10, 8), matGlow, false);
        bulb.position.set(sconceX, sconceY + 0.188 * S, sconceZ + 0.155 * S);
        animGroup.add(bulb);

        // Left-corner plush asymmetric throw pillows
        const p1Tilt = (rand() - 0.5) * 0.06;
        const pillow1 = markNamedPart(makeMesh(
            'booth_throw_pillow_l',
            makeRoundedBox(0.32 * S, 0.30 * S, 0.12 * S, 0.048 * S, 3, 2.15),
            matPillowMain
        ));
        pillow1.position.set(halfW - L.wingThick - 0.21 * S, L.seatY + 0.135 * S, backCushionZ + 0.135 * S);
        pillow1.rotation.set(-0.24, -0.34 + p1Tilt, -0.10);
        animGroup.add(pillow1);

        const pillow2 = markNamedPart(makeMesh(
            'booth_throw_pillow_accent',
            makeRoundedBox(0.24 * S, 0.18 * S, 0.10 * S, 0.042 * S, 2, 2.15),
            matPillowSub
        ));
        pillow2.position.set(halfW - L.wingThick - 0.35 * S, L.seatY + 0.085 * S, backCushionZ + 0.215 * S);
        pillow2.rotation.set(-0.30, -0.18, 0.08);
        animGroup.add(pillow2);

        // Upper-left brass cafe booth number plaque + crisp canvas decal
        const plaqueW = 0.19 * S;
        const plaqueH = 0.092 * S;
        const plaqueFrame = markNamedPart(makeMesh(
            'booth_number_plaque',
            bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.016 * S, 0.005 * S, 2, 2.5)),
            matBrass
        ));
        mountOnBounds(plaqueFrame, backFrame, '+z', -0.004 * S, [halfW - L.wingThick - 0.18 * S, (L.backH - L.plinthH) * 0.5 - 0.10 * S, 0], animGroup);
        mountSurfaceDecal('booth_plaque_decal', plaqueFrame, matPlaqueDecal, [plaqueW * 0.88, plaqueH * 0.80], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    // 8. Ergonomic Seating Sockets & Analytical Physics Colliders
    const seatSpreadX = Math.min(0.42, (widthSpan - 0.45) * 0.32) * S;
    addSocket('seat_point', animGroup, [0, L.seatY, 0.08 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('seat_point_1', animGroup, [seatSpreadX, L.seatY, 0.08 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('seat_point_2', animGroup, [-seatSpreadX, L.seatY, 0.08 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('top_stack', animGroup, [0, L.backH + 0.034 * S, -halfD + L.backThick * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_booth_seat',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.seatY * 0.5, 0.04 * S],
        halfExtents: [halfW, L.seatY * 0.5, halfD * 0.92],
        layer: 'prop'
    });
    addCollider({
        name: 'col_booth_backrest',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.backH + (isHighBack ? L.railH : 0)) * 0.5, -halfD + 0.12 * S],
        halfExtents: [halfW, (L.backH + (isHighBack ? L.railH : 0)) * 0.5, 0.13 * S],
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