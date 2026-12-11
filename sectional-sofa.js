// Asset: sectional_sofa | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism (under-chaise prismatic storage drawer)
// Style: Cozy artisan vinyl-chibi L-shape sectional with splayed walnut legs, brass hardware & rear wainscoting

export const meta = {
    id: 'sectional_sofa',
    name: 'Artisan Sectional Sofa',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_lounge', 'openable_drawer', 'surface_placement'],
    sceneTags: ['sofa', 'sectional', 'couch', 'lounge', 'furniture', 'interior', 'living_room', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sage_walnut', options: ['sage_walnut', 'terracotta_oak', 'nordic_cream'] },
        widthSpan: { type: 'number', group: 'proportion', default: 2.45, min: 2.10, max: 2.80, step: 0.15 },
        chaiseSide: { type: 'select', group: 'structure', default: 'right', options: ['right', 'left'] },
        hasLoungeAccents: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sage & Walnut Lounge', values: { colorway: 'sage_walnut', widthSpan: 2.45, chaiseSide: 'right', hasLoungeAccents: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Nordic Minimal', values: { colorway: 'nordic_cream', widthSpan: 2.10, chaiseSide: 'right', hasLoungeAccents: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Terracotta Open', values: { colorway: 'terracotta_oak', widthSpan: 2.80, chaiseSide: 'right', hasLoungeAccents: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Reading Glow', values: { colorway: 'sage_walnut', widthSpan: 2.45, chaiseSide: 'left', hasLoungeAccents: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Left-Chaise Clean Cut', values: { colorway: 'nordic_cream', widthSpan: 2.60, chaiseSide: 'left', hasLoungeAccents: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['artisan_coffee_table', 'midcentury_floor_lamp', 'woven_lounge_rug', 'walnut_media_console'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sage_walnut', 'terracotta_oak', 'nordic_cream'], 'sage_walnut');
    const widthSpan = clamp(options.widthSpan, 2.10, 2.80, 2.45);
    const chaiseSide = pick(options.chaiseSide, ['right', 'left'], 'right');
    const hasLoungeAccents = options.hasLoungeAccents !== undefined ? Boolean(options.hasLoungeAccents) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, chaiseSide, hasLoungeAccents, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sage_walnut: {
            fabric: '#6D8576', accent: '#E2A86B', blanket: '#F3ECE0', wood: '#6F4829',
            leather: '#5A3A22', brass: '#D4A24C', ceramic: '#FFF6E5', glow: '#FFAD42'
        },
        terracotta_oak: {
            fabric: '#B8634B', accent: '#3B6E6C', blanket: '#EFE5D5', wood: '#9C6B3F',
            leather: '#4E311E', brass: '#C99B49', ceramic: '#E8EFEA', glow: '#FF9E2C'
        },
        nordic_cream: {
            fabric: '#DDD6C8', accent: '#3F6388', blanket: '#C79B6B', wood: '#C8A474',
            leather: '#6D4C30', brass: '#B8C4D0', ceramic: '#3A414A', glow: '#FFE39E'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sage_walnut;

    const cSgn = chaiseSide === 'right' ? 1 : -1;
    const sofaW = widthSpan * S;
    const armW = 0.17 * S;
    const chaiseW = 0.90 * S;
    const mainSeatW = sofaW - 2 * armW - chaiseW;
    const mainD = 0.92 * S;
    const chaiseD = 1.62 * S;
    const backZ = -mainD * 0.5;
    const mainFrontZ = mainD * 0.5;
    const chaiseFrontZ = backZ + chaiseD;
    const legH = 0.14 * S;
    const plinthH = 0.14 * S;
    const seatH = 0.16 * S;
    const backThick = 0.14 * S;

    const L = strictLayout({
        S, cSgn, sofaW, armW, chaiseW, mainSeatW, mainD, chaiseD,
        backZ, mainFrontZ, chaiseFrontZ,
        legH, plinthH, seatH,
        plinthTopY: legH + plinthH,
        seatTopY: legH + plinthH + seatH,
        armH: 0.62 * S,
        backFrameH: 0.74 * S,
        backThick,
        chaiseX: cSgn * (sofaW * 0.5 - armW - chaiseW * 0.5),
        mainSeatX: -cSgn * (sofaW * 0.5 - armW - mainSeatW * 0.5),
        chaiseSeatZ: backZ + backThick + (chaiseD - backThick) * 0.5,
        mainSeatZ: backZ + backThick + (mainD - backThick) * 0.5,
        drawerW: chaiseW - 0.14 * S,
        drawerH: plinthH - 0.032 * S,
        drawerD: 0.58 * S,
        drawerStroke: 0.36 * S,
        smooth: roleProfile.smoothness || 2.30
    });

    const matFabric = makeMat('mat_sofa_fabric', 'primary_surface', {
        color: pal.fabric, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matAccent = makeMat('mat_sofa_accent_cloth', 'cloth_accent', {
        color: pal.accent, roughness: 0.85, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matBlanket = makeMat('mat_sofa_blanket', 'cloth_accent', {
        color: pal.blanket, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matWood = makeMat('mat_sofa_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.02, microKind: 'wood'
    });
    const matLeather = makeMat('mat_sofa_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.56, metalness: 0.03, microKind: 'leather'
    });
    const matBrass = makeMat('mat_sofa_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matCeramic = makeMat('mat_sofa_ceramic', 'secondary_trim', {
        color: pal.ceramic, roughness: 0.14, metalness: 0.06
    });
    const matGlow = makeMat('mat_sofa_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.12, metalness: 0.05,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.15,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.15,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.45
    });

    const matPlaqueDecal = makeCanvasDecal('mat_sofa_maker_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#B8893A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#5C4016';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#3B280D';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ATELIER NORDIC', w * 0.5, h * 0.38, w - 44);
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('CRAFTED SERIES · NO. 04', w * 0.5, h * 0.68, w - 48);
    }, { width: 256, height: 128, roughness: 0.28, metalness: 0.52, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sage_walnut;
        if (matByName.mat_sofa_fabric) matByName.mat_sofa_fabric.color.set(p.fabric);
        if (matByName.mat_sofa_accent_cloth) matByName.mat_sofa_accent_cloth.color.set(p.accent);
        if (matByName.mat_sofa_blanket) matByName.mat_sofa_blanket.color.set(p.blanket);
        if (matByName.mat_sofa_wood) matByName.mat_sofa_wood.color.set(p.wood);
        if (matByName.mat_sofa_leather) matByName.mat_sofa_leather.color.set(p.leather);
        if (matByName.mat_sofa_brass) matByName.mat_sofa_brass.color.set(p.brass);
        if (matByName.mat_sofa_ceramic) matByName.mat_sofa_ceramic.color.set(p.ceramic);
        if (matByName.mat_sofa_glow) {
            matByName.mat_sofa_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_sofa_glow, p.glow, 0.15);
            setNightEmissive(matByName.mat_sofa_glow, p.glow, 1.45);
        }
    });

    const mainCollTargets = [];
    const chaiseCollTargets = [];
    const plinthMidY = L.legH + L.plinthH * 0.5;

    // 1. Primary Structural Wood Plinths (Main Body + Recessed Chaise Drawer Bay)
    const plinthMain = markNamedPart(makeMesh('sofa_plinth_main', bakeConvexEdgeHighlight(makeRoundedBox(L.sofaW - 0.02 * S, L.plinthH, L.mainD - 0.02 * S, 0.016 * S, 2, L.smooth)), matWood));
    plinthMain.position.set(0, plinthMidY, 0);
    animGroup.add(plinthMain);
    mainCollTargets.push(plinthMain);

    const chaiseExtD = L.chaiseD - L.mainD + 0.04 * S;
    const chaiseExtZ = L.mainFrontZ + (L.chaiseD - L.mainD) * 0.5 - 0.02 * S;
    const plinthChaise = markNamedPart(makeMesh('sofa_plinth_chaise', makeRecessedPanel(L.chaiseW + 0.02 * S, L.plinthH, chaiseExtD, 0.055 * S, Math.min(L.drawerD + 0.04 * S, chaiseExtD - 0.08 * S), 0.010 * S, { upAxis: '+z' }), matWood));
    plinthChaise.position.set(L.chaiseX, plinthMidY, chaiseExtZ);
    animGroup.add(plinthChaise);
    chaiseCollTargets.push(plinthChaise);

    // Localized under-plinth warm LED accent strips
    const ledMain = makeMesh('sofa_underlight_main', makeRoundedBox(L.mainSeatW * 0.78, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.5), matGlow, false);
    ledMain.position.set(L.mainSeatX, L.legH - 0.004 * S, L.mainFrontZ - 0.09 * S);
    const ledChaiseSide = makeMesh('sofa_underlight_chaise', makeRoundedBox(0.022 * S, 0.014 * S, (L.chaiseD - L.mainD) * 0.72, 0.004 * S, 1, 2.5), matGlow, false);
    ledChaiseSide.position.set(L.chaiseX - cSgn * (L.chaiseW * 0.5 - 0.07 * S), L.legH - 0.004 * S, chaiseExtZ);
    animGroup.add(ledMain, ledChaiseSide);

    // 2. Turned Splayed Wood Legs + Brass Ferrules + Continuous Structural Stretchers
    const rLegBot = 0.018 * S;
    const rLegTop = 0.032 * S;
    const legGeo = makeLatheProfile([[0, 0], [rLegBot, 0], [0.022 * S, 0.042 * S], [rLegTop, L.legH + 0.018 * S], [0, L.legH + 0.018 * S]], 10);
    const ferruleGeo = makeLatheProfile([[0, 0], [rLegBot + 0.0015 * S, 0], [0.0235 * S, 0.046 * S], [0, 0.046 * S]], 10);
    const legCoords = [
        { tag: 'ml_b', x: -L.sofaW * 0.5 + 0.11 * S, z: L.backZ + 0.10 * S, tiltX: -0.06, tiltZ: 0.07 },
        { tag: 'mr_b', x: L.sofaW * 0.5 - 0.11 * S, z: L.backZ + 0.10 * S, tiltX: -0.06, tiltZ: -0.07 },
        { tag: 'main_f_outer', x: -cSgn * (L.sofaW * 0.5 - 0.11 * S), z: L.mainFrontZ - 0.10 * S, tiltX: 0.06, tiltZ: cSgn * 0.07 },
        { tag: 'main_f_inner', x: L.chaiseX - cSgn * (L.chaiseW * 0.5 - 0.09 * S), z: L.mainFrontZ - 0.10 * S, tiltX: 0.04, tiltZ: 0 },
        { tag: 'chaise_f_in', x: L.chaiseX - cSgn * (L.chaiseW * 0.5 - 0.09 * S), z: L.chaiseFrontZ - 0.10 * S, tiltX: 0.06, tiltZ: cSgn * 0.05 },
        { tag: 'chaise_f_out', x: L.chaiseX + cSgn * (L.chaiseW * 0.5 - 0.09 * S), z: L.chaiseFrontZ - 0.10 * S, tiltX: 0.06, tiltZ: -cSgn * 0.05 }
    ];
    for (const lc of legCoords) {
        const leg = markNamedPart(makeMesh(`sofa_leg_${lc.tag}`, legGeo, matWood));
        leg.position.set(lc.x, 0, lc.z);
        leg.rotation.set(lc.tiltX, 0, lc.tiltZ);
        const fer = makeMesh(`sofa_ferrule_${lc.tag}`, ferruleGeo, matBrass);
        fer.position.set(lc.x, 0, lc.z);
        fer.rotation.set(lc.tiltX, 0, lc.tiltZ);
        animGroup.add(leg, fer);
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    const strY = L.legH * 0.52;
    makeStrutBetween('sofa_stretcher_back', [legCoords[0].x, strY, legCoords[0].z], [legCoords[1].x, strY, legCoords[1].z], 0.015 * S, matWood, { parent: animGroup, embed: 0.016 * S });
    makeStrutBetween('sofa_stretcher_main_f', [legCoords[2].x, strY, legCoords[2].z], [legCoords[3].x, strY, legCoords[3].z], 0.015 * S, matWood, { parent: animGroup, embed: 0.016 * S });
    makeStrutBetween('sofa_stretcher_chaise_in', [legCoords[3].x, strY, legCoords[3].z], [legCoords[4].x, strY, legCoords[4].z], 0.014 * S, matWood, { parent: animGroup, embed: 0.016 * S });
    makeStrutBetween('sofa_stretcher_chaise_out', [cSgn > 0 ? legCoords[1].x : legCoords[0].x, strY, L.backZ + 0.10 * S], [legCoords[5].x, strY, legCoords[5].z], 0.014 * S, matWood, { parent: animGroup, embed: 0.016 * S });

    // 3. Sculpted Backrest Frame + Artisan Rear Wainscoting & Brass Maker Plaque (back_34 detail)
    const backBodyH = L.backFrameH - L.plinthTopY + 0.02 * S;
    const backFrame = markNamedPart(makeMesh('sofa_back_frame', makeRoundedBox(L.sofaW - 0.04 * S, backBodyH, L.backThick, 0.032 * S, 2, 2.25), matFabric));
    backFrame.position.set(0, L.plinthTopY + backBodyH * 0.5 - 0.01 * S, L.backZ + L.backThick * 0.5 + 0.01 * S);
    animGroup.add(backFrame);
    mainCollTargets.push(backFrame);

    const rearWainscot = markNamedPart(makeMesh('sofa_rear_wainscoting', makeRecessedPanel(L.sofaW - 0.14 * S, backBodyH - 0.08 * S, 0.036 * S, 0.045 * S, 0.018 * S, 0.008 * S, { face: '-z' }), matWood));
    rearWainscot.position.set(0, L.plinthTopY + backBodyH * 0.5 - 0.01 * S, L.backZ + 0.006 * S);
    animGroup.add(rearWainscot);

    const slatCount = 5;
    for (let i = 0; i < slatCount; i++) {
        const frac = (i + 1) / (slatCount + 1) - 0.5;
        const slat = makeMesh(`sofa_rear_slat_${i + 1}`, makeRoundedBox(0.024 * S, backBodyH - 0.16 * S, 0.016 * S, 0.005 * S, 1, 2.5), matWood);
        slat.position.set(frac * (L.sofaW - 0.30 * S), L.plinthTopY + backBodyH * 0.5 - 0.01 * S, L.backZ - 0.004 * S);
        animGroup.add(slat);
    }
    for (const sgn of [-1, 1]) {
        const bracket = makeMesh(`sofa_rear_bracket_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.055 * S, 0.022 * S, 0.006 * S, 1, 2.6)), matBrass);
        bracket.position.set(sgn * (L.sofaW * 0.5 - 0.10 * S), L.plinthTopY + 0.03 * S, L.backZ - 0.003 * S);
        animGroup.add(bracket);
    }

    const plaqueBase = makeMesh('sofa_rear_plaque_frame', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.072 * S, 0.014 * S, 0.004 * S, 1, 2.6)), matBrass);
    mountOnBounds(plaqueBase, rearWainscot, '-z', 0.002 * S, [0, backBodyH * 0.28, 0], animGroup);
    mountSurfaceDecal('sofa_rear_plaque_decal', plaqueBase, matPlaqueDecal, [0.14 * S, 0.058 * S], { face: '-z', surfaceOffset: 0.0045 });

    // 4. Sculpted Armrests (Left & Right) + Stitched Leather Side Straps
    const armBodyH = L.armH - L.plinthTopY + 0.02 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const isChaiseArm = sgn === cSgn;
        const thisArmD = isChaiseArm ? L.mainD + 0.14 * S : L.mainD - 0.02 * S;
        const armZ = L.backZ + thisArmD * 0.5 + 0.01 * S;
        const armX = sgn * (L.sofaW * 0.5 - L.armW * 0.5);
        const armMesh = markNamedPart(makeMesh(`sofa_arm_${tag}`, makeRoundedBox(L.armW, armBodyH, thisArmD, 0.052 * S, 3, 2.2), matFabric));
        armMesh.position.set(armX, L.plinthTopY + armBodyH * 0.5 - 0.01 * S, armZ);
        const strapMesh = makeMesh(`sofa_arm_strap_${tag}`, makeRoundedBox(L.armW + 0.016 * S, 0.036 * S, 0.065 * S, 0.008 * S, 1, 2.5), matLeather);
        strapMesh.position.set(armX, L.plinthTopY + armBodyH * 0.52, armZ + thisArmD * 0.22);
        animGroup.add(armMesh, strapMesh);
        if (isChaiseArm) chaiseCollTargets.push(armMesh);
        else mainCollTargets.push(armMesh);
    }

    // 5. Plump Modular Seat Cushions (2 Main + 1 Extended Chaise) + Tufting Buttons
    const rTuft = 0.018 * S;
    const tuftGeo = makeLatheProfile([[0, 0], [rTuft, 0.004 * S], [rTuft * 0.85, 0.012 * S], [0, 0.014 * S]], 8);
    const singleMainW = L.mainSeatW * 0.5 - 0.012 * S;
    const mainSeatD = L.mainD - L.backThick + 0.04 * S;
    for (let i = 0; i < 2; i++) {
        const offsetSign = i === 0 ? -1 : 1;
        const cx = L.mainSeatX + offsetSign * (L.mainSeatW * 0.25);
        const seatMesh = markNamedPart(makeMesh(`sofa_seat_main_${i + 1}`, makeRoundedBox(singleMainW, L.seatH, mainSeatD, 0.054 * S, 3, 2.15), matFabric));
        seatMesh.position.set(cx, L.plinthTopY + L.seatH * 0.5 - 0.008 * S, L.mainSeatZ + 0.01 * S);
        animGroup.add(seatMesh);
        mainCollTargets.push(seatMesh);

        for (const tz of [-0.14 * S, 0.14 * S]) {
            const tuft = makeMesh(`sofa_seat_tuft_${i + 1}_${tz > 0 ? 'f' : 'b'}`, tuftGeo, matLeather);
            tuft.position.set(cx, L.seatTopY - 0.012 * S, L.mainSeatZ + tz);
            animGroup.add(tuft);
        }
    }

    const chaiseSeatD = L.chaiseD - L.backThick + 0.03 * S;
    const chaiseSeat = markNamedPart(makeMesh('sofa_seat_chaise', makeRoundedBox(L.chaiseW - 0.016 * S, L.seatH, chaiseSeatD, 0.056 * S, 3, 2.15), matFabric));
    chaiseSeat.position.set(L.chaiseX, L.plinthTopY + L.seatH * 0.5 - 0.008 * S, L.chaiseSeatZ + 0.005 * S);
    animGroup.add(chaiseSeat);
    chaiseCollTargets.push(chaiseSeat);

    for (const tz of [-0.34 * S, 0.06 * S, 0.44 * S]) {
        const tuft = makeMesh(`sofa_chaise_tuft_${tz < 0 ? 'b' : tz < 0.2 * S ? 'm' : 'f'}`, tuftGeo, matLeather);
        tuft.position.set(L.chaiseX, L.seatTopY - 0.012 * S, L.chaiseSeatZ + tz);
        animGroup.add(tuft);
    }
    tuftGeo.dispose();

    // 6. Plump Angled Back Cushions (2 Main + 1 Chaise)
    const backCushH = 0.43 * S;
    const backCushD = 0.19 * S;
    const backCushY = L.seatTopY + backCushH * 0.44;
    const backCushZ = L.backZ + L.backThick + backCushD * 0.42;
    const backSpecs = [
        { tag: 'main_1', x: L.mainSeatX - L.mainSeatW * 0.25, w: singleMainW - 0.01 * S },
        { tag: 'main_2', x: L.mainSeatX + L.mainSeatW * 0.25, w: singleMainW - 0.01 * S },
        { tag: 'chaise', x: L.chaiseX, w: L.chaiseW - 0.03 * S }
    ];
    for (const bs of backSpecs) {
        const bc = markNamedPart(makeMesh(`sofa_back_cushion_${bs.tag}`, makeRoundedBox(bs.w, backCushH, backCushD, 0.062 * S, 3, 2.15), matFabric));
        bc.position.set(bs.x, backCushY, backCushZ);
        bc.rotation.set(-0.22, (rand() - 0.5) * 0.03, (rand() - 0.5) * 0.02);
        animGroup.add(bc);
    }

    // 7. Articulated Under-Chaise Storage Drawer (prismatic_slide via makeOffsetGroup)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_chaise_pivot', animGroup, [L.chaiseX, plinthMidY, L.chaiseFrontZ - 0.01 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('sofa_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.022 * S, L.drawerH * 0.78, 0.006 * S, { upAxis: '+y' }), matWood));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('sofa_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.026 * S, L.drawerH + 0.012 * S, 0.024 * S, 0.008 * S, 2, 2.5)), matWood);
    drawerFront.position.set(0, 0, 0.008 * S);
    const drawerPull = makeMesh('sofa_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.020 * S, 0.026 * S, 0.006 * S, 1, 2.6)), matBrass);
    drawerPull.position.set(0, 0, 0.028 * S);
    const foldedLinen = makeMesh('sofa_drawer_folded_linen', makeRoundedBox(L.drawerW * 0.74, L.drawerH * 0.52, L.drawerD * 0.62, 0.022 * S, 2, 2.2), matBlanket);
    foldedLinen.position.set(0, -0.004 * S, -L.drawerD * 0.48);
    drawerOff.add(drawerBox, drawerFront, drawerPull, foldedLinen);

    // 8. Optional Lounge Accents (Throw Pillows, Draped Blanket, Oak Arm Tray, Mug & Brass Reading Lamp)
    const outerArmX = -cSgn * (L.sofaW * 0.5 - L.armW * 0.5);
    if (hasLoungeAccents) {
        const pillowSpecs = [
            { tag: 'l', x: -cSgn * (L.sofaW * 0.5 - L.armW - 0.17 * S), y: L.seatTopY + 0.16 * S, z: backCushZ + 0.13 * S, rot: [-0.28, cSgn * 0.42, -cSgn * 0.12], mat: matAccent, sz: [0.34 * S, 0.32 * S, 0.12 * S] },
            { tag: 'm', x: L.chaiseX - cSgn * (L.chaiseW * 0.30), y: L.seatTopY + 0.15 * S, z: backCushZ + 0.14 * S, rot: [-0.24, -cSgn * 0.18, cSgn * 0.08], mat: matBlanket, sz: [0.32 * S, 0.30 * S, 0.11 * S] },
            { tag: 'r', x: L.chaiseX + cSgn * (L.chaiseW * 0.24), y: L.seatTopY + 0.16 * S, z: backCushZ + 0.15 * S, rot: [-0.30, -cSgn * 0.46, cSgn * 0.10], mat: matAccent, sz: [0.35 * S, 0.33 * S, 0.12 * S] }
        ];
        for (const ps of pillowSpecs) {
            const pil = markNamedPart(makeMesh(`sofa_pillow_${ps.tag}`, makeRoundedBox(ps.sz[0], ps.sz[1], ps.sz[2], 0.048 * S, 3, 2.05), ps.mat));
            pil.position.set(ps.x, ps.y, ps.z);
            pil.rotation.set(ps.rot[0], ps.rot[1], ps.rot[2]);
            animGroup.add(pil);
        }

        // Draped knit throw blanket over the chaise front-outer corner
        const throwX = L.chaiseX + cSgn * (L.chaiseW * 0.18);
        const throwPts = [
            [throwX - cSgn * 0.12 * S, L.seatTopY + 0.012 * S, L.chaiseSeatZ + 0.16 * S],
            [throwX + cSgn * 0.06 * S, L.seatTopY + 0.016 * S, L.chaiseSeatZ + 0.48 * S],
            [throwX + cSgn * 0.24 * S, L.seatTopY - 0.03 * S, L.chaiseSeatZ + 0.62 * S],
            [throwX + cSgn * 0.33 * S, L.plinthTopY + 0.02 * S, L.chaiseSeatZ + 0.60 * S]
        ];
        const throwMesh = markNamedPart(makeMesh('sofa_throw_blanket', makeTaperedTube(throwPts, [0.16 * S, 0.18 * S, 0.17 * S, 0.15 * S], 14, 10, { profile: 'strap', aspect: 0.16, normalHint: [0, 1, 0] }), matBlanket));
        animGroup.add(throwMesh);

        // Fitted Oak Armrest Coaster Tray + Glazed Ceramic Mug
        const trayZ = 0.12 * S;
        const armTray = markNamedPart(makeMesh('sofa_arm_tray', bakeConvexEdgeHighlight(makeRoundedBox(L.armW + 0.032 * S, 0.020 * S, 0.28 * S, 0.008 * S, 2, 2.5)), matWood));
        armTray.position.set(outerArmX, L.armH + 0.008 * S, trayZ);
        animGroup.add(armTray);
        for (const sgn of [-1, 1]) {
            const lip = makeMesh(`sofa_arm_tray_lip_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.016 * S, 0.055 * S, 0.26 * S, 0.005 * S, 1, 2.6), matWood);
            lip.position.set(outerArmX + sgn * (L.armW * 0.5 + 0.008 * S), L.armH - 0.018 * S, trayZ);
            animGroup.add(lip);
        }

        const rMug = 0.038 * S;
        const mugGeo = makeLatheProfile([[0, 0], [rMug * 0.9, 0], [rMug, 0.088 * S], [rMug * 0.84, 0.088 * S], [rMug * 0.82, 0.016 * S], [0, 0.016 * S]], 12);
        const mugMesh = makeMesh('sofa_coffee_mug', mugGeo, matCeramic);
        mugMesh.position.set(outerArmX, L.armH + 0.016 * S, trayZ - 0.02 * S);
        const mugHandlePts = [[0, 0.068 * S, rMug * 0.88], [0, 0.062 * S, rMug * 1.48], [0, 0.026 * S, rMug * 1.48], [0, 0.022 * S, rMug * 0.88]];
        const mugHandle = makeMesh('sofa_coffee_mug_handle', makeTaperedTube(mugHandlePts, 0.007 * S, 8, 6), matCeramic);
        mugHandle.position.copy(mugMesh.position);
        mugHandle.rotation.y = 0.65;
        animGroup.add(mugMesh, mugHandle);
        mugGeo.dispose();

        // Integrated Arched Brass Reading Lamp clamped to rear-outer armrest corner
        const lampBaseX = outerArmX;
        const lampBaseZ = L.backZ + L.backThick + 0.04 * S;
        const lampClamp = makeMesh('sofa_reading_lamp_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.032 * S, 0.075 * S, 0.008 * S, 1, 2.6)), matBrass);
        lampClamp.position.set(lampBaseX, L.armH + 0.010 * S, lampBaseZ);
        const lampStemPts = [
            [lampBaseX, L.armH + 0.018 * S, lampBaseZ],
            [lampBaseX - cSgn * 0.03 * S, L.armH + 0.42 * S, lampBaseZ - 0.02 * S],
            [lampBaseX + cSgn * 0.08 * S, L.armH + 0.62 * S, lampBaseZ + 0.14 * S],
            [lampBaseX + cSgn * 0.18 * S, L.armH + 0.56 * S, lampBaseZ + 0.24 * S]
        ];
        const lampStem = markNamedPart(makeMesh('sofa_reading_lamp_stem', makeTaperedTube(lampStemPts, 0.011 * S, 14, 8), matBrass));
        const rShadeTop = 0.028 * S;
        const rShadeBot = 0.088 * S;
        const shadeGeo = makeLatheProfile([[0, 0.11 * S], [rShadeTop, 0.11 * S], [rShadeBot, 0], [rShadeBot - 0.010 * S, 0], [rShadeTop - 0.006 * S, 0.10 * S], [0, 0.10 * S]], 14);
        const lampShade = markNamedPart(makeMesh('sofa_reading_lamp_shade', shadeGeo, matBrass));
        lampShade.position.set(lampBaseX + cSgn * 0.20 * S, L.armH + 0.46 * S, lampBaseZ + 0.26 * S);
        lampShade.rotation.set(0.28, 0, cSgn * 0.24);
        const rBulb = 0.028 * S;
        const lampBulb = makeMesh('sofa_reading_lamp_bulb', new THREE.SphereGeometry(rBulb, 8, 6), matGlow, false);
        lampBulb.position.set(lampBaseX + cSgn * 0.20 * S, L.armH + 0.49 * S, lampBaseZ + 0.26 * S);
        animGroup.add(lampClamp, lampStem, lampShade, lampBulb);
        shadeGeo.dispose();
    }

    // 9. Standard Sockets & L-Shaped Analytical Colliders
    addSocket('seat_point', animGroup, [L.mainSeatX, L.seatTopY, L.mainSeatZ + 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('seat_point_2', animGroup, [L.chaiseX, L.seatTopY, L.chaiseSeatZ + 0.04 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('interior_socket', drawerOff, [0, 0.0, -L.drawerD * 0.48], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('cup_slot', animGroup, [outerArmX, L.armH + 0.020 * S, 0.18 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(mainCollTargets, { name: 'col_sofa_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(chaiseCollTargets, { name: 'col_sofa_chaise', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}