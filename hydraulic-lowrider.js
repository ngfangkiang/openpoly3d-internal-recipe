// Asset: hydraulic_lowrider | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Iconic 1960s-inspired stylized hero hydraulic lowrider with telescoping chrome suspension rams,
// articulated doors & hydraulic-pump trunk bay, gold wire-spoke whitewall wheels, and 512px pinstripe decals.

export const meta = {
    id: 'hydraulic_lowrider',
    name: 'Hydraulic Lowrider',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'hydraulic_suspension'],
    sceneTags: ['vehicle', 'car', 'lowrider', 'hydraulic', 'classic', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'candy_magenta', options: ['candy_magenta', 'emerald_gold', 'midnight_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hasContinentalKit: { type: 'boolean', group: 'structure', default: true },
        hydraulicLift: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.25 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Candy Show Cruiser', values: { colorway: 'candy_magenta', accentColor: '', hasContinentalKit: true, hydraulicLift: 0.25, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Slammed Street Coupe', values: { colorway: 'emerald_gold', accentColor: '', hasContinentalKit: false, hydraulicLift: 0.0, openAmount: 0.0, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Full Hop Showstop', values: { colorway: 'candy_magenta', accentColor: '#FF9E2C', hasContinentalKit: true, hydraulicLift: 0.75, openAmount: 0.75, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Midnight Boulevard', values: { colorway: 'midnight_cobalt', accentColor: '#00E5FF', hasContinentalKit: true, hydraulicLift: 0.5, openAmount: 0.0, nightMode: true, scale: 0.96 } },
        alt_silhouette: { label: 'Three-Wheel Hopper', values: { colorway: 'emerald_gold', accentColor: '#FF3B6B', hasContinentalKit: false, hydraulicLift: 1.0, openAmount: 0.5, nightMode: false, scale: 1.04 } }
    },
    relatedAssets: ['classic_muscle_coupe', 'west_coast_boulevard_road', 'custom_garage_lift', 'street_cruiser_driver'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior, buildTelescopingPiston,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['candy_magenta', 'emerald_gold', 'midnight_cobalt'], 'candy_magenta');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hasContinentalKit = options.hasContinentalKit !== undefined ? Boolean(options.hasContinentalKit) : true;
    const hydraulicLift = clamp(options.hydraulicLift, 0.0, 1.0, 0.25);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hasContinentalKit, hydraulicLift, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        candy_magenta: { body: '#A81D5A', roof: '#FFF3E4', trim: '#25212A', interior: '#7E1B3A', gold: '#E0AE46', neon: '#FF3B9A', stripe: '#F6D365' },
        emerald_gold: { body: '#1A6B4A', roof: '#F5EFE0', trim: '#1D2421', interior: '#5C3A21', gold: '#E5B84B', neon: '#38F29D', stripe: '#F5D576' },
        midnight_cobalt: { body: '#1E3C8C', roof: '#E6EFF8', trim: '#191E2A', interior: '#2A3348', gold: '#D8B256', neon: '#00E5FF', stripe: '#8AD8FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.candy_magenta;
    const neonHex = resolveHex(accentColor, pal.neon);

    const L = strictLayout({
        S,
        length: 4.24 * S,
        width: 1.94 * S,
        groundClearance: 0.17 * S,
        beltlineY: 0.86 * S,
        roofY: 1.56 * S,
        rWheel: 0.38 * S,
        tireW: 0.26 * S,
        frontAxleZ: 1.32 * S,
        rearAxleZ: -1.30 * S,
        trackHalfW: 0.85 * S,
        doorFrontZ: 0.58 * S,
        doorRearZ: -0.38 * S,
        trunkHingeZ: -1.20 * S,
        trunkRearZ: -2.06 * S,
        liftY: hydraulicLift * 0.28 * S,
        liftPitchRad: hydraulicLift * 0.095,
        hasContinentalKit
    });

    const matBody = makeMat('mat_lowrider_body', 'primary_surface', {
        color: pal.body, roughness: Math.min(0.20, roleProfile.roughnessLadder.armorOrPaint || 0.18),
        metalness: 0.22, hdrClearcoat: 0.90, hdrClearcoatRoughness: 0.08
    });
    const matRoof = makeMat('mat_lowrider_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.22, metalness: 0.12, hdrClearcoat: 0.85
    });
    const matTrim = makeMat('mat_lowrider_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.06, microKind: 'leather'
    });
    const matInterior = makeMat('mat_lowrider_interior', 'cloth_accent', {
        color: pal.interior, roughness: 0.74, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matChrome = makeMat('mat_lowrider_chrome', 'metal_hardware', {
        color: '#DCE4EE', roughness: 0.14, metalness: 0.58, hdrMetalness: 0.95
    });
    const matGold = makeMat('mat_lowrider_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.18, metalness: 0.56, hdrMetalness: 0.92
    });
    const matTire = makeMat('mat_lowrider_tire', 'secondary_trim', {
        color: '#1D2026', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matWhitewall = makeMat('mat_lowrider_whitewall', 'secondary_trim', {
        color: '#F4F2EA', roughness: 0.72, metalness: 0.02, aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_lowrider_rim', 'metal_hardware', {
        color: pal.gold, roughness: 0.18, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_lowrider_rotor', 'metal_hardware', {
        color: '#707884', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_lowrider_caliper', 'primary_surface', {
        color: pal.body, roughness: 0.26, metalness: 0.20, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_lowrider_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.50, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_lowrider_headlight', 'emissive_core', {
        color: '#FFF4D6', roughness: 0.10, metalness: 0.04,
        emissive: '#FFE8B0', emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: '#FFE8B0', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FFE8B0', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matTaillight = makeMat('mat_lowrider_taillight', 'emissive_core', {
        color: '#FF2438', roughness: 0.12, metalness: 0.04,
        emissive: '#FF2438', emissiveIntensity: nightMode ? 1.50 : 0.25,
        dayEmissive: '#FF2438', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF2438', nightEmissiveIntensity: 1.50, nightUseAccent: false
    });
    const matUnderglow = makeMat('mat_lowrider_underglow', 'emissive_core', {
        color: neonHex, roughness: 0.14, metalness: 0.05,
        emissive: neonHex, emissiveIntensity: nightMode ? 1.65 : 0.18,
        dayEmissive: neonHex, dayEmissiveIntensity: 0.18,
        nightEmissive: neonHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matHoodDecal = makeCanvasDecal('mat_lowrider_hood_pinstripe', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 6;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.10);
        ctx.bezierCurveTo(w * 0.24, h * 0.26, w * 0.18, h * 0.62, w * 0.5, h * 0.88);
        ctx.bezierCurveTo(w * 0.82, h * 0.62, w * 0.76, h * 0.26, w * 0.5, h * 0.10);
        ctx.stroke();

        ctx.strokeStyle = '#FFF8E8';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.18);
        ctx.lineTo(w * 0.34, h * 0.48);
        ctx.lineTo(w * 0.5, h * 0.78);
        ctx.lineTo(w * 0.66, h * 0.48);
        ctx.closePath();
        ctx.stroke();

        for (const sgn of [-1, 1]) {
            ctx.beginPath();
            ctx.moveTo(w * 0.5 + sgn * w * 0.08, h * 0.22);
            ctx.quadraticCurveTo(w * 0.5 + sgn * w * 0.36, h * 0.36, w * 0.5 + sgn * w * 0.32, h * 0.72);
            ctx.stroke();
        }
        ctx.fillStyle = pal.stripe;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.48, 16, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 512, height: 512, roughness: 0.22, metalness: 0.35 });

    const matPlateDecal = makeCanvasDecal('mat_lowrider_plate', (ctx, w, h) => {
        ctx.fillStyle = '#181C24';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.gold;
        ctx.lineWidth = 14;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = pal.gold;
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BOULEVARD', w * 0.5, h * 0.24, w * 0.82);
        ctx.fillStyle = '#FFF6D8';
        ctx.font = 'bold 118px sans-serif';
        ctx.fillText('LOW 64', w * 0.5, h * 0.64, w * 0.84);
    }, { width: 512, height: 256, transparent: false, roughness: 0.30, metalness: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.candy_magenta;
        const nx = rHex(applied.accentColor, p.neon);
        if (matByName.mat_lowrider_body) matByName.mat_lowrider_body.color.set(p.body);
        if (matByName.mat_lowrider_roof) matByName.mat_lowrider_roof.color.set(p.roof);
        if (matByName.mat_lowrider_interior) matByName.mat_lowrider_interior.color.set(p.interior);
        if (matByName.mat_lowrider_gold) matByName.mat_lowrider_gold.color.set(p.gold);
        if (matByName.mat_lowrider_rim) matByName.mat_lowrider_rim.color.set(p.gold);
        if (matByName.mat_lowrider_caliper) matByName.mat_lowrider_caliper.color.set(p.body);
        if (matByName.mat_lowrider_underglow) {
            matByName.mat_lowrider_underglow.color.set(nx);
            setDayEmissive(matByName.mat_lowrider_underglow, nx, 0.18);
            setNightEmissive(matByName.mat_lowrider_underglow, nx, 1.65);
        }
    });

    // Single-root sprung suspension hierarchy: anim_root -> vehicle_root_pivot -> chassis_pivot
    const vehicleRootPivot = markNamedPart(mountPivotAtLocal('vehicle_root_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_root', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', vehicleRootPivot, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 10], z: [-10, 10] }
    }));

    const chassisBody = makeOffsetGroup(chassisPivot, 'chassis_body_offset', {
        rot: [-L.liftPitchRad, 0, 0],
        pos: [0, L.liftY, 0]
    });

    // Lower sculpted arch-cutout body shell
    const chassisGeo = makeWheelWellChassis({
        length: L.length,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.045 * S,
        trunkSlopeDrop: 0.05 * S,
        hoodLength: 1.36 * S,
        trunkLength: 1.18 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.groundClearance + 0.13 * S },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.056 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.056 * S, tireWidth: L.tireW }
        ]
    });
    const lowerChassisMesh = markNamedPart(makeMesh('lowrider_lower_chassis', chassisGeo, matBody));
    chassisBody.add(lowerChassisMesh);
    chassisGeo.dispose();

    // Sculpted chrome front & rear wraparound bumpers + overriders
    const frontBumper = makeMesh('front_chrome_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.03, 0.145 * S, 0.22 * S, 0.032 * S, 2, 2.5)), matChrome);
    frontBumper.position.set(0, L.groundClearance + 0.11 * S, L.length * 0.5 + 0.025 * S);
    const rearBumper = makeMesh('rear_chrome_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.03, 0.15 * S, 0.24 * S, 0.032 * S, 2, 2.5)), matChrome);
    rearBumper.position.set(0, L.groundClearance + 0.11 * S, -L.length * 0.5 - 0.03 * S);
    chassisBody.add(frontBumper, rearBumper);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fGuard = makeMesh(`front_bumper_guard_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.22 * S, 0.12 * S, 0.02 * S, 2, 2.5)), matChrome);
        fGuard.position.set(sgn * 0.44 * S, L.groundClearance + 0.13 * S, L.length * 0.5 + 0.11 * S);
        const rGuard = makeMesh(`rear_bumper_guard_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.22 * S, 0.12 * S, 0.02 * S, 2, 2.5)), matChrome);
        rGuard.position.set(sgn * 0.48 * S, L.groundClearance + 0.13 * S, -L.length * 0.5 - 0.12 * S);
        chassisBody.add(fGuard, rGuard);
    }

    // Classic full-width recessed horizontal grille + chrome slats + gold center crest
    const grilleBox = makeMesh('front_grille_recess', makeRecessedPanel(L.width * 0.88, 0.24 * S, 0.08 * S, 0.026 * S, 0.048 * S, 0.008 * S), matTrim);
    grilleBox.position.set(0, L.groundClearance + 0.34 * S, L.length * 0.5 - 0.008 * S);
    chassisBody.add(grilleBox);
    for (let i = 0; i < 3; i++) {
        const slat = makeMesh(`front_grille_slat_${i}`, makeRoundedBox(L.width * 0.82, 0.020 * S, 0.032 * S, 0.006 * S, 1, 2.6), matChrome);
        slat.position.set(0, L.groundClearance + (0.28 + i * 0.06) * S, L.length * 0.5 + 0.014 * S);
        chassisBody.add(slat);
    }
    const grilleCrest = makeMesh('front_gold_crest', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.095 * S, 0.04 * S, 0.016 * S, 2, 2.5)), matGold);
    grilleCrest.position.set(0, L.groundClearance + 0.34 * S, L.length * 0.5 + 0.026 * S);
    chassisBody.add(grilleCrest);

    // Quad round chrome headlights (iconic 60s lowrider front face)
    const hlBezelGeo = makeLatheProfile([[0, 0], [0.088 * S, 0], [0.092 * S, 0.055 * S], [0.072 * S, 0.062 * S], [0, 0.058 * S]], 14);
    hlBezelGeo.rotateX(Math.PI * 0.5);
    const hlLensGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.066 * S, 0.024 * S], [0, 0.034 * S]], 12);
    hlLensGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (const [idx, xOff] of [[1, 0.56 * S], [2, 0.74 * S]]) {
            const bezel = makeMesh(`headlight_bezel_${tag}${idx}`, hlBezelGeo, matChrome);
            bezel.position.set(sgn * xOff, L.groundClearance + 0.36 * S, L.length * 0.5 - 0.012 * S);
            const lens = makeMesh(`headlight_lens_${tag}${idx}`, hlLensGeo, matHeadlight, false);
            lens.position.set(sgn * xOff, L.groundClearance + 0.36 * S, L.length * 0.5 + 0.028 * S);
            chassisBody.add(bezel, lens);
        }
    }
    hlBezelGeo.dispose();
    hlLensGeo.dispose();

    // Rear full-width brushed chrome taillight cove + triple ruby bullet taillights per side
    const rearCove = makeMesh('rear_taillight_cove', makeRecessedPanel(L.width * 0.88, 0.20 * S, 0.075 * S, 0.022 * S, 0.038 * S, 0.008 * S), matChrome);
    rearCove.rotation.y = Math.PI;
    rearCove.position.set(0, L.groundClearance + 0.38 * S, -L.length * 0.5 + 0.01 * S);
    chassisBody.add(rearCove);

    const tlLensGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.050 * S, 0.022 * S], [0.022 * S, 0.044 * S], [0, 0.048 * S]], 12);
    tlLensGeo.rotateX(-Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (const [idx, xOff] of [[1, 0.44 * S], [2, 0.58 * S], [3, 0.72 * S]]) {
            const tl = makeMesh(`taillight_bullet_${tag}${idx}`, tlLensGeo, matTaillight, false);
            tl.position.set(sgn * xOff, L.groundClearance + 0.38 * S, -L.length * 0.5 - 0.006 * S);
            chassisBody.add(tl);
        }
    }
    tlLensGeo.dispose();

    // Dual chrome fishtail exhaust pipes tucked under rear bumper
    const exhaustGeo = makeLatheProfile([[0, 0], [0.038 * S, 0], [0.044 * S, 0.16 * S], [0.036 * S, 0.18 * S], [0, 0.18 * S]], 10);
    exhaustGeo.rotateX(-Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const pipe = makeMesh(`exhaust_pipe_${sgn > 0 ? 'l' : 'r'}`, exhaustGeo, matChrome);
        pipe.position.set(sgn * 0.54 * S, L.groundClearance + 0.02 * S, -L.length * 0.5 + 0.04 * S);
        chassisBody.add(pipe);
    }
    exhaustGeo.dispose();

    // Full-length chrome side body spears (front & rear segments, leaving door span clean) + underglow neon tubes
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const frontSpear = makeMesh(`side_chrome_spear_f_${tag}`, makeRoundedBox(0.032 * S, 0.044 * S, 1.38 * S, 0.010 * S, 1, 2.6), matChrome);
        frontSpear.position.set(sgn * (L.width * 0.5 + 0.004 * S), L.beltlineY - 0.14 * S, L.doorFrontZ + 0.72 * S);
        const rearSpear = makeMesh(`side_chrome_spear_r_${tag}`, makeRoundedBox(0.032 * S, 0.044 * S, 1.56 * S, 0.010 * S, 1, 2.6), matChrome);
        rearSpear.position.set(sgn * (L.width * 0.5 + 0.004 * S), L.beltlineY - 0.14 * S, L.doorRearZ - 0.84 * S);
        const underglowTube = makeMesh(`underglow_neon_${tag}`, makeRoundedBox(0.042 * S, 0.028 * S, 1.72 * S, 0.010 * S, 1, 2.5), matUnderglow, false);
        underglowTube.position.set(sgn * (L.width * 0.43), L.groundClearance - 0.004 * S, 0.02 * S);
        chassisBody.add(frontSpear, rearSpear, underglowTube);
    }

    // Two-tone contrast roof greenhouse + openable articulated doors + chrome mirrors + LHD interior
    const gh = buildVehicleGreenhouse('lowrider_greenhouse', chassisBody, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.roofY,
        cabinHalfW: L.width * 0.45,
        roofHalfW: L.width * 0.37,
        frontBotZ: L.doorFrontZ,
        frontTopZ: 0.22 * S,
        rearBotZ: -1.10 * S,
        rearTopZ: -0.76 * S,
        openableFrontDoors: true,
        doorFrontZ: L.doorFrontZ,
        doorRearZ: L.doorRearZ
    }, { body: matRoof, trim: matChrome, glass: matGlass });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const door = buildArticulatedVehicleDoor(side, chassisBody, {
            scale: S,
            greenhouse: gh,
            doorFrontZ: L.doorFrontZ,
            doorRearZ: L.doorRearZ,
            doorBotY: L.groundClearance + 0.13 * S,
            beltlineY: L.beltlineY,
            bodyHalfW: L.width * 0.5,
            openAmount
        }, { body: matBody, trim: matChrome, interior: matInterior, glass: matGlass, accent: matGold });

        const doorSpear = makeMesh(`door_chrome_spear_${side}`, makeRoundedBox(0.028 * S, 0.044 * S, (L.doorFrontZ - L.doorRearZ) * 0.88, 0.010 * S, 1, 2.6), matChrome);
        doorSpear.position.set(sgn * 0.032 * S, -0.14 * S, -(L.doorFrontZ - L.doorRearZ) * 0.5);
        door.doorHost.add(doorSpear);

        buildVehicleSideMirror(side, door, { body: matChrome, trim: matChrome, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisBody, {
        scale: S,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ,
        hudColor: neonHex
    }, { trim: matTrim, interior: matInterior, body: matBody, hardware: matChrome });

    // Articulated Rear Trunk Lid + Exposed Chrome Hydraulic Pump Rack & Battery Bank
    const trunkBay = makeMesh('trunk_hydraulic_bay', makeRecessedPanel(L.width * 0.68, 0.16 * S, 0.72 * S, 0.04 * S, 0.12 * S, 0.008 * S, { upAxis: '+y' }), matTrim);
    trunkBay.position.set(0, L.beltlineY - 0.085 * S, -1.60 * S);
    chassisBody.add(trunkBay);

    const pumpCylGeo = makeLatheProfile([[0, 0], [0.056 * S, 0], [0.058 * S, 0.18 * S], [0.044 * S, 0.20 * S], [0, 0.20 * S]], 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pump = makeMesh(`hydraulic_pump_${tag}`, pumpCylGeo, matChrome);
        pump.position.set(sgn * 0.16 * S, L.beltlineY - 0.14 * S, -1.52 * S);
        const pumpCap = makeMesh(`hydraulic_pump_cap_${tag}`, makeRoundedBox(0.08 * S, 0.045 * S, 0.08 * S, 0.01 * S, 1, 2.5), matGold);
        pumpCap.position.set(sgn * 0.16 * S, L.beltlineY + 0.065 * S, -1.52 * S);
        const battery = makeMesh(`hydraulic_battery_${tag}`, makeRoundedBox(0.18 * S, 0.15 * S, 0.24 * S, 0.014 * S, 1, 2.5), matTrim);
        battery.position.set(sgn * 0.42 * S, L.beltlineY - 0.07 * S, -1.64 * S);
        const hose = makeMesh(`hydraulic_line_${tag}`, makeTaperedTube([
            [sgn * 0.16 * S, L.beltlineY + 0.04 * S, -1.52 * S],
            [sgn * 0.28 * S, L.beltlineY + 0.02 * S, -1.56 * S],
            [sgn * 0.40 * S, L.beltlineY - 0.02 * S, -1.62 * S]
        ], 0.014 * S, 8, 6), matGold);
        chassisBody.add(pump, pumpCap, battery, hose);
    }
    pumpCylGeo.dispose();

    const trunkPivot = markNamedPart(mountPivotAtLocal('trunk_pivot', chassisBody, [0, L.beltlineY - 0.01 * S, L.trunkHingeZ], {
        role: 'lid_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-65, 0] }
    }));
    const trunkHost = makeOffsetGroup(trunkPivot, 'trunk_lid_offset', { rot: [-openAmount * 0.92, 0, 0] });
    const trunkLidLen = Math.abs(L.trunkRearZ - L.trunkHingeZ);
    const trunkLid = makeMesh('trunk_lid_panel', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.72, 0.045 * S, trunkLidLen, 0.018 * S, 2, 2.6)), matBody);
    trunkLid.position.set(0, 0.016 * S, -trunkLidLen * 0.5);
    const trunkCrest = makeMesh('trunk_chrome_trim', makeRoundedBox(0.28 * S, 0.028 * S, 0.045 * S, 0.008 * S, 1, 2.5), matChrome);
    trunkCrest.position.set(0, 0.042 * S, -trunkLidLen + 0.06 * S);
    trunkHost.add(trunkLid, trunkCrest);

    // Asymmetric Hero Focal Accent: Rear-left swept chrome whip antenna + chrome hood crest spear
    const antennaBase = makeMesh('whip_antenna_base', makeRoundedBox(0.055 * S, 0.04 * S, 0.055 * S, 0.012 * S, 1, 2.5), matChrome);
    antennaBase.position.set(L.width * 0.42, L.beltlineY - 0.025 * S, -1.78 * S);
    const antennaMast = makeMesh('whip_antenna_mast', makeTaperedTube([
        [L.width * 0.42, L.beltlineY - 0.01 * S, -1.78 * S],
        [L.width * 0.45, L.beltlineY + 0.44 * S, -2.02 * S],
        [L.width * 0.47, L.beltlineY + 0.86 * S, -2.28 * S]
    ], [0.011 * S, 0.007 * S, 0.004 * S], 8, 6), matChrome);
    chassisBody.add(antennaBase, antennaMast);

    // Structure Knob: Continental Spare-Tire Kit + Vintage Chrome Sun Visor + Gold Hood Ornament
    if (L.hasContinentalKit) {
        const kitDeck = makeMesh('continental_kit_deck', bakeConvexEdgeHighlight(makeRoundedBox(0.66 * S, 0.06 * S, 0.34 * S, 0.016 * S, 2, 2.5)), matChrome);
        kitDeck.position.set(0, L.groundClearance + 0.14 * S, -L.length * 0.5 - 0.16 * S);

        const spareCoverGeo = makeLatheProfile([
            [0, -0.095 * S], [0.30 * S, -0.095 * S], [0.33 * S, -0.065 * S],
            [0.33 * S, 0.065 * S], [0.30 * S, 0.095 * S], [0, 0.095 * S]
        ], 18);
        spareCoverGeo.rotateX(Math.PI * 0.5);
        const spareCover = makeMesh('continental_spare_cover', spareCoverGeo, matBody);
        spareCover.position.set(0, L.groundClearance + 0.46 * S, -L.length * 0.5 - 0.19 * S);
        spareCoverGeo.dispose();

        const spareRing = makeMesh('continental_chrome_ring', new THREE.TorusGeometry(0.325 * S, 0.028 * S, 8, 22), matChrome);
        spareRing.position.set(0, L.groundClearance + 0.46 * S, -L.length * 0.5 - 0.19 * S);

        const spareMedallion = makeMesh('continental_gold_medallion', makeRoundedBox(0.14 * S, 0.14 * S, 0.04 * S, 0.03 * S, 2, 2.5), matGold);
        spareMedallion.position.set(0, L.groundClearance + 0.46 * S, -L.length * 0.5 - 0.285 * S);

        const sunVisor = makeMesh('windshield_sun_visor', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.78, 0.038 * S, 0.24 * S, 0.014 * S, 2, 2.6)), matBody);
        sunVisor.position.set(0, L.roofY - 0.035 * S, 0.32 * S);
        sunVisor.rotation.x = 0.24;

        const hoodOrnament = makeMesh('gold_hood_ornament', bakeConvexEdgeHighlight(makeRoundedBox(0.045 * S, 0.09 * S, 0.18 * S, 0.012 * S, 2, 2.5)), matGold);
        hoodOrnament.position.set(0, L.beltlineY - 0.015 * S, L.length * 0.5 - 0.18 * S);

        chassisBody.add(kitDeck, spareCover, spareRing, spareMedallion, sunVisor, hoodOrnament);
    }

    // 512px Hood Pinstripe Livery & Custom Boulevard Rear License Plate Decals
    mountSurfaceDecal('hood_pinstripe_decal', lowerChassisMesh, matHoodDecal, [0.84 * S, 0.84 * S], {
        face: '+y', surfaceOffset: 0.005 * S, offsetUV: [0, -1.24 * S], conformToSurface: 'auto', parent: chassisBody
    });
    const plateHost = makeMesh('rear_license_plate_backing', makeRoundedBox(0.34 * S, 0.17 * S, 0.028 * S, 0.008 * S, 1, 2.5), matChrome);
    plateHost.position.set(0, L.groundClearance + 0.13 * S, -L.length * 0.5 - (L.hasContinentalKit ? 0.34 * S : 0.155 * S));
    chassisBody.add(plateHost);
    mountSurfaceDecal('rear_license_plate_decal', plateHost, matPlateDecal, [0.31 * S, 0.145 * S], {
        face: '-z', surfaceOffset: 0.004 * S, parent: chassisBody
    });

    // Grounded Axles, Gold Wire-Spoke Whitewall Wheels & Telescoping Chrome Hydraulic Rams
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.056 * S, 0.032 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    const whitewallGeo = new THREE.TorusGeometry(L.rWheel * 0.72, 0.032 * S, 6, 20);
    whitewallGeo.rotateY(Math.PI * 0.5);
    const knockoffGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.032 * S, 0.055 * S], [0.016 * S, 0.072 * S], [0, 0.072 * S]], 10);

    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_beam_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.046 * S, matTrim, { parent: vehicleRootPivot });

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_chrome_trim_${axleTag}${side}`, flareGeo, matChrome);
            flare.position.set(sgn * (L.width * 0.5 + 0.008 * S), L.rWheel, zPos);
            chassisBody.add(flare);

            // Coupled telescoping hydraulic cylinder + chrome piston bridging grounded axle to lifted chassis
            buildTelescopingPiston(
                `hydraulic_ram_${axleTag}${side}`,
                vehicleRootPivot,
                [sgn * 0.56 * S, L.rWheel + 0.02 * S, zPos],
                chassisBody,
                [sgn * 0.56 * S, L.beltlineY - 0.16 * S, zPos],
                [0.034 * S, 0.020 * S],
                { cylinder: matGold, rod: matChrome },
                { embed: 0.02 * S, maxStrokeRatio: 2.6 }
            );

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, vehicleRootPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-32, 32] }
                })
                : vehicleRootPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, {
                scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 10
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

            const ww = makeMesh(`whitewall_ring_${axleTag}${side}`, whitewallGeo, matWhitewall);
            ww.position.set(sgn * (L.tireW * 0.46), 0, 0);
            const spinner = makeMesh(`knockoff_spinner_${axleTag}${side}`, knockoffGeo, matRim);
            spinner.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            spinner.position.set(sgn * (L.tireW * 0.44), 0, 0);
            wPivot.add(ww, spinner);
        }
    }
    flareGeo.dispose();
    whitewallGeo.dispose();
    knockoffGeo.dispose();

    // Sockets & Analytical Physics Colliders
    const driverPos = interior?.driverSeatPos || [0.36 * S, L.groundClearance + 0.34 * S, 0.02 * S];
    addSocket('driver_seat', chassisBody, driverPos, [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('passenger_seat_1', chassisBody, [-driverPos[0], driverPos[1], driverPos[2]], [0, 0, 0], { accepts: ['character_driver'] });

    addAutoCollider(vehicleRootPivot, { name: 'col_lowrider_body', type: 'box', parentNode: vehicleRootPivot, layer: 'vehicle' });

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
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}