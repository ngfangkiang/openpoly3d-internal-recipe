// Asset: metal_scaffolding_frame | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'metal_scaffolding_frame',
    name: 'Metal Scaffolding Frame',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_deck', 'climbable_ladder', 'night_worklight'],
    sceneTags: ['scaffolding', 'construction', 'metal', 'frame', 'modular', 'industrial', 'catwalk'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'galvanized_steel', options: ['galvanized_steel', 'safety_yellow', 'industrial_blue'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        frameHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.2, max: 3.8, step: 0.4 },
        hasAccessLadder: { type: 'boolean', group: 'structure', default: true },
        hasSafetyCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Standard 2m Scaffold Bay', values: { colorway: 'galvanized_steel', accentColor: '', frameHeight: 3.0, hasAccessLadder: true, hasSafetyCage: true, nightMode: false } },
        compact_min: { label: 'Low Bare Frame', values: { colorway: 'galvanized_steel', accentColor: '', frameHeight: 2.2, hasAccessLadder: false, hasSafetyCage: false, nightMode: false } },
        grand_max: { label: 'High-Bay Yellow Tower', values: { colorway: 'safety_yellow', accentColor: '', frameHeight: 3.8, hasAccessLadder: true, hasSafetyCage: true, nightMode: false } },
        night_or_state: { label: 'Night Shift Worklight', values: { colorway: 'industrial_blue', accentColor: '#FF9E2C', frameHeight: 3.0, hasAccessLadder: false, hasSafetyCage: true, nightMode: true } },
        alt_silhouette: { label: 'Open Ladder Stage', values: { colorway: 'safety_yellow', accentColor: '#00E5FF', frameHeight: 2.6, hasAccessLadder: true, hasSafetyCage: false, nightMode: false } }
    },
    relatedAssets: ['construction_site_barrier', 'industrial_tool_crate', 'mobile_floodlight_tower', 'steel_catwalk_stairs'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeStrutBetween,
        makeRecessedPanel, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['galvanized_steel', 'safety_yellow', 'industrial_blue'], 'galvanized_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const frameHeight = clamp(options.frameHeight, 2.2, 3.8, 3.0);
    const hasAccessLadder = options.hasAccessLadder !== undefined ? Boolean(options.hasAccessLadder) : true;
    const hasSafetyCage = options.hasSafetyCage !== undefined ? Boolean(options.hasSafetyCage) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, frameHeight, hasAccessLadder, hasSafetyCage, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        galvanized_steel: { tube: '#9BA6B2', hardware: '#3A414A', trim: '#E5A823', plank: '#9C6B3F', rubber: '#262A30', glow: '#FFF3C4', beacon: '#FF9E2C' },
        safety_yellow: { tube: '#D99B26', hardware: '#323842', trim: '#2E343D', plank: '#8E623B', rubber: '#23272D', glow: '#FFF5D6', beacon: '#FF5A2C' },
        industrial_blue: { tube: '#3B6E9C', hardware: '#353C46', trim: '#E8A828', plank: '#8A5E38', rubber: '#24282E', glow: '#E6F9FF', beacon: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.galvanized_steel;
    const beaconHex = resolveHex(accentColor, pal.beacon);
    const glowHex = resolveHex(accentColor, pal.glow);

    const guardH = hasSafetyCage ? 1.0 : 0.0;
    const deckLevelY = frameHeight - guardH;
    const midLevelY = Math.max(0.88, deckLevelY * 0.5);
    const L = strictLayout({
        bayW: 2.0,
        halfW: 1.0,
        postX: 0.915,
        postZ: 0.44,
        rPost: 0.032,
        rBrace: 0.017,
        rRung: 0.016,
        rSpindle: 0.018,
        basePlateH: 0.028,
        basePlateW: 0.15,
        jackH: 0.16,
        baseLedgerY: 0.24,
        midLevelY,
        deckLevelY,
        transomDrop: 0.052,
        plankThick: 0.048,
        plankW: 0.275,
        plankLen: 1.76,
        deckTopY: deckLevelY - 0.052 + 0.024 + 0.048 - 0.008,
        guardH,
        totalH: frameHeight,
        smoothness: roleProfile.smoothness || 2.5
    });

    const matTube = makeMat('mat_scaf_tube', 'primary_surface', {
        color: pal.tube, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
        aoYRange: [0, L.totalH], microTexture: true, microKind: 'metal', weathering: 'subtle'
    });
    const matHardware = makeMat('mat_scaf_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.28, metalness: 0.58, hdrMetalness: 0.90,
        aoYRange: [0, L.totalH], microTexture: true, microKind: 'metal'
    });
    const matTrim = makeMat('mat_scaf_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.14, aoYRange: [0, L.totalH]
    });
    const matPlank = makeMat('mat_scaf_plank', 'wood_natural', {
        color: pal.plank, roughness: 0.78, metalness: 0.02,
        microTexture: true, microKind: 'wood', weathering: 'subtle'
    });
    const matRubber = makeMat('mat_scaf_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'rubber'
    });
    const matLampGlow = makeMat('mat_scaf_lamp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_scaf_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.06,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matCautionSign = makeCanvasDecal('mat_scaf_caution_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F2B705';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E2228';
        ctx.lineWidth = Math.round(h * 0.06);
        ctx.strokeRect(ctx.lineWidth * 0.6, ctx.lineWidth * 0.6, w - ctx.lineWidth * 1.2, h - ctx.lineWidth * 1.2);
        ctx.fillStyle = '#1E2228';
        ctx.fillRect(0, 0, w, h * 0.36);
        ctx.fillStyle = '#F2B705';
        ctx.font = `900 ${Math.round(h * 0.22)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CAUTION', w * 0.5, h * 0.19, w * 0.84);
        ctx.fillStyle = '#1E2228';
        ctx.font = `800 ${Math.round(h * 0.17)}px sans-serif`;
        ctx.fillText('SCAFFOLD BAY', w * 0.5, h * 0.58, w * 0.84);
        ctx.font = `700 ${Math.round(h * 0.15)}px sans-serif`;
        ctx.fillText('MAX LOAD 250KG', w * 0.5, h * 0.80, w * 0.84);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.08, transparent: false });

    const matHazardStripe = makeCanvasDecal('mat_scaf_hazard_stripe', (ctx, w, h) => {
        ctx.fillStyle = '#F2B705';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1E2228';
        const stripeW = h * 0.9;
        for (let x = -h; x < w + h; x += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(x, h);
            ctx.lineTo(x + stripeW, h);
            ctx.lineTo(x + stripeW + h * 0.85, 0);
            ctx.lineTo(x + h * 0.85, 0);
            ctx.closePath();
            ctx.fill();
        }
    }, { width: 512, height: 64, roughness: 0.52, metalness: 0.05, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.galvanized_steel;
        const bHex = rHex(applied.accentColor, p.beacon);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_scaf_tube) matByName.mat_scaf_tube.color.set(p.tube);
        if (matByName.mat_scaf_hardware) matByName.mat_scaf_hardware.color.set(p.hardware);
        if (matByName.mat_scaf_trim) matByName.mat_scaf_trim.color.set(p.trim);
        if (matByName.mat_scaf_plank) matByName.mat_scaf_plank.color.set(p.plank);
        if (matByName.mat_scaf_lamp_glow) {
            matByName.mat_scaf_lamp_glow.color.set(gHex);
            setDayEmissive(matByName.mat_scaf_lamp_glow, gHex, 0.25);
            setNightEmissive(matByName.mat_scaf_lamp_glow, gHex, 1.65);
        }
        if (matByName.mat_scaf_beacon) {
            matByName.mat_scaf_beacon.color.set(bHex);
            setDayEmissive(matByName.mat_scaf_beacon, bHex, 0.22);
            setNightEmissive(matByName.mat_scaf_beacon, bHex, 1.55);
        }
    });

    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.basePlateW, L.basePlateH, L.basePlateW, 0.006, 1, 2.5));
    const jackGeo = makeLatheProfile([
        [0, 0], [0.036, 0], [0.036, 0.022], [L.rSpindle, 0.028], [L.rSpindle, 0.082],
        [0.044, 0.086], [0.044, 0.114], [L.rSpindle, 0.118], [L.rSpindle, L.jackH], [0, L.jackH]
    ], 12);
    const postH = L.totalH - L.jackH;
    const postGeo = makeLatheProfile([
        [0, 0], [L.rPost * 1.18, 0], [L.rPost * 1.18, 0.055], [L.rPost, 0.062],
        [L.rPost, postH - 0.065], [L.rPost * 1.16, postH - 0.058], [L.rPost * 1.16, postH],
        [L.rPost * 0.68, postH + 0.004], [L.rPost * 0.62, postH + 0.065], [0, postH + 0.065]
    ], 12);
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.072, 0.088, 0.010, 1, 2.6));

    const corners = [
        ['fl', -L.postX, L.postZ],
        ['fr', L.postX, L.postZ],
        ['rl', -L.postX, -L.postZ],
        ['rr', L.postX, -L.postZ]
    ];
    for (const [tag, cx, cz] of corners) {
        const plate = markNamedPart(makeMesh(`base_plate_${tag}`, plateGeo, matHardware));
        plate.position.set(cx, L.basePlateH * 0.5, cz);
        animGroup.add(plate);

        const jack = makeMesh(`screw_jack_${tag}`, jackGeo, matHardware);
        jack.position.set(cx, L.basePlateH - 0.006, cz);
        animGroup.add(jack);

        const post = markNamedPart(makeMesh(`standard_post_${tag}`, postGeo, matTube));
        post.position.set(cx, L.jackH - 0.008, cz);
        animGroup.add(post);

        for (const [ci, cy] of [[1, L.baseLedgerY], [2, L.deckLevelY]]) {
            const collar = makeMesh(`coupler_collar_${tag}_${ci}`, collarGeo, matHardware);
            collar.position.set(cx, cy, cz);
            animGroup.add(collar);
        }
    }
    plateGeo.dispose();
    jackGeo.dispose();
    postGeo.dispose();
    collarGeo.dispose();

    const ledgerGeo = makeRoundedBox(L.bayW, 0.046, 0.046, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
    const ledgerLevels = [
        ['base', L.baseLedgerY],
        ['deck', L.deckLevelY]
    ];
    for (const [lvlName, ly] of ledgerLevels) {
        for (const [zTag, lz] of [['front', L.postZ], ['rear', -L.postZ]]) {
            const ledger = markNamedPart(makeMesh(`ledger_${lvlName}_${zTag}`, ledgerGeo, matTube));
            ledger.position.set(0, ly, lz);
            animGroup.add(ledger);
        }
    }
    ledgerGeo.dispose();

    const transomLen = L.postZ * 2.0 + 0.02;
    const transomGeo = makeRoundedBox(0.044, 0.044, transomLen, 0.010, 1, L.smoothness);
    const transomYs = [L.baseLedgerY - L.transomDrop, L.midLevelY, L.deckLevelY - L.transomDrop];
    for (const [sideTag, sx] of [['l', -L.postX], ['r', L.postX]]) {
        for (let ti = 0; ti < transomYs.length; ti++) {
            const tr = makeMesh(`end_transom_${sideTag}_${ti + 1}`, transomGeo, matTube);
            tr.position.set(sx, transomYs[ti], 0);
            animGroup.add(tr);
        }
        const midBrace = makeStrutBetween(
            `end_diag_${sideTag}`,
            [sx, L.baseLedgerY - L.transomDrop, -L.postZ],
            [sx, L.deckLevelY - L.transomDrop, L.postZ],
            L.rBrace, matTube, { embed: 0.016, parent: animGroup }
        );
        markNamedPart(midBrace);
    }
    transomGeo.dispose();

    const zBraceA = -L.postZ - 0.028;
    const zBraceB = -L.postZ - 0.056;
    const braceBotY = L.baseLedgerY + 0.04;
    const braceTopY = L.deckLevelY - 0.04;
    markNamedPart(makeStrutBetween('rear_xbrace_a', [-L.postX, braceBotY, zBraceA], [L.postX, braceTopY, zBraceA], L.rBrace, matHardware, { embed: 0.016, parent: animGroup }));
    markNamedPart(makeStrutBetween('rear_xbrace_b', [-L.postX, braceTopY, zBraceB], [L.postX, braceBotY, zBraceB], L.rBrace, matHardware, { embed: 0.016, parent: animGroup }));
    const braceBolt = makeMesh('rear_xbrace_pivot_bolt', makeRoundedBox(0.056, 0.056, 0.068, 0.010, 1, 2.5), matTrim);
    braceBolt.position.set(0, (braceBotY + braceTopY) * 0.5, (zBraceA + zBraceB) * 0.5);
    animGroup.add(braceBolt);

    const plankY = L.deckTopY - L.plankThick * 0.5;
    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plankLen, L.plankThick, L.plankW, 0.008, 1, 2.4));
    const cleatGeo = makeRoundedBox(0.072, L.plankThick + 0.022, L.plankW - 0.02, 0.006, 1, 2.6);
    const plankZs = [-0.295, 0.0, 0.295];
    for (let pi = 0; pi < plankZs.length; pi++) {
        const pz = plankZs[pi];
        const plank = markNamedPart(makeMesh(`deck_plank_${pi + 1}`, plankGeo, matPlank));
        plank.position.set(0, plankY, pz);
        animGroup.add(plank);

        for (const [eTag, ex] of [['l', -L.plankLen * 0.5 - 0.018], ['r', L.plankLen * 0.5 + 0.018]]) {
            const cleat = makeMesh(`plank_cleat_${pi + 1}_${eTag}`, cleatGeo, matHardware);
            cleat.position.set(ex, plankY - 0.008, pz);
            animGroup.add(cleat);
        }
    }
    plankGeo.dispose();
    cleatGeo.dispose();

    const toolboxBase = markNamedPart(makeMesh('deck_toolbox_body', makeRoundedBox(0.36, 0.16, 0.20, 0.014, 1, 2.5), matTrim));
    toolboxBase.position.set(-0.56, L.deckTopY + 0.08 - 0.008, -0.22);
    animGroup.add(toolboxBase);
    const toolboxLid = makeMesh('deck_toolbox_lid', bakeConvexEdgeHighlight(makeRoundedBox(0.376, 0.044, 0.214, 0.010, 1, 2.5)), matHardware);
    toolboxLid.position.set(-0.56, L.deckTopY + 0.168 - 0.008, -0.22);
    animGroup.add(toolboxLid);
    const toolboxHandle = makeMesh('deck_toolbox_handle', makeRoundedBox(0.14, 0.036, 0.026, 0.008, 1, 2.5), matRubber);
    toolboxHandle.position.set(-0.56, L.deckTopY + 0.204 - 0.008, -0.22);
    animGroup.add(toolboxHandle);

    if (hasSafetyCage) {
        const topRailY = L.totalH - 0.04;
        const midRailY = L.deckLevelY + L.guardH * 0.52;
        const railGeo = makeRoundedBox(L.bayW, 0.042, 0.042, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
        for (const [rName, ry] of [['top', topRailY], ['mid', midRailY]]) {
            for (const [zTag, rz] of [['front', L.postZ], ['rear', -L.postZ]]) {
                const rail = markNamedPart(makeMesh(`guardrail_${rName}_${zTag}`, railGeo, matTrim));
                rail.position.set(0, ry, rz);
                animGroup.add(rail);
            }
        }
        railGeo.dispose();

        const endRailGeo = makeRoundedBox(0.038, 0.038, transomLen, 0.008, 1, L.smoothness);
        for (const [sTag, sx] of [['l', -L.postX], ['r', L.postX]]) {
            const endRail = makeMesh(`end_guardrail_${sTag}`, endRailGeo, matTrim);
            endRail.position.set(sx, topRailY - 0.046, 0);
            animGroup.add(endRail);
        }
        endRailGeo.dispose();

        const toeH = 0.135;
        const toeY = L.deckTopY + toeH * 0.5 - 0.008;
        const toeGeo = makeRoundedBox(L.plankLen + 0.04, toeH, 0.026, 0.006, 1, 2.5);
        const toeFront = markNamedPart(makeMesh('toeboard_front', toeGeo, matTrim));
        toeFront.position.set(0, toeY, L.postZ + 0.036);
        animGroup.add(toeFront);
        const toeRear = makeMesh('toeboard_rear', toeGeo, matTrim);
        toeRear.position.set(0, toeY, -L.postZ - 0.036);
        animGroup.add(toeRear);
        toeGeo.dispose();

        mountSurfaceDecal('toeboard_hazard_decal', toeFront, matHazardStripe, [L.plankLen - 0.04, toeH - 0.022], {
            face: '+z', surfaceOffset: 0.0045
        });

        const signPlate = markNamedPart(makeMesh('caution_sign_plate', makeRoundedBox(0.46, 0.24, 0.018, 0.006, 1, 2.5), matHardware));
        signPlate.position.set(-0.28, midRailY, L.postZ + 0.032);
        animGroup.add(signPlate);
        mountSurfaceDecal('caution_sign_decal', signPlate, matCautionSign, [0.43, 0.21], {
            face: '+z', surfaceOffset: 0.0045
        });

        const lampX = -0.74;
        const lampClamp = makeMesh('worklight_clamp', makeRoundedBox(0.072, 0.088, 0.078, 0.010, 1, 2.5), matHardware);
        lampClamp.position.set(lampX, topRailY + 0.02, L.postZ);
        animGroup.add(lampClamp);

        const lampBody = markNamedPart(makeMesh('worklight_housing', makeRecessedPanel(0.22, 0.14, 0.095, 0.022, 0.036, 0.008, { upAxis: '+z' }), matTrim));
        lampBody.position.set(lampX, topRailY + 0.125, L.postZ + 0.022);
        animGroup.add(lampBody);

        const lampLens = markNamedPart(makeMesh('worklight_led_lens', makeRoundedBox(0.165, 0.088, 0.016, 0.004, 1, 2.2), matLampGlow, false));
        lampLens.position.set(lampX, topRailY + 0.125, L.postZ + 0.048);
        animGroup.add(lampLens);

        const beaconBase = makeMesh('hazard_beacon_base', makeRoundedBox(0.076, 0.056, 0.076, 0.010, 1, 2.5), matHardware);
        beaconBase.position.set(L.postX, topRailY + 0.048, L.postZ);
        animGroup.add(beaconBase);
        const beaconDome = markNamedPart(makeMesh('hazard_beacon_dome', makeLatheProfile([
            [0, 0], [0.034, 0], [0.034, 0.044], [0.026, 0.068], [0, 0.076]
        ], 12), matBeacon, false));
        beaconDome.position.set(L.postX, topRailY + 0.072, L.postZ);
        animGroup.add(beaconDome);
    }

    if (hasAccessLadder) {
        const ladCenterX = 0.50;
        const ladHalfW = 0.19;
        const ladZ = L.postZ + 0.105;
        const ladTopY = L.deckLevelY + 0.12;
        const footGeo = makeRoundedBox(0.056, 0.032, 0.064, 0.008, 1, 2.4);
        const hookGeo = makeRoundedBox(0.046, 0.052, 0.14, 0.008, 1, 2.5);
        for (const [sTag, sx] of [['l', ladCenterX - ladHalfW], ['r', ladCenterX + ladHalfW]]) {
            const stile = markNamedPart(makeStrutBetween(`ladder_stile_${sTag}`, [sx, 0.02, ladZ], [sx, ladTopY, ladZ], 0.020, matTube, { embed: 0.012, parent: animGroup }));
            markNamedPart(stile);

            const foot = makeMesh(`ladder_foot_${sTag}`, footGeo, matRubber);
            foot.position.set(sx, 0.016, ladZ);
            animGroup.add(foot);

            const hook = makeMesh(`ladder_hook_${sTag}`, hookGeo, matHardware);
            hook.position.set(sx, L.deckLevelY + 0.02, L.postZ + 0.048);
            animGroup.add(hook);
        }
        footGeo.dispose();
        hookGeo.dispose();

        const rungCount = Math.max(5, Math.floor((L.deckLevelY - 0.15) / 0.32));
        for (let ri = 0; ri < rungCount; ri++) {
            const ry = 0.28 + ri * ((L.deckLevelY - 0.34) / Math.max(1, rungCount - 1));
            makeStrutBetween(
                `ladder_rung_${ri + 1}`,
                [ladCenterX - ladHalfW, ry, ladZ],
                [ladCenterX + ladHalfW, ry, ladZ],
                L.rRung, matHardware, { embed: 0.014, parent: animGroup }
            );
        }
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('slot_1', animGroup, [0, L.deckTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'tool'] });
    addSocket('top_stack', animGroup, [0, L.totalH, 0], [0, 0, 0], { accepts: ['prop_small', 'tool'] });
    addAutoCollider(animGroup, { name: 'col_scaffolding_frame', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}