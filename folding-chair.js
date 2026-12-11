// Asset: folding_chair | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'folding_chair',
    name: 'Folding Chair',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating', 'foldable_mechanism', 'portable_furniture'],
    sceneTags: ['chair', 'folding_chair', 'seating', 'furniture', 'interior', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'studio_steel', options: ['studio_steel', 'campus_navy', 'vintage_oak'] },
        seatWidth: { type: 'number', group: 'proportion', default: 0.46, min: 0.40, max: 0.54, step: 0.02 },
        hasCushionPad: { type: 'boolean', group: 'structure', default: true },
        hasArmrests: { type: 'boolean', group: 'structure', default: false },
        foldAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Studio Folding Chair', values: { colorway: 'studio_steel', seatWidth: 0.46, hasCushionPad: true, hasArmrests: false, foldAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Event Chair', values: { colorway: 'campus_navy', seatWidth: 0.40, hasCushionPad: false, hasArmrests: false, foldAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Deluxe Oak Armchair', values: { colorway: 'vintage_oak', seatWidth: 0.54, hasCushionPad: true, hasArmrests: true, foldAmount: 0.0, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Folded Backstage', values: { colorway: 'studio_steel', seatWidth: 0.48, hasCushionPad: true, hasArmrests: true, foldAmount: 0.8, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Half-Folded Utility', values: { colorway: 'vintage_oak', seatWidth: 0.44, hasCushionPad: false, hasArmrests: true, foldAmount: 0.4, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['folding_table', 'stacking_stool', 'director_chair', 'storage_chair_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCurvedPatch, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['studio_steel', 'campus_navy', 'vintage_oak'], 'studio_steel');
    const seatWidth = clamp(options.seatWidth, 0.40, 0.54, 0.46);
    const hasCushionPad = options.hasCushionPad !== undefined ? Boolean(options.hasCushionPad) : true;
    const hasArmrests = options.hasArmrests !== undefined ? Boolean(options.hasArmrests) : false;
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, seatWidth, hasCushionPad, hasArmrests, foldAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        studio_steel: { frame: '#3A414A', shell: '#525964', cushion: '#C93B4B', hardware: '#D4A24C', rubber: '#262A30', glow: '#00E5FF' },
        campus_navy: { frame: '#B8C4D0', shell: '#2F6FD6', cushion: '#3A4E7A', hardware: '#D4A24C', rubber: '#2B3038', glow: '#FF9E2C' },
        vintage_oak: { frame: '#7A4F2B', shell: '#9C6B3F', cushion: '#3B8C5A', hardware: '#D4A24C', rubber: '#332820', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.studio_steel;

    const L = strictLayout({
        S,
        seatW: seatWidth * S,
        seatD: 0.40 * S,
        seatH: 0.45 * S,
        seatThick: 0.026 * S,
        cushionThick: 0.032 * S,
        backTopH: 0.84 * S,
        backBotH: 0.61 * S,
        frontFootZ: 0.23 * S,
        rearFootZ: -0.25 * S,
        backTopZ: -0.20 * S,
        footBaseY: 0.016 * S,
        hingeY: 0.52 * S,
        hingeZ: -0.033 * S,
        seatPivotY: 0.425 * S,
        seatPivotZ: -0.14 * S,
        frameHalfX: seatWidth * 0.5 * S + 0.020 * S,
        rearHalfX: seatWidth * 0.5 * S - 0.008 * S,
        rTube: 0.0135 * S,
        rBrace: 0.010 * S,
        rFoot: 0.017 * S,
        rPivot: 0.020 * S,
        armY: 0.64 * S,
        smooth: roleProfile.smoothness || 2.35
    });

    const isWoodFrame = colorway === 'vintage_oak';
    const matFrame = makeMat('mat_chair_frame', isWoodFrame ? 'wood_natural' : 'metal_hardware', {
        color: pal.frame,
        roughness: isWoodFrame ? 0.72 : 0.34,
        metalness: isWoodFrame ? 0.03 : 0.52,
        hdrMetalness: isWoodFrame ? 0.05 : 0.86,
        weathering: 'subtle'
    });
    const matShell = makeMat('mat_chair_shell', 'primary_surface', {
        color: pal.shell,
        roughness: isWoodFrame ? 0.68 : 0.46,
        metalness: 0.04
    });
    const matCushion = makeMat('mat_chair_cushion', 'cloth_accent', {
        color: pal.cushion,
        roughness: 0.84,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matHardware = makeMat('mat_chair_hardware', 'metal_hardware', {
        color: pal.hardware,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_chair_rubber', 'secondary_trim', {
        color: pal.rubber,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matGlow = makeMat('mat_chair_led', 'emissive_core', {
        color: pal.glow,
        roughness: 0.14,
        metalness: 0.08,
        emissive: pal.glow,
        emissiveIntensity: nightMode ? 1.45 : 0.12,
        dayEmissive: pal.glow,
        dayEmissiveIntensity: 0.12,
        nightEmissive: pal.glow,
        nightEmissiveIntensity: 1.45
    });

    const matTagDecal = makeCanvasDecal('mat_chair_tag', (ctx, w, h) => {
        ctx.fillStyle = '#1E232B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 96px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('A-04', w * 0.5, h * 0.52, w - 48);
    }, {
        width: 256, height: 128, roughness: 0.32, metalness: 0.05, transparent: false,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.05,
        nightEmissive: pal.glow, nightEmissiveIntensity: 0.85
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.studio_steel;
        if (matByName.mat_chair_frame) matByName.mat_chair_frame.color.set(p.frame);
        if (matByName.mat_chair_shell) matByName.mat_chair_shell.color.set(p.shell);
        if (matByName.mat_chair_cushion) matByName.mat_chair_cushion.color.set(p.cushion);
        if (matByName.mat_chair_hardware) matByName.mat_chair_hardware.color.set(p.hardware);
        if (matByName.mat_chair_rubber) matByName.mat_chair_rubber.color.set(p.rubber);
        if (matByName.mat_chair_led) {
            matByName.mat_chair_led.color.set(p.glow);
            setDayEmissive(matByName.mat_chair_led, p.glow, 0.12);
            setNightEmissive(matByName.mat_chair_led, p.glow, 1.45);
        }
        if (matByName.mat_chair_tag) {
            setDayEmissive(matByName.mat_chair_tag, p.glow, 0.05);
            setNightEmissive(matByName.mat_chair_tag, p.glow, 0.85);
        }
    });

    const evalMainRailZ = (y) => {
        const t = (y - L.footBaseY) / (L.backTopH - L.footBaseY);
        return L.frontFootZ + t * (L.backTopZ - L.frontFootZ);
    };
    const mainRailSlopeRad = Math.atan2(L.frontFootZ - L.backTopZ, L.backTopH - L.footBaseY);

    // 1. Primary Continuous U-Arch Tubular Frame (Front Legs -> Backrest Crest)
    const crestDrop = 0.055 * S;
    const crestY = L.backTopH;
    const archPts = [
        [L.frameHalfX, L.footBaseY, L.frontFootZ],
        [L.frameHalfX, L.seatH, evalMainRailZ(L.seatH)],
        [L.frameHalfX, crestY - crestDrop, evalMainRailZ(crestY - crestDrop)],
        [L.frameHalfX - 0.045 * S, crestY, L.backTopZ],
        [0, crestY + 0.008 * S, L.backTopZ - 0.004 * S],
        [-L.frameHalfX + 0.045 * S, crestY, L.backTopZ],
        [-L.frameHalfX, crestY - crestDrop, evalMainRailZ(crestY - crestDrop)],
        [-L.frameHalfX, L.seatH, evalMainRailZ(L.seatH)],
        [-L.frameHalfX, L.footBaseY, L.frontFootZ]
    ];
    const mainArch = markNamedPart(makeMesh('chair_main_u_frame', makeTaperedTube(archPts, L.rTube, 36, 10), matFrame));
    animGroup.add(mainArch);

    // Front Lower Cross-Stretcher + End Collars
    const frontBraceY = 0.15 * S;
    const frontBraceZ = evalMainRailZ(frontBraceY);
    makeStrutBetween('chair_front_stretcher', [-L.frameHalfX, frontBraceY, frontBraceZ], [L.frameHalfX, frontBraceY, frontBraceZ], L.rBrace, matFrame, { parent: animGroup, embed: 0.012 * S });

    const collarGeo = makeLatheProfile([[0, -0.014 * S], [L.rTube * 1.38, -0.014 * S], [L.rTube * 1.48, 0], [L.rTube * 1.38, 0.014 * S], [0, 0.014 * S]], 10);
    const footGlideGeo = makeLatheProfile([[0, 0], [L.rFoot * 1.08, 0], [L.rFoot, 0.012 * S], [L.rTube * 1.18, 0.036 * S], [0, 0.036 * S]], 10);
    const hubCapGeo = makeLatheProfile([[0, -0.012 * S], [L.rPivot, -0.012 * S], [L.rPivot * 1.06, 0], [L.rPivot * 0.82, 0.012 * S], [0, 0.012 * S]], 10);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fFoot = markNamedPart(makeMesh(`chair_foot_front_${tag}`, footGlideGeo, matRubber));
        fFoot.position.set(sgn * L.frameHalfX, 0, L.frontFootZ);
        animGroup.add(fFoot);

        const collar = makeMesh(`chair_front_brace_collar_${tag}`, collarGeo, matHardware);
        collar.position.set(sgn * L.frameHalfX, frontBraceY, frontBraceZ);
        collar.rotation.x = -mainRailSlopeRad;
        animGroup.add(collar);

        const hingeHub = markNamedPart(makeMesh(`chair_hinge_hub_${tag}`, hubCapGeo, matHardware));
        hingeHub.position.set(sgn * (L.frameHalfX + 0.008 * S), L.hingeY, L.hingeZ);
        hingeHub.rotation.z = sgn * -Math.PI * 0.5;
        animGroup.add(hingeHub);
    }

    // 2. Contoured Backrest Shell, Rear Structural Ribbing, Cushion & Night Badge
    const backMidY = (L.backTopH + L.backBotH) * 0.5 - 0.015 * S;
    const backMidZ = evalMainRailZ(backMidY);
    const backH = (L.backTopH - L.backBotH) * 0.86;
    const backW = L.seatW + 0.012 * S;

    const backShell = markNamedPart(makeMesh('chair_backrest_shell', bakeConvexEdgeHighlight(makeCurvedPatch(backW, backH, 0.022 * S, 0.34, 0.08, { segX: 12, segY: 6 })), matShell));
    backShell.position.set(0, backMidY, backMidZ + 0.010 * S);
    backShell.rotation.x = -mainRailSlopeRad;
    animGroup.add(backShell);

    const backRearRib = markNamedPart(makeMesh('chair_backrest_rear_panel', makeRecessedPanel(backW * 0.78, backH * 0.64, 0.018 * S, 0.024 * S, 0.010 * S, 0.005 * S), matFrame));
    backRearRib.position.set(0, backMidY, backMidZ - 0.008 * S);
    backRearRib.rotation.set(mainRailSlopeRad, Math.PI, 0);
    animGroup.add(backRearRib);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (const dy of [-backH * 0.28, backH * 0.28]) {
            const rivet = makeMesh(`chair_back_rivet_${tag}_${dy > 0 ? 't' : 'b'}`, new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.030 * S, 8), matHardware);
            rivet.position.set(sgn * (L.frameHalfX - 0.010 * S), backMidY + dy, evalMainRailZ(backMidY + dy) + 0.002 * S);
            rivet.rotation.x = Math.PI * 0.5 - mainRailSlopeRad;
            animGroup.add(rivet);
        }
    }

    if (hasCushionPad) {
        const backPad = markNamedPart(makeMesh('chair_backrest_cushion', makeRoundedBox(backW * 0.86, backH * 0.78, 0.028 * S, 0.012 * S, 2, 2.2), matCushion));
        backPad.position.set(0, backMidY + 0.004 * S, backMidZ + 0.024 * S);
        backPad.rotation.x = -mainRailSlopeRad;
        animGroup.add(backPad);
    }

    // Rear Row-Number Plaque + Subtle Night Accent Strip (<= 2% surface area)
    const plaqueHost = markNamedPart(makeMesh('chair_rear_tag_plaque', makeRoundedBox(0.11 * S, 0.052 * S, 0.014 * S, 0.004 * S, 1, 2.6), matHardware));
    plaqueHost.position.set(0, L.backTopH - 0.036 * S, evalMainRailZ(L.backTopH - 0.036 * S) - 0.014 * S);
    plaqueHost.rotation.set(mainRailSlopeRad, Math.PI, 0);
    animGroup.add(plaqueHost);
    mountSurfaceDecal('chair_rear_tag_decal', plaqueHost, matTagDecal, [0.094 * S, 0.038 * S], { face: '+z', surfaceOffset: 0.0045 * S });

    const ledStrip = makeMesh('chair_rear_led_pip', makeRoundedBox(0.056 * S, 0.009 * S, 0.010 * S, 0.003 * S, 1, 2.5), matGlow, false);
    ledStrip.position.set(0, L.backTopH - 0.006 * S, L.backTopZ - 0.012 * S);
    animGroup.add(ledStrip);

    // 3. Articulated Rear Leg Frame (Folds Forward Toward Front Legs)
    const rearLegsPivot = markNamedPart(mountPivotAtLocal('rear_legs_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
        role: 'rear_frame_fold', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-50, 0] }, defaultOpenRatio: foldAmount
    }));
    const rearLegsOff = makeOffsetGroup(rearLegsPivot, 'rear_legs_fold_offset', { rot: [-foldAmount * 0.80, 0, 0] });

    const rearFootLocalY = L.footBaseY - L.hingeY;
    const rearFootLocalZ = L.rearFootZ - L.hingeZ;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`chair_rear_leg_${tag}`, [sgn * L.rearHalfX, 0, 0], [sgn * L.rearHalfX, rearFootLocalY, rearFootLocalZ], L.rTube * 0.94, matFrame, { parent: rearLegsOff, embed: 0.014 * S });
        makeStrutBetween(`chair_hinge_axle_${tag}`, [sgn * (L.rearHalfX - 0.008 * S), 0, 0], [sgn * (L.frameHalfX + 0.008 * S), 0, 0], L.rBrace * 0.95, matHardware, { parent: rearLegsOff, embed: 0.008 * S });

        const rFoot = markNamedPart(makeMesh(`chair_foot_rear_${tag}`, footGlideGeo, matRubber));
        rFoot.position.set(sgn * L.rearHalfX, rearFootLocalY - L.footBaseY, rearFootLocalZ);
        rearLegsOff.add(rFoot);
    }
    const rearLowT = 0.72;
    const rearLowY = rearFootLocalY * rearLowT;
    const rearLowZ = rearFootLocalZ * rearLowT;
    makeStrutBetween('chair_rear_stretcher_low', [-L.rearHalfX, rearLowY, rearLowZ], [L.rearHalfX, rearLowY, rearLowZ], L.rBrace, matFrame, { parent: rearLegsOff, embed: 0.012 * S });

    const rearHighT = 0.24;
    const rearHighY = rearFootLocalY * rearHighT;
    const rearHighZ = rearFootLocalZ * rearHighT;
    makeStrutBetween('chair_rear_stretcher_high', [-L.rearHalfX, rearHighY, rearHighZ], [L.rearHalfX, rearHighY, rearHighZ], L.rBrace * 0.95, matHardware, { parent: rearLegsOff, embed: 0.012 * S });

    // 4. Articulated Folding Seat Pan (`lid_pivot` at Rear Rim -> Swings Upward `-X`)
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.seatPivotY, L.seatPivotZ], {
        role: 'seat_fold_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-80, 0] }, defaultOpenRatio: foldAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_fold_offset', { rot: [-foldAmount * 1.28, 0, 0] });

    const seatCenterZ = L.seatD * 0.44;
    const seatPanY = L.seatH - L.seatPivotY - L.seatThick * 0.5;
    const seatPan = markNamedPart(makeMesh('chair_seat_pan', bakeConvexEdgeHighlight(makeRoundedBox(L.seatW, L.seatThick, L.seatD, 0.012 * S, 2, L.smooth)), matShell));
    seatPan.position.set(0, seatPanY, seatCenterZ);
    lidOff.add(seatPan);

    // Sculpted Under-Seat Support Ribs & Hinge Knuckles (Visible when folded!)
    const underTray = makeMesh('chair_seat_under_recess', makeRecessedPanel(L.seatW * 0.80, 0.016 * S, L.seatD * 0.74, 0.022 * S, 0.010 * S, 0.004 * S, { upAxis: '-y' }), matFrame);
    underTray.position.set(0, seatPanY - L.seatThick * 0.5 - 0.005 * S, seatCenterZ);
    lidOff.add(underTray);

    const hingeBar = makeMesh('chair_seat_hinge_rod', new THREE.CylinderGeometry(0.008 * S, 0.008 * S, L.seatW + 0.032 * S, 8), matHardware);
    hingeBar.rotation.z = Math.PI * 0.5;
    lidOff.add(hingeBar);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bracket = makeMesh(`chair_seat_hinge_bracket_${tag}`, makeRoundedBox(0.022 * S, 0.030 * S, 0.052 * S, 0.006 * S, 1, 2.5), matHardware);
        bracket.position.set(sgn * (L.seatW * 0.42), seatPanY * 0.45, 0.016 * S);
        lidOff.add(bracket);

        makeStrutBetween(`chair_seat_rail_${tag}`, [sgn * (L.seatW * 0.42), seatPanY - 0.010 * S, 0.018 * S], [sgn * (L.seatW * 0.42), seatPanY - 0.010 * S, L.seatD * 0.82], 0.0085 * S, matFrame, { parent: lidOff, embed: 0.010 * S });
    }

    let seatSurfaceLocalY = seatPanY + L.seatThick * 0.5;
    if (hasCushionPad) {
        const seatCushion = markNamedPart(makeMesh('chair_seat_cushion', makeRoundedBox(L.seatW * 0.90, L.cushionThick, L.seatD * 0.88, 0.015 * S, 3, 2.2), matCushion));
        seatCushion.position.set(0, seatSurfaceLocalY + L.cushionThick * 0.42, seatCenterZ + 0.004 * S);
        lidOff.add(seatCushion);
        seatSurfaceLocalY += L.cushionThick * 0.84;
    }

    // 5. Optional Folding Armrests (`hasArmrests === true`)
    if (hasArmrests) {
        const armBackZ = evalMainRailZ(L.armY);
        const armFrontZ = 0.20 * S;
        const armFrontSupportY = 0.36 * S;
        const armFrontSupportZ = evalMainRailZ(armFrontSupportY);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const armX = sgn * (L.frameHalfX + 0.022 * S);

            const armPts = [
                [sgn * L.frameHalfX, L.armY, armBackZ],
                [armX, L.armY, armBackZ + 0.02 * S],
                [armX, L.armY, armFrontZ - 0.02 * S],
                [armX, armFrontSupportY + 0.04 * S, armFrontZ - 0.01 * S],
                [sgn * L.frameHalfX, armFrontSupportY, armFrontSupportZ]
            ];
            const armTube = markNamedPart(makeMesh(`chair_arm_tube_${tag}`, makeTaperedTube(armPts, L.rBrace * 1.15, 22, 8), matFrame));
            animGroup.add(armTube);

            const armPad = markNamedPart(makeMesh(`chair_arm_pad_${tag}`, makeRoundedBox(0.052 * S, 0.024 * S, (armFrontZ - armBackZ) * 0.86, 0.009 * S, 2, 2.3), matRubber));
            armPad.position.set(armX, L.armY + 0.014 * S, (armBackZ + armFrontZ) * 0.5 + 0.01 * S);
            animGroup.add(armPad);

            const armBolt = makeMesh(`chair_arm_bolt_${tag}`, new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.026 * S, 8), matHardware);
            armBolt.rotation.z = Math.PI * 0.5;
            armBolt.position.set(sgn * (L.frameHalfX + 0.008 * S), L.armY, armBackZ);
            animGroup.add(armBolt);
        }
    }

    collarGeo.dispose();
    footGlideGeo.dispose();
    hubCapGeo.dispose();

    // 6. Standard Sockets & Analytical Colliders
    addSocket('seat_point', lidOff, [0, seatSurfaceLocalY, seatCenterZ], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small', 'pickup']
    });
    addSocket('top_stack', lidOff, [0, seatSurfaceLocalY + 0.002 * S, seatCenterZ], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider(animGroup, { name: 'col_chair_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(lidOff, { name: 'col_chair_seat', type: 'box', parentNode: lidOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}