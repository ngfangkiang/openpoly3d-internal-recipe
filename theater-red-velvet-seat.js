// Asset: theater_red_velvet_seat | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Grand auditorium flip-up red velvet seat with cast-iron standards, mahogany shell, and aisle step-light.
// Rig: hinge_mechanism (lid_pivot seat flip-up) | Align: bottom-only | PBR: cloth_fold + satin mahogany + gilt brass.

export const meta = {
    id: 'theater_red_velvet_seat',
    name: 'Theater Red Velvet Seat',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_chair', 'flip_up_seat', 'auditorium_row', 'aisle_lighting'],
    sceneTags: ['theater', 'cinema', 'opera', 'seat', 'chair', 'velvet', 'auditorium', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_gilt', options: ['crimson_gilt', 'royal_burgundy', 'opera_emerald'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatWidth: { type: 'number', group: 'proportion', default: 0.56, min: 0.50, max: 0.66, step: 0.02 },
        hasCupHolderAndAisleLight: { type: 'boolean', group: 'structure', default: true },
        foldAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Crimson Opera Seat',
            values: { colorway: 'crimson_gilt', accentColor: '', seatWidth: 0.56, hasCupHolderAndAisleLight: true, foldAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Folded Row',
            values: { colorway: 'royal_burgundy', accentColor: '', seatWidth: 0.50, hasCupHolderAndAisleLight: false, foldAmount: 0.8, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand VIP Box Seat',
            values: { colorway: 'crimson_gilt', accentColor: '', seatWidth: 0.64, hasCupHolderAndAisleLight: true, foldAmount: 0.0, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Showtime Dimmed Aisle',
            values: { colorway: 'crimson_gilt', accentColor: '#FF9E2C', seatWidth: 0.58, hasCupHolderAndAisleLight: true, foldAmount: 0.4, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Emerald Gallery Seat',
            values: { colorway: 'opera_emerald', accentColor: '#FFD56B', seatWidth: 0.60, hasCupHolderAndAisleLight: false, foldAmount: 0.2, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['velvet_stanchion_rope_post', 'vintage_theater_ticket_booth', 'ornate_stage_proscenium_sconce', 'grand_opera_program_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_gilt', 'royal_burgundy', 'opera_emerald'], 'crimson_gilt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatWidth = clamp(options.seatWidth, 0.50, 0.66, 0.56);
    const hasCupHolderAndAisleLight = options.hasCupHolderAndAisleLight !== undefined ? Boolean(options.hasCupHolderAndAisleLight) : true;
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, seatWidth, hasCupHolderAndAisleLight, foldAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_gilt: {
            velvet: '#A61C2E', velvetDeep: '#76111F', wood: '#5E2E1A',
            iron: '#2A2E36', brass: '#D4A24C', glow: '#FF9E2C'
        },
        royal_burgundy: {
            velvet: '#731932', velvetDeep: '#4E0E21', wood: '#482418',
            iron: '#24272F', brass: '#CFA052', glow: '#FFB347'
        },
        opera_emerald: {
            velvet: '#1E634D', velvetDeep: '#124234', wood: '#693B22',
            iron: '#283038', brass: '#D9AE5B', glow: '#FFD56B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_gilt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const seatW = seatWidth * S;
    const seatD = 0.45 * S;
    const seatThick = 0.112 * S;
    const seatTopY = 0.45 * S;
    const stanchionThick = 0.054 * S;
    const stanchionX = seatW * 0.5 + 0.015 * S + stanchionThick * 0.5;
    const armY = 0.635 * S;
    const armLen = 0.43 * S;
    const backW = seatW + 0.016 * S;
    const backH = 0.55 * S;
    const backThick = 0.095 * S;
    const backBotY = 0.415 * S;
    const backZ = -0.255 * S;
    const hingeY = seatTopY - seatThick * 0.52;
    const hingeZ = -0.145 * S;

    const L = strictLayout({
        S, seatW, seatD, seatThick, seatTopY,
        stanchionThick, stanchionX, armY, armLen,
        backW, backH, backThick, backBotY, backZ,
        hingeY, hingeZ,
        maxFoldRad: 82 * Math.PI / 180,
        backReclineRad: -8 * Math.PI / 180,
        rCupOuter: 0.052 * S, rCupInner: 0.041 * S,
        rPin: 0.014 * S, rTuft: 0.012 * S, rBolt: 0.011 * S,
        smooth: roleProfile.smoothness || 2.35
    });

    const matVelvet = makeMat('mat_velvet_main', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'cloth_fold', normalScale: 0.55,
        aoMode: 'warm', aoBottom: 0.72, aoTop: 1.04
    });
    const matVelvetDeep = makeMat('mat_velvet_trim', 'secondary_trim', {
        color: pal.velvetDeep, roughness: 0.84, metalness: 0.03,
        microTexture: true, microKind: 'cloth_fold', normalScale: 0.45
    });
    const matWood = makeMat('mat_mahogany_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.62, metalness: 0.04,
        microTexture: true, microKind: 'wood', normalScale: 0.35
    });
    const matIron = makeMat('mat_cast_iron', 'primary_surface', {
        color: pal.iron, roughness: 0.54, metalness: 0.46, hdrMetalness: 0.78,
        microTexture: true, microKind: 'metal', normalScale: 0.30
    });
    const matBrass = makeMat('mat_brass_gilt', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_aisle_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const seatNumDecalMat = makeCanvasDecal('decal_seat_number', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const pad = 12;
        ctx.fillStyle = '#3B2314';
        ctx.fillRect(pad, pad, w - pad * 2, h - pad * 2);
        ctx.strokeStyle = '#E6B85C';
        ctx.lineWidth = 10;
        ctx.strokeRect(pad + 8, pad + 8, w - (pad + 8) * 2, h - (pad + 8) * 2);
        ctx.fillStyle = '#F7D788';
        ctx.font = 'bold 110px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('A-12', w * 0.5, h * 0.52, w * 0.78);
    }, {
        width: 256, height: 128, roughness: 0.30, metalness: 0.45,
        transparent: true, fallbackColor: '#D4A24C'
    });

    const rowBadgeDecalMat = makeCanvasDecal('decal_row_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = Math.min(w, h) * 0.46;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fillStyle = '#361B16';
        ctx.fill();
        ctx.lineWidth = 12;
        ctx.strokeStyle = '#E5B85B';
        ctx.stroke();
        ctx.fillStyle = '#FFE49E';
        ctx.font = 'bold 42px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ROW', cx, cy - 34, r * 1.45);
        ctx.font = 'bold 92px Georgia, serif';
        ctx.fillText('A', cx, cy + 32, r * 1.35);
    }, {
        size: 256, roughness: 0.28, metalness: 0.48,
        clipCircle: true, transparent: true, fallbackColor: '#D4A24C',
        nightEmissive: glowHex, nightEmissiveIntensity: 0.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_gilt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_velvet_main) matByName.mat_velvet_main.color.set(p.velvet);
        if (matByName.mat_velvet_trim) matByName.mat_velvet_trim.color.set(p.velvetDeep);
        if (matByName.mat_mahogany_wood) matByName.mat_mahogany_wood.color.set(p.wood);
        if (matByName.mat_cast_iron) matByName.mat_cast_iron.color.set(p.iron);
        if (matByName.mat_brass_gilt) matByName.mat_brass_gilt.color.set(p.brass);
        if (matByName.mat_aisle_glow) {
            matByName.mat_aisle_glow.color.set(g);
            setDayEmissive(matByName.mat_aisle_glow, g, 0.18);
            setNightEmissive(matByName.mat_aisle_glow, g, 1.55);
        }
    });

    // --- 1. Cast-Iron Floor Stanchions, Stretchers & Sculpted Armrests ---
    const stanchionProfile = [
        [-0.22 * S, 0.025 * S],
        [0.18 * S, 0.025 * S],
        [0.14 * S, 0.12 * S],
        [0.13 * S, L.armY - 0.05 * S],
        [0.17 * S, L.armY - 0.015 * S],
        [-0.24 * S, L.armY - 0.015 * S],
        [-0.25 * S, 0.34 * S],
        [-0.20 * S, 0.12 * S]
    ];
    const stanchionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stanchionProfile, L.stanchionThick, 0.008 * S, {
        axis: 'x', cornerRadius: 0.018 * S, cornerSegments: 3, bevelSegments: 2
    }));
    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.032 * S, 0.48 * S, 0.010 * S, 2, 2.4));
    const boltGeo = makeLatheProfile([[0, 0], [L.rBolt, 0], [L.rBolt, 0.012 * S], [L.rBolt * 0.6, 0.018 * S], [0, 0.018 * S]], 8);
    const armWoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.044 * S, L.armLen, 0.016 * S, 2, 2.35));
    const armPadGeo = makeRoundedBox(0.064 * S, 0.024 * S, L.armLen * 0.78, 0.010 * S, 2, 2.2);
    const armCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.046 * S, 0.028 * S, 0.008 * S, 2, 2.4));
    const filigreeRingGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.058 * S, 0.007 * S], [0.052 * S, 0.014 * S], [0, 0.014 * S]
    ], 14);

    let leftStanchionMesh = null;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * L.stanchionX;

        const foot = markNamedPart(makeMesh(`stanchion_foot_${tag}`, footGeo, matIron));
        foot.position.set(sx, 0.016 * S, -0.02 * S);
        animGroup.add(foot);

        for (const bz of [-0.19 * S, 0.15 * S]) {
            const bolt = makeMesh(`floor_bolt_${tag}_${bz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.position.set(sx, 0.028 * S, bz);
            animGroup.add(bolt);
        }

        const stanchion = markNamedPart(makeMesh(`stanchion_body_${tag}`, stanchionGeo, matIron));
        stanchion.position.set(sx, 0, 0);
        animGroup.add(stanchion);
        if (sgn > 0) leftStanchionMesh = stanchion;

        const sidePanel = makeMesh(
            `stanchion_relief_${tag}`,
            makeRecessedPanel(0.018 * S, 0.34 * S, 0.24 * S, 0.024 * S, 0.011 * S, 0.004 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matIron
        );
        sidePanel.position.set(sx + sgn * (L.stanchionThick * 0.5 + 0.003 * S), 0.34 * S, -0.04 * S);
        animGroup.add(sidePanel);

        const medallion = makeMesh(`stanchion_medallion_${tag}`, filigreeRingGeo, matBrass);
        medallion.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        medallion.position.set(sx + sgn * (L.stanchionThick * 0.5 + 0.006 * S), 0.38 * S, -0.04 * S);
        animGroup.add(medallion);

        const armWood = markNamedPart(makeMesh(`armrest_wood_${tag}`, armWoodGeo, matWood));
        armWood.position.set(sx, L.armY, -0.02 * S);
        const armPad = makeMesh(`armrest_pad_${tag}`, armPadGeo, matVelvet);
        armPad.position.set(sx, L.armY + 0.024 * S, -0.025 * S);
        const armCap = makeMesh(`armrest_ferrule_${tag}`, armCapGeo, matBrass);
        armCap.position.set(sx, L.armY, -0.02 * S + L.armLen * 0.5 - 0.010 * S);
        animGroup.add(armWood, armPad, armCap);
    }
    stanchionGeo.dispose(); footGeo.dispose(); boltGeo.dispose();
    armWoodGeo.dispose(); armPadGeo.dispose(); armCapGeo.dispose(); filigreeRingGeo.dispose();

    const stretcherSpan = L.stanchionX * 2 - L.stanchionThick * 0.5;
    const frontStretcher = markNamedPart(makeMesh('under_seat_stretcher', makeRoundedBox(stretcherSpan, 0.042 * S, 0.048 * S, 0.008 * S, 2, 2.4), matIron));
    frontStretcher.position.set(0, 0.24 * S, -0.04 * S);
    const rearStretcher = makeMesh('rear_cross_bar', makeRoundedBox(stretcherSpan, 0.048 * S, 0.048 * S, 0.008 * S, 2, 2.4), matIron);
    rearStretcher.position.set(0, 0.28 * S, -0.185 * S);
    animGroup.add(frontStretcher, rearStretcher);

    // --- 2. Articulated Flip-Up Red Velvet Seat Pan (Zeroed lid_pivot -> Offset Sink) ---
    const seatPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
        role: 'seat_flip_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-82, 0] },
        defaultOpenRatio: foldAmount
    }));
    const seatOff = makeOffsetGroup(seatPivot, 'seat_flip_offset', {
        rot: [-foldAmount * L.maxFoldRad, 0, 0]
    });

    const collarGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.016 * S], [0.018 * S, 0.022 * S], [0, 0.022 * S]], 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `hinge_pin_${tag}`,
            [sgn * (L.stanchionX - 0.008 * S), L.hingeY, L.hingeZ],
            [sgn * (L.seatW * 0.5 - 0.025 * S), L.hingeY, L.hingeZ],
            L.rPin, matBrass, { parent: animGroup, embed: 0.012 * S }
        );
        const collar = makeMesh(`hinge_collar_${tag}`, collarGeo, matBrass);
        collar.rotation.z = sgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        collar.position.set(sgn * (L.stanchionX - L.stanchionThick * 0.5 + 0.004 * S), L.hingeY, L.hingeZ);
        animGroup.add(collar);
    }
    collarGeo.dispose();

    const seatPanWood = markNamedPart(makeMesh(
        'seat_wood_pan',
        bakeConvexEdgeHighlight(makeRoundedBox(L.seatW, L.seatThick * 0.34, L.seatD, 0.016 * S, { segments: 2, smoothness: 2.35, taper: 0.96, taperAnchor: 'top' })),
        matWood
    ));
    seatPanWood.position.set(0, -L.seatThick * 0.30, L.seatD * 0.46);
    seatOff.add(seatPanWood);

    const seatCushion = markNamedPart(makeMesh(
        'seat_velvet_cushion',
        makeRoundedBox(L.seatW - 0.008 * S, L.seatThick * 0.78, L.seatD - 0.006 * S, 0.038 * S, 3, 2.2),
        matVelvet
    ));
    seatCushion.position.set(0, L.seatThick * 0.13, L.seatD * 0.46);
    seatOff.add(seatCushion);

    const seatBolsterPts = [
        [-L.seatW * 0.45, L.seatThick * 0.16, L.seatD * 0.89],
        [-L.seatW * 0.22, L.seatThick * 0.19, L.seatD * 0.92],
        [0, L.seatThick * 0.20, L.seatD * 0.93],
        [L.seatW * 0.22, L.seatThick * 0.19, L.seatD * 0.92],
        [L.seatW * 0.45, L.seatThick * 0.16, L.seatD * 0.89]
    ];
    const seatBolster = makeMesh('seat_front_bolster', makeTaperedTube(seatBolsterPts, 0.036 * S, 12, 10, { capEnds: true }), matVelvet);
    seatOff.add(seatBolster);

    const seatPiping = makeMesh('seat_piping_trim', makeRoundedBox(L.seatW + 0.004 * S, 0.014 * S, L.seatD + 0.004 * S, 0.007 * S, 2, 2.5), matBrass);
    seatPiping.position.set(0, -L.seatThick * 0.14, L.seatD * 0.46);
    seatOff.add(seatPiping);

    const tuftGeo = makeLatheProfile([[0, 0], [L.rTuft, 0.002 * S], [L.rTuft * 0.85, 0.009 * S], [0, 0.012 * S]], 10);
    for (const [idx, tx] of [-L.seatW * 0.24, 0, L.seatW * 0.24].entries()) {
        const tuft = makeMesh(`seat_tuft_${idx}`, tuftGeo, matVelvetDeep);
        tuft.position.set(tx, L.seatThick * 0.48, L.seatD * 0.46);
        seatOff.add(tuft);
    }

    // --- 3. Contoured Tall Red Velvet Backrest & Detailed Back-3/4 Shell ---
    const backGroup = makeGroup('backrest_assembly');
    backGroup.position.set(0, L.backBotY, L.backZ);
    backGroup.rotation.set(L.backReclineRad, 0, 0);
    animGroup.add(backGroup);

    const backShell = markNamedPart(makeMesh(
        'backrest_wood_shell',
        bakeConvexEdgeHighlight(makeRoundedBox(L.backW, L.backH, L.backThick * 0.48, 0.022 * S, 3, 2.35)),
        matWood
    ));
    backShell.position.set(0, L.backH * 0.5, -L.backThick * 0.24);
    backGroup.add(backShell);

    const backRearPanel = markNamedPart(makeMesh(
        'backrest_rear_panel',
        makeRecessedPanel(L.backW - 0.07 * S, L.backH - 0.11 * S, 0.022 * S, 0.028 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' }),
        matWood
    ));
    backRearPanel.position.set(0, L.backH * 0.48, -L.backThick * 0.48 - 0.004 * S);
    backGroup.add(backRearPanel);

    const plaqueFrame = markNamedPart(makeMesh(
        'seat_num_plaque_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.056 * S, 0.012 * S, 0.004 * S, 2, 2.5)),
        matBrass
    ));
    mountOnBounds(plaqueFrame, backRearPanel, '-z', -0.002 * S, [0, L.backH * 0.24, 0], backGroup);
    mountSurfaceDecal('seat_num_decal', plaqueFrame, seatNumDecalMat, [0.102 * S, 0.048 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: backGroup
    });

    const backCushion = markNamedPart(makeMesh(
        'backrest_velvet_cushion',
        makeRoundedBox(L.backW - 0.036 * S, L.backH - 0.038 * S, L.backThick * 0.74, 0.038 * S, 3, 2.2),
        matVelvet
    ));
    backCushion.position.set(0, L.backH * 0.5, L.backThick * 0.16);
    backGroup.add(backCushion);

    const bolsterGeo = makeRoundedBox(0.068 * S, L.backH * 0.78, 0.064 * S, 0.026 * S, 2, 2.2);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bolster = makeMesh(`backrest_bolster_${tag}`, bolsterGeo, matVelvet);
        bolster.position.set(sgn * (L.backW * 0.5 - 0.048 * S), L.backH * 0.48, L.backThick * 0.30);
        backGroup.add(bolster);
    }
    bolsterGeo.dispose();

    const crownPts = [
        [-L.backW * 0.47, L.backH - 0.015 * S, -0.005 * S],
        [-L.backW * 0.24, L.backH + 0.028 * S, -0.005 * S],
        [0, L.backH + 0.044 * S, -0.005 * S],
        [L.backW * 0.24, L.backH + 0.028 * S, -0.005 * S],
        [L.backW * 0.47, L.backH - 0.015 * S, -0.005 * S]
    ];
    const crownArch = markNamedPart(makeMesh('backrest_crown_arch', makeTaperedTube(crownPts, 0.028 * S, 14, 10, { capEnds: true }), matWood));
    const crestMedallion = makeMesh('backrest_crest_medallion', bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.042 * S, 0.034 * S, 0.012 * S, 2, 2.4)), matBrass);
    crestMedallion.position.set(0, L.backH + 0.044 * S, 0.008 * S);
    backGroup.add(crownArch, crestMedallion);

    const backTuftCoords = [
        [-L.backW * 0.20, L.backH * 0.66],
        [L.backW * 0.20, L.backH * 0.66],
        [0, L.backH * 0.50],
        [-L.backW * 0.20, L.backH * 0.34],
        [L.backW * 0.20, L.backH * 0.34]
    ];
    for (const [idx, [bx, by]] of backTuftCoords.entries()) {
        const bTuft = makeMesh(`back_tuft_${idx}`, tuftGeo, matVelvetDeep);
        bTuft.rotation.x = Math.PI * 0.5;
        bTuft.position.set(bx, by, L.backThick * 0.49);
        backGroup.add(bTuft);
    }
    tuftGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `back_bracket_${tag}`,
            [sgn * L.stanchionX, 0.52 * S, -0.22 * S],
            [sgn * (L.backW * 0.5 - 0.025 * S), 0.54 * S, L.backZ - 0.01 * S],
            0.018 * S, matIron, { parent: animGroup, embed: 0.018 * S }
        );
    }

    // --- 4. Conditional Structure: Right Brass Cup Holder & Left Aisle Step-Light + Row Badge ---
    const cupX = -L.stanchionX;
    const cupY = L.armY - 0.012 * S;
    const cupZ = -0.02 * S + L.armLen * 0.5 + 0.042 * S;
    if (hasCupHolderAndAisleLight) {
        const cupBracket = makeMesh('cup_holder_bracket', makeRoundedBox(0.046 * S, 0.024 * S, 0.068 * S, 0.006 * S, 2, 2.4), matBrass);
        cupBracket.position.set(cupX, cupY, cupZ - 0.046 * S);
        const cupWellGeo = makeLatheProfile([
            [0, -0.072 * S], [L.rCupInner, -0.072 * S], [L.rCupOuter * 0.94, 0], [0, 0]
        ], 14);
        const cupWell = markNamedPart(makeMesh('cup_holder_well', cupWellGeo, matIron));
        cupWell.position.set(cupX, cupY + 0.008 * S, cupZ);
        const cupRimGeo = makeLatheProfile([
            [L.rCupInner * 0.92, -0.008 * S], [L.rCupOuter, -0.008 * S], [L.rCupOuter, 0.012 * S], [L.rCupInner * 0.92, 0.012 * S], [L.rCupInner * 0.92, -0.008 * S]
        ], 14);
        const cupRim = makeMesh('cup_holder_rim', cupRimGeo, matBrass);
        cupRim.position.set(cupX, cupY + 0.008 * S, cupZ);
        animGroup.add(cupBracket, cupWell, cupRim);
        cupWellGeo.dispose(); cupRimGeo.dispose();

        const lx = L.stanchionX + L.stanchionThick * 0.5;
        const aisleLampBox = markNamedPart(makeMesh('aisle_light_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.095 * S, 0.088 * S, 0.008 * S, 2, 2.4)), matBrass));
        aisleLampBox.position.set(lx + 0.012 * S, 0.14 * S, 0.04 * S);
        const aisleLens = makeMesh('aisle_light_lens', makeRoundedBox(0.014 * S, 0.062 * S, 0.058 * S, 0.004 * S, 1, 2.5), matGlow, false);
        aisleLens.position.set(lx + 0.025 * S, 0.14 * S, 0.04 * S);
        animGroup.add(aisleLampBox, aisleLens);

        const rowPlaqueGeo = makeLatheProfile([[0, 0], [0.056 * S, 0], [0.056 * S, 0.012 * S], [0.050 * S, 0.016 * S], [0, 0.016 * S]], 16);
        const rowPlaque = markNamedPart(makeMesh('row_plaque_frame', rowPlaqueGeo, matBrass));
        rowPlaque.rotation.z = -Math.PI * 0.5;
        if (leftStanchionMesh) {
            mountOnBounds(rowPlaque, leftStanchionMesh, '+x', 0.002 * S, [0, 0.19 * S, -0.04 * S], animGroup);
        } else {
            rowPlaque.position.set(lx + 0.014 * S, 0.51 * S, -0.04 * S);
            animGroup.add(rowPlaque);
        }
        mountSurfaceDecal('row_plaque_decal', rowPlaque, rowBadgeDecalMat, [0.094 * S, 0.094 * S], {
            face: '+x', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });
        rowPlaqueGeo.dispose();
    }

    // --- 5. Sockets & Analytical Colliders ---
    addSocket('seat_point', animGroup, [0, L.seatTopY, 0.05 * S], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small', 'pickup']
    });
    addSocket('top_stack', seatOff, [0, L.seatThick * 0.52, L.seatD * 0.46], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    if (hasCupHolderAndAisleLight) {
        addSocket('cup_slot', animGroup, [cupX, cupY + 0.012 * S, cupZ], [0, 0, 0], {
            accepts: ['prop_small', 'pickup']
        });
    }

    addAutoCollider([frontStretcher, rearStretcher, seatPanWood, seatCushion], {
        name: 'col_seat_base', type: 'box', parentNode: animGroup, layer: 'prop'
    });
    addAutoCollider([backShell, backCushion], {
        name: 'col_seat_backrest', type: 'box', parentNode: backGroup, layer: 'prop'
    });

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