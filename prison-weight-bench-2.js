// Asset: prison_weight_bench | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Industrial bolted prison-yard barbell weight bench with incline backrest, sliding collar tray & tiered cast-iron plates.
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism | Pivot: bottom-center (bottom-only)

export const meta = {
    id: 'prison_weight_bench',
    name: 'Prison Weight Bench',
    pack: 'gym_fitness',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['gym_bench', 'barbell_rack', 'incline_backrest', 'openable_drawer'],
    sceneTags: ['prison', 'yard', 'gym', 'weight_bench', 'barbell', 'industrial', 'fitness', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'yard_iron', options: ['yard_iron', 'cellblock_rust', 'warden_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plateTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasSpotterBars: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Yard Iron Bench', values: { colorway: 'yard_iron', accentColor: '', plateTier: 2, hasSpotterBars: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stripped Cellblock Bench', values: { colorway: 'warden_slate', accentColor: '', plateTier: 1, hasSpotterBars: false, openAmount: 0.0, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Max-Load Incline Rig', values: { colorway: 'cellblock_rust', accentColor: '', plateTier: 3, hasSpotterBars: true, openAmount: 0.6, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Yard Floodlight Shift', values: { colorway: 'yard_iron', accentColor: '#FF9E2C', plateTier: 3, hasSpotterBars: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Steep Incline Press', values: { colorway: 'cellblock_rust', accentColor: '#00E5FF', plateTier: 2, hasSpotterBars: false, openAmount: 1.0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['prison_pullup_cage', 'heavy_dumbbell_rack', 'yard_chainlink_locker', 'industrial_chalk_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['yard_iron', 'cellblock_rust', 'warden_slate'], 'yard_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plateTier = clampInt(options.plateTier, 1, 3, 2);
    const hasSpotterBars = options.hasSpotterBars !== undefined ? Boolean(options.hasSpotterBars) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, plateTier, hasSpotterBars, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        yard_iron: { frame: '#4A525C', iron: '#2F343B', chrome: '#B8C4D0', pad: '#3C322C', rubber: '#23262B', accent: '#D96B27', tape: '#969CA4', glow: '#FF9E2C' },
        cellblock_rust: { frame: '#5B493E', iron: '#38302C', chrome: '#ADB8C2', pad: '#4A2B26', rubber: '#262424', accent: '#C93B4B', tape: '#A69886', glow: '#FF7A2F' },
        warden_slate: { frame: '#3B4856', iron: '#28303A', chrome: '#C4D0DC', pad: '#2A343E', rubber: '#1F2329', accent: '#D4A24C', tape: '#8C96A0', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.yard_iron;
    const glowHex = resolveHex(accentColor, pal.glow);
    const accentHex = resolveHex(accentColor, pal.accent);

    const L = strictLayout({
        S,
        plateTier,
        hasSpotterBars,
        benchTopY: 0.45 * S,
        padThick: 0.072 * S,
        panThick: 0.018 * S,
        padW: 0.31 * S,
        seatLen: 0.36 * S,
        backLen: 0.74 * S,
        hingeZ: 0.14 * S,
        frontZ: 0.64 * S,
        rearZ: -0.60 * S,
        rackW: 1.04 * S,
        rackHalfX: 0.52 * S,
        rackH: 1.18 * S,
        postW: 0.072 * S,
        postD: 0.078 * S,
        barY: 1.04 * S,
        barZ: -0.51 * S,
        barHalfLen: 0.94 * S,
        rBar: 0.016 * S,
        rSleeve: 0.028 * S,
        rCollar: 0.038 * S,
        drawerW: 0.28 * S,
        drawerH: 0.082 * S,
        drawerD: 0.30 * S,
        drawerStroke: 0.24 * S,
        maxInclineRad: (40 * Math.PI) / 180
    });

    const smoothVal = roleProfile.smoothness || 2.52;
    const matFrame = makeMat('mat_steel_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.82,
        microKind: 'metal', weathering: 'subtle'
    });
    const matIron = makeMat('mat_iron_plates', 'secondary_trim', {
        color: pal.iron, roughness: 0.74, metalness: 0.42, hdrMetalness: 0.72,
        microKind: 'stone', weathering: 'subtle'
    });
    const matChrome = makeMat('mat_chrome_bar', 'metal_hardware', {
        color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
        microKind: 'knurled_grip'
    });
    const matPad = makeMat('mat_vinyl_pad', 'cloth_accent', {
        color: pal.pad, roughness: 0.76, metalness: 0.02, microKind: 'leather', weathering: 'subtle'
    });
    const matRubber = makeMat('mat_rubber_grip', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matAccent = makeMat('mat_hazard_accent', 'cloth_accent', {
        color: accentHex, roughness: 0.48, metalness: 0.08
    });
    const matTape = makeMat('mat_duct_tape', 'cloth_accent', {
        color: pal.tape, roughness: 0.62, metalness: 0.14, microKind: 'cloth_fold'
    });
    const matChalk = makeMat('mat_gym_chalk', 'stone_mineral', {
        color: '#EAECEF', roughness: 0.92, metalness: 0.0
    });
    const matGlow = makeMat('mat_beacon_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_stencil_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#2B3138';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D96B27';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#D96B27';
        ctx.fillRect(24, 24, w - 48, 34);
        ctx.fillStyle = '#1D2126';
        ctx.font = 'bold 24px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PENITENTIARY REC YARD', w * 0.5, 41, w - 64);
        ctx.fillStyle = '#E6E9ED';
        ctx.font = 'bold 54px monospace';
        ctx.fillText('YARD-04 // BLK-B', w * 0.5, h * 0.54, w - 56);
        ctx.fillStyle = '#A9B2BC';
        ctx.font = 'bold 22px monospace';
        ctx.fillText('BOLTED FRAME - MAX 300 KG', w * 0.5, h * 0.82, w - 64);
    }, { width: 512, height: 256, roughness: 0.54, metalness: 0.25, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.yard_iron;
        const g = rHex(applied.accentColor, p.glow);
        const a = rHex(applied.accentColor, p.accent);
        if (matByName.mat_steel_frame) matByName.mat_steel_frame.color.set(p.frame);
        if (matByName.mat_iron_plates) matByName.mat_iron_plates.color.set(p.iron);
        if (matByName.mat_chrome_bar) matByName.mat_chrome_bar.color.set(p.chrome);
        if (matByName.mat_vinyl_pad) matByName.mat_vinyl_pad.color.set(p.pad);
        if (matByName.mat_rubber_grip) matByName.mat_rubber_grip.color.set(p.rubber);
        if (matByName.mat_hazard_accent) matByName.mat_hazard_accent.color.set(a);
        if (matByName.mat_duct_tape) matByName.mat_duct_tape.color.set(p.tape);
        if (matByName.mat_beacon_glow) {
            matByName.mat_beacon_glow.color.set(g);
            setDayEmissive(matByName.mat_beacon_glow, g, 0.18);
            setNightEmissive(matByName.mat_beacon_glow, g, 1.55);
        }
    });

    // ---- 1. Primary Structure: Bolted Yard Base, Spine & Uprights ----
    const baseGroup = makeGroup('bench_base_assembly');
    animGroup.add(baseGroup);

    const rearCrossBase = markNamedPart(makeMesh('bench_base_rear', bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.20 * S, 0.056 * S, 0.088 * S, 0.012 * S, 2, smoothVal)), matFrame));
    rearCrossBase.position.set(0, 0.036 * S, L.rearZ);
    const frontCrossBase = markNamedPart(makeMesh('bench_base_front', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.056 * S, 0.086 * S, 0.012 * S, 2, smoothVal)), matFrame));
    frontCrossBase.position.set(0, 0.036 * S, L.frontZ);
    const mainSpine = markNamedPart(makeMesh('bench_main_spine', bakeConvexEdgeHighlight(makeRoundedBox(0.084 * S, 0.072 * S, (L.frontZ - L.rearZ) + 0.02 * S, 0.013 * S, 2, smoothVal)), matFrame));
    mainSpine.position.set(0, 0.068 * S, (L.frontZ + L.rearZ) * 0.5);
    baseGroup.add(rearCrossBase, frontCrossBase, mainSpine);

    const anchorPadGeo = makeRoundedBox(0.14 * S, 0.016 * S, 0.14 * S, 0.005 * S, 1, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.014 * S], [0.010 * S, 0.022 * S], [0, 0.022 * S]], 6);
    const anchorCoords = [
        [-L.rackHalfX - 0.02 * S, L.rearZ, 'rl'],
        [L.rackHalfX + 0.02 * S, L.rearZ, 'rr'],
        [-0.24 * S, L.frontZ, 'fl'],
        [0.24 * S, L.frontZ, 'fr']
    ];
    for (const [ax, az, tag] of anchorCoords) {
        const pad = makeMesh(`anchor_plate_${tag}`, anchorPadGeo, matIron);
        pad.position.set(ax, 0.008 * S, az);
        baseGroup.add(pad);
        for (const bx of [-0.042 * S, 0.042 * S]) {
            const bolt = makeMesh(`anchor_bolt_${tag}_${bx > 0 ? 'a' : 'b'}`, boltGeo, matChrome);
            bolt.position.set(ax + bx, 0.014 * S, az + (tag.startsWith('f') ? 0.045 * S : -0.045 * S));
            baseGroup.add(bolt);
        }
    }
    anchorPadGeo.dispose();

    const cradleY = L.benchTopY - L.padThick - L.panThick - 0.022 * S;
    const frontPost = markNamedPart(makeMesh('bench_front_post', bakeConvexEdgeHighlight(makeRoundedBox(0.074 * S, cradleY - 0.04 * S, 0.074 * S, 0.012 * S, 2, smoothVal)), matFrame));
    frontPost.position.set(0, (cradleY + 0.04 * S) * 0.5, L.frontZ - 0.08 * S);
    const midPost = markNamedPart(makeMesh('bench_mid_post', bakeConvexEdgeHighlight(makeRoundedBox(0.074 * S, cradleY - 0.04 * S, 0.074 * S, 0.012 * S, 2, smoothVal)), matFrame));
    midPost.position.set(0, (cradleY + 0.04 * S) * 0.5, L.hingeZ - 0.02 * S);
    baseGroup.add(frontPost, midPost);

    makeStrutBetween('bench_front_gusset', [0, 0.09 * S, L.frontZ - 0.24 * S], [0, cradleY - 0.04 * S, L.frontZ - 0.09 * S], 0.020 * S, matFrame, { parent: baseGroup, embed: 0.016 * S });
    makeStrutBetween('bench_mid_gusset', [0, 0.09 * S, L.hingeZ - 0.24 * S], [0, cradleY - 0.04 * S, L.hingeZ - 0.03 * S], 0.020 * S, matFrame, { parent: baseGroup, embed: 0.016 * S });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rail = makeMesh(`bench_cradle_rail_${tag}`, makeRoundedBox(0.036 * S, 0.044 * S, 0.44 * S, 0.008 * S, 1, 2.5), matFrame);
        rail.position.set(sgn * 0.095 * S, cradleY, 0.34 * S);
        baseGroup.add(rail);
    }

    const frontTrimPlate = makeMesh('bench_front_badge_plate', makeRoundedBox(0.22 * S, 0.065 * S, 0.016 * S, 0.004 * S, 1, 2.5), matAccent);
    frontTrimPlate.position.set(0, cradleY - 0.02 * S, L.frontZ - 0.038 * S);
    baseGroup.add(frontTrimPlate);

    // ---- 2. Rear Barbell Rack Uprights, J-Hooks & Back-View Panel ----
    const rackGroup = makeGroup('barbell_rack_assembly');
    animGroup.add(rackGroup);

    const jHookPts = [
        [0, 0], [0.095 * S, 0], [0.105 * S, 0.022 * S], [0.105 * S, 0.072 * S],
        [0.082 * S, 0.072 * S], [0.082 * S, 0.030 * S], [0.028 * S, 0.030 * S],
        [0.028 * S, 0.135 * S], [0, 0.135 * S]
    ];
    const jHookGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(jHookPts, 0.064 * S, 0.005 * S, { axis: 'x', bevelSegments: 2 }));
    const endCapGeo = makeRoundedBox(L.postW + 0.008 * S, 0.026 * S, L.postD + 0.008 * S, 0.006 * S, 1, 2.5);
    const pegGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, 0.018 * S], [0.019 * S, 0.020 * S], [0.019 * S, 0.20 * S], [0.022 * S, 0.21 * S], [0, 0.21 * S]], 12);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ux = sgn * L.rackHalfX;
        const post = markNamedPart(makeMesh(`rack_upright_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.rackH, L.postD, 0.012 * S, 2, smoothVal)), matFrame));
        post.position.set(ux, L.rackH * 0.5 + 0.02 * S, L.rearZ);
        const cap = makeMesh(`rack_cap_${tag}`, endCapGeo, matRubber);
        cap.position.set(ux, L.rackH + 0.030 * S, L.rearZ);
        rackGroup.add(post, cap);

        makeStrutBetween(`rack_gusset_fwd_${tag}`, [ux, 0.055 * S, L.rearZ + 0.22 * S], [ux, 0.42 * S, L.rearZ + 0.01 * S], 0.022 * S, matFrame, { parent: rackGroup, embed: 0.018 * S });
        const fwdFoot = makeMesh(`rack_foot_ext_${tag}`, makeRoundedBox(0.068 * S, 0.048 * S, 0.26 * S, 0.010 * S, 2, smoothVal), matFrame);
        fwdFoot.position.set(ux, 0.034 * S, L.rearZ + 0.13 * S);
        rackGroup.add(fwdFoot);

        const jHook = markNamedPart(makeMesh(`rack_jhook_${tag}`, jHookGeo, matIron));
        jHook.position.set(ux, L.barY - 0.044 * S, L.rearZ + L.postD * 0.5 - 0.006 * S);
        const jLiner = makeMesh(`rack_jhook_liner_${tag}`, makeRoundedBox(0.058 * S, 0.012 * S, 0.054 * S, 0.003 * S, 1, 2.4), matRubber);
        jLiner.position.set(ux, L.barY - 0.014 * S, L.barZ);
        rackGroup.add(jHook, jLiner);

        for (let hi = 0; hi < 4; hi++) {
            const pin = makeMesh(`rack_adjust_pin_${tag}_${hi}`, boltGeo, matChrome);
            pin.rotation.z = sgn * Math.PI * 0.5;
            pin.position.set(ux + sgn * (L.postW * 0.5 - 0.004 * S), 0.54 * S + hi * 0.12 * S, L.rearZ);
            rackGroup.add(pin);
        }

        const peg = makeMesh(`rack_storage_peg_${tag}`, pegGeo, matChrome);
        peg.position.set(ux + sgn * (L.postW * 0.46), 0.30 * S, L.rearZ);
        peg.rotation.z = -sgn * (Math.PI * 0.5 - 0.14);
        rackGroup.add(peg);
    }
    jHookGeo.dispose();
    endCapGeo.dispose();
    pegGeo.dispose();
    boltGeo.dispose();

    const rearUpperBar = markNamedPart(makeMesh('rack_rear_crossbar', bakeConvexEdgeHighlight(makeRoundedBox(L.rackW - 0.04 * S, 0.062 * S, 0.058 * S, 0.010 * S, 2, smoothVal)), matFrame));
    rearUpperBar.position.set(0, 0.68 * S, L.rearZ);
    const rearStiffPanel = markNamedPart(makeMesh('rack_rear_stencil_panel', makeRecessedPanel(L.rackW - 0.10 * S, 0.25 * S, 0.036 * S, 0.022 * S, 0.014 * S, 0.005 * S), matIron));
    rearStiffPanel.rotation.y = Math.PI;
    rearStiffPanel.position.set(0, 0.42 * S, L.rearZ);
    rackGroup.add(rearUpperBar, rearStiffPanel);

    mountSurfaceDecal('yard_stencil_decal', rearStiffPanel, matStencil, [0.46 * S, 0.18 * S], {
        face: '-z', surfaceOffset: 0.0045, insideRecess: true, recessDepth: 0.014 * S
    });

    const rearBeaconBar = makeMesh('rack_rear_beacon', makeRoundedBox(0.24 * S, 0.018 * S, 0.014 * S, 0.004 * S, 1, 2.4), matGlow, false);
    rearBeaconBar.position.set(0, 0.68 * S, L.rearZ - 0.032 * S);
    rackGroup.add(rearBeaconBar);

    // ---- 3. Ergonomic Seat Pad & Articulated Incline Backrest (lever_pivot) ----
    const seatPan = makeMesh('bench_seat_pan', makeRoundedBox(L.padW - 0.012 * S, L.panThick, L.seatLen - 0.012 * S, 0.005 * S, 1, 2.5), matIron);
    seatPan.position.set(0, L.benchTopY - L.padThick - L.panThick * 0.5, L.hingeZ + L.seatLen * 0.5 + 0.03 * S);
    const seatPad = markNamedPart(makeMesh('bench_seat_pad', makeRoundedBox(L.padW, L.padThick, L.seatLen, 0.024 * S, 3, 2.25), matPad));
    seatPad.position.set(0, L.benchTopY - L.padThick * 0.5, L.hingeZ + L.seatLen * 0.5 + 0.03 * S);
    animGroup.add(seatPan, seatPad);

    const hingeAxleGeo = makeLatheProfile([[0, -0.14 * S], [0.016 * S, -0.14 * S], [0.016 * S, 0.14 * S], [0, 0.14 * S]], 10);
    const hingeAxle = makeMesh('backrest_hinge_axle', hingeAxleGeo, matChrome);
    hingeAxle.rotation.z = Math.PI * 0.5;
    hingeAxle.position.set(0, L.benchTopY - L.padThick - L.panThick, L.hingeZ);
    animGroup.add(hingeAxle);
    hingeAxleGeo.dispose();

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.benchTopY - L.padThick - L.panThick, L.hingeZ], {
        role: 'incline_backrest', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [0, 42] }, defaultOpenRatio: openAmount
    }));
    const backrestOff = makeOffsetGroup(leverPivot, 'backrest_incline_offset', { rot: [openAmount * L.maxInclineRad, 0, 0] });

    const backPan = markNamedPart(makeMesh('backrest_steel_pan', bakeConvexEdgeHighlight(makeRoundedBox(L.padW - 0.014 * S, L.panThick, L.backLen - 0.012 * S, 0.005 * S, 1, 2.5)), matIron));
    backPan.position.set(0, L.panThick * 0.5, -L.backLen * 0.5 - 0.01 * S);
    const backPad = markNamedPart(makeMesh('backrest_vinyl_pad', makeRoundedBox(L.padW, L.padThick, L.backLen, 0.024 * S, 3, 2.25), matPad));
    backPad.position.set(0, L.panThick + L.padThick * 0.5, -L.backLen * 0.5 - 0.01 * S);
    const headBolster = makeMesh('backrest_head_bolster', makeRoundedBox(L.padW * 0.86, 0.026 * S, 0.14 * S, 0.010 * S, 2, 2.2), matAccent);
    headBolster.position.set(0, L.panThick + L.padThick + 0.004 * S, -L.backLen + 0.09 * S);
    const tapePatch = makeMesh('backrest_duct_tape_patch', makeRoundedBox(0.095 * S, 0.008 * S, 0.11 * S, 0.003 * S, 1, 2.3), matTape);
    tapePatch.position.set(0.085 * S, L.panThick + L.padThick + 0.003 * S, -0.28 * S);
    tapePatch.rotation.y = 0.22;
    const inclinePropRail = makeMesh('backrest_incline_strut', makeRoundedBox(0.044 * S, 0.036 * S, 0.44 * S, 0.008 * S, 1, 2.5), matFrame);
    inclinePropRail.position.set(0, -0.020 * S, -0.34 * S);
    backrestOff.add(backPan, backPad, headBolster, tapePatch, inclinePropRail);

    // ---- 4. Under-Seat Sliding Collar & Chalk Tray (prismatic_slide) ----
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_collar_pivot', animGroup, [0, 0.22 * S, 0.46 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_collar_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const trayBox = markNamedPart(makeMesh('collar_tray_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.016 * S, L.drawerH * 0.74, 0.004 * S, { upAxis: '+y' }), matIron));
    trayBox.position.set(0, 0, -L.drawerD * 0.5);
    const trayFront = makeMesh('collar_tray_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH + 0.008 * S, 0.018 * S, 0.005 * S, 2, 2.5)), matFrame);
    trayFront.position.set(0, 0, 0.006 * S);
    const trayPull = makeMesh('collar_tray_pull', makeRoundedBox(0.11 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.5), matChrome);
    trayPull.position.set(0, 0, 0.024 * S);
    const chalkBlock = makeMesh('tray_chalk_block', makeRoundedBox(0.075 * S, 0.042 * S, 0.075 * S, 0.006 * S, 1, 2.4), matChalk);
    chalkBlock.position.set(-0.05 * S, -0.008 * S, -0.14 * S);
    chalkBlock.rotation.y = 0.28;
    const spareCollarGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.026 * S], [0.018 * S, 0.026 * S], [0.018 * S, 0.006 * S], [0, 0.006 * S]], 12);
    const spareCollar = makeMesh('tray_spare_collar', spareCollarGeo, matChrome);
    spareCollar.position.set(0.06 * S, -0.026 * S, -0.15 * S);
    drawerOff.add(trayBox, trayFront, trayPull, chalkBlock, spareCollar);
    spareCollarGeo.dispose();

    // ---- 5. Olympic Barbell & Tiered Cast-Iron Weight Plates ----
    const barbellGroup = makeGroup('barbell_assembly');
    barbellGroup.position.set(0, L.barY, L.barZ);
    animGroup.add(barbellGroup);

    const barGeo = makeLatheProfile([
        [0, -L.barHalfLen],
        [L.rSleeve, -L.barHalfLen],
        [L.rSleeve, -0.64 * S],
        [L.rCollar, -0.635 * S],
        [L.rCollar, -0.605 * S],
        [L.rBar, -0.60 * S],
        [L.rBar, 0.60 * S],
        [L.rCollar, 0.605 * S],
        [L.rCollar, 0.635 * S],
        [L.rSleeve, 0.64 * S],
        [L.rSleeve, L.barHalfLen],
        [0, L.barHalfLen]
    ], 14);
    const barMesh = markNamedPart(makeMesh('barbell_shaft', barGeo, matChrome));
    barMesh.rotation.z = -Math.PI * 0.5;
    barbellGroup.add(barMesh);
    barGeo.dispose();

    const gripRingGeo = makeLatheProfile([[0, -0.09 * S], [L.rBar + 0.003 * S, -0.09 * S], [L.rBar + 0.003 * S, 0.09 * S], [0, 0.09 * S]], 12);
    for (const sgn of [-1, 1]) {
        const gripBand = makeMesh(`barbell_grip_${sgn > 0 ? 'l' : 'r'}`, gripRingGeo, matRubber);
        gripBand.rotation.z = -Math.PI * 0.5;
        gripBand.position.set(sgn * 0.34 * S, 0, 0);
        barbellGroup.add(gripBand);
    }
    gripRingGeo.dispose();

    const makePlateGeo = (rPlate, thick) => {
        const halfT = thick * 0.5;
        const rRim = rPlate * 0.80;
        const rHub = L.rSleeve + 0.022 * S;
        return makeLatheProfile([
            [0, -halfT],
            [rHub, -halfT],
            [rHub + 0.006 * S, -halfT * 0.58],
            [rRim, -halfT * 0.58],
            [rRim + 0.008 * S, -halfT],
            [rPlate - 0.006 * S, -halfT],
            [rPlate, -halfT * 0.72],
            [rPlate, halfT * 0.72],
            [rPlate - 0.006 * S, halfT],
            [rRim + 0.008 * S, halfT],
            [rRim, halfT * 0.58],
            [rHub + 0.006 * S, halfT * 0.58],
            [rHub, halfT],
            [0, halfT]
        ], 18);
    };

    const plateSpecs = [
        { rPlate: 0.215 * S, thick: 0.044 * S },
        { rPlate: 0.178 * S, thick: 0.038 * S },
        { rPlate: 0.145 * S, thick: 0.032 * S }
    ];
    const plateGeos = plateSpecs.map((sp) => makePlateGeo(sp.rPlate, sp.thick));
    const clipCollarGeo = makeLatheProfile([[0, -0.018 * S], [L.rCollar + 0.004 * S, -0.018 * S], [L.rCollar + 0.004 * S, 0.018 * S], [0, 0.018 * S]], 12);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        let cursorX = 0.642 * S;
        for (let pi = 0; pi < plateTier; pi++) {
            const sp = plateSpecs[pi];
            cursorX += sp.thick * 0.5;
            const plate = markNamedPart(makeMesh(`barbell_plate_${tag}_${pi + 1}`, plateGeos[pi], matIron));
            plate.rotation.z = -Math.PI * 0.5;
            plate.position.set(sgn * cursorX, 0, 0);
            barbellGroup.add(plate);
            cursorX += sp.thick * 0.5 + 0.005 * S;
        }
        const collar = makeMesh(`barbell_collar_${tag}`, clipCollarGeo, matAccent);
        collar.rotation.z = -Math.PI * 0.5;
        collar.position.set(sgn * (cursorX + 0.018 * S), 0, 0);
        barbellGroup.add(collar);

        if (plateTier >= 2) {
            const storedPlate = makeMesh(`stored_plate_${tag}`, plateGeos[1], matIron);
            storedPlate.position.set(sgn * (L.rackHalfX + 0.11 * S), 0.312 * S, L.rearZ);
            storedPlate.rotation.z = -sgn * (Math.PI * 0.5 - 0.14);
            rackGroup.add(storedPlate);
        }
    }
    for (const g of plateGeos) g.dispose();
    clipCollarGeo.dispose();

    // ---- 6. Optional Heavy Spotter Safety Arms (hasSpotterBars) ----
    if (hasSpotterBars) {
        const spotterLen = 0.42 * S;
        const spotterY = 0.72 * S;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * L.rackHalfX;
            const arm = markNamedPart(makeMesh(`spotter_arm_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.054 * S, spotterLen, 0.010 * S, 2, smoothVal)), matFrame));
            arm.position.set(sx, spotterY, L.rearZ + L.postD * 0.5 + spotterLen * 0.5 - 0.01 * S);
            const rubberStrip = makeMesh(`spotter_bumper_${tag}`, makeRoundedBox(0.048 * S, 0.014 * S, spotterLen - 0.03 * S, 0.004 * S, 1, 2.4), matRubber);
            rubberStrip.position.set(sx, spotterY + 0.031 * S, L.rearZ + L.postD * 0.5 + spotterLen * 0.5 - 0.01 * S);
            const tipLip = makeMesh(`spotter_lip_${tag}`, makeRoundedBox(0.054 * S, 0.042 * S, 0.028 * S, 0.006 * S, 1, 2.5), matAccent);
            tipLip.position.set(sx, spotterY + 0.036 * S, L.rearZ + L.postD * 0.5 + spotterLen - 0.022 * S);
            const tipLed = makeMesh(`spotter_beacon_${tag}`, makeRoundedBox(0.036 * S, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.4), matGlow, false);
            tipLed.position.set(sx, spotterY + 0.036 * S, L.rearZ + L.postD * 0.5 + spotterLen - 0.004 * S);
            rackGroup.add(arm, rubberStrip, tipLip, tipLed);
            makeStrutBetween(`spotter_brace_${tag}`, [sx, spotterY - 0.18 * S, L.rearZ + L.postD * 0.4], [sx, spotterY - 0.015 * S, L.rearZ + L.postD * 0.5 + 0.24 * S], 0.018 * S, matIron, { parent: rackGroup, embed: 0.015 * S });
        }
    }

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('seat_point', animGroup, [0, L.benchTopY, L.hingeZ + L.seatLen * 0.5 + 0.03 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('tabletop_center', backrestOff, [0, L.panThick + L.padThick, -L.backLen * 0.5 - 0.01 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.01 * S, -L.drawerD * 0.5], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [0, L.barY, L.barZ], [0, 0, 0], { accepts: ['weapon_melee', 'prop_small'] });

    addAutoCollider(baseGroup, { name: 'col_bench_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(rackGroup, { name: 'col_rack_uprights', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(barbellGroup, { name: 'col_barbell_assembly', type: 'box', parentNode: animGroup, layer: 'prop' });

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