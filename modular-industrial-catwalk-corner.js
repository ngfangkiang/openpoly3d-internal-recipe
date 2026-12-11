// Asset: modular_industrial_catwalk_corner | Pack: warehouse_logistics | OpenPoly3D V1.0 Recipe
// 2.0m x 2.0m Grid-Locked Industrial 90-Degree Catwalk Corner (Static Modular Deck + L-Railings + Conduit/Signage)
// AlignMode: locked | Pivot: bottom-center | Roughness Ladder: 0.12 -> 0.88 | Zero Coplanar Overlap

export const meta = {
    id: 'modular_industrial_catwalk_corner',
    name: 'Modular Industrial Catwalk Corner',
    pack: 'warehouse_logistics',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_platform', 'corner_turn'],
    sceneTags: ['industrial', 'warehouse', 'catwalk', 'modular', 'corner', 'platform', 'railing', 'hazard'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 34, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'factory_steel', options: ['factory_steel', 'hazard_yellow', 'rust_foundry'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        railHeight: { type: 'number', group: 'proportion', default: 1.05, min: 0.90, max: 1.25, step: 0.05 },
        deckThickness: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.32, step: 0.02 },
        hasCornerConduit: { type: 'boolean', group: 'structure', default: true },
        hasSafetySignage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Factory Steel Corner',
            values: { colorway: 'factory_steel', accentColor: '', railHeight: 1.05, deckThickness: 0.24, hasCornerConduit: true, hasSafetySignage: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Catwalk',
            values: { colorway: 'factory_steel', accentColor: '', railHeight: 0.90, deckThickness: 0.18, hasCornerConduit: false, hasSafetySignage: false, nightMode: false }
        },
        grand_max: {
            label: 'Heavy Hazard Corner',
            values: { colorway: 'hazard_yellow', accentColor: '', railHeight: 1.25, deckThickness: 0.32, hasCornerConduit: true, hasSafetySignage: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Shift Strobe',
            values: { colorway: 'factory_steel', accentColor: '#FF9E2C', railHeight: 1.10, deckThickness: 0.24, hasCornerConduit: true, hasSafetySignage: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Foundry Signed Turn',
            values: { colorway: 'rust_foundry', accentColor: '#00E5FF', railHeight: 1.00, deckThickness: 0.28, hasCornerConduit: false, hasSafetySignage: true, nightMode: false }
        }
    },
    relatedAssets: [
        'modular_industrial_catwalk_straight',
        'modular_industrial_catwalk_stairs',
        'modular_warehouse_pallet_rack',
        'industrial_overhead_gantry_crane'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['factory_steel', 'hazard_yellow', 'rust_foundry'], 'factory_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const railHeight = clamp(options.railHeight, 0.90, 1.25, 1.05);
    const deckThickness = clamp(options.deckThickness, 0.18, 0.32, 0.24);
    const hasCornerConduit = options.hasCornerConduit !== undefined ? Boolean(options.hasCornerConduit) : true;
    const hasSafetySignage = options.hasSafetySignage !== undefined ? Boolean(options.hasSafetySignage) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, railHeight, deckThickness, hasCornerConduit, hasSafetySignage, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        factory_steel: {
            steel: '#5A6573',
            grate: '#363D47',
            hazard: '#E5A924',
            rubber: '#2B3038',
            hardware: '#B4C0CC',
            pipe: '#3F6B8C',
            valve: '#C93B4B',
            glow: '#FF9E2C'
        },
        hazard_yellow: {
            steel: '#49525E',
            grate: '#2E343D',
            hazard: '#F2B81B',
            rubber: '#252930',
            hardware: '#C2CCD6',
            pipe: '#D47B2A',
            valve: '#C93B4B',
            glow: '#FF9E2C'
        },
        rust_foundry: {
            steel: '#6B5548',
            grate: '#3E3634',
            hazard: '#D4892E',
            rubber: '#302A28',
            hardware: '#9AA3AD',
            pipe: '#4F5E5B',
            valve: '#B84339',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.factory_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        tileSpan: 2.0,
        halfSpan: 1.0,
        deckH: deckThickness,
        railH: railHeight,
        totalH: deckThickness + railHeight + (hasSafetySignage ? 0.24 : 0.04),
        beamW: 0.12,
        flangeH: 0.032,
        kickH: 0.14,
        kickT: 0.026,
        railInset: 0.90,
        postW: 0.056,
        rRail: 0.024,
        rMidRail: 0.018,
        rPipe: 0.028,
        rBolt: 0.011,
        rBeacon: 0.044,
        rValve: 0.078,
        smooth: roleProfile.smoothness || 2.4
    });

    const aoRange = [0, L.totalH];
    const matSteel = makeMat('mat_catwalk_steel', 'primary_surface', {
        color: pal.steel,
        roughness: 0.36,
        metalness: 0.54,
        hdrMetalness: 0.84,
        microTexture: true,
        microKind: 'metal',
        weathering: 'subtle',
        aoYRange: aoRange
    });
    const matGrate = makeMat('mat_catwalk_grate', 'secondary_trim', {
        color: pal.grate,
        roughness: 0.62,
        metalness: 0.36,
        hdrMetalness: 0.64,
        microTexture: true,
        microKind: 'panel_lines',
        weathering: 'subtle',
        aoYRange: aoRange
    });
    const matHazard = makeMat('mat_catwalk_hazard', 'secondary_trim', {
        color: pal.hazard,
        roughness: 0.48,
        metalness: 0.12,
        hdrMetalness: 0.24,
        weathering: 'subtle',
        aoYRange: aoRange
    });
    const matRubber = makeMat('mat_catwalk_rubber', 'stone_mineral', {
        color: pal.rubber,
        roughness: 0.88,
        metalness: 0.02,
        microTexture: true,
        microKind: 'rubber',
        aoYRange: aoRange
    });
    const matHardware = makeMat('mat_catwalk_hardware', 'metal_hardware', {
        color: pal.hardware,
        roughness: 0.26,
        metalness: 0.58,
        hdrMetalness: 0.90,
        aoYRange: aoRange
    });
    const matPipe = makeMat('mat_catwalk_pipe', 'primary_surface', {
        color: pal.pipe,
        roughness: 0.42,
        metalness: 0.42,
        hdrMetalness: 0.72,
        weathering: 'subtle',
        aoYRange: aoRange
    });
    const matValve = makeMat('mat_catwalk_valve', 'cloth_accent', {
        color: pal.valve,
        roughness: 0.44,
        metalness: 0.18,
        hdrMetalness: 0.34,
        aoYRange: aoRange
    });
    const matGlass = makeMat('mat_catwalk_glass', 'glass_clear', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.10,
        transparent: true,
        opacity: 0.44,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matEmissive = makeMat('mat_catwalk_emissive', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const decalHazardMat = makeCanvasDecal('decal_catwalk_hazard_stripe', (ctx, w, h) => {
        ctx.fillStyle = '#EAB308';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1E2229';
        const stripeW = h * 0.72;
        for (let x = -h; x < w + h; x += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(x, h);
            ctx.lineTo(x + stripeW, h);
            ctx.lineTo(x + stripeW + h * 0.85, 0);
            ctx.lineTo(x + h * 0.85, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#111418';
        ctx.lineWidth = Math.max(4, h * 0.08);
        ctx.strokeRect(2, 2, w - 4, h - 4);
    }, { width: 512, height: 128, roughness: 0.56, metalness: 0.06, transparent: false });

    const decalSignMat = makeCanvasDecal('decal_catwalk_caution_sign', (ctx, w, h) => {
        ctx.fillStyle = '#F2B81B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1A1E24';
        ctx.lineWidth = 14;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#1A1E24';
        ctx.fillRect(22, 22, w - 44, 54);
        ctx.fillStyle = '#F2B81B';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CAUTION', w * 0.5, 50, w - 64);

        ctx.beginPath();
        ctx.moveTo(w * 0.5, 92);
        ctx.lineTo(w * 0.72, 168);
        ctx.lineTo(w * 0.28, 168);
        ctx.closePath();
        ctx.lineWidth = 8;
        ctx.strokeStyle = '#1A1E24';
        ctx.stroke();
        ctx.fillStyle = '#1A1E24';
        ctx.font = 'bold 46px sans-serif';
        ctx.fillText('!', w * 0.5, 144, 48);

        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('SECTOR B-04', w * 0.5, 200, w - 48);
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('WATCH CORNER STEP', w * 0.5, 228, w - 48);
    }, { width: 256, height: 256, roughness: 0.52, metalness: 0.08, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.factory_steel;
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_catwalk_steel) matByName.mat_catwalk_steel.color.set(p.steel);
        if (matByName.mat_catwalk_grate) matByName.mat_catwalk_grate.color.set(p.grate);
        if (matByName.mat_catwalk_hazard) matByName.mat_catwalk_hazard.color.set(p.hazard);
        if (matByName.mat_catwalk_rubber) matByName.mat_catwalk_rubber.color.set(p.rubber);
        if (matByName.mat_catwalk_hardware) matByName.mat_catwalk_hardware.color.set(p.hardware);
        if (matByName.mat_catwalk_pipe) matByName.mat_catwalk_pipe.color.set(p.pipe);
        if (matByName.mat_catwalk_valve) matByName.mat_catwalk_valve.color.set(p.valve);
        if (matByName.mat_catwalk_glass) matByName.mat_catwalk_glass.color.set(gHex);
        if (matByName.mat_catwalk_emissive) {
            matByName.mat_catwalk_emissive.color.set(gHex);
            setDayEmissive(matByName.mat_catwalk_emissive, gHex, 0.28);
            setNightEmissive(matByName.mat_catwalk_emissive, gHex, 1.65);
        }
    });

    const deckGroup = animGroup;
    const webH = L.deckH - L.flangeH * 2;
    const innerSpan = L.tileSpan - L.beamW * 2;

    // 1. Primary 2.000m x 2.000m Grid-Locked Structural Perimeter I-Beams (Flat Mating Faces)
    const beamXFlangeGeo = makeRoundedBox(L.beamW, L.flangeH, L.tileSpan, 0.006, { segments: 1, smoothness: L.smooth, flatAxes: ['x', 'z'] });
    const beamXWebGeo = makeRoundedBox(L.beamW - 0.024, webH, L.tileSpan - 0.008, 0.004, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'left' : 'right';
        const bx = sgn * (L.halfSpan - L.beamW * 0.5);
        const topF = markNamedPart(makeMesh(`beam_${tag}_flange_top`, beamXFlangeGeo, matSteel));
        topF.position.set(bx, L.deckH - L.flangeH * 0.5, 0);
        const botF = makeMesh(`beam_${tag}_flange_bot`, beamXFlangeGeo, matSteel);
        botF.position.set(bx, L.flangeH * 0.5, 0);
        const web = makeMesh(`beam_${tag}_web`, beamXWebGeo, matGrate);
        web.position.set(bx, L.deckH * 0.5, 0);
        deckGroup.add(topF, botF, web);
    }
    beamXFlangeGeo.dispose();
    beamXWebGeo.dispose();

    const beamZFlangeGeo = makeRoundedBox(innerSpan - 0.004, L.flangeH, L.beamW, 0.006, { segments: 1, smoothness: L.smooth, flatAxes: ['x', 'z'] });
    const beamZWebGeo = makeRoundedBox(innerSpan - 0.012, webH, L.beamW - 0.024, 0.004, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'back' : 'front';
        const bz = sgn * (L.halfSpan - L.beamW * 0.5);
        const topF = markNamedPart(makeMesh(`beam_${tag}_flange_top`, beamZFlangeGeo, matSteel));
        topF.position.set(0, L.deckH - L.flangeH * 0.5, bz);
        const botF = makeMesh(`beam_${tag}_flange_bot`, beamZFlangeGeo, matSteel);
        botF.position.set(0, L.flangeH * 0.5, bz);
        const web = makeMesh(`beam_${tag}_web`, beamZWebGeo, matGrate);
        web.position.set(0, L.deckH * 0.5, bz);
        deckGroup.add(topF, botF, web);
    }
    beamZFlangeGeo.dispose();
    beamZWebGeo.dispose();

    // Under-deck central cross-stringers, corner anchor pads & diagonal knee braces
    const crossStrX = markNamedPart(makeMesh('deck_cross_stringer_x', makeRoundedBox(innerSpan - 0.012, L.deckH - 0.048, 0.076, 0.008, 1, L.smooth), matSteel));
    crossStrX.position.set(0, (L.deckH - 0.048) * 0.5 + 0.012, 0);
    const crossStrZ = markNamedPart(makeMesh('deck_cross_stringer_z', makeRoundedBox(0.076, L.deckH - 0.060, innerSpan - 0.012, 0.008, 1, L.smooth), matSteel));
    crossStrZ.position.set(0, (L.deckH - 0.060) * 0.5 + 0.012, 0);
    deckGroup.add(crossStrX, crossStrZ);

    const footPadGeo = makeRoundedBox(0.18, 0.024, 0.18, 0.008, 1, L.smooth);
    for (const [ci, [cx, cz]] of [[-0.86, -0.86], [0.86, -0.86], [-0.86, 0.86], [0.86, 0.86]].entries()) {
        const pad = makeMesh(`deck_corner_pad_${ci + 1}`, footPadGeo, matRubber);
        pad.position.set(cx, 0.012, cz);
        deckGroup.add(pad);
    }
    footPadGeo.dispose();

    const braceYBot = 0.042;
    const braceYTop = L.deckH - 0.052;
    for (const [bi, [ax, az, bx, bz]] of [
        [0.82, -0.82, 0.14, -0.14],
        [-0.82, -0.82, -0.14, -0.14],
        [0.82, 0.82, 0.14, 0.14],
        [-0.82, 0.82, -0.14, 0.14]
    ].entries()) {
        makeStrutBetween(`deck_under_brace_${bi + 1}`, [ax, braceYBot, az], [bx, braceYTop, bz], 0.018, matSteel, { embed: 0.018, radialSeg: 8, parent: deckGroup });
    }

    // 2. Recessed 2x2 Steel Grating Deck Panels + 3D Tread Ribs + Anti-Slip Corner Turn Mat
    const panelSize = (innerSpan - 0.036) * 0.5;
    const deckSubY = L.deckH - 0.026;
    const gratePanelGeo = makeRecessedPanel(panelSize, 0.038, panelSize, 0.042, 0.016, 0.006, { upAxis: '+y' });
    for (const [pi, [px, pz]] of [
        [-panelSize * 0.5 - 0.008, -panelSize * 0.5 - 0.008],
        [panelSize * 0.5 + 0.008, -panelSize * 0.5 - 0.008],
        [-panelSize * 0.5 - 0.008, panelSize * 0.5 + 0.008],
        [panelSize * 0.5 + 0.008, panelSize * 0.5 + 0.008]
    ].entries()) {
        const panel = markNamedPart(makeMesh(`deck_grate_panel_${pi + 1}`, gratePanelGeo, matGrate));
        panel.position.set(px, deckSubY, pz);
        deckGroup.add(panel);
    }
    gratePanelGeo.dispose();

    const ribGeoX = makeRoundedBox(innerSpan - 0.12, 0.012, 0.024, 0.003, 1, 2.4);
    for (let i = 0; i < 7; i++) {
        const rz = -0.68 + i * 0.226;
        const rib = makeMesh(`deck_grate_rib_${i + 1}`, ribGeoX, matSteel);
        rib.position.set(0, L.deckH - 0.010, rz);
        deckGroup.add(rib);
    }
    ribGeoX.dispose();

    const turnMat = markNamedPart(makeMesh('deck_turn_rubber_mat', makeRoundedBox(0.92, 0.014, 0.92, 0.012, 1, L.smooth), matRubber));
    turnMat.position.set(-0.08, L.deckH + 0.005, 0.08);
    deckGroup.add(turnMat);

    // Open-entry threshold plates along -X (left entrance) and +Z (front entrance)
    const threshLeft = markNamedPart(makeMesh('deck_threshold_left', makeRoundedBox(0.11, 0.012, innerSpan - 0.06, 0.004, 1, L.smooth), matHazard));
    threshLeft.position.set(-0.92, L.deckH + 0.004, 0);
    const threshFront = markNamedPart(makeMesh('deck_threshold_front', makeRoundedBox(innerSpan - 0.06, 0.012, 0.11, 0.004, 1, L.smooth), matHazard));
    threshFront.position.set(0, L.deckH + 0.004, 0.92);
    deckGroup.add(threshLeft, threshFront);

    // 3. Secondary L-Shaped Safety Railing System on Outer +X (Right) & -Z (Back) Edges
    const kickY = L.deckH + L.kickH * 0.5 - 0.006;
    const kickLen = L.tileSpan - 0.08;
    const kickRight = markNamedPart(makeMesh('railing_kickplate_right', makeRoundedBox(L.kickT, L.kickH, kickLen, 0.005, 1, L.smooth), matHazard));
    kickRight.position.set(L.railInset + 0.032, kickY, 0);
    const kickBack = markNamedPart(makeMesh('railing_kickplate_back', makeRoundedBox(kickLen - 0.04, L.kickH, L.kickT, 0.005, 1, L.smooth), matHazard));
    kickBack.position.set(-0.018, kickY, -(L.railInset + 0.032));
    deckGroup.add(kickRight, kickBack);

    mountSurfaceDecal('decal_kick_right_outer', kickRight, decalHazardMat, [kickLen - 0.14, L.kickH * 0.68], { face: '+x', surfaceOffset: 0.0045 });
    mountSurfaceDecal('decal_kick_back_outer', kickBack, decalHazardMat, [kickLen - 0.18, L.kickH * 0.68], { face: '-z', surfaceOffset: 0.0045 });

    // Under-kickplate inboard LED guidance strips (localized night accent)
    const ledRight = markNamedPart(makeMesh('safety_led_strip_right', makeRoundedBox(0.014, 0.022, kickLen - 0.24, 0.004, 1, 2.4), matEmissive, false));
    ledRight.position.set(L.railInset + 0.012, L.deckH + 0.048, 0.02);
    const ledBack = markNamedPart(makeMesh('safety_led_strip_back', makeRoundedBox(kickLen - 0.28, 0.022, 0.014, 0.004, 1, 2.4), matEmissive, false));
    ledBack.position.set(-0.02, L.deckH + 0.048, -(L.railInset + 0.012));
    deckGroup.add(ledRight, ledBack);

    // 5 Full-Height Stanchion Posts along Outer L-Edge + Bolted Base Flanges & Hex Bolts
    const postPositions = [
        ['corner', L.railInset, -L.railInset],
        ['right_mid', L.railInset, 0.0],
        ['right_front', L.railInset, 0.86],
        ['back_mid', 0.0, -L.railInset],
        ['back_left', -0.86, -L.railInset]
    ];
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.railH, L.postW, 0.009, 1, L.smooth));
    const flangeGeo = makeRoundedBox(0.118, 0.022, 0.118, 0.006, 1, L.smooth);
    const capGeo = makeRoundedBox(0.072, 0.022, 0.072, 0.008, 1, L.smooth);
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, 0.016, 6);
    const gussetGeo = makeBeveledExtrude([[0, 0], [0.068, 0], [0, 0.11]], 0.016, 0.003, { axis: 'z', cornerRadius: 0.004 });

    for (const [pTag, px, pz] of postPositions) {
        const post = markNamedPart(makeMesh(`railing_post_${pTag}`, postGeo, matHazard));
        post.position.set(px, L.deckH + L.railH * 0.5 - 0.008, pz);
        const baseFlange = makeMesh(`railing_flange_${pTag}`, flangeGeo, matSteel);
        baseFlange.position.set(px, L.deckH + 0.008, pz);
        const topCap = makeMesh(`railing_cap_${pTag}`, capGeo, matHardware);
        topCap.position.set(px, L.deckH + L.railH - 0.004, pz);
        deckGroup.add(post, baseFlange, topCap);

        for (const [bi, [ox, oz]] of [[-0.038, -0.038], [0.038, 0.038]].entries()) {
            const bolt = makeMesh(`post_bolt_${pTag}_${bi + 1}`, boltGeo, matHardware);
            bolt.position.set(px + ox, L.deckH + 0.022, pz + oz);
            deckGroup.add(bolt);
        }
    }
    const cornerGussetA = makeMesh('railing_gusset_x', gussetGeo, matSteel);
    cornerGussetA.position.set(L.railInset - 0.024, L.deckH + 0.018, -L.railInset);
    cornerGussetA.rotation.y = Math.PI;
    const cornerGussetB = makeMesh('railing_gusset_z', gussetGeo, matSteel);
    cornerGussetB.position.set(L.railInset, L.deckH + 0.018, -L.railInset + 0.024);
    cornerGussetB.rotation.y = -Math.PI * 0.5;
    deckGroup.add(cornerGussetA, cornerGussetB);

    postGeo.dispose();
    flangeGeo.dispose();
    capGeo.dispose();
    boltGeo.dispose();
    gussetGeo.dispose();

    // Continuous Swept 90-Degree Tubular Handrails (Top & Mid Rails)
    const topRailY = L.deckH + L.railH - 0.036;
    const midRailY = L.deckH + L.railH * 0.52;
    const railPath = [
        [-0.95, 0, -L.railInset],
        [L.railInset - 0.14, 0, -L.railInset],
        [L.railInset - 0.03, 0, -L.railInset + 0.03],
        [L.railInset, 0, -L.railInset + 0.14],
        [L.railInset, 0, 0.95]
    ];
    const topRailGeo = makeTaperedTube(railPath.map(([x, , z]) => [x, topRailY, z]), L.rRail, 24, 10, { capEnds: true });
    const midRailGeo = makeTaperedTube(railPath.map(([x, , z]) => [x, midRailY, z]), L.rMidRail, 24, 8, { capEnds: true });
    const topRail = markNamedPart(makeMesh('railing_top_bar', topRailGeo, matHazard));
    const midRail = markNamedPart(makeMesh('railing_mid_bar', midRailGeo, matSteel));
    deckGroup.add(topRail, midRail);
    topRailGeo.dispose();
    midRailGeo.dispose();

    // Inner-Corner Safety Bollard at (-0.86, +0.86) framing the 90-degree walkway pivot
    const bollardH = Math.min(0.62, L.railH * 0.62);
    const bollardProfile = [
        [0, 0],
        [0.082, 0],
        [0.082, 0.028],
        [0.056, 0.038],
        [0.056, bollardH - 0.042],
        [0.062, bollardH - 0.032],
        [0.052, bollardH - 0.012],
        [0.026, bollardH],
        [0, bollardH]
    ];
    const bollardGeo = makeLatheProfile(bollardProfile, 14);
    const innerBollard = markNamedPart(makeMesh('inner_corner_bollard', bollardGeo, matHazard));
    innerBollard.position.set(-0.86, L.deckH - 0.008, 0.86);
    deckGroup.add(innerBollard);
    bollardGeo.dispose();

    const bollardBandGeo = new THREE.CylinderGeometry(0.060, 0.060, 0.052, 14);
    const bollardBand = makeMesh('inner_bollard_collar', bollardBandGeo, matRubber);
    bollardBand.position.set(-0.86, L.deckH + bollardH * 0.72, 0.86);
    deckGroup.add(bollardBand);
    bollardBandGeo.dispose();

    // 4. Tertiary Structure Knob A: Corner Pressurized Conduit Pipe Rack & Shutoff Valve
    if (hasCornerConduit) {
        const pipeOuter = L.railInset + 0.052;
        const pipePathUpper = [
            [-0.96, L.deckH + 0.36, -pipeOuter],
            [pipeOuter - 0.10, L.deckH + 0.36, -pipeOuter],
            [pipeOuter, L.deckH + 0.36, -pipeOuter + 0.10],
            [pipeOuter, L.deckH + 0.36, 0.96]
        ];
        const pipePathLower = [
            [-0.96, L.deckH + 0.24, -pipeOuter],
            [pipeOuter - 0.10, L.deckH + 0.24, -pipeOuter],
            [pipeOuter, L.deckH + 0.24, -pipeOuter + 0.10],
            [pipeOuter, L.deckH + 0.24, 0.96]
        ];
        const pipeGeoA = makeTaperedTube(pipePathUpper, L.rPipe, 22, 10, { capEnds: true });
        const pipeGeoB = makeTaperedTube(pipePathLower, L.rPipe * 0.84, 22, 10, { capEnds: true });
        const pipeA = markNamedPart(makeMesh('conduit_pipe_upper', pipeGeoA, matPipe));
        const pipeB = markNamedPart(makeMesh('conduit_pipe_lower', pipeGeoB, matSteel));
        deckGroup.add(pipeA, pipeB);
        pipeGeoA.dispose();
        pipeGeoB.dispose();

        const clampGeo = makeRoundedBox(0.044, 0.20, 0.072, 0.008, 1, L.smooth);
        for (const [ci, [cx, cz, ry]] of [
            [pipeOuter - 0.02, -0.44, 0],
            [pipeOuter - 0.02, 0.44, 0],
            [-0.44, -(pipeOuter - 0.02), Math.PI * 0.5],
            [0.44, -(pipeOuter - 0.02), Math.PI * 0.5]
        ].entries()) {
            const brk = makeMesh(`conduit_clamp_${ci + 1}`, clampGeo, matHardware);
            brk.position.set(cx, L.deckH + 0.30, cz);
            brk.rotation.y = ry;
            deckGroup.add(brk);
        }
        clampGeo.dispose();

        // Stylized industrial shutoff valve wheel mounted inboard on the +X pipe run
        const valveZ = -0.34;
        const valveY = L.deckH + 0.36;
        const valveStemGeo = new THREE.CylinderGeometry(0.016, 0.022, 0.088, 10);
        const valveStem = markNamedPart(makeMesh('conduit_valve_stem', valveStemGeo, matHardware));
        valveStem.position.set(L.railInset + 0.008, valveY, valveZ);
        valveStem.rotation.z = Math.PI * 0.5;
        deckGroup.add(valveStem);
        valveStemGeo.dispose();

        const valveRimGeo = new THREE.TorusGeometry(L.rValve, 0.014, 8, 16);
        const valveRim = markNamedPart(makeMesh('conduit_valve_wheel', valveRimGeo, matValve));
        valveRim.position.set(L.railInset - 0.036, valveY, valveZ);
        valveRim.rotation.y = Math.PI * 0.5;
        deckGroup.add(valveRim);
        valveRimGeo.dispose();

        const spokeGeo = makeRoundedBox(0.014, L.rValve * 1.85, 0.014, 0.004, 1, 2.4);
        const spokeA = makeMesh('conduit_valve_spoke_a', spokeGeo, matValve);
        spokeA.position.set(L.railInset - 0.036, valveY, valveZ);
        const spokeB = makeMesh('conduit_valve_spoke_b', spokeGeo, matValve);
        spokeB.position.set(L.railInset - 0.036, valveY, valveZ);
        spokeB.rotation.x = Math.PI * 0.5;
        deckGroup.add(spokeA, spokeB);
        spokeGeo.dispose();
    }

    // 5. Tertiary Structure Knob B: Corner Caution Signage, Junction Box & Warning Beacon
    if (hasSafetySignage) {
        const signBoard = markNamedPart(makeMesh('safety_caution_board', makeRoundedBox(0.022, 0.34, 0.34, 0.006, 1, L.smooth), matSteel));
        signBoard.position.set(L.railInset - 0.032, L.deckH + L.railH * 0.72, 0.38);
        deckGroup.add(signBoard);
        mountSurfaceDecal('decal_caution_plate', signBoard, decalSignMat, [0.30, 0.30], { face: '-x', surfaceOffset: 0.0045 });

        const jBox = markNamedPart(makeMesh('corner_junction_box', makeRecessedPanel(0.22, 0.28, 0.11, 0.026, 0.018, 0.008, { upAxis: '+z' }), matSteel));
        jBox.position.set(0.46, L.deckH + L.railH * 0.68, -(L.railInset - 0.068));
        deckGroup.add(jBox);

        const jLed = makeMesh('junction_status_led', makeRoundedBox(0.036, 0.018, 0.018, 0.004, 1, 2.2), matEmissive, false);
        jLed.position.set(0.51, L.deckH + L.railH * 0.68 + 0.085, -(L.railInset - 0.122));
        deckGroup.add(jLed);

        // Corner Warning Strobe Beacon Mast atop Outer Corner Stanchion
        const mastBaseY = L.deckH + L.railH;
        const mastGeo = new THREE.CylinderGeometry(0.022, 0.028, 0.14, 10);
        const mast = markNamedPart(makeMesh('corner_beacon_mast', mastGeo, matSteel));
        mast.position.set(L.railInset, mastBaseY + 0.062, -L.railInset);
        deckGroup.add(mast);
        mastGeo.dispose();

        const beaconCollarProfile = [
            [0, 0],
            [L.rBeacon * 1.18, 0],
            [L.rBeacon * 1.18, 0.026],
            [L.rBeacon * 0.96, 0.038],
            [0, 0.038]
        ];
        const beaconCollarGeo = makeLatheProfile(beaconCollarProfile, 14);
        const beaconCollar = makeMesh('corner_beacon_base', beaconCollarGeo, matHardware);
        beaconCollar.position.set(L.railInset, mastBaseY + 0.124, -L.railInset);
        deckGroup.add(beaconCollar);
        beaconCollarGeo.dispose();

        const coreGeo = new THREE.CylinderGeometry(L.rBeacon * 0.44, L.rBeacon * 0.48, 0.064, 10);
        const beaconCore = markNamedPart(makeMesh('corner_beacon_core', coreGeo, matEmissive, false));
        beaconCore.position.set(L.railInset, mastBaseY + 0.186, -L.railInset);
        deckGroup.add(beaconCore);
        coreGeo.dispose();

        const domeProfile = [
            [0, 0],
            [L.rBeacon, 0],
            [L.rBeacon, 0.056],
            [L.rBeacon * 0.84, 0.082],
            [L.rBeacon * 0.48, 0.098],
            [0, 0.104]
        ];
        const domeGeo = makeLatheProfile(domeProfile, 14);
        const beaconDome = markNamedPart(makeMesh('corner_beacon_dome', domeGeo, matGlass, false));
        beaconDome.position.set(L.railInset, mastBaseY + 0.156, -L.railInset);
        deckGroup.add(beaconDome);
        domeGeo.dispose();
    }

    // 6. Modular 2.0m Grid Snap Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_front', animGroup, [0, 0, 1.0], [0, 0, 0], { accepts: ['modular_wall'] });

    addAutoCollider([turnMat, threshLeft, threshFront, crossStrX], { name: 'col_catwalk_deck', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([kickRight, topRail], { name: 'col_catwalk_rail_right', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([kickBack, midRail], { name: 'col_catwalk_rail_back', type: 'box', parentNode: animGroup, layer: 'architecture' });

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