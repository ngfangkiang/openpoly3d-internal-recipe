// Asset: front_check_counter | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Ergonomic reception check-in counter with recessed fluted front fascia, raised transaction ledge,
// optional tempered glass divider, staff PMS workstation, sliding drawers, and outward-swinging service cabinet.

export const meta = {
    id: 'front_check_counter',
    name: 'Front Check-In Counter',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['reception_counter', 'workstation_desk', 'openable_drawer', 'openable_cabinet', 'surface_placement'],
    sceneTags: ['counter', 'reception', 'check_in', 'front_desk', 'furniture', 'office', 'lobby', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_brass', options: ['walnut_brass', 'marble_oak', 'slate_tech'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.90, min: 1.60, max: 2.30, step: 0.10 },
        hasGlassShield: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Walnut Brass Lobby',
            values: { colorway: 'walnut_brass', accentColor: '', widthSpan: 1.90, hasGlassShield: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Oak Desk',
            values: { colorway: 'marble_oak', accentColor: '', widthSpan: 1.60, hasGlassShield: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Tech Reception',
            values: { colorway: 'slate_tech', accentColor: '', widthSpan: 2.30, hasGlassShield: true, openAmount: 0.8, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Evening Check-In',
            values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', widthSpan: 1.90, hasGlassShield: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Open Marble Counter',
            values: { colorway: 'marble_oak', accentColor: '#00E5FF', widthSpan: 2.00, hasGlassShield: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['lobby_waiting_sofa', 'standing_directory_kiosk', 'stanchion_queue_post', 'office_swivel_chair'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_brass', 'marble_oak', 'slate_tech'], 'walnut_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.60, 2.30, 1.90);
    const hasGlassShield = options.hasGlassShield !== undefined ? Boolean(options.hasGlassShield) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasGlassShield, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        walnut_brass: {
            body: '#7A4F2B', darkWood: '#4A2F1A', stone: '#EFE9DD', trim: '#D4A24C',
            frame: '#2D333D', pad: '#344943', glow: '#FF9E2C', signBg: '#232830', signText: '#F5E6C8'
        },
        marble_oak: {
            body: '#C9A477', darkWood: '#7D5C3B', stone: '#F4F2EC', trim: '#C2CDD8',
            frame: '#3E4652', pad: '#2F6FD6', glow: '#FFF0B3', signBg: '#2B323D', signText: '#FFF8EB'
        },
        slate_tech: {
            body: '#434B57', darkWood: '#272C35', stone: '#DCE3EC', trim: '#B8C4D0',
            frame: '#1E222A', pad: '#C93B4B', glow: '#00E5FF', signBg: '#181C24', signText: '#E4F4FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        counterW: widthSpan * S,
        counterD: 0.84 * S,
        plinthH: 0.10 * S,
        deskH: 0.76 * S,
        deskThick: 0.048 * S,
        ledgeH: 1.06 * S,
        ledgeThick: 0.055 * S,
        ledgeD: 0.36 * S,
        wingThick: 0.08 * S,
        fasciaThick: 0.10 * S,
        pedW: 0.44 * S,
        pedD: 0.56 * S,
        drawerStroke: 0.30 * S,
        shieldH: 0.40 * S,
        shieldThick: 0.014 * S,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matBody = makeMat('mat_counter_body', 'wood_natural', {
        color: pal.body, roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matDarkWood = makeMat('mat_counter_dark', 'wood_natural', {
        color: pal.darkWood, roughness: 0.78, metalness: 0.02, microKind: 'wood'
    });
    const matStone = makeMat('mat_counter_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.34, metalness: 0.04, microKind: 'stone'
    });
    const matTrim = makeMat('mat_counter_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matFrame = makeMat('mat_counter_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.82
    });
    const matPad = makeMat('mat_counter_pad', 'cloth_accent', {
        color: pal.pad, roughness: 0.84, metalness: 0.02, microKind: 'leather'
    });
    const matGlass = makeMat('mat_counter_glass', 'glass_clear', {
        color: '#9AD9F7', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_counter_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_checkin_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = pal.trim;
        ctx.beginPath();
        ctx.arc(88, h * 0.5, 36, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = pal.signBg;
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('i', 88, h * 0.5 + 2, 56);
        ctx.fillStyle = pal.signText;
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('CHECK-IN', 148, h * 0.44, w - 180);
        ctx.fillStyle = pal.trim;
        ctx.font = '600 24px sans-serif';
        ctx.fillText('FRONT DESK  ·  RECEPTION', 150, h * 0.72, w - 180);
    }, {
        width: 512, height: 224, roughness: 0.36, metalness: 0.12,
        transparent: false, dayEmissive: pal.signText, dayEmissiveIntensity: 0.05,
        nightEmissive: pal.trim, nightEmissiveIntensity: 0.35
    });

    const matScreenDecal = makeCanvasDecal('mat_pms_screen_decal', (ctx, w, h) => {
        ctx.fillStyle = '#131A24';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1E2A3B';
        ctx.fillRect(0, 0, w, 52);
        ctx.fillStyle = glowHex;
        ctx.fillRect(0, 50, w, 4);
        ctx.fillStyle = '#EAF3FF';
        ctx.font = 'bold 22px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('FRONT DESK PMS  |  CHECK-IN', 20, 26, w - 40);
        const rows = ['RM 402  ·  READY', 'RM 408  ·  VIP ARRIVAL', 'RM 512  ·  CHECKED IN', 'RM 605  ·  KEY ISSUED'];
        rows.forEach((txt, idx) => {
            const ry = 76 + idx * 54;
            ctx.fillStyle = idx === 1 ? '#24364E' : '#1A2331';
            ctx.fillRect(18, ry, w - 36, 42);
            ctx.fillStyle = idx === 1 ? glowHex : '#56D364';
            ctx.fillRect(18, ry, 8, 42);
            ctx.fillStyle = '#DCE8F5';
            ctx.font = '600 20px monospace';
            ctx.fillText(txt, 38, ry + 22, w - 72);
        });
    }, {
        width: 512, height: 320, roughness: 0.16, metalness: 0.08,
        transparent: false, dayEmissive: '#A8D8FF', dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.05, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_counter_body) matByName.mat_counter_body.color.set(p.body);
        if (matByName.mat_counter_dark) matByName.mat_counter_dark.color.set(p.darkWood);
        if (matByName.mat_counter_stone) matByName.mat_counter_stone.color.set(p.stone);
        if (matByName.mat_counter_trim) matByName.mat_counter_trim.color.set(p.trim);
        if (matByName.mat_counter_frame) matByName.mat_counter_frame.color.set(p.frame);
        if (matByName.mat_counter_pad) matByName.mat_counter_pad.color.set(p.pad);
        if (matByName.mat_counter_glow) {
            matByName.mat_counter_glow.color.set(g);
            setDayEmissive(matByName.mat_counter_glow, g, 0.22);
            setNightEmissive(matByName.mat_counter_glow, g, 1.45);
        }
        if (matByName.mat_pms_screen_decal) {
            setNightEmissive(matByName.mat_pms_screen_decal, g, 1.05);
        }
    });

    // 1. Plinth base & recessed toe-kick LED cove
    const plinth = markNamedPart(makeMesh(
        'counter_plinth_base',
        makeRoundedBox(L.counterW - 0.08 * S, L.plinthH, L.counterD - 0.12 * S, 0.012 * S, 2, L.smoothness),
        matDarkWood
    ));
    plinth.position.set(0, L.plinthH * 0.5, -0.02 * S);
    animGroup.add(plinth);

    const toeKickLed = makeMesh(
        'counter_toekick_led',
        makeRoundedBox(L.counterW - 0.18 * S, 0.014 * S, 0.018 * S, 0.005 * S, 1, 2.5),
        matGlow, false
    );
    toeKickLed.position.set(0, L.plinthH + 0.008 * S, L.counterD * 0.5 - 0.075 * S);
    animGroup.add(toeKickLed);

    // 2. Primary front fascia (recessed panel + vertical architectural slats + front plaque)
    const fasciaH = L.ledgeH - L.ledgeThick - L.plinthH + 0.02 * S;
    const fasciaY = L.plinthH + fasciaH * 0.5 - 0.01 * S;
    const fasciaZ = L.counterD * 0.5 - L.fasciaThick * 0.5 - 0.03 * S;
    const frontFascia = markNamedPart(makeMesh(
        'counter_front_fascia',
        makeRecessedPanel(L.counterW - 0.04 * S, fasciaH, L.fasciaThick, 0.08 * S, 0.032 * S, 0.010 * S, { upAxis: '+z' }),
        matBody
    ));
    frontFascia.position.set(0, fasciaY, fasciaZ);
    animGroup.add(frontFascia);

    const slatCount = Math.max(7, Math.round(widthSpan * 5));
    const slatSpanW = L.counterW - 0.28 * S;
    const slatGeo = makeRoundedBox(0.024 * S, fasciaH - 0.20 * S, 0.020 * S, 0.006 * S, 1, 2.6);
    for (let i = 0; i < slatCount; i++) {
        const u = slatCount > 1 ? (i / (slatCount - 1)) - 0.5 : 0;
        const slat = makeMesh(`counter_front_slat_${i + 1}`, slatGeo, i % 3 === 0 ? matTrim : matDarkWood);
        slat.position.set(u * slatSpanW, fasciaY, fasciaZ + L.fasciaThick * 0.5 - 0.022 * S);
        animGroup.add(slat);
    }
    slatGeo.dispose();

    const signW = 0.62 * S;
    const signH = 0.26 * S;
    const plaqueFrame = markNamedPart(makeMesh(
        'counter_sign_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, 0.026 * S, 0.009 * S, 2, 2.5)),
        matTrim
    ));
    mountOnBounds(plaqueFrame, frontFascia, '+z', 0.002 * S, [0, 0.08 * S, 0], animGroup);
    mountSurfaceDecal('counter_sign_decal', plaqueFrame, matSignDecal, [signW - 0.032 * S, signH - 0.032 * S], {
        face: '+z', surfaceOffset: 0.0045
    });

    // 3. Side wing walls (inset slightly in Z from front fascia for zero coplanar Z-fighting)
    const wingH = L.ledgeH - L.ledgeThick - L.plinthH + 0.02 * S;
    const wingD = L.counterD - 0.08 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wing = markNamedPart(makeMesh(
            `counter_wing_${tag}`,
            makeRoundedBox(L.wingThick, wingH, wingD, 0.014 * S, 2, L.smoothness),
            matBody
        ));
        wing.position.set(sgn * (L.counterW * 0.5 - L.wingThick * 0.5), L.plinthH + wingH * 0.5 - 0.01 * S, -0.02 * S);
        animGroup.add(wing);

        const trimBand = makeMesh(
            `counter_wing_trim_${tag}`,
            makeRoundedBox(0.014 * S, wingH - 0.16 * S, 0.036 * S, 0.005 * S, 1, 2.5),
            matTrim
        );
        trimBand.position.set(sgn * (L.counterW * 0.5 + 0.002 * S), L.plinthH + wingH * 0.5 - 0.01 * S, 0.14 * S);
        animGroup.add(trimBand);
    }

    // 4. Raised guest transaction ledge (+Z) & under-ledge accent rail
    const ledgeTop = markNamedPart(makeMesh(
        'counter_transaction_ledge',
        bakeConvexEdgeHighlight(makeRoundedBox(L.counterW + 0.04 * S, L.ledgeThick, L.ledgeD, 0.016 * S, 2, L.smoothness)),
        matStone
    ));
    ledgeTop.position.set(0, L.ledgeH - L.ledgeThick * 0.5, L.counterD * 0.5 - L.ledgeD * 0.5 + 0.04 * S);
    animGroup.add(ledgeTop);

    const underLedgeTrim = makeMesh(
        'counter_ledge_trim',
        makeRoundedBox(L.counterW - 0.02 * S, 0.022 * S, 0.028 * S, 0.006 * S, 1, 2.6),
        matTrim
    );
    underLedgeTrim.position.set(0, L.ledgeH - L.ledgeThick - 0.008 * S, L.counterD * 0.5 - 0.018 * S);
    animGroup.add(underLedgeTrim);

    const underLedgeLed = makeMesh(
        'counter_ledge_led',
        makeRoundedBox(L.counterW - 0.14 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.5),
        matGlow, false
    );
    underLedgeLed.position.set(0, L.ledgeH - L.ledgeThick - 0.012 * S, L.counterD * 0.5 - 0.045 * S);
    animGroup.add(underLedgeLed);

    // 5. Staff desk tabletop (-Z, ergonomic 0.76m height) & rear cable tray
    const deskW = L.counterW - L.wingThick * 2 + 0.02 * S;
    const deskD = L.counterD - L.fasciaThick - 0.04 * S;
    const deskZ = -L.counterD * 0.5 + deskD * 0.5 + 0.02 * S;
    const staffDesk = markNamedPart(makeMesh(
        'counter_staff_desk',
        makeRoundedBox(deskW, L.deskThick, deskD, 0.014 * S, 2, L.smoothness),
        matStone
    ));
    staffDesk.position.set(0, L.deskH - L.deskThick * 0.5, deskZ);
    animGroup.add(staffDesk);

    const rGrommet = 0.032 * S;
    const grommetGeo = makeLatheProfile([[0, 0], [rGrommet, 0], [rGrommet, 0.008 * S], [rGrommet * 0.65, 0.010 * S], [0, 0.010 * S]], 12);
    const grommet = makeMesh('counter_cable_grommet', grommetGeo, matFrame);
    grommet.position.set(0.24 * S, L.deskH - 0.002 * S, 0.14 * S);
    animGroup.add(grommet);
    grommetGeo.dispose();

    const cableTray = markNamedPart(makeMesh(
        'counter_rear_cable_tray',
        makeRecessedPanel(L.counterW - L.pedW * 2 - 0.24 * S, 0.08 * S, 0.10 * S, 0.012 * S, 0.064 * S, 0.005 * S, { upAxis: '+y' }),
        matFrame
    ));
    cableTray.position.set(0, L.deskH - L.deskThick - 0.06 * S, 0.16 * S);
    animGroup.add(cableTray);

    // 6. Left Pedestal (+X) with two sliding drawers (prismatic_slide toward -Z staff side)
    const pedH = L.deskH - L.deskThick - L.plinthH + 0.02 * S;
    const pedY = L.plinthH + pedH * 0.5 - 0.01 * S;
    const pedZ = -L.counterD * 0.5 + L.pedD * 0.5 + 0.04 * S;
    const pedLX = L.counterW * 0.5 - L.wingThick - L.pedW * 0.5 + 0.008 * S;
    const pedRX = -pedLX;

    const pedLeft = markNamedPart(makeMesh(
        'counter_pedestal_left',
        makeRecessedPanel(L.pedW, pedH, L.pedD, 0.028 * S, L.pedD * 0.86, 0.006 * S, { upAxis: '-z' }),
        matDarkWood
    ));
    pedLeft.position.set(pedLX, pedY, pedZ);
    animGroup.add(pedLeft);

    const drawerInnerW = L.pedW - 0.068 * S;
    const drawerInnerD = L.pedD - 0.08 * S;
    const drawerSpecs = [
        { name: 'drawer_top_pivot', offName: 'drawer_top_offset', yOff: pedH * 0.24, h: pedH * 0.34, openScale: 1.0 },
        { name: 'drawer_bot_pivot', offName: 'drawer_bot_offset', yOff: -pedH * 0.20, h: pedH * 0.44, openScale: 0.65 }
    ];
    let drawerTopOff = null;
    for (const ds of drawerSpecs) {
        const dPivot = markNamedPart(mountPivotAtLocal(ds.name, animGroup, [pedLX, pedY + ds.yOff, pedZ - L.pedD * 0.5], {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [-L.drawerStroke, 0] }, defaultOpenRatio: openAmount * ds.openScale
        }));
        const dOff = makeOffsetGroup(dPivot, ds.offName, { pos: [0, 0, -openAmount * ds.openScale * L.drawerStroke] });
        if (!drawerTopOff) drawerTopOff = dOff;

        const dBox = makeMesh(
            `${ds.name}_box`,
            makeRecessedPanel(drawerInnerW, ds.h - 0.02 * S, drawerInnerD, 0.018 * S, (ds.h - 0.02 * S) * 0.78, 0.005 * S, { upAxis: '+y' }),
            matBody
        );
        dBox.position.set(0, 0, drawerInnerD * 0.5 + 0.01 * S);

        const dFront = makeMesh(
            `${ds.name}_front`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.pedW - 0.028 * S, ds.h, 0.024 * S, 0.007 * S, 2, 2.5)),
            matBody
        );
        dFront.position.set(0, 0, -0.008 * S);

        const dPull = makeMesh(
            `${ds.name}_pull`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.020 * S, 0.024 * S, 0.006 * S, 1, 2.6)),
            matTrim
        );
        dPull.position.set(0, 0, -0.026 * S);
        dOff.add(dBox, dFront, dPull);
    }

    // 7. Right Pedestal (-X) with recessed interior cabinet & outward-swinging rear door (-Y opens toward -Z)
    const pedRight = markNamedPart(makeMesh(
        'counter_pedestal_right',
        makeRecessedPanel(L.pedW, pedH, L.pedD, 0.028 * S, L.pedD * 0.86, 0.006 * S, { upAxis: '-z' }),
        matDarkWood
    ));
    pedRight.position.set(pedRX, pedY, pedZ);
    animGroup.add(pedRight);

    const cabShelf = makeMesh(
        'counter_cabinet_shelf',
        makeRoundedBox(L.pedW - 0.068 * S, 0.022 * S, L.pedD - 0.12 * S, 0.005 * S, 1, 2.5),
        matBody
    );
    cabShelf.position.set(pedRX, pedY, pedZ + 0.03 * S);
    const paperStack = makeMesh(
        'counter_cabinet_paper_stack',
        makeRoundedBox(0.22 * S, 0.06 * S, 0.28 * S, 0.006 * S, 1, 2.5),
        matStone
    );
    paperStack.position.set(pedRX - 0.02 * S, pedY + 0.04 * S, pedZ + 0.04 * S);
    animGroup.add(cabShelf, paperStack);

    const doorW = L.pedW - 0.032 * S;
    const doorH = pedH - 0.036 * S;
    const doorHingeX = pedRX + doorW * 0.5;
    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [doorHingeX, pedY, pedZ - L.pedD * 0.5 - 0.006 * S], {
        role: 'cabinet_door', kind: 'rigid_pivot', axes: ['y'],
        limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const doorROff = makeOffsetGroup(doorRPivot, 'door_r_open_offset', { rot: [0, -openAmount * (Math.PI * 0.52), 0] });
    const doorLeaf = markNamedPart(makeMesh(
        'counter_cabinet_door',
        makeRecessedPanel(doorW, doorH, 0.026 * S, 0.036 * S, 0.010 * S, 0.006 * S, { upAxis: '-z' }),
        matBody
    ));
    doorLeaf.position.set(-doorW * 0.5, 0, -0.006 * S);
    const doorHandle = makeMesh(
        'counter_cabinet_handle',
        bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.14 * S, 0.026 * S, 0.006 * S, 1, 2.6)),
        matTrim
    );
    doorHandle.position.set(-doorW + 0.045 * S, 0.06 * S, -0.026 * S);
    doorROff.add(doorLeaf, doorHandle);

    // 8. Staff Workstation Kit (blotter pad, PMS monitor facing -Z, keyboard, mouse)
    const deskPad = makeMesh(
        'counter_desk_blotter',
        makeRoundedBox(0.68 * S, 0.008 * S, 0.34 * S, 0.004 * S, 1, 2.6),
        matPad
    );
    deskPad.position.set(0, L.deskH + 0.004 * S, -0.10 * S);
    animGroup.add(deskPad);

    const monX = -0.06 * S;
    const monZ = 0.08 * S;
    const monBase = makeMesh(
        'counter_monitor_base',
        makeRoundedBox(0.20 * S, 0.016 * S, 0.16 * S, 0.007 * S, 2, 2.5),
        matFrame
    );
    monBase.position.set(monX, L.deskH + 0.008 * S, monZ);
    animGroup.add(monBase);
    makeStrutBetween('counter_monitor_neck', [monX, L.deskH + 0.012 * S, monZ + 0.03 * S], [monX, L.deskH + 0.25 * S, monZ + 0.01 * S], [0.020 * S, 0.016 * S], matFrame, { parent: animGroup });

    const monW = 0.46 * S;
    const monH = 0.29 * S;
    const monitorBody = markNamedPart(makeMesh(
        'counter_pms_monitor',
        bakeConvexEdgeHighlight(makeRoundedBox(monW, monH, 0.032 * S, 0.010 * S, 2, 2.5)),
        matFrame
    ));
    monitorBody.position.set(monX, L.deskH + 0.27 * S, monZ - 0.01 * S);
    animGroup.add(monitorBody);
    mountSurfaceDecal('counter_pms_screen_decal', monitorBody, matScreenDecal, [monW - 0.036 * S, monH - 0.036 * S], {
        face: '-z', surfaceOffset: 0.0045
    });

    const keyboard = makeMesh(
        'counter_keyboard',
        makeRoundedBox(0.36 * S, 0.016 * S, 0.12 * S, 0.005 * S, 1, 2.6),
        matFrame
    );
    keyboard.position.set(monX, L.deskH + 0.014 * S, -0.14 * S);
    const mouse = makeMesh(
        'counter_mouse',
        makeRoundedBox(0.062 * S, 0.024 * S, 0.098 * S, 0.012 * S, 2, 2.2),
        matFrame
    );
    mouse.position.set(monX + 0.26 * S, L.deskH + 0.014 * S, -0.14 * S);
    animGroup.add(keyboard, mouse);

    // 9. Guest-Side Ledge Props (Brass Service Bell & NFC Keycard Reader)
    const ledgeZ = L.counterD * 0.5 - L.ledgeD * 0.5 + 0.04 * S;
    const rBell = 0.048 * S;
    const bellBaseGeo = makeLatheProfile([[0, 0], [rBell * 1.12, 0], [rBell * 1.06, 0.014 * S], [0, 0.014 * S]], 14);
    const bellDomeGeo = makeLatheProfile([[0, 0.012 * S], [rBell, 0.012 * S], [rBell * 0.88, 0.038 * S], [rBell * 0.45, 0.056 * S], [0, 0.062 * S]], 14);
    const bellBtnGeo = makeLatheProfile([[0, 0.058 * S], [0.012 * S, 0.058 * S], [0.012 * S, 0.072 * S], [0, 0.074 * S]], 10);
    const bellX = -L.counterW * 0.34;
    const bellBase = makeMesh('counter_bell_base', bellBaseGeo, matFrame);
    const bellDome = markNamedPart(makeMesh('counter_service_bell', bellDomeGeo, matTrim));
    const bellBtn = makeMesh('counter_bell_button', bellBtnGeo, matTrim);
    bellBase.position.set(bellX, L.ledgeH - 0.002 * S, ledgeZ + 0.02 * S);
    bellDome.position.set(bellX, L.ledgeH - 0.002 * S, ledgeZ + 0.02 * S);
    bellBtn.position.set(bellX, L.ledgeH - 0.002 * S, ledgeZ + 0.02 * S);
    animGroup.add(bellBase, bellDome, bellBtn);
    bellBaseGeo.dispose(); bellDomeGeo.dispose(); bellBtnGeo.dispose();

    const nfcX = L.counterW * 0.34;
    const nfcReader = markNamedPart(makeMesh(
        'counter_nfc_reader',
        makeRoundedBox(0.11 * S, 0.045 * S, 0.14 * S, 0.010 * S, 2, 2.4),
        matFrame
    ));
    nfcReader.position.set(nfcX, L.ledgeH + 0.020 * S, ledgeZ + 0.02 * S);
    nfcReader.rotation.x = 0.18;
    const nfcLed = makeMesh(
        'counter_nfc_led',
        makeRoundedBox(0.068 * S, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.5),
        matGlow, false
    );
    nfcLed.position.set(nfcX, L.ledgeH + 0.046 * S, ledgeZ + 0.048 * S);
    nfcLed.rotation.x = 0.18;
    animGroup.add(nfcReader, nfcLed);

    // 10. Optional Tempered Glass Check-In Divider Shield (Structure Knob)
    if (hasGlassShield) {
        const shieldW = L.counterW * 0.56;
        const shieldZ = ledgeZ - 0.05 * S;
        const glassPane = markNamedPart(makeMesh(
            'counter_glass_shield',
            makeRoundedBox(shieldW, L.shieldH, L.shieldThick, 0.006 * S, 1, 2.6),
            matGlass, false
        ));
        glassPane.position.set(0, L.ledgeH + L.shieldH * 0.5 + 0.025 * S, shieldZ);
        animGroup.add(glassPane);

        const topCap = makeMesh(
            'counter_shield_top_rail',
            makeRoundedBox(shieldW + 0.016 * S, 0.018 * S, 0.026 * S, 0.006 * S, 1, 2.6),
            matTrim
        );
        topCap.position.set(0, L.ledgeH + L.shieldH + 0.028 * S, shieldZ);
        animGroup.add(topCap);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const clampMesh = makeMesh(
                `counter_shield_clamp_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.068 * S, 0.052 * S, 0.008 * S, 2, 2.5)),
                matTrim
            );
            clampMesh.position.set(sgn * (shieldW * 0.42), L.ledgeH + 0.030 * S, shieldZ);
            animGroup.add(clampMesh);
        }
    }

    // 11. Sockets & Colliders
    addSocket('tabletop_center', animGroup, [0, L.deskH, -0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, L.ledgeH, ledgeZ + 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    if (drawerTopOff) {
        addSocket('interior_socket', drawerTopOff, [0, -0.01 * S, drawerInnerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    }
    addSocket('slot_1', animGroup, [pedRX, pedY - pedH * 0.25, pedZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider([plinth, frontFascia, staffDesk, pedLeft, pedRight], {
        name: 'col_counter_main', type: 'box', parentNode: animGroup, layer: 'prop'
    });
    addAutoCollider([ledgeTop], {
        name: 'col_counter_ledge', type: 'box', parentNode: animGroup, layer: 'prop'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}