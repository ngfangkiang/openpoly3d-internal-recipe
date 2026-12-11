// Asset: porcelain_toilet | Pack: interior | OpenPoly3D V1.0 Recipe
// Ergonomic ceramic bathroom fixture with articulated lid, seat ring, flush lever,
// hollow oval bowl with water basin, rear S-trap plumbing, and 3 structural cistern styles.

export const meta = {
    id: 'porcelain_toilet',
    name: 'Porcelain Toilet',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_fixture', 'openable_lid', 'interactive_lever', 'surface_placement'],
    sceneTags: ['toilet', 'bathroom', 'porcelain', 'ceramic', 'plumbing', 'interior', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_porcelain', options: ['classic_porcelain', 'ivory_brass', 'obsidian_smart'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tankStyle: { type: 'select', group: 'structure', default: 'two_piece', options: ['two_piece', 'smart_bidet', 'vintage_high'] },
        hasPaperHolder: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Two-Piece Toilet', values: { colorway: 'classic_porcelain', accentColor: '', tankStyle: 'two_piece', hasPaperHolder: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Minimal Fixture', values: { colorway: 'classic_porcelain', accentColor: '', tankStyle: 'two_piece', hasPaperHolder: false, openAmount: 0.0, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Vintage High-Tank Brass', values: { colorway: 'ivory_brass', accentColor: '', tankStyle: 'vintage_high', hasPaperHolder: true, openAmount: 0.8, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Smart Bidet Nightlight', values: { colorway: 'obsidian_smart', accentColor: '#00E5FF', tankStyle: 'smart_bidet', hasPaperHolder: true, openAmount: 0.6, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sleek Smart Bidet', values: { colorway: 'obsidian_smart', accentColor: '#FF9E2C', tankStyle: 'smart_bidet', hasPaperHolder: false, openAmount: 0.2, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['pedestal_porcelain_sink', 'clawfoot_ceramic_bathtub', 'vanity_mirror_cabinet', 'heated_towel_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeSubdividedSheet, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_porcelain', 'ivory_brass', 'obsidian_smart'], 'classic_porcelain');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tankStyle = pick(options.tankStyle, ['two_piece', 'smart_bidet', 'vintage_high'], 'two_piece');
    const hasPaperHolder = options.hasPaperHolder !== undefined ? Boolean(options.hasPaperHolder) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tankStyle, hasPaperHolder, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        classic_porcelain: { ceramic: '#F4F6F8', seat: '#E5EBF0', metal: '#C4CFD9', pipe: '#4C5561', rubber: '#2D323A', paper: '#FBF8F1', water: '#5AC4E8', glow: '#00E5FF' },
        ivory_brass: { ceramic: '#F5EFE2', seat: '#7A4F2B', metal: '#D4A24C', pipe: '#8A6B38', rubber: '#332C26', paper: '#FFF6E5', water: '#62C2D8', glow: '#FF9E2C' },
        obsidian_smart: { ceramic: '#353B45', seat: '#242930', metal: '#B8C4D0', pipe: '#3A414A', rubber: '#1C2026', paper: '#F2EFE9', water: '#46B4DC', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_porcelain;
    const glowHex = resolveHex(accentColor, pal.glow);

    const isVintage = tankStyle === 'vintage_high';
    const isSmart = tankStyle === 'smart_bidet';

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.4,
        bowlRimY: 0.405 * S,
        seatThick: 0.022 * S,
        lidThick: 0.020 * S,
        seatTopY: 0.430 * S,
        bowlCenterZ: 0.065 * S,
        rBowlX: 0.180 * S,
        rBowlZ: 0.225 * S,
        hingeZ: -0.145 * S,
        tankW: (isSmart ? 0.39 : isVintage ? 0.42 : 0.40) * S,
        tankD: (isSmart ? 0.17 : isVintage ? 0.19 : 0.185) * S,
        tankH: (isSmart ? 0.31 : isVintage ? 0.30 : 0.37) * S,
        tankZ: -0.268 * S,
        tankBotY: (isVintage ? 0.72 : 0.395) * S,
        tankTopY: (isVintage ? 1.02 : isSmart ? 0.705 : 0.765) * S,
        lidMaxOpenRad: (82 * Math.PI) / 180
    });

    const matCeramic = makeMat('mat_toilet_ceramic', 'primary_surface', {
        color: pal.ceramic, roughness: 0.16, metalness: 0.04,
        clearcoat: 0.65, clearcoatRoughness: 0.10, surfaceFinish: 'glossy', aoMode: 'warm'
    });
    const matSeat = makeMat('mat_toilet_seat', 'secondary_trim', {
        color: pal.seat, roughness: colorway === 'ivory_brass' ? 0.56 : 0.32, metalness: 0.03,
        aoMode: 'warm'
    });
    const matMetal = makeMat('mat_toilet_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matPipe = makeMat('mat_toilet_pipe', 'metal_hardware', {
        color: pal.pipe, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.84, microKind: 'metal'
    });
    const matRubber = makeMat('mat_toilet_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matPaper = makeMat('mat_toilet_paper', 'cloth_accent', {
        color: pal.paper, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matCardboard = makeMat('mat_toilet_core', 'wood_natural', {
        color: '#9C7B56', roughness: 0.84, metalness: 0.02
    });
    const matWater = makeMat('mat_toilet_water', 'glass_clear', {
        color: pal.water, roughness: 0.08, metalness: 0.10,
        transparent: true, opacity: 0.74, depthWrite: false
    });
    const matGlow = makeMat('mat_toilet_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matBrandDecal = makeCanvasDecal('mat_toilet_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = colorway === 'obsidian_smart' ? '#C8D6E5' : '#8A96A3';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.roundRect(14, 18, w - 28, h - 36, 18);
        ctx.stroke();
        ctx.fillStyle = colorway === 'ivory_brass' ? '#B8893A' : (colorway === 'obsidian_smart' ? '#DCE6F0' : '#4E5B68');
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('AQUA•LUX', w * 0.5, h * 0.5, w - 48);
    }, { width: 256, height: 96, roughness: 0.30, metalness: 0.25 });

    const matBidetDecal = makeCanvasDecal('mat_toilet_bidet_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1E242C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#4B5666';
        ctx.lineWidth = 4;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        const btns = [
            { x: w * 0.22, c: '#38BDF8', lbl: 'WASH' },
            { x: w * 0.50, c: '#34D399', lbl: 'DRY' },
            { x: w * 0.78, c: '#FB923C', lbl: 'STOP' }
        ];
        for (const b of btns) {
            ctx.fillStyle = b.c;
            ctx.beginPath();
            ctx.arc(b.x, h * 0.42, 22, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#E5EDF5';
            ctx.font = 'bold 16px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(b.lbl, b.x, h * 0.78, 66);
        }
    }, {
        width: 256, height: 128, transparent: false, roughness: 0.22, metalness: 0.10,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_porcelain;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_toilet_ceramic) matByName.mat_toilet_ceramic.color.set(p.ceramic);
        if (matByName.mat_toilet_seat) matByName.mat_toilet_seat.color.set(p.seat);
        if (matByName.mat_toilet_metal) matByName.mat_toilet_metal.color.set(p.metal);
        if (matByName.mat_toilet_pipe) matByName.mat_toilet_pipe.color.set(p.pipe);
        if (matByName.mat_toilet_rubber) matByName.mat_toilet_rubber.color.set(p.rubber);
        if (matByName.mat_toilet_paper) matByName.mat_toilet_paper.color.set(p.paper);
        if (matByName.mat_toilet_water) matByName.mat_toilet_water.color.set(p.water);
        if (matByName.mat_toilet_glow) {
            matByName.mat_toilet_glow.color.set(g);
            setDayEmissive(matByName.mat_toilet_glow, g, 0.18);
            setNightEmissive(matByName.mat_toilet_glow, g, 1.55);
        }
        if (matByName.mat_toilet_bidet_decal) {
            setDayEmissive(matByName.mat_toilet_bidet_decal, g, 0.08);
            setNightEmissive(matByName.mat_toilet_bidet_decal, g, 0.65);
        }
    });

    // Helper for 2D oval polygons (local to buildAsset)
    const makeOvalPts = (rx, rz, segs = 24) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            pts.push([Math.cos(a) * rx, Math.sin(a) * rz]);
        }
        return pts;
    };

    // 1. Floor Seal & Sculpted Porcelain Pedestal Base
    const sealGeo = makeLatheProfile([
        [0, 0], [0.155 * S, 0], [0.155 * S, 0.012 * S], [0, 0.012 * S]
    ], 18, [1.0, 1.0, 1.42]);
    const floorSeal = makeMesh('toilet_floor_seal', sealGeo, matRubber);
    floorSeal.position.set(0, 0, 0.015 * S);
    animGroup.add(floorSeal);
    sealGeo.dispose();

    const pedGeo = makeLatheProfile([
        [0, 0.008 * S],
        [0.150 * S, 0.008 * S],
        [0.148 * S, 0.042 * S],
        [0.118 * S, 0.075 * S],
        [0.098 * S, 0.155 * S],
        [0.112 * S, 0.235 * S],
        [0, 0.235 * S]
    ], 20, [1.0, 1.0, 1.38]);
    const pedestal = markNamedPart(makeMesh('toilet_pedestal_base', pedGeo, matCeramic));
    pedestal.position.set(0, 0, 0.015 * S);
    animGroup.add(pedestal);
    pedGeo.dispose();

    // Floor Mounting Bolt Caps (L/R)
    const boltCapGeo = makeLatheProfile([
        [0, 0], [0.016 * S, 0], [0.015 * S, 0.014 * S], [0.009 * S, 0.022 * S], [0, 0.024 * S]
    ], 10);
    for (const sgn of [-1, 1]) {
        const cap = makeMesh(`toilet_bolt_cap_${sgn > 0 ? 'l' : 'r'}`, boltCapGeo, matCeramic);
        cap.position.set(sgn * 0.128 * S, 0.036 * S, 0.035 * S);
        animGroup.add(cap);
    }
    boltCapGeo.dispose();

    // Rear Ceramic Skirt & Sculpted S-Trapway Curve (Back 3/4 Polish)
    const rearSkirt = markNamedPart(makeMesh(
        'toilet_trapway_housing',
        makeRoundedBox(0.205 * S, 0.345 * S, 0.22 * S, 0.032 * S, 2, L.smooth),
        matCeramic
    ));
    rearSkirt.position.set(0, 0.180 * S, -0.145 * S);
    animGroup.add(rearSkirt);

    const strapPts = [
        [0, 0.24 * S, 0.02 * S],
        [0, 0.20 * S, -0.09 * S],
        [0, 0.27 * S, -0.175 * S],
        [0, 0.16 * S, -0.225 * S],
        [0, 0.06 * S, -0.155 * S]
    ];
    const strapPipe = makeMesh(
        'toilet_strap_curve',
        makeTaperedTube(strapPts, 0.056 * S, 14, 12, { capEnds: true }),
        matCeramic
    );
    animGroup.add(strapPipe);

    // 2. Watertight Hollow Sculpted Oval Porcelain Bowl + Water Basin
    const bowlGeo = makeLatheProfile([
        [0, 0.165 * S],
        [0.092 * S, 0.170 * S],
        [0.132 * S, 0.225 * S],
        [0.166 * S, 0.305 * S],
        [0.180 * S, 0.375 * S],
        [0.178 * S, 0.402 * S],
        [0.164 * S, L.bowlRimY],
        [0.146 * S, 0.401 * S],
        [0.140 * S, 0.375 * S],
        [0.122 * S, 0.310 * S],
        [0.088 * S, 0.235 * S],
        [0.058 * S, 0.195 * S],
        [0, 0.190 * S]
    ], 24, [1.0, 1.0, 1.25]);
    const bowlMesh = markNamedPart(makeMesh('toilet_bowl_body', bowlGeo, matCeramic));
    bowlMesh.position.set(0, 0, L.bowlCenterZ);
    animGroup.add(bowlMesh);
    bowlGeo.dispose();

    const waterGeo = makeLatheProfile([
        [0, 0], [0.090 * S, 0], [0.090 * S, 0.008 * S], [0, 0.008 * S]
    ], 18, [1.0, 1.0, 1.22]);
    const bowlWater = markNamedPart(makeMesh('toilet_bowl_water', waterGeo, matWater, false));
    bowlWater.position.set(0, 0.232 * S, L.bowlCenterZ);
    animGroup.add(bowlWater);
    waterGeo.dispose();

    // Rear Mounting Deck Shelf (bridging bowl rim to cistern base)
    const rearDeck = markNamedPart(makeMesh(
        'toilet_rear_deck',
        makeRoundedBox(0.285 * S, 0.068 * S, 0.255 * S, 0.022 * S, 2, L.smooth),
        matCeramic
    ));
    rearDeck.position.set(0, L.bowlRimY - 0.036 * S, -0.175 * S);
    animGroup.add(rearDeck);

    // 3. Rear Wall Supply Plumbing: Shutoff Valve, Knurled Handle & Braided Hose
    const valveX = 0.155 * S, valveY = 0.185 * S, valveZ = -0.275 * S;
    const valveBodyGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.022 * S, 0.012 * S], [0.014 * S, 0.016 * S],
        [0.014 * S, 0.044 * S], [0.018 * S, 0.052 * S], [0, 0.052 * S]
    ], 10);
    const valveBody = markNamedPart(makeMesh('toilet_shutoff_valve', valveBodyGeo, matMetal));
    valveBody.rotation.x = Math.PI * 0.5;
    valveBody.position.set(valveX, valveY, valveZ - 0.02 * S);
    const valveKnob = makeMesh('toilet_valve_handle', makeRoundedBox(0.042 * S, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.5), matMetal);
    valveKnob.position.set(valveX, valveY, valveZ + 0.036 * S);
    animGroup.add(valveBody, valveKnob);
    valveBodyGeo.dispose();

    const hosePts = [
        [valveX, valveY + 0.015 * S, valveZ + 0.015 * S],
        [valveX + 0.025 * S, valveY + 0.08 * S, valveZ + 0.02 * S],
        [0.125 * S, L.tankBotY - 0.08 * S, L.tankZ + 0.02 * S],
        [0.115 * S, L.tankBotY + 0.015 * S, L.tankZ + 0.01 * S]
    ];
    const supplyHose = markNamedPart(makeMesh(
        'toilet_supply_hose',
        makeTaperedTube(hosePts, 0.0085 * S, 14, 8, { capEnds: true }),
        matPipe
    ));
    animGroup.add(supplyHose);

    // 4. Cistern / Tank Assembly (3 Structural Styles)
    const tankBody = markNamedPart(makeMesh(
        'toilet_tank_body',
        makeRoundedBox(L.tankW, L.tankH, L.tankD, 0.028 * S, 2, L.smooth, isSmart ? 0.96 : 1.03),
        matCeramic
    ));
    tankBody.position.set(0, L.tankBotY + L.tankH * 0.5, L.tankZ);
    animGroup.add(tankBody);

    // Rear Recessed Service Panel on Cistern Back (-Z) for Back 3/4 Polish
    const tankBackPanel = makeMesh(
        'toilet_tank_back_panel',
        makeRecessedPanel(L.tankW * 0.72, L.tankH * 0.64, 0.018 * S, 0.018 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' }),
        matCeramic
    );
    tankBackPanel.position.set(0, L.tankBotY + L.tankH * 0.5, L.tankZ - L.tankD * 0.5 - 0.004 * S);
    animGroup.add(tankBackPanel);

    // Sculpted Tank Lid + Recessed Top Tray
    const lidCapH = (isVintage ? 0.040 : 0.030) * S;
    const tankLid = markNamedPart(makeMesh(
        'toilet_tank_lid',
        makeRoundedBox(L.tankW + 0.028 * S, lidCapH, L.tankD + 0.026 * S, 0.012 * S, 2, L.smooth),
        matCeramic
    ));
    tankLid.position.set(0, L.tankTopY + lidCapH * 0.45, L.tankZ);
    animGroup.add(tankLid);

    if (!isSmart) {
        const lidTray = makeMesh(
            'toilet_tank_lid_tray',
            makeRecessedPanel(L.tankW * 0.78, 0.014 * S, L.tankD * 0.68, 0.014 * S, 0.008 * S, 0.004 * S, { upAxis: '+y' }),
            matCeramic
        );
        lidTray.position.set(0, L.tankTopY + lidCapH * 0.92, L.tankZ);
        animGroup.add(lidTray);
        mountSurfaceDecal('toilet_brand_crest', tankBody, matBrandDecal, [0.115 * S, 0.042 * S], {
            face: '+z', surfaceOffset: 0.0045, offsetUV: [0, 0.045 * S], conformToSurface: 'auto'
        });
    }

    if (isSmart) {
        // Dual-Flush Chrome Top Bezel & Split Buttons
        const bezelGeo = makeLatheProfile([
            [0, 0], [0.032 * S, 0], [0.032 * S, 0.012 * S], [0.028 * S, 0.016 * S], [0, 0.016 * S]
        ], 16);
        const flushBezel = markNamedPart(makeMesh('toilet_dual_flush_bezel', bezelGeo, matMetal));
        flushBezel.position.set(0, L.tankTopY + lidCapH * 0.88, L.tankZ);
        const btnL = makeMesh('toilet_flush_btn_l', makeRoundedBox(0.018 * S, 0.010 * S, 0.036 * S, 0.004 * S, 1, 2.5), matMetal);
        btnL.position.set(0.012 * S, L.tankTopY + lidCapH * 0.96, L.tankZ);
        const btnR = makeMesh('toilet_flush_btn_r', makeRoundedBox(0.018 * S, 0.010 * S, 0.036 * S, 0.004 * S, 1, 2.5), matMetal);
        btnR.position.set(-0.012 * S, L.tankTopY + lidCapH * 0.96, L.tankZ);
        animGroup.add(flushBezel, btnL, btnR);
        bezelGeo.dispose();

        // Side Smart Bidet Control Arm (-X Right Side) + 256px Button Pad Decal
        const bidetArm = markNamedPart(makeMesh(
            'toilet_bidet_console',
            bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.026 * S, 0.145 * S, 0.010 * S, 2, 2.4)),
            matSeat
        ));
        bidetArm.position.set(-0.205 * S, L.bowlRimY + 0.005 * S, -0.075 * S);
        animGroup.add(bidetArm);

        mountSurfaceDecal('toilet_bidet_keypad', bidetArm, matBidetDecal, [0.090 * S, 0.095 * S], {
            face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        // Localized Under-Rim Nightlight LED Strip
        const nightStrip = markNamedPart(makeMesh(
            'toilet_nightlight_strip',
            makeRoundedBox(0.095 * S, 0.010 * S, 0.012 * S, 0.004 * S, 1, 2.5),
            matGlow, false
        ));
        nightStrip.position.set(0, L.bowlRimY - 0.016 * S, L.bowlCenterZ - 0.165 * S);
        animGroup.add(nightStrip);
    }

    if (isVintage) {
        // Exposed Brass Flush Downpipe + Compression Collar + Wall Brackets
        const downPipePts = [
            [0, L.tankBotY + 0.02 * S, L.tankZ + 0.01 * S],
            [0, 0.50 * S, L.tankZ + 0.01 * S],
            [0, 0.44 * S, L.tankZ + 0.035 * S],
            [0, L.bowlRimY - 0.01 * S, -0.215 * S]
        ];
        const flushPipe = markNamedPart(makeMesh(
            'toilet_flush_downpipe',
            makeTaperedTube(downPipePts, 0.022 * S, 14, 12, { capEnds: true }),
            matMetal
        ));
        const collarGeo = makeLatheProfile([
            [0, 0], [0.036 * S, 0], [0.036 * S, 0.024 * S], [0.028 * S, 0.032 * S], [0, 0.032 * S]
        ], 12);
        const pipeCollar = makeMesh('toilet_pipe_collar', collarGeo, matMetal);
        pipeCollar.position.set(0, L.bowlRimY - 0.006 * S, -0.215 * S);
        animGroup.add(flushPipe, pipeCollar);
        collarGeo.dispose();

        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `toilet_tank_bracket_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * (L.tankW * 0.34), L.tankBotY + 0.01 * S, L.tankZ + 0.03 * S],
                [sgn * (L.tankW * 0.34), L.tankBotY - 0.14 * S, L.tankZ - L.tankD * 0.45],
                0.011 * S, matMetal, { parent: animGroup, embed: 0.012 * S }
            );
        }
    }

    // Subtle Nightlight Status Indicator on Non-Smart Tanks (localized <= 10% accent)
    if (!isSmart) {
        const statusLed = makeMesh('toilet_status_led', makeRoundedBox(0.036 * S, 0.008 * S, 0.008 * S, 0.003 * S, 1, 2.5), matGlow, false);
        statusLed.position.set(0, L.tankTopY - 0.035 * S, L.tankZ + L.tankD * 0.5 + 0.003 * S);
        animGroup.add(statusLed);
    }

    // 5. Articulated Flush Lever (`lever_pivot`)
    const leverY = L.tankTopY - 0.065 * S;
    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.tankW * 0.5, leverY, L.tankZ + 0.035 * S], {
        role: 'flush_lever', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-35, 0] }, defaultOpenRatio: 0
    }));
    const leverEscGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.022 * S, 0.012 * S], [0.014 * S, 0.018 * S], [0, 0.018 * S]
    ], 12);
    const leverEsc = makeMesh('toilet_lever_rosette', leverEscGeo, matMetal);
    leverEsc.rotation.z = -Math.PI * 0.5;
    leverEsc.position.set(-0.004 * S, 0, 0);
    const leverArm = markNamedPart(makeMesh(
        'toilet_lever_handle',
        bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.022 * S, 0.088 * S, 0.006 * S, 1, 2.5)),
        matMetal
    ));
    leverArm.position.set(0.026 * S, 0, 0.034 * S);
    leverPivot.add(leverEsc, leverArm);
    leverEscGeo.dispose();

    if (isVintage) {
        const pullRod = makeMesh('toilet_pull_chain', makeRoundedBox(0.006 * S, 0.30 * S, 0.006 * S, 0.002 * S, 1, 2.4), matMetal);
        pullRod.position.set(0.028 * S, -0.155 * S, 0.068 * S);
        const pullGeo = makeLatheProfile([
            [0, 0], [0.014 * S, 0.012 * S], [0.018 * S, 0.042 * S], [0.011 * S, 0.068 * S], [0, 0.074 * S]
        ], 10);
        const pullGrip = makeMesh('toilet_pull_grip', pullGeo, matCeramic);
        pullGrip.position.set(0.028 * S, -0.355 * S, 0.068 * S);
        leverPivot.add(pullRod, pullGrip);
        pullGeo.dispose();
    }

    // 6. Twin Chrome Hinge Barrels + Articulated Seat Ring & Hinged Lid
    const hingePostGeo = makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.017 * S, 0.018 * S], [0.012 * S, 0.026 * S], [0, 0.026 * S]
    ], 10);
    for (const sgn of [-1, 1]) {
        const hPost = makeMesh(`toilet_hinge_post_${sgn > 0 ? 'l' : 'r'}`, hingePostGeo, matMetal);
        hPost.position.set(sgn * 0.078 * S, L.bowlRimY - 0.004 * S, L.hingeZ);
        animGroup.add(hPost);
    }
    hingePostGeo.dispose();

    const hingeBar = markNamedPart(makeMesh(
        'toilet_hinge_barrel',
        makeRoundedBox(0.185 * S, 0.018 * S, 0.020 * S, 0.007 * S, 1, 2.5),
        matMetal
    ));
    hingeBar.position.set(0, L.bowlRimY + 0.016 * S, L.hingeZ);
    animGroup.add(hingeBar);

    // Hinged Seat Ring (`seat_pivot`)
    const seatPivot = markNamedPart(mountPivotAtLocal('seat_pivot', animGroup, [0, L.bowlRimY + 0.016 * S, L.hingeZ], {
        role: 'hinged_seat', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-78, 0] }, defaultOpenRatio: 0
    }));
    const seatRingGeo = makeBeveledExtrude(
        makeOvalPts(L.rBowlX * 0.99, L.rBowlZ * 0.99, 26),
        L.seatThick, 0.006 * S,
        { axis: 'y', holes: [makeOvalPts(L.rBowlX * 0.62, L.rBowlZ * 0.65, 22)], bevelSegments: 2, smoothBevel: true }
    );
    const seatRing = markNamedPart(makeMesh('toilet_seat_ring', seatRingGeo, matSeat));
    seatRing.position.set(0, L.seatThick * 0.35, L.bowlCenterZ - L.hingeZ);
    seatPivot.add(seatRing);
    seatRingGeo.dispose();

    for (const [idx, pt] of [[-0.135, 0.14], [0.135, 0.14], [-0.115, 0.30], [0.115, 0.30]].entries()) {
        const bump = makeMesh(`toilet_seat_bumper_${idx + 1}`, makeRoundedBox(0.018 * S, 0.008 * S, 0.028 * S, 0.003 * S, 1, 2.4), matRubber);
        bump.position.set(pt[0] * S, -0.006 * S, pt[1] * S);
        seatPivot.add(bump);
    }

    // Hinged Lid (`lid_pivot` with preview openAmount strictly inside `makeOffsetGroup`)
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.bowlRimY + 0.036 * S, L.hingeZ], {
        role: 'hinged_lid', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-82, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * L.lidMaxOpenRad, 0, 0] });
    const lidGeo = makeBeveledExtrude(
        makeOvalPts(L.rBowlX * 1.01, L.rBowlZ * 1.01, 26),
        L.lidThick, 0.006 * S,
        { axis: 'y', bevelSegments: 2, smoothBevel: true }
    );
    const lidPanel = markNamedPart(makeMesh('toilet_lid_panel', lidGeo, matSeat));
    lidPanel.position.set(0, L.lidThick * 0.55, L.bowlCenterZ - L.hingeZ);
    const lidCrownGeo = makeLatheProfile([
        [0, 0], [L.rBowlX * 0.86, 0], [L.rBowlX * 0.72, 0.009 * S], [0, 0.014 * S]
    ], 22, [1.0, 1.0, 1.24]);
    const lidCrown = makeMesh('toilet_lid_crown', lidCrownGeo, matSeat);
    lidCrown.position.set(0, L.lidThick * 1.02, L.bowlCenterZ - L.hingeZ);
    lidOff.add(lidPanel, lidCrown);
    lidGeo.dispose();
    lidCrownGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tab = makeMesh(`toilet_lid_tab_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.022 * S, 0.016 * S, 0.048 * S, 0.005 * S, 1, 2.4), matSeat);
        tab.position.set(sgn * 0.078 * S, 0.004 * S, 0.016 * S);
        lidOff.add(tab);
    }

    // 7. Optional Side-Mounted Toilet Paper Roll Holder (`hasPaperHolder` Structural Knob)
    if (hasPaperHolder) {
        const tpAnchorX = isVintage ? -0.140 * S : -L.tankW * 0.5;
        const tpAnchorY = isVintage ? 0.370 * S : 0.535 * S;
        const tpAnchorZ = isVintage ? -0.165 * S : L.tankZ + 0.025 * S;

        const tpRosGeo = makeLatheProfile([
            [0, 0], [0.024 * S, 0], [0.024 * S, 0.012 * S], [0.016 * S, 0.018 * S], [0, 0.018 * S]
        ], 12);
        const tpRos = makeMesh('toilet_tp_mount', tpRosGeo, matMetal);
        tpRos.rotation.z = Math.PI * 0.5;
        tpRos.position.set(tpAnchorX + 0.006 * S, tpAnchorY, tpAnchorZ);
        animGroup.add(tpRos);
        tpRosGeo.dispose();

        const tpArmPts = [
            [tpAnchorX + 0.008 * S, tpAnchorY, tpAnchorZ],
            [tpAnchorX - 0.055 * S, tpAnchorY, tpAnchorZ],
            [tpAnchorX - 0.075 * S, tpAnchorY, tpAnchorZ + 0.065 * S],
            [tpAnchorX - 0.075 * S, tpAnchorY, tpAnchorZ + 0.145 * S]
        ];
        const tpArm = markNamedPart(makeMesh(
            'toilet_tp_arm',
            makeTaperedTube(tpArmPts, 0.009 * S, 14, 10, { capEnds: true }),
            matMetal
        ));
        animGroup.add(tpArm);

        const tpSpindlePts = [
            [tpAnchorX - 0.075 * S, tpAnchorY, tpAnchorZ + 0.135 * S],
            [tpAnchorX - 0.075 * S, tpAnchorY, tpAnchorZ + 0.025 * S]
        ];
        const tpSpindle = makeMesh('toilet_tp_spindle', makeTaperedTube(tpSpindlePts, 0.008 * S, 6, 8, { capEnds: true }), matMetal);
        animGroup.add(tpSpindle);

        const rollLen = 0.105 * S;
        const rollGeo = makeLatheProfile([
            [0.020 * S, -rollLen * 0.5],
            [0.052 * S, -rollLen * 0.5],
            [0.054 * S, 0],
            [0.052 * S, rollLen * 0.5],
            [0.020 * S, rollLen * 0.5],
            [0.020 * S, -rollLen * 0.5]
        ], 16);
        const tpRoll = markNamedPart(makeMesh('toilet_tp_roll', rollGeo, matPaper));
        tpRoll.rotation.x = Math.PI * 0.5;
        tpRoll.position.set(tpAnchorX - 0.075 * S, tpAnchorY, tpAnchorZ + 0.082 * S);
        const coreGeo = makeLatheProfile([
            [0, -rollLen * 0.51], [0.0205 * S, -rollLen * 0.51], [0.0205 * S, rollLen * 0.51], [0, rollLen * 0.51]
        ], 12);
        const tpCore = makeMesh('toilet_tp_core', coreGeo, matCardboard);
        tpCore.rotation.x = Math.PI * 0.5;
        tpCore.position.set(tpAnchorX - 0.075 * S, tpAnchorY, tpAnchorZ + 0.082 * S);
        const flapGeo = makeSubdividedSheet(rollLen * 0.96, 0.095 * S, 0.004 * S, {
            segX: 4, segY: 6, curveZ: 0.012 * S, centered: false
        });
        const tpFlap = makeMesh('toilet_tp_flap', flapGeo, matPaper);
        tpFlap.rotation.y = -Math.PI * 0.5;
        tpFlap.position.set(tpAnchorX - 0.128 * S, tpAnchorY - 0.004 * S, tpAnchorZ + 0.082 * S);
        animGroup.add(tpRoll, tpCore, tpFlap);
        rollGeo.dispose();
        coreGeo.dispose();
        flapGeo.dispose();
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.seatTopY, L.bowlCenterZ * 0.65], [0, 0, 0], {
        accepts: ['character_driver', 'character_rider', 'prop_small']
    });
    addSocket('top_stack', animGroup, [0, L.tankTopY + lidCapH, L.tankZ], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('interior_socket', animGroup, [0, 0.245 * S, L.bowlCenterZ], [0, 0, 0], {
        accepts: ['vfx_status', 'pickup']
    });

    addAutoCollider([pedestal, bowlMesh, rearSkirt], { name: 'col_toilet_bowl', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([tankBody, tankLid], { name: 'col_toilet_tank', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}