// Asset: modular_cyber_street_kiosk | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2m seamless modular cyberpunk street kiosk with recessed service bay, hinged armored awning shutter, and slide-out pickup tray.

export const meta = {
    id: 'modular_cyber_street_kiosk',
    name: 'Modular Cyber Street Kiosk',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_shutter', 'street_kiosk', 'tiling_wall'],
    sceneTags: ['cyberpunk', 'kiosk', 'modular', 'street', 'sci-fi', 'shop', 'vending'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'neon_slate', options: ['neon_slate', 'sakura_noir', 'amber_corp'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasRoofUnit: { type: 'boolean', group: 'structure', default: true },
        hasCounterRail: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.7, min: 0.0, max: 1.0, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Neon Street Kiosk',
            values: { colorway: 'neon_slate', accentColor: '', wallHeight: 3.0, hasRoofUnit: true, hasCounterRail: true, openAmount: 0.7, nightMode: false }
        },
        compact_min: {
            label: 'Closed Compact Booth',
            values: { colorway: 'neon_slate', accentColor: '', wallHeight: 2.6, hasRoofUnit: false, hasCounterRail: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Corp Kiosk',
            values: { colorway: 'amber_corp', accentColor: '', wallHeight: 3.4, hasRoofUnit: true, hasCounterRail: true, openAmount: 1.0, nightMode: false }
        },
        night_or_state: {
            label: 'Midnight Cyber Stall',
            values: { colorway: 'neon_slate', accentColor: '#00E5FF', wallHeight: 3.0, hasRoofUnit: true, hasCounterRail: false, openAmount: 0.8, nightMode: true }
        },
        alt_silhouette: {
            label: 'Sakura Noir Stall',
            values: { colorway: 'sakura_noir', accentColor: '#FF3B6B', wallHeight: 3.2, hasRoofUnit: false, hasCounterRail: true, openAmount: 0.5, nightMode: false }
        }
    },
    relatedAssets: ['cyber_neon_vending_unit', 'modular_cyber_corner_pillar', 'cyber_street_holo_sign', 'modular_cyber_alley_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['neon_slate', 'sakura_noir', 'amber_corp'], 'neon_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hasRoofUnit = options.hasRoofUnit !== undefined ? Boolean(options.hasRoofUnit) : true;
    const hasCounterRail = options.hasCounterRail !== undefined ? Boolean(options.hasCounterRail) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.7);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasRoofUnit, hasCounterRail, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        neon_slate: {
            body: '#4B5563', trim: '#2A303C', accentPaint: '#2F6FD6',
            metal: '#B2BECB', rubber: '#22262E', glass: '#8FD3F4', neon: '#00E5FF', screenBg: '#0B1626'
        },
        sakura_noir: {
            body: '#3B3642', trim: '#231F29', accentPaint: '#C93B4B',
            metal: '#BAC2CC', rubber: '#1C1921', glass: '#E5B4D4', neon: '#FF3B6B', screenBg: '#1D0E18'
        },
        amber_corp: {
            body: '#5B5E63', trim: '#2F3238', accentPaint: '#D4A24C',
            metal: '#C2C8D0', rubber: '#24262A', glass: '#A7D8E8', neon: '#FF9E2C', screenBg: '#1C160C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.neon_slate;
    const neonHex = resolveHex(accentColor, pal.neon);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.68,
        dadoH: 0.28,
        corniceH: 0.22,
        bayW: 1.32,
        counterY: 0.96,
        windowTopY: 2.14,
        windowH: 1.18,
        sidePierW: 0.34,
        rPipe: 0.022,
        rBollard: 0.036,
        rFan: 0.14,
        rDish: 0.13
    });

    const sm = roleProfile.smoothness || 2.4;
    const matBody = makeMat('mat_kiosk_body', 'primary_surface', {
        color: pal.body, roughness: 0.84, metalness: 0.04,
        microTexture: true, microKind: 'panel_lines', aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_kiosk_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.62, metalness: 0.14,
        microTexture: true, microKind: 'panel_lines', aoYRange: [0, L.wallH]
    });
    const matAccentPaint = makeMat('mat_kiosk_accent', 'cloth_accent', {
        color: pal.accentPaint, roughness: 0.44, metalness: 0.08, aoYRange: [0, L.wallH]
    });
    const matMetal = makeMat('mat_kiosk_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matRubber = makeMat('mat_kiosk_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'rubber', aoYRange: [0, L.wallH]
    });
    const matGlass = makeMat('mat_kiosk_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false
    });
    const matNeon = makeMat('mat_kiosk_neon', 'emissive_core', {
        color: neonHex, roughness: 0.14, metalness: 0.05,
        emissive: neonHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: neonHex, dayEmissiveIntensity: 0.42,
        nightEmissive: neonHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matMarqueeDecal = makeCanvasDecal('mat_kiosk_marquee_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'cyber_neon_grid', {
            bgColor: pal.screenBg, primaryColor: pal.accentPaint, accentColor: neonHex
        });
        ctx.fillStyle = 'rgba(8, 12, 20, 0.72)';
        ctx.fillRect(16, 16, w - 32, h - 32);
        ctx.strokeStyle = neonHex;
        ctx.lineWidth = 4;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = neonHex;
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CYBER KIOSK // 24H', w * 0.5, h * 0.44, w - 64);
        ctx.fillStyle = '#E6F4FF';
        ctx.font = 'bold 20px monospace';
        ctx.fillText('SYNTH NOODLES  •  DATA CHIPS  •  DRINKS', w * 0.5, h * 0.76, w - 64);
    }, {
        width: 512, height: 160, transparent: false, roughness: 0.24, metalness: 0.06,
        emissive: neonHex, emissiveIntensity: nightMode ? 1.15 : 0.32,
        dayEmissive: neonHex, dayEmissiveIntensity: 0.32,
        nightEmissive: neonHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matMenuDecal = makeCanvasDecal('mat_kiosk_menu_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'cyber_hex', {
            bgColor: pal.screenBg, primaryColor: pal.accentPaint, accentColor: neonHex
        });
        ctx.fillStyle = 'rgba(10, 16, 26, 0.78)';
        ctx.fillRect(18, 18, w - 36, h - 36);
        ctx.strokeStyle = neonHex;
        ctx.lineWidth = 3;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.fillStyle = neonHex;
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('>> ORDER TERMINAL', 38, 60, w - 80);
        ctx.fillStyle = '#E8F6FF';
        ctx.font = 'bold 22px monospace';
        ctx.fillText('01. NEON RAMEN BOWL .... 12 CR', 38, 112, w - 80);
        ctx.fillText('02. NITRO BREW CAN ..... 06 CR', 38, 152, w - 80);
        ctx.fillText('03. OPTIC BATTERY ...... 24 CR', 38, 192, w - 80);
        ctx.fillStyle = pal.accentPaint;
        ctx.fillRect(38, 212, w - 76, 16);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.20, metalness: 0.05,
        emissive: neonHex, emissiveIntensity: nightMode ? 0.95 : 0.26,
        dayEmissive: neonHex, dayEmissiveIntensity: 0.26,
        nightEmissive: neonHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    const matShutterDecal = makeCanvasDecal('mat_kiosk_shutter_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.accentPaint;
        for (let i = 0; i < 12; i++) {
            ctx.beginPath();
            ctx.moveTo(i * 46, h - 38);
            ctx.lineTo(i * 46 + 24, h - 38);
            ctx.lineTo(i * 46 + 10, h - 10);
            ctx.lineTo(i * 46 - 14, h - 10);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = neonHex;
        ctx.lineWidth = 4;
        ctx.strokeRect(28, 28, w - 56, h - 84);
        ctx.fillStyle = '#F2F7FC';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('UNIT 04 // OPEN', w * 0.5, h * 0.42, w - 80);
    }, {
        width: 512, height: 256, transparent: true, alphaTest: 0.25, roughness: 0.48, metalness: 0.08
    });

    const matPadDecal = makeCanvasDecal('mat_kiosk_pad_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.screenBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = neonHex;
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = neonHex;
        ctx.font = 'bold 42px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TAP ID', w * 0.5, h * 0.46, w - 40);
        ctx.fillStyle = '#DDEEFF';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('NFC READY', w * 0.5, h * 0.74, w - 40);
    }, {
        width: 256, height: 256, transparent: false, roughness: 0.18, metalness: 0.05,
        emissive: neonHex, emissiveIntensity: nightMode ? 1.05 : 0.30,
        dayEmissive: neonHex, dayEmissiveIntensity: 0.30,
        nightEmissive: neonHex, nightEmissiveIntensity: 1.05, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.neon_slate;
        const nHex = rHex(applied.accentColor, p.neon);
        if (matByName.mat_kiosk_body) matByName.mat_kiosk_body.color.set(p.body);
        if (matByName.mat_kiosk_trim) matByName.mat_kiosk_trim.color.set(p.trim);
        if (matByName.mat_kiosk_accent) matByName.mat_kiosk_accent.color.set(p.accentPaint);
        if (matByName.mat_kiosk_metal) matByName.mat_kiosk_metal.color.set(p.metal);
        if (matByName.mat_kiosk_rubber) matByName.mat_kiosk_rubber.color.set(p.rubber);
        if (matByName.mat_kiosk_glass) matByName.mat_kiosk_glass.color.set(p.glass);
        if (matByName.mat_kiosk_neon) {
            matByName.mat_kiosk_neon.color.set(nHex);
            setDayEmissive(matByName.mat_kiosk_neon, nHex, 0.42);
            setNightEmissive(matByName.mat_kiosk_neon, nHex, 1.65);
        }
        if (matByName.mat_kiosk_marquee_decal) {
            setDayEmissive(matByName.mat_kiosk_marquee_decal, nHex, 0.32);
            setNightEmissive(matByName.mat_kiosk_marquee_decal, nHex, 1.15);
        }
        if (matByName.mat_kiosk_menu_decal) {
            setDayEmissive(matByName.mat_kiosk_menu_decal, nHex, 0.26);
            setNightEmissive(matByName.mat_kiosk_menu_decal, nHex, 0.95);
        }
        if (matByName.mat_kiosk_pad_decal) {
            setDayEmissive(matByName.mat_kiosk_pad_decal, nHex, 0.30);
            setNightEmissive(matByName.mat_kiosk_pad_decal, nHex, 1.05);
        }
    });

    // 1. Primary 2.000m Grid-Locked Structural Shell (Dado -> Piers/Bulkhead/Header -> Cornice)
    const dadoPlinth = markNamedPart(makeMesh(
        'kiosk_dado_plinth',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.04, 0.012, { segments: 1, smoothness: sm, flatAxes: ['x'] }),
        matRubber
    ));
    dadoPlinth.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoPlinth);

    const pierH = L.wallH - L.corniceH - L.dadoH;
    const pierGeo = makeRoundedBox(L.sidePierW, pierH, L.wallD, 0.012, { segments: 1, smoothness: sm, flatAxes: ['x'] });
    const pierBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, pierH - 0.08, 0.036, 0.008, 1, sm));
    const neonStripGeo = makeRoundedBox(0.032, L.windowH + 0.16, 0.024, 0.006, 1, 2.2);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`kiosk_pier_${tag}`, pierGeo, matBody));
        pier.position.set(pierX, L.dadoH + pierH * 0.5, 0);
        animGroup.add(pier);

        const frontPilaster = makeMesh(`kiosk_pilaster_${tag}`, pierBandGeo, matTrim);
        frontPilaster.position.set(sgn * 0.78, L.dadoH + pierH * 0.5, L.wallD * 0.5 + 0.012);
        animGroup.add(frontPilaster);

        const neonStrip = makeMesh(`kiosk_neon_strip_${tag}`, neonStripGeo, matNeon, false);
        neonStrip.position.set(sgn * 0.78, L.counterY + L.windowH * 0.5, L.wallD * 0.5 + 0.030);
        animGroup.add(neonStrip);
    }
    pierGeo.dispose();
    pierBandGeo.dispose();
    neonStripGeo.dispose();

    const bulkheadH = L.counterY - L.dadoH;
    const lowerBulkhead = markNamedPart(makeMesh(
        'kiosk_lower_bulkhead',
        makeRoundedBox(L.bayW, bulkheadH, L.wallD - 0.04, 0.010, { segments: 1, smoothness: sm, flatAxes: ['x'] }),
        matBody
    ));
    lowerBulkhead.position.set(0, L.dadoH + bulkheadH * 0.5, 0);
    animGroup.add(lowerBulkhead);

    const kickAccent = makeMesh(
        'kiosk_front_accent_band',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bayW - 0.08, 0.12, 0.032, 0.008, 1, sm)),
        matAccentPaint
    );
    kickAccent.position.set(0, L.dadoH + 0.14, L.wallD * 0.5 - 0.012);
    animGroup.add(kickAccent);

    const headerH = L.wallH - L.corniceH - L.windowTopY;
    const upperHeader = markNamedPart(makeMesh(
        'kiosk_upper_header',
        makeRoundedBox(L.bayW, headerH, L.wallD - 0.02, 0.010, { segments: 1, smoothness: sm, flatAxes: ['x'] }),
        matTrim
    ));
    upperHeader.position.set(0, L.windowTopY + headerH * 0.5, 0);
    animGroup.add(upperHeader);

    const marqueeFrameH = Math.min(headerH - 0.06, 0.36);
    const marqueeBox = markNamedPart(makeMesh(
        'kiosk_marquee_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bayW - 0.06, marqueeFrameH, 0.09, 0.012, 2, sm)),
        matTrim
    ));
    marqueeBox.position.set(0, L.windowTopY + headerH * 0.5, L.wallD * 0.5 + 0.035);
    animGroup.add(marqueeBox);
    mountSurfaceDecal('kiosk_marquee_screen', marqueeBox, matMarqueeDecal, [L.bayW - 0.14, marqueeFrameH - 0.06], {
        face: '+z', surfaceOffset: 0.0045
    });

    const cornice = markNamedPart(makeMesh(
        'kiosk_roof_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.10, 0.016, { segments: 1, smoothness: sm, flatAxes: ['x'] }),
        matTrim
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0.02);
    animGroup.add(cornice);

    const roofDeckInset = makeMesh(
        'kiosk_roof_deck_plate',
        makeRoundedBox(L.wallW - 0.18, 0.024, L.wallD - 0.12, 0.006, 1, sm),
        matBody
    );
    roofDeckInset.position.set(0, L.wallH + 0.004, 0.0);
    animGroup.add(roofDeckInset);

    // 2. Deep Recessed Service Bay & Interior Fixtures (Zero Blind-Sealed Door)
    const serviceBay = markNamedPart(makeMesh(
        'kiosk_service_bay',
        makeRecessedPanel(L.bayW - 0.02, L.windowH, 0.56, 0.055, 0.48, 0.012),
        matTrim
    ));
    serviceBay.position.set(0, L.counterY + L.windowH * 0.5, 0.02);
    serviceBay.userData.aoOccluder = false;
    animGroup.add(serviceBay);

    const interiorLight = makeMesh(
        'kiosk_bay_soffit_light',
        makeRoundedBox(L.bayW - 0.24, 0.028, 0.06, 0.006, 1, 2.2),
        matNeon, false
    );
    interiorLight.position.set(0, L.windowTopY - 0.072, 0.08);
    animGroup.add(interiorLight);

    const menuHousing = markNamedPart(makeMesh(
        'kiosk_menu_screen_box',
        makeRoundedBox(0.92, 0.46, 0.045, 0.008, 1, sm),
        matTrim
    ));
    menuHousing.position.set(0, L.counterY + 0.72, -0.14);
    animGroup.add(menuHousing);
    mountSurfaceDecal('kiosk_menu_screen_decal', menuHousing, matMenuDecal, [0.86, 0.40], {
        face: '+z', surfaceOffset: 0.0045
    });

    const menuGlass = makeMesh(
        'kiosk_menu_glass',
        makeRoundedBox(0.88, 0.42, 0.012, 0.004, 1, 2.2),
        matGlass, false
    );
    menuGlass.position.set(0, L.counterY + 0.72, -0.106);
    animGroup.add(menuGlass);

    // Interior Counter Ledge & Dispenser Props
    const counterSlab = markNamedPart(makeMesh(
        'kiosk_counter_slab',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bayW + 0.04, 0.064, 0.48, 0.014, 2, sm)),
        matMetal
    ));
    counterSlab.position.set(0, L.counterY + 0.016, 0.24);
    animGroup.add(counterSlab);

    const dispenserBody = makeMesh(
        'kiosk_interior_dispenser',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.34, 0.18, 0.014, 2, sm)),
        matAccentPaint
    );
    dispenserBody.position.set(-0.42, L.counterY + 0.20, -0.02);
    animGroup.add(dispenserBody);

    const canisterGeo = makeLatheProfile([[0, 0], [0.042, 0], [0.046, 0.03], [0.046, 0.18], [0.034, 0.21], [0, 0.21]], 12);
    for (const [ci, cx] of [[1, 0.34], [2, 0.46]]) {
        const canister = makeMesh(`kiosk_interior_canister_${ci}`, canisterGeo, matMetal);
        canister.position.set(cx, L.counterY + 0.042, -0.04);
        animGroup.add(canister);
    }
    canisterGeo.dispose();

    // 3. Articulated Hinged Armored Awning Shutter (Zeroed Rest Pose + Full Sweep Clearance)
    const shutterPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.windowTopY - 0.02, L.wallD * 0.5 - 0.015], {
        role: 'shutter_awning', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-100, 0] }, defaultOpenRatio: openAmount
    }));
    const shutterOff = makeOffsetGroup(shutterPivot, 'lid_open_offset', { rot: [-openAmount * 1.52, 0, 0] });

    const shutterW = L.bayW - 0.06;
    const shutterH = L.windowH - 0.04;
    const shutterPanel = markNamedPart(makeMesh(
        'kiosk_shutter_panel',
        bakeConvexEdgeHighlight(makeRoundedBox(shutterW, shutterH, 0.052, 0.012, 2, sm)),
        matTrim
    ));
    shutterPanel.position.set(0, -shutterH * 0.5, 0);
    shutterOff.add(shutterPanel);

    const slatGeo = makeRoundedBox(shutterW - 0.10, 0.042, 0.066, 0.006, 1, sm);
    for (let si = 0; si < 4; si++) {
        const slat = makeMesh(`kiosk_shutter_rib_${si + 1}`, slatGeo, matBody);
        slat.position.set(0, -0.18 - si * 0.24, 0.004);
        shutterOff.add(slat);
    }
    slatGeo.dispose();

    mountSurfaceDecal('kiosk_shutter_graphic', shutterPanel, matShutterDecal, [shutterW - 0.14, 0.54], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0, 0.06]
    });

    const shutterHandle = makeMesh(
        'kiosk_shutter_handle',
        makeRoundedBox(0.36, 0.032, 0.048, 0.008, 1, 2.4),
        matMetal
    );
    shutterHandle.position.set(0, -shutterH + 0.09, 0.038);
    shutterOff.add(shutterHandle);

    // 4. Secondary Prismatic Joint: Slide-Out Pickup Chute Drawer
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_pickup_pivot', animGroup, [0, L.dadoH + 0.42, L.wallD * 0.5 - 0.04], {
        role: 'drawer_slide', kind: 'prismatic_slide', order: 'XYZ', axes: ['z'],
        limitsMeters: { z: [0, 0.22] }, defaultOpenRatio: openAmount * 0.65
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_pickup_offset', [0, 0, 0], [0, 0, openAmount * 0.14]);
    const drawerBox = markNamedPart(makeMesh(
        'kiosk_pickup_tray',
        bakeConvexEdgeHighlight(makeRecessedPanel(0.56, 0.18, 0.24, 0.032, 0.12, 0.008, { upAxis: '+y' })),
        matMetal
    ));
    drawerBox.position.set(0, 0, -0.02);
    drawerOff.add(drawerBox);

    // 5. Hero Asymmetric Front & Side Details (Strictly Within |x| <= 0.96)
    const nfcBox = markNamedPart(makeMesh(
        'kiosk_nfc_terminal',
        bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.24, 0.09, 0.012, 2, sm)),
        matTrim
    ));
    nfcBox.position.set(-0.80, 1.18, L.wallD * 0.5 + 0.042);
    animGroup.add(nfcBox);
    mountSurfaceDecal('kiosk_nfc_screen', nfcBox, matPadDecal, [0.13, 0.13], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0, 0.02]
    });

    if (hasCounterRail) {
        const railY = L.counterY - 0.14;
        const railBar = markNamedPart(makeMesh(
            'kiosk_counter_rail_bar',
            makeRoundedBox(L.bayW - 0.10, 0.034, 0.034, 0.008, 1, 2.4),
            matMetal
        ));
        railBar.position.set(0, railY, L.wallD * 0.5 + 0.22);
        animGroup.add(railBar);

        const bollardGeo = makeLatheProfile([[0, 0], [L.rBollard + 0.016, 0], [L.rBollard + 0.016, 0.04], [L.rBollard, 0.06], [L.rBollard, railY], [0, railY]], 10);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const post = makeMesh(`kiosk_rail_post_${tag}`, bollardGeo, matTrim);
            post.position.set(sgn * 0.54, 0, L.wallD * 0.5 + 0.22);
            animGroup.add(post);

            makeStrutBetween(`kiosk_rail_brace_${tag}`, [sgn * 0.54, railY - 0.06, L.wallD * 0.5 + 0.20], [sgn * 0.54, railY - 0.06, L.wallD * 0.5 - 0.02], 0.016, matMetal, { embed: 0.015, parent: animGroup });
        }
        bollardGeo.dispose();
    }

    // 6. Back-3/4 Polish: Recessed Maintenance Hatch, Exhaust Louvers & Power Conduit
    const rearHatch = markNamedPart(makeMesh(
        'kiosk_rear_service_hatch',
        makeRecessedPanel(0.84, 1.12, 0.07, 0.05, 0.04, 0.008, { upAxis: '-z' }),
        matTrim
    ));
    rearHatch.position.set(0, 1.02, -L.wallD * 0.5 - 0.014);
    animGroup.add(rearHatch);

    const rearLouvreGeo = makeRoundedBox(0.76, 0.038, 0.036, 0.006, 1, sm);
    for (let li = 0; li < 4; li++) {
        const louvre = makeMesh(`kiosk_rear_louvre_${li + 1}`, rearLouvreGeo, matMetal);
        louvre.position.set(0, L.windowTopY + 0.14 + li * 0.08, -L.wallD * 0.5 - 0.012);
        animGroup.add(louvre);
    }
    rearLouvreGeo.dispose();

    const conduitPts = [
        [0.74, L.wallH - L.corniceH - 0.06, -L.wallD * 0.5 - 0.03],
        [0.74, 1.48, -L.wallD * 0.5 - 0.03],
        [0.64, 1.32, -L.wallD * 0.5 - 0.03],
        [0.64, L.dadoH + 0.08, -L.wallD * 0.5 - 0.03]
    ];
    const rearConduit = makeMesh('kiosk_rear_conduit', makeTaperedTube(conduitPts, L.rPipe, 14, 8), matMetal);
    animGroup.add(rearConduit);

    const junctionBox = makeMesh('kiosk_rear_junction_box', makeRoundedBox(0.22, 0.28, 0.09, 0.010, 1, sm), matAccentPaint);
    junctionBox.position.set(0.64, L.dadoH + 0.22, -L.wallD * 0.5 - 0.032);
    animGroup.add(junctionBox);

    // 7. Optional Roof HVAC Condenser, Comms Dish & Asymmetric Beacon Blade (Top-Down + Silhouette)
    if (hasRoofUnit) {
        const hvacUnit = markNamedPart(makeMesh(
            'kiosk_roof_hvac',
            bakeConvexEdgeHighlight(makeRoundedBox(0.74, 0.30, 0.44, 0.018, 2, sm)),
            matBody
        ));
        hvacUnit.position.set(-0.34, L.wallH + 0.15, -0.02);
        animGroup.add(hvacUnit);

        const fanRingGeo = new THREE.TorusGeometry(L.rFan, 0.018, 6, 14);
        for (const [fi, fx] of [[1, -0.52], [2, -0.16]]) {
            const fanRing = makeMesh(`kiosk_hvac_fan_ring_${fi}`, fanRingGeo, matTrim);
            fanRing.rotation.x = Math.PI * 0.5;
            fanRing.position.set(fx, L.wallH + 0.302, -0.02);
            animGroup.add(fanRing);
        }
        fanRingGeo.dispose();

        const commsMast = makeMesh(
            'kiosk_roof_comms_mast',
            makeLatheProfile([[0, 0], [0.055, 0], [0.045, 0.06], [0.022, 0.08], [0.016, 0.54], [0, 0.54]], 10),
            matMetal
        );
        commsMast.position.set(0.56, L.wallH - 0.01, -0.08);
        animGroup.add(commsMast);

        const dishGeo = makeLatheProfile([[0, 0], [0.04, 0.01], [L.rDish, 0.055], [L.rDish + 0.01, 0.065], [L.rDish - 0.015, 0.068], [0, 0.022]], 14);
        const commsDish = makeMesh('kiosk_roof_comms_dish', dishGeo, matAccentPaint);
        commsDish.position.set(0.56, L.wallH + 0.34, -0.02);
        commsDish.rotation.set(0.95, -0.35, 0);
        animGroup.add(commsDish);
        dishGeo.dispose();

        const beaconTip = makeMesh('kiosk_roof_beacon_tip', makeRoundedBox(0.044, 0.072, 0.044, 0.010, 1, 2.2), matNeon, false);
        beaconTip.position.set(0.56, L.wallH + 0.56, -0.08);
        animGroup.add(beaconTip);

        const roofPipePts = [[-0.02, L.wallH + 0.08, -0.04], [0.24, L.wallH + 0.05, -0.06], [0.54, L.wallH + 0.05, -0.08]];
        const roofPipe = makeMesh('kiosk_roof_cable_conduit', makeTaperedTube(roofPipePts, 0.018, 10, 8), matTrim);
        animGroup.add(roofPipe);
    }

    // 8. Standard Modular Snap Sockets, Interactive Counter Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('interior_socket', animGroup, [0, L.counterY + 0.048, 0.08], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('slot_1', animGroup, [-0.36, L.counterY + 0.048, 0.34], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_2', animGroup, [0.36, L.counterY + 0.048, 0.34], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', animGroup, [0, L.wallH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([dadoPlinth, lowerBulkhead, upperHeader, cornice], {
        name: 'col_kiosk_main', type: 'box', parentNode: animGroup, layer: 'architecture'
    });
    addAutoCollider(shutterPanel, {
        name: 'col_shutter_awning', type: 'box', parentNode: shutterOff, layer: 'mechanism'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}