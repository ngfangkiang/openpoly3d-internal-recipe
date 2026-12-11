// Asset: wooden_floor_chair | Pack: interior | OpenPoly3D V1.0 Recipe
// Sculpted Kyoto-style zaisu wooden floor chair with bentwood sled runners,
// plush tufted zabuton cushion, reclining slatted backrest, and hidden tatami tray drawer.

export const meta = {
    id: 'wooden_floor_chair',
    name: 'Wooden Floor Chair',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['floor_seating', 'reclining_backrest', 'openable_drawer'],
    sceneTags: ['chair', 'floor_chair', 'zaisu', 'furniture', 'interior', 'wood', 'tatami', 'cozy', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hinoki_walnut', options: ['hinoki_walnut', 'kyoto_cedar', 'charred_ash'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatWidth: { type: 'number', group: 'proportion', default: 0.56, min: 0.48, max: 0.68, step: 0.04 },
        hasArmrests: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hinoki & Indigo Zaisu', values: { colorway: 'hinoki_walnut', accentColor: '', seatWidth: 0.56, hasArmrests: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Armless Zaisu', values: { colorway: 'kyoto_cedar', accentColor: '', seatWidth: 0.48, hasArmrests: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Lounge Reclined', values: { colorway: 'charred_ash', accentColor: '', seatWidth: 0.68, hasArmrests: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Tea Lounge', values: { colorway: 'hinoki_walnut', accentColor: '#FF9E2C', seatWidth: 0.60, hasArmrests: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimalist Cedar Seat', values: { colorway: 'kyoto_cedar', accentColor: '#56A846', seatWidth: 0.52, hasArmrests: false, openAmount: 0.2, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['low_tatami_tea_table', 'woven_zabuton_cushion', 'shoji_floor_lantern', 'ceramic_matcha_tea_set'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hinoki_walnut', 'kyoto_cedar', 'charred_ash'], 'hinoki_walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatWidth = clamp(options.seatWidth, 0.48, 0.68, 0.56);
    const hasArmrests = options.hasArmrests !== undefined ? Boolean(options.hasArmrests) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, seatWidth, hasArmrests, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hinoki_walnut: { wood: '#9C6B3F', woodDark: '#6E4726', fabric: '#324B6E', bolster: '#C94A3E', trim: '#D4A24C', felt: '#3D352E', glow: '#FF9E2C' },
        kyoto_cedar: { wood: '#C89B67', woodDark: '#875B32', fabric: '#3B6E52', bolster: '#E2C285', trim: '#C8A662', felt: '#463C33', glow: '#FFB84D' },
        charred_ash: { wood: '#4A433D', woodDark: '#2E2925', fabric: '#A64538', bolster: '#D9CBB8', trim: '#C49A52', felt: '#262320', glow: '#FF8A3D' }
    };
    const pal = PALETTES[colorway] || PALETTES.hinoki_walnut;
    const glowHex = resolveHex(accentColor, pal.glow);

    const chairW = seatWidth * S;
    const chairD = 0.56 * S;
    const runnerH = 0.036 * S;
    const runnerW = 0.038 * S;
    const plinthH = 0.074 * S;
    const plinthBotY = runnerH - 0.008 * S;
    const plinthTopY = plinthBotY + plinthH;
    const cushH = 0.062 * S;
    const seatTopY = plinthTopY + cushH - 0.006 * S;
    const backHingeY = plinthTopY + 0.012 * S;
    const backHingeZ = -chairD * 0.5 + 0.062 * S;
    const backH = 0.48 * S;
    const drawerW = chairW * 0.62;
    const drawerH = plinthH * 0.68;
    const drawerD = chairD * 0.62;

    const L = strictLayout({
        S, chairW, chairD, runnerH, runnerW,
        plinthH, plinthBotY, plinthTopY,
        cushW: chairW - 0.088 * S, cushH, cushD: chairD - 0.115 * S,
        seatTopY, backHingeY, backHingeZ, backH,
        backW: chairW - 0.056 * S,
        drawerW, drawerH, drawerD, drawerStroke: 0.22 * S,
        armH: 0.255 * S, armLen: chairD * 0.58, armW: 0.054 * S,
        hasArmrests: hasArmrests ? 1 : 0,
        smooth: roleProfile.smoothness || 2.35
    });

    const matWood = makeMat('mat_chair_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle' });
    const matWoodDark = makeMat('mat_chair_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.03, weathering: 'subtle' });
    const matFabric = makeMat('mat_chair_fabric', 'cloth_accent', { color: pal.fabric, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold' });
    const matBolster = makeMat('mat_chair_bolster', 'secondary_trim', { color: pal.bolster, roughness: 0.84, metalness: 0.0, microKind: 'woven_basket' });
    const matBrass = makeMat('mat_chair_brass', 'metal_hardware', { color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matFelt = makeMat('mat_chair_felt', 'secondary_trim', { color: pal.felt, roughness: 0.90, metalness: 0.0 });
    const matGlow = makeMat('mat_chair_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_chair_plaque_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#3B2818';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = Math.max(4, w * 0.025);
        ctx.strokeRect(w * 0.05, h * 0.08, w * 0.90, h * 0.84);
        ctx.beginPath();
        ctx.arc(w * 0.22, h * 0.50, h * 0.24, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#E8C678';
        ctx.font = `bold ${Math.round(h * 0.28)}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('ZAISU CRAFT', w * 0.36, h * 0.38, w * 0.56);
        ctx.font = `${Math.round(h * 0.18)}px monospace`;
        ctx.fillStyle = '#C8A662';
        ctx.fillText('NO. 01 · KYOTO', w * 0.36, h * 0.68, w * 0.56);
    }, { width: 256, height: 128, roughness: 0.36, metalness: 0.35, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hinoki_walnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chair_wood) matByName.mat_chair_wood.color.set(p.wood);
        if (matByName.mat_chair_wood_dark) matByName.mat_chair_wood_dark.color.set(p.woodDark);
        if (matByName.mat_chair_fabric) matByName.mat_chair_fabric.color.set(p.fabric);
        if (matByName.mat_chair_bolster) matByName.mat_chair_bolster.color.set(p.bolster);
        if (matByName.mat_chair_brass) matByName.mat_chair_brass.color.set(p.trim);
        if (matByName.mat_chair_felt) matByName.mat_chair_felt.color.set(p.felt);
        if (matByName.mat_chair_glow) {
            matByName.mat_chair_glow.color.set(g);
            setDayEmissive(matByName.mat_chair_glow, g, 0.12);
            setNightEmissive(matByName.mat_chair_glow, g, 1.45);
        }
    });

    // 1. Bentwood Sled Runners & Floor Felt Glides
    const halfD = L.chairD * 0.5;
    const runnerPts = [
        [-halfD - 0.025 * S, 0.016 * S],
        [-halfD + 0.015 * S, 0.002 * S],
        [halfD - 0.015 * S, 0.002 * S],
        [halfD + 0.028 * S, 0.018 * S],
        [halfD + 0.018 * S, L.runnerH + 0.010 * S],
        [halfD - 0.032 * S, L.runnerH],
        [-halfD + 0.032 * S, L.runnerH],
        [-halfD - 0.014 * S, L.runnerH + 0.008 * S]
    ];
    const runnerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(runnerPts, L.runnerW, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }));
    const feltGeo = makeRoundedBox(L.runnerW * 0.72, 0.006 * S, L.chairD * 0.84, 0.002 * S, 1, 2.4);
    const runnerX = L.chairW * 0.5 - L.runnerW * 0.5 - 0.012 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const runner = markNamedPart(makeMesh(`chair_runner_${tag}`, runnerGeo, matWoodDark));
        runner.position.set(sgn * runnerX, 0, 0);
        const felt = makeMesh(`chair_felt_glide_${tag}`, feltGeo, matFelt);
        felt.position.set(sgn * runnerX, 0.003 * S, 0);
        animGroup.add(runner, felt);
    }
    runnerGeo.dispose();
    feltGeo.dispose();

    // Cross Stretchers connecting runners
    makeStrutBetween('chair_stretcher_rear', [-runnerX, L.runnerH * 0.55, -halfD + 0.06 * S], [runnerX, L.runnerH * 0.55, -halfD + 0.06 * S], 0.015 * S, matWoodDark, { parent: animGroup, embed: 0.016 * S });
    makeStrutBetween('chair_stretcher_mid', [-runnerX, L.runnerH * 0.55, 0.02 * S], [runnerX, L.runnerH * 0.55, 0.02 * S], 0.014 * S, matWoodDark, { parent: animGroup, embed: 0.016 * S });

    // 2. Sculpted Seat Plinth with Front Recessed Bay for Tatami Tray Drawer
    const plinthY = L.plinthBotY + L.plinthH * 0.5;
    const seatPlinth = markNamedPart(makeMesh(
        'chair_seat_plinth',
        makeRecessedPanel(L.chairW - 0.028 * S, L.plinthH, L.chairD - 0.048 * S, 0.036 * S, L.drawerD * 0.85, 0.008 * S, { upAxis: '+z' }),
        matWood
    ));
    seatPlinth.position.set(0, plinthY, -0.005 * S);
    animGroup.add(seatPlinth);

    // Raised Wooden Seat Frame Lip (contains the plush cushion cleanly)
    const lipH = 0.026 * S;
    const lipY = L.plinthTopY + lipH * 0.5 - 0.004 * S;
    const lipSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, lipH, L.chairD - 0.064 * S, 0.007 * S, 2, L.smooth));
    for (const sgn of [-1, 1]) {
        const lipSide = makeMesh(`chair_seat_lip_${sgn > 0 ? 'l' : 'r'}`, lipSideGeo, matWoodDark);
        lipSide.position.set(sgn * (L.chairW * 0.5 - 0.034 * S), lipY, -0.004 * S);
        animGroup.add(lipSide);
    }
    lipSideGeo.dispose();

    const lipFront = makeMesh('chair_seat_lip_front', bakeConvexEdgeHighlight(makeRoundedBox(L.chairW - 0.096 * S, lipH * 0.88, 0.032 * S, 0.008 * S, 2, L.smooth)), matWoodDark);
    lipFront.position.set(0, lipY - 0.002 * S, halfD - 0.048 * S);
    const lipRear = makeMesh('chair_seat_lip_rear', bakeConvexEdgeHighlight(makeRoundedBox(L.chairW - 0.096 * S, lipH * 0.94, 0.034 * S, 0.007 * S, 2, L.smooth)), matWoodDark);
    lipRear.position.set(0, lipY, -halfD + 0.044 * S);
    animGroup.add(lipFront, lipRear);

    // Rear Plinth Brace, Maker Plaque Decal & Subtle Ambient Night Strip (BACK 3/4 polish)
    const rearBrace = markNamedPart(makeMesh('chair_rear_brace', bakeConvexEdgeHighlight(makeRoundedBox(L.chairW * 0.72, L.plinthH * 0.62, 0.022 * S, 0.006 * S, 2, 2.4)), matWoodDark));
    rearBrace.position.set(0, plinthY, -halfD + 0.016 * S);
    animGroup.add(rearBrace);

    const plaqueFrame = makeMesh('chair_maker_plaque', makeRoundedBox(0.105 * S, 0.042 * S, 0.008 * S, 0.003 * S, 1, 2.5), matBrass);
    mountOnBounds(plaqueFrame, rearBrace, '-z', 0.002 * S, [0, 0.002 * S, 0], animGroup);
    mountSurfaceDecal('chair_maker_plaque_face', plaqueFrame, matPlaqueDecal, [0.092 * S, 0.034 * S], { face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    const nightStrip = makeMesh('chair_rear_night_strip', makeRoundedBox(L.chairW * 0.44, 0.010 * S, 0.012 * S, 0.004 * S, 1, 2.4), matGlow, false);
    nightStrip.position.set(0, L.plinthBotY + 0.006 * S, -halfD + 0.022 * S);
    animGroup.add(nightStrip);

    // 3. Sliding Under-Seat Tatami Storage Drawer (prismatic_slide)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_seat_pivot', animGroup, [0, plinthY, halfD - 0.034 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh(
        'chair_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.016 * S, L.drawerH * 0.72, 0.005 * S, { upAxis: '+y' }),
        matWoodDark
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('chair_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016 * S, L.drawerH + 0.008 * S, 0.020 * S, 0.006 * S, 2, 2.5)), matWood);
    drawerFront.position.set(0, 0, 0.006 * S);
    const drawerPull = makeMesh('chair_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.016 * S, 0.018 * S, 0.005 * S, 1, 2.5)), matBrass);
    drawerPull.position.set(0, 0, 0.020 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull);

    // 4. Plush Tufted Zabuton Seat Cushion & Corner Tie Straps
    const seatCushion = markNamedPart(makeMesh(
        'chair_seat_cushion',
        makeRoundedBox(L.cushW, L.cushH, L.cushD, 0.028 * S, 3, 2.2),
        matFabric
    ));
    seatCushion.position.set(0, L.plinthTopY + L.cushH * 0.5 - 0.008 * S, 0.010 * S);
    animGroup.add(seatCushion);

    const rButton = 0.013 * S;
    const tuftGeo = makeLatheProfile([[0, 0], [rButton, 0.003 * S], [rButton * 0.92, 0.009 * S], [rButton * 0.45, 0.012 * S], [0, 0.013 * S]], 10);
    const tuftOffsets = [
        [-L.cushW * 0.25, -L.cushD * 0.24],
        [L.cushW * 0.25, -L.cushD * 0.24],
        [-L.cushW * 0.25, L.cushD * 0.24],
        [L.cushW * 0.25, L.cushD * 0.24]
    ];
    for (const [idx, [tx, tz]] of tuftOffsets.entries()) {
        const tuft = makeMesh(`chair_cushion_tuft_${idx + 1}`, tuftGeo, matBolster);
        tuft.position.set(tx, L.seatTopY - 0.004 * S, tz + 0.010 * S);
        tuft.rotation.set((rand() - 0.5) * 0.06, 0, (rand() - 0.5) * 0.06);
        animGroup.add(tuft);
    }
    tuftGeo.dispose();

    // Side piping trim cords along cushion edges
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tie = makeMesh(`chair_cushion_tie_${tag}`, makeRoundedBox(0.018 * S, 0.012 * S, 0.048 * S, 0.004 * S, 1, 2.4), matBolster);
        tie.position.set(sgn * (L.cushW * 0.5 - 0.004 * S), L.plinthTopY + 0.024 * S, L.backHingeZ + 0.024 * S);
        animGroup.add(tie);
    }

    // 5. Brass Quadrant Hinges & Articulated Reclining Backrest
    const stileX = L.backW * 0.5 - 0.024 * S;
    const rHinge = 0.020 * S;
    const hingeBaseGeo = makeLatheProfile([[0, -0.016 * S], [rHinge, -0.016 * S], [rHinge, 0.016 * S], [0, 0.016 * S]], 12);
    const hingePinGeo = makeLatheProfile([[0, -0.024 * S], [rHinge * 0.45, -0.024 * S], [rHinge * 0.45, 0.024 * S], [0, 0.024 * S]], 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const knuckle = markNamedPart(makeMesh(`chair_hinge_knuckle_${tag}`, hingeBaseGeo, matBrass));
        knuckle.rotation.z = Math.PI * 0.5;
        knuckle.position.set(sgn * (stileX + 0.014 * S), L.backHingeY, L.backHingeZ);
        const pin = makeMesh(`chair_hinge_pin_${tag}`, hingePinGeo, matWoodDark);
        pin.rotation.z = Math.PI * 0.5;
        pin.position.set(sgn * (stileX + 0.014 * S), L.backHingeY, L.backHingeZ);
        animGroup.add(knuckle, pin);
    }
    hingeBaseGeo.dispose();
    hingePinGeo.dispose();

    const backrestPivot = markNamedPart(mountPivotAtLocal('backrest_pivot', animGroup, [0, L.backHingeY, L.backHingeZ], {
        role: 'recline_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-28, 12] }, defaultOpenRatio: openAmount
    }));
    const reclineRad = -(0.14 + openAmount * 0.24);
    const backrestOff = makeOffsetGroup(backrestPivot, 'backrest_recline_offset', { rot: [reclineRad, 0, 0] });

    // Curved Ergonomic Bentwood Backrest Stiles
    const stilePts = [
        [0, -0.015 * S, 0],
        [0, L.backH * 0.28, -0.018 * S],
        [0, L.backH * 0.65, -0.026 * S],
        [0, L.backH, -0.010 * S]
    ];
    const stileGeo = makeTaperedTube(stilePts, [0.021 * S, 0.020 * S, 0.019 * S, 0.017 * S], 14, 10, { profile: 'rect', aspect: 1.25, squareness: 0.72, normalHint: [0, 0, 1] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stile = markNamedPart(makeMesh(`chair_back_stile_${tag}`, stileGeo, matWood));
        stile.position.set(sgn * stileX, 0, 0);
        backrestOff.add(stile);
    }
    stileGeo.dispose();

    // Wide Sculpted Crest Rail with Brass Center Medallion
    const crestRail = markNamedPart(makeMesh(
        'chair_crest_rail',
        bakeConvexEdgeHighlight(makeRoundedBox(L.backW + 0.028 * S, 0.072 * S, 0.032 * S, 0.012 * S, 2, 2.35)),
        matWoodDark
    ));
    crestRail.position.set(0, L.backH - 0.026 * S, -0.012 * S);
    backrestOff.add(crestRail);

    const crestInlay = makeMesh('chair_crest_inlay', bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.018 * S, 0.038 * S, 0.005 * S, 1, 2.5)), matBrass);
    crestInlay.position.set(0, L.backH - 0.026 * S, -0.012 * S);
    backrestOff.add(crestInlay);

    // Lower & Mid Cross Rails
    const lowerRail = makeMesh('chair_back_rail_lower', bakeConvexEdgeHighlight(makeRoundedBox(L.backW - 0.020 * S, 0.038 * S, 0.026 * S, 0.008 * S, 2, 2.5)), matWoodDark);
    lowerRail.position.set(0, 0.078 * S, -0.010 * S);
    const midRail = makeMesh('chair_back_rail_mid', bakeConvexEdgeHighlight(makeRoundedBox(L.backW - 0.020 * S, 0.030 * S, 0.024 * S, 0.007 * S, 2, 2.5)), matWood);
    midRail.position.set(0, L.backH * 0.48, -0.024 * S);
    backrestOff.add(lowerRail, midRail);

    // 5 Vertical Kumiko-Inspired Backrest Slats
    const slatCount = 5;
    const slatSpanW = L.backW - 0.11 * S;
    const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.backH - 0.125 * S, 0.014 * S, 0.004 * S, 1, 2.5));
    for (let i = 0; i < slatCount; i++) {
        const u = slatCount > 1 ? i / (slatCount - 1) - 0.5 : 0;
        const slat = makeMesh(`chair_back_slat_${i + 1}`, slatGeo, i === 2 ? matWoodDark : matWood);
        slat.position.set(u * slatSpanW, L.backH * 0.51, -0.019 * S);
        backrestOff.add(slat);
    }
    slatGeo.dispose();

    // Sculpted Lumbar Bolster Pillow tied to backrest
    const lumbarPillow = markNamedPart(makeMesh(
        'chair_lumbar_pillow',
        makeRoundedBox(L.backW * 0.76, 0.115 * S, 0.068 * S, 0.030 * S, 3, 2.15),
        matBolster
    ));
    lumbarPillow.position.set(0, 0.155 * S, 0.022 * S);
    lumbarPillow.rotation.set(0.08, 0, (rand() - 0.5) * 0.03);
    backrestOff.add(lumbarPillow);

    for (const sgn of [-1, 1]) {
        const strap = makeMesh(`chair_lumbar_strap_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.018 * S, 0.020 * S, 0.052 * S, 0.004 * S, 1, 2.4), matWoodDark);
        strap.position.set(sgn * (L.backW * 0.34), 0.155 * S, -0.008 * S);
        backrestOff.add(strap);
    }

    // 6. Optional Sculpted Bentwood Armrests (clear of backrest recline arc)
    if (hasArmrests) {
        const armX = L.chairW * 0.5 - 0.026 * S;
        const armPostRearZ = L.backHingeZ + 0.072 * S;
        const armPostFrontZ = armPostRearZ + L.armLen - 0.072 * S;
        const armCenterZ = (armPostRearZ + armPostFrontZ) * 0.5 + 0.012 * S;
        const postBotY = L.plinthTopY - 0.012 * S;
        const postH = L.armH - postBotY;
        const rPostTop = 0.015 * S;
        const rPostBot = 0.018 * S;
        const armPostGeo = makeLatheProfile([[0, 0], [rPostBot, 0], [rPostBot * 0.94, postH * 0.45], [rPostTop, postH], [0, postH]], 10);
        const armPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.armW, 0.028 * S, L.armLen, 0.011 * S, 2, 2.35));
        const rPin = 0.008 * S;
        const pinGeo = makeLatheProfile([[0, 0], [rPin, 0], [rPin, 0.006 * S], [0, 0.007 * S]], 8);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const armPad = markNamedPart(makeMesh(`chair_armrest_${tag}`, armPadGeo, matWood));
            armPad.position.set(sgn * armX, L.armH, armCenterZ);
            const postF = makeMesh(`chair_arm_post_${tag}_f`, armPostGeo, matWoodDark);
            postF.position.set(sgn * armX, postBotY, armPostFrontZ);
            const postB = makeMesh(`chair_arm_post_${tag}_b`, armPostGeo, matWoodDark);
            postB.position.set(sgn * armX, postBotY, armPostRearZ);
            const pinF = makeMesh(`chair_arm_pin_${tag}_f`, pinGeo, matBrass);
            pinF.position.set(sgn * armX, L.armH + 0.012 * S, armPostFrontZ);
            const pinB = makeMesh(`chair_arm_pin_${tag}_b`, pinGeo, matBrass);
            pinB.position.set(sgn * armX, L.armH + 0.012 * S, armPostRearZ);
            animGroup.add(armPad, postF, postB, pinF, pinB);
        }
        armPostGeo.dispose();
        armPadGeo.dispose();
        pinGeo.dispose();
    }

    // 7. Standard Sockets & Colliders
    addSocket('seat_point', animGroup, [0, L.seatTopY, 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.006 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider([seatPlinth, seatCushion], { name: 'col_chair_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([crestRail, lumbarPillow], { name: 'col_chair_backrest', type: 'box', parentNode: backrestOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}