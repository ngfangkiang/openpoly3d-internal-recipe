// Asset: ticket_redemption_counter | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'ticket_redemption_counter',
    name: 'Ticket Redemption Counter',
    pack: 'retail_shop',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['retail_counter', 'display_case', 'openable_door', 'openable_drawer', 'surface_placement'],
    sceneTags: ['arcade', 'ticket', 'redemption', 'counter', 'prize', 'retail', 'shop', 'display_case', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'retro_arcade', options: ['retro_arcade', 'carnival_gold', 'cyber_neon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 2.10, min: 1.75, max: 2.45, step: 0.15 },
        hasOverheadMarquee: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Retro Arcade Counter', values: { colorway: 'retro_arcade', accentColor: '', widthSpan: 2.10, hasOverheadMarquee: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Carnival Booth', values: { colorway: 'carnival_gold', accentColor: '', widthSpan: 1.75, hasOverheadMarquee: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Cyber Prize Bar', values: { colorway: 'cyber_neon', accentColor: '', widthSpan: 2.45, hasOverheadMarquee: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'After-Hours Arcade Glow', values: { colorway: 'retro_arcade', accentColor: '#FF3B6B', widthSpan: 2.25, hasOverheadMarquee: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Top Carnival Counter', values: { colorway: 'carnival_gold', accentColor: '#00E5FF', widthSpan: 2.10, hasOverheadMarquee: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['arcade_ticket_eater_kiosk', 'plush_prize_claw_machine', 'token_change_dispenser', 'neon_arcade_prize_shelf'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeSmoothBlob, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['retro_arcade', 'carnival_gold', 'cyber_neon'], 'retro_arcade');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.75, 2.45, 2.10);
    const hasOverheadMarquee = options.hasOverheadMarquee !== undefined ? Boolean(options.hasOverheadMarquee) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasOverheadMarquee, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        retro_arcade: {
            body: '#2F5FD0', trim: '#E54858', top: '#F4EDE0', plinth: '#262B36',
            chrome: '#C4D0DC', darkMetal: '#343B46', plush: '#E88B5A', gold: '#E0AE46',
            ticket: '#F7C948', glow: '#00E5FF', signBg: '#1C2440', signInk: '#FFF6E5'
        },
        carnival_gold: {
            body: '#C93B4B', trim: '#FFF2D6', top: '#8E5E36', plinth: '#362624',
            chrome: '#D4A24C', darkMetal: '#3D312E', plush: '#56A846', gold: '#F2C14E',
            ticket: '#FF8A80', glow: '#FF9E2C', signBg: '#4A1822', signInk: '#FFF6E5'
        },
        cyber_neon: {
            body: '#2A2F42', trim: '#7A3EE8', top: '#434C5E', plinth: '#1A1E29',
            chrome: '#B8C6D6', darkMetal: '#232836', plush: '#FF5C8D', gold: '#00E5FF',
            ticket: '#45F0A8', glow: '#FF3B6B', signBg: '#121626', signInk: '#E8F7FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.retro_arcade;
    const glowHex = resolveHex(accentColor, pal.glow);

    const counterW = widthSpan * S;
    const counterD = 0.78 * S;
    const plinthH = 0.10 * S;
    const baseH = 0.48 * S;
    const vitrineH = 0.38 * S;
    const topThick = 0.052 * S;
    const counterH = plinthH + baseH + vitrineH + topThick;
    const vitrineW = counterW * 0.62;
    const checkoutW = counterW - vitrineW;
    const vitrineCenterX = -counterW * 0.5 + vitrineW * 0.5;
    const checkoutCenterX = counterW * 0.5 - checkoutW * 0.5;

    const L = strictLayout({
        S, counterW, counterD, counterH, plinthH, baseH, vitrineH, topThick,
        vitrineW, checkoutW, vitrineCenterX, checkoutCenterX,
        vitrineFloorY: plinthH + baseH,
        vitrineTopY: plinthH + baseH + vitrineH,
        marqueeClearH: 0.72 * S,
        marqueeH: 0.26 * S,
        marqueeD: 0.16 * S,
        marqueeY: counterH + 0.72 * S + 0.13 * S,
        rPost: 0.024 * S,
        doorW: (vitrineW - 0.14 * S) * 0.5,
        doorH: baseH - 0.08 * S,
        doorThick: 0.024 * S,
        drawerW: checkoutW - 0.14 * S,
        drawerH: 0.135 * S,
        drawerD: counterD * 0.56,
        drawerStroke: 0.28 * S,
        hasOverheadMarquee: hasOverheadMarquee ? 1 : 0
    });

    const matBody = makeMat('mat_counter_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_counter_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.52, metalness: 0.04
    });
    const matTop = makeMat('mat_counter_top', 'wood_natural', {
        color: pal.top, roughness: 0.68, metalness: 0.03
    });
    const matPlinth = makeMat('mat_counter_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matChrome = makeMat('mat_counter_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_counter_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.36, metalness: 0.48, hdrMetalness: 0.82
    });
    const matGlass = makeMat('mat_counter_glass', 'glass_clear', {
        color: '#BCE8FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide
    });
    const matPlush = makeMat('mat_prize_plush', 'cloth_accent', {
        color: pal.plush, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGold = makeMat('mat_prize_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTicket = makeMat('mat_ticket_paper', 'cloth_accent', {
        color: pal.ticket, roughness: 0.78, metalness: 0.02
    });
    const matGlow = makeMat('mat_counter_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matFrontSignDecal = makeCanvasDecal('decal_front_redemption', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.gold;
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = pal.trim;
        ctx.fillRect(26, 26, w - 52, 24);
        ctx.fillRect(26, h - 50, w - 52, 24);
        ctx.fillStyle = pal.gold;
        ctx.font = 'bold 44px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TICKET REDEMPTION', w * 0.5, h * 0.42, w - 64);
        ctx.fillStyle = pal.signInk;
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('★ EXCHANGE TICKETS FOR PRIZES ★', w * 0.5, h * 0.68, w - 64);
    }, { width: 512, height: 256, transparent: false, roughness: 0.34, dayEmissive: pal.signBg, dayEmissiveIntensity: 0.08, nightEmissive: glowHex, nightEmissiveIntensity: 0.35 });

    const matMarqueeDecal = makeCanvasDecal('decal_marquee_header', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = pal.gold;
        ctx.font = 'bold 62px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('★ PRIZE COUNTER ★', w * 0.5, h * 0.44, w - 48);
        ctx.fillStyle = pal.signInk;
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('ARCADE TICKETS • PLUSH • COLLECTIBLES', w * 0.5, h * 0.78, w - 56);
    }, { width: 512, height: 192, transparent: false, roughness: 0.28, dayEmissive: pal.gold, dayEmissiveIntensity: 0.16, nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true });

    const matTicketScreen = makeCanvasDecal('decal_ticket_readout', (ctx, w, h) => {
        ctx.fillStyle = '#0D1724';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#8FD3F4';
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('TICKET COUNT', w * 0.5, h * 0.30, w - 32);
        ctx.fillStyle = '#45F0A8';
        ctx.font = 'bold 64px monospace';
        ctx.fillText('2,450', w * 0.5, h * 0.68, w - 32);
    }, { width: 256, height: 160, transparent: false, roughness: 0.16, dayEmissive: '#45F0A8', dayEmissiveIntensity: 0.32, nightEmissive: '#45F0A8', nightEmissiveIntensity: 1.10 });

    const matPosScreen = makeCanvasDecal('decal_pos_screen', (ctx, w, h) => {
        ctx.fillStyle = '#141B29';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#2F6FD6';
        ctx.fillRect(10, 10, w - 20, 42);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 24px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('REDEEM POS', 22, 38, w - 44);
        const colors = ['#E54858', '#F2C14E', '#3B8C5A', '#00E5FF'];
        for (let i = 0; i < 4; i++) {
            ctx.fillStyle = colors[i];
            ctx.fillRect(16 + (i % 2) * 114, 66 + Math.floor(i / 2) * 58, 104, 46);
        }
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 22px monospace';
        ctx.fillText('BAL: 2450 TIX', 18, h - 22, w - 36);
    }, { width: 256, height: 224, transparent: false, roughness: 0.18, dayEmissive: '#2F6FD6', dayEmissiveIntensity: 0.28, nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.95 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.retro_arcade;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_counter_body) matByName.mat_counter_body.color.set(p.body);
        if (matByName.mat_counter_trim) matByName.mat_counter_trim.color.set(p.trim);
        if (matByName.mat_counter_top) matByName.mat_counter_top.color.set(p.top);
        if (matByName.mat_counter_plinth) matByName.mat_counter_plinth.color.set(p.plinth);
        if (matByName.mat_counter_chrome) matByName.mat_counter_chrome.color.set(p.chrome);
        if (matByName.mat_prize_plush) matByName.mat_prize_plush.color.set(p.plush);
        if (matByName.mat_prize_gold) matByName.mat_prize_gold.color.set(p.gold);
        if (matByName.mat_counter_glow) {
            matByName.mat_counter_glow.color.set(g);
            setDayEmissive(matByName.mat_counter_glow, g, 0.28);
            setNightEmissive(matByName.mat_counter_glow, g, 1.55);
        }
    });

    // 1. Recessed Kick-Plate Plinth
    const plinth = markNamedPart(makeMesh('counter_plinth', makeRoundedBox(L.counterW - 0.05 * S, L.plinthH, L.counterD - 0.06 * S, 0.012 * S, 2, 2.5), matPlinth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    // 2. Lower Cabinet Core (Front Wainscoting + Side Panels + Rear Recessed Storage Bays)
    const baseCenterY = L.plinthH + L.baseH * 0.5;
    const frontWallThick = 0.06 * S;
    const sideWallThick = 0.05 * S;
    const baseCoreW = L.counterW;
    const baseCoreD = L.counterD - 0.04 * S;

    const frontWainscot = markNamedPart(makeMesh('counter_front_wainscot', makeRecessedPanel(baseCoreW, L.baseH, frontWallThick, 0.048 * S, 0.022 * S, 0.008 * S, { upAxis: '+z' }), matBody));
    frontWainscot.position.set(0, baseCenterY, baseCoreD * 0.5 - frontWallThick * 0.5);
    animGroup.add(frontWainscot);

    // Front decorative striped trim bands (proud of wainscoting border without crossing center plaque)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideStripe = makeMesh(`counter_front_stripe_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, L.baseH - 0.11 * S, 0.014 * S, 0.005 * S, 1, 2.5)), matTrim);
        sideStripe.position.set(sgn * (baseCoreW * 0.5 - 0.09 * S), baseCenterY, baseCoreD * 0.5 + 0.004 * S);
        animGroup.add(sideStripe);
    }

    // Front Centerpiece Plaque mounted cleanly IN FRONT of wainscoting via mountOnBounds
    const plaqueW = Math.min(L.counterW * 0.44, 0.92 * S);
    const plaqueH = L.baseH * 0.64;
    const frontPlaqueFrame = markNamedPart(makeMesh('counter_front_plaque', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.022 * S, 0.008 * S, 2, 2.5)), matTrim));
    mountOnBounds(frontPlaqueFrame, frontWainscot, '+z', 0.002 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('decal_front_plaque_face', frontPlaqueFrame, matFrontSignDecal, [plaqueW - 0.03 * S, plaqueH - 0.03 * S], { face: '+z', surfaceOffset: 0.0045 });

    // Lower Side Walls & Interior Floor/Divider
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sidePanel = makeMesh(`counter_side_lower_${tag}`, makeRecessedPanel(sideWallThick, L.baseH, baseCoreD - frontWallThick + 0.01 * S, 0.038 * S, 0.016 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matBody);
        sidePanel.position.set(sgn * (baseCoreW * 0.5 - sideWallThick * 0.5), baseCenterY, -frontWallThick * 0.5);
        animGroup.add(sidePanel);
    }

    const lowerFloor = makeMesh('counter_lower_floor', makeRoundedBox(baseCoreW - sideWallThick * 1.6, 0.028 * S, baseCoreD - frontWallThick * 1.4, 0.006 * S, 1, 2.6), matDarkMetal);
    lowerFloor.position.set(0, L.plinthH + 0.018 * S, -0.02 * S);
    const lowerDivider = makeMesh('counter_lower_divider', makeRoundedBox(0.036 * S, L.baseH - 0.02 * S, baseCoreD - frontWallThick, 0.006 * S, 1, 2.6), matBody);
    lowerDivider.position.set(-L.counterW * 0.5 + L.vitrineW, baseCenterY, -frontWallThick * 0.5);
    animGroup.add(lowerFloor, lowerDivider);

    // Rear Storage Cavity Frame (Left/Center Prize Stock Bay, true recessed cavity for rear service doors)
    const rearLeftCavity = markNamedPart(makeMesh('counter_rear_storage_bay', makeRecessedPanel(L.vitrineW - sideWallThick * 0.8, L.baseH, 0.22 * S, 0.034 * S, 0.17 * S, 0.006 * S, { upAxis: '-z' }), matBody));
    rearLeftCavity.position.set(L.vitrineCenterX + sideWallThick * 0.2, baseCenterY, -baseCoreD * 0.5 + 0.11 * S);
    animGroup.add(rearLeftCavity);

    // Interior stock shelf & boxed prizes inside the rear storage bay (visible when rear doors open)
    const stockShelf = makeMesh('counter_rear_stock_shelf', makeRoundedBox(L.vitrineW - 0.14 * S, 0.022 * S, 0.14 * S, 0.004 * S, 1, 2.6), matTop);
    stockShelf.position.set(L.vitrineCenterX + sideWallThick * 0.2, baseCenterY - 0.02 * S, -baseCoreD * 0.5 + 0.12 * S);
    const stockBoxA = makeMesh('counter_stock_box_a', makeRoundedBox(0.18 * S, 0.13 * S, 0.11 * S, 0.008 * S, 1, 2.5), matTrim);
    stockBoxA.position.set(L.vitrineCenterX - 0.14 * S, baseCenterY + 0.056 * S, -baseCoreD * 0.5 + 0.11 * S);
    stockBoxA.rotation.y = 0.06;
    const stockBoxB = makeMesh('counter_stock_box_b', makeRoundedBox(0.16 * S, 0.11 * S, 0.10 * S, 0.008 * S, 1, 2.5), matTicket);
    stockBoxB.position.set(L.vitrineCenterX + 0.12 * S, baseCenterY + 0.046 * S, -baseCoreD * 0.5 + 0.11 * S);
    stockBoxB.rotation.y = -0.05;
    animGroup.add(stockShelf, stockBoxA, stockBoxB);

    // Rear Right Staff Bay (Drawer housing + lower open cubby with ticket rolls)
    const rearRightLowerCubby = makeMesh('counter_rear_cubby', makeRecessedPanel(L.checkoutW - sideWallThick * 0.8, L.baseH - L.drawerH - 0.04 * S, 0.22 * S, 0.030 * S, 0.17 * S, 0.006 * S, { upAxis: '-z' }), matBody);
    rearRightLowerCubby.position.set(L.checkoutCenterX - sideWallThick * 0.2, L.plinthH + (L.baseH - L.drawerH - 0.04 * S) * 0.5, -baseCoreD * 0.5 + 0.11 * S);
    animGroup.add(rearRightLowerCubby);

    const rRoll = 0.052 * S;
    const ticketRollGeo = makeLatheProfile([[0, 0], [rRoll, 0], [rRoll, 0.042 * S], [0, 0.042 * S]], 12);
    for (let i = 0; i < 2; i++) {
        const roll = makeMesh(`counter_spare_ticket_roll_${i + 1}`, ticketRollGeo, i === 0 ? matTicket : matTrim);
        roll.position.set(L.checkoutCenterX - 0.08 * S + i * 0.13 * S, L.plinthH + 0.036 * S, -baseCoreD * 0.5 + 0.11 * S);
        animGroup.add(roll);
    }
    ticketRollGeo.dispose();

    // 3. Articulated Rear Service Doors (-Z face, swinging OUTWARD toward -Z)
    const rearDoorZ = -baseCoreD * 0.5;
    const doorLeftHingeX = L.vitrineCenterX + sideWallThick * 0.2 - L.doorW - 0.004 * S;
    const doorRightHingeX = L.vitrineCenterX + sideWallThick * 0.2 + L.doorW + 0.004 * S;
    const openRad = openAmount * (95 * Math.PI / 180);

    const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [doorLeftHingeX, baseCenterY, rearDoorZ], {
        role: 'door_hinge', kind: 'rigid_pivot', axes: ['y'],
        limitsDeg: { y: [0, 100] }, defaultOpenRatio: openAmount
    }));
    const doorLOff = makeOffsetGroup(doorLPivot, 'door_l_offset', { rot: [0, openRad, 0] });
    const doorLPanel = markNamedPart(makeMesh('counter_rear_door_l', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - 0.006 * S, L.doorH, L.doorThick, 0.007 * S, 2, 2.5)), matBody));
    doorLPanel.position.set(L.doorW * 0.5, 0, -L.doorThick * 0.5);
    const doorLHandle = makeMesh('counter_rear_handle_l', bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.11 * S, 0.022 * S, 0.005 * S, 1, 2.6)), matChrome);
    doorLHandle.position.set(L.doorW - 0.045 * S, 0.02 * S, -L.doorThick - 0.010 * S);
    doorLOff.add(doorLPanel, doorLHandle);

    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [doorRightHingeX, baseCenterY, rearDoorZ], {
        role: 'door_hinge', kind: 'rigid_pivot', axes: ['y'],
        limitsDeg: { y: [-100, 0] }, defaultOpenRatio: openAmount
    }));
    const doorROff = makeOffsetGroup(doorRPivot, 'door_r_offset', { rot: [0, -openRad, 0] });
    const doorRPanel = markNamedPart(makeMesh('counter_rear_door_r', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - 0.006 * S, L.doorH, L.doorThick, 0.007 * S, 2, 2.5)), matBody));
    doorRPanel.position.set(-L.doorW * 0.5, 0, -L.doorThick * 0.5);
    const doorRHandle = makeMesh('counter_rear_handle_r', bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.11 * S, 0.022 * S, 0.005 * S, 1, 2.6)), matChrome);
    doorRHandle.position.set(-L.doorW + 0.045 * S, 0.02 * S, -L.doorThick - 0.010 * S);
    doorROff.add(doorRPanel, doorRHandle);

    // 4. Articulated Staff Cash / Ticket Drawer (Prismatic Slide along -Z)
    const drawerY = L.vitrineFloorY - L.drawerH * 0.5 - 0.022 * S;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_cash_pivot', animGroup, [L.checkoutCenterX - sideWallThick * 0.2, drawerY, rearDoorZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.drawerStroke, 0] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_cash_offset', { pos: [0, 0, -openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('counter_cash_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }), matDarkMetal));
    drawerBox.position.set(0, 0, L.drawerD * 0.5);
    const drawerFace = makeMesh('counter_cash_drawer_face', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016 * S, L.drawerH + 0.010 * S, 0.024 * S, 0.007 * S, 2, 2.5)), matTrim);
    drawerFace.position.set(0, 0, -0.010 * S);
    const drawerPull = makeMesh('counter_cash_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.022 * S, 0.022 * S, 0.005 * S, 1, 2.6)), matChrome);
    drawerPull.position.set(0, 0, -0.028 * S);
    const ticketStackInDrawer = makeMesh('drawer_ticket_bundle', makeRoundedBox(L.drawerW * 0.42, 0.042 * S, 0.12 * S, 0.005 * S, 1, 2.5), matTicket);
    ticketStackInDrawer.position.set(-L.drawerW * 0.16, -0.018 * S, L.drawerD * 0.32);
    drawerOff.add(drawerBox, drawerFace, drawerPull, ticketStackInDrawer);

    // 5. Upper Section: Right Solid Checkout Pedestal + Left Glass Prize Vitrine
    const upperCenterY = L.vitrineFloorY + L.vitrineH * 0.5;
    const checkoutUpper = markNamedPart(makeMesh('counter_checkout_pedestal', makeRecessedPanel(L.checkoutW, L.vitrineH, baseCoreD, 0.042 * S, 0.018 * S, 0.008 * S, { upAxis: '+z' }), matBody));
    checkoutUpper.position.set(L.checkoutCenterX, upperCenterY, 0);
    animGroup.add(checkoutUpper);

    // Vitrine Display Floor Deck & Velvet Stepped Riser
    const vitrineFloor = markNamedPart(makeMesh('vitrine_floor_deck', makeRoundedBox(L.vitrineW, 0.028 * S, baseCoreD, 0.006 * S, 1, 2.6), matTop));
    vitrineFloor.position.set(L.vitrineCenterX, L.vitrineFloorY + 0.014 * S, 0);
    const velvetRiser = makeMesh('vitrine_velvet_riser', makeRoundedBox(L.vitrineW - 0.10 * S, 0.036 * S, baseCoreD * 0.46, 0.010 * S, 2, 2.4), matPlush);
    velvetRiser.position.set(L.vitrineCenterX, L.vitrineFloorY + 0.042 * S, -baseCoreD * 0.14);
    animGroup.add(vitrineFloor, velvetRiser);

    // Mid Glass Prize Shelf + Chrome Brackets
    const midShelfY = L.vitrineFloorY + L.vitrineH * 0.52;
    const midShelf = markNamedPart(makeMesh('vitrine_mid_shelf', makeRoundedBox(L.vitrineW - 0.10 * S, 0.014 * S, baseCoreD * 0.54, 0.004 * S, 1, 2.6), matGlass, false));
    midShelf.position.set(L.vitrineCenterX, midShelfY, -baseCoreD * 0.06);
    animGroup.add(midShelf);

    // Vitrine Chrome Frame Mullions (Left Front, Left Rear, Right Front, Right Rear, plus Top/Bottom Rails)
    const mullionW = 0.028 * S;
    const vLeftX = -L.counterW * 0.5 + mullionW * 0.5;
    const vRightX = -L.counterW * 0.5 + L.vitrineW - mullionW * 0.5;
    const vFrontZ = baseCoreD * 0.5 - mullionW * 0.5;
    const vRearZ = -baseCoreD * 0.5 + mullionW * 0.5;

    for (const [mx, mz, tag] of [
        [vLeftX, vFrontZ, 'fl'], [vLeftX, vRearZ, 'rl'],
        [vRightX, vFrontZ, 'fr'], [vRightX, vRearZ, 'rr']
    ]) {
        const mullion = makeMesh(`vitrine_mullion_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(mullionW, L.vitrineH, mullionW, 0.006 * S, 1, 2.6)), matChrome);
        mullion.position.set(mx, upperCenterY, mz);
        animGroup.add(mullion);
    }

    // Mid-shelf support brackets anchored to rear mullions
    for (const mx of [vLeftX + 0.022 * S, vRightX - 0.022 * S]) {
        const brk = makeMesh(`vitrine_shelf_bracket_${mx < L.vitrineCenterX ? 'l' : 'r'}`, makeRoundedBox(0.022 * S, 0.024 * S, baseCoreD * 0.54, 0.004 * S, 1, 2.6), matChrome);
        brk.position.set(mx, midShelfY - 0.016 * S, -baseCoreD * 0.06);
        animGroup.add(brk);
    }

    // Vitrine Glass Panes (Front +Z, Left -X, Rear -Z sliding glass look, inset cleanly inside mullions)
    const glassFront = markNamedPart(makeMesh('vitrine_glass_front', makeRoundedBox(L.vitrineW - mullionW * 2.2, L.vitrineH - 0.036 * S, 0.010 * S, 0.002 * S, 1, 2.6), matGlass, false));
    glassFront.position.set(L.vitrineCenterX, upperCenterY, vFrontZ - 0.002 * S);
    const glassLeft = makeMesh('vitrine_glass_left', makeRoundedBox(0.010 * S, L.vitrineH - 0.036 * S, baseCoreD - mullionW * 2.2, 0.002 * S, 1, 2.6), matGlass, false);
    glassLeft.position.set(vLeftX + 0.002 * S, upperCenterY, 0);
    const glassRear = makeMesh('vitrine_glass_rear', makeRoundedBox(L.vitrineW - mullionW * 2.2, L.vitrineH - 0.036 * S, 0.010 * S, 0.002 * S, 1, 2.6), matGlass, false);
    glassRear.position.set(L.vitrineCenterX, upperCenterY, vRearZ + 0.002 * S);
    animGroup.add(glassFront, glassLeft, glassRear);

    // 6. Curated Vinyl Prizes Inside the Display Case
    // Prize A: Chunky Vinyl Plush Bear (lower deck left)
    const bearGrp = makeGroup('prize_plush_bear');
    bearGrp.position.set(L.vitrineCenterX - L.vitrineW * 0.28, L.vitrineFloorY + 0.024 * S, baseCoreD * 0.14);
    bearGrp.rotation.y = 0.24 + (rand() - 0.5) * 0.08;
    const bearBody = makeMesh('prize_bear_body', makeSmoothBlob(0.056 * S, { scaleX: 1.0, scaleY: 1.15, scaleZ: 0.92, amp: 0.03, seed: 11 }), matPlush);
    bearBody.position.set(0, 0.056 * S, 0);
    const bearHead = makeMesh('prize_bear_head', makeSmoothBlob(0.052 * S, { scaleX: 1.08, scaleY: 0.96, scaleZ: 0.96, amp: 0.02, seed: 12 }), matPlush);
    bearHead.position.set(0, 0.132 * S, 0.006 * S);
    const bearEarGeo = makeSmoothBlob(0.018 * S, { scaleX: 1.0, scaleY: 1.0, scaleZ: 0.7, amp: 0.02, seed: 13 });
    for (const sgn of [-1, 1]) {
        const ear = makeMesh(`prize_bear_ear_${sgn > 0 ? 'l' : 'r'}`, bearEarGeo, matPlush);
        ear.position.set(sgn * 0.038 * S, 0.172 * S, 0);
        bearGrp.add(ear);
    }
    bearEarGeo.dispose();
    const bearBelly = makeMesh('prize_bear_belly', makeSmoothBlob(0.034 * S, { scaleX: 0.95, scaleY: 1.05, scaleZ: 0.6, amp: 0.02, seed: 14 }), matTop);
    bearBelly.position.set(0, 0.056 * S, 0.034 * S);
    bearGrp.add(bearBody, bearHead, bearBelly);
    animGroup.add(bearGrp);

    // Prize B: Golden Arcade Trophy (mid glass shelf center)
    const trophyGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.042 * S, 0.018 * S], [0.018 * S, 0.034 * S],
        [0.016 * S, 0.072 * S], [0.048 * S, 0.115 * S], [0.052 * S, 0.155 * S],
        [0.044 * S, 0.155 * S], [0.034 * S, 0.115 * S], [0, 0.105 * S]
    ], 14);
    const trophy = markNamedPart(makeMesh('prize_gold_trophy', trophyGeo, matGold));
    trophy.position.set(L.vitrineCenterX, midShelfY + 0.004 * S, -baseCoreD * 0.06);
    animGroup.add(trophy);
    trophyGeo.dispose();

    // Prize C: Collectible Gift Box Stack (lower deck right)
    const giftBox1 = makeMesh('prize_gift_box_1', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.085 * S, 0.11 * S, 0.010 * S, 2, 2.4)), matTrim);
    giftBox1.position.set(L.vitrineCenterX + L.vitrineW * 0.26, L.vitrineFloorY + 0.064 * S, baseCoreD * 0.10);
    giftBox1.rotation.y = -0.18;
    const giftRibbon = makeMesh('prize_gift_ribbon', makeRoundedBox(0.116 * S, 0.022 * S, 0.026 * S, 0.004 * S, 1, 2.6), matGold);
    giftRibbon.position.set(L.vitrineCenterX + L.vitrineW * 0.26, L.vitrineFloorY + 0.106 * S, baseCoreD * 0.10);
    giftRibbon.rotation.y = -0.18;
    animGroup.add(giftBox1, giftRibbon);

    // Prize D: Retro Handheld Console (mid glass shelf left)
    const consoleBody = makeMesh('prize_handheld_console', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.072 * S, 0.028 * S, 0.012 * S, 2, 2.5)), matBody);
    consoleBody.position.set(L.vitrineCenterX - L.vitrineW * 0.26, midShelfY + 0.038 * S, -baseCoreD * 0.05);
    consoleBody.rotation.set(-0.26, 0.15, 0);
    const consoleScreen = makeMesh('prize_handheld_screen', makeRoundedBox(0.072 * S, 0.044 * S, 0.008 * S, 0.003 * S, 1, 2.6), matGlow, false);
    consoleScreen.position.set(L.vitrineCenterX - L.vitrineW * 0.26, midShelfY + 0.040 * S, -baseCoreD * 0.036);
    consoleScreen.rotation.set(-0.26, 0.15, 0);
    animGroup.add(consoleBody, consoleScreen);

    // Prize E: Arcade Star Capsule (mid glass shelf right)
    const capsule = makeMesh('prize_capsule_orb', makeSmoothBlob(0.044 * S, { scaleX: 1, scaleY: 1, scaleZ: 1, amp: 0.015, seed: 27 }), matTrim);
    capsule.position.set(L.vitrineCenterX + L.vitrineW * 0.25, midShelfY + 0.046 * S, -baseCoreD * 0.06);
    const capsuleBand = makeMesh('prize_capsule_band', makeRoundedBox(0.090 * S, 0.014 * S, 0.090 * S, 0.006 * S, 1, 2.5), matChrome);
    capsuleBand.position.set(L.vitrineCenterX + L.vitrineW * 0.25, midShelfY + 0.046 * S, -baseCoreD * 0.06);
    animGroup.add(capsule, capsuleBand);

    // 7. Countertop Slab + Recessed Neon Accent Lip
    const topY = L.counterH - L.topThick * 0.5;
    const counterTop = markNamedPart(makeMesh('counter_tabletop', bakeConvexEdgeHighlight(makeRoundedBox(L.counterW + 0.05 * S, L.topThick, L.counterD + 0.04 * S, 0.018 * S, 2, 2.5)), matTop));
    counterTop.position.set(0, topY, 0.01 * S);
    animGroup.add(counterTop);

    // Subtle glowing neon trim bar tucked right under the front countertop overhang
    const neonBarFront = markNamedPart(makeMesh('counter_neon_trim_front', makeRoundedBox(L.counterW - 0.06 * S, 0.016 * S, 0.016 * S, 0.005 * S, 1, 2.6), matGlow, false));
    neonBarFront.position.set(0, L.vitrineTopY - 0.006 * S, L.counterD * 0.5 + 0.006 * S);
    animGroup.add(neonBarFront);

    // 8. Countertop Hero Equipment (Ticket Counter Scanner + Staff POS Register + Ticket Roll Dispenser)
    // A. Digital Ticket Counter / Feeder Unit (front-right checkout zone)
    const tcX = L.checkoutCenterX - L.checkoutW * 0.14;
    const tcZ = L.counterD * 0.16;
    const ticketCounterBody = markNamedPart(makeMesh('ticket_counter_unit', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.16 * S, 0.22 * S, 0.020 * S, 2, 2.4)), matDarkMetal));
    ticketCounterBody.position.set(tcX, L.counterH + 0.074 * S, tcZ);
    const ticketSlot = makeMesh('ticket_counter_slot', makeRecessedPanel(0.14 * S, 0.036 * S, 0.03 * S, 0.008 * S, 0.020 * S, 0.004 * S, { upAxis: '+z' }), matChrome);
    ticketSlot.position.set(tcX, L.counterH + 0.046 * S, tcZ + 0.102 * S);
    const ticketFeedStrip = makeMesh('ticket_feed_paper', makeRoundedBox(0.08 * S, 0.008 * S, 0.07 * S, 0.002 * S, 1, 2.6), matTicket);
    ticketFeedStrip.position.set(tcX, L.counterH + 0.044 * S, tcZ + 0.135 * S);
    ticketFeedStrip.rotation.x = 0.14;
    const ticketScreenHost = makeMesh('ticket_counter_screen_bezel', makeRoundedBox(0.18 * S, 0.092 * S, 0.018 * S, 0.006 * S, 1, 2.6), matChrome);
    ticketScreenHost.position.set(tcX, L.counterH + 0.118 * S, tcZ + 0.102 * S);
    ticketScreenHost.rotation.x = -0.22;
    animGroup.add(ticketCounterBody, ticketSlot, ticketFeedStrip, ticketScreenHost);
    mountSurfaceDecal('decal_ticket_counter_screen', ticketScreenHost, matTicketScreen, [0.155 * S, 0.072 * S], { face: '+z', surfaceOffset: 0.0045 });

    // B. Staff POS Touch Register (rear-right checkout zone, angled toward staff -Z for rich back_34 view)
    const posX = L.checkoutCenterX + L.checkoutW * 0.18;
    const posZ = -L.counterD * 0.16;
    const posBase = makeMesh('pos_register_base', bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.032 * S, 0.18 * S, 0.010 * S, 2, 2.5)), matDarkMetal);
    posBase.position.set(posX, L.counterH + 0.012 * S, posZ);
    const posStand = makeStrutBetween('pos_register_stand', [posX, L.counterH + 0.02 * S, posZ + 0.02 * S], [posX, L.counterH + 0.16 * S, posZ - 0.02 * S], 0.022 * S, matChrome, { parent: animGroup });
    const posMonitor = markNamedPart(makeMesh('pos_register_monitor', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.18 * S, 0.032 * S, 0.012 * S, 2, 2.5)), matDarkMetal));
    posMonitor.position.set(posX, L.counterH + 0.21 * S, posZ - 0.03 * S);
    posMonitor.rotation.set(0.28, -0.18, 0);
    animGroup.add(posBase, posMonitor);
    mountSurfaceDecal('decal_pos_monitor_screen', posMonitor, matPosScreen, [0.205 * S, 0.145 * S], { face: '-z', surfaceOffset: 0.0045 });

    // C. Left Countertop Service Bell & Prize Bowl
    const bellGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.048 * S, 0.012 * S], [0.044 * S, 0.042 * S], [0.024 * S, 0.056 * S], [0.012 * S, 0.068 * S], [0, 0.068 * S]], 12);
    const serviceBell = makeMesh('counter_service_bell', bellGeo, matGold);
    serviceBell.position.set(-L.counterW * 0.36, L.counterH - 0.002 * S, L.counterD * 0.22);
    animGroup.add(serviceBell);
    bellGeo.dispose();

    // 9. Optional Overhead Illuminated Marquee Arch (hasOverheadMarquee structure knob)
    const marqueeGroup = makeGroup('overhead_marquee_assembly');
    if (hasOverheadMarquee) {
        const postX = L.counterW * 0.44;
        const postZ = -L.counterD * 0.18;
        const postTopY = L.marqueeY - L.marqueeH * 0.42;

        const collarGeo = makeLatheProfile([[0, 0], [L.rPost * 2.1, 0], [L.rPost * 1.9, 0.022 * S], [L.rPost * 1.2, 0.055 * S], [0, 0.055 * S]], 10);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`marquee_post_${tag}`, [sgn * postX, L.counterH - 0.015 * S, postZ], [sgn * postX, postTopY + 0.02 * S, postZ], L.rPost, matChrome, { parent: marqueeGroup, radialSeg: 10 });
            const collar = makeMesh(`marquee_collar_${tag}`, collarGeo, matDarkMetal);
            collar.position.set(sgn * postX, L.counterH - 0.004 * S, postZ);
            marqueeGroup.add(collar);
        }
        collarGeo.dispose();

        const marqueeW = L.counterW * 0.94;
        const marqueeBox = markNamedPart(makeMesh('marquee_sign_box', bakeConvexEdgeHighlight(makeRoundedBox(marqueeW, L.marqueeH, L.marqueeD, 0.026 * S, 2, 2.4)), matBody));
        marqueeBox.position.set(0, L.marqueeY, postZ);
        const marqueeTopTrim = makeMesh('marquee_top_trim', bakeConvexEdgeHighlight(makeRoundedBox(marqueeW + 0.03 * S, 0.032 * S, L.marqueeD + 0.024 * S, 0.012 * S, 2, 2.5)), matTrim);
        marqueeTopTrim.position.set(0, L.marqueeY + L.marqueeH * 0.5 + 0.010 * S, postZ);
        const marqueeGlowStrip = makeMesh('marquee_glow_strip', makeRoundedBox(marqueeW - 0.08 * S, 0.018 * S, L.marqueeD + 0.012 * S, 0.006 * S, 1, 2.6), matGlow, false);
        marqueeGlowStrip.position.set(0, L.marqueeY - L.marqueeH * 0.5 - 0.004 * S, postZ);
        marqueeGroup.add(marqueeBox, marqueeTopTrim, marqueeGlowStrip);

        mountSurfaceDecal('decal_marquee_front', marqueeBox, matMarqueeDecal, [marqueeW - 0.14 * S, L.marqueeH - 0.06 * S], { face: '+z', surfaceOffset: 0.0045 });
        mountSurfaceDecal('decal_marquee_back', marqueeBox, matMarqueeDecal, [marqueeW - 0.14 * S, L.marqueeH - 0.06 * S], { face: '-z', surfaceOffset: 0.0045 });

        // Hanging Prize Rail + 3 Mini Hanging Prize Charms
        const railY = L.marqueeY - L.marqueeH * 0.5 - 0.055 * S;
        makeStrutBetween('marquee_prize_rail', [-postX + 0.04 * S, railY, postZ], [postX - 0.04 * S, railY, postZ], 0.010 * S, matChrome, { parent: marqueeGroup });
        const charmMatList = [matPlush, matGold, matTrim];
        for (let i = -1; i <= 1; i++) {
            const cx = i * (marqueeW * 0.24);
            makeStrutBetween(`marquee_charm_cord_${i + 2}`, [cx, railY, postZ], [cx, railY - 0.09 * S, postZ], 0.005 * S, matDarkMetal, { parent: marqueeGroup });
            const charm = makeMesh(`marquee_charm_plush_${i + 2}`, makeSmoothBlob(0.046 * S, { scaleX: 1.0, scaleY: 1.12, scaleZ: 0.85, amp: 0.03, seed: 40 + i }), charmMatList[i + 1]);
            charm.position.set(cx, railY - 0.125 * S, postZ);
            marqueeGroup.add(charm);
        }

        animGroup.add(marqueeGroup);
    }

    // 10. Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.counterH, 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [L.vitrineCenterX, L.counterH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.01 * S, L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [L.vitrineCenterX - L.vitrineW * 0.25, L.vitrineFloorY + 0.03 * S, 0.04 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_2', animGroup, [L.vitrineCenterX, midShelfY + 0.01 * S, -baseCoreD * 0.06], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_3', animGroup, [L.vitrineCenterX + L.vitrineW * 0.25, L.vitrineFloorY + 0.03 * S, 0.04 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider([plinth, frontWainscot, checkoutUpper, counterTop], { name: 'col_counter_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (hasOverheadMarquee) {
        addAutoCollider(marqueeGroup, { name: 'col_counter_marquee', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}