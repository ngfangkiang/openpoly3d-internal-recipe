// Asset: speedboat_trailer | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Tandem/single-axle galvanized marine boat trailer with optional deep-V sport speedboat & articulated outboard.
// Zero-clipping outboard wheels, carpeted V-bunks, articulated tongue jack, hand winch, LED markers & 512px decals.

export const meta = {
    id: 'speedboat_trailer',
    name: 'Speedboat Trailer',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['towable_trailer', 'boat_carrier', 'rotary_winch'],
    sceneTags: ['vehicle', 'trailer', 'speedboat', 'marine', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'coastal_white', options: ['coastal_white', 'regatta_crimson', 'midnight_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trailerLength: { type: 'number', group: 'proportion', default: 4.8, min: 4.2, max: 5.4, step: 0.3 },
        axleCount: { type: 'select', group: 'structure', default: 'tandem', options: ['tandem', 'single'] },
        hasSpeedboat: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tandem Rig + Speedboat', values: { colorway: 'coastal_white', accentColor: '', trailerLength: 4.8, axleCount: 'tandem', hasSpeedboat: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Single-Axle', values: { colorway: 'regatta_crimson', accentColor: '', trailerLength: 4.2, axleCount: 'single', hasSpeedboat: true, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Offshore Rig', values: { colorway: 'midnight_cobalt', accentColor: '#FF9E2C', trailerLength: 5.4, axleCount: 'tandem', hasSpeedboat: true, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Launch Rig', values: { colorway: 'midnight_cobalt', accentColor: '#00E5FF', trailerLength: 5.1, axleCount: 'tandem', hasSpeedboat: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Empty Boat Trailer', values: { colorway: 'coastal_white', accentColor: '', trailerLength: 4.5, axleCount: 'tandem', hasSpeedboat: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['marina_launch_ramp', 'coastal_pickup_truck', 'harbor_dock_bollard', 'lifeguard_jet_ski'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        buildVehicleWheel, makeFuselageCockpitSection,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeLoftSurface, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['coastal_white', 'regatta_crimson', 'midnight_cobalt'], 'coastal_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trailerLength = clamp(options.trailerLength, 4.2, 5.4, 4.8);
    const axleCount = pick(options.axleCount, ['tandem', 'single'], 'tandem');
    const hasSpeedboat = options.hasSpeedboat !== undefined ? Boolean(options.hasSpeedboat) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, trailerLength, axleCount, hasSpeedboat, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        coastal_white: {
            hull: '#F2F6FA', stripe: '#1E64C8', frame: '#B4BFC9',
            seat: '#E8DFD1', rim: '#C8D3DE', caliper: '#E63946',
            accent: '#00E5FF', cowling: '#242A33', plateCode: 'MARINA 08'
        },
        regatta_crimson: {
            hull: '#C93B4B', stripe: '#F5EFE2', frame: '#9EAAB6',
            seat: '#333942', rim: '#D4A24C', caliper: '#FFBE0B',
            accent: '#FF9E2C', cowling: '#1E222A', plateCode: 'APEX 24'
        },
        midnight_cobalt: {
            hull: '#224A8C', stripe: '#FF9E2C', frame: '#8E9AA8',
            seat: '#E6EEF5', rim: '#B8C4D0', caliper: '#00E5FF',
            accent: '#00E5FF', cowling: '#1A202B', plateCode: 'OCEAN 99'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.coastal_white;
    const accentHex = resolveHex(accentColor, pal.accent);
    const isTandem = axleCount === 'tandem';

    const L = strictLayout({
        S,
        totalLen: trailerLength * S,
        rWheel: 0.33 * S,
        tireW: 0.21 * S,
        frameY: 0.42 * S,
        frameH: 0.11 * S,
        frameW: 1.66 * S,
        railX: 0.79 * S,
        trackHalfW: 0.99 * S,
        rearZ: -trailerLength * 0.47 * S,
        hitchZ: trailerLength * 0.53 * S,
        aFrameStartZ: trailerLength * 0.11 * S,
        tongueJoinZ: trailerLength * 0.37 * S,
        axleCenterZ: -trailerLength * 0.13 * S,
        axleSpacing: 0.78 * S,
        bunkX: 0.41 * S,
        bunkY: 0.585 * S,
        winchPostZ: trailerLength * 0.34 * S,
        boatRearZ: -trailerLength * 0.43 * S,
        boatFrontZ: trailerLength * 0.33 * S,
        boatHalfW: 0.85 * S,
        boatBellyY: 0.45 * S,
        boatChineY: 0.66 * S,
        boatDeckY: 1.05 * S,
        cockpitFloorY: 0.64 * S,
        cockpitRearZ: -trailerLength * 0.26 * S,
        cockpitFrontZ: trailerLength * 0.08 * S,
        isTandem,
        hasSpeedboat
    });

    const matFrame = makeMat('mat_trailer_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matDarkMetal = makeMat('mat_trailer_dark', 'secondary_trim', {
        color: '#2B313B', roughness: 0.56, metalness: 0.44, hdrMetalness: 0.76, microKind: 'metal'
    });
    const matChrome = makeMat('mat_marine_chrome', 'metal_hardware', {
        color: '#DCE5EE', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTire = makeMat('mat_trailer_tire', 'secondary_trim', {
        color: '#1F232A', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_trailer_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_trailer_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_trailer_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.26, metalness: 0.20, aoAxis: 'radial_x'
    });
    const matRubber = makeMat('mat_marine_rubber', 'secondary_trim', {
        color: '#262B33', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matCarpet = makeMat('mat_bunk_carpet', 'cloth_accent', {
        color: '#2C3847', roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matStrap = makeMat('mat_winch_strap', 'cloth_accent', {
        color: '#E07A22', roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matHull = makeMat('mat_boat_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.18, metalness: 0.12, hdrClearcoat: 0.85
    });
    const matStripe = makeMat('mat_boat_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.24, metalness: 0.14, hdrClearcoat: 0.70
    });
    const matCowling = makeMat('mat_outboard_cowl', 'secondary_trim', {
        color: pal.cowling, roughness: 0.22, metalness: 0.18, hdrClearcoat: 0.78
    });
    const matSeat = makeMat('mat_marine_seat', 'cloth_accent', {
        color: pal.seat, roughness: 0.48, metalness: 0.04, microKind: 'leather'
    });
    const matTeak = makeMat('mat_teak_deck', 'wood_natural', {
        color: '#A57242', roughness: 0.70, metalness: 0.02, microKind: 'wood'
    });
    const matPvc = makeMat('mat_guide_pvc', 'primary_surface', {
        color: '#EDF2F7', roughness: 0.42, metalness: 0.04
    });
    const matGlass = makeMat('mat_windshield_glass', 'glass_clear', {
        color: '#6BBDE6', roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matTailLight = makeMat('mat_trailer_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.06,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matAmberLight = makeMat('mat_trailer_amber', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.16, metalness: 0.05,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matAccentLight = makeMat('mat_accent_led', 'emissive_core', {
        color: accentHex, roughness: 0.12, metalness: 0.06,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.5 : 0.30,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.30,
        nightEmissive: accentHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });
    const matNavGreen = makeMat('mat_nav_green', 'emissive_core', {
        color: '#1CE88A', roughness: 0.14, metalness: 0.05,
        emissive: '#1CE88A', emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: '#1CE88A', dayEmissiveIntensity: 0.22,
        nightEmissive: '#1CE88A', nightEmissiveIntensity: 1.35, nightUseAccent: false
    });

    const matPlateDecal = makeCanvasDecal('mat_plate_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F5F7FA';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1B4B9C';
        ctx.fillRect(0, 0, w, h * 0.26);
        ctx.strokeStyle = '#1B4B9C';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MARINE TRAILER', w * 0.5, h * 0.14, w - 48);
        ctx.fillStyle = '#141A24';
        ctx.font = 'bold 92px monospace';
        ctx.fillText(pal.plateCode, w * 0.5, h * 0.62, w - 48);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.12, transparent: false });

    const matDashDecal = makeCanvasDecal('mat_dash_decal', (ctx, w, h) => {
        ctx.fillStyle = '#0D1724';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = accentHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        for (const cx of [w * 0.24, w * 0.76]) {
            ctx.beginPath();
            ctx.arc(cx, h * 0.52, h * 0.34, Math.PI * 0.8, Math.PI * 2.2);
            ctx.strokeStyle = '#2B5B78';
            ctx.lineWidth = 10;
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(cx, h * 0.52, h * 0.34, Math.PI * 0.8, Math.PI * 1.65);
            ctx.strokeStyle = accentHex;
            ctx.lineWidth = 10;
            ctx.stroke();
        }
        ctx.fillStyle = '#12283D';
        ctx.fillRect(w * 0.38, h * 0.22, w * 0.24, h * 0.56);
        ctx.fillStyle = accentHex;
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('42 KTS', w * 0.5, h * 0.44, w * 0.22);
        ctx.fillStyle = '#B8E8FF';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('DEPTH 8.4M', w * 0.5, h * 0.64, w * 0.22);
    }, {
        width: 512, height: 256, roughness: 0.16, metalness: 0.08, transparent: false,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.22,
        nightEmissive: accentHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.coastal_white;
        const ax = rHex(applied.accentColor, p.accent);
        if (matByName.mat_boat_hull) matByName.mat_boat_hull.color.set(p.hull);
        if (matByName.mat_boat_stripe) matByName.mat_boat_stripe.color.set(p.stripe);
        if (matByName.mat_trailer_frame) matByName.mat_trailer_frame.color.set(p.frame);
        if (matByName.mat_marine_seat) matByName.mat_marine_seat.color.set(p.seat);
        if (matByName.mat_trailer_rim) matByName.mat_trailer_rim.color.set(p.rim);
        if (matByName.mat_trailer_caliper) matByName.mat_trailer_caliper.color.set(p.caliper);
        if (matByName.mat_outboard_cowl) matByName.mat_outboard_cowl.color.set(p.cowling);
        if (matByName.mat_accent_led) {
            matByName.mat_accent_led.color.set(ax);
            setDayEmissive(matByName.mat_accent_led, ax, 0.30);
            setNightEmissive(matByName.mat_accent_led, ax, 1.50);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-6, 6], z: [-6, 6] }
    }));

    // ---- 1. Galvanized Steel Trailer Frame (Side Rails, A-Frame Tongue, Crossmembers) ----
    const sideRailLen = L.aFrameStartZ - L.rearZ;
    const sideRailMidZ = (L.aFrameStartZ + L.rearZ) * 0.5;
    const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, L.frameH, sideRailLen, 0.012 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rail = markNamedPart(makeMesh(`trailer_rail_${tag}`, sideRailGeo, matFrame));
        rail.position.set(sgn * L.railX, L.frameY, sideRailMidZ);
        chassisPivot.add(rail);

        makeStrutBetween(`aframe_rail_${tag}`,
            [sgn * L.railX, L.frameY, L.aFrameStartZ - 0.02 * S],
            [sgn * 0.05 * S, L.frameY, L.tongueJoinZ + 0.04 * S],
            0.052 * S, matFrame, { embed: 0.02 * S, radialSeg: 8, parent: chassisPivot });
    }
    sideRailGeo.dispose();

    const tongueLen = L.hitchZ - L.tongueJoinZ + 0.16 * S;
    const tongueBeam = markNamedPart(makeMesh('tongue_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.frameH * 0.96, tongueLen, 0.014 * S, 2, 2.5)), matFrame));
    tongueBeam.position.set(0, L.frameY, (L.hitchZ + L.tongueJoinZ - 0.16 * S) * 0.5);
    const gussetPlate = makeMesh('tongue_gusset_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.024 * S, 0.28 * S, 0.008 * S, 1, 2.4)), matFrame);
    gussetPlate.position.set(0, L.frameY + L.frameH * 0.5 + 0.006 * S, L.tongueJoinZ - 0.04 * S);
    const rearBumper = markNamedPart(makeMesh('rear_cross_bumper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.frameW + 0.06 * S, L.frameH * 1.05, 0.10 * S, 0.014 * S, 2, 2.5)), matFrame));
    rearBumper.position.set(0, L.frameY, L.rearZ + 0.03 * S);
    chassisPivot.add(tongueBeam, gussetPlate, rearBumper);

    // Ball coupler hitch, latch & twin safety chains
    const couplerBody = markNamedPart(makeMesh('hitch_coupler',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.12 * S, 0.24 * S, 0.018 * S, 2, 2.4)), matDarkMetal));
    couplerBody.position.set(0, L.frameY + 0.01 * S, L.hitchZ - 0.04 * S);
    const couplerSocketGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.062 * S, 0.045 * S], [0.052 * S, 0.095 * S], [0, 0.105 * S]], 12);
    const couplerSocket = makeMesh('hitch_ball_cup', couplerSocketGeo, matChrome);
    couplerSocket.position.set(0, L.frameY - 0.04 * S, L.hitchZ + 0.04 * S);
    couplerSocketGeo.dispose();
    const couplerLatch = makeMesh('hitch_latch_lever',
        makeRoundedBox(0.045 * S, 0.032 * S, 0.14 * S, 0.008 * S, 1, 2.4), matBrass);
    couplerLatch.position.set(0, L.frameY + 0.082 * S, L.hitchZ - 0.04 * S);
    couplerLatch.rotation.x = -0.18;
    chassisPivot.add(couplerBody, couplerSocket, couplerLatch);

    for (const sgn of [-1, 1]) {
        const chainGeo = makeTaperedTube([
            [sgn * 0.06 * S, L.frameY - 0.04 * S, L.hitchZ - 0.14 * S],
            [sgn * 0.11 * S, L.frameY - 0.17 * S, L.hitchZ - 0.06 * S],
            [sgn * 0.09 * S, L.frameY - 0.14 * S, L.hitchZ + 0.05 * S]
        ], 0.011 * S, 10, 6);
        chassisPivot.add(makeMesh(`safety_chain_${sgn > 0 ? 'l' : 'r'}`, chainGeo, matChrome));
        chainGeo.dispose();
    }

    // Articulated Swing-Away Tongue Jack (zeroed pivot + offset sink)
    const jackPivot = markNamedPart(mountPivotAtLocal('jack_pivot', chassisPivot, [0.09 * S, L.frameY, L.tongueJoinZ + 0.22 * S], {
        role: 'support_jack', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-90, 0] }
    }));
    const jackOffset = makeOffsetGroup(jackPivot, 'jack_offset', { rot: [hasSpeedboat ? -0.12 : 0, 0, 0] });
    const jackClamp = makeMesh('jack_mount_clamp', makeRoundedBox(0.08 * S, 0.13 * S, 0.12 * S, 0.012 * S, 1, 2.4), matDarkMetal);
    const jackTubeGeo = makeLatheProfile([[0, -0.34 * S], [0.034 * S, -0.34 * S], [0.034 * S, 0.24 * S], [0, 0.25 * S]], 10);
    const jackTube = makeMesh('jack_post_tube', jackTubeGeo, matFrame);
    jackTube.position.set(0.055 * S, 0.02 * S, 0);
    jackTubeGeo.dispose();
    const jackCasterGeo = makeLatheProfile([[0, -0.025 * S], [0.075 * S, -0.025 * S], [0.075 * S, 0.025 * S], [0, 0.025 * S]], 12);
    jackCasterGeo.rotateZ(Math.PI * 0.5);
    const jackCaster = makeMesh('jack_caster_wheel', jackCasterGeo, matRubber);
    jackCaster.position.set(0.055 * S, -0.35 * S, -0.02 * S);
    jackCasterGeo.dispose();
    const jackCrank = makeMesh('jack_crank_handle', makeRoundedBox(0.11 * S, 0.024 * S, 0.028 * S, 0.006 * S, 1, 2.4), matChrome);
    jackCrank.position.set(0.10 * S, 0.27 * S, 0);
    const jackKnob = makeMesh('jack_crank_knob', makeRoundedBox(0.024 * S, 0.065 * S, 0.024 * S, 0.008 * S, 1, 2.4), matRubber);
    jackKnob.position.set(0.15 * S, 0.30 * S, 0);
    jackOffset.add(jackClamp, jackTube, jackCaster, jackCrank, jackKnob);

    // 4 V-Drop Crossmembers + 3 Keel Rollers
    const crossCount = 4;
    const rollerGeo = makeLatheProfile([
        [0, -0.10 * S], [0.048 * S, -0.10 * S], [0.048 * S, -0.07 * S],
        [0.034 * S, 0], [0.048 * S, 0.07 * S], [0.048 * S, 0.10 * S], [0, 0.10 * S]
    ], 12);
    rollerGeo.rotateZ(Math.PI * 0.5);
    for (let i = 0; i < crossCount; i++) {
        const u = i / (crossCount - 1);
        const cz = L.rearZ + 0.34 * S + u * (L.aFrameStartZ - L.rearZ - 0.42 * S);
        const dipY = L.frameY - 0.055 * S;
        makeStrutBetween(`cross_l_${i}`, [L.railX, L.frameY - 0.01 * S, cz], [0, dipY, cz], 0.038 * S, matFrame, { embed: 0.02 * S, radialSeg: 8, parent: chassisPivot });
        makeStrutBetween(`cross_r_${i}`, [-L.railX, L.frameY - 0.01 * S, cz], [0, dipY, cz], 0.038 * S, matFrame, { embed: 0.02 * S, radialSeg: 8, parent: chassisPivot });

        if (i < 3) {
            const rBracket = makeMesh(`keel_roller_bracket_${i}`, makeRoundedBox(0.24 * S, 0.06 * S, 0.06 * S, 0.008 * S, 1, 2.4), matDarkMetal);
            rBracket.position.set(0, dipY + 0.045 * S, cz);
            const roller = makeMesh(`keel_roller_${i}`, rollerGeo, matRubber);
            roller.position.set(0, dipY + 0.095 * S, cz);
            chassisPivot.add(rBracket, roller);
        }
    }
    rollerGeo.dispose();

    // ---- 2. Carpeted Marine Bunk Boards & Riser Brackets ----
    const bunkLen = L.aFrameStartZ - L.rearZ - 0.22 * S;
    const bunkMidZ = (L.aFrameStartZ + L.rearZ) * 0.5;
    const bunkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.065 * S, bunkLen, 0.012 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bunk = markNamedPart(makeMesh(`carpet_bunk_${tag}`, bunkGeo, matCarpet));
        bunk.position.set(sgn * L.bunkX, L.bunkY, bunkMidZ);
        bunk.rotation.z = sgn * 0.26;
        chassisPivot.add(bunk);

        for (let b = 0; b < 3; b++) {
            const bz = L.rearZ + 0.42 * S + b * (bunkLen * 0.42);
            makeStrutBetween(`bunk_riser_${tag}_${b}`,
                [sgn * L.bunkX, L.frameY - 0.03 * S, bz],
                [sgn * L.bunkX, L.bunkY - 0.01 * S, bz],
                0.024 * S, matDarkMetal, { embed: 0.02 * S, radialSeg: 6, parent: chassisPivot });
        }
    }
    bunkGeo.dispose();

    // ---- 3. Winch Post Tower, Bow Stop Roller & Articulated Hand Winch ----
    const winchTopY = L.frameY + 0.68 * S;
    makeStrutBetween('winch_post_main',
        [0, L.frameY + 0.02 * S, L.winchPostZ],
        [0, winchTopY, L.winchPostZ - 0.14 * S],
        0.046 * S, matFrame, { embed: 0.025 * S, radialSeg: 8, parent: chassisPivot });
    makeStrutBetween('winch_post_brace',
        [0, L.frameY + 0.02 * S, L.winchPostZ - 0.34 * S],
        [0, winchTopY - 0.20 * S, L.winchPostZ - 0.10 * S],
        0.028 * S, matFrame, { embed: 0.02 * S, radialSeg: 6, parent: chassisPivot });

    const bowStopArm = makeMesh('bow_stop_arm', makeRoundedBox(0.10 * S, 0.06 * S, 0.22 * S, 0.010 * S, 1, 2.4), matDarkMetal);
    bowStopArm.position.set(0, winchTopY - 0.02 * S, L.winchPostZ - 0.20 * S);
    const bowStopVGeo = makeLatheProfile([[0, -0.07 * S], [0.055 * S, -0.07 * S], [0.032 * S, 0], [0.055 * S, 0.07 * S], [0, 0.07 * S]], 12);
    bowStopVGeo.rotateZ(Math.PI * 0.5);
    const bowStopRoller = markNamedPart(makeMesh('bow_stop_roller', bowStopVGeo, matRubber));
    bowStopRoller.position.set(0, winchTopY - 0.01 * S, L.winchPostZ - 0.28 * S);
    bowStopVGeo.dispose();
    chassisPivot.add(bowStopArm, bowStopRoller);

    const winchPivot = markNamedPart(mountPivotAtLocal('winch_pivot', chassisPivot, [0, winchTopY - 0.18 * S, L.winchPostZ - 0.16 * S], {
        role: 'winch_crank', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    const winchDrumGeo = makeLatheProfile([
        [0, -0.055 * S], [0.072 * S, -0.055 * S], [0.072 * S, -0.042 * S],
        [0.052 * S, -0.042 * S], [0.052 * S, 0.042 * S],
        [0.072 * S, 0.042 * S], [0.072 * S, 0.055 * S], [0, 0.055 * S]
    ], 12);
    winchDrumGeo.rotateZ(Math.PI * 0.5);
    const winchDrum = makeMesh('winch_drum', winchDrumGeo, matDarkMetal);
    winchDrumGeo.dispose();
    const winchStrapRoll = makeMesh('winch_strap_roll', makeRoundedBox(0.068 * S, 0.105 * S, 0.105 * S, 0.038 * S, 2, 2.4), matStrap);
    const winchArm = makeMesh('winch_crank_arm', makeRoundedBox(0.022 * S, 0.16 * S, 0.028 * S, 0.006 * S, 1, 2.4), matChrome);
    winchArm.position.set(0.078 * S, 0.06 * S, 0);
    const winchGrip = makeMesh('winch_crank_grip', makeRoundedBox(0.075 * S, 0.028 * S, 0.028 * S, 0.008 * S, 1, 2.4), matRubber);
    winchGrip.position.set(0.115 * S, 0.13 * S, 0);
    winchPivot.add(winchDrum, winchStrapRoll, winchArm, winchGrip);

    // Winch strap reaching aft to boat bow eye (or latched onto frame)
    makeStrutBetween('winch_strap_line',
        [0, winchTopY - 0.15 * S, L.winchPostZ - 0.19 * S],
        [0, hasSpeedboat ? L.boatChineY + 0.16 * S : L.frameY + 0.06 * S, hasSpeedboat ? L.boatFrontZ - 0.14 * S : L.winchPostZ - 0.34 * S],
        0.014 * S, matStrap, { embed: 0.015 * S, radialSeg: 6, parent: chassisPivot });

    // ---- 4. Hero Asymmetry: Port Spare Wheel (+X) & Starboard Dry-Box (-X) ----
    const spareZ = (L.aFrameStartZ + L.tongueJoinZ) * 0.52;
    const spareX = 0.52 * S;
    makeStrutBetween('spare_carrier_arm',
        [0.40 * S, L.frameY, spareZ],
        [spareX + 0.05 * S, L.frameY + 0.16 * S, spareZ],
        0.028 * S, matDarkMetal, { embed: 0.02 * S, radialSeg: 6, parent: chassisPivot });
    const spareHost = makeOffsetGroup(chassisPivot, 'spare_wheel_mount', { pos: [spareX + 0.12 * S, L.frameY + 0.22 * S, spareZ], rot: [0, 0.26, 0] });
    buildVehicleWheel('spare_wheel', spareHost, {
        scale: S, wheelR: L.rWheel * 0.90, tireW: L.tireW * 0.90, side: 'l'
    }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

    const gearBox = markNamedPart(makeMesh('starboard_gear_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.24 * S, 0.48 * S, 0.022 * S, 2, 2.5)), matDarkMetal));
    gearBox.position.set(-0.46 * S, L.frameY + 0.15 * S, spareZ - 0.04 * S);
    gearBox.rotation.y = -0.34;
    const gearLid = makeMesh('starboard_gear_lid',
        bakeConvexEdgeHighlight(makeRoundedBox(0.335 * S, 0.045 * S, 0.495 * S, 0.014 * S, 2, 2.4)), matFrame);
    gearLid.position.set(-0.46 * S, L.frameY + 0.275 * S, spareZ - 0.04 * S);
    gearLid.rotation.y = -0.34;
    const gearLatch = makeMesh('starboard_gear_latch', makeRoundedBox(0.03 * S, 0.055 * S, 0.07 * S, 0.006 * S, 1, 2.4), matBrass);
    gearLatch.position.set(-0.62 * S, L.frameY + 0.23 * S, spareZ - 0.08 * S);
    gearLatch.rotation.y = -0.34;
    chassisPivot.add(gearBox, gearLid, gearLatch);

    // ---- 5. Axles, Leaf Springs, Sculpted Fenders & Wheels ----
    const axleZList = isTandem
        ? [['f', L.axleCenterZ + L.axleSpacing * 0.5], ['r', L.axleCenterZ - L.axleSpacing * 0.5]]
        : [['r', L.axleCenterZ]];

    for (const [axleTag, zPos] of axleZList) {
        makeStrutBetween(`axle_beam_${axleTag}`,
            [-L.trackHalfW + 0.04 * S, L.rWheel, zPos],
            [L.trackHalfW - 0.04 * S, L.rWheel, zPos],
            0.038 * S, matDarkMetal, { embed: 0.02 * S, radialSeg: 8, parent: chassisPivot });

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const springGeo = makeTaperedTube([
                [sgn * L.railX, L.frameY - 0.04 * S, zPos + 0.28 * S],
                [sgn * L.railX, L.rWheel + 0.03 * S, zPos],
                [sgn * L.railX, L.frameY - 0.04 * S, zPos - 0.28 * S]
            ], 0.022 * S, 8, 6, { profile: 'strap', aspect: 0.55 });
            chassisPivot.add(makeMesh(`leaf_spring_${axleTag}${side}`, springGeo, matDarkMetal));
            springGeo.dispose();

            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, chassisPivot,
                [sgn * L.trackHalfW, L.rWheel, zPos],
                { role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] } }));
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, {
                scale: S, wheelR: L.rWheel, tireW: L.tireW, side
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }

    // Sculpted Wheel Fenders (tandem double-length or single arched) + Step Pads + Amber Markers
    const fenderHalfSpan = isTandem ? (L.axleSpacing * 0.5 + L.rWheel + 0.14 * S) : (L.rWheel + 0.14 * S);
    const fenderTopY = L.rWheel * 2 + 0.095 * S;
    const fenderBotY = L.rWheel - 0.04 * S;
    const fThick = 0.045 * S;
    const fenderPts = [
        [-fenderHalfSpan, fenderBotY],
        [-fenderHalfSpan + 0.16 * S, fenderTopY],
        [fenderHalfSpan - 0.16 * S, fenderTopY],
        [fenderHalfSpan, fenderBotY],
        [fenderHalfSpan - fThick * 1.4, fenderBotY],
        [fenderHalfSpan - 0.18 * S, fenderTopY - fThick],
        [-fenderHalfSpan + 0.18 * S, fenderTopY - fThick],
        [-fenderHalfSpan + fThick * 1.4, fenderBotY]
    ];
    const fenderGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(fenderPts, L.tireW + 0.08 * S, 0.012 * S, {
        axis: 'x', cornerRadius: 0.02 * S, bevelSegments: 2
    }));
    const stepGeo = makeRoundedBox(0.22 * S, 0.028 * S, 0.16 * S, 0.008 * S, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fender = markNamedPart(makeMesh(`wheel_fender_${tag}`, fenderGeo, matFrame));
        fender.position.set(sgn * L.trackHalfW, 0, L.axleCenterZ);
        chassisPivot.add(fender);

        // Inner backing skirt bridging fender cleanly to side rail
        const skirt = makeMesh(`fender_skirt_${tag}`,
            makeRoundedBox(0.08 * S, 0.12 * S, fenderHalfSpan * 1.65, 0.010 * S, 1, 2.4), matDarkMetal);
        skirt.position.set(sgn * (L.railX + 0.05 * S), L.frameY + 0.05 * S, L.axleCenterZ);
        chassisPivot.add(skirt);

        for (const zDir of [-1, 1]) {
            const step = makeMesh(`fender_step_${tag}_${zDir > 0 ? 'f' : 'r'}`, stepGeo, matRubber);
            step.position.set(sgn * (L.trackHalfW - 0.02 * S), L.frameY + 0.04 * S, L.axleCenterZ + zDir * (fenderHalfSpan + 0.05 * S));
            chassisPivot.add(step);

            const marker = makeMesh(`side_marker_${tag}_${zDir > 0 ? 'f' : 'r'}`,
                makeRoundedBox(0.022 * S, 0.032 * S, 0.075 * S, 0.006 * S, 1, 2.4), matAmberLight, false);
            marker.position.set(sgn * (L.trackHalfW + L.tireW * 0.5 + 0.045 * S), fenderTopY - 0.07 * S, L.axleCenterZ + zDir * (fenderHalfSpan - 0.22 * S));
            chassisPivot.add(marker);
        }
    }
    fenderGeo.dispose();
    stepGeo.dispose();

    // ---- 6. Rear Recessed LED Taillights, License Plate & Rear Guide-On Posts ----
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tlBox = makeMesh(`taillight_housing_${tag}`,
            makeRecessedPanel(0.22 * S, 0.11 * S, 0.08 * S, 0.018 * S, 0.032 * S, 0.006 * S), matDarkMetal);
        tlBox.rotation.y = Math.PI;
        tlBox.position.set(sgn * (L.railX - 0.06 * S), L.frameY + 0.01 * S, L.rearZ - 0.015 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`,
            makeRoundedBox(0.165 * S, 0.065 * S, 0.022 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * (L.railX - 0.06 * S), L.frameY + 0.01 * S, L.rearZ - 0.036 * S);
        chassisPivot.add(tlBox, tlLens);

        // Rear Guide-On Posts with white PVC sleeves + top LED caps
        makeStrutBetween(`guide_arm_${tag}`,
            [sgn * L.railX, L.frameY, L.rearZ + 0.12 * S],
            [sgn * (L.railX + 0.22 * S), L.frameY, L.rearZ + 0.12 * S],
            0.024 * S, matFrame, { embed: 0.02 * S, radialSeg: 6, parent: chassisPivot });
        makeStrutBetween(`guide_post_${tag}`,
            [sgn * (L.railX + 0.21 * S), L.frameY - 0.02 * S, L.rearZ + 0.12 * S],
            [sgn * (L.railX + 0.24 * S), L.frameY + 0.88 * S, L.rearZ + 0.12 * S],
            0.030 * S, matPvc, { embed: 0.02 * S, radialSeg: 10, parent: chassisPivot });
        const postCap = makeMesh(`guide_post_cap_${tag}`,
            makeRoundedBox(0.068 * S, 0.055 * S, 0.068 * S, 0.014 * S, 1, 2.4), matAmberLight, false);
        postCap.position.set(sgn * (L.railX + 0.24 * S), L.frameY + 0.90 * S, L.rearZ + 0.12 * S);
        chassisPivot.add(postCap);
    }

    const plateBracket = makeMesh('license_plate_bracket',
        makeRoundedBox(0.32 * S, 0.17 * S, 0.022 * S, 0.006 * S, 1, 2.4), matDarkMetal);
    plateBracket.position.set(0.36 * S, L.frameY - 0.09 * S, L.rearZ - 0.012 * S);
    chassisPivot.add(plateBracket);
    mountSurfaceDecal('license_plate_decal', plateBracket, matPlateDecal, [0.29 * S, 0.145 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: false
    });

    // ---- 7. Optional Deep-V Sport Speedboat & Articulated Outboard Motor ----
    let helmSeatPos = [0, L.bunkY + 0.28 * S, L.axleCenterZ + 0.20 * S];
    let outboardPivot = null;

    if (hasSpeedboat) {
        const bLen = L.boatFrontZ - L.boatRearZ;
        const zAt = (u) => L.boatRearZ + u * bLen;
        const hullPts = [
            [0, 0, zAt(0.00)], [0, 0, zAt(0.06)], [0, 0, zAt(0.18)],
            [0, 0, zAt(0.24)], [0, 0, zAt(0.50)], [0, 0, zAt(0.68)],
            [0, 0, zAt(0.74)], [0, 0, zAt(0.88)], [0, 0, zAt(0.97)], [0, 0, zAt(1.00)]
        ];
        const hullStations = [
            { t: 0.00, profile: makeFuselageCockpitSection(L.boatHalfW * 0.88, L.boatDeckY - 0.06 * S, null, L.boatBellyY + 0.02 * S, 0.62 * S, { closed: true, chineY: L.boatChineY, bellyWidthRatio: 0.22, crownY: L.boatDeckY - 0.04 * S }) },
            { t: 0.06, profile: makeFuselageCockpitSection(L.boatHalfW * 0.92, L.boatDeckY - 0.04 * S, null, L.boatBellyY + 0.01 * S, 0.65 * S, { closed: true, chineY: L.boatChineY, bellyWidthRatio: 0.20, crownY: L.boatDeckY - 0.01 * S }) },
            { t: 0.18, profile: makeFuselageCockpitSection(L.boatHalfW * 0.96, L.boatDeckY - 0.01 * S, null, L.boatBellyY, 0.68 * S, { closed: true, chineY: L.boatChineY, bellyWidthRatio: 0.18, crownY: L.boatDeckY + 0.02 * S }) },
            { t: 0.24, profile: makeFuselageCockpitSection(L.boatHalfW * 0.98, L.boatDeckY, L.cockpitFloorY, L.boatBellyY, L.boatHalfW * 0.78, { chineY: L.boatChineY, sillWidth: 0.11 * S, bellyWidthRatio: 0.16 }) },
            { t: 0.50, profile: makeFuselageCockpitSection(L.boatHalfW, L.boatDeckY + 0.02 * S, L.cockpitFloorY, L.boatBellyY, L.boatHalfW * 0.80, { chineY: L.boatChineY + 0.01 * S, sillWidth: 0.11 * S, bellyWidthRatio: 0.15 }) },
            { t: 0.68, profile: makeFuselageCockpitSection(L.boatHalfW * 0.94, L.boatDeckY + 0.04 * S, L.cockpitFloorY + 0.02 * S, L.boatBellyY + 0.02 * S, L.boatHalfW * 0.72, { chineY: L.boatChineY + 0.03 * S, sillWidth: 0.11 * S, bellyWidthRatio: 0.14 }) },
            { t: 0.74, profile: makeFuselageCockpitSection(L.boatHalfW * 0.86, L.boatDeckY + 0.05 * S, null, L.boatBellyY + 0.05 * S, 0.55 * S, { closed: true, chineY: L.boatChineY + 0.05 * S, bellyWidthRatio: 0.12, crownY: L.boatDeckY + 0.09 * S }) },
            { t: 0.88, profile: makeFuselageCockpitSection(L.boatHalfW * 0.54, L.boatDeckY + 0.07 * S, null, L.boatBellyY + 0.16 * S, 0.30 * S, { closed: true, chineY: L.boatChineY + 0.12 * S, bellyWidthRatio: 0.08, crownY: L.boatDeckY + 0.10 * S }) },
            { t: 0.97, profile: makeFuselageCockpitSection(L.boatHalfW * 0.16, L.boatDeckY + 0.09 * S, null, L.boatBellyY + 0.36 * S, 0.08 * S, { closed: true, chineY: L.boatChineY + 0.24 * S, bellyWidthRatio: 0.05, crownY: L.boatDeckY + 0.10 * S }) },
            { t: 1.00, profile: makeFuselageCockpitSection(0.035 * S, L.boatDeckY + 0.09 * S, null, L.boatDeckY - 0.04 * S, 0.02 * S, { closed: true, chineY: L.boatDeckY + 0.02 * S, bellyWidthRatio: 0.04, crownY: L.boatDeckY + 0.095 * S }) }
        ];
        const hullGeo = makeLoftSurface(hullPts, hullStations, {
            tubularSeg: 28, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
        });
        const boatHull = markNamedPart(makeMesh('speedboat_hull', hullGeo, matHull));
        chassisPivot.add(boatHull);
        hullGeo.dispose();

        // Racing side accent stripes + rub-rail trim
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const rubGeo = makeTaperedTube([
                [sgn * L.boatHalfW * 0.90, L.boatDeckY - 0.05 * S, zAt(0.01)],
                [sgn * L.boatHalfW * 1.01, L.boatDeckY + 0.01 * S, zAt(0.45)],
                [sgn * L.boatHalfW * 0.87, L.boatDeckY + 0.04 * S, zAt(0.74)],
                [sgn * L.boatHalfW * 0.54, L.boatDeckY + 0.065 * S, zAt(0.88)],
                [sgn * 0.03 * S, L.boatDeckY + 0.085 * S, zAt(0.99)]
            ], 0.026 * S, 18, 6);
            chassisPivot.add(makeMesh(`boat_rubrail_${tag}`, rubGeo, matDarkMetal));
            rubGeo.dispose();

            const stripeGeo = makeTaperedTube([
                [sgn * L.boatHalfW * 0.91, L.boatChineY + 0.18 * S, zAt(0.04)],
                [sgn * L.boatHalfW * 1.00, L.boatChineY + 0.22 * S, zAt(0.48)],
                [sgn * L.boatHalfW * 0.84, L.boatChineY + 0.25 * S, zAt(0.75)],
                [sgn * L.boatHalfW * 0.45, L.boatChineY + 0.26 * S, zAt(0.90)]
            ], [0.055 * S, 0.068 * S, 0.045 * S, 0.018 * S], 16, 6, { profile: 'strap', aspect: 0.35 });
            chassisPivot.add(makeMesh(`boat_hull_stripe_${tag}`, stripeGeo, matStripe));
            stripeGeo.dispose();

            // Stainless bow rail + port/starboard navigation lights
            const bowRailGeo = makeTaperedTube([
                [sgn * L.boatHalfW * 0.72, L.boatDeckY + 0.04 * S, zAt(0.74)],
                [sgn * L.boatHalfW * 0.72, L.boatDeckY + 0.14 * S, zAt(0.75)],
                [sgn * L.boatHalfW * 0.44, L.boatDeckY + 0.16 * S, zAt(0.88)],
                [sgn * 0.11 * S, L.boatDeckY + 0.17 * S, zAt(0.96)],
                [sgn * 0.11 * S, L.boatDeckY + 0.08 * S, zAt(0.96)]
            ], 0.013 * S, 12, 6);
            chassisPivot.add(makeMesh(`bow_rail_${tag}`, bowRailGeo, matChrome));
            bowRailGeo.dispose();

            const navLight = makeMesh(`bow_nav_light_${tag}`,
                makeRoundedBox(0.045 * S, 0.036 * S, 0.095 * S, 0.010 * S, 1, 2.4), sgn > 0 ? matTailLight : matNavGreen, false);
            navLight.position.set(sgn * L.boatHalfW * 0.32, L.boatDeckY + 0.105 * S, zAt(0.91));
            chassisPivot.add(navLight);
        }

        // Bow anchor hatch & stainless mooring cleat
        const bowHatch = makeMesh('bow_anchor_hatch',
            makeRoundedBox(0.38 * S, 0.025 * S, 0.44 * S, 0.014 * S, 1, 2.4), matStripe);
        bowHatch.position.set(0, L.boatDeckY + 0.092 * S, zAt(0.82));
        const bowCleat = makeMesh('bow_mooring_cleat',
            makeRoundedBox(0.05 * S, 0.045 * S, 0.16 * S, 0.010 * S, 1, 2.4), matChrome);
        bowCleat.position.set(0, L.boatDeckY + 0.115 * S, zAt(0.94));
        chassisPivot.add(bowHatch, bowCleat);

        // Teak cockpit floor, helm dashboard, steering wheel & bucket seats
        const cockLen = zAt(0.68) - zAt(0.24);
        const cockMidZ = (zAt(0.68) + zAt(0.24)) * 0.5;
        const teakFloor = makeMesh('cockpit_teak_floor',
            makeRoundedBox(L.boatHalfW * 1.48, 0.035 * S, cockLen, 0.010 * S, 1, 2.4), matTeak);
        teakFloor.position.set(0, L.cockpitFloorY + 0.018 * S, cockMidZ);
        chassisPivot.add(teakFloor);

        const dashBezel = markNamedPart(makeMesh('boat_helm_dash',
            bakeConvexEdgeHighlight(makeRoundedBox(L.boatHalfW * 1.46, 0.24 * S, 0.34 * S, 0.028 * S, 2, 2.5)), matDarkMetal));
        dashBezel.position.set(0, L.boatDeckY - 0.06 * S, zAt(0.66));
        chassisPivot.add(dashBezel);
        mountSurfaceDecal('boat_dash_display', dashBezel, matDashDecal, [0.46 * S, 0.14 * S], {
            face: '-z', surfaceOffset: 0.0045, offsetUV: [-0.22 * S, 0.02 * S], conformToSurface: false
        });

        // Sport steering wheel & throttle lever (starboard helm at -X)
        const wheelCol = makeMesh('helm_steer_column', makeRoundedBox(0.065 * S, 0.065 * S, 0.14 * S, 0.018 * S, 1, 2.4), matDarkMetal);
        wheelCol.position.set(-0.28 * S, L.boatDeckY - 0.05 * S, zAt(0.60));
        wheelCol.rotation.x = 0.25;
        const wheelRimGeo = new THREE.TorusGeometry(0.15 * S, 0.018 * S, 8, 18);
        const steerWheel = makeMesh('helm_steer_wheel', wheelRimGeo, matChrome);
        steerWheel.position.set(-0.28 * S, L.boatDeckY - 0.03 * S, zAt(0.575));
        steerWheel.rotation.x = 0.25;
        wheelRimGeo.dispose();
        const throttleKnob = makeMesh('helm_throttle_lever', makeRoundedBox(0.035 * S, 0.13 * S, 0.045 * S, 0.010 * S, 1, 2.4), matChrome);
        throttleKnob.position.set(-0.56 * S, L.boatDeckY - 0.02 * S, zAt(0.58));
        throttleKnob.rotation.x = 0.32;
        chassisPivot.add(wheelCol, steerWheel, throttleKnob);

        // Twin bolstered racing seats + aft bench + rear sunpad
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const seatBase = makeMesh(`boat_seat_base_${tag}`,
                makeRoundedBox(0.44 * S, 0.14 * S, 0.46 * S, 0.028 * S, 2, 2.4), matSeat);
            seatBase.position.set(sgn * 0.30 * S, L.cockpitFloorY + 0.12 * S, zAt(0.48));
            const seatBack = makeMesh(`boat_seat_back_${tag}`,
                makeRoundedBox(0.42 * S, 0.44 * S, 0.11 * S, 0.028 * S, 2, 2.4), matSeat);
            seatBack.position.set(sgn * 0.30 * S, L.cockpitFloorY + 0.36 * S, zAt(0.42));
            seatBack.rotation.x = -0.18;
            const seatStripe = makeMesh(`boat_seat_accent_${tag}`,
                makeRoundedBox(0.16 * S, 0.34 * S, 0.035 * S, 0.012 * S, 1, 2.4), matStripe);
            seatStripe.position.set(sgn * 0.30 * S, L.cockpitFloorY + 0.38 * S, zAt(0.432));
            seatStripe.rotation.x = -0.18;
            chassisPivot.add(seatBase, seatBack, seatStripe);
        }
        helmSeatPos = [-0.30 * S, L.cockpitFloorY + 0.20 * S, zAt(0.48)];

        const aftBench = makeMesh('boat_aft_bench',
            bakeConvexEdgeHighlight(makeRoundedBox(L.boatHalfW * 1.44, 0.22 * S, 0.38 * S, 0.032 * S, 2, 2.5)), matSeat);
        aftBench.position.set(0, L.cockpitFloorY + 0.14 * S, zAt(0.28));
        const sunpad = makeMesh('boat_aft_sunpad',
            bakeConvexEdgeHighlight(makeRoundedBox(L.boatHalfW * 1.48, 0.095 * S, 0.52 * S, 0.028 * S, 2, 2.5)), matSeat);
        sunpad.position.set(0, L.boatDeckY + 0.02 * S, zAt(0.12));
        chassisPivot.add(aftBench, sunpad);

        // Wrap-Around Aerodynamic Tinted Windshield
        const wsFrameGeo = makeTaperedTube([
            [-L.boatHalfW * 0.84, L.boatDeckY + 0.02 * S, zAt(0.50)],
            [-L.boatHalfW * 0.78, L.boatDeckY + 0.32 * S, zAt(0.58)],
            [0, L.boatDeckY + 0.34 * S, zAt(0.68)],
            [L.boatHalfW * 0.78, L.boatDeckY + 0.32 * S, zAt(0.58)],
            [L.boatHalfW * 0.84, L.boatDeckY + 0.02 * S, zAt(0.50)]
        ], 0.022 * S, 20, 6);
        chassisPivot.add(markNamedPart(makeMesh('boat_windshield_frame', wsFrameGeo, matDarkMetal)));
        wsFrameGeo.dispose();

        const wsGlassGeo = makeLoftSurface([
            [-L.boatHalfW * 0.82, L.boatDeckY + 0.02 * S, zAt(0.51)],
            [-L.boatHalfW * 0.76, L.boatDeckY + 0.03 * S, zAt(0.62)],
            [0, L.boatDeckY + 0.06 * S, zAt(0.75)],
            [L.boatHalfW * 0.76, L.boatDeckY + 0.03 * S, zAt(0.62)],
            [L.boatHalfW * 0.82, L.boatDeckY + 0.02 * S, zAt(0.51)]
        ], [
            { t: 0.0, profile: [[0, 0], [0.012 * S, 0], [0.012 * S, 0.28 * S], [0, 0.28 * S]] },
            { t: 0.25, profile: [[0, 0], [0.012 * S, 0], [0.012 * S, 0.30 * S], [0, 0.30 * S]] },
            { t: 0.5, profile: [[0, 0], [0.012 * S, 0], [0.012 * S, 0.30 * S], [0, 0.30 * S]] },
            { t: 0.75, profile: [[0, 0], [0.012 * S, 0], [0.012 * S, 0.30 * S], [0, 0.30 * S]] },
            { t: 1.0, profile: [[0, 0], [0.012 * S, 0], [0.012 * S, 0.28 * S], [0, 0.28 * S]] }
        ], { tubularSeg: 18, normalHint: [0, 0, -1], binormalHint: [0, 1, 0] });
        const wsGlass = markNamedPart(makeMesh('boat_windshield_glass', wsGlassGeo, matGlass, false));
        chassisPivot.add(wsGlass);
        wsGlassGeo.dispose();

        // Wakeboard Sport Arch + Top Anchor Light
        const archGeo = makeTaperedTube([
            [-L.boatHalfW * 0.82, L.boatDeckY, zAt(0.32)],
            [-L.boatHalfW * 0.72, L.boatDeckY + 0.76 * S, zAt(0.24)],
            [0, L.boatDeckY + 0.84 * S, zAt(0.22)],
            [L.boatHalfW * 0.72, L.boatDeckY + 0.76 * S, zAt(0.24)],
            [L.boatHalfW * 0.82, L.boatDeckY, zAt(0.32)]
        ], 0.026 * S, 20, 8);
        chassisPivot.add(markNamedPart(makeMesh('wakeboard_sport_arch', archGeo, matChrome)));
        archGeo.dispose();
        const anchorLight = makeMesh('arch_anchor_light',
            makeRoundedBox(0.11 * S, 0.045 * S, 0.085 * S, 0.014 * S, 1, 2.4), matAccentLight, false);
        anchorLight.position.set(0, L.boatDeckY + 0.875 * S, zAt(0.22));
        chassisPivot.add(anchorLight);

        // Articulated Outboard Motor (outboard_pivot -> propeller_pivot)
        outboardPivot = markNamedPart(mountPivotAtLocal('outboard_pivot', chassisPivot, [0, L.boatDeckY - 0.12 * S, L.boatRearZ + 0.04 * S], {
            role: 'outboard_tilt', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-8, 45], y: [-30, 30] }
        }));
        const obOffset = makeOffsetGroup(outboardPivot, 'outboard_tilt_offset', { rot: [0.34, 0, 0] });
        const obBracket = makeMesh('outboard_transom_clamp',
            makeRoundedBox(0.24 * S, 0.22 * S, 0.14 * S, 0.016 * S, 1, 2.4), matDarkMetal);
        obBracket.position.set(0, -0.02 * S, -0.04 * S);
        const obCowl = markNamedPart(makeMesh('outboard_cowling',
            bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.42 * S, 0.46 * S, 0.068 * S, 2, 2.4, 0.88)), matCowling));
        obCowl.position.set(0, 0.14 * S, -0.22 * S);
        const obStripe = makeMesh('outboard_cowl_stripe',
            makeRoundedBox(0.335 * S, 0.065 * S, 0.34 * S, 0.014 * S, 1, 2.4), matStripe);
        obStripe.position.set(0, 0.16 * S, -0.24 * S);
        const obLeg = makeMesh('outboard_mid_leg',
            bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.44 * S, 0.22 * S, 0.022 * S, 2, 2.5)), matDarkMetal);
        obLeg.position.set(0, -0.24 * S, -0.18 * S);
        const obCavPlate = makeMesh('outboard_cavitation_plate',
            makeRoundedBox(0.26 * S, 0.024 * S, 0.28 * S, 0.008 * S, 1, 2.4), matDarkMetal);
        obCavPlate.position.set(0, -0.36 * S, -0.22 * S);
        const obLowerGeo = makeLatheProfile([[0, -0.20 * S], [0.055 * S, -0.16 * S], [0.062 * S, 0.06 * S], [0.042 * S, 0.14 * S], [0, 0.16 * S]], 10);
        obLowerGeo.rotateX(Math.PI * 0.5);
        const obLower = makeMesh('outboard_gearcase', obLowerGeo, matDarkMetal);
        obLower.position.set(0, -0.44 * S, -0.20 * S);
        obLowerGeo.dispose();
        const obSkeg = makeMesh('outboard_skeg_fin',
            makeRoundedBox(0.020 * S, 0.14 * S, 0.16 * S, 0.006 * S, 1, 2.4), matDarkMetal);
        obSkeg.position.set(0, -0.52 * S, -0.20 * S);
        obOffset.add(obBracket, obCowl, obStripe, obLeg, obCavPlate, obLower, obSkeg);

        const propPivot = markNamedPart(mountPivotAtLocal('propeller_pivot', obOffset, [0, -0.44 * S, -0.36 * S], {
            role: 'propeller_spin', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
        }));
        const propHubGeo = makeLatheProfile([[0, -0.04 * S], [0.034 * S, -0.03 * S], [0.042 * S, 0.05 * S], [0, 0.05 * S]], 10);
        propHubGeo.rotateX(Math.PI * 0.5);
        propPivot.add(makeMesh('propeller_hub', propHubGeo, matChrome));
        propHubGeo.dispose();
        const bladeGeo = makeBeveledExtrude([[0, 0], [0.045 * S, 0.03 * S], [0.055 * S, 0.11 * S], [0.015 * S, 0.135 * S], [-0.025 * S, 0.09 * S], [-0.018 * S, 0.02 * S]], 0.010 * S, 0.003 * S, { cornerRadius: 0.008 * S });
        for (let b = 0; b < 3; b++) {
            const blade = makeMesh(`propeller_blade_${b}`, bladeGeo, matChrome);
            blade.rotation.z = (b * Math.PI * 2) / 3;
            blade.rotation.y = 0.42;
            propPivot.add(blade);
        }
        bladeGeo.dispose();

        // Twin rear tie-down ratchet straps anchoring boat transom to trailer bumper
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`transom_tiedown_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * 0.62 * S, L.frameY + 0.04 * S, L.rearZ + 0.04 * S],
                [sgn * 0.60 * S, L.boatChineY + 0.16 * S, L.boatRearZ + 0.04 * S],
                0.014 * S, matStrap, { embed: 0.015 * S, radialSeg: 6, parent: chassisPivot });
        }
    }

    // ---- 8. Strongly-Bound Sockets & Analytical Physics Colliders ----
    addSocket('driver_seat', chassisPivot, helmSeatPos, [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_slot_1', chassisPivot, [-0.46 * S, L.frameY + 0.30 * S, spareZ - 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tool'] });
    addSocket('thruster_fx', outboardPivot || chassisPivot, outboardPivot ? [0, -0.44 * S, -0.42 * S] : [0, L.frameY, L.rearZ - 0.08 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(chassisPivot, { name: 'col_trailer_rig', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    const wheelbaseMeters = isTandem ? L.axleSpacing : (L.hitchZ - L.axleCenterZ);

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number(wheelbaseMeters.toFixed(4))
        }
    });
}