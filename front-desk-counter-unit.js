// Asset: front_desk_counter_unit | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Two-tier reception front desk counter with fluted fascia, backlit plinth, sliding staff drawers, rear service cabinet, and optional check-in terminal + glass guard.

export const meta = {
    id: 'front_desk_counter_unit',
    name: 'Front Desk Counter Unit',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['reception_counter', 'workstation_desk', 'openable_drawer', 'openable_cabinet', 'surface_placement'],
    sceneTags: ['front_desk', 'reception', 'counter', 'office', 'lobby', 'workstation', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_marble', options: ['walnut_marble', 'oak_terrazzo', 'obsidian_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.90, min: 1.50, max: 2.30, step: 0.20 },
        counterConfig: { type: 'select', group: 'structure', default: 'full_reception', options: ['full_reception', 'terminal_only', 'minimal_counter'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Executive Walnut Reception',
            values: { colorway: 'walnut_marble', accentColor: '', widthSpan: 1.90, counterConfig: 'full_reception', openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Lobby Counter',
            values: { colorway: 'oak_terrazzo', accentColor: '', widthSpan: 1.50, counterConfig: 'minimal_counter', openAmount: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Concierge Desk Open',
            values: { colorway: 'obsidian_brass', accentColor: '', widthSpan: 2.30, counterConfig: 'full_reception', openAmount: 0.8, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'After-Hours Night Shift',
            values: { colorway: 'obsidian_brass', accentColor: '#00E5FF', widthSpan: 1.90, counterConfig: 'terminal_only', openAmount: 0.4, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Nordic Oak Counter',
            values: { colorway: 'oak_terrazzo', accentColor: '#FF9E2C', widthSpan: 2.10, counterConfig: 'minimal_counter', openAmount: 0.2, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['lobby_waiting_sofa', 'visitor_kiosk_stand', 'ergonomic_task_chair', 'office_planter_divider'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_marble', 'oak_terrazzo', 'obsidian_brass'], 'walnut_marble');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.50, 2.30, 1.90);
    const counterConfig = pick(options.counterConfig, ['full_reception', 'terminal_only', 'minimal_counter'], 'full_reception');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, counterConfig, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        walnut_marble: {
            wood: '#7E5230', stone: '#EDE8DF', frame: '#343A44',
            trim: '#D4A24C', pad: '#2E4640', glow: '#FF9E2C',
            screenAccent: '#38BDF8', plaqueBg: '#2A2F38'
        },
        oak_terrazzo: {
            wood: '#C8A373', stone: '#F2EFE9', frame: '#4C5563',
            trim: '#B8C4D0', pad: '#2F6FD6', glow: '#FFE08A',
            screenAccent: '#34D399', plaqueBg: '#3A424E'
        },
        obsidian_brass: {
            wood: '#3E434D', stone: '#2B3038', frame: '#21252C',
            trim: '#D8A952', pad: '#8C333E', glow: '#00E5FF',
            screenAccent: '#00E5FF', plaqueBg: '#1A1E24'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_marble;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasTerminal = counterConfig === 'full_reception' || counterConfig === 'terminal_only';
    const hasPrivacyScreen = counterConfig === 'full_reception';

    const L = strictLayout({
        S,
        W: widthSpan * S,
        totalD: 0.84 * S,
        deskH: 0.75 * S,
        counterH: 1.08 * S,
        plinthH: 0.09 * S,
        frontWallD: 0.16 * S,
        frontWallZ: 0.34 * S,
        ledgeD: 0.32 * S,
        ledgeThick: 0.048 * S,
        ledgeZ: 0.27 * S,
        deskTopThick: 0.046 * S,
        deskTopD: 0.64 * S,
        deskTopZ: -0.10 * S,
        sideWallT: 0.065 * S,
        pedW: Math.min(0.46 * S, widthSpan * 0.24 * S),
        pedD: 0.56 * S,
        pedZ: -0.12 * S,
        drawerH: 0.145 * S,
        drawerD: 0.48 * S,
        drawerStroke: 0.30 * S,
        glassH: 0.34 * S,
        glassT: 0.014 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const pedH = L.deskH - L.plinthH - L.deskTopThick;
    const pedCenterX = L.W * 0.5 - L.sideWallT - L.pedW * 0.5;
    const rearFaceZ = L.pedZ - L.pedD * 0.5;
    const frontOuterZ = L.frontWallZ + L.frontWallD * 0.5;

    const matWood = makeMat('mat_counter_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle'
    });
    const matStone = makeMat('mat_counter_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.36, metalness: 0.04, weathering: 'none'
    });
    const matFrame = makeMat('mat_counter_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.58, metalness: 0.08, weathering: 'subtle'
    });
    const matTrim = makeMat('mat_counter_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPad = makeMat('mat_counter_pad', 'secondary_trim', {
        color: pal.pad, roughness: 0.82, metalness: 0.02, microKind: 'leather'
    });
    const matGlass = makeMat('mat_counter_glass', 'glass_clear', {
        color: '#CFEAF8', roughness: 0.10, metalness: 0.08,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_counter_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.plaqueBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = 8;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = pal.trim;
        ctx.beginPath();
        ctx.arc(64, h * 0.5, 24, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = pal.plaqueBg;
        ctx.beginPath();
        ctx.arc(64, h * 0.5, 11, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#F7F4EC';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('RECEPTION', 110, h * 0.42, w - 140);
        ctx.fillStyle = pal.trim;
        ctx.font = '600 24px sans-serif';
        ctx.fillText('FRONT DESK  •  CHECK-IN', 112, h * 0.72, w - 142);
    }, { width: 512, height: 192, roughness: 0.28, metalness: 0.25, transparent: false });

    const matScreenDecal = makeCanvasDecal('mat_screen_decal', (ctx, w, h) => {
        ctx.fillStyle = '#0F172A';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1E293B';
        ctx.fillRect(0, 0, w, 46);
        ctx.fillStyle = pal.screenAccent;
        ctx.fillRect(18, 15, 16, 16);
        ctx.fillStyle = '#F8FAFC';
        ctx.font = 'bold 20px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('GUEST CHECK-IN PORTAL', 46, 24, w - 64);

        ctx.fillStyle = '#1E293B';
        ctx.fillRect(20, 64, 210, 210);
        ctx.fillRect(248, 64, 244, 96);
        ctx.fillRect(248, 176, 244, 98);

        ctx.fillStyle = pal.screenAccent;
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('QUEUE: 03 ACTIVE', 34, 90, 182);
        ctx.fillStyle = '#CBD5E1';
        ctx.font = '15px sans-serif';
        ctx.fillText('• A-104  Lobby Pass', 34, 128, 182);
        ctx.fillText('• A-105  Suite Key', 34, 158, 182);
        ctx.fillText('• A-106  Delivery', 34, 188, 182);
        ctx.fillStyle = '#34D399';
        ctx.fillText('STATUS: ONLINE', 34, 242, 182);

        ctx.fillStyle = '#F8FAFC';
        ctx.font = 'bold 16px sans-serif';
        ctx.fillText('OCCUPANCY', 266, 90, 200);
        for (let i = 0; i < 6; i++) {
            const bh = 22 + ((i * 19) % 42);
            ctx.fillStyle = i === 4 ? pal.screenAccent : '#475569';
            ctx.fillRect(268 + i * 34, 146 - bh, 22, bh);
        }
        ctx.fillStyle = '#94A3B8';
        ctx.font = '15px sans-serif';
        ctx.fillText('BADGE PRINTER READY', 266, 208, 210);
        ctx.fillStyle = pal.screenAccent;
        ctx.fillRect(266, 232, 160, 22);
        ctx.fillStyle = '#0F172A';
        ctx.font = 'bold 13px sans-serif';
        ctx.fillText('ISSUE VISITOR PASS', 278, 244, 140);
    }, {
        width: 512, height: 300, roughness: 0.14, metalness: 0.05, transparent: false,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.85 : 0.35,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.35,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.85
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_marble;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_counter_wood) matByName.mat_counter_wood.color.set(p.wood);
        if (matByName.mat_counter_stone) matByName.mat_counter_stone.color.set(p.stone);
        if (matByName.mat_counter_frame) matByName.mat_counter_frame.color.set(p.frame);
        if (matByName.mat_counter_trim) matByName.mat_counter_trim.color.set(p.trim);
        if (matByName.mat_counter_pad) matByName.mat_counter_pad.color.set(p.pad);
        if (matByName.mat_counter_glow) {
            matByName.mat_counter_glow.color.set(g);
            setDayEmissive(matByName.mat_counter_glow, g, 0.25);
            setNightEmissive(matByName.mat_counter_glow, g, 1.55);
        }
    });

    // ---- 1. Plinth Base & Recessed Toe-Kick Cove Light ----
    const plinthFront = markNamedPart(makeMesh(
        'counter_plinth_front',
        makeRoundedBox(L.W - 0.06 * S, L.plinthH, 0.24 * S, 0.012 * S, 2, L.smooth),
        matFrame
    ));
    plinthFront.position.set(0, L.plinthH * 0.5, L.frontWallZ - 0.02 * S);
    animGroup.add(plinthFront);

    const toeKickStrip = makeMesh(
        'counter_toekick_led',
        makeRoundedBox(L.W - 0.14 * S, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.5),
        matGlow, false
    );
    toeKickStrip.position.set(0, L.plinthH - 0.012 * S, L.frontWallZ + 0.105 * S);
    animGroup.add(toeKickStrip);

    const plinthBrassKick = makeMesh(
        'counter_plinth_brass_trim',
        bakeConvexEdgeHighlight(makeRoundedBox(L.W - 0.05 * S, 0.022 * S, 0.016 * S, 0.005 * S, 1, 2.6)),
        matTrim
    );
    plinthBrassKick.position.set(0, 0.014 * S, L.frontWallZ + 0.102 * S);
    animGroup.add(plinthBrassKick);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pedPlinth = makeMesh(
            `pedestal_plinth_${tag}`,
            makeRoundedBox(L.pedW + L.sideWallT - 0.02 * S, L.plinthH, L.pedD - 0.04 * S, 0.010 * S, 2, L.smooth),
            matFrame
        );
        pedPlinth.position.set(sgn * (L.W * 0.5 - (L.pedW + L.sideWallT) * 0.5 - 0.01 * S), L.plinthH * 0.5, L.pedZ);
        animGroup.add(pedPlinth);
    }

    // ---- 2. Main Front Reception Wall, Recessed Fascia & Fluted Slats ----
    const frontWallH = L.counterH - L.plinthH - L.ledgeThick;
    const frontWallY = L.plinthH + frontWallH * 0.5;
    const frontBody = markNamedPart(makeMesh(
        'counter_front_body',
        makeRecessedPanel(L.W, frontWallH, L.frontWallD, 0.075 * S, 0.032 * S, 0.012 * S, { upAxis: '+z' }),
        matWood
    ));
    frontBody.position.set(0, frontWallY, L.frontWallZ);
    animGroup.add(frontBody);

    // Recessed center marble inlay panel (sits strictly inside the recessed fascia bay)
    const centerBayW = L.W * 0.44;
    const centerInlay = markNamedPart(makeMesh(
        'counter_front_marble_inlay',
        makeRoundedBox(centerBayW, frontWallH - 0.17 * S, 0.020 * S, 0.008 * S, 2, L.smooth),
        matStone
    ));
    centerInlay.position.set(0, frontWallY, frontOuterZ - 0.022 * S);
    animGroup.add(centerInlay);

    // Fluted vertical wood ribs flanking the center marble inlay
    const wingBayW = (L.W - 0.17 * S - centerBayW) * 0.5;
    const ribCountPerSide = Math.max(4, Math.round(wingBayW / (0.068 * S)));
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, frontWallH - 0.18 * S, 0.026 * S, 0.007 * S, 1, 2.4));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const innerEdge = centerBayW * 0.5 + 0.028 * S;
        const outerEdge = L.W * 0.5 - 0.095 * S;
        for (let i = 0; i < ribCountPerSide; i++) {
            const t = ribCountPerSide > 1 ? i / (ribCountPerSide - 1) : 0.5;
            const rx = sgn * (innerEdge + t * (outerEdge - innerEdge));
            const rib = makeMesh(`counter_front_flute_${tag}_${i}`, ribGeo, matWood);
            rib.position.set(rx, frontWallY, frontOuterZ - 0.016 * S);
            animGroup.add(rib);
        }
        const accentBar = makeMesh(
            `counter_front_brass_bar_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, frontWallH - 0.16 * S, 0.022 * S, 0.004 * S, 1, 2.6)),
            matTrim
        );
        accentBar.position.set(sgn * (centerBayW * 0.5 + 0.010 * S), frontWallY, frontOuterZ - 0.012 * S);
        animGroup.add(accentBar);
    }
    ribGeo.dispose();

    // Front Reception Plaque (mounted strictly proud via mountOnBounds + mountSurfaceDecal)
    const plaqueW = Math.min(0.62 * S, centerBayW * 0.78);
    const plaqueH = 0.22 * S;
    const plaqueFrame = markNamedPart(makeMesh(
        'front_plaque_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.020 * S, 0.006 * S, 2, 2.5)),
        matTrim
    ));
    mountOnBounds(plaqueFrame, centerInlay, '+z', 0.002 * S, [0, 0.05 * S, 0], animGroup);
    mountSurfaceDecal('front_plaque_decal', plaqueFrame, matPlaqueDecal, [plaqueW * 0.92, plaqueH * 0.88], {
        face: '+z', surfaceOffset: 0.0045
    });

    // ---- 3. Side End Panels & Top Raised Visitor Transaction Ledge ----
    const sideEndH = L.counterH - L.plinthH - L.ledgeThick;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideCheek = markNamedPart(makeMesh(
            `counter_side_cheek_${tag}`,
            makeRecessedPanel(L.sideWallT, sideEndH, L.totalD - 0.04 * S, 0.045 * S, 0.016 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matWood
        ));
        sideCheek.position.set(sgn * (L.W * 0.5 - L.sideWallT * 0.5), L.plinthH + sideEndH * 0.5, 0);
        animGroup.add(sideCheek);

        const cheekCap = makeMesh(
            `counter_side_cap_${tag}`,
            makeRoundedBox(L.sideWallT + 0.012 * S, 0.024 * S, L.totalD - 0.02 * S, 0.006 * S, 1, 2.5),
            matTrim
        );
        cheekCap.position.set(sgn * (L.W * 0.5 - L.sideWallT * 0.5), L.plinthH + sideEndH - 0.006 * S, 0);
        animGroup.add(cheekCap);
    }

    const topLedge = markNamedPart(makeMesh(
        'counter_transaction_ledge',
        makeRoundedBox(L.W + 0.04 * S, L.ledgeThick, L.ledgeD, 0.014 * S, 2, L.smooth),
        matStone
    ));
    topLedge.position.set(0, L.counterH - L.ledgeThick * 0.5, L.ledgeZ);
    animGroup.add(topLedge);

    const underLedgeGlow = makeMesh(
        'counter_under_ledge_led',
        makeRoundedBox(L.W - 0.16 * S, 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.5),
        matGlow, false
    );
    underLedgeGlow.position.set(0, L.counterH - L.ledgeThick - 0.008 * S, frontOuterZ + 0.010 * S);
    animGroup.add(underLedgeGlow);

    // Visitor Transaction Counter Props: Brass Service Bell + Brochure Holder
    const rBell = 0.048 * S;
    const bellGeo = makeLatheProfile([
        [0, 0], [rBell, 0], [rBell, 0.012 * S], [rBell * 0.86, 0.016 * S],
        [rBell * 0.82, 0.036 * S], [rBell * 0.52, 0.056 * S], [rBell * 0.16, 0.062 * S],
        [rBell * 0.16, 0.072 * S], [0, 0.074 * S]
    ], 14);
    const serviceBell = markNamedPart(makeMesh('visitor_service_bell', bellGeo, matTrim));
    serviceBell.position.set(L.W * 0.34, L.counterH - 0.004 * S, L.ledgeZ + 0.03 * S);
    animGroup.add(serviceBell);
    bellGeo.dispose();

    const brochureHolder = makeMesh(
        'visitor_brochure_tray',
        makeRecessedPanel(0.14 * S, 0.11 * S, 0.065 * S, 0.012 * S, 0.048 * S, 0.005 * S, { upAxis: '+y' }),
        matPad
    );
    brochureHolder.position.set(-L.W * 0.35, L.counterH + 0.050 * S, L.ledgeZ + 0.02 * S);
    const brochureCard = makeMesh(
        'visitor_brochure_leaflets',
        makeRoundedBox(0.105 * S, 0.14 * S, 0.016 * S, 0.003 * S, 1, 2.5),
        matStone
    );
    brochureCard.position.set(-L.W * 0.35, L.counterH + 0.088 * S, L.ledgeZ + 0.02 * S);
    brochureCard.rotation.x = -0.14;
    animGroup.add(brochureHolder, brochureCard);

    // ---- 4. Staff Work Surface (0.75m Ergonomic Desk), Cable Grommet & Rear Knee Space ----
    const deskTop = markNamedPart(makeMesh(
        'staff_desk_tabletop',
        makeRoundedBox(L.W - L.sideWallT * 1.8, L.deskTopThick, L.deskTopD, 0.012 * S, 2, L.smooth),
        matWood
    ));
    deskTop.position.set(0, L.deskH - L.deskTopThick * 0.5, L.deskTopZ);
    animGroup.add(deskTop);

    const deskPad = makeMesh(
        'staff_desk_leather_pad',
        makeRoundedBox(Math.min(0.76 * S, L.W * 0.42), 0.008 * S, 0.34 * S, 0.004 * S, 1, 2.6),
        matPad
    );
    deskPad.position.set(0, L.deskH + 0.003 * S, L.deskTopZ - 0.08 * S);
    animGroup.add(deskPad);

    const rGrommet = 0.032 * S;
    const grommetGeo = makeLatheProfile([[0, 0], [rGrommet, 0], [rGrommet, 0.010 * S], [rGrommet * 0.65, 0.010 * S], [0, 0.006 * S]], 12);
    const grommet = makeMesh('staff_cable_grommet', grommetGeo, matTrim);
    grommet.position.set(L.W * 0.22, L.deskH - 0.002 * S, L.deskTopZ + 0.18 * S);
    animGroup.add(grommet);
    grommetGeo.dispose();

    // Under-desk rear cable tray & modesty apron across knee-space (for rich BACK 3/4 view)
    const kneeSpaceW = L.W - 2 * (L.sideWallT + L.pedW) - 0.02 * S;
    const cableTray = makeMesh(
        'staff_underdesk_cable_tray',
        makeRecessedPanel(kneeSpaceW * 0.82, 0.085 * S, 0.095 * S, 0.012 * S, 0.070 * S, 0.005 * S, { upAxis: '+y' }),
        matFrame
    );
    cableTray.position.set(0, L.deskH - L.deskTopThick - 0.065 * S, L.frontWallZ - L.frontWallD * 0.5 - 0.055 * S);
    animGroup.add(cableTray);

    const riserInnerBack = makeMesh(
        'staff_riser_back_panel',
        makeRecessedPanel(L.W - L.sideWallT * 2.1, L.counterH - L.deskH - L.ledgeThick + 0.02 * S, 0.036 * S, 0.030 * S, 0.014 * S, 0.006 * S, { upAxis: '-z' }),
        matFrame
    );
    riserInnerBack.position.set(0, L.deskH + (L.counterH - L.deskH - L.ledgeThick) * 0.5, L.frontWallZ - L.frontWallD * 0.5 - 0.012 * S);
    animGroup.add(riserInnerBack);

    // ---- 5. Left Pedestal (+X): Recessed Drawer Housing + 2 Articulated Prismatic Drawers ----
    const pedY = L.plinthH + pedH * 0.5;
    const pedestalL = markNamedPart(makeMesh(
        'staff_pedestal_l_housing',
        makeRecessedPanel(L.pedW, pedH, L.pedD, 0.032 * S, L.pedD * 0.80, 0.008 * S, { upAxis: '-z' }),
        matFrame
    ));
    pedestalL.position.set(pedCenterX, pedY, L.pedZ);
    animGroup.add(pedestalL);

    const drawerInnerW = L.pedW - 0.072 * S;
    const drawerTopY = L.plinthH + pedH - L.drawerH * 0.5 - 0.042 * S;
    const drawerBotY = L.plinthH + L.drawerH * 0.5 + 0.048 * S;

    const buildStaffDrawer = (pivotName, meshPrefix, yPos, openScale) => {
        const dPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [pedCenterX, yPos, rearFaceZ], {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [-L.drawerStroke, 0] }, defaultOpenRatio: openAmount * openScale
        }));
        const dOff = makeOffsetGroup(dPivot, `${meshPrefix}_slide_offset`, { pos: [0, 0, -openAmount * openScale * L.drawerStroke] });
        const dBox = markNamedPart(makeMesh(
            `${meshPrefix}_box`,
            makeRecessedPanel(drawerInnerW, L.drawerH - 0.014 * S, L.drawerD, 0.018 * S, (L.drawerH - 0.014 * S) * 0.76, 0.005 * S, { upAxis: '+y' }),
            matWood
        ));
        dBox.position.set(0, 0, L.drawerD * 0.5);
        const dFace = makeMesh(
            `${meshPrefix}_face`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.pedW - 0.024 * S, L.drawerH + 0.018 * S, 0.024 * S, 0.007 * S, 2, 2.5)),
            matWood
        );
        dFace.position.set(0, 0, -0.008 * S);
        const dPull = makeMesh(
            `${meshPrefix}_pull`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.6)),
            matTrim
        );
        dPull.position.set(0, 0.020 * S, -0.026 * S);
        dOff.add(dBox, dFace, dPull);
        return { dPivot, dOff };
    };

    const topDrawer = buildStaffDrawer('drawer_top_pivot', 'staff_drawer_top', drawerTopY, 1.0);
    buildStaffDrawer('drawer_bot_pivot', 'staff_drawer_bot', drawerBotY, 0.45);

    // ---- 6. Right Pedestal (-X): True Recessed Storage Cabinet + Outward-Swinging Rear Door ----
    const pedestalR = markNamedPart(makeMesh(
        'staff_pedestal_r_cabinet',
        makeRecessedPanel(L.pedW, pedH, L.pedD, 0.032 * S, L.pedD * 0.82, 0.008 * S, { upAxis: '-z' }),
        matFrame
    ));
    pedestalR.position.set(-pedCenterX, pedY, L.pedZ);
    animGroup.add(pedestalR);

    const interiorShelf = makeMesh(
        'staff_cabinet_shelf',
        makeRoundedBox(L.pedW - 0.072 * S, 0.020 * S, L.pedD - 0.12 * S, 0.005 * S, 1, 2.5),
        matWood
    );
    interiorShelf.position.set(-pedCenterX, pedY, L.pedZ + 0.02 * S);
    animGroup.add(interiorShelf);

    const cabDoorW = L.pedW - 0.024 * S;
    const cabDoorH = pedH - 0.028 * S;
    const doorHingeX = -pedCenterX + cabDoorW * 0.5;
    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [doorHingeX, pedY, rearFaceZ - 0.006 * S], {
        role: 'cabinet_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const doorROff = makeOffsetGroup(doorRPivot, 'door_r_open_offset', { rot: [0, -openAmount * (Math.PI * 0.50), 0] });
    const cabDoorPanel = markNamedPart(makeMesh(
        'staff_cabinet_door_r',
        makeRecessedPanel(cabDoorW, cabDoorH, 0.024 * S, 0.036 * S, 0.010 * S, 0.005 * S, { upAxis: '-z' }),
        matWood
    ));
    cabDoorPanel.position.set(-cabDoorW * 0.5, 0, -0.012 * S);
    const cabDoorHandle = makeMesh(
        'staff_cabinet_handle_r',
        bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.14 * S, 0.024 * S, 0.005 * S, 1, 2.6)),
        matTrim
    );
    cabDoorHandle.position.set(-cabDoorW + 0.048 * S, 0.06 * S, -0.028 * S);
    doorROff.add(cabDoorPanel, cabDoorHandle);

    // ---- 7. Optional Structure: Staff Check-In Terminal (Monitor + Keyboard + Scanner) ----
    if (hasTerminal) {
        const monX = -0.10 * S;
        const monZ = L.deskTopZ + 0.16 * S;
        const monBase = makeMesh(
            'terminal_stand_base',
            makeRoundedBox(0.20 * S, 0.018 * S, 0.16 * S, 0.006 * S, 2, 2.5),
            matFrame
        );
        monBase.position.set(monX, L.deskH + 0.009 * S, monZ);
        animGroup.add(monBase);

        makeStrutBetween(
            'terminal_stand_neck',
            [monX, L.deskH + 0.014 * S, monZ + 0.03 * S],
            [monX, L.deskH + 0.23 * S, monZ + 0.01 * S],
            [0.018 * S, 0.014 * S], matTrim, { parent: animGroup, embed: 0.010 * S }
        );

        const monW = 0.44 * S;
        const monH = 0.27 * S;
        const monBody = markNamedPart(makeMesh(
            'terminal_monitor_body',
            makeRoundedBox(monW, monH, 0.026 * S, 0.009 * S, 2, 2.6),
            matFrame
        ));
        monBody.position.set(monX, L.deskH + 0.26 * S, monZ - 0.004 * S);
        monBody.rotation.x = 0.14;
        animGroup.add(monBody);

        mountSurfaceDecal('terminal_monitor_screen', monBody, matScreenDecal, [monW * 0.90, monH * 0.86], {
            face: '-z', surfaceOffset: 0.0045
        });

        const keyboard = makeMesh(
            'terminal_keyboard',
            makeRoundedBox(0.34 * S, 0.016 * S, 0.12 * S, 0.005 * S, 1, 2.6),
            matFrame
        );
        keyboard.position.set(monX, L.deskH + 0.014 * S, L.deskTopZ - 0.06 * S);
        keyboard.rotation.x = 0.06;

        const mouse = makeMesh(
            'terminal_mouse',
            makeRoundedBox(0.058 * S, 0.026 * S, 0.095 * S, 0.012 * S, 2, 2.2),
            matFrame
        );
        mouse.position.set(monX + 0.24 * S, L.deskH + 0.016 * S, L.deskTopZ - 0.06 * S);
        animGroup.add(keyboard, mouse);

        const cardReader = makeMesh(
            'terminal_card_reader',
            makeRoundedBox(0.085 * S, 0.032 * S, 0.115 * S, 0.008 * S, 2, 2.5),
            matFrame
        );
        cardReader.position.set(monX + 0.34 * S, L.deskH + 0.018 * S, L.deskTopZ + 0.08 * S);
        const readerLed = makeMesh(
            'terminal_reader_led',
            makeRoundedBox(0.048 * S, 0.008 * S, 0.012 * S, 0.002 * S, 1, 2.5),
            matGlow, false
        );
        readerLed.position.set(monX + 0.34 * S, L.deskH + 0.036 * S, L.deskTopZ + 0.04 * S);
        animGroup.add(cardReader, readerLed);
    }

    // ---- 8. Optional Structure: Tempered Glass Transaction Privacy Screen ----
    if (hasPrivacyScreen) {
        const glassW = L.W * 0.62;
        const glassCenterY = L.counterH + 0.045 * S + L.glassH * 0.5;
        const glassZ = L.ledgeZ - 0.04 * S;

        const glassPanel = markNamedPart(makeMesh(
            'counter_privacy_glass',
            makeRoundedBox(glassW, L.glassH, L.glassT, 0.005 * S, 2, 2.6),
            matGlass, false
        ));
        glassPanel.position.set(0, glassCenterY, glassZ);
        animGroup.add(glassPanel);

        const rStandoff = 0.016 * S;
        const clampGeo = makeLatheProfile([
            [0, 0], [rStandoff * 1.45, 0], [rStandoff * 1.45, 0.014 * S],
            [rStandoff, 0.018 * S], [rStandoff, 0.085 * S], [0, 0.085 * S]
        ], 10);
        for (const sgn of [-1, 1]) {
            const sx = sgn * (glassW * 0.36);
            const standoff = makeMesh(`counter_glass_standoff_${sgn > 0 ? 'l' : 'r'}`, clampGeo, matTrim);
            standoff.position.set(sx, L.counterH - 0.004 * S, glassZ);
            animGroup.add(standoff);
        }
        clampGeo.dispose();
    }

    // ---- 9. Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [0, L.deskH, L.deskTopZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, L.counterH, L.ledgeZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', topDrawer.dOff, [0, -0.02 * S, L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('monitor_slot', animGroup, [0, L.deskH, L.deskTopZ + 0.14 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([frontBody, topLedge, plinthFront], { name: 'col_counter_front', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(pedestalL, { name: 'col_pedestal_l', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(pedestalR, { name: 'col_pedestal_r', type: 'box', parentNode: animGroup, layer: 'prop' });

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