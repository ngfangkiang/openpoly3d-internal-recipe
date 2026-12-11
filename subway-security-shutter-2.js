// Asset: subway_security_shutter | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2m modular subway entrance rolling security shutter with vertical prismatic curtain & override lever.
// Rig: hinge_mechanism (shutter_curtain_pivot prismatic_slide + override_lever_pivot rigid_pivot) | Grid: 2.0m locked.

export const meta = {
    id: 'subway_security_shutter',
    name: 'Subway Security Shutter',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'rolling_security_shutter', 'key_override_switch', 'tiling_wall'],
    sceneTags: ['subway', 'metro', 'shutter', 'security', 'gate', 'modular', 'transit', 'urban'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'metro_slate', options: ['metro_slate', 'transit_yellow', 'ceramic_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        slatStyle: { type: 'select', group: 'structure', default: 'perforated_grille', options: ['solid_corrugated', 'perforated_grille'] },
        hasSafetyKit: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Metro Grille Gate',
            values: { colorway: 'metro_slate', accentColor: '', wallHeight: 3.0, slatStyle: 'perforated_grille', hasSafetyKit: true, openAmount: 0.25, nightMode: false }
        },
        compact_min: {
            label: 'Low Solid Shutter',
            values: { colorway: 'metro_slate', accentColor: '', wallHeight: 2.6, slatStyle: 'solid_corrugated', hasSafetyKit: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Open Transit Gate',
            values: { colorway: 'transit_yellow', accentColor: '', wallHeight: 3.4, slatStyle: 'perforated_grille', hasSafetyKit: true, openAmount: 0.85, nightMode: false }
        },
        night_or_state: {
            label: 'After-Hours Lockdown',
            values: { colorway: 'metro_slate', accentColor: '#FF9E2C', wallHeight: 3.0, slatStyle: 'solid_corrugated', hasSafetyKit: true, openAmount: 0.0, nightMode: true }
        },
        alt_silhouette: {
            label: 'Ceramic Tile Passage',
            values: { colorway: 'ceramic_white', accentColor: '#00E5FF', wallHeight: 3.2, slatStyle: 'solid_corrugated', hasSafetyKit: false, openAmount: 0.5, nightMode: false }
        }
    },
    relatedAssets: ['subway_ticket_turnstile', 'metro_platform_bench', 'subway_route_lightbox', 'metro_emergency_phone_box'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['metro_slate', 'transit_yellow', 'ceramic_white'], 'metro_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const slatStyle = pick(options.slatStyle, ['solid_corrugated', 'perforated_grille'], 'perforated_grille');
    const hasSafetyKit = options.hasSafetyKit !== undefined ? Boolean(options.hasSafetyKit) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, slatStyle, hasSafetyKit, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        metro_slate: {
            wall: '#7C8592', tileBand: '#2F5D8A', trim: '#3D444E',
            steel: '#B2BECB', shutter: '#8F9AA8', hazard: '#E5A926',
            lever: '#C93B4B', glow: '#FF9E2C', status: '#2EE59D'
        },
        transit_yellow: {
            wall: '#6C737E', tileBand: '#D99B26', trim: '#333942',
            steel: '#BAC5D1', shutter: '#848E9B', hazard: '#F0B429',
            lever: '#C93B4B', glow: '#FF9E2C', status: '#00E5FF'
        },
        ceramic_white: {
            wall: '#D8DEE6', tileBand: '#2B7A6F', trim: '#464F5B',
            steel: '#B8C4D0', shutter: '#9AA6B4', hazard: '#E5A926',
            lever: '#C93B4B', glow: '#00E5FF', status: '#2EE59D'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.metro_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH: 0.38,
        corniceH: 0.18,
        openingW: 1.44,
        openingH: 2.12,
        pierW: 0.28,
        railW: 0.068,
        railD: 0.082,
        drumW: 1.62,
        drumH: 0.30,
        drumD: 0.24,
        shutterZ: 0.08,
        maxSlideY: 1.90,
        slatStepY: 0.135,
        bottomBarH: 0.088,
        smooth: roleProfile.smoothness || 2.45
    });

    const matWall = makeMat('mat_subway_wall', 'stone_mineral', {
        color: pal.wall, roughness: 0.86, metalness: 0.02,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone'
    });
    const matTileBand = makeMat('mat_subway_tile', 'primary_surface', {
        color: pal.tileBand, roughness: 0.42, metalness: 0.04,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_subway_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.84,
        aoYRange: [0, L.wallH]
    });
    const matSteel = makeMat('mat_subway_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matShutter = makeMat('mat_shutter_slat', 'metal_hardware', {
        color: pal.shutter, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86,
        microTexture: true, microKind: 'panel_lines'
    });
    const matLever = makeMat('mat_override_lever', 'cloth_accent', {
        color: pal.lever, roughness: 0.44, metalness: 0.12
    });
    const matBeaconGlass = makeMat('mat_beacon_glass', 'glass_clear', {
        color: glowHex, roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.46, depthWrite: false
    });
    const matGlow = makeMat('mat_subway_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    const matStatusLed = makeMat('mat_status_led', 'emissive_core', {
        color: pal.status, roughness: 0.14, metalness: 0.05,
        emissive: pal.status, emissiveIntensity: nightMode ? 1.45 : 0.45,
        dayEmissive: pal.status, dayEmissiveIntensity: 0.45,
        nightEmissive: pal.status, nightEmissiveIntensity: 1.45
    });

    const decalHeaderSign = makeCanvasDecal('decal_metro_header', (ctx, w, h) => {
        ctx.fillStyle = '#1E242C';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.tileBand;
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#181E26';
        ctx.fillRect(16, 16, w - 32, h - 32);
        ctx.fillStyle = pal.hazard;
        ctx.beginPath();
        ctx.arc(60, h * 0.5, 28, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#181E26';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('M', 60, h * 0.52, 46);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('SECURITY GATE 04', 106, h * 0.40, w - 134);
        ctx.fillStyle = pal.hazard;
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('KEEP CLEAR · AUTOMATIC SHUTTER', 106, h * 0.72, w - 134);
    }, { width: 512, height: 128, roughness: 0.36, metalness: 0.12 });

    const decalHazardBar = makeCanvasDecal('decal_hazard_bar', (ctx, w, h) => {
        ctx.fillStyle = '#1E232A';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.hazard;
        const stripeW = 36;
        for (let x = -h; x < w + h; x += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(x, h);
            ctx.lineTo(x + stripeW, h);
            ctx.lineTo(x + stripeW + h, 0);
            ctx.lineTo(x + h, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#12161B';
        ctx.lineWidth = 6;
        ctx.strokeRect(3, 3, w - 6, h - 6);
    }, { width: 512, height: 64, roughness: 0.46, metalness: 0.14 });

    const decalCtrlPlate = makeCanvasDecal('decal_ctrl_plate', (ctx, w, h) => {
        ctx.fillStyle = '#252B33';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.hazard;
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('GATE CTRL', w * 0.5, 42, w - 32);
        ctx.fillStyle = pal.hazard;
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('KEY OVERRIDE', w * 0.5, h - 34, w - 32);
    }, { width: 256, height: 256, roughness: 0.40, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.metro_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_subway_wall) matByName.mat_subway_wall.color.set(p.wall);
        if (matByName.mat_subway_tile) matByName.mat_subway_tile.color.set(p.tileBand);
        if (matByName.mat_subway_trim) matByName.mat_subway_trim.color.set(p.trim);
        if (matByName.mat_subway_steel) matByName.mat_subway_steel.color.set(p.steel);
        if (matByName.mat_shutter_slat) matByName.mat_shutter_slat.color.set(p.shutter);
        if (matByName.mat_beacon_glass) matByName.mat_beacon_glass.color.set(g);
        if (matByName.mat_subway_glow) {
            matByName.mat_subway_glow.color.set(g);
            setDayEmissive(matByName.mat_subway_glow, g, 0.32);
            setNightEmissive(matByName.mat_subway_glow, g, 1.65);
        }
        if (matByName.mat_status_led) {
            matByName.mat_status_led.color.set(p.status);
            setDayEmissive(matByName.mat_status_led, p.status, 0.45);
            setNightEmissive(matByName.mat_status_led, p.status, 1.45);
        }
    });

    // 1. Primary 2.000m Locked Structural Portal (Piers, Header, Cornice, Dado, Tile Bands)
    const pierH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(L.pierW, pierH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(L.pierW - 0.014, L.dadoH, L.wallD + 0.028, 0.010, 1, L.smooth);
    const tileStripeGeo = makeRoundedBox(L.pierW - 0.018, 0.24, L.wallD + 0.018, 0.008, 1, L.smooth);
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.openingH, L.railD, 0.008, 1, 2.6));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - L.pierW * 0.5);

        const pier = markNamedPart(makeMesh(`subway_pier_${tag}`, pierGeo, matWall));
        pier.position.set(pierX, pierH * 0.5, 0);
        animGroup.add(pier);

        const dado = makeMesh(`subway_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(pierX, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const tileBand = makeMesh(`subway_tile_band_${tag}`, tileStripeGeo, matTileBand);
        tileBand.position.set(pierX, 1.66, 0);
        animGroup.add(tileBand);

        const guideRail = markNamedPart(makeMesh(`shutter_guide_rail_${tag}`, railGeo, matSteel));
        guideRail.position.set(sgn * (L.openingW * 0.5 - L.railW * 0.5), L.openingH * 0.5, L.shutterZ);
        animGroup.add(guideRail);

        const bumper = makeMesh(`guide_floor_bumper_${tag}`, makeRoundedBox(0.084, 0.14, 0.11, 0.010, 1, 2.5), matTrim);
        bumper.position.set(sgn * (L.openingW * 0.5 - 0.042), 0.07, L.shutterZ);
        animGroup.add(bumper);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    tileStripeGeo.dispose();
    railGeo.dispose();

    const headerH = L.wallH - L.corniceH - L.openingH;
    const headerMesh = markNamedPart(makeMesh('subway_header', makeRoundedBox(L.openingW, headerH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }), matWall));
    headerMesh.position.set(0, L.openingH + headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const rearAccessHatch = makeMesh('header_rear_hatch', makeRecessedPanel(0.92, Math.min(headerH - 0.08, 0.34), 0.042, 0.045, 0.024, 0.008, { upAxis: '-z' }), matTrim);
    rearAccessHatch.position.set(0, L.openingH + headerH * 0.5, -L.wallD * 0.5 - 0.016);
    animGroup.add(rearAccessHatch);

    const cornice = markNamedPart(makeMesh('subway_cornice', makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.06, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }), matTrim));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const topConduit = makeMesh('roof_conduit_pipe', makeRoundedBox(1.86, 0.044, 0.056, 0.010, 1, 2.5), matSteel);
    topConduit.position.set(0, L.wallH + 0.022, -0.04);
    animGroup.add(topConduit);

    const roofJunction = makeMesh('roof_junction_box', makeRoundedBox(0.24, 0.082, 0.16, 0.012, 1, 2.5), matTrim);
    roofJunction.position.set(-0.52, L.wallH + 0.041, -0.02);
    animGroup.add(roofJunction);

    const thresholdPlate = markNamedPart(makeMesh('floor_threshold_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.openingW, 0.018, L.wallD + 0.04, 0.006, 1, 2.6)), matSteel));
    thresholdPlate.position.set(0, 0.009, 0);
    animGroup.add(thresholdPlate);

    const lockCatch = makeMesh('floor_lock_catch', makeRoundedBox(0.14, 0.022, 0.072, 0.005, 1, 2.6), matTrim);
    lockCatch.position.set(0, 0.011, L.shutterZ);
    animGroup.add(lockCatch);

    // 2. Motorized Overhead Shutter Housing Drum & Side Drive Motor (Asymmetric Detail)
    const drumY = L.openingH + L.drumH * 0.5 - 0.02;
    const drumZ = L.wallD * 0.5 + L.drumD * 0.5 - 0.04;
    const drumProfile = [
        [-L.drumD * 0.5, -L.drumH * 0.5],
        [L.drumD * 0.5, -L.drumH * 0.5],
        [L.drumD * 0.5, L.drumH * 0.24],
        [L.drumD * 0.22, L.drumH * 0.5],
        [-L.drumD * 0.5, L.drumH * 0.5]
    ];
    const drumGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(drumProfile, L.drumW, 0.012, { axis: 'x', cornerRadius: 0.014, bevelSegments: 2 }));
    const drumHousing = markNamedPart(makeMesh('shutter_drum_housing', drumGeo, matTrim));
    drumHousing.position.set(0, drumY, drumZ);
    animGroup.add(drumHousing);
    drumGeo.dispose();

    const signMountPanel = makeMesh('header_sign_panel', makeRoundedBox(L.drumW - 0.16, 0.17, 0.024, 0.006, 1, 2.6), matTrim);
    signMountPanel.position.set(0, drumY - 0.025, drumZ + L.drumD * 0.5 + 0.008);
    animGroup.add(signMountPanel);
    mountSurfaceDecal('decal_header_front', signMountPanel, decalHeaderSign, [L.drumW - 0.20, 0.145], { face: '+z', surfaceOffset: 0.0045 });

    const ledStrip = makeMesh('header_status_strip', makeRoundedBox(L.drumW - 0.24, 0.024, 0.022, 0.006, 1, 2.4), matGlow, false);
    ledStrip.position.set(0, drumY + L.drumH * 0.5 - 0.032, drumZ + L.drumD * 0.22 + 0.028);
    animGroup.add(ledStrip);

    const motorGeo = makeLatheProfile([[0, -0.09], [0.075, -0.09], [0.088, -0.06], [0.088, 0.06], [0.072, 0.09], [0, 0.09]], 14);
    const motorHousing = markNamedPart(makeMesh('shutter_drive_motor', motorGeo, matSteel));
    motorHousing.rotation.z = Math.PI * 0.5;
    motorHousing.position.set(-L.drumW * 0.5 - 0.068, drumY - 0.01, drumZ - 0.02);
    animGroup.add(motorHousing);
    motorGeo.dispose();

    const bracketGeo = makeRoundedBox(0.034, L.drumH + 0.04, L.drumD + 0.02, 0.006, 1, 2.6);
    for (const sgn of [-1, 1]) {
        const endCap = makeMesh(`drum_end_bracket_${sgn > 0 ? 'l' : 'r'}`, bracketGeo, matSteel);
        endCap.position.set(sgn * (L.drumW * 0.5 + 0.008), drumY, drumZ);
        animGroup.add(endCap);
    }
    bracketGeo.dispose();

    // 3. Articulated Rolling Security Shutter Curtain (Prismatic Slide Pivot)
    const shutterPivot = markNamedPart(mountPivotAtLocal('shutter_curtain_pivot', animGroup, [0, 0, L.shutterZ], {
        role: 'shutter_slide',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [0, L.maxSlideY] },
        defaultOpenRatio: openAmount
    }));
    const slideY = openAmount * L.maxSlideY;
    const shutterOff = makeOffsetGroup(shutterPivot, 'shutter_slide_offset', [0, 0, 0], [0, slideY, 0]);

    const curtainW = L.openingW - L.railW * 2 + 0.028;
    const bottomBar = markNamedPart(makeMesh('shutter_bottom_bar', bakeConvexEdgeHighlight(makeRoundedBox(curtainW, L.bottomBarH, 0.056, 0.008, 1, 2.6)), matTrim));
    bottomBar.position.set(0, L.bottomBarH * 0.5 + 0.014, 0);
    shutterOff.add(bottomBar);
    mountSurfaceDecal('decal_bottom_hazard', bottomBar, decalHazardBar, [curtainW - 0.08, L.bottomBarH * 0.62], { face: '+z', surfaceOffset: 0.0045 });
    mountSurfaceDecal('decal_bottom_hazard_back', bottomBar, decalHazardBar, [curtainW - 0.08, L.bottomBarH * 0.62], { face: '-z', surfaceOffset: 0.0045 });

    const lockCore = makeMesh('shutter_center_lock', makeRoundedBox(0.11, 0.052, 0.072, 0.008, 1, 2.5), matSteel);
    lockCore.position.set(0, L.bottomBarH * 0.5 + 0.014, 0);
    shutterOff.add(lockCore);

    const handleGeo = makeRoundedBox(0.14, 0.022, 0.044, 0.006, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const handle = makeMesh(`shutter_lift_handle_${sgn > 0 ? 'l' : 'r'}`, handleGeo, matSteel);
        handle.position.set(sgn * 0.42, L.bottomBarH * 0.5 + 0.014, 0.036);
        shutterOff.add(handle);
    }
    handleGeo.dispose();

    const visibleCurtainH = Math.max(0.0, L.openingH - slideY - L.bottomBarH - 0.014);
    const slatCount = Math.max(1, Math.floor(visibleCurtainH / L.slatStepY));
    const solidSlatGeo = makeRoundedBox(curtainW, L.slatStepY - 0.010, 0.034, 0.006, 1, 2.5);
    const ribGeo = makeRoundedBox(curtainW - 0.04, 0.022, 0.044, 0.004, 1, 2.6);
    const grilleBarGeo = makeRoundedBox(curtainW, 0.024, 0.024, 0.005, 1, 2.5);
    const grilleLinkGeo = makeRoundedBox(0.022, L.slatStepY - 0.018, 0.032, 0.005, 1, 2.5);

    for (let i = 0; i < slatCount; i++) {
        const localY = L.bottomBarH + 0.014 + (i + 0.5) * L.slatStepY;
        if (localY + L.slatStepY * 0.5 > L.openingH - slideY + 0.03) break;
        const isGrilleRow = slatStyle === 'perforated_grille' && i >= 2 && i < slatCount - 1;
        if (isGrilleRow) {
            const gBar = makeMesh(`shutter_grille_bar_${i + 1}`, grilleBarGeo, matSteel);
            gBar.position.set(0, localY, 0);
            shutterOff.add(gBar);
            const stagger = (i % 2) * 0.14;
            for (const lx of [-0.48 + stagger, -0.14 + stagger, 0.20 + stagger, 0.48 - stagger * 0.5]) {
                const link = makeMesh(`shutter_grille_link_${i + 1}_${Math.round((lx + 1) * 10)}`, grilleLinkGeo, matTrim);
                link.position.set(lx, localY, 0);
                shutterOff.add(link);
            }
        } else {
            const slat = makeMesh(`shutter_slat_${i + 1}`, solidSlatGeo, matShutter);
            slat.position.set(0, localY, 0);
            shutterOff.add(slat);
            if (i % 2 === 0) {
                const rib = makeMesh(`shutter_slat_rib_${i + 1}`, ribGeo, matSteel);
                rib.position.set(0, localY, 0);
                shutterOff.add(rib);
            }
        }
    }
    solidSlatGeo.dispose();
    ribGeo.dispose();
    grilleBarGeo.dispose();
    grilleLinkGeo.dispose();

    // 4. Optional Safety Kit: Control Box, Override Lever, Beacon & Intercom
    if (hasSafetyKit) {
        const ctrlX = L.wallW * 0.5 - L.pierW * 0.5;
        const ctrlY = 1.24;
        const ctrlZ = L.wallD * 0.5 + 0.038;
        const ctrlBox = markNamedPart(makeMesh('gate_control_box', makeRecessedPanel(0.18, 0.26, 0.088, 0.020, 0.024, 0.008), matTrim));
        ctrlBox.position.set(ctrlX, ctrlY, ctrlZ);
        animGroup.add(ctrlBox);
        mountSurfaceDecal('decal_ctrl_front', ctrlBox, decalCtrlPlate, [0.14, 0.18], { face: '+z', insideRecess: true, recessDepth: 0.024, surfaceOffset: 0.004 });

        const ledGreen = makeMesh('ctrl_led_status', makeRoundedBox(0.024, 0.024, 0.018, 0.005, 1, 2.2), matStatusLed, false);
        ledGreen.position.set(ctrlX - 0.036, ctrlY + 0.088, ctrlZ + 0.044);
        const ledAmber = makeMesh('ctrl_led_alert', makeRoundedBox(0.024, 0.024, 0.018, 0.005, 1, 2.2), matGlow, false);
        ledAmber.position.set(ctrlX + 0.036, ctrlY + 0.088, ctrlZ + 0.044);
        animGroup.add(ledGreen, ledAmber);

        const leverPivot = markNamedPart(mountPivotAtLocal('override_lever_pivot', animGroup, [ctrlX + 0.092, ctrlY, ctrlZ], {
            role: 'emergency_override_lever',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-45, 45] },
            defaultOpenRatio: openAmount
        }));
        const leverAng = (openAmount - 0.5) * 1.15;
        const leverOff = makeOffsetGroup(leverPivot, 'override_lever_offset', { rot: [leverAng, 0, 0] });
        const leverArm = makeMesh('override_lever_arm', makeRoundedBox(0.024, 0.14, 0.024, 0.005, 1, 2.4), matSteel);
        leverArm.position.set(0.016, 0.055, 0);
        const leverGrip = makeMesh('override_lever_grip', makeRoundedBox(0.042, 0.054, 0.042, 0.010, 1, 2.2), matLever);
        leverGrip.position.set(0.018, 0.125, 0);
        leverOff.add(leverArm, leverGrip);

        const ctrlConduit = makeStrutBetween('ctrl_conduit_pipe', [ctrlX, ctrlY + 0.12, ctrlZ - 0.015], [ctrlX, drumY, drumZ - 0.04], 0.016, matSteel, { embed: 0.015, parent: animGroup });
        ctrlConduit.castShadow = true;

        const intercomX = -ctrlX;
        const intercom = markNamedPart(makeMesh('subway_intercom_box', makeRecessedPanel(0.16, 0.22, 0.072, 0.018, 0.018, 0.008), matSteel));
        intercom.position.set(intercomX, 1.38, L.wallD * 0.5 + 0.030);
        animGroup.add(intercom);
        const intercomBtn = makeMesh('intercom_call_btn', makeRoundedBox(0.044, 0.044, 0.020, 0.008, 1, 2.2), matLever);
        intercomBtn.position.set(intercomX, 1.33, L.wallD * 0.5 + 0.058);
        animGroup.add(intercomBtn);

        const beaconX = L.drumW * 0.5 - 0.16;
        const beaconBaseY = drumY + L.drumH * 0.5;
        const beaconBase = makeMesh('beacon_mount_base', makeLatheProfile([[0, 0], [0.058, 0], [0.054, 0.032], [0, 0.032]], 12), matTrim);
        beaconBase.position.set(beaconX, beaconBaseY - 0.008, drumZ - 0.02);
        const beaconCore = makeMesh('beacon_lamp_core', makeLatheProfile([[0, 0], [0.026, 0], [0.028, 0.068], [0.016, 0.088], [0, 0.088]], 10), matGlow, false);
        beaconCore.position.set(beaconX, beaconBaseY + 0.020, drumZ - 0.02);
        const beaconDome = markNamedPart(makeMesh('beacon_glass_dome', makeLatheProfile([[0, 0], [0.046, 0], [0.046, 0.078], [0.034, 0.106], [0, 0.114]], 14), matBeaconGlass, false));
        beaconDome.position.set(beaconX, beaconBaseY + 0.020, drumZ - 0.02);
        animGroup.add(beaconBase, beaconCore, beaconDome);
    }

    // 5. Standard Modular 2m Sockets & Pass-Through Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [-(L.wallW * 0.5 - L.pierW * 0.5), 1.88, L.wallD * 0.5 + 0.01], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_pier_l', type: 'box', parentNode: animGroup,
        center: [L.wallW * 0.5 - L.pierW * 0.5, L.wallH * 0.5, 0],
        halfExtents: [L.pierW * 0.5, L.wallH * 0.5, L.wallD * 0.5], layer: 'architecture'
    });
    addCollider({
        name: 'col_pier_r', type: 'box', parentNode: animGroup,
        center: [-(L.wallW * 0.5 - L.pierW * 0.5), L.wallH * 0.5, 0],
        halfExtents: [L.pierW * 0.5, L.wallH * 0.5, L.wallD * 0.5], layer: 'architecture'
    });
    addCollider({
        name: 'col_header_drum', type: 'box', parentNode: animGroup,
        center: [0, L.openingH + (L.wallH - L.openingH) * 0.5, 0.05],
        halfExtents: [L.wallW * 0.5, (L.wallH - L.openingH) * 0.5, (L.wallD + L.drumD) * 0.5], layer: 'architecture'
    });
    addCollider({
        name: 'col_shutter_curtain', type: 'box', parentNode: shutterOff,
        center: [0, Math.max(0.05, (L.openingH - slideY) * 0.5), 0],
        halfExtents: [L.openingW * 0.48, Math.max(0.05, (L.openingH - slideY) * 0.5), 0.035], layer: 'mechanism'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}