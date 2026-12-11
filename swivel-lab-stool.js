// Asset: swivel_lab_stool | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Clinical pneumatic swivel laboratory stool with 5-star hooded casters, chrome footring, articulated height lever, and optional lumbar backrest.

export const meta = {
    id: 'swivel_lab_stool',
    name: 'Swivel Lab Stool',
    pack: 'hospital_clinic',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.36, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_stool', 'swivel_seat', 'pneumatic_lift', 'rolling_casters'],
    sceneTags: ['stool', 'lab', 'clinic', 'hospital', 'furniture', 'seating', 'swivel', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_teal', options: ['clinical_teal', 'sterile_cobalt', 'obsidian_lab'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatDiameter: { type: 'number', group: 'proportion', default: 0.36, min: 0.32, max: 0.42, step: 0.02 },
        hasBackrest: { type: 'boolean', group: 'structure', default: true },
        hasFootring: { type: 'boolean', group: 'structure', default: true },
        liftAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Clinical Lab Stool', values: { colorway: 'clinical_teal', accentColor: '', seatDiameter: 0.36, hasBackrest: true, hasFootring: true, liftAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Compact Exam Stool', values: { colorway: 'sterile_cobalt', accentColor: '', seatDiameter: 0.32, hasBackrest: false, hasFootring: false, liftAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Wide Raised Lab Stool', values: { colorway: 'obsidian_lab', accentColor: '', seatDiameter: 0.42, hasBackrest: true, hasFootring: true, liftAmount: 0.8, nightMode: false } },
        night_or_state: { label: 'Night Shift Bio-Lab', values: { colorway: 'clinical_teal', accentColor: '#00E5FF', seatDiameter: 0.36, hasBackrest: true, hasFootring: false, liftAmount: 0.4, nightMode: true } },
        alt_silhouette: { label: 'Classic Drafting Stool', values: { colorway: 'sterile_cobalt', accentColor: '#FF9E2C', seatDiameter: 0.38, hasBackrest: false, hasFootring: true, liftAmount: 0.2, nightMode: false } }
    },
    relatedAssets: ['medical_instrument_cart', 'biosafety_lab_bench', 'clinical_wall_cabinet', 'lab_microscope_station'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout, cloneGeoSafe,
        inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_teal', 'sterile_cobalt', 'obsidian_lab'], 'clinical_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatDiameter = clamp(options.seatDiameter, 0.32, 0.42, 0.36);
    const hasBackrest = options.hasBackrest !== undefined ? Boolean(options.hasBackrest) : true;
    const hasFootring = options.hasFootring !== undefined ? Boolean(options.hasFootring) : true;
    const liftAmount = clamp(options.liftAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, seatDiameter, hasBackrest, hasFootring, liftAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        clinical_teal: { cushion: '#2B8A8E', piping: '#E8F3F5', shell: '#EDF2F6', chrome: '#C6D1DC', darkMetal: '#3A434E', rubber: '#282E36', glow: '#00E5FF' },
        sterile_cobalt: { cushion: '#2F6FD6', piping: '#DCE8F8', shell: '#F1F5FA', chrome: '#C2CDD8', darkMetal: '#363E4A', rubber: '#262C34', glow: '#4DE6FF' },
        obsidian_lab: { cushion: '#3E4652', piping: '#D4A24C', shell: '#56606E', chrome: '#B8C4D0', darkMetal: '#262B33', rubber: '#1E2229', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_teal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const S = 1.0;
    const L = strictLayout({
        S,
        rSeat: seatDiameter * 0.5,
        seatThick: 0.072 * S,
        panThick: 0.024 * S,
        rWheel: 0.025 * S,
        wheelW: 0.015 * S,
        wheelSep: 0.020 * S,
        rBase: 0.245 * S,
        hubY: 0.112 * S,
        rHub: 0.046 * S,
        rColOuter: 0.026 * S,
        rColInner: 0.016 * S,
        rFootring: 0.188 * S,
        footringY: 0.185 * S,
        liftOriginY: 0.345 * S,
        liftStroke: 0.065 * S,
        mechH: 0.044 * S,
        swivelLocalY: 0.040 * S,
        cushionTopLocalY: 0.078 * S,
        backW: Math.max(0.28, seatDiameter * 0.86),
        backH: 0.145 * S,
        backLiftY: 0.215 * S,
        hasBackrest,
        hasFootring
    });

    const matCushion = makeMat('mat_stool_cushion', 'cloth_accent', {
        color: pal.cushion, roughness: 0.78, metalness: 0.02, microKind: 'leather'
    });
    const matPiping = makeMat('mat_stool_piping', 'secondary_trim', {
        color: pal.piping, roughness: 0.56, metalness: 0.02
    });
    const matShell = makeMat('mat_stool_shell', 'primary_surface', {
        color: pal.shell, roughness: roleProfile.roughnessLadder.primary || 0.40, metalness: 0.04
    });
    const matChrome = makeMat('mat_stool_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_stool_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
    });
    const matRubber = makeMat('mat_stool_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_stool_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matBadge = makeCanvasDecal('mat_stool_badge', (ctx, w, h) => {
        ctx.fillStyle = '#1E2730';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6CE5F0';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#00E5FF';
        ctx.fillRect(24, 26, 22, h - 52);
        ctx.fillStyle = '#F2F7FA';
        ctx.font = 'bold 42px sans-serif';
        ctx.fillText('LAB-04', 60, 74, w - 84);
        ctx.fillStyle = '#9BC4D4';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('BIO-SAFE · 150KG', 60, 112, w - 84);
    }, { width: 256, height: 144, roughness: 0.32, metalness: 0.10, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_teal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stool_cushion) matByName.mat_stool_cushion.color.set(p.cushion);
        if (matByName.mat_stool_piping) matByName.mat_stool_piping.color.set(p.piping);
        if (matByName.mat_stool_shell) matByName.mat_stool_shell.color.set(p.shell);
        if (matByName.mat_stool_chrome) matByName.mat_stool_chrome.color.set(p.chrome);
        if (matByName.mat_stool_dark_metal) matByName.mat_stool_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_stool_rubber) matByName.mat_stool_rubber.color.set(p.rubber);
        if (matByName.mat_stool_glow) {
            matByName.mat_stool_glow.color.set(g);
            setDayEmissive(matByName.mat_stool_glow, g, 0.25);
            setNightEmissive(matByName.mat_stool_glow, g, 1.55);
        }
    });

    // ---- 1. Five-Star Caster Base & Pneumatic Outer Column ----
    const baseGroup = makeGroup('stool_base_group');
    animGroup.add(baseGroup);

    const hubGeo = makeLatheProfile([
        [0, 0.068 * S], [L.rHub * 0.82, 0.068 * S], [L.rHub, 0.088 * S],
        [L.rHub * 0.96, 0.128 * S], [L.rColOuter + 0.012 * S, 0.146 * S],
        [L.rColOuter + 0.008 * S, 0.156 * S], [0, 0.156 * S]
    ], lodSeg(14, 10));
    const baseHub = markNamedPart(makeMesh('stool_base_hub', bakeConvexEdgeHighlight(hubGeo), matChrome));
    baseGroup.add(baseHub);

    const hubCapGeo = makeLatheProfile([
        [0, 0.148 * S], [L.rColOuter + 0.014 * S, 0.148 * S],
        [L.rColOuter + 0.012 * S, 0.166 * S], [0, 0.166 * S]
    ], lodSeg(12, 8));
    const hubCap = makeMesh('stool_hub_collar', hubCapGeo, matRubber);
    baseGroup.add(hubCap);

    const bossGeoTpl = makeLatheProfile([
        [0, 0.062 * S], [0.022 * S, 0.062 * S], [0.025 * S, 0.082 * S],
        [0.021 * S, 0.098 * S], [0, 0.098 * S]
    ], lodSeg(10, 8));
    const stemGeoTpl = makeLatheProfile([
        [0, 0.036 * S], [0.009 * S, 0.036 * S], [0.009 * S, 0.072 * S], [0, 0.072 * S]
    ], 8);
    const hoodGeoTpl = makeRoundedBox(0.044 * S, 0.034 * S, 0.056 * S, 0.012 * S, 2, 2.35);
    const wheelGeoTpl = makeLatheProfile([
        [0, -L.wheelW * 0.5], [L.rWheel * 0.88, -L.wheelW * 0.5],
        [L.rWheel, -L.wheelW * 0.30], [L.rWheel, L.wheelW * 0.30],
        [L.rWheel * 0.88, L.wheelW * 0.5], [0, L.wheelW * 0.5]
    ], lodSeg(12, 8));
    wheelGeoTpl.rotateZ(Math.PI * 0.5);
    const wheelHubGeoTpl = makeLatheProfile([
        [0, -L.wheelW * 0.54], [L.rWheel * 0.45, -L.wheelW * 0.54],
        [L.rWheel * 0.45, L.wheelW * 0.54], [0, L.wheelW * 0.54]
    ], 8);
    wheelHubGeoTpl.rotateZ(Math.PI * 0.5);

    for (let i = 0; i < 5; i++) {
        const ang = (i * Math.PI * 2) / 5 + Math.PI * 0.1;
        const cosA = Math.cos(ang);
        const sinA = Math.sin(ang);
        const legPts = [
            [cosA * (L.rHub * 0.65), 0.118 * S, sinA * (L.rHub * 0.65)],
            [cosA * (L.rBase * 0.46), 0.106 * S, sinA * (L.rBase * 0.46)],
            [cosA * (L.rBase * 0.82), 0.090 * S, sinA * (L.rBase * 0.82)],
            [cosA * L.rBase, 0.082 * S, sinA * L.rBase]
        ];
        const legGeo = makeTaperedTube(legPts, [0.022 * S, 0.019 * S, 0.017 * S, 0.016 * S], lodSeg(10, 8), lodSeg(8, 6), {
            profile: 'd_trim', aspect: 0.78, normalHint: [0, 1, 0], capEnds: true
        });
        const legMesh = markNamedPart(makeMesh(`stool_star_leg_${i + 1}`, bakeConvexEdgeHighlight(legGeo), matChrome));
        baseGroup.add(legMesh);

        const cx = cosA * L.rBase;
        const cz = sinA * L.rBase;
        const boss = makeMesh(`stool_caster_boss_${i + 1}`, cloneGeoSafe(bossGeoTpl), matDarkMetal);
        boss.position.set(cx, 0, cz);
        const stem = makeMesh(`stool_caster_stem_${i + 1}`, cloneGeoSafe(stemGeoTpl), matChrome);
        stem.position.set(cx, 0, cz);

        const casterGrp = makeGroup(`stool_caster_${i + 1}`);
        casterGrp.position.set(cx, 0, cz);
        casterGrp.rotation.y = -ang + Math.PI * 0.5;
        const hood = makeMesh(`stool_caster_hood_${i + 1}`, cloneGeoSafe(hoodGeoTpl), matShell);
        hood.position.set(0, L.rWheel + 0.014 * S, -0.008 * S);
        casterGrp.add(hood);

        for (const ws of [-1, 1]) {
            const wTag = ws > 0 ? 'l' : 'r';
            const wheel = makeMesh(`stool_caster_wheel_${i + 1}_${wTag}`, cloneGeoSafe(wheelGeoTpl), matRubber);
            wheel.position.set(ws * L.wheelSep * 0.5, L.rWheel, -0.010 * S);
            const wHub = makeMesh(`stool_caster_hub_${i + 1}_${wTag}`, cloneGeoSafe(wheelHubGeoTpl), matChrome);
            wHub.position.set(ws * L.wheelSep * 0.5, L.rWheel, -0.010 * S);
            casterGrp.add(wheel, wHub);
        }
        baseGroup.add(boss, stem, casterGrp);
    }
    bossGeoTpl.dispose();
    stemGeoTpl.dispose();
    hoodGeoTpl.dispose();
    wheelGeoTpl.dispose();
    wheelHubGeoTpl.dispose();

    const colOuterGeo = makeLatheProfile([
        [0, 0.082 * S], [L.rColOuter, 0.082 * S], [L.rColOuter, 0.295 * S],
        [L.rColOuter * 0.88, 0.312 * S], [0, 0.312 * S]
    ], lodSeg(14, 10));
    const colOuter = markNamedPart(makeMesh('stool_piston_outer', colOuterGeo, matDarkMetal));
    baseGroup.add(colOuter);

    const bellowsPts = [[0, 0.258 * S], [L.rColOuter + 0.004 * S, 0.258 * S]];
    for (let r = 0; r < 4; r++) {
        const y0 = (0.262 + r * 0.012) * S;
        bellowsPts.push([L.rColOuter + 0.009 * S, y0 + 0.005 * S]);
        bellowsPts.push([L.rColOuter + 0.003 * S, y0 + 0.011 * S]);
    }
    bellowsPts.push([0, 0.312 * S]);
    const bellowsMesh = makeMesh('stool_piston_bellows', makeLatheProfile(bellowsPts, lodSeg(12, 8)), matRubber);
    baseGroup.add(bellowsMesh);

    if (L.hasFootring) {
        const clampGeo = makeLatheProfile([
            [0, L.footringY - 0.022 * S], [L.rColOuter + 0.014 * S, L.footringY - 0.022 * S],
            [L.rColOuter + 0.016 * S, L.footringY], [L.rColOuter + 0.014 * S, L.footringY + 0.022 * S],
            [0, L.footringY + 0.022 * S]
        ], lodSeg(12, 8));
        const footringClamp = markNamedPart(makeMesh('stool_footring_clamp', clampGeo, matDarkMetal));
        baseGroup.add(footringClamp);

        const ringPts = [];
        const ringSeg = lodSeg(24, 16);
        for (let i = 0; i < ringSeg; i++) {
            const a = (i / ringSeg) * Math.PI * 2;
            ringPts.push([Math.cos(a) * L.rFootring, L.footringY, Math.sin(a) * L.rFootring]);
        }
        const footringGeo = makeTaperedTube(ringPts, 0.0105 * S, ringSeg, lodSeg(8, 6), { closed: true });
        const footringMesh = markNamedPart(makeMesh('stool_footring_hoop', footringGeo, matChrome));
        baseGroup.add(footringMesh);

        const padGeoTpl = makeRoundedBox(0.044 * S, 0.014 * S, 0.024 * S, 0.005 * S, 1, 2.4);
        for (let i = 0; i < 5; i++) {
            const ang = (i * Math.PI * 2) / 5 + Math.PI * 0.3;
            const px = Math.cos(ang) * L.rFootring;
            const pz = Math.sin(ang) * L.rFootring;
            makeStrutBetween(
                `stool_footring_spoke_${i + 1}`,
                [Math.cos(ang) * L.rColOuter, L.footringY, Math.sin(ang) * L.rColOuter],
                [px, L.footringY, pz],
                0.0075 * S, matChrome, { parent: baseGroup, embed: 0.012 * S }
            );
            const pad = makeMesh(`stool_footring_pad_${i + 1}`, cloneGeoSafe(padGeoTpl), matRubber);
            pad.position.set(px, L.footringY + 0.006 * S, pz);
            pad.rotation.y = -ang + Math.PI * 0.5;
            baseGroup.add(pad);
        }
        padGeoTpl.dispose();
    }

    // ---- 2. Pneumatic Lift & Swivel Assembly ----
    const seatLiftPivot = markNamedPart(mountPivotAtLocal('seat_lift_pivot', animGroup, [0, L.liftOriginY, 0], {
        role: 'pneumatic_lift', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, L.liftStroke] }, defaultOpenRatio: liftAmount
    }));
    const seatLiftOff = makeOffsetGroup(seatLiftPivot, 'seat_lift_offset', { pos: [0, liftAmount * L.liftStroke, 0] });

    const rodGeo = makeLatheProfile([
        [0, -0.140 * S], [L.rColInner, -0.140 * S],
        [L.rColInner, 0.044 * S], [0, 0.044 * S]
    ], lodSeg(12, 8));
    const pistonRod = markNamedPart(makeMesh('stool_piston_rod', rodGeo, matChrome));
    seatLiftOff.add(pistonRod);

    const statusRingPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        statusRingPts.push([Math.cos(a) * (L.rColInner + 0.008 * S), 0.022 * S, Math.sin(a) * (L.rColInner + 0.008 * S)]);
    }
    const statusRing = makeMesh('stool_status_led_ring', makeTaperedTube(statusRingPts, 0.004 * S, 16, 6, { closed: true }), matGlow, false);
    seatLiftOff.add(statusRing);

    const seatSwivelPivot = markNamedPart(mountPivotAtLocal('seat_swivel_pivot', seatLiftOff, [0, L.swivelLocalY, 0], {
        role: 'seat_swivel', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));
    const seatSwivelOff = makeOffsetGroup(seatSwivelPivot, 'seat_swivel_offset', { rot: [0, 0, 0] });

    const mechBox = markNamedPart(makeMesh('stool_mech_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, L.mechH, 0.165 * S, 0.012 * S, 2, 2.4)), matDarkMetal));
    mechBox.position.set(0, -0.010 * S, 0);
    const mountPlate = makeMesh('stool_mount_plate', makeRoundedBox(0.185 * S, 0.012 * S, 0.185 * S, 0.006 * S, 1, 2.5), matChrome);
    mountPlate.position.set(0, 0.014 * S, 0);
    seatSwivelOff.add(mechBox, mountPlate);

    const boltGeoTpl = makeLatheProfile([[0, 0], [0.008 * S, 0], [0.008 * S, 0.010 * S], [0, 0.010 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`stool_mech_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cloneGeoSafe(boltGeoTpl), matChrome);
            bolt.position.set(sx * 0.068 * S, 0.002 * S, sz * 0.068 * S);
            seatSwivelOff.add(bolt);
        }
    }
    boltGeoTpl.dispose();

    const knobGeo = makeLatheProfile([
        [0, 0], [0.016 * S, 0], [0.022 * S, 0.010 * S],
        [0.022 * S, 0.026 * S], [0.014 * S, 0.032 * S], [0, 0.032 * S]
    ], 10);
    knobGeo.rotateX(Math.PI * 0.5);
    const tensionKnob = makeMesh('stool_tension_knob', knobGeo, matRubber);
    tensionKnob.position.set(0, -0.012 * S, 0.078 * S);
    seatSwivelOff.add(tensionKnob);

    const hookPts = [[0, -0.012 * S, -0.075 * S], [0, -0.022 * S, -0.102 * S], [0, -0.042 * S, -0.098 * S], [0, -0.036 * S, -0.082 * S]];
    const rearHook = makeMesh('stool_rear_utility_hook', makeTaperedTube(hookPts, 0.0055 * S, 10, 6, { capEnds: true }), matChrome);
    seatSwivelOff.add(rearHook);

    // ---- 3. Pneumatic Height-Adjustment Lever ----
    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', seatSwivelOff, [-0.066 * S, -0.012 * S, 0.015 * S], {
        role: 'height_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-18, 14] }, defaultOpenRatio: liftAmount > 0 ? 0.5 : 0
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [0, 0, liftAmount > 0 ? 0.14 : 0] });
    const leverRodLen = Math.max(0.115 * S, L.rSeat - 0.045 * S);
    makeStrutBetween('stool_lever_rod', [0.012 * S, 0, 0], [-leverRodLen, -0.012 * S, 0.018 * S], 0.006 * S, matChrome, { parent: leverOff, embed: 0.010 * S });
    const leverPaddle = markNamedPart(makeMesh('stool_lever_paddle', bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.016 * S, 0.038 * S, 0.007 * S, 2, 2.3)), matRubber));
    leverPaddle.position.set(-leverRodLen - 0.018 * S, -0.014 * S, 0.020 * S);
    leverOff.add(leverPaddle);

    // ---- 4. Sculpted Ergonomic Seat Pan & Cushion ----
    const panGeo = makeLatheProfile([
        [0, 0.012 * S], [L.rSeat * 0.72, 0.012 * S],
        [L.rSeat * 0.96, 0.022 * S], [L.rSeat * 1.01, 0.036 * S],
        [L.rSeat * 0.96, 0.042 * S], [0, 0.042 * S]
    ], lodSeg(22, 14));
    const seatPan = markNamedPart(makeMesh('stool_seat_pan', bakeConvexEdgeHighlight(panGeo), matShell));
    seatSwivelOff.add(seatPan);

    const cushionGeo = makeLatheProfile([
        [0, 0.032 * S], [L.rSeat * 0.95, 0.032 * S],
        [L.rSeat * 1.01, 0.044 * S], [L.rSeat * 1.02, 0.060 * S],
        [L.rSeat * 0.95, 0.075 * S], [L.rSeat * 0.76, L.cushionTopLocalY + 0.004 * S],
        [L.rSeat * 0.38, L.cushionTopLocalY + 0.001 * S], [0, L.cushionTopLocalY - 0.002 * S]
    ], lodSeg(24, 16));
    const seatCushion = markNamedPart(makeMesh('stool_seat_cushion', cushionGeo, matCushion));
    seatSwivelOff.add(seatCushion);

    const pipingPts = [];
    const pipeSeg = lodSeg(24, 16);
    for (let i = 0; i < pipeSeg; i++) {
        const a = (i / pipeSeg) * Math.PI * 2;
        pipingPts.push([Math.cos(a) * (L.rSeat * 1.005), 0.040 * S, Math.sin(a) * (L.rSeat * 1.005)]);
    }
    const seatPiping = makeMesh('stool_seat_piping', makeTaperedTube(pipingPts, 0.005 * S, pipeSeg, 6, { closed: true }), matPiping);
    seatSwivelOff.add(seatPiping);

    // ---- 5. Optional Articulated Lumbar Backrest & Rear Clinical Badge ----
    if (L.hasBackrest) {
        const backZ = -(L.rSeat + 0.048 * S);
        const spinePts = [
            [0, -0.010 * S, -0.055 * S],
            [0, -0.014 * S, backZ + 0.020 * S],
            [0, 0.025 * S, backZ - 0.010 * S],
            [0, L.backLiftY * 0.56, backZ - 0.014 * S],
            [0, L.backLiftY, backZ + 0.006 * S]
        ];
        const spineGeo = makeTaperedTube(spinePts, [0.016 * S, 0.015 * S, 0.014 * S, 0.013 * S, 0.012 * S], lodSeg(14, 10), 8, {
            profile: 'rect', aspect: 0.52, normalHint: [0, 0, 1], capEnds: true
        });
        const backrestSpine = markNamedPart(makeMesh('stool_backrest_spine', bakeConvexEdgeHighlight(spineGeo), matChrome));
        seatSwivelOff.add(backrestSpine);

        const backrestPivot = markNamedPart(mountPivotAtLocal('backrest_pivot', seatSwivelOff, [0, L.backLiftY, backZ + 0.012 * S], {
            role: 'lumbar_flex', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-12, 16] }
        }));
        const backBracket = makeMesh('stool_backrest_bracket', makeRoundedBox(0.088 * S, 0.068 * S, 0.026 * S, 0.008 * S, 2, 2.4), matDarkMetal);
        backBracket.position.set(0, 0, -0.012 * S);

        const backShellGeo = makeCurvedPatch(L.backW, L.backH, 0.020 * S, -0.036 * S, 0.008 * S, { segX: 12, segY: 6, oval: 0.16 });
        const backShell = markNamedPart(makeMesh('stool_backrest_shell', bakeConvexEdgeHighlight(backShellGeo), matShell));
        backShell.position.set(0, 0.016 * S, 0.002 * S);

        const backPadGeo = makeCurvedPatch(L.backW * 0.90, L.backH * 0.86, 0.026 * S, -0.034 * S, 0.006 * S, { segX: 12, segY: 6, oval: 0.18 });
        const backPad = markNamedPart(makeMesh('stool_backrest_cushion', backPadGeo, matCushion));
        backPad.position.set(0, 0.016 * S, 0.018 * S);

        const grabPts = [
            [-L.backW * 0.30, L.backH * 0.44, -0.012 * S],
            [-L.backW * 0.26, L.backH * 0.54, -0.042 * S],
            [0, L.backH * 0.56, -0.048 * S],
            [L.backW * 0.26, L.backH * 0.54, -0.042 * S],
            [L.backW * 0.30, L.backH * 0.44, -0.012 * S]
        ];
        const grabBar = makeMesh('stool_backrest_grab_bar', makeTaperedTube(grabPts, 0.0085 * S, 12, 8, { capEnds: true }), matChrome);
        backrestPivot.add(backBracket, backShell, backPad, grabBar);

        const plaqueFrame = makeMesh('stool_rear_plaque', makeRoundedBox(0.112 * S, 0.062 * S, 0.010 * S, 0.004 * S, 1, 2.5), matDarkMetal);
        mountOnBounds(plaqueFrame, backShell, '-z', 0.003 * S, [0, -0.008 * S, 0], backrestPivot);
        mountSurfaceDecal('stool_rear_badge_decal', plaqueFrame, matBadge, [0.098 * S, 0.052 * S], {
            face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    } else {
        const plaqueFrame = makeMesh('stool_rear_plaque', makeRoundedBox(0.096 * S, 0.048 * S, 0.010 * S, 0.004 * S, 1, 2.5), matDarkMetal);
        mountOnBounds(plaqueFrame, mechBox, '-z', 0.003 * S, [0, 0.006 * S, 0], seatSwivelOff);
        mountSurfaceDecal('stool_rear_badge_decal', plaqueFrame, matBadge, [0.084 * S, 0.038 * S], {
            face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('seat_point', seatSwivelOff, [0, L.cushionTopLocalY, 0], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small', 'pickup']
    });
    addAutoCollider(baseGroup, { name: 'col_stool_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(seatSwivelOff, { name: 'col_stool_seat', type: 'box', parentNode: seatSwivelOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}