// Asset: velvet_vip_booth | Pack: interior | OpenPoly3D V1.0 Recipe
// Art Deco tufted velvet VIP banquette booth with under-seat service drawer, brass sconce halo, and optional marble cocktail table.
// Ergonomic seating (seatH=0.46m, tableH=0.72m), prismatic slide drawer, rear wainscoting, and localized warm lounge night lighting.

export const meta = {
    id: 'velvet_vip_booth',
    name: 'Velvet VIP Booth',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_booth', 'openable_drawer', 'surface_placement', 'vip_lounge'],
    sceneTags: ['booth', 'sofa', 'velvet', 'vip', 'lounge', 'furniture', 'interior', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_brass', options: ['crimson_brass', 'emerald_deco', 'midnight_sapphire'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 2.10, min: 1.70, max: 2.50, step: 0.20 },
        hasVipTable: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Velvet VIP', values: { colorway: 'crimson_brass', accentColor: '', widthSpan: 2.10, hasVipTable: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Emerald Banquette', values: { colorway: 'emerald_deco', accentColor: '', widthSpan: 1.70, hasVipTable: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Sapphire Suite', values: { colorway: 'midnight_sapphire', accentColor: '', widthSpan: 2.50, hasVipTable: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'After-Hours Lounge', values: { colorway: 'crimson_brass', accentColor: '#FF9E2C', widthSpan: 2.30, hasVipTable: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Front Emerald Sofa', values: { colorway: 'emerald_deco', accentColor: '#FFD166', widthSpan: 1.90, hasVipTable: false, openAmount: 0.2, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['brass_cocktail_table', 'velvet_rope_stanchion', 'art_deco_bar_stool', 'lounge_champagne_cart'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_brass', 'emerald_deco', 'midnight_sapphire'], 'crimson_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.70, 2.50, 2.10);
    const hasVipTable = options.hasVipTable !== undefined ? Boolean(options.hasVipTable) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasVipTable, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_brass: { velvet: '#7E1E2E', pillow: '#A82D42', wood: '#3D261B', marble: '#EFE8DC', brass: '#D4A24C', iron: '#2C2F36', glow: '#FF9E2C', bottle: '#1E4A2E' },
        emerald_deco: { velvet: '#195B47', pillow: '#267A60', wood: '#332319', marble: '#F3EEE4', brass: '#D6A856', iron: '#2A2E33', glow: '#FFD166', bottle: '#244D2B' },
        midnight_sapphire: { velvet: '#1E3668', pillow: '#2E4F91', wood: '#282530', marble: '#E4E8F0', brass: '#C9B27C', iron: '#242730', glow: '#7FD8FF', bottle: '#1A3E36' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        boothW: widthSpan * S,
        boothD: 0.86 * S,
        footH: 0.06 * S,
        plinthH: 0.28 * S,
        plinthTopY: 0.34 * S,
        seatH: 0.46 * S,
        seatThick: 0.13 * S,
        backH: 1.18 * S,
        backThick: 0.14 * S,
        armH: 0.68 * S,
        wingThick: 0.16 * S,
        wingLen: 0.66 * S,
        backZ: -0.43 * S,
        frontZ: 0.35 * S,
        drawerW: 0.56 * S,
        drawerH: 0.18 * S,
        drawerD: 0.44 * S,
        drawerStroke: 0.22 * S,
        tableZ: 0.94 * S,
        tableH: 0.72 * S,
        tableW: Math.max(0.86, widthSpan * 0.52) * S,
        tableD: 0.50 * S,
        tableTopThick: 0.042 * S,
        smooth: roleProfile.smoothness || 2.35
    });

    const matVelvet = makeMat('mat_velvet_main', 'primary_surface', {
        color: pal.velvet, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matPillow = makeMat('mat_velvet_pillow', 'cloth_accent', {
        color: pal.pillow, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matWood = makeMat('mat_booth_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.68, metalness: 0.04
    });
    const matMarble = makeMat('mat_vip_marble', 'stone_mineral', {
        color: pal.marble, roughness: 0.34, metalness: 0.04
    });
    const matBrass = makeMat('mat_vip_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_vip_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82
    });
    const matBottle = makeMat('mat_champagne_bottle', 'secondary_trim', {
        color: pal.bottle, roughness: 0.16, metalness: 0.10
    });
    const matGlass = makeMat('mat_vip_glass', 'glass_clear', {
        color: '#E2F4FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_vip_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_vip_crest_decal', (ctx, w, h) => {
        ctx.fillStyle = '#241812';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E6B964';
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.02;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.34, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#F6D382';
        ctx.font = `bold ${Math.round(w * 0.28)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('VIP', w * 0.5, h * 0.52, w * 0.62);
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.38 });

    const matReserveDecal = makeCanvasDecal('mat_vip_reserve_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1E1512';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E6B964';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#F7D78C';
        ctx.font = 'bold 54px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RESERVED', w * 0.5, h * 0.42, w * 0.80);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.fillText('VIP LOUNGE', w * 0.5, h * 0.72, w * 0.76);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.28 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_velvet_main) matByName.mat_velvet_main.color.set(p.velvet);
        if (matByName.mat_velvet_pillow) matByName.mat_velvet_pillow.color.set(p.pillow);
        if (matByName.mat_booth_wood) matByName.mat_booth_wood.color.set(p.wood);
        if (matByName.mat_vip_marble) matByName.mat_vip_marble.color.set(p.marble);
        if (matByName.mat_vip_brass) matByName.mat_vip_brass.color.set(p.brass);
        if (matByName.mat_vip_glow) {
            matByName.mat_vip_glow.color.set(g);
            setDayEmissive(matByName.mat_vip_glow, g, 0.22);
            setNightEmissive(matByName.mat_vip_glow, g, 1.55);
        }
    });

    const boothGroup = markNamedPart(new THREE.Group());
    boothGroup.name = 'vip_booth_structure';
    animGroup.add(boothGroup);

    // 1. Turned brass-capped feet grounded at y = 0
    const footGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.026 * S, 0.022 * S],
        [0.036 * S, L.footH + 0.015 * S], [0, L.footH + 0.015 * S]
    ], 10);
    const footCollarGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.028 * S, 0.026 * S], [0, 0.026 * S]
    ], 10);
    const footXs = [-L.boothW * 0.5 + 0.12 * S, 0, L.boothW * 0.5 - 0.12 * S];
    const footZs = [L.backZ + 0.10 * S, L.frontZ - 0.10 * S];
    for (const [ix, fx] of footXs.entries()) {
        for (const [iz, fz] of footZs.entries()) {
            const foot = makeMesh(`booth_foot_${ix}_${iz}`, footGeo, matWood);
            foot.position.set(fx, 0, fz);
            const cap = makeMesh(`booth_foot_cap_${ix}_${iz}`, footCollarGeo, matBrass);
            cap.position.set(fx, 0, fz);
            boothGroup.add(foot, cap);
        }
    }
    footGeo.dispose();
    footCollarGeo.dispose();

    // 2. Plinth carcass with true recessed center bay for the under-seat VIP service drawer
    const plinthCenterY = L.footH + L.plinthH * 0.5;
    const bayHalfW = L.drawerW * 0.5 + 0.018 * S;
    const sideBlockW = L.boothW * 0.5 - bayHalfW;
    const plinthD = L.frontZ - L.backZ;
    const plinthCenterZ = (L.frontZ + L.backZ) * 0.5;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sidePlinth = markNamedPart(makeMesh(
            `booth_plinth_${tag}`,
            makeRoundedBox(sideBlockW, L.plinthH, plinthD, 0.014 * S, 2, L.smooth),
            matWood
        ));
        sidePlinth.position.set(sgn * (bayHalfW + sideBlockW * 0.5), plinthCenterY, plinthCenterZ);
        boothGroup.add(sidePlinth);

        const kickStrip = makeMesh(
            `booth_kickplate_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(sideBlockW - 0.03 * S, 0.042 * S, 0.016 * S, 0.005 * S, 1, 2.5)),
            matBrass
        );
        kickStrip.position.set(sgn * (bayHalfW + sideBlockW * 0.5), L.footH + 0.028 * S, L.frontZ + 0.006 * S);
        boothGroup.add(kickStrip);
    }

    const rearBayD = Math.max(0.14 * S, plinthD - L.drawerD - 0.04 * S);
    const rearPlinthBlock = makeMesh(
        'booth_plinth_center_back',
        makeRoundedBox(bayHalfW * 2 + 0.02 * S, L.plinthH, rearBayD, 0.010 * S, 1, 2.5),
        matWood
    );
    rearPlinthBlock.position.set(0, plinthCenterY, L.backZ + rearBayD * 0.5);
    const bottomDrawerShelf = makeMesh(
        'booth_drawer_bay_floor',
        makeRoundedBox(bayHalfW * 2 + 0.02 * S, 0.032 * S, plinthD - 0.02 * S, 0.006 * S, 1, 2.5),
        matWood
    );
    bottomDrawerShelf.position.set(0, L.footH + 0.016 * S, plinthCenterZ);
    const seatDeckPlate = markNamedPart(makeMesh(
        'booth_seat_deck',
        makeRoundedBox(L.boothW + 0.01 * S, 0.046 * S, plinthD + 0.02 * S, 0.012 * S, 2, L.smooth),
        matWood
    ));
    seatDeckPlate.position.set(0, L.plinthTopY - 0.014 * S, plinthCenterZ + 0.005 * S);
    boothGroup.add(rearPlinthBlock, bottomDrawerShelf, seatDeckPlate);

    // Subtle localized night-mode cove glow strip tucked under the seat deck lip
    const coveStrip = makeMesh(
        'booth_cove_led_strip',
        makeRoundedBox(L.boothW - 0.24 * S, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.4),
        matGlow,
        false
    );
    coveStrip.position.set(0, L.footH + 0.008 * S, L.frontZ - 0.03 * S);
    boothGroup.add(coveStrip);

    // 3. Articulated Under-Seat VIP Service Drawer (prismatic_slide)
    const drawerCenterY = L.footH + 0.036 * S + L.drawerH * 0.5;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_vip_pivot', animGroup, [0, drawerCenterY, L.frontZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_vip_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh(
        'vip_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.76, 0.006 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh(
        'vip_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.024 * S, L.drawerH + 0.024 * S, 0.026 * S, 0.008 * S, 2, 2.4)),
        matWood
    );
    drawerFront.position.set(0, 0, 0.010 * S);
    const drawerBrassInlay = makeMesh(
        'vip_drawer_brass_frame',
        makeRoundedBox(L.drawerW - 0.06 * S, L.drawerH - 0.05 * S, 0.008 * S, 0.004 * S, 1, 2.4),
        matBrass
    );
    drawerBrassInlay.position.set(0, 0, 0.024 * S);
    const drawerPull = makeMesh(
        'vip_drawer_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.024 * S, 0.028 * S, 0.007 * S, 1, 2.5)),
        matBrass
    );
    drawerPull.position.set(0, 0.010 * S, 0.036 * S);

    const coasterStack = makeMesh('vip_drawer_coasters', makeLatheProfile([[0, 0], [0.048 * S, 0], [0.048 * S, 0.034 * S], [0, 0.034 * S]], 12), matBrass);
    coasterStack.position.set(-0.14 * S, -L.drawerH * 0.34, -L.drawerD * 0.42);
    const napkinFold = makeMesh('vip_drawer_napkins', makeRoundedBox(0.14 * S, 0.036 * S, 0.14 * S, 0.010 * S, 2, 2.2), matPillow);
    napkinFold.position.set(0.11 * S, -L.drawerH * 0.32, -L.drawerD * 0.45);
    napkinFold.rotation.y = 0.14;
    drawerOff.add(drawerBox, drawerFront, drawerBrassInlay, drawerPull, coasterStack, napkinFold);

    // 4. Plush Velvet Seat Cushions (3 main cushions + 2 forward U-wing return cushions)
    const innerSpanW = L.boothW - L.wingThick * 2 - 0.02 * S;
    const cushionCount = 3;
    const cushionGap = 0.012 * S;
    const cushionW = (innerSpanW - cushionGap * (cushionCount - 1)) / cushionCount;
    const cushionD = L.frontZ - (L.backZ + L.backThick) + 0.05 * S;
    const cushionCenterZ = (L.frontZ + 0.04 * S + L.backZ + L.backThick) * 0.5;
    const cushionCenterY = L.seatH - L.seatThick * 0.5;

    for (let i = 0; i < cushionCount; i++) {
        const cx = (i - 1) * (cushionW + cushionGap);
        const cushion = markNamedPart(makeMesh(
            `booth_seat_cushion_${i + 1}`,
            makeRoundedBox(cushionW, L.seatThick, cushionD, 0.048 * S, 3, 2.15),
            matVelvet
        ));
        cushion.position.set(cx, cushionCenterY, cushionCenterZ);
        boothGroup.add(cushion);
    }

    const brassPiping = makeMesh(
        'booth_seat_brass_piping',
        makeRoundedBox(innerSpanW + 0.04 * S, 0.016 * S, 0.018 * S, 0.006 * S, 1, 2.4),
        matBrass
    );
    brassPiping.position.set(0, L.plinthTopY + 0.006 * S, L.frontZ + 0.014 * S);
    boothGroup.add(brassPiping);

    // 5. High Channel-Tufted Velvet Backrest & U-Wrap Side Wings
    const backShellH = L.backH - L.plinthTopY;
    const backShellY = L.plinthTopY + backShellH * 0.5;
    const backShell = markNamedPart(makeMesh(
        'booth_back_shell',
        makeRoundedBox(L.boothW, backShellH, L.backThick, 0.028 * S, 2, L.smooth),
        matWood
    ));
    backShell.position.set(0, backShellY, L.backZ + L.backThick * 0.5);
    boothGroup.add(backShell);

    const channelCount = 7;
    const channelGap = 0.008 * S;
    const channelW = (innerSpanW - channelGap * (channelCount - 1)) / channelCount;
    const channelH = L.backH - L.seatH - 0.04 * S;
    const channelCenterY = L.seatH + channelH * 0.5 - 0.01 * S;
    const channelCenterZ = L.backZ + L.backThick + 0.055 * S;

    for (let i = 0; i < channelCount; i++) {
        const xPos = -innerSpanW * 0.5 + channelW * 0.5 + i * (channelW + channelGap);
        const tuft = makeMesh(
            `booth_back_channel_${i + 1}`,
            makeRoundedBox(channelW, channelH, 0.13 * S, 0.042 * S, 2, 2.15),
            matVelvet
        );
        tuft.position.set(xPos, channelCenterY, channelCenterZ);
        tuft.rotation.x = -0.10;
        boothGroup.add(tuft);
    }

    const topCrestRail = markNamedPart(makeMesh(
        'booth_brass_crest_rail',
        bakeConvexEdgeHighlight(makeRoundedBox(L.boothW + 0.02 * S, 0.046 * S, L.backThick + 0.03 * S, 0.016 * S, 2, 2.4)),
        matBrass
    ));
    topCrestRail.position.set(0, L.backH + 0.010 * S, L.backZ + L.backThick * 0.5 + 0.008 * S);
    boothGroup.add(topCrestRail);

    // Side wrap-around armrests & padded bolsters
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wx = sgn * (L.boothW * 0.5 - L.wingThick * 0.5);
        const wingZ = L.backZ + L.wingLen * 0.5 + 0.08 * S;
        const wingWallH = L.armH - L.plinthTopY;

        const wingShell = markNamedPart(makeMesh(
            `booth_wing_shell_${tag}`,
            makeRoundedBox(L.wingThick, wingWallH, L.wingLen, 0.026 * S, 2, L.smooth),
            matWood
        ));
        wingShell.position.set(wx, L.plinthTopY + wingWallH * 0.5, wingZ);

        const wingPad = makeMesh(
            `booth_wing_pad_${tag}`,
            makeRoundedBox(0.095 * S, wingWallH - 0.04 * S, L.wingLen - 0.12 * S, 0.036 * S, 2, 2.15),
            matVelvet
        );
        wingPad.position.set(wx - sgn * (L.wingThick * 0.42), L.plinthTopY + wingWallH * 0.5 + 0.02 * S, wingZ + 0.02 * S);

        const armCap = makeMesh(
            `booth_arm_cap_${tag}`,
            makeRoundedBox(L.wingThick + 0.024 * S, 0.038 * S, L.wingLen + 0.02 * S, 0.014 * S, 2, 2.4),
            matWood
        );
        armCap.position.set(wx, L.armH + 0.012 * S, wingZ);

        const armBrassEdge = makeMesh(
            `booth_arm_brass_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.wingThick + 0.034 * S, 0.018 * S, 0.055 * S, 0.006 * S, 1, 2.5)),
            matBrass
        );
        armBrassEdge.position.set(wx, L.armH + 0.012 * S, wingZ + L.wingLen * 0.5 - 0.01 * S);

        boothGroup.add(wingShell, wingPad, armCap, armBrassEdge);
    }

    // Asymmetric velvet throw pillows for cozy visual rhythm
    const pillowL = makeMesh('booth_throw_pillow_l', makeRoundedBox(0.32 * S, 0.30 * S, 0.11 * S, 0.048 * S, 3, 2.1), matPillow);
    pillowL.position.set(innerSpanW * 0.5 - 0.21 * S, L.seatH + 0.14 * S, channelCenterZ + 0.12 * S);
    pillowL.rotation.set(-0.22, -0.42, 0.08);
    const pillowR = makeMesh('booth_throw_pillow_r', makeRoundedBox(0.28 * S, 0.26 * S, 0.10 * S, 0.044 * S, 3, 2.1), matPillow);
    pillowR.position.set(-innerSpanW * 0.5 + 0.19 * S, L.seatH + 0.12 * S, channelCenterZ + 0.14 * S);
    pillowR.rotation.set(-0.18, 0.34, -0.10);
    boothGroup.add(pillowL, pillowR);

    // 6. Art Deco Brass Halo Arch, Twin Sconce Globes & Center VIP Crest Medallion
    const archHalfW = L.boothW * 0.44;
    const archPts = [];
    for (let i = 0; i <= 16; i++) {
        const t = i / 16;
        const ang = Math.PI * t;
        archPts.push([
            Math.cos(ang) * archHalfW,
            L.backH + 0.01 * S + Math.sin(ang) * 0.26 * S,
            L.backZ + L.backThick * 0.5
        ]);
    }
    const brassArch = markNamedPart(makeMesh(
        'booth_deco_brass_arch',
        makeTaperedTube(archPts, 0.018 * S, 20, 8),
        matBrass
    ));
    boothGroup.add(brassArch);

    const crestY = L.backH + 0.27 * S;
    const crestZ = L.backZ + L.backThick * 0.5 + 0.008 * S;
    const crestGeo = makeLatheProfile([
        [0, -0.014 * S], [0.115 * S, -0.014 * S], [0.125 * S, 0],
        [0.115 * S, 0.014 * S], [0, 0.014 * S]
    ], 18);
    const crestFrame = markNamedPart(makeMesh('booth_vip_crest_frame', crestGeo, matBrass));
    crestFrame.rotation.x = Math.PI * 0.5;
    crestFrame.position.set(0, crestY, crestZ);
    boothGroup.add(crestFrame);
    crestGeo.dispose();
    mountSurfaceDecal('vip_crest_emblem', crestFrame, matCrestDecal, [0.19 * S, 0.19 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S
    });

    const globeGeo = new THREE.SphereGeometry(0.068 * S, 12, 10);
    const bulbGeo = new THREE.SphereGeometry(0.030 * S, 8, 6);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * (L.boothW * 0.5 - 0.07 * S);
        const sy = L.backH + 0.03 * S;
        const sz = L.backZ + L.backThick * 0.5 + 0.04 * S;
        makeStrutBetween(
            `booth_sconce_stem_${tag}`,
            [sx, L.backH - 0.03 * S, L.backZ + L.backThick * 0.5],
            [sx, sy + 0.08 * S, sz + 0.04 * S],
            0.012 * S, matBrass, { parent: boothGroup }
        );
        const sconceCup = makeMesh(
            `booth_sconce_cup_${tag}`,
            makeLatheProfile([[0, 0], [0.024 * S, 0], [0.038 * S, 0.026 * S], [0, 0.026 * S]], 10),
            matBrass
        );
        sconceCup.position.set(sx, sy + 0.06 * S, sz + 0.04 * S);
        const globe = markNamedPart(makeMesh(`booth_sconce_globe_${tag}`, globeGeo, matGlass, false));
        globe.position.set(sx, sy + 0.125 * S, sz + 0.04 * S);
        const bulb = makeMesh(`booth_sconce_bulb_${tag}`, bulbGeo, matGlow, false);
        bulb.position.set(sx, sy + 0.125 * S, sz + 0.04 * S);
        boothGroup.add(sconceCup, globe, bulb);
    }
    globeGeo.dispose();
    bulbGeo.dispose();

    // 7. Rear Wainscoting & Pilasters on -Z Face (ensures rich BACK 3/4 view)
    const rearPanelCount = 3;
    const rearPanelGap = 0.05 * S;
    const rearPanelW = (L.boothW - 0.14 * S - rearPanelGap * (rearPanelCount - 1)) / rearPanelCount;
    const rearPanelH = L.backH - L.footH - 0.16 * S;
    const rearPanelY = L.footH + 0.08 * S + rearPanelH * 0.5;
    for (let i = 0; i < rearPanelCount; i++) {
        const rx = (i - 1) * (rearPanelW + rearPanelGap);
        const wainscot = makeMesh(
            `booth_rear_wainscot_${i + 1}`,
            makeRecessedPanel(rearPanelW, rearPanelH, 0.036 * S, 0.042 * S, 0.020 * S, 0.008 * S),
            matWood
        );
        wainscot.rotation.y = Math.PI;
        wainscot.position.set(rx, rearPanelY, L.backZ - 0.012 * S);
        boothGroup.add(wainscot);
    }
    for (let i = 0; i <= rearPanelCount; i++) {
        const px = -L.boothW * 0.5 + 0.045 * S + i * ((L.boothW - 0.09 * S) / rearPanelCount);
        const pilaster = makeMesh(
            `booth_rear_pilaster_${i + 1}`,
            makeRoundedBox(0.028 * S, rearPanelH + 0.04 * S, 0.024 * S, 0.006 * S, 1, 2.5),
            matBrass
        );
        pilaster.position.set(px, rearPanelY, L.backZ - 0.020 * S);
        boothGroup.add(pilaster);
    }
    const rearConduitBox = makeMesh(
        'booth_rear_power_box',
        makeRoundedBox(0.18 * S, 0.10 * S, 0.045 * S, 0.008 * S, 1, 2.5),
        matIron
    );
    rearConduitBox.position.set(0, L.footH + 0.09 * S, L.backZ - 0.026 * S);
    boothGroup.add(rearConduitBox);

    // 8. Optional Front VIP Pedestal Cocktail Table + Champagne Chiller + Reserved Plaque
    let tableGroup = null;
    if (hasVipTable) {
        tableGroup = markNamedPart(new THREE.Group());
        tableGroup.name = 'vip_cocktail_table';
        animGroup.add(tableGroup);

        const baseGeo = makeLatheProfile([
            [0, 0], [0.22 * S, 0], [0.22 * S, 0.022 * S],
            [0.18 * S, 0.046 * S], [0.075 * S, 0.070 * S],
            [0.052 * S, L.tableH - L.tableTopThick - 0.02 * S],
            [0.14 * S, L.tableH - L.tableTopThick],
            [0, L.tableH - L.tableTopThick]
        ], 16);
        const pedestal = markNamedPart(makeMesh('vip_table_pedestal', baseGeo, matBrass));
        pedestal.position.set(0, 0, L.tableZ);
        baseGeo.dispose();

        const marbleTop = markNamedPart(makeMesh(
            'vip_table_marble_top',
            makeRoundedBox(L.tableW, L.tableTopThick, L.tableD, 0.020 * S, 2, 2.3),
            matMarble
        ));
        marbleTop.position.set(0, L.tableH - L.tableTopThick * 0.5, L.tableZ);

        const brassRim = makeMesh(
            'vip_table_brass_rim',
            bakeConvexEdgeHighlight(makeRoundedBox(L.tableW + 0.016 * S, L.tableTopThick * 0.62, L.tableD + 0.016 * S, 0.014 * S, 2, 2.4)),
            matBrass
        );
        brassRim.position.set(0, L.tableH - L.tableTopThick * 0.5, L.tableZ);
        tableGroup.add(pedestal, marbleTop, brassRim);

        // Champagne chiller bucket + tilted bottle
        const bucketX = -L.tableW * 0.24;
        const bucketZ = L.tableZ - 0.04 * S;
        const bucketGeo = makeLatheProfile([
            [0, 0], [0.068 * S, 0], [0.088 * S, 0.165 * S], [0.094 * S, 0.175 * S],
            [0.082 * S, 0.175 * S], [0.062 * S, 0.018 * S], [0, 0.018 * S]
        ], 14);
        const bucket = markNamedPart(makeMesh('vip_champagne_bucket', bucketGeo, matBrass));
        bucket.position.set(bucketX, L.tableH, bucketZ);
        bucketGeo.dispose();

        const bottleGeo = makeLatheProfile([
            [0, 0], [0.036 * S, 0], [0.038 * S, 0.14 * S],
            [0.016 * S, 0.22 * S], [0.015 * S, 0.275 * S], [0, 0.275 * S]
        ], 12);
        const bottle = makeMesh('vip_champagne_bottle', bottleGeo, matBottle);
        bottle.position.set(bucketX + 0.010 * S, L.tableH + 0.02 * S, bucketZ);
        bottle.rotation.set(0.14, 0, -0.22);
        const foilCap = makeMesh('vip_bottle_foil', makeLatheProfile([[0, 0], [0.017 * S, 0], [0.017 * S, 0.062 * S], [0, 0.062 * S]], 10), matBrass);
        foilCap.position.set(0, 0.215 * S, 0);
        bottle.add(foilCap);
        bottleGeo.dispose();

        // Twin crystal champagne flutes
        const fluteGeo = makeLatheProfile([
            [0, 0], [0.026 * S, 0], [0.024 * S, 0.008 * S],
            [0.005 * S, 0.014 * S], [0.005 * S, 0.085 * S],
            [0.022 * S, 0.115 * S], [0.024 * S, 0.175 * S],
            [0.020 * S, 0.175 * S], [0.016 * S, 0.115 * S], [0, 0.095 * S]
        ], 10);
        for (const [idx, [fx, fz]] of [[0.04 * S, 0.05 * S], [0.14 * S, -0.03 * S]].entries()) {
            const flute = makeMesh(`vip_champagne_flute_${idx + 1}`, fluteGeo, matGlass, false);
            flute.position.set(fx, L.tableH, L.tableZ + fz);
            tableGroup.add(flute);
        }
        fluteGeo.dispose();

        // Angled "VIP RESERVED" brass table plaque
        const plaqueFrame = makeMesh(
            'vip_reserved_plaque_frame',
            makeRoundedBox(0.16 * S, 0.082 * S, 0.022 * S, 0.006 * S, 1, 2.5),
            matBrass
        );
        mountOnBounds(plaqueFrame, marbleTop, '+y', 0.003 * S, [L.tableW * 0.27, 0, 0.09 * S], tableGroup);
        plaqueFrame.rotation.set(-0.26, -0.18, 0);
        mountSurfaceDecal('vip_reserved_plaque_face', plaqueFrame, matReserveDecal, [0.142 * S, 0.068 * S], {
            face: '+z', surfaceOffset: 0.0045 * S
        });

        tableGroup.add(bucket, bottle);
    }

    // 9. Sockets & Analytical Colliders
    const seatSpacing = Math.min(0.62 * S, innerSpanW * 0.32);
    addSocket('seat_point_1', animGroup, [-seatSpacing, L.seatH, 0.06 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('seat_point_2', animGroup, [0, L.seatH, 0.06 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('seat_point_3', animGroup, [seatSpacing, L.seatH, 0.06 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('cup_slot', animGroup, [L.boothW * 0.5 - L.wingThick * 0.5, L.armH + 0.032 * S, L.backZ + L.wingLen * 0.72], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    if (hasVipTable) {
        addSocket('tabletop_center', animGroup, [0, L.tableH, L.tableZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }

    addAutoCollider([seatDeckPlate, backShell], { name: 'col_vip_booth_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (tableGroup) {
        addAutoCollider(tableGroup, { name: 'col_vip_table', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}