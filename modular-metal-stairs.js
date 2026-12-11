// Asset: modular_metal_stairs | Pack: warehouse_logistics | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m grid-locked) | Rig: static_diorama
// Industrial steel staircase with diamond-plate treads, hazard nosing, LED step strips, and modular railings.

export const meta = {
    id: 'modular_metal_stairs',
    name: 'Modular Metal Stairs',
    pack: 'warehouse_logistics',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_stairs', 'industrial_catwalk'],
    sceneTags: ['industrial', 'warehouse', 'stairs', 'metal', 'modular', 'catwalk'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'factory_steel', options: ['factory_steel', 'safety_yellow', 'rust_foundry'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        riseHeight: { type: 'number', group: 'proportion', default: 2.0, min: 1.6, max: 2.4, step: 0.2 },
        stepCount: { type: 'number', group: 'proportion', default: 8, min: 6, max: 10, step: 1 },
        railingStyle: { type: 'select', group: 'structure', default: 'both', options: ['both', 'left_only', 'none'] },
        hasUnderSupport: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Factory Steel Stairs', values: { colorway: 'factory_steel', accentColor: '', riseHeight: 2.0, stepCount: 8, railingStyle: 'both', hasUnderSupport: true, nightMode: false } },
        compact_min: { label: 'Compact Bare Flight', values: { colorway: 'factory_steel', accentColor: '', riseHeight: 1.6, stepCount: 6, railingStyle: 'none', hasUnderSupport: false, nightMode: false } },
        grand_max: { label: 'Tall Safety Catwalk', values: { colorway: 'safety_yellow', accentColor: '', riseHeight: 2.4, stepCount: 10, railingStyle: 'both', hasUnderSupport: true, nightMode: false } },
        night_or_state: { label: 'Night Shift Illuminated', values: { colorway: 'factory_steel', accentColor: '#FF9E2C', riseHeight: 2.0, stepCount: 9, railingStyle: 'both', hasUnderSupport: true, nightMode: true } },
        alt_silhouette: { label: 'Foundry One-Side Rail', values: { colorway: 'rust_foundry', accentColor: '#00E5FF', riseHeight: 2.2, stepCount: 8, railingStyle: 'left_only', hasUnderSupport: true, nightMode: false } }
    },
    relatedAssets: ['industrial_catwalk_platform', 'warehouse_pallet_rack', 'industrial_safety_railing', 'factory_mezzanine_floor'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['factory_steel', 'safety_yellow', 'rust_foundry'], 'factory_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const riseHeight = clamp(options.riseHeight, 1.6, 2.4, 2.0);
    const stepCount = clampInt(options.stepCount, 6, 10, 8);
    const railingStyle = pick(options.railingStyle, ['both', 'left_only', 'none'], 'both');
    const hasUnderSupport = options.hasUnderSupport !== undefined ? Boolean(options.hasUnderSupport) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, riseHeight, stepCount, railingStyle, hasUnderSupport, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        factory_steel: { frame: '#4C5664', tread: '#333A44', steel: '#B4C0CC', hazard: '#E5A924', rubber: '#262A30', led: '#00E5FF' },
        safety_yellow: { frame: '#D69A22', tread: '#2E343D', steel: '#BCC7D3', hazard: '#2B3038', rubber: '#22262B', led: '#FF9E2C' },
        rust_foundry: { frame: '#6B4636', tread: '#3B3533', steel: '#9AA3AB', hazard: '#D97B29', rubber: '#282524', led: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.factory_steel;
    const ledHex = resolveHex(accentColor, pal.led);

    const landingD = 0.56;
    const runStartZ = 0.92;
    const runEndZ = -1.0 + landingD;
    const runLen = runStartZ - runEndZ;
    const stepRise = riseHeight / (stepCount + 1);
    const stepRun = runLen / stepCount;

    const L = strictLayout({
        stairW: 2.0,
        stairD: 2.0,
        halfW: 1.0,
        halfD: 1.0,
        riseH: riseHeight,
        stepCount,
        landingD,
        deckThick: 0.085,
        runStartZ,
        runEndZ,
        runLen,
        stepRise,
        stepRun,
        treadThick: 0.046,
        stringerW: 0.108,
        stringerX: 0.916,
        stringerDepth: 0.24,
        innerSpan: 1.724,
        railH: 0.94,
        railX: 0.922,
        rRail: 0.024,
        rMidRail: 0.016,
        rPost: 0.022,
        rBolt: 0.015,
        rStrut: 0.026,
        colW: 0.11,
        colX: 0.87,
        colZ: -0.84,
        padH: 0.022
    });

    const matFrame = makeMat('mat_stair_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.46, metalness: 0.44, hdrMetalness: 0.74,
        microKind: 'metal', weathering: roleProfile.weatheringPreset, aoYRange: [0, L.riseH]
    });
    const matTread = makeMat('mat_stair_tread', 'secondary_trim', {
        color: pal.tread, roughness: 0.58, metalness: 0.36, hdrMetalness: 0.62,
        microKind: 'knurled_grip', weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_stair_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88,
        microKind: 'metal'
    });
    const matHazard = makeMat('mat_stair_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.42, metalness: 0.14, hdrMetalness: 0.22
    });
    const matRubber = makeMat('mat_stair_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matLed = makeMat('mat_stair_led', 'emissive_core', {
        color: ledHex, roughness: 0.14, metalness: 0.06,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.18,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matCautionDecal = makeCanvasDecal('mat_stair_caution_decal', (ctx, w, h) => {
        ctx.fillStyle = '#E5A924';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1E2228';
        for (let sx = -h; sx < w + h; sx += 44) {
            ctx.beginPath();
            ctx.moveTo(sx, 0);
            ctx.lineTo(sx + 20, 0);
            ctx.lineTo(sx - 18, h);
            ctx.lineTo(sx - 38, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1E2228';
        ctx.fillRect(68, 18, w - 136, h - 36);
        ctx.strokeStyle = '#E5A924';
        ctx.lineWidth = 4;
        ctx.strokeRect(72, 22, w - 144, h - 44);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CAUTION · 500 KG', w * 0.5, h * 0.5 + 2, w - 168);
    }, { width: 512, height: 128, roughness: 0.45, metalness: 0.06 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.factory_steel;
        const lHex = rHex(applied.accentColor, p.led);
        if (matByName.mat_stair_frame) matByName.mat_stair_frame.color.set(p.frame);
        if (matByName.mat_stair_tread) matByName.mat_stair_tread.color.set(p.tread);
        if (matByName.mat_stair_steel) matByName.mat_stair_steel.color.set(p.steel);
        if (matByName.mat_stair_hazard) matByName.mat_stair_hazard.color.set(p.hazard);
        if (matByName.mat_stair_rubber) matByName.mat_stair_rubber.color.set(p.rubber);
        if (matByName.mat_stair_led) {
            matByName.mat_stair_led.color.set(lHex);
            setDayEmissive(matByName.mat_stair_led, lHex, 0.18);
            setNightEmissive(matByName.mat_stair_led, lHex, 1.55);
        }
    });

    // 1. Grid-locked 2.000m Base Threshold Sill & Top Landing Deck
    const baseSill = markNamedPart(makeMesh(
        'stair_base_sill',
        makeRoundedBox(L.stairW, 0.044, 0.18, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matFrame
    ));
    baseSill.position.set(0, L.padH + 0.016, L.halfD - 0.09);
    animGroup.add(baseSill);

    const padGeo = makeRoundedBox(0.24, L.padH, 0.16, 0.006, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const pad = makeMesh(`base_rubber_pad_${sgn > 0 ? 'l' : 'r'}`, padGeo, matRubber);
        pad.position.set(sgn * 0.80, L.padH * 0.5, L.halfD - 0.09);
        animGroup.add(pad);
    }
    padGeo.dispose();

    const landingDeck = markNamedPart(makeMesh(
        'stair_landing_deck',
        makeRoundedBox(L.stairW, L.deckThick, L.landingD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matTread
    ));
    landingDeck.position.set(0, L.riseH - L.deckThick * 0.5, -L.halfD + L.landingD * 0.5);
    animGroup.add(landingDeck);

    const landingNosing = markNamedPart(makeMesh(
        'landing_front_nosing',
        makeRoundedBox(L.innerSpan - 0.02, 0.022, 0.042, 0.005, 1, 2.5),
        matHazard
    ));
    landingNosing.position.set(0, L.riseH + 0.003, L.runEndZ + 0.016);
    animGroup.add(landingNosing);

    const landingRearBeam = markNamedPart(makeMesh(
        'landing_rear_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.stairW - 0.016, 0.14, 0.088, 0.010, 1, 2.5)),
        matFrame
    ));
    landingRearBeam.position.set(0, L.riseH - L.deckThick - 0.062, -L.halfD + 0.056);
    animGroup.add(landingRearBeam);

    const landingRearLed = makeMesh(
        'landing_rear_led',
        makeRoundedBox(0.56, 0.018, 0.016, 0.004, 1, 2.4),
        matLed,
        false
    );
    landingRearLed.position.set(0, L.riseH - L.deckThick - 0.018, -L.halfD + 0.010);
    animGroup.add(landingRearLed);

    mountSurfaceDecal('decal_rear_caution', landingRearBeam, matCautionDecal, [0.58, 0.11], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 2. Left & Right Sculpted Sloped Steel Stringers + Gussets + Bolts
    const yFrontTop = L.stepRise * 0.65;
    const yRearTop = L.riseH - L.deckThick + 0.02;
    const stringerPts = [
        [L.runStartZ + 0.04, L.padH + 0.012],
        [L.runStartZ + 0.04, yFrontTop],
        [L.runEndZ, yRearTop],
        [-L.halfD + 0.02, yRearTop],
        [-L.halfD + 0.02, yRearTop - L.stringerDepth],
        [L.runEndZ + 0.06, yRearTop - L.stringerDepth],
        [L.runStartZ - 0.16, L.padH + 0.012]
    ];
    const stringerGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(stringerPts, L.stringerW, 0.010, { axis: 'x', cornerRadius: 0.014, bevelSegments: 2 })
    );
    const gussetGeo = makeRoundedBox(0.020, 0.16, 0.24, 0.005, 1, 2.5);
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.022, 6);
    boltGeo.rotateZ(Math.PI * 0.5);

    const evalStringerTopY = (zVal) => {
        if (zVal <= L.runEndZ) return yRearTop;
        const t = clamp((L.runStartZ - zVal) / L.runLen, 0, 1, 0);
        return yFrontTop + (yRearTop - yFrontTop) * t;
    };

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stringer = markNamedPart(makeMesh(`stair_stringer_${tag}`, stringerGeo, matFrame));
        stringer.position.set(sgn * L.stringerX, 0, 0);
        animGroup.add(stringer);

        const footGusset = makeMesh(`stringer_foot_gusset_${tag}`, gussetGeo, matSteel);
        footGusset.position.set(sgn * (L.stringerX + L.stringerW * 0.5 + 0.006), L.padH + 0.10, L.runStartZ - 0.08);
        animGroup.add(footGusset);

        const topGusset = makeMesh(`stringer_top_gusset_${tag}`, gussetGeo, matSteel);
        topGusset.position.set(sgn * (L.stringerX + L.stringerW * 0.5 + 0.006), yRearTop - 0.10, -L.halfD + 0.20);
        animGroup.add(topGusset);

        for (let b = 0; b < 3; b++) {
            const bz = L.runStartZ - 0.18 - b * (L.runLen * 0.34);
            const by = evalStringerTopY(bz) - L.stringerDepth * 0.45;
            const bolt = makeMesh(`stringer_bolt_${tag}_${b + 1}`, boltGeo, matSteel, false);
            bolt.position.set(sgn * (L.stringerX + L.stringerW * 0.5 + 0.006), by, bz);
            animGroup.add(bolt);
        }
    }
    stringerGeo.dispose();
    gussetGeo.dispose();
    boltGeo.dispose();

    // Side caution plaque mounted on left stringer upper apron (front_34 focal graphic)
    const sidePlaque = makeMesh(
        'stringer_caution_plaque_l',
        makeRoundedBox(0.018, 0.12, 0.44, 0.004, 1, 2.4),
        matFrame
    );
    sidePlaque.position.set(L.stringerX + L.stringerW * 0.5 + 0.006, yRearTop - 0.11, -L.halfD + 0.32);
    animGroup.add(sidePlaque);
    mountSurfaceDecal('decal_side_caution', sidePlaque, matCautionDecal, [0.40, 0.10], {
        face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 3. Center Under-Flight Spine Beam
    const spineBeam = markNamedPart(makeStrutBetween(
        'stair_center_spine',
        [0, L.padH + 0.04, L.runStartZ - 0.06],
        [0, yRearTop - 0.10, L.runEndZ - 0.08],
        [0.042, 0.042],
        matFrame,
        { embed: 0.03, radialSeg: lodSeg(8, 6), parent: animGroup }
    ));
    spineBeam.castShadow = true;

    // 4. Stepped Anti-Slip Treads + Hazard Nosing Bars + Under-Step LED Strips
    const treadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerSpan + 0.04, L.treadThick, L.stepRun * 0.98, 0.008, 1, 2.4));
    const nosingGeo = makeRoundedBox(L.innerSpan - 0.02, 0.016, 0.034, 0.004, 1, 2.5);
    const ledGeo = makeRoundedBox(L.innerSpan * 0.34, 0.010, 0.012, 0.003, 1, 2.4);

    for (let i = 0; i < L.stepCount; i++) {
        const yTop = (i + 1) * L.stepRise;
        const zMid = L.runStartZ - (i + 0.5) * L.stepRun;

        const tread = makeMesh(`stair_tread_${i + 1}`, treadGeo, matTread);
        tread.position.set(0, yTop - L.treadThick * 0.5, zMid);
        animGroup.add(tread);

        const nosing = makeMesh(`stair_nosing_${i + 1}`, nosingGeo, matHazard);
        nosing.position.set(0, yTop + 0.002, zMid + L.stepRun * 0.44);
        animGroup.add(nosing);

        const stepLed = makeMesh(`stair_led_${i + 1}`, ledGeo, matLed, false);
        stepLed.position.set(0, yTop - L.treadThick * 0.65, zMid + L.stepRun * 0.47);
        animGroup.add(stepLed);
    }
    treadGeo.dispose();
    nosingGeo.dispose();
    ledGeo.dispose();

    // 5. Optional Under-Landing Support Columns & X-Bracing
    if (hasUnderSupport) {
        const colH = L.riseH - L.deckThick - L.padH + 0.02;
        const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW, colH, L.colW, 0.010, 1, 2.5));
        const footPlateGeo = makeRoundedBox(0.20, 0.028, 0.20, 0.006, 1, 2.4);
        const footPadGeo = makeRoundedBox(0.22, L.padH, 0.22, 0.006, 1, 2.4);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const col = markNamedPart(makeMesh(`support_column_${tag}`, colGeo, matFrame));
            col.position.set(sgn * L.colX, L.padH + colH * 0.5, L.colZ);
            animGroup.add(col);

            const footPlate = makeMesh(`support_foot_plate_${tag}`, footPlateGeo, matSteel);
            footPlate.position.set(sgn * L.colX, L.padH + 0.014, L.colZ);
            animGroup.add(footPlate);

            const footPad = makeMesh(`support_foot_pad_${tag}`, footPadGeo, matRubber);
            footPad.position.set(sgn * L.colX, L.padH * 0.5, L.colZ);
            animGroup.add(footPad);

            makeStrutBetween(
                `support_knee_brace_${tag}`,
                [sgn * L.colX, L.riseH * 0.44, L.colZ],
                [sgn * L.stringerX, evalStringerTopY(L.runEndZ + 0.34) - L.stringerDepth * 0.65, L.runEndZ + 0.34],
                [L.rStrut, L.rStrut],
                matFrame,
                { embed: 0.03, radialSeg: lodSeg(8, 6), parent: animGroup }
            );
        }
        colGeo.dispose();
        footPlateGeo.dispose();
        footPadGeo.dispose();

        makeStrutBetween(
            'support_xbrace_a',
            [-L.colX, L.padH + 0.16, L.colZ - 0.012],
            [L.colX, L.riseH - L.deckThick - 0.18, L.colZ - 0.012],
            [0.020, 0.020],
            matSteel,
            { embed: 0.03, radialSeg: lodSeg(8, 6), parent: animGroup }
        );
        makeStrutBetween(
            'support_xbrace_b',
            [L.colX, L.padH + 0.16, L.colZ + 0.012],
            [-L.colX, L.riseH - L.deckThick - 0.18, L.colZ + 0.012],
            [0.020, 0.020],
            matSteel,
            { embed: 0.03, radialSeg: lodSeg(8, 6), parent: animGroup }
        );
        makeStrutBetween(
            'support_mid_tie',
            [-L.colX, L.riseH * 0.46, L.colZ],
            [L.colX, L.riseH * 0.46, L.colZ],
            [0.026, 0.026],
            matFrame,
            { embed: 0.03, radialSeg: lodSeg(8, 6), parent: animGroup }
        );
    }

    // 6. Optional Modular Tubular Handrails, Stanchions & Kickplates
    const railSides = railingStyle === 'both' ? [-1, 1] : (railingStyle === 'left_only' ? [1] : []);
    if (railSides.length > 0) {
        const postZs = [L.runStartZ - 0.06, L.runStartZ - L.runLen * 0.5, L.runEndZ + 0.02, -L.halfD + 0.08];
        const postGeo = new THREE.CylinderGeometry(L.rPost, L.rPost, L.railH + 0.04, lodSeg(10, 6));
        const collarGeo = makeRoundedBox(0.068, 0.042, 0.068, 0.008, 1, 2.4);
        const kickGeo = makeRoundedBox(0.024, 0.11, L.landingD - 0.06, 0.005, 1, 2.4);

        for (const sgn of railSides) {
            const tag = sgn > 0 ? 'l' : 'r';
            const rx = sgn * L.railX;
            const topPts = [];
            const midPts = [];

            for (let p = 0; p < postZs.length; p++) {
                const pz = postZs[p];
                const pyBase = evalStringerTopY(pz);
                const post = makeMesh(`railing_post_${tag}_${p + 1}`, postGeo, matFrame);
                post.position.set(rx, pyBase + L.railH * 0.5 - 0.01, pz);
                animGroup.add(post);

                const collar = makeMesh(`railing_collar_${tag}_${p + 1}`, collarGeo, matSteel);
                collar.position.set(rx, pyBase + 0.016, pz);
                animGroup.add(collar);

                topPts.push([rx, pyBase + L.railH, pz]);
                midPts.push([rx, pyBase + L.railH * 0.52, pz]);
            }

            const topRailGeo = makeTaperedTube(topPts, L.rRail, lodSeg(20, 12), lodSeg(10, 6), { capEnds: true });
            const topRail = markNamedPart(makeMesh(`handrail_top_${tag}`, topRailGeo, matSteel));
            animGroup.add(topRail);

            const midRailGeo = makeTaperedTube(midPts, L.rMidRail, lodSeg(18, 10), lodSeg(8, 6), { capEnds: true });
            const midRail = makeMesh(`handrail_mid_${tag}`, midRailGeo, matHazard);
            animGroup.add(midRail);

            const kickplate = makeMesh(`landing_kickplate_${tag}`, kickGeo, matHazard);
            kickplate.position.set(rx - sgn * 0.018, L.riseH + 0.052, -L.halfD + L.landingD * 0.5);
            animGroup.add(kickplate);
        }

        postGeo.dispose();
        collarGeo.dispose();
        kickGeo.dispose();
    }

    // 7. Standard 2m Modular Snap Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, 1.0], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('top_stack', animGroup, [0, L.riseH, -L.halfD + L.landingD * 0.5], [0, 0, 0], { accepts: ['prop_small'] });

    const slopeAngle = Math.atan2(L.riseH - L.deckThick, L.runLen);
    const rampLen = Math.hypot(L.runLen, L.riseH - L.deckThick);
    addCollider({
        name: 'col_stair_ramp',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.riseH - L.deckThick) * 0.5, (L.runStartZ + L.runEndZ) * 0.5],
        rot: [slopeAngle, 0, 0],
        halfExtents: [L.halfW, 0.14, rampLen * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_landing_deck',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.riseH - L.deckThick * 0.5, -L.halfD + L.landingD * 0.5],
        halfExtents: [L.halfW, L.deckThick * 0.5, L.landingD * 0.5],
        layer: 'architecture'
    });

    for (const sgn of railSides) {
        addCollider({
            name: `col_railing_${sgn > 0 ? 'l' : 'r'}`,
            type: 'box',
            parentNode: animGroup,
            center: [sgn * L.railX, L.riseH * 0.5 + L.railH * 0.45, 0],
            halfExtents: [0.04, L.railH * 0.5, L.halfD],
            layer: 'architecture'
        });
    }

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