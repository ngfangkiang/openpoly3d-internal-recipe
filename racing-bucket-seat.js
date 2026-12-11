// Asset: racing_bucket_seat | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Ergonomic reclining sim-racing bucket seat with 5-star caster base, prismatic slider rails, carbon shell & harness slots.
// Rig: hinge_mechanism (seat_slide_pivot, backrest_pivot, lever_pivot) | Sockets: seat_point, top_stack.

export const meta = {
    id: 'racing_bucket_seat',
    name: 'Racing Bucket Seat',
    pack: 'creator_studio',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ergonomic_seating', 'reclining_backrest', 'sliding_rail', 'sim_racing_seat'],
    sceneTags: ['chair', 'seat', 'racing', 'bucket_seat', 'gaming', 'creator_studio', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'apex_crimson', options: ['apex_crimson', 'gt_cobalt', 'stealth_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatWidth: { type: 'number', group: 'proportion', default: 0.54, min: 0.48, max: 0.62, step: 0.02 },
        hasArmrests: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Apex Crimson Hero', values: { colorway: 'apex_crimson', accentColor: '', seatWidth: 0.54, hasArmrests: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Track Shell', values: { colorway: 'gt_cobalt', accentColor: '', seatWidth: 0.48, hasArmrests: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Reclined GT', values: { colorway: 'stealth_gold', accentColor: '', seatWidth: 0.62, hasArmrests: true, openAmount: 0.7, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Sim Cockpit', values: { colorway: 'apex_crimson', accentColor: '#00E5FF', seatWidth: 0.56, hasArmrests: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Armless Circuit Bucket', values: { colorway: 'gt_cobalt', accentColor: '#FF9E2C', seatWidth: 0.52, hasArmrests: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['sim_racing_wheel_rig', 'creator_streaming_desk', 'rgb_studio_monitor_arm', 'pit_lane_helmet_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['apex_crimson', 'gt_cobalt', 'stealth_gold'], 'apex_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatWidth = clamp(options.seatWidth, 0.48, 0.62, 0.54);
    const hasArmrests = options.hasArmrests !== undefined ? Boolean(options.hasArmrests) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, seatWidth, hasArmrests, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        apex_crimson: { leather: '#262A32', accent: '#C93B4B', carbon: '#343A44', steel: '#B8C4D0', darkSteel: '#3A414A', glow: '#FF3B6B' },
        gt_cobalt: { leather: '#242933', accent: '#2F6FD6', carbon: '#313742', steel: '#C2CDD8', darkSteel: '#373F4A', glow: '#00E5FF' },
        stealth_gold: { leather: '#21242B', accent: '#D4A24C', carbon: '#2C313A', steel: '#B2BCC8', darkSteel: '#323842', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.apex_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        seatW: seatWidth * S,
        seatD: 0.52 * S,
        seatTopY: 0.45 * S,
        railY: 0.365 * S,
        railStrokeFwd: 0.07 * S,
        railStrokeBack: 0.06 * S,
        backH: 0.80 * S,
        backThick: 0.095 * S,
        backHingeY: 0.075 * S,
        backHingeZ: -0.215 * S,
        starRadius: 0.33 * S,
        rCaster: 0.032 * S,
        rHub: 0.044 * S,
        rPiston: 0.022 * S,
        hubY: 0.095 * S,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.6, 2.4)
    });

    const matLeather = makeMat('mat_seat_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.76, metalness: 0.03, microKind: 'leather'
    });
    const matAccent = makeMat('mat_seat_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCarbon = makeMat('mat_seat_carbon', 'secondary_trim', {
        color: pal.carbon, roughness: 0.34, metalness: 0.14, microKind: 'carbon_weave',
        clearcoat: 0.35, clearcoatRoughness: 0.22
    });
    const matSteel = makeMat('mat_seat_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkSteel = makeMat('mat_seat_dark_steel', 'metal_hardware', {
        color: pal.darkSteel, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
    });
    const matChrome = makeMat('mat_seat_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_seat_rubber', 'secondary_trim', {
        color: '#1F2329', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_seat_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_seat_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.accent;
        ctx.beginPath();
        ctx.moveTo(w * 0.14, h * 0.24);
        ctx.lineTo(w * 0.86, h * 0.24);
        ctx.lineTo(w * 0.78, h * 0.76);
        ctx.lineTo(w * 0.22, h * 0.76);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = Math.max(4, w * 0.018);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `900 ${Math.round(h * 0.30)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('APEX GT', w * 0.5, h * 0.50, w * 0.56);
    }, { width: 512, height: 256, roughness: 0.58, metalness: 0.08 });

    const matRearBadgeDecal = makeCanvasDecal('mat_seat_rear_badge', (ctx, w, h) => {
        ctx.fillStyle = '#1D2128';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.steel;
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = pal.accent;
        ctx.fillRect(22, 22, 18, h - 44);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = '700 34px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('CARBON-01', 56, h * 0.38, w - 80);
        ctx.fillStyle = '#B8C4D0';
        ctx.font = '600 22px monospace';
        ctx.fillText('FIA-SPEC PRO', 56, h * 0.68, w - 80);
    }, { width: 384, height: 160, roughness: 0.28, metalness: 0.42, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.apex_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_seat_leather) matByName.mat_seat_leather.color.set(p.leather);
        if (matByName.mat_seat_accent) matByName.mat_seat_accent.color.set(p.accent);
        if (matByName.mat_seat_carbon) matByName.mat_seat_carbon.color.set(p.carbon);
        if (matByName.mat_seat_steel) matByName.mat_seat_steel.color.set(p.steel);
        if (matByName.mat_seat_dark_steel) matByName.mat_seat_dark_steel.color.set(p.darkSteel);
        if (matByName.mat_seat_glow) {
            matByName.mat_seat_glow.color.set(g);
            setDayEmissive(matByName.mat_seat_glow, g, 0.20);
            setNightEmissive(matByName.mat_seat_glow, g, 1.45);
        }
    });

    // 1. Five-Star Swivel Base & Dual-Wheel Casters
    const hubGeo = makeLatheProfile([
        [0, 0.068 * S], [L.rHub * 0.85, 0.068 * S], [L.rHub * 1.15, 0.092 * S],
        [L.rHub * 1.05, 0.145 * S], [L.rHub * 0.80, 0.160 * S], [0, 0.160 * S]
    ], 14);
    const hubMesh = markNamedPart(makeMesh('base_center_hub', hubGeo, matDarkSteel));
    animGroup.add(hubMesh);
    hubGeo.dispose();

    const wheelGeo = makeLatheProfile([
        [0, -0.022 * S], [L.rCaster * 0.72, -0.022 * S], [L.rCaster, -0.015 * S],
        [L.rCaster, 0.015 * S], [L.rCaster * 0.72, 0.022 * S], [0, 0.022 * S]
    ], 12);
    const wheelCapGeo = makeLatheProfile([
        [0, -0.024 * S], [L.rCaster * 0.56, -0.024 * S], [L.rCaster * 0.56, 0.024 * S], [0, 0.024 * S]
    ], 10);

    for (let i = 0; i < 5; i++) {
        const ang = (i * Math.PI * 2) / 5 + Math.PI / 5;
        const c = Math.cos(ang);
        const s = Math.sin(ang);
        const tipX = s * L.starRadius;
        const tipZ = c * L.starRadius;
        const spokeGroup = makeGroup(`base_spoke_${i + 1}`);
        const spoke = makeMesh(`base_spoke_arm_${i + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.036 * S, L.starRadius, 0.012 * S, 2, L.smooth)), matSteel);
        spoke.position.set(0, 0, L.starRadius * 0.48);
        spoke.rotation.x = 0.09;
        spokeGroup.position.set(0, L.hubY + 0.018 * S, 0);
        spokeGroup.rotation.y = ang;
        spokeGroup.add(spoke);
        animGroup.add(spokeGroup);

        const stem = makeStrutBetween(`caster_stem_${i + 1}`, [tipX, L.hubY + 0.008 * S, tipZ], [tipX, L.rCaster + 0.012 * S, tipZ], 0.013 * S, matDarkSteel, { parent: animGroup, embed: 0.012 * S });
        const hood = makeMesh(`caster_hood_${i + 1}`, makeRoundedBox(0.056 * S, 0.038 * S, 0.058 * S, 0.012 * S, 1, 2.4), matDarkSteel);
        hood.position.set(tipX, L.rCaster + 0.018 * S, tipZ);
        hood.rotation.y = ang;
        const wheel = makeMesh(`caster_wheel_${i + 1}`, wheelGeo, matRubber);
        wheel.position.set(tipX, L.rCaster, tipZ);
        wheel.rotation.set(0, ang, Math.PI * 0.5);
        const cap = makeMesh(`caster_cap_${i + 1}`, wheelCapGeo, matAccent);
        cap.position.set(tipX, L.rCaster, tipZ);
        cap.rotation.set(0, ang, Math.PI * 0.5);
        animGroup.add(hood, wheel, cap);
        void stem;
    }
    wheelGeo.dispose();
    wheelCapGeo.dispose();

    // Pneumatic Gas-Lift & Under-Seat Tilt Mechanism
    const liftOuterGeo = makeLatheProfile([
        [0, 0.135 * S], [0.034 * S, 0.135 * S], [0.034 * S, 0.255 * S],
        [0.038 * S, 0.262 * S], [0.030 * S, 0.270 * S], [0, 0.270 * S]
    ], 14);
    const liftOuter = markNamedPart(makeMesh('gas_lift_sleeve', liftOuterGeo, matDarkSteel));
    const liftPistonGeo = makeLatheProfile([
        [0, 0.250 * S], [L.rPiston, 0.250 * S], [L.rPiston, 0.345 * S], [0, 0.345 * S]
    ], 12);
    const liftPiston = makeMesh('gas_lift_piston', liftPistonGeo, matChrome);
    animGroup.add(liftOuter, liftPiston);
    liftOuterGeo.dispose();
    liftPistonGeo.dispose();

    const mechBox = markNamedPart(makeMesh('tilt_mechanism_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.068 * S, 0.24 * S, 0.014 * S, 2, L.smooth)), matDarkSteel));
    mechBox.position.set(0, L.railY - 0.034 * S, -0.01 * S);
    const tensionKnobGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.028 * S, 0.018 * S], [0.028 * S, 0.055 * S], [0.018 * S, 0.065 * S], [0, 0.065 * S]
    ], 12);
    const tensionKnob = makeMesh('tilt_tension_knob', tensionKnobGeo, matRubber);
    tensionKnob.position.set(0, L.railY - 0.062 * S, 0.095 * S);
    tensionKnob.rotation.x = Math.PI * 0.72;
    const heightPaddle = makeMesh('height_adjust_paddle', makeRoundedBox(0.08 * S, 0.014 * S, 0.044 * S, 0.005 * S, 1, 2.4), matRubber);
    heightPaddle.position.set(-0.175 * S, L.railY - 0.036 * S, 0.02 * S);
    makeStrutBetween('height_adjust_rod', [-0.08 * S, L.railY - 0.036 * S, 0.02 * S], [-0.155 * S, L.railY - 0.036 * S, 0.02 * S], 0.007 * S, matChrome, { parent: animGroup });
    animGroup.add(mechBox, tensionKnob, heightPaddle);
    tensionKnobGeo.dispose();

    // Fixed Lower Slider Tracks
    const railX = L.seatW * 0.32;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lowerRail = makeMesh(`slider_track_lower_${tag}`, makeRoundedBox(0.034 * S, 0.022 * S, 0.38 * S, 0.005 * S, 1, 2.5), matSteel);
        lowerRail.position.set(sgn * railX, L.railY, 0);
        animGroup.add(lowerRail);
    }
    const crossBarF = makeMesh('slider_crossbar_front', makeRoundedBox(railX * 2 + 0.02 * S, 0.018 * S, 0.034 * S, 0.005 * S, 1, 2.5), matDarkSteel);
    crossBarF.position.set(0, L.railY - 0.006 * S, 0.10 * S);
    const crossBarB = makeMesh('slider_crossbar_rear', makeRoundedBox(railX * 2 + 0.02 * S, 0.018 * S, 0.034 * S, 0.005 * S, 1, 2.5), matDarkSteel);
    crossBarB.position.set(0, L.railY - 0.006 * S, -0.10 * S);
    animGroup.add(crossBarF, crossBarB);

    // 2. Prismatic Sliding Seat Assembly (seat_slide_pivot)
    const seatSlidePivot = markNamedPart(mountPivotAtLocal('seat_slide_pivot', animGroup, [0, L.railY + 0.018 * S, 0], {
        role: 'rail_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.railStrokeBack, L.railStrokeFwd] }, defaultOpenRatio: openAmount
    }));
    const seatSlideOff = makeOffsetGroup(seatSlidePivot, 'seat_slide_offset', [0, 0, 0], [0, 0, openAmount * L.railStrokeFwd * 0.75]);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const upperRail = makeMesh(`slider_track_upper_${tag}`, makeRoundedBox(0.030 * S, 0.020 * S, 0.36 * S, 0.005 * S, 1, 2.5), matDarkSteel);
        upperRail.position.set(sgn * railX, 0, 0);
        seatSlideOff.add(upperRail);
    }

    const slideReleaseBar = makeMesh('slide_release_bar', makeTaperedTube([
        [-railX * 0.82, 0.002 * S, 0.14 * S],
        [-railX * 0.72, -0.012 * S, 0.255 * S],
        [0, -0.015 * S, 0.268 * S],
        [railX * 0.72, -0.012 * S, 0.255 * S],
        [railX * 0.82, 0.002 * S, 0.14 * S]
    ], 0.009 * S, 18, 8), matChrome);
    seatSlideOff.add(slideReleaseBar);

    // Molded Seat Pan & Bolstered Cushion
    const seatLocalTopY = L.seatTopY - (L.railY + 0.018 * S);
    const seatShellPan = markNamedPart(makeMesh('seat_under_shell', bakeConvexEdgeHighlight(makeRoundedBox(L.seatW * 0.94, 0.042 * S, L.seatD * 0.94, 0.016 * S, 2, L.smooth, 1.06)), matCarbon));
    seatShellPan.position.set(0, 0.024 * S, 0.005 * S);

    const seatCenterCushion = markNamedPart(makeMesh('seat_cushion_core', makeRoundedBox(L.seatW * 0.70, 0.072 * S, L.seatD * 0.88, 0.028 * S, 3, 2.2), matLeather));
    seatCenterCushion.position.set(0, seatLocalTopY - 0.026 * S, 0.015 * S);

    const seatQuiltInsert = makeMesh('seat_quilt_insert', makeRoundedBox(L.seatW * 0.48, 0.024 * S, L.seatD * 0.66, 0.010 * S, 2, 2.3), matAccent);
    seatQuiltInsert.position.set(0, seatLocalTopY + 0.004 * S, 0.005 * S);

    const thighFrontRoll = makeMesh('seat_thigh_roll', makeRoundedBox(L.seatW * 0.66, 0.068 * S, 0.115 * S, 0.028 * S, 2, 2.2), matLeather);
    thighFrontRoll.position.set(0, seatLocalTopY - 0.022 * S, L.seatD * 0.41);
    thighFrontRoll.rotation.x = 0.24;
    seatSlideOff.add(seatShellPan, seatCenterCushion, seatQuiltInsert, thighFrontRoll);

    // Thigh Side Bolsters & Piping
    const sideHingePts = [[-0.045 * S, -0.028 * S], [0.055 * S, -0.028 * S], [0.055 * S, 0.028 * S], [0.020 * S, 0.115 * S], [-0.032 * S, 0.115 * S], [-0.045 * S, 0.035 * S]];
    const sideBracketGeo = makeBeveledExtrude(sideHingePts, 0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.008 * S });
    const boltGeo = makeLatheProfile([[0, -0.010 * S], [0.014 * S, -0.010 * S], [0.014 * S, 0.010 * S], [0, 0.010 * S]], 6);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bolsterX = sgn * (L.seatW * 0.42);
        const thighBolster = markNamedPart(makeMesh(`seat_thigh_bolster_${tag}`, makeRoundedBox(0.118 * S, 0.125 * S, L.seatD * 0.88, 0.038 * S, 3, 2.2), matLeather));
        thighBolster.position.set(bolsterX, seatLocalTopY + 0.012 * S, 0.012 * S);
        thighBolster.rotation.z = sgn * -0.26;
        seatSlideOff.add(thighBolster);

        const bolsterPiping = makeMesh(`seat_bolster_piping_${tag}`, makeTaperedTube([
            [bolsterX - sgn * 0.032 * S, seatLocalTopY + 0.068 * S, -L.seatD * 0.36],
            [bolsterX - sgn * 0.038 * S, seatLocalTopY + 0.074 * S, 0.01 * S],
            [bolsterX - sgn * 0.026 * S, seatLocalTopY + 0.052 * S, L.seatD * 0.38]
        ], 0.009 * S, 12, 8), matAccent);
        seatSlideOff.add(bolsterPiping);

        const hingeBracket = makeMesh(`recline_hinge_bracket_${tag}`, sideBracketGeo, matDarkSteel);
        hingeBracket.position.set(sgn * (L.seatW * 0.50 + 0.008 * S), 0.042 * S, L.backHingeZ + 0.01 * S);
        const hingeBolt = makeMesh(`recline_hinge_bolt_${tag}`, boltGeo, matChrome);
        hingeBolt.position.set(sgn * (L.seatW * 0.50 + 0.018 * S), L.backHingeY, L.backHingeZ);
        hingeBolt.rotation.z = Math.PI * 0.5;
        seatSlideOff.add(hingeBracket, hingeBolt);
    }
    sideBracketGeo.dispose();
    boltGeo.dispose();

    // Right-Side Recline Pull Lever (lever_pivot)
    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', seatSlideOff, [-L.seatW * 0.50 - 0.016 * S, 0.048 * S, -0.07 * S], {
        role: 'recline_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-35, 0] }, defaultOpenRatio: openAmount
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [-openAmount * 0.45, 0, 0] });
    const leverArm = makeMesh('recline_lever_arm', makeRoundedBox(0.018 * S, 0.022 * S, 0.115 * S, 0.006 * S, 1, 2.4), matDarkSteel);
    leverArm.position.set(-0.008 * S, 0, 0.048 * S);
    const leverGrip = makeMesh('recline_lever_grip', bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.032 * S, 0.068 * S, 0.010 * S, 2, 2.3)), matAccent);
    leverGrip.position.set(-0.012 * S, 0.004 * S, 0.105 * S);
    leverOff.add(leverArm, leverGrip);

    // Optional 3D Adjustable Racing Armrests
    if (hasArmrests) {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const armX = sgn * (L.seatW * 0.50 + 0.056 * S);
            const armBase = makeStrutBetween(`armrest_bracket_${tag}`, [sgn * (L.seatW * 0.34), 0.016 * S, -0.02 * S], [armX, 0.032 * S, -0.02 * S], 0.018 * S, matDarkSteel, { parent: seatSlideOff, embed: 0.015 * S });
            const armPost = makeStrutBetween(`armrest_post_${tag}`, [armX, 0.025 * S, -0.02 * S], [armX, seatLocalTopY + 0.215 * S, -0.01 * S], [0.022 * S, 0.018 * S], matDarkSteel, { parent: seatSlideOff, embed: 0.015 * S });
            const armCollar = makeMesh(`armrest_collar_${tag}`, makeRoundedBox(0.052 * S, 0.034 * S, 0.056 * S, 0.008 * S, 1, 2.4), matSteel);
            armCollar.position.set(armX, seatLocalTopY + 0.125 * S, -0.014 * S);
            const armPad = markNamedPart(makeMesh(`armrest_pad_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.036 * S, 0.275 * S, 0.014 * S, 2, 2.3)), matRubber));
            armPad.position.set(armX, seatLocalTopY + 0.230 * S, 0.025 * S);
            const armTrigger = makeMesh(`armrest_trigger_${tag}`, makeRoundedBox(0.016 * S, 0.018 * S, 0.044 * S, 0.005 * S, 1, 2.4), matAccent);
            armTrigger.position.set(armX + sgn * 0.044 * S, seatLocalTopY + 0.210 * S, 0.045 * S);
            seatSlideOff.add(armCollar, armPad, armTrigger);
            void armBase;
            void armPost;
        }
    }

    // 3. Reclining Bucket Backrest (backrest_pivot)
    const backrestPivot = markNamedPart(mountPivotAtLocal('backrest_pivot', seatSlideOff, [0, L.backHingeY, L.backHingeZ], {
        role: 'backrest_recline', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-42, 6] }, defaultOpenRatio: openAmount
    }));
    const backrestOff = makeOffsetGroup(backrestPivot, 'backrest_recline_offset', { rot: [-0.14 - openAmount * 0.55, 0, 0] });

    // Rear Sculpted Carbon-Fiber Monocoque Shell & Spine Channel (Back 3/4 Polish)
    const rearShell = markNamedPart(makeMesh('backrest_carbon_shell', bakeConvexEdgeHighlight(makeRoundedBox(L.seatW * 0.84, L.backH * 0.90, 0.048 * S, 0.022 * S, 2, L.smooth, 0.86)), matCarbon));
    rearShell.position.set(0, L.backH * 0.45, -0.034 * S);

    const rearSpineRecess = markNamedPart(makeMesh('backrest_rear_spine_bay', makeRecessedPanel(L.seatW * 0.36, L.backH * 0.62, 0.032 * S, 0.028 * S, 0.016 * S, 0.006 * S, { upAxis: '-z' }), matCarbon));
    rearSpineRecess.position.set(0, L.backH * 0.44, -0.056 * S);

    const rearBadgePlate = makeMesh('backrest_rear_badge_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.062 * S, 0.012 * S, 0.004 * S, 1, 2.5)), matSteel);
    mountOnBounds(rearBadgePlate, rearSpineRecess, '-z', 0.003 * S, [0, L.backH * 0.14, 0], backrestOff);
    mountSurfaceDecal('backrest_rear_badge_decal', rearBadgePlate, matRearBadgeDecal, [0.132 * S, 0.052 * S], { face: '-z', surfaceOffset: 0.0035 * S });

    const rearSpineLed = makeMesh('backrest_rear_led_strip', makeRoundedBox(0.014 * S, L.backH * 0.34, 0.010 * S, 0.004 * S, 1, 2.5), matGlow, false);
    rearSpineLed.position.set(0, L.backH * 0.34, -0.064 * S);
    backrestOff.add(rearShell, rearSpineRecess, rearSpineLed);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const spineRib = makeMesh(`backrest_rear_rib_${tag}`, makeRoundedBox(0.024 * S, L.backH * 0.56, 0.016 * S, 0.006 * S, 1, 2.5), matDarkSteel);
        spineRib.position.set(sgn * (L.seatW * 0.24), L.backH * 0.43, -0.058 * S);
        backrestOff.add(spineRib);
    }

    // Front Backrest Core Cushions & Stepped Ribbed Inserts
    const backCore = markNamedPart(makeMesh('backrest_cushion_core', makeRoundedBox(L.seatW * 0.62, L.backH * 0.72, 0.072 * S, 0.026 * S, 3, 2.2, 0.90), matLeather));
    backCore.position.set(0, L.backH * 0.38, 0.006 * S);
    backrestOff.add(backCore);

    for (let i = 0; i < 3; i++) {
        const ribY = L.backH * (0.24 + i * 0.15);
        const ribW = L.seatW * (0.44 - i * 0.03);
        const rib = makeMesh(`backrest_rib_pad_${i + 1}`, makeRoundedBox(ribW, 0.088 * S, 0.024 * S, 0.010 * S, 2, 2.3), matAccent);
        rib.position.set(0, ribY, 0.036 * S);
        backrestOff.add(rib);
    }

    // Integrated Headrest Crest + 512px Racing Logo Decal
    const headrestMain = markNamedPart(makeMesh('backrest_headrest_crest', makeRoundedBox(L.seatW * 0.48, L.backH * 0.26, 0.086 * S, 0.030 * S, 3, 2.2, 0.82), matLeather));
    headrestMain.position.set(0, L.backH * 0.85, 0.002 * S);
    backrestOff.add(headrestMain);
    mountSurfaceDecal('headrest_crest_decal', headrestMain, matCrestDecal, [L.seatW * 0.34, L.backH * 0.11], {
        face: '+z', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.02 * S], conformToSurface: 'auto'
    });

    // Twin 4-Point Racing Harness Passthrough Bezels
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const slotBezel = markNamedPart(makeMesh(`harness_slot_${tag}`, makeRecessedPanel(0.088 * S, 0.056 * S, 0.082 * S, 0.016 * S, 0.052 * S, 0.006 * S, { upAxis: '+z' }), matCarbon));
        slotBezel.position.set(sgn * (L.seatW * 0.145), L.backH * 0.69, 0.006 * S);
        slotBezel.rotation.z = sgn * -0.10;
        const slotTrim = makeMesh(`harness_slot_trim_${tag}`, makeRoundedBox(0.098 * S, 0.064 * S, 0.014 * S, 0.006 * S, 1, 2.4), matSteel);
        slotTrim.position.set(sgn * (L.seatW * 0.145), L.backH * 0.69, 0.044 * S);
        slotTrim.rotation.z = sgn * -0.10;
        backrestOff.add(slotBezel, slotTrim);
    }

    // Sculpted Side Torso Bolsters, Shoulder Wings & Localized LED Piping
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const torsoBolster = markNamedPart(makeMesh(`backrest_side_bolster_${tag}`, makeRoundedBox(0.115 * S, L.backH * 0.56, 0.132 * S, 0.036 * S, 3, 2.2), matLeather));
        torsoBolster.position.set(sgn * (L.seatW * 0.38), L.backH * 0.33, 0.038 * S);
        torsoBolster.rotation.set(0, sgn * -0.34, sgn * 0.05);

        const shoulderWing = markNamedPart(makeMesh(`backrest_shoulder_wing_${tag}`, makeRoundedBox(0.125 * S, L.backH * 0.25, 0.122 * S, 0.034 * S, 3, 2.2, 0.85), matLeather));
        shoulderWing.position.set(sgn * (L.seatW * 0.42), L.backH * 0.65, 0.036 * S);
        shoulderWing.rotation.set(0, sgn * -0.38, sgn * -0.16);

        const wingPiping = makeMesh(`backrest_wing_piping_${tag}`, makeTaperedTube([
            [sgn * (L.seatW * 0.41), L.backH * 0.10, 0.082 * S],
            [sgn * (L.seatW * 0.43), L.backH * 0.38, 0.094 * S],
            [sgn * (L.seatW * 0.46), L.backH * 0.64, 0.088 * S],
            [sgn * (L.seatW * 0.31), L.backH * 0.84, 0.048 * S]
        ], 0.009 * S, 16, 8), matAccent);

        const wingLed = makeMesh(`backrest_wing_led_${tag}`, makeTaperedTube([
            [sgn * (L.seatW * 0.46), L.backH * 0.48, 0.056 * S],
            [sgn * (L.seatW * 0.49), L.backH * 0.66, 0.052 * S],
            [sgn * (L.seatW * 0.37), L.backH * 0.80, 0.022 * S]
        ], 0.006 * S, 12, 6), matGlow, false);

        backrestOff.add(torsoBolster, shoulderWing, wingPiping, wingLed);
    }

    // Ergonomic Neck Pillow & Lumbar Support Bolster
    const neckPillow = markNamedPart(makeMesh('headrest_neck_pillow', makeRoundedBox(L.seatW * 0.44, 0.115 * S, 0.068 * S, 0.032 * S, 3, 2.2), matAccent));
    neckPillow.position.set(0, L.backH * 0.74, 0.068 * S);
    const neckStrap = makeMesh('headrest_pillow_strap', makeTaperedTube([
        [-L.seatW * 0.16, L.backH * 0.74, 0.048 * S],
        [-L.seatW * 0.25, L.backH * 0.74, -0.028 * S],
        [0, L.backH * 0.74, -0.062 * S],
        [L.seatW * 0.25, L.backH * 0.74, -0.028 * S],
        [L.seatW * 0.16, L.backH * 0.74, 0.048 * S]
    ], 0.008 * S, 18, 6), matRubber);

    const lumbarPillow = markNamedPart(makeMesh('lumbar_support_pillow', makeRoundedBox(L.seatW * 0.54, 0.145 * S, 0.072 * S, 0.034 * S, 3, 2.2), matLeather));
    lumbarPillow.position.set(0, L.backH * 0.16, 0.068 * S);
    const lumbarTrim = makeMesh('lumbar_pillow_trim', makeRoundedBox(L.seatW * 0.46, 0.024 * S, 0.016 * S, 0.006 * S, 1, 2.4), matAccent);
    lumbarTrim.position.set(0, L.backH * 0.16, 0.102 * S);
    backrestOff.add(neckPillow, neckStrap, lumbarPillow, lumbarTrim);

    // 4. Strongly-Bound Sockets & Analytical Colliders
    addSocket('seat_point', seatSlideOff, [0, seatLocalTopY, 0.02 * S], [0, 0, 0], {
        accepts: ['character_driver', 'character_rider', 'prop_small']
    });
    addSocket('top_stack', backrestOff, [0, L.backH * 0.98, 0.0], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider(animGroup, { name: 'col_seat_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(backrestOff, { name: 'col_seat_backrest', type: 'box', parentNode: backrestOff, layer: 'prop' });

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