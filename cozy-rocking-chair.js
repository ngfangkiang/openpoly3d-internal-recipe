// Asset: cozy_rocking_chair | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'cozy_rocking_chair',
    name: 'Cozy Artisan Rocking Chair',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating', 'rocking_motion', 'cozy_lounge'],
    sceneTags: ['chair', 'rocking_chair', 'furniture', 'interior', 'wood', 'cozy', 'lounge', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_cream', options: ['walnut_cream', 'cherry_plaid', 'oak_sage'] },
        backHeight: { type: 'number', group: 'proportion', default: 1.06, min: 0.94, max: 1.18, step: 0.06 },
        hasCushions: { type: 'boolean', group: 'structure', default: true },
        hasSideCaddy: { type: 'boolean', group: 'structure', default: true },
        rockTilt: { type: 'number', group: 'state', default: 0.0, min: -1.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.90, max: 1.10, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut Hearth Rocker', values: { colorway: 'walnut_cream', backHeight: 1.06, hasCushions: true, hasSideCaddy: true, rockTilt: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Bare Oak', values: { colorway: 'oak_sage', backHeight: 0.94, hasCushions: false, hasSideCaddy: false, rockTilt: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Tall Cherry Recliner', values: { colorway: 'cherry_plaid', backHeight: 1.18, hasCushions: true, hasSideCaddy: true, rockTilt: -0.75, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Fireside Reading Lamp', values: { colorway: 'walnut_cream', backHeight: 1.12, hasCushions: true, hasSideCaddy: true, rockTilt: -0.5, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Nordic Sage Rocker', values: { colorway: 'oak_sage', backHeight: 1.06, hasCushions: true, hasSideCaddy: false, rockTilt: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['knit_floor_ottoman', 'artisan_side_table', 'woven_living_rug', 'brass_floor_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, rand, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_cream', 'cherry_plaid', 'oak_sage'], 'walnut_cream');
    const backHeight = clamp(options.backHeight, 0.94, 1.18, 1.06);
    const hasCushions = options.hasCushions !== undefined ? Boolean(options.hasCushions) : true;
    const hasSideCaddy = options.hasSideCaddy !== undefined ? Boolean(options.hasSideCaddy) : true;
    const rockTilt = clamp(options.rockTilt, -1.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.90, 1.10, 1.0);

    setAppliedOptions({ colorway, backHeight, hasCushions, hasSideCaddy, rockTilt, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        walnut_cream: { wood: '#7D4E2D', darkWood: '#5A351C', cloth: '#EFE6D5', throwCol: '#B84A39', leather: '#5E3B24', brass: '#D4A24C', book: '#2F5D62', glow: '#FF9E2C' },
        cherry_plaid: { wood: '#8B3A2B', darkWood: '#5E241A', cloth: '#D9C5A3', throwCol: '#2F6F4E', leather: '#4B2E1E', brass: '#DFB15B', book: '#C93B4B', glow: '#FFB347' },
        oak_sage: { wood: '#C49A6C', darkWood: '#946D43', cloth: '#8FA98F', throwCol: '#E8D8BE', leather: '#6B4930', brass: '#C2CDD8', book: '#3D5A80', glow: '#FFE599' }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_cream;

    const seatYBase = 0.445 * S;
    const cushionHVal = 0.056 * S;
    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.35,
        seatW: 0.56 * S,
        seatD: 0.50 * S,
        seatThick: 0.044 * S,
        seatY: seatYBase,
        seatBotY: seatYBase - 0.044 * S,
        seatSurfaceY: hasCushions ? seatYBase + cushionHVal * 0.72 : seatYBase,
        cushionH: cushionHVal,
        legHalfW: 0.235 * S,
        frontLegZ: 0.195 * S,
        rearLegZ: -0.195 * S,
        rockerHalfL: 0.44 * S,
        rockerArcR: 1.32 * S,
        runnerW: 0.036 * S,
        runnerH: 0.044 * S,
        backBaseZ: -0.215 * S,
        backH: Math.max(0.46, backHeight - 0.445) * S,
        backHalfW: 0.245 * S,
        backTiltRad: -0.17,
        armX: 0.268 * S,
        armY: seatYBase + 0.215 * S,
        armThick: 0.034 * S,
        armW: 0.064 * S,
        armFrontZ: 0.235 * S,
        rockRad: rockTilt < 0 ? rockTilt * (12 * Math.PI / 180) : rockTilt * (10 * Math.PI / 180)
    });

    const evalRockerBotY = (zVal) => {
        const clampedZ = Math.min(Math.abs(zVal), L.rockerHalfL);
        return L.rockerArcR - Math.sqrt(Math.max(0.01, L.rockerArcR * L.rockerArcR - clampedZ * clampedZ));
    };
    const evalRockerTopY = (zVal) => {
        const u = Math.min(1, Math.abs(zVal) / L.rockerHalfL);
        const thick = L.runnerH * (1 - 0.26 * u * u);
        return evalRockerBotY(zVal) + thick;
    };

    const matWood = makeMat('mat_rocker_wood', 'wood_natural', { color: pal.wood, roughness: 0.70, metalness: 0.02, aoMode: 'warm' });
    const matDarkWood = makeMat('mat_rocker_dark_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.74, metalness: 0.02, aoMode: 'warm' });
    const matCloth = makeMat('mat_rocker_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold' });
    const matThrow = makeMat('mat_rocker_throw', 'cloth_accent', { color: pal.throwCol, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_rocker_leather', 'secondary_trim', { color: pal.leather, roughness: 0.76, metalness: 0.03, microKind: 'leather' });
    const matBrass = makeMat('mat_rocker_brass', 'metal_hardware', { color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90 });
    const matBook = makeMat('mat_rocker_book', 'primary_surface', { color: pal.book, roughness: 0.62, metalness: 0.02, microKind: 'cloth' });
    const matPages = makeMat('mat_rocker_pages', 'secondary_trim', { color: '#F6EEDF', roughness: 0.86, metalness: 0.0 });
    const matGlow = makeMat('mat_rocker_lamp_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.12, metalness: 0.05,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.65 : 0.20,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.20,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const medallionDecal = makeCanvasDecal('mat_rocker_medallion', (ctx, w, h) => {
        ctx.fillStyle = '#C8963E';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#5C3D18';
        ctx.lineWidth = w * 0.05;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#3B250C';
        ctx.font = `bold ${Math.round(w * 0.19)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('1894', w * 0.5, h * 0.44, w * 0.65);
        ctx.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
        ctx.fillText('ARTISAN', w * 0.5, h * 0.64, w * 0.65);
    }, { size: 256, roughness: 0.28, metalness: 0.52, clipCircle: true });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_cream;
        if (matByName.mat_rocker_wood) matByName.mat_rocker_wood.color.set(p.wood);
        if (matByName.mat_rocker_dark_wood) matByName.mat_rocker_dark_wood.color.set(p.darkWood);
        if (matByName.mat_rocker_cloth) matByName.mat_rocker_cloth.color.set(p.cloth);
        if (matByName.mat_rocker_throw) matByName.mat_rocker_throw.color.set(p.throwCol);
        if (matByName.mat_rocker_leather) matByName.mat_rocker_leather.color.set(p.leather);
        if (matByName.mat_rocker_brass) matByName.mat_rocker_brass.color.set(p.brass);
        if (matByName.mat_rocker_book) matByName.mat_rocker_book.color.set(p.book);
        if (matByName.mat_rocker_lamp_glow) {
            matByName.mat_rocker_lamp_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_rocker_lamp_glow, p.glow, 0.20);
            setNightEmissive(matByName.mat_rocker_lamp_glow, p.glow, 1.65);
        }
    });

    const rockerPivot = markNamedPart(mountPivotAtLocal('rocker_pivot', animGroup, [0, 0.03 * S, 0], {
        role: 'rocker_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-16, 14] },
        idleMotion: { swayAmpDeg: 8, swayHz: 0.45 }
    }));
    const rockerOff = makeOffsetGroup(rockerPivot, 'rocker_tilt_offset', { rot: [L.rockRad, 0, 0], pos: [0, -0.03 * S, 0] });

    // 1. Curved Rocker Runners (Left & Right)
    const runnerPts = [];
    const segSteps = 12;
    for (let i = 0; i <= segSteps; i++) {
        const u = -L.rockerHalfL + (2 * L.rockerHalfL * i) / segSteps;
        runnerPts.push([u, evalRockerBotY(u)]);
    }
    for (let i = segSteps; i >= 0; i--) {
        const u = -L.rockerHalfL + (2 * L.rockerHalfL * i) / segSteps;
        runnerPts.push([u, evalRockerTopY(u)]);
    }
    const runnerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(runnerPts, L.runnerW, 0.006 * S, { axis: 'x', bevelSegments: 2 }));
    const capGeo = makeRoundedBox(L.runnerW + 0.008 * S, 0.026 * S, 0.032 * S, 0.006 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const runner = markNamedPart(makeMesh(`rocker_runner_${tag}`, runnerGeo, matDarkWood));
        runner.position.set(sx * L.legHalfW, 0, 0);
        rockerOff.add(runner);
        for (const sz of [-1, 1]) {
            const tipZ = sz * (L.rockerHalfL - 0.012 * S);
            const tipY = (evalRockerBotY(tipZ) + evalRockerTopY(tipZ)) * 0.5;
            const cap = makeMesh(`rocker_tip_cap_${tag}_${sz > 0 ? 'f' : 'b'}`, capGeo, matBrass);
            cap.position.set(sx * L.legHalfW, tipY, tipZ);
            cap.rotation.x = -sz * 0.30;
            rockerOff.add(cap);
        }
    }
    runnerGeo.dispose(); capGeo.dispose();

    // 2. Turned Splayed Legs + Brass Collars + H-Stretchers
    const yBotF = evalRockerTopY(L.frontLegZ) - 0.015 * S;
    const yBotB = evalRockerTopY(L.rearLegZ) - 0.015 * S;
    const hLegF = L.seatBotY - yBotF + 0.024 * S;
    const hLegB = L.seatBotY - yBotB + 0.024 * S;

    const buildLegGeo = (h) => makeLatheProfile([
        [0, 0], [0.016 * S, 0], [0.018 * S, h * 0.08], [0.023 * S, h * 0.18],
        [0.017 * S, h * 0.30], [0.022 * S, h * 0.52], [0.027 * S, h * 0.72],
        [0.021 * S, h * 0.85], [0.026 * S, h], [0, h]
    ], 10);
    const legGeoF = buildLegGeo(hLegF);
    const legGeoB = buildLegGeo(hLegB);
    const collarGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.024 * S, 0.014 * S], [0.021 * S, 0.026 * S], [0, 0.026 * S]], 10);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const lx = sx * L.legHalfW;
        const legF = markNamedPart(makeMesh(`chair_leg_${tag}_f`, legGeoF, matWood));
        legF.position.set(lx, yBotF, L.frontLegZ);
        const legB = markNamedPart(makeMesh(`chair_leg_${tag}_b`, legGeoB, matWood));
        legB.position.set(lx, yBotB, L.rearLegZ);
        const colF = makeMesh(`leg_collar_${tag}_f`, collarGeo, matBrass);
        colF.position.set(lx, yBotF + 0.010 * S, L.frontLegZ);
        const colB = makeMesh(`leg_collar_${tag}_b`, collarGeo, matBrass);
        colB.position.set(lx, yBotB + 0.010 * S, L.rearLegZ);
        rockerOff.add(legF, legB, colF, colB);

        makeStrutBetween(`side_stretcher_${tag}`, [lx, 0.165 * S, L.rearLegZ], [lx, 0.165 * S, L.frontLegZ], 0.013 * S, matDarkWood, { parent: rockerOff, embed: 0.016 * S });
    }
    makeStrutBetween('front_cross_rung', [-L.legHalfW, 0.205 * S, L.frontLegZ], [L.legHalfW, 0.205 * S, L.frontLegZ], 0.014 * S, matDarkWood, { parent: rockerOff, embed: 0.016 * S });
    makeStrutBetween('rear_cross_rung', [-L.legHalfW, 0.195 * S, L.rearLegZ], [L.legHalfW, 0.195 * S, L.rearLegZ], 0.013 * S, matDarkWood, { parent: rockerOff, embed: 0.016 * S });
    makeStrutBetween('center_h_stretcher', [0, 0.198 * S, L.rearLegZ], [0, 0.202 * S, L.frontLegZ], 0.012 * S, matWood, { parent: rockerOff, embed: 0.015 * S });
    legGeoF.dispose(); legGeoB.dispose(); collarGeo.dispose();

    // 3. Sculpted Saddle Seat Deck & Under-Seat Aprons
    const seatMesh = markNamedPart(makeMesh('chair_seat_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.seatW, L.seatThick, L.seatD, 0.018 * S, 2, L.smooth)), matWood));
    seatMesh.position.set(0, L.seatY - L.seatThick * 0.5, 0);
    const frontApron = makeMesh('seat_apron_front', makeRoundedBox(L.seatW - 0.10 * S, 0.036 * S, 0.026 * S, 0.006 * S, 1, 2.5), matDarkWood);
    frontApron.position.set(0, L.seatBotY - 0.014 * S, L.frontLegZ);
    const rearApron = makeMesh('seat_apron_rear', makeRoundedBox(L.seatW - 0.10 * S, 0.036 * S, 0.026 * S, 0.006 * S, 1, 2.5), matDarkWood);
    rearApron.position.set(0, L.seatBotY - 0.014 * S, L.rearLegZ);
    rockerOff.add(seatMesh, frontApron, rearApron);

    // 4. Tall Turned Spindle Backrest & Arched Crest Rail
    const backGroup = makeGroup('chair_backrest_frame');
    backGroup.position.set(0, L.seatY - 0.014 * S, L.backBaseZ);
    backGroup.rotation.x = L.backTiltRad;
    rockerOff.add(backGroup);

    const stileGeo = makeLatheProfile([
        [0, 0], [0.020 * S, 0], [0.024 * S, L.backH * 0.12], [0.019 * S, L.backH * 0.35],
        [0.023 * S, L.backH * 0.60], [0.018 * S, L.backH * 0.86], [0.025 * S, L.backH * 0.94],
        [0.014 * S, L.backH * 1.01], [0.021 * S, L.backH * 1.06], [0.008 * S, L.backH * 1.11], [0, L.backH * 1.12]
    ], 10);
    for (const sx of [-1, 1]) {
        const stile = markNamedPart(makeMesh(`back_stile_${sx > 0 ? 'l' : 'r'}`, stileGeo, matWood));
        stile.position.set(sx * L.backHalfW, 0, 0);
        backGroup.add(stile);
    }
    stileGeo.dispose();

    const lowerRail = makeMesh('back_lower_rail', makeRoundedBox(L.backHalfW * 2.02, 0.036 * S, 0.028 * S, 0.008 * S, 1, 2.5), matDarkWood);
    lowerRail.position.set(0, 0.075 * S, 0);
    backGroup.add(lowerRail);

    const spindleH = L.backH - 0.045 * S;
    const spindleGeo = makeLatheProfile([
        [0, 0], [0.009 * S, 0], [0.011 * S, spindleH * 0.18], [0.014 * S, spindleH * 0.45],
        [0.010 * S, spindleH * 0.72], [0.012 * S, spindleH * 0.88], [0.009 * S, spindleH], [0, spindleH]
    ], 8);
    const spindleCount = 5;
    for (let i = 0; i < spindleCount; i++) {
        const frac = (i / (spindleCount - 1)) * 2 - 1;
        const sx = frac * (L.backHalfW - 0.055 * S);
        const spindle = makeMesh(`back_spindle_${i + 1}`, spindleGeo, matWood);
        spindle.position.set(sx, 0, 0);
        backGroup.add(spindle);
    }
    spindleGeo.dispose();

    const crestW = L.backHalfW * 2.18;
    const crestPts = [
        [-crestW * 0.5, -0.042 * S],
        [-crestW * 0.28, -0.036 * S],
        [0, -0.032 * S],
        [crestW * 0.28, -0.036 * S],
        [crestW * 0.5, -0.042 * S],
        [crestW * 0.48, 0.034 * S],
        [crestW * 0.22, 0.062 * S],
        [0, 0.074 * S],
        [-crestW * 0.22, 0.062 * S],
        [-crestW * 0.48, 0.034 * S]
    ];
    const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.036 * S, 0.008 * S, { axis: 'z', bevelSegments: 2 }));
    const crestMesh = markNamedPart(makeMesh('back_crest_rail', crestGeo, matDarkWood));
    crestMesh.position.set(0, L.backH - 0.032 * S, 0);
    const crestInlay = makeMesh('crest_brass_inlay', makeRoundedBox(crestW * 0.42, 0.012 * S, 0.008 * S, 0.003 * S, 1, 2.5), matBrass);
    crestInlay.position.set(0, L.backH - 0.022 * S, 0.019 * S);
    backGroup.add(crestMesh, crestInlay);
    crestGeo.dispose();

    mountSurfaceDecal('crest_rear_medallion', crestMesh, medallionDecal, [0.062 * S, 0.062 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: backGroup
    });

    // 5. Sculpted Armrests & Turned Front Supports
    const armLen = L.armFrontZ - L.backBaseZ + 0.04 * S;
    const armMidZ = (L.armFrontZ + L.backBaseZ) * 0.5 + 0.01 * S;
    const armPostH = L.armY - L.seatY + 0.012 * S;
    const armPostGeo = makeLatheProfile([
        [0, 0], [0.014 * S, 0], [0.018 * S, armPostH * 0.22], [0.013 * S, armPostH * 0.45],
        [0.019 * S, armPostH * 0.72], [0.015 * S, armPostH], [0, armPostH]
    ], 10);
    const scrollGeo = makeLatheProfile([[0, -L.armW * 0.5], [0.020 * S, -L.armW * 0.5], [0.022 * S, 0], [0.020 * S, L.armW * 0.5], [0, L.armW * 0.5]], 10);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const arm = markNamedPart(makeMesh(`chair_armrest_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.armW, L.armThick, armLen, 0.012 * S, 2, L.smooth)), matWood));
        arm.position.set(sx * L.armX, L.armY, armMidZ);
        const scroll = makeMesh(`armrest_scroll_${tag}`, scrollGeo, matDarkWood);
        scroll.rotation.z = Math.PI * 0.5;
        scroll.position.set(sx * L.armX, L.armY - 0.004 * S, L.armFrontZ + 0.024 * S);
        const post = makeMesh(`armrest_post_${tag}`, armPostGeo, matWood);
        post.position.set(sx * (L.armX - 0.006 * S), L.seatY - 0.012 * S, L.frontLegZ - 0.01 * S);
        rockerOff.add(arm, scroll, post);
    }
    armPostGeo.dispose(); scrollGeo.dispose();

    // 6. Plush Quilted Cushions & Asymmetric Draped Knit Throw Blanket (hasCushions)
    if (hasCushions) {
        const seatCush = markNamedPart(makeMesh('chair_seat_cushion', makeRoundedBox(L.seatW * 0.88, L.cushionH, L.seatD * 0.84, 0.026 * S, 3, 2.15), matCloth));
        seatCush.position.set(0, L.seatY + L.cushionH * 0.46, 0.015 * S);
        rockerOff.add(seatCush);

        const btnGeo = makeLatheProfile([[0, 0], [0.013 * S, 0.003 * S], [0.010 * S, 0.009 * S], [0, 0.010 * S]], 8);
        for (const bx of [-0.11 * S, 0.11 * S]) {
            for (const bz of [-0.08 * S, 0.10 * S]) {
                const btn = makeMesh(`seat_tuft_btn_${bx > 0 ? 'l' : 'r'}_${bz > 0 ? 'f' : 'b'}`, btnGeo, matThrow);
                btn.position.set(bx, L.seatY + L.cushionH * 0.90, bz);
                rockerOff.add(btn);
            }
        }

        const lumbarH = Math.min(0.24 * S, L.backH * 0.42);
        const lumbarCush = markNamedPart(makeMesh('chair_lumbar_pillow', makeRoundedBox(L.seatW * 0.78, lumbarH, 0.075 * S, 0.030 * S, 3, 2.15), matCloth));
        lumbarCush.position.set(0, lumbarH * 0.56 + 0.04 * S, 0.048 * S);
        lumbarCush.rotation.x = 0.06;
        backGroup.add(lumbarCush);
        for (const bx of [-0.10 * S, 0.10 * S]) {
            const bBtn = makeMesh(`lumbar_tuft_btn_${bx > 0 ? 'l' : 'r'}`, btnGeo, matThrow);
            bBtn.rotation.x = Math.PI * 0.5;
            bBtn.position.set(bx, lumbarH * 0.56 + 0.04 * S, 0.084 * S);
            backGroup.add(bBtn);
        }
        btnGeo.dispose();

        // Asymmetric Draped Knit Throw Blanket on Left Side of Crest Rail
        const throwX = L.backHalfW * 0.44;
        const throwW = 0.17 * S;
        const throwTop = markNamedPart(makeMesh('throw_blanket_drape_top', makeRoundedBox(throwW, 0.036 * S, 0.082 * S, 0.014 * S, 2, 2.2), matThrow));
        throwTop.position.set(throwX, L.backH + 0.015 * S, 0);
        throwTop.rotation.z = -0.05 + (rand() - 0.5) * 0.03;
        const throwFront = makeMesh('throw_blanket_front', makeRoundedBox(throwW * 0.96, 0.22 * S, 0.022 * S, 0.009 * S, 2, 2.2), matThrow);
        throwFront.position.set(throwX, L.backH - 0.095 * S, 0.034 * S);
        throwFront.rotation.set(-0.04, 0, -0.04);
        const throwBack = makeMesh('throw_blanket_back', makeRoundedBox(throwW * 0.98, 0.29 * S, 0.022 * S, 0.009 * S, 2, 2.2), matThrow);
        throwBack.position.set(throwX, L.backH - 0.130 * S, -0.034 * S);
        throwBack.rotation.set(0.05, 0, -0.03);
        backGroup.add(throwTop, throwFront, throwBack);
    }

    // 7. Asymmetric Right-Side Leather Caddy + Hardcover Book + Brass Clip-On Reading Lamp (hasSideCaddy)
    if (hasSideCaddy) {
        const caddyX = -L.armX - L.armW * 0.5 - 0.016 * S;
        const caddyStrap = makeMesh('caddy_arm_strap', makeRoundedBox(L.armW + 0.016 * S, 0.012 * S, 0.18 * S, 0.005 * S, 1, 2.4), matLeather);
        caddyStrap.position.set(-L.armX, L.armY + L.armThick * 0.5 + 0.004 * S, 0.02 * S);
        const caddyPouch = markNamedPart(makeMesh('caddy_leather_pouch', makeRecessedPanel(0.044 * S, 0.16 * S, 0.18 * S, 0.014 * S, 0.028 * S, 0.006 * S, { upAxis: '-x' }), matLeather));
        caddyPouch.position.set(caddyX, L.armY - 0.085 * S, 0.02 * S);
        const bookMesh = makeMesh('caddy_reading_book', makeRoundedBox(0.024 * S, 0.15 * S, 0.115 * S, 0.005 * S, 1, 2.5), matBook);
        bookMesh.position.set(caddyX - 0.008 * S, L.armY - 0.025 * S, 0.025 * S);
        bookMesh.rotation.set(0.06, 0, 0.05);
        const pagesMesh = makeMesh('caddy_book_pages', makeRoundedBox(0.016 * S, 0.142 * S, 0.106 * S, 0.002 * S, 1, 2.5), matPages);
        pagesMesh.position.set(caddyX - 0.008 * S, L.armY - 0.023 * S, 0.027 * S);
        pagesMesh.rotation.set(0.06, 0, 0.05);
        rockerOff.add(caddyStrap, caddyPouch, bookMesh, pagesMesh);

        // Clip-On Brass Reading Lamp mounted to Right Backrest Stile
        const lampBaseY = L.backH * 0.82;
        const lampClamp = makeMesh('reading_lamp_clamp', makeRoundedBox(0.052 * S, 0.044 * S, 0.056 * S, 0.008 * S, 2, 2.5), matBrass);
        lampClamp.position.set(-L.backHalfW - 0.010 * S, lampBaseY, 0);
        const neckPts = [
            [-L.backHalfW - 0.020 * S, lampBaseY + 0.015 * S, 0],
            [-L.backHalfW - 0.065 * S, lampBaseY + 0.15 * S, 0.04 * S],
            [-L.backHalfW - 0.025 * S, lampBaseY + 0.25 * S, 0.13 * S],
            [-L.backHalfW + 0.045 * S, lampBaseY + 0.21 * S, 0.18 * S]
        ];
        const neckGeo = makeTaperedTube(neckPts, [0.009 * S, 0.008 * S, 0.007 * S, 0.007 * S], 14, 8);
        const lampNeck = makeMesh('reading_lamp_gooseneck', neckGeo, matBrass);
        const shadeGeo = makeLatheProfile([
            [0, 0.068 * S], [0.018 * S, 0.068 * S], [0.052 * S, 0.012 * S],
            [0.056 * S, 0], [0.048 * S, 0], [0.014 * S, 0.058 * S], [0, 0.058 * S]
        ], 12);
        const lampShade = markNamedPart(makeMesh('reading_lamp_shade', shadeGeo, matBrass));
        lampShade.position.set(-L.backHalfW + 0.048 * S, lampBaseY + 0.165 * S, 0.185 * S);
        lampShade.rotation.set(0.32, 0, 0.24);
        const lampBulb = makeMesh('reading_lamp_bulb', new THREE.SphereGeometry(0.022 * S, 8, 6), matGlow, false);
        lampBulb.position.set(-L.backHalfW + 0.052 * S, lampBaseY + 0.175 * S, 0.192 * S);
        backGroup.add(lampClamp, lampNeck, lampShade, lampBulb);
        neckGeo.dispose(); shadeGeo.dispose();
    }

    // 8. Standard Sockets & Analytical Collider
    addSocket('seat_point', rockerOff, [0, L.seatSurfaceY, 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small', 'pickup'] });
    addSocket('top_stack', rockerOff, [0, L.seatSurfaceY + 0.01 * S, 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cup_slot', rockerOff, [L.armX, L.armY + L.armThick * 0.5, 0.14 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_rocking_chair_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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