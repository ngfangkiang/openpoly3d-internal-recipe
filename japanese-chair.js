// Asset: japanese_chair | Pack: interior | OpenPoly3D V1.0 Recipe
// Traditional Japanese Hinoki artisan chair with Zabuton cushion, Kumiko backrest, and sliding tea-cloth drawer
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'japanese_chair',
    name: 'Japanese Artisan Chair',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_chair', 'openable_drawer', 'japanese_interior'],
    sceneTags: ['chair', 'japanese', 'furniture', 'interior', 'wood', 'zabuton', 'kumiko', 'vinyl_chibi'],
    region: ['japan'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hinoki_indigo', options: ['hinoki_indigo', 'keyaki_crimson', 'kuro_matcha'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hasArmrests: { type: 'boolean', group: 'structure', default: true },
        backStyle: { type: 'select', group: 'structure', default: 'kumiko_lattice', options: ['kumiko_lattice', 'vertical_slats', 'solid_crest'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.12, step: 0.04 }
    },
    presets: {
        default_hero: { label: 'Hinoki Kumiko Chair', values: { colorway: 'hinoki_indigo', accentColor: '', hasArmrests: true, backStyle: 'kumiko_lattice', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Tea Chair', values: { colorway: 'keyaki_crimson', accentColor: '', hasArmrests: false, backStyle: 'vertical_slats', openAmount: 0.0, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Ryokan Armchair', values: { colorway: 'kuro_matcha', accentColor: '', hasArmrests: true, backStyle: 'kumiko_lattice', openAmount: 0.8, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Evening Crest Glow', values: { colorway: 'keyaki_crimson', accentColor: '#FF9E2C', hasArmrests: true, backStyle: 'solid_crest', openAmount: 0.6, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Armless Kumiko Stool', values: { colorway: 'kuro_matcha', accentColor: '#48E59B', hasArmrests: false, backStyle: 'kumiko_lattice', openAmount: 0.2, nightMode: false, scale: 0.96 } }
    },
    relatedAssets: ['japanese_chabudai_table', 'japanese_shoji_screen', 'japanese_andon_lamp', 'japanese_tea_cabinet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCurvedPatch, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hinoki_indigo', 'keyaki_crimson', 'kuro_matcha'], 'hinoki_indigo');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hasArmrests = options.hasArmrests !== undefined ? Boolean(options.hasArmrests) : true;
    const backStyle = pick(options.backStyle, ['kumiko_lattice', 'vertical_slats', 'solid_crest'], 'kumiko_lattice');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.88, 1.12, 1.0);

    setAppliedOptions({ colorway, accentColor, hasArmrests, backStyle, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hinoki_indigo: { wood: '#C99E67', trimWood: '#8A5E34', cushion: '#2B4570', cord: '#D8B979', brass: '#D4A24C', glow: '#FF9E2C', kamonBg: '#223656', kamonFg: '#F2D28B' },
        keyaki_crimson: { wood: '#8B4A2B', trimWood: '#5A2D18', cushion: '#9E2A36', cord: '#E4C27A', brass: '#D8A852', glow: '#FFB347', kamonBg: '#5C1B22', kamonFg: '#F6DCA0' },
        kuro_matcha: { wood: '#3A312C', trimWood: '#634E3F', cushion: '#4C7349', cord: '#DFC793', brass: '#C99A49', glow: '#6BE59B', kamonBg: '#273D26', kamonFg: '#E6D6A8' }
    };
    const pal = PALETTES[colorway] || PALETTES.hinoki_indigo;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        seatW: 0.54 * S,
        seatD: 0.50 * S,
        seatFrameY: 0.390 * S,
        seatFrameH: 0.048 * S,
        cushionH: 0.056 * S,
        seatY: 0.456 * S,
        apronH: 0.072 * S,
        apronY: 0.334 * S,
        drawerW: 0.34 * S,
        drawerH: 0.056 * S,
        drawerD: 0.35 * S,
        drawerStroke: 0.24 * S,
        legTopY: 0.398 * S,
        legX: 0.232 * S,
        frontLegZ: 0.208 * S,
        rearLegZ: -0.208 * S,
        stretcherY: 0.135 * S,
        backLowY: 0.505 * S,
        backTopY: 0.875 * S,
        backMidY: 0.690 * S,
        armY: 0.620 * S,
        rMedallion: 0.056 * S,
        hasArmrests,
        backStyle
    });

    const matWood = makeMat('mat_chair_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.03,
        microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matTrimWood = makeMat('mat_chair_trim_wood', 'secondary_trim', {
        color: pal.trimWood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matCushion = makeMat('mat_chair_cushion', 'cloth_accent', {
        color: pal.cushion, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matCord = makeMat('mat_chair_cord', 'cloth_accent', {
        color: pal.cord, roughness: 0.78, metalness: 0.04, microKind: 'cloth'
    });
    const matBrass = makeMat('mat_chair_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_chair_crest_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matKamon = makeCanvasDecal('decal_chair_kamon', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.44;
        ctx.fillStyle = pal.kamonBg;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.kamonFg;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.kamonFg;
        for (let i = 0; i < 5; i++) {
            const ang = (i * Math.PI * 2) / 5 - Math.PI * 0.5;
            const px = cx + Math.cos(ang) * rad * 0.42;
            const py = cy + Math.sin(ang) * rad * 0.42;
            ctx.save();
            ctx.translate(px, py);
            ctx.rotate(ang + Math.PI * 0.5);
            ctx.beginPath();
            ctx.ellipse(0, 0, rad * 0.16, rad * 0.26, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
        ctx.fillStyle = pal.kamonBg;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.16, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = pal.kamonFg;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.08, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hinoki_indigo;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chair_wood) matByName.mat_chair_wood.color.set(p.wood);
        if (matByName.mat_chair_trim_wood) matByName.mat_chair_trim_wood.color.set(p.trimWood);
        if (matByName.mat_chair_cushion) matByName.mat_chair_cushion.color.set(p.cushion);
        if (matByName.mat_chair_cord) matByName.mat_chair_cord.color.set(p.cord);
        if (matByName.mat_chair_brass) matByName.mat_chair_brass.color.set(p.brass);
        if (matByName.mat_chair_crest_glow) {
            matByName.mat_chair_crest_glow.color.set(g);
            setDayEmissive(matByName.mat_chair_crest_glow, g, 0.18);
            setNightEmissive(matByName.mat_chair_crest_glow, g, 1.45);
        }
    });

    // Primary: Seat deck & under-seat apron enclosure
    const seatDeck = markNamedPart(makeMesh('chair_seat_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.seatW, L.seatFrameH, L.seatD, 0.015 * S, 2, 2.45)), matWood));
    seatDeck.position.set(0, L.seatFrameY, 0);
    animGroup.add(seatDeck);

    const apronBack = markNamedPart(makeMesh('chair_apron_back', makeRecessedPanel(L.seatW - 0.09 * S, L.apronH, 0.028 * S, 0.014 * S, 0.011 * S, 0.004 * S), matTrimWood));
    apronBack.rotation.y = Math.PI;
    apronBack.position.set(0, L.apronY, L.rearLegZ + 0.012 * S);
    const apronBot = makeMesh('chair_apron_bottom', makeRoundedBox(L.seatW - 0.10 * S, 0.016 * S, L.seatD - 0.10 * S, 0.005 * S, 1, 2.5), matTrimWood);
    apronBot.position.set(0, L.apronY - L.apronH * 0.5 + 0.006 * S, 0);
    animGroup.add(apronBack, apronBot);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideApron = makeMesh(`chair_apron_side_${tag}`, makeRoundedBox(0.026 * S, L.apronH, L.seatD - 0.10 * S, 0.006 * S, 1, 2.5), matWood);
        sideApron.position.set(sgn * (L.legX - 0.012 * S), L.apronY, 0);
        animGroup.add(sideApron);
    }

    // Primary: Plump Zabuton seat cushion + silk tuft & corner ties
    const cushion = markNamedPart(makeMesh('chair_zabuton_cushion', makeRoundedBox(L.seatW - 0.044 * S, L.cushionH, L.seatD - 0.046 * S, 0.024 * S, 3, 2.2), matCushion));
    cushion.position.set(0, L.seatFrameY + L.seatFrameH * 0.5 + L.cushionH * 0.5 - 0.006 * S, 0.008 * S);
    const tuftGeo = makeLatheProfile([[0, 0], [0.014 * S, 0.002 * S], [0.012 * S, 0.010 * S], [0, 0.012 * S]], 10);
    const tuft = makeMesh('chair_cushion_tuft', tuftGeo, matCord);
    tuft.position.set(0, L.seatY - 0.002 * S, 0.008 * S);
    animGroup.add(cushion, tuft);
    tuftGeo.dispose();

    const tasselGeo = makeLatheProfile([[0, 0], [0.008 * S, 0.004 * S], [0.011 * S, 0.018 * S], [0.006 * S, 0.032 * S], [0, 0.036 * S]], 8);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const cordGeo = makeTaperedTube([
                [sx * (L.seatW * 0.42), L.seatY - 0.020 * S, sz * (L.seatD * 0.40)],
                [sx * (L.seatW * 0.47), L.seatY - 0.032 * S, sz * (L.seatD * 0.46)],
                [sx * (L.legX + 0.004 * S), L.seatFrameY + 0.004 * S, sz * (L.frontLegZ + 0.004 * S)]
            ], [0.0055 * S, 0.005 * S, 0.0055 * S], 8, 6);
            animGroup.add(makeMesh(`chair_cord_${tag}`, cordGeo, matCord));
            if (sz > 0) {
                const tassel = makeMesh(`chair_tassel_${tag}`, tasselGeo, matCord);
                tassel.position.set(sx * (L.seatW * 0.47), L.seatFrameY - 0.016 * S, L.frontLegZ + 0.012 * S);
                tassel.rotation.z = sx * 0.14;
                animGroup.add(tassel);
            }
        }
    }
    tasselGeo.dispose();

    // Primary: Turned front legs + continuous curved rear stiles + brass ferrules
    const frontLegGeo = makeLatheProfile([
        [0, 0], [0.016 * S, 0], [0.019 * S, 0.048 * S],
        [0.021 * S, 0.14 * S], [0.025 * S, L.legTopY - 0.04 * S],
        [0.028 * S, L.legTopY - 0.012 * S], [0.026 * S, L.legTopY], [0, L.legTopY]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.0185 * S, 0], [0.0215 * S, 0.052 * S], [0.019 * S, 0.056 * S], [0, 0.056 * S]
    ], 12);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fLeg = markNamedPart(makeMesh(`chair_leg_f_${tag}`, frontLegGeo, matWood));
        fLeg.position.set(sgn * L.legX, 0, L.frontLegZ);
        const fFerrule = makeMesh(`chair_ferrule_f_${tag}`, ferruleGeo, matBrass);
        fFerrule.position.set(sgn * L.legX, 0, L.frontLegZ);

        const stilePts = [
            [sgn * L.legX, 0.004 * S, L.rearLegZ - 0.020 * S],
            [sgn * L.legX, L.stretcherY, L.rearLegZ - 0.010 * S],
            [sgn * L.legX, L.seatFrameY, L.rearLegZ],
            [sgn * L.legX, L.backMidY, L.rearLegZ - 0.036 * S],
            [sgn * L.legX, L.backTopY, L.rearLegZ - 0.068 * S]
        ];
        const stileGeo = makeTaperedTube(stilePts, [0.018 * S, 0.022 * S, 0.024 * S, 0.022 * S, 0.019 * S], 16, 10, { profile: 'rect', squareness: 0.72 });
        const stile = markNamedPart(makeMesh(`chair_stile_${tag}`, stileGeo, matWood));
        const rFerrule = makeMesh(`chair_ferrule_r_${tag}`, ferruleGeo, matBrass);
        rFerrule.position.set(sgn * L.legX, 0, L.rearLegZ - 0.020 * S);

        // Side stretcher + rear brass kanagu corner bracket
        makeStrutBetween(`chair_stretcher_side_${tag}`, [sgn * L.legX, L.stretcherY, L.frontLegZ], [sgn * L.legX, L.stretcherY, L.rearLegZ - 0.010 * S], 0.013 * S, matTrimWood, { parent: animGroup, embed: 0.014 * S });
        const kanagu = makeMesh(`chair_kanagu_back_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.052 * S, 0.014 * S, 0.004 * S, 1, 2.5)), matBrass);
        kanagu.position.set(sgn * L.legX, L.seatFrameY, L.rearLegZ - 0.022 * S);

        // Exposed wooden mortise peg caps on outer side of seat frame
        const peg = makeMesh(`chair_mortise_peg_${tag}`, makeRoundedBox(0.012 * S, 0.018 * S, 0.018 * S, 0.004 * S, 1, 2.6), matTrimWood);
        peg.position.set(sgn * (L.seatW * 0.5 + 0.002 * S), L.seatFrameY, L.rearLegZ * 0.45);

        animGroup.add(fLeg, fFerrule, stile, rFerrule, kanagu, peg);
    }
    frontLegGeo.dispose();
    ferruleGeo.dispose();

    // Rear lower stretcher stepped +18mm above side stretchers to avoid coplanar overlap
    makeStrutBetween('chair_stretcher_rear', [-L.legX, L.stretcherY + 0.018 * S, L.rearLegZ - 0.010 * S], [L.legX, L.stretcherY + 0.018 * S, L.rearLegZ - 0.010 * S], 0.014 * S, matTrimWood, { parent: animGroup, embed: 0.016 * S });

    // Primary: Articulated under-seat sliding tea-cloth drawer (hinge_mechanism prismatic_slide)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [0, L.apronY, L.frontLegZ - 0.018 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('chair_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.014 * S, L.drawerH * 0.74, 0.004 * S, { upAxis: '+y' }), matTrimWood));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('chair_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016 * S, L.drawerH + 0.010 * S, 0.020 * S, 0.006 * S, 2, 2.5)), matWood);
    drawerFront.position.set(0, 0, 0.006 * S);
    const pullPlate = makeMesh('chair_drawer_pull_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.026 * S, 0.008 * S, 0.003 * S, 1, 2.5)), matBrass);
    pullPlate.position.set(0, 0, 0.018 * S);
    const pullBail = makeMesh('chair_drawer_pull_bail', makeTaperedTube([
        [-0.026 * S, 0.002 * S, 0.020 * S],
        [-0.018 * S, -0.012 * S, 0.032 * S],
        [0.018 * S, -0.012 * S, 0.032 * S],
        [0.026 * S, 0.002 * S, 0.020 * S]
    ], 0.0045 * S, 10, 6), matBrass);
    drawerOff.add(drawerBox, drawerFront, pullPlate, pullBail);

    // Primary: Torii-inspired curved top crest rail & lower back lumbar rail
    const crestPts = [
        [-L.legX - 0.038 * S, L.backTopY + 0.010 * S, L.rearLegZ - 0.056 * S],
        [-L.legX * 0.55, L.backTopY - 0.002 * S, L.rearLegZ - 0.078 * S],
        [0, L.backTopY - 0.005 * S, L.rearLegZ - 0.084 * S],
        [L.legX * 0.55, L.backTopY - 0.002 * S, L.rearLegZ - 0.078 * S],
        [L.legX + 0.038 * S, L.backTopY + 0.010 * S, L.rearLegZ - 0.056 * S]
    ];
    const crestRail = markNamedPart(makeMesh('chair_crest_rail', makeTaperedTube(crestPts, [0.020 * S, 0.024 * S, 0.026 * S, 0.024 * S, 0.020 * S], 18, 10, { profile: 'rect', squareness: 0.68 }), matWood));
    const lowRailPts = [
        [-L.legX, L.backLowY, L.rearLegZ - 0.014 * S],
        [0, L.backLowY, L.rearLegZ - 0.026 * S],
        [L.legX, L.backLowY, L.rearLegZ - 0.014 * S]
    ];
    const lowBackRail = markNamedPart(makeMesh('chair_back_lower_rail', makeTaperedTube(lowRailPts, [0.015 * S, 0.016 * S, 0.015 * S], 12, 8, { profile: 'rect', squareness: 0.72 }), matWood));
    animGroup.add(crestRail, lowBackRail);

    // Structure knob: Backrest infill (kumiko_lattice | vertical_slats | solid_crest)
    const backCenterZ = L.rearLegZ - 0.048 * S;
    const medallionGeo = makeLatheProfile([
        [0, -0.012 * S], [L.rMedallion, -0.012 * S],
        [L.rMedallion * 1.04, 0], [L.rMedallion, 0.012 * S], [0, 0.012 * S]
    ], 16);
    const glowRingGeo = makeLatheProfile([
        [0, -0.015 * S], [L.rMedallion * 0.90, -0.015 * S],
        [L.rMedallion * 0.90, 0.015 * S], [0, 0.015 * S]
    ], 16);

    if (backStyle === 'kumiko_lattice') {
        const innerW = L.legX * 1.72;
        const innerH = L.backTopY - L.backLowY - 0.04 * S;
        const innerFrame = markNamedPart(makeMesh('chair_kumiko_frame', makeRecessedPanel(innerW, innerH, 0.024 * S, 0.020 * S, 0.012 * S, 0.004 * S), matTrimWood));
        innerFrame.position.set(0, L.backMidY, backCenterZ);
        innerFrame.rotation.x = -0.13;
        animGroup.add(innerFrame);

        const kTopY = L.backTopY - 0.024 * S;
        const kBotY = L.backLowY + 0.020 * S;
        const kTopZ = L.rearLegZ - 0.072 * S;
        const kBotZ = L.rearLegZ - 0.024 * S;
        const kHalfW = L.legX - 0.022 * S;

        makeStrutBetween('chair_kumiko_v_center', [0, kBotY, kBotZ], [0, kTopY, kTopZ], 0.007 * S, matTrimWood, { parent: animGroup, embed: 0.010 * S });
        makeStrutBetween('chair_kumiko_h_center', [-kHalfW, L.backMidY, backCenterZ - 0.007 * S], [kHalfW, L.backMidY, backCenterZ - 0.007 * S], 0.007 * S, matTrimWood, { parent: animGroup, embed: 0.010 * S });
        makeStrutBetween('chair_kumiko_diag_1', [-kHalfW * 0.92, kBotY + 0.01 * S, kBotZ + 0.006 * S], [kHalfW * 0.92, kTopY - 0.01 * S, kTopZ + 0.006 * S], 0.006 * S, matWood, { parent: animGroup, embed: 0.008 * S });
        makeStrutBetween('chair_kumiko_diag_2', [kHalfW * 0.92, kBotY + 0.01 * S, kBotZ - 0.006 * S], [-kHalfW * 0.92, kTopY - 0.01 * S, kTopZ - 0.006 * S], 0.006 * S, matWood, { parent: animGroup, embed: 0.008 * S });

        const med = markNamedPart(makeMesh('chair_kamon_medallion', medallionGeo, matBrass));
        med.position.set(0, L.backMidY, backCenterZ);
        med.rotation.set(Math.PI * 0.5 - 0.13, 0, 0);
        const glowInlay = makeMesh('chair_crest_glow_ring', glowRingGeo, matGlow, false);
        glowInlay.position.set(0, L.backMidY, backCenterZ);
        glowInlay.rotation.set(Math.PI * 0.5 - 0.13, 0, 0);
        animGroup.add(med, glowInlay);
        mountSurfaceDecal('chair_kamon_front', med, matKamon, [L.rMedallion * 1.66, L.rMedallion * 1.66], { face: '+z', shape: 'circle', surfaceOffset: 0.005 });
        mountSurfaceDecal('chair_kamon_rear', med, matKamon, [L.rMedallion * 1.66, L.rMedallion * 1.66], { face: '-z', shape: 'circle', surfaceOffset: 0.005 });
    } else if (backStyle === 'vertical_slats') {
        for (let i = -2; i <= 2; i++) {
            const sx = i * 0.078 * S;
            const curveZ = -0.012 * S * (1 - Math.abs(i) * 0.25);
            const slatGeo = makeTaperedTube([
                [sx, L.backLowY - 0.006 * S, L.rearLegZ - 0.020 * S + curveZ],
                [sx, L.backMidY, backCenterZ + curveZ - 0.008 * S],
                [sx, L.backTopY + 0.004 * S, L.rearLegZ - 0.076 * S + curveZ]
            ], [0.010 * S, 0.012 * S, 0.010 * S], 12, 8, { profile: 'rect', squareness: 0.70 });
            animGroup.add(makeMesh(`chair_back_slat_${i + 3}`, slatGeo, i === 0 ? matTrimWood : matWood));
        }
        const badge = markNamedPart(makeMesh('chair_slat_crest_badge', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.068 * S, 0.028 * S, 0.010 * S, 2, 2.4)), matBrass));
        badge.position.set(0, L.backMidY, backCenterZ - 0.016 * S);
        badge.rotation.x = -0.13;
        const badgeGlow = makeMesh('chair_slat_crest_glow', makeRoundedBox(0.044 * S, 0.044 * S, 0.032 * S, 0.008 * S, 1, 2.5), matGlow, false);
        badgeGlow.position.set(0, L.backMidY, backCenterZ - 0.016 * S);
        badgeGlow.rotation.x = -0.13;
        animGroup.add(badge, badgeGlow);
    } else {
        const splatH = L.backTopY - L.backLowY + 0.016 * S;
        const splat = markNamedPart(makeMesh('chair_solid_splat', makeCurvedPatch(L.seatW * 0.56, splatH, 0.022 * S, 0.55, 0.12, { segX: 12, segY: 12 }), matWood));
        splat.position.set(0, L.backMidY, backCenterZ);
        splat.rotation.x = -0.13;
        animGroup.add(splat);

        for (const sgn of [-1, 1]) {
            const sideMolding = makeMesh(`chair_splat_trim_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube([
                [sgn * L.seatW * 0.28, L.backLowY, L.rearLegZ - 0.020 * S],
                [sgn * L.seatW * 0.28, L.backMidY, backCenterZ - 0.004 * S],
                [sgn * L.seatW * 0.28, L.backTopY, L.rearLegZ - 0.074 * S]
            ], 0.010 * S, 10, 8, { profile: 'rect', squareness: 0.70 }), matTrimWood);
            animGroup.add(sideMolding);
        }

        const med = markNamedPart(makeMesh('chair_kamon_medallion', medallionGeo, matBrass));
        med.position.set(0, L.backMidY + 0.015 * S, backCenterZ + 0.004 * S);
        med.rotation.set(Math.PI * 0.5 - 0.13, 0, 0);
        const glowInlay = makeMesh('chair_crest_glow_ring', glowRingGeo, matGlow, false);
        glowInlay.position.set(0, L.backMidY + 0.015 * S, backCenterZ + 0.004 * S);
        glowInlay.rotation.set(Math.PI * 0.5 - 0.13, 0, 0);
        animGroup.add(med, glowInlay);
        mountSurfaceDecal('chair_kamon_front', med, matKamon, [L.rMedallion * 1.66, L.rMedallion * 1.66], { face: '+z', shape: 'circle', surfaceOffset: 0.005 });
        mountSurfaceDecal('chair_kamon_rear', med, matKamon, [L.rMedallion * 1.66, L.rMedallion * 1.66], { face: '-z', shape: 'circle', surfaceOffset: 0.005 });
    }
    medallionGeo.dispose();
    glowRingGeo.dispose();

    // Structure knob: Optional sculpted Japanese armrests + front support posts + brass joinery
    if (hasArmrests) {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const armPts = [
                [sgn * L.legX, L.armY + 0.006 * S, L.rearLegZ - 0.026 * S],
                [sgn * (L.legX + 0.012 * S), L.armY + 0.010 * S, 0.0 * S],
                [sgn * (L.legX + 0.010 * S), L.armY, L.frontLegZ - 0.02 * S],
                [sgn * (L.legX + 0.008 * S), L.armY - 0.018 * S, L.frontLegZ + 0.035 * S]
            ];
            const armMesh = markNamedPart(makeMesh(`chair_armrest_${tag}`, makeTaperedTube(armPts, [0.017 * S, 0.022 * S, 0.022 * S, 0.016 * S], 14, 10, { profile: 'rect', squareness: 0.66 }), matWood));
            const postPts = [
                [sgn * L.legX, L.seatFrameY + 0.004 * S, L.frontLegZ - 0.025 * S],
                [sgn * (L.legX + 0.010 * S), (L.seatFrameY + L.armY) * 0.5, L.frontLegZ - 0.012 * S],
                [sgn * (L.legX + 0.010 * S), L.armY - 0.002 * S, L.frontLegZ - 0.020 * S]
            ];
            const postMesh = markNamedPart(makeMesh(`chair_arm_post_${tag}`, makeTaperedTube(postPts, [0.017 * S, 0.015 * S, 0.016 * S], 10, 8), matWood));
            const armCollar = makeMesh(`chair_arm_bracket_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.034 * S, 0.032 * S, 0.005 * S, 1, 2.5)), matBrass);
            armCollar.position.set(sgn * L.legX, L.armY + 0.004 * S, L.rearLegZ - 0.026 * S);
            animGroup.add(armMesh, postMesh, armCollar);
        }
    }

    addSocket('seat_point', animGroup, [0, L.seatY, 0.01 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.01 * S, -L.drawerD * 0.5], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_chair_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}