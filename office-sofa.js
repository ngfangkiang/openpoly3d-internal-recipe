// Asset: office_sofa | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Modern open-plan office lounge sofa with ergonomic cushions, rear acoustic walnut slats,
// optional cantilevered laptop tablet with USB-C power hub, and asymmetric throw accents.

export const meta = {
    id: 'office_sofa',
    name: 'Modern Office Lounge Sofa',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_lounge', 'office_waiting', 'charging_dock'],
    sceneTags: ['sofa', 'couch', 'office', 'lounge', 'seating', 'furniture', 'modern', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'slate_charcoal', options: ['slate_charcoal', 'cognac_leather', 'nordic_sage', 'executive_navy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.90, min: 1.50, max: 2.30, step: 0.20 },
        hasSideTable: { type: 'boolean', group: 'structure', default: true },
        hasThrowPillows: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Executive Charcoal 3-Seater', values: { colorway: 'slate_charcoal', accentColor: '', widthSpan: 1.90, hasSideTable: true, hasThrowPillows: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Sage Loveseat', values: { colorway: 'nordic_sage', accentColor: '', widthSpan: 1.50, hasSideTable: false, hasThrowPillows: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Cognac Lounge', values: { colorway: 'cognac_leather', accentColor: '', widthSpan: 2.30, hasSideTable: true, hasThrowPillows: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'After-Hours Navy Lounge', values: { colorway: 'executive_navy', accentColor: '#00E5FF', widthSpan: 1.90, hasSideTable: true, hasThrowPillows: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Cozy Cognac 2-Seater', values: { colorway: 'cognac_leather', accentColor: '#FF9E2C', widthSpan: 1.70, hasSideTable: false, hasThrowPillows: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['office_coffee_table', 'office_lounge_armchair', 'office_floor_lamp', 'office_media_credenza'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['slate_charcoal', 'cognac_leather', 'nordic_sage', 'executive_navy'], 'slate_charcoal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.50, 2.30, 1.90);
    const hasSideTable = options.hasSideTable !== undefined ? Boolean(options.hasSideTable) : true;
    const hasThrowPillows = options.hasThrowPillows !== undefined ? Boolean(options.hasThrowPillows) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasSideTable, hasThrowPillows, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        slate_charcoal: { fabric: '#4A515C', piping: '#353B44', pillow: '#D48C46', blanket: '#C7CFD9', wood: '#8C5E38', metal: '#2E343D', brass: '#D4A24C', mug: '#F2ECE1', glow: '#FF9E2C', leather: false },
        cognac_leather: { fabric: '#9E5832', piping: '#6F3A1E', pillow: '#394D59', blanket: '#E8DFD1', wood: '#5E3B22', metal: '#272B33', brass: '#D8AA54', mug: '#EAE4DA', glow: '#FFB347', leather: true },
        nordic_sage: { fabric: '#6D8575', piping: '#4F6456', pillow: '#E0B46A', blanket: '#F0EBE1', wood: '#C9A477', metal: '#464E59', brass: '#C8B07A', mug: '#FFF8EC', glow: '#FFE08A', leather: false },
        executive_navy: { fabric: '#2D415E', piping: '#1E2C42', pillow: '#C95A4B', blanket: '#CBD4DF', wood: '#744B2A', metal: '#252A33', brass: '#C4CDD8', mug: '#EFF3F8', glow: '#00E5FF', leather: false }
    };
    const pal = PALETTES[colorway] || PALETTES.slate_charcoal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const cushionCount = widthSpan >= 1.85 ? 3 : 2;
    const L = strictLayout({
        S,
        sofaW: widthSpan * S,
        sofaD: 0.88 * S,
        legH: 0.18 * S,
        frameThick: 0.032 * S,
        plinthH: 0.095 * S,
        seatDeckY: 0.275 * S,
        seatThick: 0.175 * S,
        seatTopY: 0.45 * S,
        armW: 0.155 * S,
        armH: 0.455 * S,
        backShellThick: 0.125 * S,
        backH: 0.615 * S,
        cushionCount,
        cushionGap: 0.010 * S,
        backCushionH: 0.36 * S,
        backCushionD: 0.165 * S,
        tableW: 0.34 * S,
        tableD: 0.42 * S,
        tableThick: 0.026 * S,
        smooth: roleProfile.smoothness || 2.35
    });

    const innerSpan = L.sofaW - L.armW * 2;
    const seatDepth = L.sofaD - L.backShellThick - 0.02 * S;
    const cushionW = (innerSpan - L.cushionGap * (L.cushionCount + 1)) / L.cushionCount;

    const matUpholstery = makeMat('mat_sofa_upholstery', 'primary_surface', {
        color: pal.fabric,
        roughness: pal.leather ? 0.64 : 0.86,
        metalness: 0.02,
        microTexture: true,
        microKind: pal.leather ? 'leather' : 'cloth_fold',
        normalScale: 0.75,
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matPiping = makeMat('mat_sofa_piping', 'secondary_trim', {
        color: pal.piping,
        roughness: pal.leather ? 0.58 : 0.78,
        metalness: 0.03,
        microTexture: true,
        microKind: pal.leather ? 'leather' : 'cloth_fold'
    });
    const matPillow = makeMat('mat_sofa_pillow', 'cloth_accent', {
        color: pal.pillow,
        roughness: 0.88,
        metalness: 0.01,
        microTexture: true,
        microKind: 'cloth_fold',
        normalScale: 0.85
    });
    const matBlanket = makeMat('mat_sofa_blanket', 'cloth_accent', {
        color: pal.blanket,
        roughness: 0.90,
        metalness: 0.01,
        microTexture: true,
        microKind: 'cloth_fold',
        normalScale: 0.90
    });
    const matWood = makeMat('mat_sofa_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.70,
        metalness: 0.02,
        microTexture: true,
        microKind: 'wood'
    });
    const matMetal = makeMat('mat_sofa_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_sofa_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matCeramic = makeMat('mat_sofa_ceramic', 'secondary_trim', {
        color: pal.mug,
        roughness: 0.14,
        metalness: 0.06
    });
    const matGlow = makeMat('mat_sofa_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matHubDecal = makeCanvasDecal('mat_sofa_power_hub', (ctx, w, h) => {
        ctx.fillStyle = '#1D222A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#4B5564';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        // AC socket graphic
        ctx.fillStyle = '#0F1318';
        ctx.fillRect(28, 42, 74, 74);
        ctx.fillStyle = '#9AA6B8';
        ctx.fillRect(46, 58, 10, 26);
        ctx.fillRect(74, 58, 10, 26);
        ctx.beginPath();
        ctx.arc(65, 98, 7, 0, Math.PI * 2);
        ctx.fill();
        // Dual USB-C slots
        ctx.fillStyle = '#0F1318';
        for (const uy of [48, 86]) {
            ctx.beginPath();
            ctx.roundRect(126, uy, 44, 18, 9);
            ctx.fill();
            ctx.strokeStyle = '#7E8A9B';
            ctx.lineWidth = 3;
            ctx.stroke();
        }
        ctx.fillStyle = '#D5DEE8';
        ctx.font = 'bold 20px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('USB-C 65W', w * 0.5, h - 24, w - 32);
    }, { width: 256, height: 160, roughness: 0.34, metalness: 0.20, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.slate_charcoal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sofa_upholstery) {
            matByName.mat_sofa_upholstery.color.set(p.fabric);
            setBasePbr(matByName.mat_sofa_upholstery, { roughness: p.leather ? 0.64 : 0.86 });
        }
        if (matByName.mat_sofa_piping) {
            matByName.mat_sofa_piping.color.set(p.piping);
            setBasePbr(matByName.mat_sofa_piping, { roughness: p.leather ? 0.58 : 0.78 });
        }
        if (matByName.mat_sofa_pillow) matByName.mat_sofa_pillow.color.set(p.pillow);
        if (matByName.mat_sofa_blanket) matByName.mat_sofa_blanket.color.set(p.blanket);
        if (matByName.mat_sofa_wood) matByName.mat_sofa_wood.color.set(p.wood);
        if (matByName.mat_sofa_metal) matByName.mat_sofa_metal.color.set(p.metal);
        if (matByName.mat_sofa_brass) matByName.mat_sofa_brass.color.set(p.brass);
        if (matByName.mat_sofa_ceramic) matByName.mat_sofa_ceramic.color.set(p.mug);
        if (matByName.mat_sofa_glow) {
            matByName.mat_sofa_glow.color.set(g);
            setDayEmissive(matByName.mat_sofa_glow, g, 0.18);
            setNightEmissive(matByName.mat_sofa_glow, g, 1.45);
        }
    });

    // 1. Continuous Steel Sub-Frame & Turned Splayed Legs (Zero Orphaned Legs)
    const frameY = L.legH - L.frameThick * 0.5 + 0.012 * S;
    const frameW = L.sofaW - 0.14 * S;
    const frameD = L.sofaD - 0.16 * S;
    const railFront = markNamedPart(makeMesh('sofa_frame_rail_front', makeRoundedBox(frameW, L.frameThick, 0.036 * S, 0.008 * S, 1, 2.5), matMetal));
    railFront.position.set(0, frameY, frameD * 0.5);
    const railBack = makeMesh('sofa_frame_rail_back', makeRoundedBox(frameW, L.frameThick, 0.036 * S, 0.008 * S, 1, 2.5), matMetal);
    railBack.position.set(0, frameY, -frameD * 0.5);
    animGroup.add(railFront, railBack);

    const crossXs = widthSpan >= 2.10 ? [-frameW * 0.46, 0, frameW * 0.46] : [-frameW * 0.46, frameW * 0.46];
    for (const [idx, cx] of crossXs.entries()) {
        makeStrutBetween(
            `sofa_frame_cross_${idx}`,
            [cx, frameY, -frameD * 0.5],
            [cx, frameY, frameD * 0.5],
            0.015 * S,
            matMetal,
            { parent: animGroup, embed: 0.012 * S }
        );
    }

    const rLegBot = 0.014 * S;
    const rLegTop = 0.025 * S;
    const legGeo = makeLatheProfile([[0, 0], [rLegBot, 0], [rLegBot * 1.12, 0.045 * S], [rLegTop, L.legH + 0.022 * S], [0, L.legH + 0.022 * S]], 12);
    const ferruleGeo = makeLatheProfile([[0, 0], [rLegBot * 1.08, 0], [rLegBot * 1.24, 0.048 * S], [0, 0.048 * S]], 12);
    const legOffX = frameW * 0.46;
    const legOffZ = frameD * 0.46;

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const leg = markNamedPart(makeMesh(`sofa_leg_${tag}`, legGeo, matMetal));
            leg.position.set(sx * legOffX, 0, sz * legOffZ);
            leg.rotation.set(sz * 0.09, 0, -sx * 0.09);
            const ferrule = makeMesh(`sofa_ferrule_${tag}`, ferruleGeo, matBrass);
            ferrule.position.set(sx * legOffX, 0, sz * legOffZ);
            ferrule.rotation.set(sz * 0.09, 0, -sx * 0.09);
            animGroup.add(leg, ferrule);
        }
    }
    if (widthSpan >= 2.10) {
        const centerLeg = markNamedPart(makeMesh('sofa_leg_center', legGeo, matMetal));
        centerLeg.position.set(0, 0, 0);
        const centerFerrule = makeMesh('sofa_ferrule_center', ferruleGeo, matBrass);
        centerFerrule.position.set(0, 0, 0);
        animGroup.add(centerLeg, centerFerrule);
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    // 2. Warm Walnut Plinth & Recessed Under-Chassis Ambient Cove Strip
    const plinthY = L.legH + L.plinthH * 0.5;
    const plinth = markNamedPart(makeMesh('sofa_wood_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.sofaW - 0.02 * S, L.plinthH, L.sofaD - 0.02 * S, 0.018 * S, 2, L.smooth)), matWood));
    plinth.position.set(0, plinthY, 0);
    const coveStrip = markNamedPart(makeMesh('sofa_ambient_cove_led', makeRoundedBox(L.sofaW - 0.36 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.5), matGlow, false));
    coveStrip.position.set(0, L.legH + 0.006 * S, L.sofaD * 0.5 - 0.075 * S);
    animGroup.add(plinth, coveStrip);

    // 3. Sculpted Armrests, Piping Welts & Structural Backrest Shell
    const armY = L.legH + L.plinthH * 0.5 + L.armH * 0.5 - 0.02 * S;
    const armGeo = makeRoundedBox(L.armW, L.armH, L.sofaD - 0.015 * S, 0.044 * S, 3, 2.25);
    const armBolsterGeo = makeRoundedBox(L.armW * 0.88, 0.055 * S, L.sofaD - 0.09 * S, 0.024 * S, 2, 2.2);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ax = sgn * (L.sofaW * 0.5 - L.armW * 0.5);
        const arm = markNamedPart(makeMesh(`sofa_armrest_${tag}`, armGeo, matUpholstery));
        arm.position.set(ax, armY, 0);
        const bolster = makeMesh(`sofa_arm_bolster_${tag}`, armBolsterGeo, matPiping);
        bolster.position.set(ax, armY + L.armH * 0.5 - 0.012 * S, 0.01 * S);
        const weltPts = [
            [ax - sgn * L.armW * 0.42, armY - L.armH * 0.42, L.sofaD * 0.5 - 0.012 * S],
            [ax - sgn * L.armW * 0.42, armY + L.armH * 0.42, L.sofaD * 0.5 - 0.012 * S],
            [ax + sgn * L.armW * 0.42, armY + L.armH * 0.42, L.sofaD * 0.5 - 0.012 * S],
            [ax + sgn * L.armW * 0.42, armY - L.armH * 0.42, L.sofaD * 0.5 - 0.012 * S]
        ];
        const welt = makeMesh(`sofa_arm_welt_${tag}`, makeTaperedTube(weltPts, 0.008 * S, 18, 6), matPiping);
        animGroup.add(arm, bolster, welt);
    }
    armGeo.dispose();
    armBolsterGeo.dispose();

    const backY = L.legH + L.plinthH * 0.5 + L.backH * 0.5 - 0.02 * S;
    const backZ = -L.sofaD * 0.5 + L.backShellThick * 0.5 + 0.008 * S;
    const backShell = markNamedPart(makeMesh('sofa_backrest_shell', makeRoundedBox(innerSpan + 0.04 * S, L.backH, L.backShellThick, 0.036 * S, 3, 2.3), matUpholstery));
    backShell.position.set(0, backY, backZ);
    animGroup.add(backShell);

    // 4. Back-3/4 Architectural Walnut Acoustic Slat Panel (Open-Plan Office Centerpiece)
    const rearPanelW = innerSpan - 0.04 * S;
    const rearPanelH = L.backH - 0.08 * S;
    const rearFrame = markNamedPart(makeMesh('sofa_rear_acoustic_frame', makeRecessedPanel(rearPanelW, rearPanelH, 0.036 * S, 0.028 * S, 0.020 * S, 0.006 * S), matWood));
    rearFrame.rotation.y = Math.PI;
    rearFrame.position.set(0, backY + 0.01 * S, -L.sofaD * 0.5 + 0.002 * S);
    animGroup.add(rearFrame);

    const slatCount = Math.max(7, Math.round(widthSpan * 5));
    const slatSpan = rearPanelW - 0.10 * S;
    const slatGeo = makeRoundedBox(0.028 * S, rearPanelH - 0.075 * S, 0.014 * S, 0.004 * S, 1, 2.5);
    for (let i = 0; i < slatCount; i++) {
        const u = slatCount > 1 ? (i / (slatCount - 1)) - 0.5 : 0;
        const slat = makeMesh(`sofa_rear_slat_${i}`, slatGeo, matWood);
        slat.position.set(u * slatSpan, backY + 0.01 * S, -L.sofaD * 0.5 - 0.006 * S);
        animGroup.add(slat);
    }
    slatGeo.dispose();

    const rearTrimBar = makeMesh('sofa_rear_metal_bar', bakeConvexEdgeHighlight(makeRoundedBox(rearPanelW - 0.06 * S, 0.020 * S, 0.016 * S, 0.005 * S, 1, 2.6)), matMetal);
    rearTrimBar.position.set(0, backY + rearPanelH * 0.34, -L.sofaD * 0.5 - 0.012 * S);
    const rearCableGrommet = makeMesh('sofa_rear_cable_grommet', makeRoundedBox(0.11 * S, 0.042 * S, 0.018 * S, 0.008 * S, 1, 2.5), matMetal);
    rearCableGrommet.position.set(-rearPanelW * 0.30, L.legH + L.plinthH * 0.55, -L.sofaD * 0.5 - 0.004 * S);
    animGroup.add(rearTrimBar, rearCableGrommet);

    // 5. Ergonomic Multi-Seat & Tufted Back Cushions
    const seatY = L.seatDeckY + L.seatThick * 0.5;
    const seatZ = (L.backShellThick * 0.5) + 0.012 * S;
    const seatGeo = makeRoundedBox(cushionW, L.seatThick, seatDepth, 0.056 * S, 3, 2.15);
    const backCushGeo = makeRoundedBox(cushionW * 0.98, L.backCushionH, L.backCushionD, 0.054 * S, 3, 2.15);
    const rButton = 0.013 * S;
    const btnGeo = makeLatheProfile([[0, 0], [rButton, 0.002 * S], [rButton * 0.85, 0.009 * S], [0, 0.011 * S]], 10);

    for (let i = 0; i < L.cushionCount; i++) {
        const cx = -innerSpan * 0.5 + L.cushionGap + cushionW * 0.5 + i * (cushionW + L.cushionGap);
        const seatCush = markNamedPart(makeMesh(`sofa_seat_cushion_${i + 1}`, seatGeo, matUpholstery));
        seatCush.position.set(cx, seatY, seatZ);
        animGroup.add(seatCush);

        const backCush = markNamedPart(makeMesh(`sofa_back_cushion_${i + 1}`, backCushGeo, matUpholstery));
        backCush.position.set(cx, L.seatTopY + L.backCushionH * 0.44, backZ + L.backShellThick * 0.5 + L.backCushionD * 0.42);
        backCush.rotation.x = -0.14;
        animGroup.add(backCush);

        for (const bSgn of [-1, 1]) {
            const tuft = makeMesh(`sofa_tuft_btn_${i + 1}_${bSgn > 0 ? 'l' : 'r'}`, btnGeo, matPiping);
            tuft.position.set(cx + bSgn * cushionW * 0.22, L.seatTopY + L.backCushionH * 0.46, backZ + L.backShellThick * 0.5 + L.backCushionD * 0.88);
            tuft.rotation.x = Math.PI * 0.5 - 0.14;
            animGroup.add(tuft);
        }

        addSocket(`seat_point_${i + 1}`, animGroup, [cx, L.seatTopY, seatZ + 0.04 * S], [0, 0, 0], { accepts: ['character_rider'] });
    }
    seatGeo.dispose();
    backCushGeo.dispose();
    btnGeo.dispose();

    // 6. Optional Cantilevered Laptop Side Tablet + USB-C Power Hub + Ceramic Mug
    const sideTableParts = [];
    if (hasSideTable) {
        const sideX = -L.sofaW * 0.5;
        const tabletX = sideX - L.tableW * 0.42;
        const tabletY = L.seatTopY + 0.19 * S;
        const tabletZ = 0.08 * S;

        const mountPlate = makeMesh('sofa_tablet_mount_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.12 * S, 0.16 * S, 0.006 * S, 1, 2.5)), matMetal);
        mountPlate.position.set(sideX + 0.004 * S, L.legH + L.plinthH * 0.55, tabletZ);
        animGroup.add(mountPlate);

        makeStrutBetween('sofa_tablet_arm_lower', [sideX + 0.008 * S, L.legH + L.plinthH * 0.55, tabletZ], [tabletX, L.legH + L.plinthH * 0.55, tabletZ], 0.016 * S, matMetal, { parent: animGroup, embed: 0.012 * S });
        makeStrutBetween('sofa_tablet_arm_post', [tabletX, L.legH + L.plinthH * 0.55, tabletZ], [tabletX, tabletY - 0.010 * S, tabletZ], 0.016 * S, matMetal, { parent: animGroup, embed: 0.012 * S });

        const tabletTop = markNamedPart(makeMesh('sofa_side_tablet', bakeConvexEdgeHighlight(makeRoundedBox(L.tableW, L.tableThick, L.tableD, 0.012 * S, 2, 2.5)), matWood));
        tabletTop.position.set(tabletX, tabletY, tabletZ);
        animGroup.add(tabletTop);
        sideTableParts.push(tabletTop);

        // Recessed USB-C Power Hub mounted cleanly on front-right plinth apron
        const hubBox = markNamedPart(makeMesh('sofa_power_hub', makeRoundedBox(0.12 * S, 0.068 * S, 0.022 * S, 0.006 * S, 1, 2.5), matMetal));
        hubBox.position.set(sideX + L.armW * 0.5, L.legH + L.plinthH * 0.52, L.sofaD * 0.5 - 0.006 * S);
        animGroup.add(hubBox);
        mountSurfaceDecal('sofa_power_hub_face', hubBox, matHubDecal, [0.102 * S, 0.054 * S], { face: '+z', surfaceOffset: 0.0045 });

        const hubLed = makeMesh('sofa_power_hub_led', makeRoundedBox(0.022 * S, 0.007 * S, 0.008 * S, 0.002 * S, 1, 2.5), matGlow, false);
        hubLed.position.set(sideX + L.armW * 0.5 + 0.036 * S, L.legH + L.plinthH * 0.52 + 0.022 * S, L.sofaD * 0.5 + 0.007 * S);
        animGroup.add(hubLed);

        // Ceramic Office Coffee Mug + Coaster on Tablet
        const mugX = tabletX - 0.03 * S;
        const mugZ = tabletZ - 0.06 * S;
        const rCoaster = 0.048 * S;
        const coasterGeo = makeLatheProfile([[0, 0], [rCoaster, 0], [rCoaster, 0.006 * S], [0, 0.006 * S]], 14);
        const coaster = makeMesh('sofa_mug_coaster', coasterGeo, matPiping);
        coaster.position.set(mugX, tabletY + L.tableThick * 0.5 - 0.001 * S, mugZ);

        const rMug = 0.036 * S;
        const mugH = 0.088 * S;
        const mugGeo = makeLatheProfile([
            [0, 0], [rMug * 0.88, 0], [rMug, 0.012 * S], [rMug, mugH],
            [rMug * 0.82, mugH], [rMug * 0.82, 0.016 * S], [0, 0.016 * S]
        ], 16);
        const mug = markNamedPart(makeMesh('sofa_coffee_mug', mugGeo, matCeramic));
        mug.position.set(mugX, tabletY + L.tableThick * 0.5 + 0.004 * S, mugZ);
        const mugHandle = makeMesh('sofa_mug_handle', makeTaperedTube([
            [rMug * 0.86, mugH * 0.72, 0],
            [rMug * 1.48, mugH * 0.66, 0],
            [rMug * 1.46, mugH * 0.30, 0],
            [rMug * 0.86, mugH * 0.24, 0]
        ], 0.0065 * S, 12, 6), matCeramic);
        mugHandle.position.copy(mug.position);
        mugHandle.rotation.y = 0.45 + (rand() - 0.5) * 0.35;
        animGroup.add(coaster, mug, mugHandle);
        coasterGeo.dispose();
        mugGeo.dispose();

        addSocket('cup_slot', animGroup, [tabletX + 0.04 * S, tabletY + L.tableThick * 0.5, tabletZ + 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }

    // 7. Optional Asymmetric Accent Throw Pillows & Draped Wool Blanket
    if (hasThrowPillows) {
        const pillowGeo = makeRoundedBox(0.34 * S, 0.31 * S, 0.12 * S, 0.055 * S, 3, 2.05);
        const pillowL = markNamedPart(makeMesh('sofa_throw_pillow_l', pillowGeo, matPillow));
        pillowL.position.set(innerSpan * 0.5 - 0.16 * S, L.seatTopY + 0.14 * S, backZ + L.backShellThick * 0.5 + L.backCushionD + 0.03 * S);
        pillowL.rotation.set(-0.22, -0.42 + (rand() - 0.5) * 0.08, 0.10);

        const pillowR = markNamedPart(makeMesh('sofa_throw_pillow_r', pillowGeo, matPillow));
        pillowR.position.set(-innerSpan * 0.5 + 0.17 * S, L.seatTopY + 0.135 * S, backZ + L.backShellThick * 0.5 + L.backCushionD + 0.04 * S);
        pillowR.rotation.set(-0.18, 0.36 + (rand() - 0.5) * 0.08, -0.14);
        animGroup.add(pillowL, pillowR);
        pillowGeo.dispose();

        // Draped wool throw blanket over the left (+X) armrest for organic asymmetry
        const leftArmX = L.sofaW * 0.5 - L.armW * 0.5;
        const armTopY = armY + L.armH * 0.5 + 0.016 * S;
        const blanketPts = [
            [leftArmX - L.armW * 0.56, L.seatTopY + 0.015 * S, 0.06 * S],
            [leftArmX - L.armW * 0.42, armTopY - 0.01 * S, 0.05 * S],
            [leftArmX, armTopY + 0.012 * S, 0.06 * S],
            [leftArmX + L.armW * 0.50, armTopY - 0.02 * S, 0.07 * S],
            [leftArmX + L.armW * 0.56, armY - 0.04 * S, 0.08 * S]
        ];
        const blanket = markNamedPart(makeMesh('sofa_throw_blanket', makeTaperedTube(blanketPts, 0.024 * S, 20, 8, { profile: 'strap', aspect: 0.22, normalHint: [0, 0, 1] }), matBlanket));
        blanket.scale.set(1, 1, 6.2);
        animGroup.add(blanket);
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.seatTopY, seatZ + 0.04 * S], [0, 0, 0], { accepts: ['character_rider'] });

    addCollider({
        name: 'col_sofa_seat_base',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.seatTopY * 0.5, 0],
        halfExtents: [L.sofaW * 0.5, L.seatTopY * 0.5, L.sofaD * 0.5],
        layer: 'prop'
    });
    addCollider({
        name: 'col_sofa_backrest',
        type: 'box',
        parentNode: animGroup,
        center: [0, backY, backZ + 0.04 * S],
        halfExtents: [L.sofaW * 0.5, L.backH * 0.5, (L.backShellThick + L.backCushionD) * 0.5],
        layer: 'prop'
    });
    if (hasSideTable && sideTableParts.length > 0) {
        addAutoCollider(sideTableParts, { name: 'col_sofa_side_table', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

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