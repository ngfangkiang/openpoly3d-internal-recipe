// Asset: wooden_porch_swing | Pack: interior | OpenPoly3D V1.0 Recipe
// A-frame cedar porch swing with articulated Y-bridle chains, slatted bench, pergola canopy, and cozy cushions.
// Rig: hinge_mechanism (swing_pivot -> swing_offset) | Align: bottom-only | Ergonomic seatY = 0.46m.

export const meta = {
    id: 'wooden_porch_swing',
    name: 'Wooden Porch Swing',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.25,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['seating_bench', 'swinging_mechanism', 'porch_lounge', 'night_lantern'],
    sceneTags: ['porch_swing', 'swing', 'bench', 'furniture', 'wood', 'patio', 'cozy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'cedar_cream',
            options: ['cedar_cream', 'walnut_sage', 'whitewash_coastal']
        },
        benchWidth: { type: 'number', group: 'proportion', default: 1.40, min: 1.15, max: 1.65, step: 0.10 },
        hasCanopy: { type: 'boolean', group: 'structure', default: true },
        hasCushions: { type: 'boolean', group: 'structure', default: true },
        swingAmount: { type: 'number', group: 'state', default: 0.0, min: -1.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Cedar Pergola Swing',
            values: { colorway: 'cedar_cream', benchWidth: 1.40, hasCanopy: true, hasCushions: true, swingAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Bare Swing',
            values: { colorway: 'whitewash_coastal', benchWidth: 1.15, hasCanopy: false, hasCushions: false, swingAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Walnut Arbor',
            values: { colorway: 'walnut_sage', benchWidth: 1.65, hasCanopy: true, hasCushions: true, swingAmount: 0.5, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Evening Porch Glow',
            values: { colorway: 'walnut_sage', benchWidth: 1.40, hasCanopy: true, hasCushions: false, swingAmount: -0.5, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Coastal Lounge',
            values: { colorway: 'whitewash_coastal', benchWidth: 1.50, hasCanopy: false, hasCushions: true, swingAmount: 0.25, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: [
        'wicker_patio_table',
        'wooden_rocking_chair',
        'porch_hanging_lantern',
        'terracotta_planter_box'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cedar_cream', 'walnut_sage', 'whitewash_coastal'], 'cedar_cream');
    const benchWidth = clamp(options.benchWidth, 1.15, 1.65, 1.40);
    const hasCanopy = options.hasCanopy !== undefined ? Boolean(options.hasCanopy) : true;
    const hasCushions = options.hasCushions !== undefined ? Boolean(options.hasCushions) : true;
    const swingAmount = clamp(options.swingAmount, -1.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, benchWidth, hasCanopy, hasCushions, swingAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        cedar_cream: {
            wood: '#9C6B3F',
            woodDark: '#6E4726',
            iron: '#3A414A',
            brass: '#D4A24C',
            cushion: '#F5EBDC',
            pillow: '#C95B48',
            throwBlanket: '#4B7B65',
            glow: '#FF9E2C'
        },
        walnut_sage: {
            wood: '#6E482A',
            woodDark: '#4B2F1A',
            iron: '#2E333B',
            brass: '#C99846',
            cushion: '#7B9479',
            pillow: '#E6D6BC',
            throwBlanket: '#C97B48',
            glow: '#FFB14A'
        },
        whitewash_coastal: {
            wood: '#DDD4C6',
            woodDark: '#A99C8A',
            iron: '#4E5866',
            brass: '#B8C4D0',
            cushion: '#4C79A8',
            pillow: '#F4EFE6',
            throwBlanket: '#E07A5F',
            glow: '#FFE49E'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cedar_cream;
    const sm = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

    const benchW = benchWidth * S;
    const frameHalfW = benchW * 0.5 + 0.28 * S;
    const beamY = 1.98 * S;
    const beamH = 0.11 * S;
    const pivotY = beamY - beamH * 0.5;
    const seatY = 0.46 * S;
    const seatLocalY = seatY - pivotY;

    const L = strictLayout({
        S,
        benchW,
        benchD: 0.54 * S,
        backH: 0.52 * S,
        armH: 0.24 * S,
        frameHalfW,
        beamW: frameHalfW * 2 + 0.44 * S,
        beamH,
        beamD: 0.11 * S,
        beamY,
        pivotY,
        seatY,
        seatLocalY,
        baseHalfD: 0.62 * S,
        runnerH: 0.075 * S,
        runnerW: 0.095 * S,
        postW: 0.085 * S,
        chainX: benchW * 0.5 + 0.045 * S,
        bridleSplitY: -0.78 * S,
        swingRad: swingAmount * (16 * Math.PI / 180)
    });

    const matWood = makeMat('mat_swing_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02
    });
    const matWoodDark = makeMat('mat_swing_wood_dark', 'secondary_trim', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.02, microKind: 'wood'
    });
    const matIron = makeMat('mat_swing_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_swing_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCushion = makeMat('mat_swing_cushion', 'cloth_accent', {
        color: pal.cushion, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matPillow = makeMat('mat_swing_pillow', 'cloth_accent', {
        color: pal.pillow, roughness: 0.85, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matThrow = makeMat('mat_swing_throw', 'cloth_accent', {
        color: pal.throwBlanket, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#FFF5E0', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.04,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.20,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.55,
        nightUseAccent: false
    });

    const plaqueDecalMat = makeCanvasDecal('decal_porch_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#4B2F1A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 44px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PORCH HAVEN', w * 0.5, h * 0.52, w - 56);
    }, { width: 512, height: 128, roughness: 0.58, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cedar_cream;
        if (matByName.mat_swing_wood) matByName.mat_swing_wood.color.set(p.wood);
        if (matByName.mat_swing_wood_dark) matByName.mat_swing_wood_dark.color.set(p.woodDark);
        if (matByName.mat_swing_iron) matByName.mat_swing_iron.color.set(p.iron);
        if (matByName.mat_swing_brass) matByName.mat_swing_brass.color.set(p.brass);
        if (matByName.mat_swing_cushion) matByName.mat_swing_cushion.color.set(p.cushion);
        if (matByName.mat_swing_pillow) matByName.mat_swing_pillow.color.set(p.pillow);
        if (matByName.mat_swing_throw) matByName.mat_swing_throw.color.set(p.throwBlanket);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_lantern_glow, p.glow, 0.20);
            setNightEmissive(matByName.mat_lantern_glow, p.glow, 1.55);
        }
    });

    // ---- 1. A-Frame Timber Stand ----
    const frameGroup = makeGroup('aframe_stand');
    animGroup.add(frameGroup);

    const frameColL = makeGroup('frame_col_l');
    const frameColR = makeGroup('frame_col_r');
    frameGroup.add(frameColL, frameColR);

    const rBolt = 0.014 * S;
    const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.018 * S, 6);
    const footPadGeo = makeRoundedBox(L.runnerW + 0.02 * S, 0.024 * S, 0.14 * S, 0.008 * S, 1, sm);
    const runnerGeo = makeRoundedBox(L.runnerW, L.runnerH, L.baseHalfD * 2 + 0.16 * S, 0.014 * S, 2, sm);

    const legBotY = L.runnerH * 0.65;
    const legTopY = L.beamY - L.beamH * 0.25;
    const legBotZ = L.baseHalfD - 0.08 * S;
    const legTopZ = 0.045 * S;
    const legDy = legTopY - legBotY;
    const legDz = legBotZ - legTopZ;
    const legLen = Math.hypot(legDy, legDz) + 0.03 * S;
    const legPitch = Math.atan2(legDz, legDy);
    const legMidY = (legBotY + legTopY) * 0.5;
    const legMidZ = (legBotZ + legTopZ) * 0.5;
    const legGeo = makeRoundedBox(L.postW, legLen, L.postW, 0.014 * S, 2, sm);
    const apexPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.022 * S, 0.18 * S, 0.24 * S, 0.010 * S, 2, 2.5));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const host = sgn > 0 ? frameColL : frameColR;
        const fx = sgn * L.frameHalfW;

        const runner = markNamedPart(makeMesh(`stand_runner_${tag}`, runnerGeo, matWoodDark));
        runner.position.set(fx, L.runnerH * 0.5 + 0.016 * S, 0);
        host.add(runner);

        for (const sz of [-1, 1]) {
            const pad = makeMesh(`stand_foot_pad_${tag}_${sz > 0 ? 'f' : 'b'}`, footPadGeo, matIron);
            pad.position.set(fx, 0.012 * S, sz * (L.baseHalfD - 0.04 * S));
            host.add(pad);

            const leg = markNamedPart(makeMesh(`stand_leg_${tag}_${sz > 0 ? 'f' : 'b'}`, legGeo, matWood));
            leg.position.set(fx, legMidY, sz * legMidZ);
            leg.rotation.x = -sz * legPitch;
            host.add(leg);
        }

        const braceY = 0.58 * S;
        const braceT = (braceY - legBotY) / legDy;
        const braceZ = legBotZ - braceT * legDz;
        const sideBrace = makeMesh(`stand_side_brace_${tag}`, makeRoundedBox(L.postW * 0.72, 0.07 * S, braceZ * 2 + 0.04 * S, 0.010 * S, 2, sm), matWoodDark);
        sideBrace.position.set(fx, braceY, 0);
        host.add(sideBrace);

        const apexPlate = makeMesh(`stand_apex_bracket_${tag}`, apexPlateGeo, matIron);
        apexPlate.position.set(fx, L.beamY - 0.05 * S, 0);
        host.add(apexPlate);

        for (const bz of [-0.065 * S, 0.065 * S]) {
            const bolt = makeMesh(`stand_apex_bolt_${tag}_${bz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.rotation.z = Math.PI * 0.5;
            bolt.position.set(fx + sgn * (L.postW * 0.5 + 0.015 * S), L.beamY - 0.07 * S, bz);
            host.add(bolt);
        }

        makeStrutBetween(
            `stand_knee_brace_${tag}`,
            [fx, L.beamY - 0.36 * S, 0],
            [fx - sgn * 0.32 * S, L.beamY - 0.02 * S, 0],
            0.024 * S,
            matWoodDark,
            { parent: frameGroup, embed: 0.02 * S }
        );
    }
    footPadGeo.dispose();
    runnerGeo.dispose();
    legGeo.dispose();
    apexPlateGeo.dispose();
    boltGeo.dispose();

    // Rear structural tie-rails & X-brace for rich BACK 3/4 silhouette
    const rearRailHiY = 1.48 * S;
    const rearRailHiZ = -(legBotZ - ((rearRailHiY - legBotY) / legDy) * legDz);
    const rearRailLoY = 0.36 * S;
    const rearRailLoZ = -(legBotZ - ((rearRailLoY - legBotY) / legDy) * legDz);
    const rearRailHi = markNamedPart(makeMesh('stand_rear_rail_hi', makeRoundedBox(L.frameHalfW * 2 + 0.04 * S, 0.068 * S, 0.045 * S, 0.010 * S, 2, sm), matWoodDark));
    rearRailHi.position.set(0, rearRailHiY, rearRailHiZ);
    const rearRailLo = makeMesh('stand_rear_rail_lo', makeRoundedBox(L.frameHalfW * 2 + 0.04 * S, 0.064 * S, 0.045 * S, 0.010 * S, 2, sm), matWoodDark);
    rearRailLo.position.set(0, rearRailLoY, rearRailLoZ);
    frameGroup.add(rearRailHi, rearRailLo);

    makeStrutBetween('stand_rear_x_l', [-L.frameHalfW + 0.04 * S, rearRailLoY, rearRailLoZ + 0.008 * S], [L.frameHalfW - 0.04 * S, rearRailHiY, rearRailHiZ + 0.008 * S], 0.018 * S, matIron, { parent: frameGroup, embed: 0.02 * S });
    makeStrutBetween('stand_rear_x_r', [L.frameHalfW - 0.04 * S, rearRailLoY, rearRailLoZ - 0.008 * S], [-L.frameHalfW + 0.04 * S, rearRailHiY, rearRailHiZ - 0.008 * S], 0.018 * S, matIron, { parent: frameGroup, embed: 0.02 * S });

    // Overhead Crossbar Beam + Carved Welcome Plaque
    const topBeam = markNamedPart(makeMesh('stand_top_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.beamW, L.beamH, L.beamD, 0.016 * S, 2, sm)), matWood));
    topBeam.position.set(0, L.beamY, 0);
    frameGroup.add(topBeam);

    const plaqueFrame = makeMesh('stand_plaque_frame', makeRoundedBox(0.38 * S, 0.088 * S, 0.020 * S, 0.006 * S, 2, 2.5), matWoodDark);
    mountOnBounds(plaqueFrame, topBeam, '+z', 0.002 * S, [0, 0, 0], frameGroup);
    mountSurfaceDecal('stand_plaque_text', plaqueFrame, plaqueDecalMat, [0.35 * S, 0.072 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: frameGroup
    });

    // Optional Pergola Arbor Canopy
    if (hasCanopy) {
        const purlinY = L.beamY + L.beamH * 0.5 + 0.032 * S;
        const purlinGeo = makeRoundedBox(L.beamW + 0.08 * S, 0.052 * S, 0.056 * S, 0.010 * S, 2, sm);
        for (const pz of [-0.26 * S, 0.26 * S]) {
            const purlin = makeMesh(`canopy_purlin_${pz > 0 ? 'f' : 'b'}`, purlinGeo, matWoodDark);
            purlin.position.set(0, purlinY, pz);
            frameGroup.add(purlin);
        }
        purlinGeo.dispose();

        const rafterCount = 7;
        const rafterSpan = L.beamW - 0.14 * S;
        const rafterGeo = makeRoundedBox(0.052 * S, 0.044 * S, 0.88 * S, 0.010 * S, 2, sm);
        for (let i = 0; i < rafterCount; i++) {
            const u = rafterCount === 1 ? 0 : (i / (rafterCount - 1)) - 0.5;
            const rafter = makeMesh(`canopy_rafter_${i}`, rafterGeo, matWood);
            rafter.position.set(u * rafterSpan, purlinY + 0.042 * S, 0);
            rafter.rotation.y = (rand() - 0.5) * 0.025;
            frameGroup.add(rafter);
        }
        rafterGeo.dispose();
    }

    // Asymmetric Hero Accent: Hanging Brass Porch Lantern on +X Beam Overhang
    const lanternX = L.frameHalfW + 0.16 * S;
    const lanternHookY = L.beamY - L.beamH * 0.5;
    const lanternGroup = makeGroup('porch_lantern');
    lanternGroup.position.set(lanternX, lanternHookY, 0);
    frameGroup.add(lanternGroup);

    const hookMesh = makeMesh('lantern_hook', new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 10), matIron);
    hookMesh.position.set(0, -0.012 * S, 0);
    lanternGroup.add(hookMesh);
    makeStrutBetween('lantern_rod', [0, -0.02 * S, 0], [0, -0.14 * S, 0], 0.006 * S, matIron, { parent: lanternGroup, embed: 0.008 * S });

    const lanternCapGeo = makeLatheProfile([
        [0, 0.08 * S], [0.022 * S, 0.072 * S], [0.078 * S, 0.022 * S], [0.084 * S, 0], [0, 0]
    ], 10);
    const lanternCap = markNamedPart(makeMesh('lantern_cap', lanternCapGeo, matBrass));
    lanternCap.position.set(0, -0.22 * S, 0);
    const lanternBaseGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.074 * S, 0.024 * S], [0.058 * S, 0.032 * S], [0, 0.032 * S]
    ], 10);
    const lanternBase = makeMesh('lantern_base', lanternBaseGeo, matBrass);
    lanternBase.position.set(0, -0.375 * S, 0);
    const lanternGlass = makeMesh('lantern_glass', new THREE.CylinderGeometry(0.056 * S, 0.052 * S, 0.135 * S, 10), matGlass, false);
    lanternGlass.position.set(0, -0.285 * S, 0);
    const lanternBulb = makeMesh('lantern_filament', new THREE.SphereGeometry(0.024 * S, 8, 6), matGlow, false);
    lanternBulb.position.set(0, -0.29 * S, 0);
    lanternGroup.add(lanternCap, lanternBase, lanternGlass, lanternBulb);
    lanternCapGeo.dispose();
    lanternBaseGeo.dispose();

    // ---- 2. Articulated Swing Pivot -> Offset -> Chains & Slatted Bench ----
    const swingPivot = markNamedPart(mountPivotAtLocal('swing_pivot', animGroup, [0, L.pivotY, 0], {
        role: 'swing_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-22, 22] },
        defaultOpenRatio: (swingAmount + 1) * 0.5
    }));
    const swingOffset = makeOffsetGroup(swingPivot, 'swing_offset', { rot: [L.swingRad, 0, 0] });

    // Sculpted Y-Bridle Suspension Chains
    const clevisGeo = makeRoundedBox(0.048 * S, 0.052 * S, 0.064 * S, 0.010 * S, 2, 2.5);
    const ringGeo = new THREE.TorusGeometry(0.024 * S, 0.008 * S, 6, 10);
    const linkGeo = new THREE.TorusGeometry(0.018 * S, 0.006 * S, 6, 8);
    const frontAnchorZ = L.benchD * 0.36;
    const rearAnchorZ = -L.benchD * 0.38;
    const anchorY = L.seatLocalY + L.armH - 0.01 * S;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cx = sgn * L.chainX;

        const clevis = makeMesh(`swing_clevis_${tag}`, clevisGeo, matIron);
        clevis.position.set(cx, 0.012 * S, 0);
        swingOffset.add(clevis);

        // Upper vertical chain links
        const linkCount = 9;
        for (let k = 0; k < linkCount; k++) {
            const ly = -0.04 * S - k * ((-L.bridleSplitY - 0.06 * S) / (linkCount - 1));
            const link = makeMesh(`chain_link_${tag}_${k}`, linkGeo, matIron);
            link.position.set(cx, ly, 0);
            link.rotation.y = (k % 2 === 0) ? 0 : Math.PI * 0.5;
            swingOffset.add(link);
        }

        const splitRing = makeMesh(`chain_split_ring_${tag}`, ringGeo, matBrass);
        splitRing.position.set(cx, L.bridleSplitY, 0);
        splitRing.rotation.y = Math.PI * 0.5;
        swingOffset.add(splitRing);

        makeStrutBetween(`chain_bridle_f_${tag}`, [cx, L.bridleSplitY, 0], [cx, anchorY, frontAnchorZ], 0.009 * S, matIron, { parent: swingOffset, embed: 0.012 * S });
        makeStrutBetween(`chain_bridle_b_${tag}`, [cx, L.bridleSplitY, 0], [cx, anchorY + 0.06 * S, rearAnchorZ], 0.009 * S, matIron, { parent: swingOffset, embed: 0.012 * S });

        const eyeF = makeMesh(`bench_eye_f_${tag}`, ringGeo, matBrass);
        eyeF.position.set(cx, anchorY, frontAnchorZ);
        const eyeB = makeMesh(`bench_eye_b_${tag}`, ringGeo, matBrass);
        eyeB.position.set(cx, anchorY + 0.06 * S, rearAnchorZ);
        swingOffset.add(eyeF, eyeB);
    }
    clevisGeo.dispose();
    ringGeo.dispose();
    linkGeo.dispose();

    // Bench Structural Frame
    const benchGroup = makeGroup('swing_bench_group');
    benchGroup.position.set(0, L.seatLocalY, 0);
    swingOffset.add(benchGroup);

    const apronH = 0.065 * S;
    const apronFront = markNamedPart(makeMesh('bench_apron_front', makeRoundedBox(L.benchW, apronH, 0.042 * S, 0.010 * S, 2, sm), matWoodDark));
    apronFront.position.set(0, -apronH * 0.5, L.benchD * 0.5 - 0.03 * S);
    const apronBack = makeMesh('bench_apron_back', makeRoundedBox(L.benchW, apronH, 0.042 * S, 0.010 * S, 2, sm), matWoodDark);
    apronBack.position.set(0, -apronH * 0.5, -L.benchD * 0.5 + 0.03 * S);
    benchGroup.add(apronFront, apronBack);

    const sideRailGeo = makeRoundedBox(0.044 * S, apronH, L.benchD - 0.02 * S, 0.010 * S, 2, sm);
    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`bench_side_rail_${sgn > 0 ? 'l' : 'r'}`, sideRailGeo, matWoodDark);
        rail.position.set(sgn * (L.benchW * 0.5 - 0.022 * S), -apronH * 0.5, 0);
        benchGroup.add(rail);
    }
    for (const bx of [-L.benchW * 0.22, L.benchW * 0.22]) {
        const bearer = makeMesh(`bench_bearer_${bx > 0 ? 'l' : 'r'}`, sideRailGeo, matWoodDark);
        bearer.position.set(bx, -apronH * 0.55, 0);
        benchGroup.add(bearer);
    }
    sideRailGeo.dispose();

    // Contoured Slatted Seat (6 rounded slats)
    const seatSlatCount = 6;
    const slatW = L.benchW - 0.02 * S;
    const slatD = (L.benchD - 0.06 * S) / seatSlatCount - 0.012 * S;
    const seatSlatGeo = makeRoundedBox(slatW, 0.026 * S, slatD, 0.008 * S, 2, sm);
    for (let i = 0; i < seatSlatCount; i++) {
        const u = i / (seatSlatCount - 1);
        const sz = -L.benchD * 0.44 + u * (L.benchD * 0.88);
        const scoopY = Math.sin(u * Math.PI) * -0.012 * S + (u > 0.85 ? -0.008 * S : 0);
        const slat = makeMesh(`bench_seat_slat_${i}`, seatSlatGeo, matWood);
        slat.position.set(0, 0.012 * S + scoopY, sz);
        slat.rotation.x = u > 0.85 ? 0.14 : (u - 0.5) * 0.06;
        benchGroup.add(slat);
    }
    seatSlatGeo.dispose();

    // Angled Slatted Backrest
    const backGroup = makeGroup('bench_backrest');
    backGroup.position.set(0, 0.01 * S, -L.benchD * 0.44);
    backGroup.rotation.x = -0.20;
    benchGroup.add(backGroup);

    const stileGeo = makeRoundedBox(0.052 * S, L.backH, 0.044 * S, 0.010 * S, 2, sm);
    for (const sgn of [-1, 1]) {
        const stile = markNamedPart(makeMesh(`bench_back_stile_${sgn > 0 ? 'l' : 'r'}`, stileGeo, matWoodDark));
        stile.position.set(sgn * (L.benchW * 0.5 - 0.028 * S), L.backH * 0.5, 0);
        backGroup.add(stile);
    }
    stileGeo.dispose();

    const crestRail = markNamedPart(makeMesh('bench_crest_rail', bakeConvexEdgeHighlight(makeRoundedBox(L.benchW + 0.02 * S, 0.072 * S, 0.048 * S, 0.014 * S, 2, sm)), matWood));
    crestRail.position.set(0, L.backH - 0.02 * S, 0);
    const backLowRail = makeMesh('bench_back_low_rail', makeRoundedBox(L.benchW - 0.06 * S, 0.052 * S, 0.036 * S, 0.008 * S, 2, sm), matWoodDark);
    backLowRail.position.set(0, 0.065 * S, 0);
    backGroup.add(crestRail, backLowRail);

    const backSlatCount = Math.max(7, Math.round(benchWidth * 6));
    const backSlatSpan = L.benchW - 0.18 * S;
    const backSlatGeo = makeRoundedBox(0.062 * S, L.backH - 0.11 * S, 0.022 * S, 0.007 * S, 2, sm);
    for (let i = 0; i < backSlatCount; i++) {
        const u = backSlatCount === 1 ? 0 : (i / (backSlatCount - 1)) - 0.5;
        const bSlat = makeMesh(`bench_back_slat_${i}`, backSlatGeo, matWood);
        bSlat.position.set(u * backSlatSpan, L.backH * 0.51, 0);
        backGroup.add(bSlat);
    }
    backSlatGeo.dispose();

    // Wide Armrests + Turned Baluster Posts
    const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.036 * S, L.benchD + 0.04 * S, 0.012 * S, 2, sm));
    const armPostGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.026 * S, 0.04 * S], [0.018 * S, 0.11 * S],
        [0.024 * S, 0.17 * S], [0.022 * S, L.armH], [0, L.armH]
    ], 10);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ax = sgn * (L.benchW * 0.5 - 0.024 * S);
        const arm = markNamedPart(makeMesh(`bench_armrest_${tag}`, armGeo, matWood));
        arm.position.set(ax, L.armH, 0.02 * S);
        const post = makeMesh(`bench_arm_post_${tag}`, armPostGeo, matWoodDark);
        post.position.set(ax, -0.01 * S, L.benchD * 0.36);
        benchGroup.add(arm, post);
    }
    armGeo.dispose();
    armPostGeo.dispose();

    // Optional Plush Seat Cushion, Throw Pillows & Folded Blanket
    if (hasCushions) {
        const cushionW = L.benchW - 0.13 * S;
        const cushionD = L.benchD - 0.08 * S;
        const seatPad = markNamedPart(makeMesh('bench_seat_cushion', makeRoundedBox(cushionW, 0.078 * S, cushionD, 0.032 * S, 3, 2.2), matCushion));
        seatPad.position.set(0, 0.048 * S, 0.015 * S);
        benchGroup.add(seatPad);

        const tuftGeo = new THREE.SphereGeometry(0.012 * S, 6, 5);
        for (const tx of [-cushionW * 0.28, 0, cushionW * 0.28]) {
            const tuft = makeMesh(`cushion_tuft_${tx.toFixed(2)}`, tuftGeo, matPillow);
            tuft.scale.set(1, 0.45, 1);
            tuft.position.set(tx, 0.086 * S, 0.015 * S);
            benchGroup.add(tuft);
        }
        tuftGeo.dispose();

        const pillowL = markNamedPart(makeMesh('bench_pillow_l', makeRoundedBox(0.32 * S, 0.30 * S, 0.11 * S, 0.045 * S, 3, 2.15), matPillow));
        pillowL.position.set(cushionW * 0.34, 0.22 * S, -L.benchD * 0.26);
        pillowL.rotation.set(-0.24, -0.34, -0.08);

        const pillowR = makeMesh('bench_pillow_r', makeRoundedBox(0.28 * S, 0.26 * S, 0.10 * S, 0.040 * S, 3, 2.15), matThrow);
        pillowR.position.set(-cushionW * 0.35, 0.20 * S, -L.benchD * 0.25);
        pillowR.rotation.set(-0.22, 0.28, 0.10);
        benchGroup.add(pillowL, pillowR);

        // Cozy folded throw blanket draped over the right armrest (-X)
        const throwTop = makeMesh('bench_throw_top', makeRoundedBox(0.11 * S, 0.024 * S, 0.28 * S, 0.010 * S, 2, 2.2), matThrow);
        throwTop.position.set(-(L.benchW * 0.5 - 0.024 * S), L.armH + 0.024 * S, 0.04 * S);
        const throwDrape = makeMesh('bench_throw_drape', makeRoundedBox(0.026 * S, 0.22 * S, 0.27 * S, 0.010 * S, 2, 2.2), matThrow);
        throwDrape.position.set(-(L.benchW * 0.5 + 0.018 * S), L.armH - 0.08 * S, 0.04 * S);
        benchGroup.add(throwTop, throwDrape);
    }

    // ---- 3. Sockets & Colliders ----
    const seatSurfaceLocalY = L.seatLocalY + (hasCushions ? 0.085 * S : 0.022 * S);
    addSocket('seat_point', swingOffset, [0, seatSurfaceLocalY, 0.02 * S], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small', 'pickup']
    });
    addSocket('slot_1', swingOffset, [L.benchW * 0.24, seatSurfaceLocalY, 0.02 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('slot_2', swingOffset, [-L.benchW * 0.24, seatSurfaceLocalY, 0.02 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('top_stack', animGroup, [0, L.beamY + L.beamH * 0.5 + (hasCanopy ? 0.11 * S : 0), 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(frameColL, { name: 'col_stand_l', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(frameColR, { name: 'col_stand_r', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(benchGroup, { name: 'col_swing_bench', type: 'box', parentNode: swingOffset, layer: 'prop' });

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