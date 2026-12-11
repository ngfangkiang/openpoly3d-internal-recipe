// Asset: slatted_metal_bench | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: static_diorama | Pivot: bottom-center (+Z front)

export const meta = {
    id: 'slatted_metal_bench',
    name: 'Slatted Metal Bench',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_bench', 'campus_fixture', 'multi_seat'],
    sceneTags: ['bench', 'seating', 'metal', 'slatted', 'campus', 'courtyard', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'park_graphite', options: ['park_graphite', 'botanical_sage', 'coastal_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.65, min: 1.25, max: 2.05, step: 0.20 },
        hasBackrest: { type: 'boolean', group: 'structure', default: true },
        hasArmrests: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Graphite Campus Bench', values: { colorway: 'park_graphite', accentColor: '', widthSpan: 1.65, hasBackrest: true, hasArmrests: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Sage Bench', values: { colorway: 'botanical_sage', accentColor: '', widthSpan: 1.25, hasBackrest: true, hasArmrests: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Coastal Courtyard', values: { colorway: 'coastal_cobalt', accentColor: '', widthSpan: 2.05, hasBackrest: true, hasArmrests: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Walkway Glow', values: { colorway: 'park_graphite', accentColor: '#FF9E2C', widthSpan: 1.85, hasBackrest: true, hasArmrests: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimalist Backless Bench', values: { colorway: 'botanical_sage', accentColor: '#00E5FF', widthSpan: 1.65, hasBackrest: false, hasArmrests: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['campus_trash_receptacle', 'courtyard_planter_box', 'solar_campus_bollard', 'outdoor_bike_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['park_graphite', 'botanical_sage', 'coastal_cobalt'], 'park_graphite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.25, 2.05, 1.65);
    const hasBackrest = options.hasBackrest !== undefined ? Boolean(options.hasBackrest) : true;
    const hasArmrests = options.hasArmrests !== undefined ? Boolean(options.hasArmrests) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasBackrest, hasArmrests, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        park_graphite: { frame: '#363D47', slat: '#5E6876', hardware: '#D4A24C', inlay: '#8C5B32', rubber: '#262A30', glow: '#FF9E2C' },
        botanical_sage: { frame: '#2E4C42', slat: '#4F7A68', hardware: '#C8B078', inlay: '#9C6B3F', rubber: '#242A28', glow: '#FFF0A8' },
        coastal_cobalt: { frame: '#263C5A', slat: '#466D9C', hardware: '#C2CDD8', inlay: '#785234', rubber: '#232830', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.park_graphite;
    const glowHex = resolveHex(accentColor, pal.glow);

    const smooth = clamp(roleProfile.smoothness, 2.25, 2.60, 2.45);
    const hasCenterLeg = widthSpan >= 1.85;
    const L = strictLayout({
        S,
        benchW: widthSpan * S,
        seatY: 0.45 * S,
        frameX: (widthSpan * 0.5 - 0.14) * S,
        frameThick: 0.044 * S,
        stanchionThick: 0.034 * S,
        slatThick: 0.022 * S,
        slatDepth: 0.072 * S,
        backSlatH: 0.088 * S,
        backSlatThick: 0.020 * S,
        footPadH: 0.026 * S,
        rubberPadH: 0.010 * S,
        tieBeamY: 0.378 * S,
        lowerStretchY: 0.145 * S,
        armTopY: 0.625 * S,
        hasBackrest: hasBackrest ? 1 : 0,
        hasArmrests: hasArmrests ? 1 : 0,
        hasCenterLeg: hasCenterLeg ? 1 : 0
    });

    const matFrame = makeMat('mat_bench_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.40, metalness: 0.46, hdrMetalness: 0.78,
        weathering: roleProfile.weatheringPreset
    });
    const matSlat = makeMat('mat_bench_slat', 'secondary_trim', {
        color: pal.slat, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86,
        microTexture: true, microKind: 'metal', weathering: 'subtle'
    });
    const matHardware = makeMat('mat_bench_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matInlay = makeMat('mat_bench_inlay', 'wood_natural', {
        color: pal.inlay, roughness: 0.74, metalness: 0.02
    });
    const matRubber = makeMat('mat_bench_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_bench_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_bench_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2B313A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#E8D5A8';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CAMPUS COMMONS', w * 0.5, h * 0.38, w - 48);
        ctx.fillStyle = '#A8B4C2';
        ctx.font = '600 26px monospace';
        ctx.fillText('BENCH SERIES 04 · EST. 2026', w * 0.5, h * 0.68, w - 48);
    }, { width: 512, height: 192, roughness: 0.34, metalness: 0.42, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.park_graphite;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bench_frame) matByName.mat_bench_frame.color.set(p.frame);
        if (matByName.mat_bench_slat) matByName.mat_bench_slat.color.set(p.slat);
        if (matByName.mat_bench_hardware) matByName.mat_bench_hardware.color.set(p.hardware);
        if (matByName.mat_bench_inlay) matByName.mat_bench_inlay.color.set(p.inlay);
        if (matByName.mat_bench_rubber) matByName.mat_bench_rubber.color.set(p.rubber);
        if (matByName.mat_bench_glow) {
            matByName.mat_bench_glow.color.set(g);
            setDayEmissive(matByName.mat_bench_glow, g, 0.15);
            setNightEmissive(matByName.mat_bench_glow, g, 1.50);
        }
    });

    // Primary side frame silhouette extruded along X (u -> +Z, v -> +Y)
    const sideFramePts = [
        [0.230 * S, 0.022 * S],
        [0.210 * S, 0.415 * S],
        [0.140 * S, 0.432 * S],
        [-0.170 * S, 0.418 * S],
        [-0.222 * S, 0.412 * S],
        [-0.250 * S, 0.022 * S],
        [-0.185 * S, 0.022 * S],
        [-0.155 * S, 0.348 * S],
        [0.145 * S, 0.358 * S],
        [0.165 * S, 0.022 * S]
    ];
    const sideFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sideFramePts, L.frameThick, 0.008 * S, {
        axis: 'x', cornerRadius: 0.016 * S, cornerSegments: 3, bevelSegments: 2
    }));

    const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, L.footPadH, 0.105 * S, 0.006 * S, 2, smooth));
    const rubberPadGeo = makeRoundedBox(0.086 * S, L.rubberPadH, 0.098 * S, 0.004 * S, 1, 2.6);
    const anchorBoltGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.012 * S, 6);
    const studGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.008 * S, 6);

    const frameXList = L.hasCenterLeg ? [-L.frameX, 0, L.frameX] : [-L.frameX, L.frameX];
    for (const [idx, fx] of frameXList.entries()) {
        const tag = fx > 0 ? 'l' : (fx < 0 ? 'r' : 'c');
        const frameMesh = markNamedPart(makeMesh(`bench_side_frame_${tag}`, sideFrameGeo, matFrame));
        frameMesh.position.set(fx, 0, 0);
        animGroup.add(frameMesh);

        for (const [fTag, fz] of [['f', 0.198 * S], ['b', -0.218 * S]]) {
            const rub = makeMesh(`bench_rubber_${tag}_${fTag}`, rubberPadGeo, matRubber);
            rub.position.set(fx, L.rubberPadH * 0.5, fz);
            const pad = makeMesh(`bench_footpad_${tag}_${fTag}`, footPadGeo, matFrame);
            pad.position.set(fx, L.rubberPadH + L.footPadH * 0.5 - 0.002 * S, fz);
            animGroup.add(rub, pad);

            for (const bx of [-0.028 * S, 0.028 * S]) {
                const bolt = makeMesh(`bench_anchor_bolt_${tag}_${fTag}_${bx > 0 ? 'a' : 'b'}`, anchorBoltGeo, matHardware);
                bolt.position.set(fx + bx, L.rubberPadH + L.footPadH + 0.003 * S, fz + (fTag === 'f' ? 0.032 * S : -0.032 * S));
                animGroup.add(bolt);
            }
        }
        if (idx === 0) {
            const cLabel = makeMesh('bench_frame_gusset_cap_r', makeRoundedBox(0.056 * S, 0.028 * S, 0.080 * S, 0.006 * S, 1, smooth), matHardware);
            cLabel.position.set(fx, 0.365 * S, 0);
            animGroup.add(cLabel);
        } else if (fx > 0) {
            const cLabelL = makeMesh('bench_frame_gusset_cap_l', makeRoundedBox(0.056 * S, 0.028 * S, 0.080 * S, 0.006 * S, 1, smooth), matHardware);
            cLabelL.position.set(fx, 0.365 * S, 0);
            animGroup.add(cLabelL);
        }
    }

    // Continuous under-seat longitudinal tie-beams, lower stretcher, and diagonal braces
    const beamSpanW = L.frameX * 2 + 0.02 * S;
    const frontTie = markNamedPart(makeMesh('bench_tie_beam_front', bakeConvexEdgeHighlight(makeRoundedBox(beamSpanW, 0.038 * S, 0.042 * S, 0.007 * S, 2, smooth)), matFrame));
    frontTie.position.set(0, L.tieBeamY, 0.115 * S);
    const rearTie = markNamedPart(makeMesh('bench_tie_beam_rear', bakeConvexEdgeHighlight(makeRoundedBox(beamSpanW, 0.038 * S, 0.042 * S, 0.007 * S, 2, smooth)), matFrame));
    rearTie.position.set(0, L.tieBeamY, -0.115 * S);
    animGroup.add(frontTie, rearTie);

    makeStrutBetween('bench_lower_stretcher', [-L.frameX, L.lowerStretchY, -0.205 * S], [L.frameX, L.lowerStretchY, -0.205 * S], 0.017 * S, matFrame, { parent: animGroup, embed: 0.015 * S });
    makeStrutBetween('bench_brace_l', [L.frameX, L.lowerStretchY + 0.01 * S, -0.205 * S], [L.frameX * 0.42, L.tieBeamY - 0.01 * S, -0.115 * S], 0.013 * S, matFrame, { parent: animGroup, embed: 0.015 * S });
    makeStrutBetween('bench_brace_r', [-L.frameX, L.lowerStretchY + 0.01 * S, -0.205 * S], [-L.frameX * 0.42, L.tieBeamY - 0.01 * S, -0.115 * S], 0.013 * S, matFrame, { parent: animGroup, embed: 0.015 * S });

    if (!L.hasCenterLeg) {
        const centerRib = makeMesh('bench_center_seat_rib', bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.048 * S, 0.34 * S, 0.006 * S, 2, smooth)), matFrame);
        centerRib.position.set(0, 0.402 * S, 0.01 * S);
        animGroup.add(centerRib);
    }

    // Under-seat architectural LED diffuser bar
    const ledHousing = makeMesh('bench_led_housing', makeRoundedBox(L.benchW * 0.58, 0.018 * S, 0.026 * S, 0.005 * S, 1, 2.5), matFrame);
    ledHousing.position.set(0, L.tieBeamY - 0.024 * S, 0.115 * S);
    const ledStrip = markNamedPart(makeMesh('bench_led_strip', makeRoundedBox(L.benchW * 0.54, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.5), matGlow, false));
    ledStrip.position.set(0, L.tieBeamY - 0.032 * S, 0.122 * S);
    animGroup.add(ledHousing, ledStrip);

    // Sculpted ergonomic seat slats (5 slats with waterfall front lip)
    const seatSlatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.benchW, L.slatThick, L.slatDepth, 0.007 * S, 2, smooth));
    const seatSpecs = [
        { z: 0.195 * S, y: 0.436 * S, rotX: 0.12 },
        { z: 0.105 * S, y: 0.448 * S, rotX: 0.02 },
        { z: 0.015 * S, y: 0.446 * S, rotX: -0.02 },
        { z: -0.075 * S, y: 0.440 * S, rotX: -0.04 },
        { z: -0.165 * S, y: 0.434 * S, rotX: -0.06 }
    ];
    for (const [i, sp] of seatSpecs.entries()) {
        const slat = markNamedPart(makeMesh(`bench_seat_slat_${i + 1}`, seatSlatGeo, matSlat));
        slat.position.set(0, sp.y, sp.z);
        slat.rotation.x = sp.rotX;
        animGroup.add(slat);

        for (const sgn of [-1, 1]) {
            const stud = makeMesh(`bench_seat_bolt_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, studGeo, matHardware);
            stud.position.set(sgn * L.frameX, sp.y + L.slatThick * 0.5 + 0.002 * S, sp.z);
            stud.rotation.x = sp.rotX;
            animGroup.add(stud);
        }
    }

    // Optional backrest stanchions, reclined slats, rear stiffening spine, and brass civic plaque
    if (L.hasBackrest) {
        const stanchionPts = [
            [-0.172 * S, 0.365 * S],
            [-0.220 * S, 0.365 * S],
            [-0.326 * S, 0.845 * S],
            [-0.276 * S, 0.855 * S]
        ];
        const stanchionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stanchionPts, L.stanchionThick, 0.006 * S, {
            axis: 'x', cornerRadius: 0.012 * S, cornerSegments: 2, bevelSegments: 2
        }));
        for (const fx of frameXList) {
            const tag = fx > 0 ? 'l' : (fx < 0 ? 'r' : 'c');
            const st = markNamedPart(makeMesh(`bench_back_stanchion_${tag}`, stanchionGeo, matFrame));
            st.position.set(fx, 0, 0);
            animGroup.add(st);
        }

        const backSlatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.benchW, L.backSlatH, L.backSlatThick, 0.006 * S, 2, smooth));
        const backSpecs = [
            { y: 0.565 * S, z: -0.228 * S },
            { y: 0.680 * S, z: -0.254 * S },
            { y: 0.795 * S, z: -0.280 * S }
        ];
        let topBackSlat = null;
        for (const [i, bp] of backSpecs.entries()) {
            const bSlat = markNamedPart(makeMesh(`bench_back_slat_${i + 1}`, backSlatGeo, matSlat));
            bSlat.position.set(0, bp.y, bp.z);
            bSlat.rotation.x = -0.22;
            animGroup.add(bSlat);
            if (i === 1) topBackSlat = bSlat;

            for (const sgn of [-1, 1]) {
                const rBolt = makeMesh(`bench_back_bolt_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, studGeo, matHardware);
                rBolt.position.set(sgn * L.frameX, bp.y, bp.z + L.backSlatThick * 0.5 + 0.002 * S);
                rBolt.rotation.x = Math.PI * 0.5 - 0.22;
                animGroup.add(rBolt);
            }
        }

        // Rear stiffening rib & bolted civic heritage plaque for back_34 polish
        const rearSpine = makeMesh('bench_back_rear_spine', bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.44 * S, 0.024 * S, 0.005 * S, 1, smooth)), matFrame);
        rearSpine.position.set(0, 0.61 * S, -0.256 * S);
        rearSpine.rotation.x = -0.22;
        animGroup.add(rearSpine);

        if (topBackSlat) {
            const plaqueFrame = markNamedPart(makeMesh('bench_rear_plaque_frame', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.095 * S, 0.014 * S, 0.004 * S, 1, 2.5)), matHardware));
            plaqueFrame.rotation.x = -0.22;
            mountOnBounds(plaqueFrame, topBackSlat, '-z', -0.006 * S, [0, 0, 0], animGroup);
            mountSurfaceDecal('bench_rear_plaque_decal', plaqueFrame, matPlaqueDecal, [0.25 * S, 0.076 * S], {
                face: '-z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto'
            });
        }
        stanchionGeo.dispose();
        backSlatGeo.dispose();
    }

    // Optional sculpted loop armrests with warm hardwood top inlays
    if (L.hasArmrests) {
        const armPts = [
            [0, 0.415 * S, 0.165 * S],
            [0, 0.560 * S, 0.175 * S],
            [0, L.armTopY, 0.125 * S],
            [0, L.armTopY, -0.145 * S],
            [0, L.hasBackrest ? 0.585 * S : 0.540 * S, L.hasBackrest ? -0.225 * S : -0.195 * S],
            [0, L.hasBackrest ? 0.565 * S : 0.410 * S, L.hasBackrest ? -0.242 * S : -0.190 * S]
        ];
        const armTubeGeo = makeTaperedTube(armPts, 0.017 * S, 18, 10, { profile: 'rect', aspect: 1.25, squareness: 0.55 });
        const armPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.016 * S, 0.255 * S, 0.006 * S, 2, smooth));

        const armPositions = L.hasCenterLeg ? [-L.frameX, 0, L.frameX] : [-L.frameX, L.frameX];
        for (const ax of armPositions) {
            const tag = ax > 0 ? 'l' : (ax < 0 ? 'r' : 'c');
            const armTube = markNamedPart(makeMesh(`bench_armrest_${tag}`, armTubeGeo, matFrame));
            armTube.position.set(ax, 0, 0);
            const armPad = makeMesh(`bench_armrest_inlay_${tag}`, armPadGeo, matInlay);
            armPad.position.set(ax, L.armTopY + 0.015 * S, -0.010 * S);
            animGroup.add(armTube, armPad);
        }
        armTubeGeo.dispose();
        armPadGeo.dispose();
    }

    sideFrameGeo.dispose();
    footPadGeo.dispose();
    rubberPadGeo.dispose();
    anchorBoltGeo.dispose();
    studGeo.dispose();
    seatSlatGeo.dispose();

    // Ergonomic seating sockets (center baseline + left/right multi-seat family)
    addSocket('seat_point', animGroup, [0, L.seatY, 0.02 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('seat_point_1', animGroup, [L.benchW * 0.28, L.seatY, 0.02 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('seat_point_2', animGroup, [-L.benchW * 0.28, L.seatY, 0.02 * S], [0, 0, 0], { accepts: ['character_rider'] });

    addAutoCollider(animGroup, { name: 'col_bench_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}