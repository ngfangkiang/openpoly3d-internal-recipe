// Asset: red_velvet_theater_seat | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism | Flip-up velvet auditorium seat

export const meta = {
    id: 'red_velvet_theater_seat',
    name: 'Red Velvet Theater Seat',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating', 'folding_seat', 'cup_holder', 'aisle_lighting'],
    sceneTags: ['theater', 'cinema', 'seat', 'velvet', 'auditorium', 'furniture', 'music_stage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_brass', options: ['crimson_brass', 'royal_burgundy', 'midnight_velvet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatWidth: { type: 'number', group: 'proportion', default: 0.58, min: 0.50, max: 0.72, step: 0.04 },
        hasCupHolders: { type: 'boolean', group: 'structure', default: true },
        hasAisleLamp: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Classic Red Velvet', values: { colorway: 'crimson_brass', accentColor: '', seatWidth: 0.58, hasCupHolders: true, hasAisleLamp: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Compact Folded Row', values: { colorway: 'crimson_brass', accentColor: '', seatWidth: 0.50, hasCupHolders: false, hasAisleLamp: false, openAmount: 0.85, nightMode: false } },
        grand_max: { label: 'VIP Grand Opera', values: { colorway: 'royal_burgundy', accentColor: '', seatWidth: 0.70, hasCupHolders: true, hasAisleLamp: true, openAmount: 0.0, nightMode: false } },
        night_or_state: { label: 'Intermission Dimmed', values: { colorway: 'midnight_velvet', accentColor: '#FF9E2C', seatWidth: 0.62, hasCupHolders: true, hasAisleLamp: true, openAmount: 0.45, nightMode: true } },
        alt_silhouette: { label: 'Vintage Opera Box', values: { colorway: 'royal_burgundy', accentColor: '#FFD166', seatWidth: 0.58, hasCupHolders: false, hasAisleLamp: true, openAmount: 0.15, nightMode: false } }
    },
    relatedAssets: ['velvet_stage_curtain', 'brass_stanchion_rope', 'vintage_theater_spotlight', 'opera_balcony_railing'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_brass', 'royal_burgundy', 'midnight_velvet'], 'crimson_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatWidth = clamp(options.seatWidth, 0.50, 0.72, 0.58);
    const hasCupHolders = options.hasCupHolders !== undefined ? Boolean(options.hasCupHolders) : true;
    const hasAisleLamp = options.hasAisleLamp !== undefined ? Boolean(options.hasAisleLamp) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, seatWidth, hasCupHolders, hasAisleLamp, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_brass: { velvet: '#A61C2E', piping: '#7A1120', wood: '#5C2C18', iron: '#282C34', brass: '#D4A24C', glow: '#FF9E2C' },
        royal_burgundy: { velvet: '#70162C', piping: '#4B0D1D', wood: '#422014', iron: '#23262E', brass: '#E0B45A', glow: '#FFB84D' },
        midnight_velvet: { velvet: '#24345C', piping: '#17223E', wood: '#4A3122', iron: '#1F242C', brass: '#C8A658', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const S = 1.0;
    const L = strictLayout({
        S,
        seatW: seatWidth * S,
        armW: 0.078 * S,
        stanchionX: (seatWidth * 0.5 + 0.044) * S,
        seatH: 0.45 * S,
        seatThick: 0.108 * S,
        seatD: 0.46 * S,
        hingeY: 0.388 * S,
        hingeZ: -0.135 * S,
        maxFoldDeg: 76,
        armTopY: 0.65 * S,
        armD: 0.43 * S,
        footW: 0.105 * S,
        footD: 0.44 * S,
        footH: 0.034 * S,
        backH: 0.55 * S,
        backThick: 0.095 * S,
        backBaseY: 0.445 * S,
        backBaseZ: -0.205 * S,
        backTiltRad: -0.19,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.6, 2.35)
    });

    const matVelvet = makeMat('mat_seat_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.87, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matPiping = makeMat('mat_seat_piping', 'secondary_trim', {
        color: pal.piping, roughness: 0.80, metalness: 0.03, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matWood = makeMat('mat_seat_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.52, metalness: 0.04, aoMode: 'warm'
    });
    const matIron = makeMat('mat_seat_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.44, metalness: 0.54, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_seat_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGlow = makeMat('mat_aisle_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    const matSeatNumber = makeCanvasDecal('decal_seat_number', (ctx, w, h) => {
        ctx.fillStyle = '#2B1610';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E5B85B';
        ctx.lineWidth = Math.max(4, w * 0.03);
        ctx.strokeRect(w * 0.06, h * 0.10, w * 0.88, h * 0.80);
        ctx.fillStyle = '#F7D98C';
        ctx.font = `700 ${Math.round(h * 0.52)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('A-12', w * 0.5, h * 0.54, w * 0.78);
    }, { width: 256, height: 128, roughness: 0.26, metalness: 0.45, transparent: false });

    const matAisleRow = makeCanvasDecal('decal_aisle_row', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#241812';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E5B85B';
        ctx.lineWidth = Math.max(6, w * 0.04);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#F7D98C';
        ctx.font = `700 ${Math.round(h * 0.20)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ROW', w * 0.5, h * 0.34, w * 0.58);
        ctx.font = `700 ${Math.round(h * 0.36)}px Georgia, serif`;
        ctx.fillText('A', w * 0.5, h * 0.64, w * 0.58);
    }, { size: 256, roughness: 0.28, metalness: 0.42, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_seat_velvet) matByName.mat_seat_velvet.color.set(p.velvet);
        if (matByName.mat_seat_piping) matByName.mat_seat_piping.color.set(p.piping);
        if (matByName.mat_seat_wood) matByName.mat_seat_wood.color.set(p.wood);
        if (matByName.mat_seat_iron) matByName.mat_seat_iron.color.set(p.iron);
        if (matByName.mat_seat_brass) matByName.mat_seat_brass.color.set(p.brass);
        if (matByName.mat_aisle_glow) {
            matByName.mat_aisle_glow.color.set(g);
            setDayEmissive(matByName.mat_aisle_glow, g, 0.18);
            setNightEmissive(matByName.mat_aisle_glow, g, 1.60);
        }
    });

    // 1. Cast-Iron Side Stanchions, Floor Feet & Structural Crossbeams
    const stanchionPts = [
        [-0.17 * S, 0.02 * S], [0.17 * S, 0.02 * S],
        [0.14 * S, 0.22 * S], [0.16 * S, 0.59 * S],
        [-0.16 * S, 0.61 * S], [-0.19 * S, 0.42 * S], [-0.15 * S, 0.20 * S]
    ];
    const stanchionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stanchionPts, 0.052 * S, 0.008 * S, {
        axis: 'x', cornerRadius: 0.016 * S, bevelSegments: 2
    }));
    const boltGeo = makeLatheProfile([[0, 0], [0.010 * S, 0], [0.010 * S, 0.010 * S], [0.006 * S, 0.015 * S], [0, 0.015 * S]], 8);
    const armPadGeo = makeRoundedBox(L.armW, 0.044 * S, L.armD, 0.018 * S, 2, 2.3);
    const armScrollGeo = makeLatheProfile([[0, -L.armW * 0.48], [0.024 * S, -L.armW * 0.48], [0.026 * S, 0], [0.024 * S, L.armW * 0.48], [0, L.armW * 0.48]], 10);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * L.stanchionX;

        const foot = markNamedPart(makeMesh(`stanchion_foot_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.footW, L.footH, L.footD, 0.010 * S, 2, 2.4)), matIron));
        foot.position.set(sx, L.footH * 0.5, 0.0);
        animGroup.add(foot);

        for (const bz of [-0.16 * S, 0.16 * S]) {
            const bolt = makeMesh(`floor_bolt_${tag}_${bz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.position.set(sx, L.footH - 0.002 * S, bz);
            animGroup.add(bolt);
        }

        const stanchion = markNamedPart(makeMesh(`stanchion_frame_${tag}`, stanchionGeo, matIron));
        stanchion.position.set(sx, 0.0, 0.0);
        animGroup.add(stanchion);

        const recessFace = sgn > 0 ? '+x' : '-x';
        const sidePanel = makeMesh(`stanchion_inlay_${tag}`, makeRecessedPanel(0.016 * S, 0.34 * S, 0.21 * S, 0.022 * S, 0.009 * S, 0.004 * S, { upAxis: recessFace }), matWood);
        sidePanel.position.set(sx + sgn * 0.026 * S, 0.33 * S, 0.0);
        animGroup.add(sidePanel);

        const armCap = markNamedPart(makeMesh(`armrest_wood_${tag}`, armPadGeo, matWood));
        armCap.position.set(sx, L.armTopY - 0.022 * S, 0.01 * S);
        const armScroll = makeMesh(`armrest_scroll_${tag}`, armScrollGeo, matBrass);
        armScroll.rotation.z = Math.PI * 0.5;
        armScroll.position.set(sx, L.armTopY - 0.024 * S, 0.01 * S + L.armD * 0.5 - 0.008 * S);
        animGroup.add(armCap, armScroll);

        const armCushion = makeMesh(`armrest_pad_${tag}`, makeRoundedBox(L.armW * 0.72, 0.022 * S, L.armD * 0.66, 0.009 * S, 2, 2.2), matVelvet);
        armCushion.position.set(sx, L.armTopY + 0.006 * S, -0.02 * S);
        animGroup.add(armCushion);

        if (hasCupHolders) {
            const cupZ = L.armD * 0.5 + 0.048 * S;
            const cupY = L.armTopY - 0.048 * S;
            const cupNeck = makeMesh(`cup_bracket_${tag}`, makeRoundedBox(0.056 * S, 0.036 * S, 0.075 * S, 0.008 * S, 1, 2.5), matIron);
            cupNeck.position.set(sx, cupY + 0.016 * S, cupZ - 0.036 * S);
            const cupBodyGeo = makeLatheProfile([
                [0, -0.052 * S], [0.036 * S, -0.052 * S], [0.044 * S, 0.040 * S],
                [0.048 * S, 0.044 * S], [0.038 * S, 0.044 * S], [0.034 * S, -0.042 * S], [0, -0.042 * S]
            ], 14);
            const cupBody = markNamedPart(makeMesh(`cup_holder_${tag}`, cupBodyGeo, matIron));
            cupBody.position.set(sx, cupY, cupZ);
            const cupRimGeo = makeLatheProfile([
                [0.037 * S, 0.038 * S], [0.050 * S, 0.038 * S], [0.050 * S, 0.048 * S], [0.037 * S, 0.048 * S]
            ], 14);
            const cupRim = makeMesh(`cup_rim_${tag}`, cupRimGeo, matBrass);
            cupRim.position.set(sx, cupY, cupZ);
            animGroup.add(cupNeck, cupBody, cupRim);
            cupBodyGeo.dispose();
            cupRimGeo.dispose();
            addSocket(`cup_slot_${tag}`, animGroup, [sx, cupY - 0.038 * S, cupZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
        }
    }
    stanchionGeo.dispose();
    boltGeo.dispose();
    armPadGeo.dispose();
    armScrollGeo.dispose();

    // Structural under-seat crossbeam & hinge axle
    makeStrutBetween('underseat_crossbeam', [-L.stanchionX, 0.21 * S, -0.05 * S], [L.stanchionX, 0.21 * S, -0.05 * S], 0.020 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('seat_hinge_axle', [-L.stanchionX, L.hingeY, L.hingeZ], [L.stanchionX, L.hingeY, L.hingeZ], 0.015 * S, matBrass, { parent: animGroup, embed: 0.02 * S });

    // 2. Hero Asymmetric Aisle Lamp & Row Medallion (Left +X Aisle Side)
    if (hasAisleLamp) {
        const ax = L.stanchionX + 0.036 * S;
        const medGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.072 * S, 0.012 * S], [0.064 * S, 0.018 * S], [0, 0.018 * S]], 16);
        const medallion = markNamedPart(makeMesh('aisle_row_medallion', medGeo, matBrass));
        medallion.rotation.z = -Math.PI * 0.5;
        medallion.position.set(ax - 0.004 * S, 0.45 * S, 0.01 * S);
        animGroup.add(medallion);
        medGeo.dispose();

        const rowDecal = mountSurfaceDecal('aisle_row_decal', medallion, matAisleRow, [0.112 * S, 0.112 * S], {
            face: '+x', shape: 'circle', surfaceOffset: 0.004 * S
        });
        if (rowDecal) animGroup.add(rowDecal);

        const lampHood = markNamedPart(makeMesh('aisle_lamp_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.095 * S, 0.088 * S, 0.008 * S, 2, 2.4)), matBrass));
        lampHood.position.set(ax + 0.008 * S, 0.165 * S, 0.04 * S);
        const lampLens = makeMesh('aisle_lamp_lens', makeRoundedBox(0.012 * S, 0.064 * S, 0.062 * S, 0.003 * S, 1, 2.5), matGlow, false);
        lampLens.position.set(ax + 0.024 * S, 0.165 * S, 0.04 * S);
        animGroup.add(lampHood, lampLens);

        for (let i = -1; i <= 1; i++) {
            const louver = makeMesh(`aisle_lamp_louver_${i + 2}`, makeRoundedBox(0.014 * S, 0.007 * S, 0.068 * S, 0.002 * S, 1, 2.6), matIron);
            louver.position.set(ax + 0.028 * S, 0.165 * S + i * 0.019 * S, 0.04 * S);
            louver.rotation.z = -0.35;
            animGroup.add(louver);
        }
    }

    // 3. Articulated Flip-Up Velvet Seat Pan (lid_pivot -> seat_fold_offset)
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
        role: 'seat_fold', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-L.maxFoldDeg, 0] }, defaultOpenRatio: openAmount
    }));
    const foldRad = -openAmount * (L.maxFoldDeg * Math.PI / 180);
    const seatOff = makeOffsetGroup(lidPivot, 'seat_fold_offset', { rot: [foldRad, 0, 0] });

    const panW = L.seatW - 0.022 * S;
    const panD = L.seatD;
    const panZ = panD * 0.5 - 0.02 * S;

    const underPan = markNamedPart(makeMesh('seat_wood_underpan', bakeConvexEdgeHighlight(makeRoundedBox(panW, 0.032 * S, panD, 0.012 * S, 2, 2.4)), matWood));
    underPan.position.set(0, -0.026 * S, panZ);
    const underRecess = makeMesh('seat_underpan_panel', makeRecessedPanel(panW - 0.08 * S, 0.016 * S, panD - 0.08 * S, 0.022 * S, 0.009 * S, 0.004 * S, { upAxis: '-y' }), matWood);
    underRecess.position.set(0, -0.040 * S, panZ);
    seatOff.add(underPan, underRecess);

    const seatCushion = markNamedPart(makeMesh('seat_velvet_cushion', makeRoundedBox(panW - 0.008 * S, 0.080 * S, panD - 0.012 * S, 0.034 * S, 3, 2.2), matVelvet));
    seatCushion.position.set(0, 0.022 * S, panZ);
    const frontRollGeo = makeLatheProfile([
        [0, -panW * 0.47], [0.034 * S, -panW * 0.47], [0.038 * S, 0], [0.034 * S, panW * 0.47], [0, panW * 0.47]
    ], 12);
    const frontRoll = makeMesh('seat_waterfall_roll', frontRollGeo, matVelvet);
    frontRoll.rotation.z = Math.PI * 0.5;
    frontRoll.position.set(0, 0.022 * S, panZ + panD * 0.5 - 0.024 * S);
    const seatPiping = makeMesh('seat_welt_piping', makeRoundedBox(panW + 0.004 * S, 0.016 * S, panD + 0.004 * S, 0.008 * S, 2, 2.4), matPiping);
    seatPiping.position.set(0, -0.008 * S, panZ);
    seatOff.add(seatCushion, frontRoll, seatPiping);
    frontRollGeo.dispose();

    const tuftGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
    for (const tx of [-panW * 0.22, panW * 0.22]) {
        const tuft = makeMesh(`seat_tuft_btn_${tx > 0 ? 'l' : 'r'}`, tuftGeo, matPiping);
        tuft.scale.set(1.0, 0.52, 1.0);
        tuft.position.set(tx, 0.060 * S, panZ - 0.02 * S);
        seatOff.add(tuft);
    }

    for (const sgn of [-1, 1]) {
        const knuckle = makeMesh(`seat_hinge_knuckle_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.030 * S, 0.036 * S, 0.044 * S, 0.008 * S, 1, 2.5), matBrass);
        knuckle.position.set(sgn * (panW * 0.5 - 0.014 * S), -0.004 * S, 0.0);
        seatOff.add(knuckle);
    }

    // 4. Plush Tufted Backrest & Sculpted Wooden Rear Shell (Front + Back 3/4 + Top Polish)
    const backGrp = makeGroup('seat_backrest_assembly');
    backGrp.position.set(0, L.backBaseY, L.backBaseZ);
    backGrp.rotation.x = L.backTiltRad;
    animGroup.add(backGrp);

    const backW = L.seatW - 0.016 * S;
    const backShell = markNamedPart(makeMesh('backrest_wood_shell', bakeConvexEdgeHighlight(makeRoundedBox(backW, L.backH, 0.040 * S, 0.016 * S, 2, L.smooth)), matWood));
    backShell.position.set(0, L.backH * 0.5, -0.032 * S);
    const rearPanel = markNamedPart(makeMesh('backrest_rear_panel', makeRecessedPanel(backW - 0.06 * S, L.backH - 0.08 * S, 0.022 * S, 0.026 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' }), matWood));
    rearPanel.position.set(0, L.backH * 0.5, -0.048 * S);
    backGrp.add(backShell, rearPanel);

    const crownRail = markNamedPart(makeMesh('backrest_crown_rail', bakeConvexEdgeHighlight(makeRoundedBox(backW + 0.018 * S, 0.056 * S, 0.096 * S, 0.020 * S, 2, 2.3)), matWood));
    crownRail.position.set(0, L.backH + 0.014 * S, -0.002 * S);
    const crownTrim = makeMesh('backrest_crown_brass', makeRoundedBox(backW - 0.04 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.5), matBrass);
    crownTrim.position.set(0, L.backH + 0.042 * S, -0.002 * S);
    backGrp.add(crownRail, crownTrim);

    // Front & Rear Seat Number Plaques mounted cleanly via mountOnBounds + mountSurfaceDecal
    const frontPlaque = markNamedPart(makeMesh('seat_number_plaque_front', bakeConvexEdgeHighlight(makeRoundedBox(0.096 * S, 0.040 * S, 0.010 * S, 0.003 * S, 1, 2.6)), matBrass));
    mountOnBounds(frontPlaque, crownRail, '+z', 0.002 * S, [0, 0, 0], backGrp);
    const frontDecal = mountSurfaceDecal('seat_number_decal_front', frontPlaque, matSeatNumber, [0.084 * S, 0.032 * S], { face: '+z', surfaceOffset: 0.003 * S, parent: backGrp });
    if (frontDecal) backGrp.add(frontDecal);

    const rearPlaque = makeMesh('seat_number_plaque_rear', bakeConvexEdgeHighlight(makeRoundedBox(0.110 * S, 0.046 * S, 0.010 * S, 0.003 * S, 1, 2.6)), matBrass);
    mountOnBounds(rearPlaque, crownRail, '-z', 0.002 * S, [0, 0, 0], backGrp);
    const rearDecal = mountSurfaceDecal('seat_number_decal_rear', rearPlaque, matSeatNumber, [0.096 * S, 0.036 * S], { face: '-z', surfaceOffset: 0.003 * S, parent: backGrp });
    if (rearDecal) backGrp.add(rearDecal);

    // Channel-Tufted Red Velvet Back Cushion
    const backCushion = markNamedPart(makeMesh('backrest_velvet_cushion', makeRoundedBox(backW - 0.012 * S, L.backH - 0.022 * S, 0.072 * S, 0.032 * S, 3, 2.2), matVelvet));
    backCushion.position.set(0, L.backH * 0.5, 0.014 * S);
    backGrp.add(backCushion);

    const bolsterW = (backW - 0.048 * S) / 3;
    for (let i = -1; i <= 1; i++) {
        const bolster = makeMesh(`backrest_channel_${i + 2}`, makeRoundedBox(bolsterW - 0.008 * S, L.backH - 0.070 * S, 0.040 * S, 0.018 * S, 2, 2.2), matVelvet);
        bolster.position.set(i * bolsterW, L.backH * 0.5, 0.036 * S);
        backGrp.add(bolster);
    }

    for (const bx of [-backW * 0.24, backW * 0.24]) {
        for (const by of [L.backH * 0.34, L.backH * 0.68]) {
            const btn = makeMesh(`back_tuft_${bx > 0 ? 'l' : 'r'}_${by > L.backH * 0.5 ? 'u' : 'd'}`, tuftGeo, matPiping);
            btn.scale.set(1.0, 1.0, 0.55);
            btn.position.set(bx, by, 0.056 * S);
            backGrp.add(btn);
        }
    }
    tuftGeo.dispose();

    // Rear Brass Corner Studs & Cast-Iron Backrest Support Brackets
    const studGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        for (const sy of [0.06 * S, L.backH - 0.06 * S]) {
            const stud = makeMesh(`rear_brass_stud_${tag}_${sy > 0.2 ? 'u' : 'd'}`, studGeo, matBrass);
            stud.position.set(sx * (backW * 0.5 - 0.024 * S), sy, -0.054 * S);
            backGrp.add(stud);
        }
        makeStrutBetween(`backrest_bracket_${tag}`, [sx * L.stanchionX, 0.49 * S, -0.15 * S], [sx * (backW * 0.5 - 0.02 * S), 0.54 * S, -0.22 * S], 0.018 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween(`backrest_stay_${tag}`, [sx * L.stanchionX, 0.36 * S, -0.14 * S], [sx * (backW * 0.5 - 0.02 * S), 0.48 * S, -0.21 * S], 0.015 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    }
    studGeo.dispose();

    // 5. Sockets & Analytical Colliders
    addSocket('seat_point', seatOff, [0, 0.062 * S, panZ - 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small', 'pickup'] });
    addSocket('top_stack', seatOff, [0, 0.062 * S, panZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([animGroup], { name: 'col_theater_seat_frame', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([seatOff], { name: 'col_theater_seat_pan', type: 'box', parentNode: seatOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}