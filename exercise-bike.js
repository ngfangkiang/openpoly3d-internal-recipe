// Asset: exercise_bike | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Pro Spin Exercise Bike with weighted flywheel, articulated resistance lever, crank/pedals, prismatic seat post, telemetry console & gym accessories.

export const meta = {
    id: 'exercise_bike',
    name: 'Pro Spin Exercise Bike',
    pack: 'gym_fitness',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['fitness_cardio', 'adjustable_seat', 'rotary_flywheel', 'telemetry_console'],
    sceneTags: ['exercise_bike', 'spin_bike', 'gym', 'fitness', 'cardio', 'equipment', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_crimson', options: ['obsidian_crimson', 'arctic_cobalt', 'titanium_lime'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 },
        hasConsole: { type: 'boolean', group: 'structure', default: true },
        hasAccessories: { type: 'boolean', group: 'structure', default: true },
        seatAdjust: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Pro Studio Spin Bike', values: { colorway: 'obsidian_crimson', accentColor: '', scale: 1.0, hasConsole: true, hasAccessories: true, seatAdjust: 0.25, nightMode: false } },
        compact_min: { label: 'Compact Minimal Bike', values: { colorway: 'arctic_cobalt', accentColor: '', scale: 0.88, hasConsole: false, hasAccessories: false, seatAdjust: 0.0, nightMode: false } },
        grand_max: { label: 'Tall Pro Performance', values: { colorway: 'titanium_lime', accentColor: '', scale: 1.12, hasConsole: true, hasAccessories: true, seatAdjust: 0.75, nightMode: false } },
        night_or_state: { label: 'Night Studio Session', values: { colorway: 'obsidian_crimson', accentColor: '#00E5FF', scale: 1.0, hasConsole: true, hasAccessories: false, seatAdjust: 0.5, nightMode: true } },
        alt_silhouette: { label: 'Analog Endurance Racer', values: { colorway: 'arctic_cobalt', accentColor: '#FF9E2C', scale: 1.04, hasConsole: false, hasAccessories: true, seatAdjust: 0.5, nightMode: false } }
    },
    relatedAssets: ['treadmill_pro', 'adjustable_weight_bench', 'dumbbell_rack_set', 'rowing_machine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_crimson', 'arctic_cobalt', 'titanium_lime'], 'obsidian_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const S = clamp(options.scale, 0.85, 1.15, 1.0);
    const hasConsole = options.hasConsole !== undefined ? Boolean(options.hasConsole) : true;
    const hasAccessories = options.hasAccessories !== undefined ? Boolean(options.hasAccessories) : true;
    const seatAdjust = clamp(options.seatAdjust, 0.0, 1.0, 0.25);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, scale: S, hasConsole, hasAccessories, seatAdjust, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_crimson: { frame: '#2E343D', dark: '#20242B', chrome: '#C4CFD9', rubber: '#262A30', saddle: '#31363F', accent: '#D63848', glow: '#FF3B5C', bottle: '#D63848' },
        arctic_cobalt: { frame: '#E4EAF0', dark: '#343C47', chrome: '#C8D3DE', rubber: '#272C33', saddle: '#2F3640', accent: '#2F6FD6', glow: '#00E5FF', bottle: '#2F6FD6' },
        titanium_lime: { frame: '#555E6B', dark: '#272C34', chrome: '#CFD8E2', rubber: '#23272D', saddle: '#2D323A', accent: '#7AC938', glow: '#9BFF4A', bottle: '#7AC938' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);
    const accentHex = resolveHex(accentColor, pal.accent);

    const L = strictLayout({
        S,
        stabFrontZ: 0.44 * S,
        stabRearZ: -0.44 * S,
        stabFrontW: 0.54 * S,
        stabRearW: 0.58 * S,
        stabH: 0.056 * S,
        stabD: 0.068 * S,
        footH: 0.026 * S,
        spineY: 0.066 * S,
        bbY: 0.30 * S,
        bbZ: -0.07 * S,
        flyY: 0.36 * S,
        flyZ: 0.35 * S,
        rFlywheel: 0.225 * S,
        flyThick: 0.058 * S,
        headY: 0.72 * S,
        headZ: 0.31 * S,
        seatCollarY: 0.64 * S,
        seatCollarZ: -0.29 * S,
        seatStroke: 0.14 * S,
        stemTopY: 0.96 * S,
        stemTopZ: 0.36 * S,
        crankLen: 0.165 * S,
        crankOffsetX: 0.108 * S,
        smooth: roleProfile.smoothness || 2.55
    });

    const matFrame = makeMat('mat_bike_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.42, metalness: 0.16, hdrMetalness: 0.42,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matDark = makeMat('mat_bike_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.68, metalness: 0.10, hdrMetalness: 0.28,
        microKind: 'rubber', weathering: roleProfile.weatheringPreset
    });
    const matChrome = makeMat('mat_bike_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90,
        microKind: 'metal', aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_bike_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02,
        microKind: 'knurled_grip'
    });
    const matSaddle = makeMat('mat_bike_saddle', 'cloth_accent', {
        color: pal.saddle, roughness: 0.74, metalness: 0.02,
        microKind: 'leather'
    });
    const matAccent = makeMat('mat_bike_accent', 'cloth_accent', {
        color: accentHex, roughness: 0.36, metalness: 0.08
    });
    const matGlass = makeMat('mat_bike_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.24, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_bike_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matScreenDecal = makeCanvasDecal('mat_bike_screen_decal', (ctx, w, h) => {
        ctx.fillStyle = '#0D131C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E2D3D';
        ctx.lineWidth = 4;
        ctx.strokeRect(10, 10, w - 20, h - 20);

        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 24px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('PRO-X TELEMETRY', 28, 46, 260);
        ctx.fillStyle = '#9BFF4A';
        ctx.textAlign = 'right';
        ctx.fillText('ZONE 4', w - 28, 46, 140);

        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 74px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('86', 32, 146, 130);
        ctx.font = 'bold 20px sans-serif';
        ctx.fillStyle = '#8FA4B8';
        ctx.fillText('RPM', 36, 174, 90);

        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 74px sans-serif';
        ctx.fillText('224', 195, 146, 155);
        ctx.font = 'bold 20px sans-serif';
        ctx.fillStyle = '#8FA4B8';
        ctx.fillText('WATTS', 198, 174, 110);

        ctx.fillStyle = '#FF3B6B';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText('152', w - 30, 128, 110);
        ctx.font = 'bold 18px sans-serif';
        ctx.fillStyle = '#8FA4B8';
        ctx.fillText('BPM', w - 30, 154, 90);

        const bars = [0.35, 0.52, 0.68, 0.84, 0.92, 0.76, 0.64, 0.88, 0.95, 0.72];
        const bw = (w - 84) / bars.length;
        for (let i = 0; i < bars.length; i++) {
            const bh = bars[i] * 82;
            ctx.fillStyle = i >= 7 ? '#FF3B6B' : i >= 4 ? '#FF9E2C' : '#00E5FF';
            ctx.fillRect(32 + i * (bw + 3), h - 32 - bh, bw - 4, bh);
        }
    }, {
        width: 512, height: 320, roughness: 0.18, metalness: 0.05, transparent: false,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.15 : 0.35,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.35,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
    });

    const matBrandDecal = makeCanvasDecal('mat_bike_brand_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = accentHex;
        ctx.beginPath();
        ctx.moveTo(14, 24);
        ctx.lineTo(42, 24);
        ctx.lineTo(28, h - 24);
        ctx.lineTo(6, h - 24);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#F2F6FA';
        ctx.font = 'bold 40px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('PRO-X', 54, 78, 190);
        ctx.fillStyle = '#B8C4D0';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('MAG-DRIVE SERIES', 56, 104, 188);
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.1, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_crimson;
        const g = rHex(applied.accentColor, p.glow);
        const a = rHex(applied.accentColor, p.accent);
        if (matByName.mat_bike_frame) matByName.mat_bike_frame.color.set(p.frame);
        if (matByName.mat_bike_dark) matByName.mat_bike_dark.color.set(p.dark);
        if (matByName.mat_bike_chrome) matByName.mat_bike_chrome.color.set(p.chrome);
        if (matByName.mat_bike_saddle) matByName.mat_bike_saddle.color.set(p.saddle);
        if (matByName.mat_bike_accent) matByName.mat_bike_accent.color.set(a);
        if (matByName.mat_bike_glow) {
            matByName.mat_bike_glow.color.set(g);
            setDayEmissive(matByName.mat_bike_glow, g, 0.24);
            setNightEmissive(matByName.mat_bike_glow, g, 1.55);
        }
    });

    // --- 1. Heavy H-Frame Stabilizer Base & Leveling Feet ---
    const stabFront = markNamedPart(makeMesh('stabilizer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.stabFrontW, L.stabH, L.stabD, 0.016 * S, 2, L.smooth)), matDark));
    stabFront.position.set(0, L.footH + L.stabH * 0.5 - 0.006 * S, L.stabFrontZ);
    const stabRear = markNamedPart(makeMesh('stabilizer_rear', bakeConvexEdgeHighlight(makeRoundedBox(L.stabRearW, L.stabH, L.stabD, 0.016 * S, 2, L.smooth)), matDark));
    stabRear.position.set(0, L.footH + L.stabH * 0.5 - 0.006 * S, L.stabRearZ);
    animGroup.add(stabFront, stabRear);

    const footGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.034 * S, 0.014 * S], [0.022 * S, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]], 12);
    const capGeo = makeRoundedBox(0.032 * S, L.stabH + 0.008 * S, L.stabD + 0.008 * S, 0.010 * S, 2, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fFoot = makeMesh(`foot_front_${tag}`, footGeo, matRubber);
        fFoot.position.set(sgn * (L.stabFrontW * 0.5 - 0.055 * S), 0, L.stabFrontZ);
        const rFoot = makeMesh(`foot_rear_${tag}`, footGeo, matRubber);
        rFoot.position.set(sgn * (L.stabRearW * 0.5 - 0.055 * S), 0, L.stabRearZ);
        const fCap = makeMesh(`stab_cap_front_${tag}`, capGeo, matRubber);
        fCap.position.set(sgn * (L.stabFrontW * 0.5 - 0.008 * S), L.footH + L.stabH * 0.5 - 0.006 * S, L.stabFrontZ);
        const rCap = makeMesh(`stab_cap_rear_${tag}`, capGeo, matRubber);
        rCap.position.set(sgn * (L.stabRearW * 0.5 - 0.008 * S), L.footH + L.stabH * 0.5 - 0.006 * S, L.stabRearZ);
        animGroup.add(fFoot, rFoot, fCap, rCap);

        const rollerGeo = makeLatheProfile([[0, -0.012 * S], [0.024 * S, -0.012 * S], [0.026 * S, 0], [0.024 * S, 0.012 * S], [0, 0.012 * S]], 10);
        const roller = makeMesh(`transport_roller_${tag}`, rollerGeo, matAccent);
        roller.rotation.z = -Math.PI * 0.5;
        roller.position.set(sgn * (L.stabFrontW * 0.34), L.footH + 0.024 * S, L.stabFrontZ + L.stabD * 0.5 + 0.008 * S);
        const rollerBracket = makeMesh(`roller_bracket_${tag}`, makeRoundedBox(0.036 * S, 0.032 * S, 0.036 * S, 0.006 * S, 1, 2.5), matChrome);
        rollerBracket.position.set(sgn * (L.stabFrontW * 0.34), L.footH + 0.024 * S, L.stabFrontZ + L.stabD * 0.5 - 0.006 * S);
        animGroup.add(roller, rollerBracket);
        rollerGeo.dispose();
    }
    footGeo.dispose();
    capGeo.dispose();

    const spineBeam = markNamedPart(makeMesh('chassis_spine_beam', bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.072 * S, L.stabFrontZ - L.stabRearZ + 0.02 * S, 0.016 * S, 2, L.smooth)), matFrame));
    spineBeam.position.set(0, L.spineY, 0);
    const spineAccent = makeMesh('chassis_spine_trim', makeRoundedBox(0.104 * S, 0.018 * S, (L.stabFrontZ - L.stabRearZ) * 0.72, 0.006 * S, 1, 2.5), matAccent);
    spineAccent.position.set(0, L.spineY + 0.016 * S, 0);
    animGroup.add(spineBeam, spineAccent);

    // --- 2. Sculpted X-Frame Chassis, Front Fork & Belt Guard ---
    const downTube = markNamedPart(makeStrutBetween('frame_down_tube', [0, L.bbY, L.bbZ], [0, L.headY, L.headZ], [0.038 * S, 0.034 * S], matFrame, { parent: animGroup, embed: 0.025 * S, radialSeg: 12 }));
    const seatTube = markNamedPart(makeStrutBetween('frame_seat_tube', [0, L.bbY, L.bbZ], [0, L.seatCollarY, L.seatCollarZ], [0.038 * S, 0.034 * S], matFrame, { parent: animGroup, embed: 0.025 * S, radialSeg: 12 }));
    makeStrutBetween('frame_top_brace', [0, L.seatCollarY - 0.08 * S, L.seatCollarZ + 0.05 * S], [0, L.headY - 0.12 * S, L.headZ - 0.08 * S], [0.026 * S, 0.026 * S], matFrame, { parent: animGroup, embed: 0.022 * S, radialSeg: 10 });
    makeStrutBetween('frame_bb_pedestal', [0, L.spineY, L.bbZ], [0, L.bbY, L.bbZ], [0.044 * S, 0.040 * S], matDark, { parent: animGroup, embed: 0.022 * S, radialSeg: 12 });
    makeStrutBetween('frame_rear_stay', [0, L.spineY, L.stabRearZ + 0.08 * S], [0, L.seatCollarY - 0.14 * S, L.seatCollarZ + 0.08 * S], [0.024 * S, 0.022 * S], matDark, { parent: animGroup, embed: 0.02 * S, radialSeg: 10 });

    const gussetGeo = makeBeveledExtrude([[0, 0], [0.13 * S, 0], [0.03 * S, 0.14 * S]], 0.042 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.012 * S });
    const gussetFront = makeMesh('frame_gusset_front', gussetGeo, matDark);
    gussetFront.position.set(0, L.spineY + 0.02 * S, L.bbZ - 0.02 * S);
    animGroup.add(gussetFront);
    gussetGeo.dispose();

    const headTubeGeo = makeLatheProfile([[0, -0.075 * S], [0.036 * S, -0.075 * S], [0.038 * S, 0.075 * S], [0, 0.075 * S]], 14);
    const headTube = markNamedPart(makeMesh('frame_head_tube', headTubeGeo, matDark));
    headTube.position.set(0, L.headY, L.headZ);
    headTube.rotation.x = 0.22;
    animGroup.add(headTube);
    headTubeGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const forkPts = [
            [sgn * 0.038 * S, L.headY - 0.05 * S, L.headZ],
            [sgn * 0.054 * S, L.headY - 0.16 * S, L.headZ + 0.035 * S],
            [sgn * 0.056 * S, L.flyY, L.flyZ]
        ];
        const forkBlade = markNamedPart(makeMesh(`front_fork_${tag}`, makeTaperedTube(forkPts, [0.022 * S, 0.020 * S, 0.017 * S], 12, 10, { profile: 'rect', aspect: 1.35 }), matFrame));
        const forkStay = makeStrutBetween(`fork_lower_stay_${tag}`, [sgn * 0.046 * S, L.spineY + 0.01 * S, L.stabFrontZ - 0.06 * S], [sgn * 0.056 * S, L.flyY, L.flyZ], 0.015 * S, matDark, { parent: animGroup, embed: 0.018 * S });
        const dropCap = makeMesh(`fork_dropout_${tag}`, makeRoundedBox(0.022 * S, 0.048 * S, 0.048 * S, 0.008 * S, 1, 2.4), matChrome);
        dropCap.position.set(sgn * 0.060 * S, L.flyY, L.flyZ);
        animGroup.add(forkBlade, dropCap);
    }

    // Belt-drive enclosure guard (+X offset asymmetric hero detail)
    const guardPts = [
        [L.bbZ - 0.08 * S, L.bbY - 0.085 * S],
        [L.flyZ + 0.06 * S, L.flyY - 0.055 * S],
        [L.flyZ + 0.065 * S, L.flyY + 0.055 * S],
        [L.bbZ - 0.06 * S, L.bbY + 0.095 * S],
        [L.bbZ - 0.105 * S, L.bbY + 0.01 * S]
    ];
    const beltGuard = markNamedPart(makeMesh('belt_drive_guard', bakeConvexEdgeHighlight(makeBeveledExtrude(guardPts, 0.048 * S, 0.012 * S, { axis: 'x', cornerRadius: 0.032 * S })), matDark));
    beltGuard.position.set(0.056 * S, 0, 0);
    animGroup.add(beltGuard);
    mountSurfaceDecal('belt_guard_badge_l', beltGuard, matBrandDecal, [0.24 * S, 0.10 * S], { face: '+x', surfaceOffset: 0.0045, offsetUV: [-0.02 * S, 0.01 * S] });

    // --- 3. Spinning Heavy Flywheel (flywheel_pivot) ---
    const flywheelPivot = markNamedPart(mountPivotAtLocal('flywheel_pivot', animGroup, [0, L.flyY, L.flyZ], {
        role: 'flywheel_spin', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] }, idleMotion: { spinRpm: 75, spinAxis: 'x' }
    }));
    const flyHalfT = L.flyThick * 0.5;
    const flyProfile = [
        [0, -flyHalfT],
        [L.rFlywheel * 0.92, -flyHalfT],
        [L.rFlywheel, -flyHalfT * 0.72],
        [L.rFlywheel, flyHalfT * 0.72],
        [L.rFlywheel * 0.92, flyHalfT],
        [0, flyHalfT]
    ];
    const flyMesh = markNamedPart(makeMesh('flywheel_disc', makeLatheProfile(flyProfile, 28), matChrome));
    flyMesh.rotation.z = -Math.PI * 0.5;
    const flyBandGeo = makeLatheProfile([[0, -flyHalfT * 0.42], [L.rFlywheel + 0.005 * S, -flyHalfT * 0.42], [L.rFlywheel + 0.005 * S, flyHalfT * 0.42], [0, flyHalfT * 0.42]], 28);
    const flyBand = makeMesh('flywheel_inertia_band', flyBandGeo, matDark);
    flyBand.rotation.z = -Math.PI * 0.5;
    const flyGlowRing = makeMesh('flywheel_cadence_ring', new THREE.TorusGeometry(L.rFlywheel * 0.66, 0.007 * S, 8, 24), matGlow, false);
    flyGlowRing.rotation.y = Math.PI * 0.5;
    flywheelPivot.add(flyMesh, flyBand, flyGlowRing);
    flyBandGeo.dispose();

    for (let i = 0; i < 5; i++) {
        const ang = (i / 5) * Math.PI * 2;
        const spoke = makeMesh(`flywheel_spoke_${i}`, makeRoundedBox(L.flyThick + 0.006 * S, L.rFlywheel * 0.78, 0.022 * S, 0.006 * S, 1, 2.4), matDark);
        spoke.rotation.x = ang;
        spoke.position.set(0, Math.cos(ang) * L.rFlywheel * 0.36, Math.sin(ang) * L.rFlywheel * 0.36);
        flywheelPivot.add(spoke);
    }
    const flyAxle = makeMesh('flywheel_axle_hub', makeLatheProfile([[0, -0.072 * S], [0.026 * S, -0.072 * S], [0.026 * S, 0.072 * S], [0, 0.072 * S]], 12), matChrome);
    flyAxle.rotation.z = -Math.PI * 0.5;
    flywheelPivot.add(flyAxle);

    // Magnetic brake caliper straddling upper-rear flywheel rim
    const caliperBody = markNamedPart(makeMesh('brake_caliper_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.098 * S, 0.072 * S, 0.088 * S, 0.014 * S, 2, 2.5)), matDark));
    caliperBody.position.set(0, L.flyY + L.rFlywheel * 0.86, L.flyZ - L.rFlywheel * 0.42);
    caliperBody.rotation.x = 0.48;
    const caliperAccent = makeMesh('brake_caliper_plate', makeRoundedBox(0.106 * S, 0.024 * S, 0.056 * S, 0.006 * S, 1, 2.5), matAccent);
    caliperAccent.position.set(0, L.flyY + L.rFlywheel * 0.90, L.flyZ - L.rFlywheel * 0.44);
    caliperAccent.rotation.x = 0.48;
    animGroup.add(caliperBody, caliperAccent);

    // --- 4. Resistance Tension Lever (lever_pivot — hinge_mechanism contract) ---
    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, 0.56 * S, 0.14 * S], {
        role: 'resistance_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-35, 35] }, defaultOpenRatio: seatAdjust
    }));
    const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [(seatAdjust - 0.5) * 0.45, 0, 0] });
    const leverStem = makeMesh('resistance_stem', makeLatheProfile([[0, -0.015 * S], [0.016 * S, -0.015 * S], [0.014 * S, 0.055 * S], [0, 0.055 * S]], 10), matChrome);
    const leverKnob = markNamedPart(makeMesh('resistance_dial_knob', makeLatheProfile([[0, 0.045 * S], [0.032 * S, 0.050 * S], [0.036 * S, 0.078 * S], [0.026 * S, 0.092 * S], [0, 0.094 * S]], 14), matAccent));
    const leverArm = makeMesh('resistance_brake_arm', makeRoundedBox(0.018 * S, 0.020 * S, 0.088 * S, 0.006 * S, 1, 2.4), matDark);
    leverArm.position.set(0, 0.042 * S, -0.040 * S);
    leverOffset.add(leverStem, leverKnob, leverArm);

    const cablePts = [
        [0, 0.54 * S, 0.15 * S],
        [0, 0.58 * S, 0.21 * S],
        [0, L.flyY + L.rFlywheel * 0.90, L.flyZ - L.rFlywheel * 0.44]
    ];
    const brakeCable = makeMesh('brake_tension_cable', makeTaperedTube(cablePts, 0.0065 * S, 10, 6), matRubber);
    animGroup.add(brakeCable);

    // --- 5. Bottom-Bracket Crankset & Counter-Rotating Pedals ---
    const bbHousing = makeMesh('bottom_bracket_shell', makeLatheProfile([[0, -0.085 * S], [0.046 * S, -0.085 * S], [0.046 * S, 0.085 * S], [0, 0.085 * S]], 14), matDark);
    bbHousing.rotation.z = -Math.PI * 0.5;
    bbHousing.position.set(0, L.bbY, L.bbZ);
    animGroup.add(bbHousing);

    const crankPivot = markNamedPart(mountPivotAtLocal('crank_pivot', animGroup, [0, L.bbY, L.bbZ], {
        role: 'crank_spin', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] }, idleMotion: { spinRpm: 60, spinAxis: 'x' }
    }));
    const crankSpindle = makeMesh('crank_spindle', makeLatheProfile([[0, -L.crankOffsetX - 0.01 * S], [0.018 * S, -L.crankOffsetX - 0.01 * S], [0.018 * S, L.crankOffsetX + 0.01 * S], [0, L.crankOffsetX + 0.01 * S]], 10), matChrome);
    crankSpindle.rotation.z = -Math.PI * 0.5;
    crankPivot.add(crankSpindle);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const armY = sgn * L.crankLen * 0.5;
        const armMesh = markNamedPart(makeMesh(`crank_arm_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.crankLen + 0.036 * S, 0.036 * S, 0.009 * S, 2, 2.5)), matChrome));
        armMesh.position.set(sgn * L.crankOffsetX, armY, 0);
        crankPivot.add(armMesh);

        const pedalPivot = markNamedPart(mountPivotAtLocal(`pedal_${tag}_pivot`, crankPivot, [sgn * (L.crankOffsetX + 0.056 * S), sgn * L.crankLen, 0], {
            role: 'pedal_level', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-360, 360] }
        }));
        const pedalAxle = makeMesh(`pedal_axle_${tag}`, makeLatheProfile([[0, -0.058 * S], [0.009 * S, -0.058 * S], [0.009 * S, 0.048 * S], [0, 0.048 * S]], 8), matChrome);
        pedalAxle.rotation.z = -Math.PI * 0.5;
        pedalAxle.position.set(-sgn * 0.018 * S, 0, 0);
        const pedalBody = makeMesh(`pedal_platform_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.098 * S, 0.024 * S, 0.118 * S, 0.007 * S, 2, 2.5)), matDark);
        const pedalCage = makeMesh(`pedal_toe_cage_${tag}`, makeTaperedTube([
            [-0.036 * S, 0.008 * S, 0.015 * S],
            [-0.032 * S, 0.052 * S, 0.058 * S],
            [0, 0.056 * S, 0.072 * S],
            [0.032 * S, 0.052 * S, 0.058 * S],
            [0.036 * S, 0.008 * S, 0.015 * S]
        ], 0.007 * S, 12, 6), matRubber);
        const pedalStrap = makeMesh(`pedal_strap_${tag}`, makeRoundedBox(0.088 * S, 0.012 * S, 0.026 * S, 0.004 * S, 1, 2.4), matAccent);
        pedalStrap.position.set(0, 0.046 * S, 0.022 * S);
        pedalPivot.add(pedalAxle, pedalBody, pedalCage, pedalStrap);
    }

    // --- 6. Prismatic Seat Post & Ergonomic Saddle (seat_post_pivot) ---
    const seatCollar = makeMesh('seat_tube_collar', makeRoundedBox(0.076 * S, 0.054 * S, 0.084 * S, 0.012 * S, 2, 2.5), matDark);
    seatCollar.position.set(0, L.seatCollarY, L.seatCollarZ);
    const seatLockKnob = makeMesh('seat_lock_pop_pin', makeLatheProfile([[0, 0], [0.012 * S, 0], [0.012 * S, 0.028 * S], [0.024 * S, 0.034 * S], [0.022 * S, 0.054 * S], [0, 0.056 * S]], 10), matAccent);
    seatLockKnob.rotation.x = -Math.PI * 0.5;
    seatLockKnob.position.set(0, L.seatCollarY, L.seatCollarZ - 0.036 * S);
    animGroup.add(seatCollar, seatLockKnob);

    const seatPostPivot = markNamedPart(mountPivotAtLocal('seat_post_pivot', animGroup, [0, L.seatCollarY, L.seatCollarZ], {
        role: 'seat_height_slide', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, L.seatStroke] }, defaultOpenRatio: seatAdjust
    }));
    const seatOffset = makeOffsetGroup(seatPostPivot, 'seat_slide_offset', { pos: [0, seatAdjust * L.seatStroke, 0] });
    const seatPostMesh = markNamedPart(makeMesh('seat_post_chrome', makeRoundedBox(0.044 * S, 0.24 * S, 0.052 * S, 0.012 * S, 2, 2.5), matChrome));
    seatPostMesh.position.set(0, 0.06 * S, 0);
    const seatSliderRail = makeMesh('seat_fore_aft_rail', makeRoundedBox(0.052 * S, 0.034 * S, 0.165 * S, 0.010 * S, 2, 2.5), matDark);
    seatSliderRail.position.set(0, 0.175 * S, 0.012 * S);
    const saddleClamp = makeMesh('seat_clamp_block', makeRoundedBox(0.062 * S, 0.036 * S, 0.068 * S, 0.008 * S, 1, 2.4), matChrome);
    saddleClamp.position.set(0, 0.198 * S, 0.01 * S);

    // Sculpted ergonomic racing saddle
    const saddleShape = [
        [-0.030 * S, 0.135 * S],
        [0.030 * S, 0.135 * S],
        [0.055 * S, 0.015 * S],
        [0.098 * S, -0.075 * S],
        [0.062 * S, -0.125 * S],
        [-0.062 * S, -0.125 * S],
        [-0.098 * S, -0.075 * S],
        [-0.055 * S, 0.015 * S]
    ];
    const saddleShell = markNamedPart(makeMesh('saddle_cushion', bakeConvexEdgeHighlight(makeBeveledExtrude(saddleShape, 0.048 * S, 0.018 * S, { axis: 'y', cornerRadius: 0.022 * S })), matSaddle));
    saddleShell.position.set(0, 0.232 * S, 0.015 * S);
    const saddleStripe = makeMesh('saddle_accent_trim', makeRoundedBox(0.030 * S, 0.014 * S, 0.175 * S, 0.006 * S, 1, 2.4), matAccent);
    saddleStripe.position.set(0, 0.258 * S, 0.008 * S);
    seatOffset.add(seatPostMesh, seatSliderRail, saddleClamp, saddleShell, saddleStripe);

    // --- 7. Multi-Grip Aero Handlebars & Stem ---
    const stemPost = markNamedPart(makeStrutBetween('handlebar_stem_post', [0, L.headY - 0.02 * S, L.headZ], [0, L.stemTopY, L.stemTopZ], [0.026 * S, 0.022 * S], matChrome, { parent: animGroup, embed: 0.022 * S, radialSeg: 12 }));
    const stemLock = makeMesh('stem_lock_knob', makeLatheProfile([[0, 0], [0.012 * S, 0], [0.012 * S, 0.025 * S], [0.022 * S, 0.032 * S], [0.020 * S, 0.050 * S], [0, 0.052 * S]], 10), matAccent);
    stemLock.rotation.x = Math.PI * 0.5;
    stemLock.position.set(0, L.headY + 0.025 * S, L.headZ + 0.034 * S);
    const stemClamp = makeMesh('handlebar_clamp_head', makeRoundedBox(0.095 * S, 0.048 * S, 0.068 * S, 0.012 * S, 2, 2.5), matDark);
    stemClamp.position.set(0, L.stemTopY, L.stemTopZ);
    animGroup.add(stemLock, stemClamp);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const barPts = [
            [sgn * 0.032 * S, L.stemTopY, L.stemTopZ],
            [sgn * 0.165 * S, L.stemTopY + 0.012 * S, L.stemTopZ - 0.015 * S],
            [sgn * 0.235 * S, L.stemTopY + 0.048 * S, L.stemTopZ + 0.055 * S],
            [sgn * 0.210 * S, L.stemTopY + 0.098 * S, L.stemTopZ + 0.145 * S],
            [sgn * 0.120 * S, L.stemTopY + 0.105 * S, L.stemTopZ + 0.175 * S]
        ];
        const barMesh = markNamedPart(makeMesh(`handlebar_grip_${tag}`, makeTaperedTube(barPts, 0.019 * S, 18, 10), matRubber));
        const pulsePlate = makeMesh(`pulse_sensor_${tag}`, makeRoundedBox(0.044 * S, 0.040 * S, 0.040 * S, 0.008 * S, 1, 2.4), matChrome);
        pulsePlate.position.set(sgn * 0.115 * S, L.stemTopY + 0.006 * S, L.stemTopZ - 0.008 * S);
        const endPlug = makeMesh(`bar_end_plug_${tag}`, new THREE.SphereGeometry(0.020 * S, 8, 6), matAccent);
        endPlug.position.set(sgn * 0.120 * S, L.stemTopY + 0.105 * S, L.stemTopZ + 0.175 * S);
        animGroup.add(barMesh, pulsePlate, endPlug);
    }

    // --- 8. Telemetry Console & Backlit Display (hasConsole) ---
    if (hasConsole) {
        const consoleGroup = makeOffsetGroup(animGroup, 'console_mount_group', {
            pos: [0, L.stemTopY + 0.115 * S, L.stemTopZ + 0.075 * S],
            rot: [0.46, 0, 0]
        });
        makeStrutBetween('console_neck_arm', [0, L.stemTopY + 0.01 * S, L.stemTopZ + 0.01 * S], [0, L.stemTopY + 0.105 * S, L.stemTopZ + 0.070 * S], 0.016 * S, matDark, { parent: animGroup, embed: 0.018 * S });
        const consoleBody = markNamedPart(makeMesh('telemetry_console_body', bakeConvexEdgeHighlight(makeRoundedBox(0.25 * S, 0.165 * S, 0.036 * S, 0.014 * S, 2, 2.5)), matDark));
        const consoleGlass = makeMesh('telemetry_console_glass', makeRoundedBox(0.215 * S, 0.132 * S, 0.006 * S, 0.004 * S, 1, 2.5), matGlass, false);
        consoleGlass.position.set(0, 0.004 * S, -0.023 * S);
        const consoleLed = makeMesh('console_status_led', makeRoundedBox(0.14 * S, 0.010 * S, 0.008 * S, 0.004 * S, 1, 2.4), matGlow, false);
        consoleLed.position.set(0, 0.068 * S, 0.018 * S);
        const tabletLip = makeMesh('console_tablet_lip', makeRoundedBox(0.18 * S, 0.016 * S, 0.032 * S, 0.005 * S, 1, 2.4), matAccent);
        tabletLip.position.set(0, -0.082 * S, -0.022 * S);
        consoleGroup.add(consoleBody, consoleGlass, consoleLed, tabletLip);
        mountSurfaceDecal('telemetry_screen_decal', consoleBody, matScreenDecal, [0.208 * S, 0.126 * S], {
            face: '-z', surfaceOffset: 0.0045, offsetUV: [0, 0.004 * S]
        });
    }

    // --- 9. Gym Accessories: Bottle Cage + Sports Bottle & Rear Dumbbell Rack (hasAccessories) ---
    if (hasAccessories) {
        // Side water bottle cage mounted on -X side of down-tube (balances +X belt guard)
        const bottleGroup = makeOffsetGroup(animGroup, 'bottle_assembly_group', {
            pos: [-0.072 * S, 0.50 * S, 0.12 * S],
            rot: [0.68, 0, 0.14]
        });
        const cageMount = makeMesh('bottle_cage_mount', makeRoundedBox(0.034 * S, 0.095 * S, 0.024 * S, 0.006 * S, 1, 2.4), matDark);
        cageMount.position.set(0.032 * S, 0, 0);
        const cageRing = makeMesh('bottle_cage_hoop', new THREE.TorusGeometry(0.039 * S, 0.0055 * S, 8, 16), matChrome);
        cageRing.rotation.x = Math.PI * 0.5;
        cageRing.position.set(0, 0.018 * S, 0);
        const bottleProfile = [
            [0, -0.085 * S], [0.034 * S, -0.085 * S], [0.036 * S, -0.065 * S],
            [0.036 * S, 0.035 * S], [0.026 * S, 0.068 * S], [0.028 * S, 0.088 * S], [0, 0.090 * S]
        ];
        const bottleMesh = markNamedPart(makeMesh('sports_water_bottle', makeLatheProfile(bottleProfile, 14), matAccent));
        const bottleCap = makeMesh('sports_bottle_nozzle', makeLatheProfile([[0, 0.086 * S], [0.022 * S, 0.086 * S], [0.016 * S, 0.108 * S], [0.008 * S, 0.122 * S], [0, 0.122 * S]], 10), matDark);
        bottleGroup.add(cageMount, cageRing, bottleMesh, bottleCap);

        // Rear under-saddle twin dumbbell rack + pair of hex dumbbells (back_34 focal detail)
        const rackY = L.seatCollarY - 0.11 * S;
        const rackZ = L.seatCollarZ - 0.068 * S;
        const rackBar = markNamedPart(makeMesh('rear_dumbbell_rack', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.036 * S, 0.056 * S, 0.010 * S, 2, 2.5)), matDark));
        rackBar.position.set(0, rackY, rackZ);
        makeStrutBetween('dumbbell_rack_bridge', [0, rackY, L.seatCollarZ + 0.04 * S], [0, rackY, rackZ], 0.018 * S, matDark, { parent: animGroup, embed: 0.016 * S });
        animGroup.add(rackBar);

        const hexHeadGeo = new THREE.CylinderGeometry(0.034 * S, 0.034 * S, 0.036 * S, 6);
        const dbHandleGeo = makeLatheProfile([[0, -0.062 * S], [0.013 * S, -0.062 * S], [0.013 * S, 0.062 * S], [0, 0.062 * S]], 10);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const dbX = sgn * 0.092 * S;
            const cradle = makeMesh(`dumbbell_cradle_${tag}`, makeRoundedBox(0.052 * S, 0.056 * S, 0.064 * S, 0.010 * S, 1, 2.4), matDark);
            cradle.position.set(dbX, rackY + 0.012 * S, rackZ - 0.012 * S);
            const dbHandle = makeMesh(`dumbbell_handle_${tag}`, dbHandleGeo, matChrome);
            dbHandle.position.set(dbX, rackY + 0.016 * S, rackZ - 0.022 * S);
            const dbTop = makeMesh(`dumbbell_head_top_${tag}`, hexHeadGeo, matRubber);
            dbTop.position.set(dbX, rackY + 0.072 * S, rackZ - 0.022 * S);
            const dbBot = makeMesh(`dumbbell_head_bot_${tag}`, hexHeadGeo, matRubber);
            dbBot.position.set(dbX, rackY - 0.040 * S, rackZ - 0.022 * S);
            animGroup.add(cradle, dbHandle, dbTop, dbBot);
        }
        hexHeadGeo.dispose();
        dbHandleGeo.dispose();
    }

    // --- 10. Sockets & Analytical Colliders ---
    addSocket('seat_point', seatOffset, [0, 0.262 * S, 0.015 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('cup_slot', animGroup, [-0.072 * S, 0.50 * S, 0.12 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('monitor_slot', animGroup, [0, L.stemTopY + 0.115 * S, L.stemTopZ + 0.075 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([stabFront, stabRear, spineBeam, downTube, seatTube, beltGuard], { name: 'col_bike_frame', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([flywheelPivot, stemPost], { name: 'col_bike_front', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addCollider({ name: 'col_bike_seat', type: 'box', parentNode: seatOffset, center: [0, 0.22 * S, 0.015 * S], halfExtents: [0.105 * S, 0.045 * S, 0.145 * S], layer: 'prop' });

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