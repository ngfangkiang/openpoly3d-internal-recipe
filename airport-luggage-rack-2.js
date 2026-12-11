// Asset: airport_luggage_rack | Pack: interior | OpenPoly3D V1.0 Recipe
// Multi-tier terminal luggage rack with slatted rubber decks, overhead backlit signage,
// sliding inspection tray, hinged retention guard bar, and staged hard-shell luggage.

export const meta = {
    id: 'airport_luggage_rack',
    name: 'Airport Luggage Rack',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.98, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_rack', 'openable_drawer', 'hinged_guard_bar', 'surface_placement'],
    sceneTags: ['airport', 'luggage', 'rack', 'baggage', 'terminal', 'furniture', 'storage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'terminal_steel', options: ['terminal_steel', 'airline_navy', 'hazard_cargo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.50, min: 1.20, max: 1.80, step: 0.10 },
        shelfTiers: { type: 'number', group: 'structure', default: 2, min: 2, max: 3, step: 1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Terminal Steel Rack', values: { colorway: 'terminal_steel', accentColor: '', widthSpan: 1.50, shelfTiers: 2, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Gate Stand', values: { colorway: 'airline_navy', accentColor: '', widthSpan: 1.20, shelfTiers: 2, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: '3-Tier Cargo Rack', values: { colorway: 'hazard_cargo', accentColor: '', widthSpan: 1.80, shelfTiers: 3, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Terminal Bay', values: { colorway: 'terminal_steel', accentColor: '#00E5FF', widthSpan: 1.50, shelfTiers: 3, openAmount: 0.6, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Airline Lounge 3-Tier', values: { colorway: 'airline_navy', accentColor: '#FF9E2C', widthSpan: 1.60, shelfTiers: 3, openAmount: 0.2, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['airport_baggage_trolley', 'terminal_check_in_kiosk', 'boarding_gate_bench', 'flight_info_display_board'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['terminal_steel', 'airline_navy', 'hazard_cargo'], 'terminal_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.20, 1.80, 1.50);
    const shelfTiers = clampInt(options.shelfTiers, 2, 3, 2);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, shelfTiers, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'ergonomic_furniture',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        terminal_steel: {
            steel: '#B8C4D0', frame: '#3A4350', rubber: '#282D35',
            accent: '#2F6FD6', caseA: '#C93B4B', caseB: '#2E6F8E', leather: '#6E4726',
            brass: '#D4A24C', glow: '#00E5FF', signBg: '#1B2534'
        },
        airline_navy: {
            steel: '#C6D1DC', frame: '#243552', rubber: '#232830',
            accent: '#D4A24C', caseA: '#3B8C5A', caseB: '#D97B29', leather: '#5A3A22',
            brass: '#E2B857', glow: '#FF9E2C', signBg: '#16243D'
        },
        hazard_cargo: {
            steel: '#9EA8B4', frame: '#323740', rubber: '#22252A',
            accent: '#E09F1F', caseA: '#435368', caseB: '#B84A39', leather: '#523824',
            brass: '#C99846', glow: '#FF9E2C', signBg: '#24221E'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.terminal_steel;
    const glowHex = resolveHex(accentColor, pal.glow);
    const smoothVal = roleProfile?.smoothness ? clamp(roleProfile.smoothness, 2.2, 2.65, 2.45) : 2.45;
    const weatherMode = roleProfile?.weatheringPreset || 'subtle';

    const L = strictLayout({
        S,
        shelfTiers,
        rackW: widthSpan * S,
        rackD: 0.68 * S,
        rPost: 0.028 * S,
        rFoot: 0.044 * S,
        postInsetX: 0.055 * S,
        postInsetZ: 0.055 * S,
        deckThick: 0.042 * S,
        slatH: 0.014 * S,
        lowDeckY: 0.22 * S,
        midDeckY: 0.74 * S,
        topDeckY: 1.28 * S,
        lowDeckTopY: 0.22 * S + 0.021 * S + 0.014 * S,
        midDeckTopY: 0.74 * S + 0.021 * S + 0.014 * S,
        topDeckTopY: 1.28 * S + 0.021 * S + 0.014 * S,
        headerY: (shelfTiers >= 3 ? 1.78 : 1.32) * S,
        signH: 0.16 * S,
        signD: 0.075 * S,
        trayW: Math.min(0.56 * S, widthSpan * 0.42 * S),
        trayH: 0.088 * S,
        trayD: 0.46 * S,
        trayStroke: 0.30 * S,
        guardBarY: 0.74 * S + 0.155 * S,
        rGuardBar: 0.016 * S
    });

    const matSteel = makeMat('mat_rack_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, weathering: weatherMode
    });
    const matFrame = makeMat('mat_rack_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.38, metalness: 0.44, hdrMetalness: 0.76, microKind: 'panel_lines', weathering: weatherMode
    });
    const matRubber = makeMat('mat_rack_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matAccent = makeMat('mat_rack_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.44, metalness: 0.10
    });
    const matBrass = makeMat('mat_rack_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matCaseA = makeMat('mat_luggage_case_a', 'primary_surface', {
        color: pal.caseA, roughness: 0.32, metalness: 0.12, surfaceFinish: 'satin'
    });
    const matCaseB = makeMat('mat_luggage_case_b', 'primary_surface', {
        color: pal.caseB, roughness: 0.36, metalness: 0.10, surfaceFinish: 'satin'
    });
    const matLeather = makeMat('mat_luggage_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.76, metalness: 0.03, microKind: 'leather'
    });
    const matGlow = makeMat('mat_rack_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matSignFront = makeCanvasDecal('mat_rack_sign_front', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.signBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 5;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = pal.accent;
        ctx2d.fillRect(20, 22, 84, h - 44);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.fillRect(42, 42, 40, 44);
        ctx2d.strokeStyle = '#FFFFFF';
        ctx2d.lineWidth = 5;
        ctx2d.strokeRect(52, 30, 20, 14);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('BAGGAGE RACK', 124, h * 0.38, w - 148);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 20px monospace';
        ctx2d.fillText('TERMINAL A · BAY 04 · MAX 120KG', 124, h * 0.72, w - 148);
    }, {
        width: 512, height: 128, transparent: false, roughness: 0.24, metalness: 0.05,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
    });

    const matSignRear = makeCanvasDecal('mat_rack_sign_rear', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#202630';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.accent;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ZONE A4 · STORAGE', w * 0.5, h * 0.42, w - 36);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.font = 'bold 18px monospace';
        ctx2d.fillText('SERVICE ACCESS ONLY', w * 0.5, h * 0.74, w - 36);
    }, { width: 384, height: 128, transparent: false, roughness: 0.48, metalness: 0.10 });

    const matBagTag = makeCanvasDecal('mat_luggage_tag_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#C93B4B';
        ctx2d.fillRect(0, 0, w, 34);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 20px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PRIORITY · KUL', w * 0.5, 17, w - 16);
        ctx2d.fillStyle = '#181C24';
        for (let b = 0; b < 14; b++) {
            const bw = (b % 3 === 0) ? 9 : 4;
            ctx2d.fillRect(18 + b * 15, 48, bw, 56);
        }
    }, { width: 256, height: 128, transparent: false, roughness: 0.65, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.terminal_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rack_steel) matByName.mat_rack_steel.color.set(p.steel);
        if (matByName.mat_rack_frame) matByName.mat_rack_frame.color.set(p.frame);
        if (matByName.mat_rack_accent) matByName.mat_rack_accent.color.set(p.accent);
        if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
        if (matByName.mat_luggage_case_a) matByName.mat_luggage_case_a.color.set(p.caseA);
        if (matByName.mat_luggage_case_b) matByName.mat_luggage_case_b.color.set(p.caseB);
        if (matByName.mat_luggage_leather) matByName.mat_luggage_leather.color.set(p.leather);
        if (matByName.mat_rack_glow) {
            matByName.mat_rack_glow.color.set(g);
            setDayEmissive(matByName.mat_rack_glow, g, 0.25);
            setNightEmissive(matByName.mat_rack_glow, g, 1.55);
        }
        if (matByName.mat_rack_sign_front) {
            setDayEmissive(matByName.mat_rack_sign_front, g, 0.15);
            setNightEmissive(matByName.mat_rack_sign_front, g, 1.10);
        }
    });

    // 1. Primary Structural Uprights & Rubberized Leveling Feet
    const postX = L.rackW * 0.5 - L.postInsetX;
    const postZ = L.rackD * 0.5 - L.postInsetZ;
    const postGeo = makeLatheProfile([
        [0, 0.024 * S],
        [L.rFoot * 0.82, 0.024 * S],
        [L.rFoot * 0.78, 0.058 * S],
        [L.rPost, 0.072 * S],
        [L.rPost, L.headerY + 0.032 * S],
        [L.rPost * 1.12, L.headerY + 0.044 * S],
        [0, L.headerY + 0.056 * S]
    ], 12);
    const footPadGeo = makeLatheProfile([
        [0, 0],
        [L.rFoot, 0],
        [L.rFoot, 0.022 * S],
        [L.rFoot * 0.88, 0.030 * S],
        [0, 0.030 * S]
    ], 12);
    const collarGeo = makeLatheProfile([
        [0, -0.018 * S],
        [L.rPost * 1.38, -0.018 * S],
        [L.rPost * 1.38, 0.018 * S],
        [0, 0.018 * S]
    ], 10);

    const tierYs = L.shelfTiers >= 3 ? [L.lowDeckY, L.midDeckY, L.topDeckY] : [L.lowDeckY, L.midDeckY];
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const px = sx * postX;
            const pz = sz * postZ;
            const foot = makeMesh(`rack_foot_${tag}`, footPadGeo, matRubber);
            foot.position.set(px, 0, pz);
            const post = markNamedPart(makeMesh(`rack_post_${tag}`, postGeo, matSteel));
            post.position.set(px, 0, pz);
            animGroup.add(foot, post);

            for (let t = 0; t < tierYs.length; t++) {
                const col = makeMesh(`rack_collar_${tag}_t${t + 1}`, collarGeo, matFrame);
                col.position.set(px, tierYs[t], pz);
                animGroup.add(col);
            }
        }
    }
    postGeo.dispose();
    footPadGeo.dispose();
    collarGeo.dispose();

    // 2. Multi-Tier Slatted Baggage Decks & Side Guard Rails
    const deckInnerW = L.rackW - L.postInsetX * 2 - L.rPost * 0.8;
    const deckInnerD = L.rackD - L.postInsetZ * 2 - L.rPost * 0.8;
    const slatCount = 4;
    const slatW = deckInnerW - 0.06 * S;
    const slatD = 0.068 * S;
    const slatGeo = makeRoundedBox(slatW, L.slatH, slatD, 0.005 * S, 1, 2.6);
    const bumperFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(deckInnerW + 0.02 * S, L.deckThick * 0.72, 0.024 * S, 0.007 * S, 2, smoothVal));

    for (let t = 0; t < tierYs.length; t++) {
        const ty = tierYs[t];
        const tierNum = t + 1;
        const deckPan = markNamedPart(makeMesh(
            `rack_deck_tier_${tierNum}`,
            makeRecessedPanel(deckInnerW, L.deckThick, deckInnerD, 0.032 * S, 0.016 * S, 0.007 * S, { upAxis: '+y' }),
            matFrame
        ));
        deckPan.position.set(0, ty, 0);
        animGroup.add(deckPan);

        const frontBumper = makeMesh(`rack_front_bumper_t${tierNum}`, bumperFrontGeo, matAccent);
        frontBumper.position.set(0, ty, deckInnerD * 0.5 + 0.012 * S);
        animGroup.add(frontBumper);

        for (let s = 0; s < slatCount; s++) {
            const frac = (s / (slatCount - 1)) - 0.5;
            const sz = frac * (deckInnerD - 0.14 * S);
            const slat = makeMesh(`rack_slat_t${tierNum}_${s + 1}`, slatGeo, matRubber);
            slat.position.set(0, ty + L.deckThick * 0.5 + L.slatH * 0.5 - 0.002 * S, sz);
            animGroup.add(slat);
        }

        const railY = ty + 0.12 * S;
        for (const sx of [-1, 1]) {
            const sTag = sx > 0 ? 'l' : 'r';
            makeStrutBetween(
                `rack_side_rail_t${tierNum}_${sTag}`,
                [sx * postX, railY, -postZ],
                [sx * postX, railY, postZ],
                0.013 * S,
                matSteel,
                { parent: animGroup, embed: 0.015 * S }
            );
        }
        makeStrutBetween(
            `rack_back_rail_t${tierNum}`,
            [-postX, railY, -postZ],
            [postX, railY, -postZ],
            0.013 * S,
            matSteel,
            { parent: animGroup, embed: 0.015 * S }
        );
    }
    slatGeo.dispose();
    bumperFrontGeo.dispose();

    // 3. Rear Structural X-Bracing, Recessed Service Panel & Wall Bumpers (BACK 3/4 Detail)
    const rearBraceBotY = L.lowDeckY + 0.06 * S;
    const rearBraceTopY = (L.shelfTiers >= 3 ? L.topDeckY : L.midDeckY) - 0.06 * S;
    makeStrutBetween(
        'rack_rear_xbrace_a',
        [-postX, rearBraceBotY, -postZ - 0.008 * S],
        [postX, rearBraceTopY, -postZ - 0.008 * S],
        0.011 * S,
        matFrame,
        { parent: animGroup, embed: 0.016 * S }
    );
    makeStrutBetween(
        'rack_rear_xbrace_b',
        [postX, rearBraceBotY, -postZ + 0.008 * S],
        [-postX, rearBraceTopY, -postZ + 0.008 * S],
        0.011 * S,
        matFrame,
        { parent: animGroup, embed: 0.016 * S }
    );

    const rearServicePanel = markNamedPart(makeMesh(
        'rack_rear_service_panel',
        makeRecessedPanel(L.rackW * 0.56, 0.12 * S, 0.036 * S, 0.018 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' }),
        matFrame
    ));
    rearServicePanel.position.set(0, L.lowDeckY - 0.055 * S, -postZ + 0.006 * S);
    animGroup.add(rearServicePanel);

    const wallBumperGeo = makeRoundedBox(0.065 * S, 0.08 * S, 0.038 * S, 0.012 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        const wb = makeMesh(`rack_rear_bumper_${sx > 0 ? 'l' : 'r'}`, wallBumperGeo, matRubber);
        wb.position.set(sx * postX, L.midDeckY, -postZ - L.rPost - 0.014 * S);
        animGroup.add(wb);
    }
    wallBumperGeo.dispose();

    // 4. Overhead Terminal Signage Beam, Backlit Plaque & Localized Night LED Bar
    const signHousing = markNamedPart(makeMesh(
        'rack_sign_housing',
        makeRecessedPanel(L.rackW - 0.04 * S, L.signH, L.signD, 0.016 * S, 0.016 * S, 0.006 * S, { upAxis: '+z' }),
        matFrame
    ));
    signHousing.position.set(0, L.headerY - L.signH * 0.25, postZ - 0.004 * S);
    animGroup.add(signHousing);

    mountSurfaceDecal('rack_sign_front_decal', signHousing, matSignFront, [L.rackW - 0.11 * S, L.signH - 0.042 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.016 * S, surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearHeaderPlate = makeMesh('rack_rear_zone_plate', makeRoundedBox(L.rackW * 0.44, L.signH * 0.74, 0.018 * S, 0.005 * S, 1, 2.6), matFrame);
    mountOnBounds(rearHeaderPlate, signHousing, '-z', 0.002 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('rack_sign_rear_decal', rearHeaderPlate, matSignRear, [L.rackW * 0.40, L.signH * 0.64], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const ledBar = markNamedPart(makeMesh(
        'rack_led_strip',
        makeRoundedBox(L.rackW * 0.72, 0.016 * S, 0.022 * S, 0.005 * S, 1, 2.6),
        matGlow,
        false
    ));
    ledBar.position.set(0, L.headerY - L.signH * 0.75 - 0.010 * S, postZ - 0.010 * S);
    animGroup.add(ledBar);

    for (const sx of [-1, 1]) {
        const sTag = sx > 0 ? 'l' : 'r';
        makeStrutBetween(
            `rack_top_tie_${sTag}`,
            [sx * postX, L.headerY, -postZ],
            [sx * postX, L.headerY, postZ],
            0.018 * S,
            matSteel,
            { parent: animGroup, embed: 0.015 * S }
        );
    }
    makeStrutBetween(
        'rack_top_rear_tie',
        [-postX, L.headerY, -postZ],
        [postX, L.headerY, -postZ],
        0.018 * S,
        matSteel,
        { parent: animGroup, embed: 0.015 * S }
    );

    // 5. Articulated Mechanism A: Sliding Baggage Tag & Inspection Tray (prismatic_slide)
    const trayY = L.midDeckY - L.deckThick * 0.5 - L.trayH * 0.5 - 0.016 * S;
    const trayX = L.rackW * 0.22;
    const trayPivot = markNamedPart(mountPivotAtLocal('tray_slide_pivot', animGroup, [trayX, trayY, postZ - 0.01 * S], {
        role: 'drawer_slide',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [0, L.trayStroke] },
        defaultOpenRatio: openAmount
    }));
    const trayOff = makeOffsetGroup(trayPivot, 'tray_slide_offset', { pos: [0, 0, openAmount * L.trayStroke] });

    const trayBox = markNamedPart(makeMesh(
        'rack_inspection_tray_box',
        makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.018 * S, L.trayH * 0.74, 0.005 * S, { upAxis: '+y' }),
        matFrame
    ));
    trayBox.position.set(0, 0, -L.trayD * 0.5);

    const trayFront = makeMesh(
        'rack_inspection_tray_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.trayW + 0.016 * S, L.trayH + 0.010 * S, 0.020 * S, 0.006 * S, 2, smoothVal)),
        matSteel
    );
    trayFront.position.set(0, 0, 0.006 * S);

    const trayPull = makeMesh(
        'rack_inspection_tray_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.6)),
        matBrass
    );
    trayPull.position.set(0, 0, 0.022 * S);

    const clipboard = makeMesh('rack_tray_clipboard', makeRoundedBox(0.18 * S, 0.012 * S, 0.24 * S, 0.004 * S, 1, 2.6), matAccent);
    clipboard.position.set(-0.06 * S, -L.trayH * 0.22, -L.trayD * 0.48);
    clipboard.rotation.y = 0.06;
    trayOff.add(trayBox, trayFront, trayPull, clipboard);

    for (const sx of [-1, 1]) {
        const rail = makeMesh(`rack_tray_guide_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.018 * S, 0.024 * S, L.trayD + 0.04 * S, 0.004 * S, 1, 2.6), matSteel);
        rail.position.set(trayX + sx * (L.trayW * 0.5 + 0.012 * S), trayY, postZ - 0.01 * S - L.trayD * 0.5);
        animGroup.add(rail);
    }

    // 6. Articulated Mechanism B: Hinged Front Luggage Retention Guard Bar (rigid_pivot)
    const guardSpanX = postX - L.rPost - 0.018 * S;
    const guardPivot = markNamedPart(mountPivotAtLocal('guard_bar_pivot', animGroup, [0, L.guardBarY, postZ], {
        role: 'hinge_bar',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-85, 0] },
        defaultOpenRatio: openAmount
    }));
    const guardOff = makeOffsetGroup(guardPivot, 'guard_bar_offset', { rot: [-openAmount * (Math.PI * 0.44), 0, 0] });

    const knuckleGeo = makeRoundedBox(0.036 * S, 0.042 * S, 0.046 * S, 0.008 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const knuckle = makeMesh(`rack_guard_knuckle_${tag}`, knuckleGeo, matFrame);
        knuckle.position.set(sx * postX, L.guardBarY, postZ + 0.016 * S);
        animGroup.add(knuckle);

        makeStrutBetween(
            `rack_guard_arm_${tag}`,
            [sx * guardSpanX, 0, 0],
            [sx * guardSpanX, 0, 0.068 * S],
            L.rGuardBar * 0.9,
            matSteel,
            { parent: guardOff, embed: 0.010 * S }
        );
    }
    knuckleGeo.dispose();

    makeStrutBetween(
        'rack_guard_crossbar',
        [-guardSpanX, 0, 0.068 * S],
        [guardSpanX, 0, 0.068 * S],
        L.rGuardBar,
        matSteel,
        { parent: guardOff, embed: 0.012 * S }
    );
    const guardGrip = markNamedPart(makeMesh(
        'rack_guard_center_grip',
        makeRoundedBox(0.24 * S, L.rGuardBar * 2.5, L.rGuardBar * 2.5, 0.009 * S, 2, 2.4),
        matAccent
    ));
    guardGrip.position.set(0, 0, 0.068 * S);
    guardOff.add(guardGrip);

    // 7. Staged Stylized Airport Luggage (Asymmetric Storytelling, Embedded Cleanly on Slats)
    const bigW = 0.56 * S, bigH = 0.36 * S, bigD = 0.34 * S;
    const bigCase = markNamedPart(makeMesh('luggage_large_case', bakeConvexEdgeHighlight(makeRoundedBox(bigW, bigH, bigD, 0.042 * S, 2, 2.35)), matCaseA));
    const bigYaw = (rand() - 0.5) * 0.08;
    bigCase.position.set(-L.rackW * 0.21, L.lowDeckTopY + bigH * 0.5 - 0.004 * S, 0.01 * S);
    bigCase.rotation.y = bigYaw;
    animGroup.add(bigCase);

    const bigZipBand = makeMesh('luggage_large_zip_band', makeRoundedBox(bigW + 0.010 * S, bigH + 0.010 * S, 0.028 * S, 0.008 * S, 1, 2.5), matRubber);
    bigCase.add(bigZipBand);
    const bigHandle = makeMesh('luggage_large_handle', makeRoundedBox(0.16 * S, 0.032 * S, 0.038 * S, 0.009 * S, 1, 2.5), matRubber);
    bigHandle.position.set(0, bigH * 0.5 + 0.014 * S, 0);
    bigCase.add(bigHandle);
    mountSurfaceDecal('luggage_large_tag', bigCase, matBagTag, [0.16 * S, 0.08 * S], {
        face: '+z', offsetUV: [0.14 * S, 0.06 * S], surfaceOffset: 0.0045 * S, parent: bigCase
    });

    const dufW = 0.44 * S, dufH = 0.26 * S, dufD = 0.28 * S;
    const duffel = markNamedPart(makeMesh('luggage_duffel_bag', makeRoundedBox(dufW, dufH, dufD, 0.065 * S, 2, 2.2), matLeather));
    duffel.position.set(L.rackW * 0.22, L.lowDeckTopY + dufH * 0.5 - 0.004 * S, -0.02 * S);
    duffel.rotation.y = -0.09;
    animGroup.add(duffel);

    const strapGeo = makeRoundedBox(0.036 * S, dufH + 0.012 * S, dufD + 0.012 * S, 0.010 * S, 1, 2.5);
    const buckleGeo = makeRoundedBox(0.044 * S, 0.034 * S, 0.016 * S, 0.005 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const strap = makeMesh(`luggage_duffel_strap_${tag}`, strapGeo, matRubber);
        strap.position.set(sx * dufW * 0.26, 0, 0);
        const buckle = makeMesh(`luggage_duffel_buckle_${tag}`, buckleGeo, matBrass);
        buckle.position.set(sx * dufW * 0.26, 0.02 * S, dufD * 0.5 + 0.008 * S);
        duffel.add(strap, buckle);
    }
    strapGeo.dispose();
    buckleGeo.dispose();

    const cabW = 0.36 * S, cabH = 0.28 * S, cabD = 0.26 * S;
    const cabinCase = markNamedPart(makeMesh('luggage_cabin_case', bakeConvexEdgeHighlight(makeRoundedBox(cabW, cabH, cabD, 0.036 * S, 2, 2.35)), matCaseB));
    cabinCase.position.set(-L.rackW * 0.23, L.midDeckTopY + cabH * 0.5 - 0.004 * S, -0.02 * S);
    cabinCase.rotation.y = 0.11;
    animGroup.add(cabinCase);

    const cabHandle = makeMesh('luggage_cabin_handle', makeRoundedBox(0.13 * S, 0.026 * S, 0.032 * S, 0.008 * S, 1, 2.5), matSteel);
    cabHandle.position.set(0, cabH * 0.5 + 0.010 * S, 0);
    cabinCase.add(cabHandle);

    if (L.shelfTiers >= 3) {
        const flW = 0.48 * S, flH = 0.22 * S, flD = 0.32 * S;
        const flightCase = markNamedPart(makeMesh('luggage_flight_case', bakeConvexEdgeHighlight(makeRoundedBox(flW, flH, flD, 0.024 * S, 2, 2.55)), matFrame));
        flightCase.position.set(L.rackW * 0.14, L.topDeckTopY + flH * 0.5 - 0.004 * S, 0);
        flightCase.rotation.y = -0.06;
        animGroup.add(flightCase);

        const latchGeo = makeRoundedBox(0.044 * S, 0.056 * S, 0.018 * S, 0.005 * S, 1, 2.6);
        for (const sx of [-1, 1]) {
            const latch = makeMesh(`luggage_flight_latch_${sx > 0 ? 'l' : 'r'}`, latchGeo, matBrass);
            latch.position.set(sx * flW * 0.28, 0.01 * S, flD * 0.5 + 0.007 * S);
            flightCase.add(latch);
        }
        latchGeo.dispose();
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [L.rackW * 0.20, L.midDeckTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_1', animGroup, [0, L.lowDeckTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', trayOff, [0, -0.015 * S, -L.trayD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', animGroup, [0, L.headerY + 0.056 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_rack_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(trayOff, { name: 'col_rack_tray', type: 'box', parentNode: trayOff, layer: 'prop' });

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