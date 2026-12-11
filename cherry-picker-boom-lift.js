// Asset: cherry_picker_boom_lift | Pack: construction | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Articulated Telescoping Aerial Work Platform

export const meta = {
    id: 'cherry_picker_boom_lift',
    name: 'Cherry Picker Boom Lift',
    pack: 'construction',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'elevating_platform', 'articulated_boom'],
    sceneTags: ['construction', 'vehicle', 'boom_lift', 'cherry_picker', 'industrial', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'safety_amber', options: ['safety_amber', 'rental_blue', 'municipal_orange'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boomElevation: { type: 'number', group: 'proportion', default: 0.38, min: 0.10, max: 0.85, step: 0.15 },
        boomExtension: { type: 'number', group: 'proportion', default: 0.45, min: 0.0, max: 1.0, step: 0.25 },
        hasOutriggers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Site Ready Amber',
            values: { colorway: 'safety_amber', accentColor: '', boomElevation: 0.38, boomExtension: 0.45, hasOutriggers: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Stowed Transit',
            values: { colorway: 'rental_blue', accentColor: '', boomElevation: 0.10, boomExtension: 0.0, hasOutriggers: false, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Full Reach Deployed',
            values: { colorway: 'safety_amber', accentColor: '', boomElevation: 0.85, boomExtension: 1.0, hasOutriggers: true, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Utility Crew',
            values: { colorway: 'municipal_orange', accentColor: '#FF9E2C', boomElevation: 0.55, boomExtension: 0.5, hasOutriggers: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'High Reach Mobile',
            values: { colorway: 'rental_blue', accentColor: '#00E5FF', boomElevation: 0.70, boomExtension: 0.75, hasOutriggers: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: [
        'construction_scissor_lift',
        'construction_rough_terrain_forklift',
        'construction_mobile_crane',
        'construction_hazard_barrier'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeWheelWellChassis, buildVehicleWheel, buildTelescopingPiston,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['safety_amber', 'rental_blue', 'municipal_orange'], 'safety_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boomElevation = clamp(options.boomElevation, 0.10, 0.85, 0.38);
    const boomExtension = clamp(options.boomExtension, 0.0, 1.0, 0.45);
    const hasOutriggers = options.hasOutriggers !== undefined ? Boolean(options.hasOutriggers) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, boomElevation, boomExtension, hasOutriggers, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        safety_amber: { body: '#E8A824', chassis: '#2D333B', accent: '#D64527', rim: '#C8A23A', beacon: '#FF9E2C', workLight: '#FFF3D6', label: 'A-450' },
        rental_blue: { body: '#2B6CB8', chassis: '#262C34', accent: '#E8A824', rim: '#BCC6D2', beacon: '#FF9E2C', workLight: '#E8F7FF', label: 'B-600' },
        municipal_orange: { body: '#DF6528', chassis: '#2A2F36', accent: '#F2C94C', rim: '#A8B2BC', beacon: '#FF9E2C', workLight: '#FFF6E0', label: 'M-520' }
    };
    const pal = PALETTES[colorway] || PALETTES.safety_amber;
    const beaconHex = resolveHex(accentColor, pal.beacon);
    const workHex = resolveHex(accentColor, pal.workLight);

    const boomAngleRad = 0.22 + boomElevation * 0.72;
    const teleMaxSlide = 1.18 * S;

    const L = strictLayout({
        S,
        chassisLen: 3.36 * S,
        chassisW: 1.94 * S,
        groundClearance: 0.34 * S,
        deckY: 1.02 * S,
        rWheel: 0.44 * S,
        tireW: 0.34 * S,
        frontAxleZ: 1.06 * S,
        rearAxleZ: -1.06 * S,
        trackHalfW: 0.86 * S,
        slewZ: -0.08 * S,
        slewH: 0.16 * S,
        rSlew: 0.56 * S,
        turretBaseY: 1.16 * S,
        turretW: 1.66 * S,
        turretLen: 2.04 * S,
        turretDeckH: 0.14 * S,
        boomPinY: 0.82 * S,
        boomPinZ: -0.46 * S,
        boomAngleRad,
        outerBoomLen: 2.18 * S,
        outerBoomW: 0.28 * S,
        outerBoomH: 0.30 * S,
        teleMaxSlide,
        teleSlide: boomExtension * teleMaxSlide,
        innerBoomW: 0.20 * S,
        innerBoomH: 0.22 * S,
        innerBoomTipZ: 0.64 * S,
        jibLen: 0.88 * S,
        basketW: 1.38 * S,
        basketD: 0.88 * S,
        basketRailH: 1.06 * S,
        basketFloorH: 0.07 * S,
        hasOutriggers
    });

    const rl = roleProfile?.roughnessLadder || { armorOrPaint: 0.28, innerFrame: 0.54, chromePiston: 0.16, rubberTire: 0.88, glassCanopy: 0.10 };
    const matBody = makeMat('mat_lift_body', 'primary_surface', {
        color: pal.body, roughness: Math.max(0.24, rl.armorOrPaint), metalness: 0.14,
        hdrClearcoat: 0.55, microKind: 'panel_lines'
    });
    const matChassis = makeMat('mat_lift_chassis', 'secondary_trim', {
        color: pal.chassis, roughness: 0.62, metalness: 0.26, hdrMetalness: 0.55, microKind: 'metal'
    });
    const matDarkIron = makeMat('mat_lift_iron', 'secondary_trim', {
        color: '#343A42', roughness: 0.56, metalness: 0.42, hdrMetalness: 0.72
    });
    const matAccent = makeMat('mat_lift_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.36, metalness: 0.12
    });
    const matSteel = makeMat('mat_lift_steel', 'metal_hardware', {
        color: '#B6C0CA', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matChrome = makeMat('mat_lift_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: rl.chromePiston, metalness: 0.58, hdrMetalness: 0.94
    });
    const matTire = makeMat('mat_lift_tire', 'secondary_trim', {
        color: '#1E2228', roughness: rl.rubberTire, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_lift_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.30, metalness: 0.48, hdrMetalness: 0.78, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_lift_rotor', 'metal_hardware', {
        color: '#6B737E', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_lift_caliper', 'primary_surface', {
        color: pal.accent, roughness: 0.32, metalness: 0.22, aoAxis: 'radial_x'
    });
    const matBeacon = makeMat('mat_lift_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.12, metalness: 0.06,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.38,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matWorkLight = makeMat('mat_lift_worklight', 'emissive_core', {
        color: workHex, roughness: 0.12, metalness: 0.05,
        emissive: workHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: workHex, dayEmissiveIntensity: 0.22,
        nightEmissive: workHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_lift_taillight', 'emissive_core', {
        color: '#FF2E3B', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2E3B', emissiveIntensity: nightMode ? 1.40 : 0.24,
        dayEmissive: '#FF2E3B', dayEmissiveIntensity: 0.24,
        nightEmissive: '#FF2E3B', nightEmissiveIntensity: 1.40, nightUseAccent: false
    });

    const matBoomDecal = makeCanvasDecal('decal_boom_stripe', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E232A';
        ctx.fillRect(10, 14, w - 20, h - 28);
        ctx.fillStyle = '#F2C94C';
        for (let x = -h; x < 120; x += 34) {
            ctx.beginPath();
            ctx.moveTo(x, h - 14);
            ctx.lineTo(x + 18, h - 14);
            ctx.lineTo(x + 42, 14);
            ctx.lineTo(x + 24, 14);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(`LIFT ${pal.label}`, 138, h * 0.48, w - 165);
        ctx.fillStyle = '#F2C94C';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('MAX 230 KG · 2 PERSONS', 138, h * 0.78, w - 165);
    }, { width: 512, height: 128, roughness: 0.36, metalness: 0.08 });

    const matHazardDecal = makeCanvasDecal('decal_hazard_chevron', (ctx, w, h) => {
        ctx.fillStyle = '#F2C94C';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1C2026';
        for (let x = -h; x < w + h; x += 48) {
            ctx.beginPath();
            ctx.moveTo(x, h);
            ctx.lineTo(x + 24, h);
            ctx.lineTo(x + 24 + h * 0.65, 0);
            ctx.lineTo(x + h * 0.65, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1C2026';
        ctx.fillRect(w * 0.24, h * 0.20, w * 0.52, h * 0.60);
        ctx.fillStyle = '#F2C94C';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('KEEP CLEAR', w * 0.5, h * 0.52, w * 0.48);
    }, { width: 512, height: 128, roughness: 0.42, metalness: 0.04 });

    const matPanelDecal = makeCanvasDecal('decal_control_panel', (ctx, w, h) => {
        ctx.fillStyle = '#20262E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#9BA6B2';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#2E7D32';
        ctx.fillRect(24, 24, 68, 42);
        ctx.fillStyle = '#D32F2F';
        ctx.beginPath();
        ctx.arc(w - 58, 52, 24, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#00E5FF';
        ctx.fillRect(108, 26, 76, 38);
        ctx.fillStyle = '#F2C94C';
        for (let i = 0; i < 4; i++) {
            ctx.fillRect(28 + i * 54, 88, 36, 18);
        }
        ctx.fillStyle = '#E8EEF4';
        ctx.font = 'bold 18px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('BOOM · JIB · DRIVE', w * 0.5, h - 16, w - 32);
    }, { width: 256, height: 160, roughness: 0.34, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.safety_amber;
        const bx = rHex(applied.accentColor, p.beacon);
        const wx = rHex(applied.accentColor, p.workLight);
        if (matByName.mat_lift_body) matByName.mat_lift_body.color.set(p.body);
        if (matByName.mat_lift_chassis) matByName.mat_lift_chassis.color.set(p.chassis);
        if (matByName.mat_lift_accent) matByName.mat_lift_accent.color.set(p.accent);
        if (matByName.mat_lift_rim) matByName.mat_lift_rim.color.set(p.rim);
        if (matByName.mat_lift_caliper) matByName.mat_lift_caliper.color.set(p.accent);
        if (matByName.mat_lift_beacon) {
            matByName.mat_lift_beacon.color.set(bx);
            setDayEmissive(matByName.mat_lift_beacon, bx, 0.38);
            setNightEmissive(matByName.mat_lift_beacon, bx, 1.65);
        }
        if (matByName.mat_lift_worklight) {
            matByName.mat_lift_worklight.color.set(wx);
            setDayEmissive(matByName.mat_lift_worklight, wx, 0.22);
            setNightEmissive(matByName.mat_lift_worklight, wx, 1.55);
        }
    });

    // ---- 1. Single-Root Wheeled Chassis ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.chassisLen,
        width: L.chassisW,
        groundClearance: L.groundClearance,
        beltlineY: L.deckY,
        hoodSlopeDrop: 0.03 * S,
        trunkSlopeDrop: 0.03 * S,
        hoodLength: 0.34 * S,
        trunkLength: 0.34 * S,
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.058 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.058 * S, tireWidth: L.tireW }
        ]
    });
    const chassisMesh = markNamedPart(makeMesh('lift_lower_chassis', chassisGeo, matChassis));
    chassisPivot.add(chassisMesh);
    chassisGeo.dispose();

    const frontBumper = makeMesh('front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW * 0.96, 0.16 * S, 0.18 * S, 0.02 * S, 2, 2.4)), matDarkIron);
    frontBumper.position.set(0, L.groundClearance + 0.12 * S, L.chassisLen * 0.5 + 0.04 * S);
    const rearBumper = makeMesh('rear_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW * 0.96, 0.16 * S, 0.18 * S, 0.02 * S, 2, 2.4)), matDarkIron);
    rearBumper.position.set(0, L.groundClearance + 0.12 * S, -L.chassisLen * 0.5 - 0.04 * S);
    const deckTrim = makeMesh('chassis_deck_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW * 0.88, 0.045 * S, L.chassisLen * 0.82, 0.012 * S, 2, 2.4)), matDarkIron);
    deckTrim.position.set(0, L.deckY + 0.012 * S, 0);
    chassisPivot.add(frontBumper, rearBumper, deckTrim);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sidePod = makeMesh(`chassis_side_pod_${tag}`, makeRecessedPanel(0.14 * S, 0.38 * S, 0.96 * S, 0.03 * S, 0.03 * S, 0.01 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matBody);
        sidePod.position.set(sgn * (L.chassisW * 0.5 - 0.04 * S), L.groundClearance + 0.32 * S, 0);
        const towLug = makeMesh(`front_tow_lug_${tag}`, makeRoundedBox(0.08 * S, 0.10 * S, 0.12 * S, 0.016 * S, 1, 2.4), matAccent);
        towLug.position.set(sgn * 0.44 * S, L.groundClearance + 0.12 * S, L.chassisLen * 0.5 + 0.12 * S);

        const hlBezel = makeMesh(`chassis_headlight_bezel_${tag}`, makeRecessedPanel(0.22 * S, 0.12 * S, 0.06 * S, 0.018 * S, 0.028 * S, 0.006 * S), matDarkIron);
        hlBezel.position.set(sgn * 0.62 * S, L.deckY - 0.20 * S, L.chassisLen * 0.5 - 0.01 * S);
        const hlLens = makeMesh(`chassis_headlight_lens_${tag}`, makeRoundedBox(0.16 * S, 0.072 * S, 0.022 * S, 0.008 * S, 1, 2.6), matWorkLight, false);
        hlLens.position.set(sgn * 0.62 * S, L.deckY - 0.20 * S, L.chassisLen * 0.5 + 0.018 * S);

        const tlBezel = makeMesh(`chassis_taillight_bezel_${tag}`, makeRecessedPanel(0.22 * S, 0.12 * S, 0.06 * S, 0.018 * S, 0.028 * S, 0.006 * S), matDarkIron);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.62 * S, L.deckY - 0.20 * S, -L.chassisLen * 0.5 + 0.01 * S);
        const tlLens = makeMesh(`chassis_taillight_lens_${tag}`, makeRoundedBox(0.16 * S, 0.072 * S, 0.022 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.62 * S, L.deckY - 0.20 * S, -L.chassisLen * 0.5 - 0.018 * S);

        chassisPivot.add(sidePod, towLug, hlBezel, hlLens, tlBezel, tlLens);
    }

    // ---- 2. Axles, Fenders & Rough-Terrain Wheels ----
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.06 * S, 0.036 * S, 6, lodSeg(14, 10), Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.058 * S, matDarkIron, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_arch_${axleTag}${side}`, flareGeo, matDarkIron);
            flare.position.set(sgn * (L.chassisW * 0.5 + 0.014 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-30, 30] }
                })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, {
                scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    // ---- 3. Optional Hydraulic Outrigger Stabilizers ----
    if (L.hasOutriggers) {
        for (const [tag, sx, sz] of [['fl', 1, 1], ['fr', -1, 1], ['rl', 1, -1], ['rr', -1, -1]]) {
            const innerPt = [sx * (L.chassisW * 0.44), L.groundClearance + 0.24 * S, sz * (L.chassisLen * 0.43)];
            const outerPt = [sx * (L.chassisW * 0.5 + 0.52 * S), L.groundClearance + 0.20 * S, sz * (L.chassisLen * 0.5 + 0.34 * S)];
            makeStrutBetween(`outrigger_arm_${tag}`, innerPt, outerPt, 0.068 * S, matBody, { embed: 0.03 * S, parent: chassisPivot });
            makeStrutBetween(`outrigger_jack_${tag}`, [outerPt[0], outerPt[1] + 0.14 * S, outerPt[2]], [outerPt[0], 0.07 * S, outerPt[2]], [0.056 * S, 0.044 * S], matDarkIron, { embed: 0.02 * S, parent: chassisPivot });
            makeStrutBetween(`outrigger_rod_${tag}`, [outerPt[0], 0.22 * S, outerPt[2]], [outerPt[0], 0.05 * S, outerPt[2]], 0.032 * S, matChrome, { embed: 0.02 * S, parent: chassisPivot });
            const footPad = makeMesh(`outrigger_pad_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.065 * S, 0.32 * S, 0.014 * S, 2, 2.5)), matAccent);
            footPad.position.set(outerPt[0], 0.0325 * S, outerPt[2]);
            chassisPivot.add(footPad);
        }
    }

    // ---- 4. Slew Ring & Rotating Turntable (`turret_pivot`) ----
    const slewGeo = makeLatheProfile([
        [0, 0], [L.rSlew * 1.04, 0], [L.rSlew * 1.04, 0.05 * S],
        [L.rSlew * 0.94, 0.06 * S], [L.rSlew * 0.94, L.slewH - 0.03 * S],
        [L.rSlew * 1.02, L.slewH], [0, L.slewH]
    ], lodSeg(20, 14));
    const slewRing = makeMesh('slew_ring_pedestal', slewGeo, matDarkIron);
    slewRing.position.set(0, L.deckY - 0.02 * S, L.slewZ);
    chassisPivot.add(slewRing);
    slewGeo.dispose();

    const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', chassisPivot, [0, L.turretBaseY, L.slewZ], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));

    const turretDeck = markNamedPart(makeMesh('turret_base_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.turretW, L.turretDeckH, L.turretLen, 0.028 * S, 2, 2.4)), matChassis));
    turretDeck.position.set(0, L.turretDeckH * 0.5, -0.06 * S);
    turretPivot.add(turretDeck);

    const counterweight = makeMesh('turret_counterweight', bakeConvexEdgeHighlight(makeRoundedBox(L.turretW * 0.94, 0.56 * S, 0.44 * S, 0.08 * S, 2, 2.3, 0.92)), matDarkIron);
    counterweight.position.set(0, L.turretDeckH + 0.25 * S, -L.turretLen * 0.5 + 0.14 * S);
    turretPivot.add(counterweight);
    mountSurfaceDecal('decal_counterweight_hazard', counterweight, matHazardDecal, [L.turretW * 0.72, 0.19 * S], { face: '-z', surfaceOffset: 0.005 });

    // Left lane (+X): Engine cowling, louvered vent, exhaust stack & ground control panel
    const engineHood = makeMesh('turret_engine_hood', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.62 * S, 1.38 * S, 0.055 * S, 2, 2.35)), matBody);
    engineHood.position.set(0.54 * S, L.turretDeckH + 0.29 * S, 0.08 * S);
    const hoodVent = makeMesh('engine_louver_panel', makeRecessedPanel(0.06 * S, 0.34 * S, 0.62 * S, 0.024 * S, 0.026 * S, 0.008 * S, { upAxis: '+x' }), matDarkIron);
    hoodVent.position.set(0.81 * S, L.turretDeckH + 0.34 * S, 0.14 * S);
    const groundCtrl = makeMesh('ground_control_box', makeRoundedBox(0.10 * S, 0.30 * S, 0.38 * S, 0.016 * S, 2, 2.5), matDarkIron);
    groundCtrl.position.set(0.83 * S, L.turretDeckH + 0.28 * S, -0.34 * S);
    turretPivot.add(engineHood, hoodVent, groundCtrl);
    mountSurfaceDecal('decal_ground_ctrl', groundCtrl, matPanelDecal, [0.30 * S, 0.20 * S], { face: '+x', surfaceOffset: 0.0045 });

    const exhaustPipe = makeStrutBetween('engine_exhaust_stack', [0.64 * S, L.turretDeckH + 0.52 * S, -0.44 * S], [0.64 * S, L.turretDeckH + 0.96 * S, -0.44 * S], 0.036 * S, matSteel, { parent: turretPivot });
    const exhaustCap = makeMesh('engine_exhaust_cap', makeRoundedBox(0.11 * S, 0.03 * S, 0.11 * S, 0.008 * S, 1, 2.4), matDarkIron);
    exhaustCap.position.set(0.64 * S, L.turretDeckH + 0.99 * S, -0.44 * S);
    turretPivot.add(exhaustCap);

    // Right lane (-X): Hydraulic reservoir, valve block & amber warning beacon
    const hydTank = makeMesh('turret_hydraulic_tank', bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.56 * S, 1.32 * S, 0.05 * S, 2, 2.35)), matBody);
    hydTank.position.set(-0.54 * S, L.turretDeckH + 0.26 * S, 0.06 * S);
    const hydVent = makeMesh('hyd_inspection_panel', makeRecessedPanel(0.06 * S, 0.30 * S, 0.54 * S, 0.024 * S, 0.026 * S, 0.008 * S, { upAxis: '-x' }), matDarkIron);
    hydVent.position.set(-0.80 * S, L.turretDeckH + 0.30 * S, 0.08 * S);
    turretPivot.add(hydTank, hydVent);

    makeStrutBetween('beacon_mast', [-0.62 * S, L.turretDeckH + 0.50 * S, -0.44 * S], [-0.62 * S, L.turretDeckH + 0.88 * S, -0.44 * S], 0.022 * S, matDarkIron, { parent: turretPivot });
    const beaconGeo = makeLatheProfile([[0, 0], [0.062 * S, 0], [0.062 * S, 0.03 * S], [0.052 * S, 0.04 * S], [0.048 * S, 0.11 * S], [0.030 * S, 0.135 * S], [0, 0.14 * S]], lodSeg(12, 10));
    const beaconDome = makeMesh('turret_warning_beacon', beaconGeo, matBeacon, false);
    beaconDome.position.set(-0.62 * S, L.turretDeckH + 0.88 * S, -0.44 * S);
    turretPivot.add(beaconDome);
    beaconGeo.dispose();

    // Center lane (X=0): Twin boom riser cheek plates + front piston clevis
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = makeMesh(`boom_riser_cheek_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.78 * S, 0.52 * S, 0.018 * S, 2, 2.4, 0.78)), matChassis);
        cheek.position.set(sgn * 0.19 * S, L.turretDeckH + 0.36 * S, L.boomPinZ + 0.06 * S);
        const clevis = makeMesh(`luff_clevis_${tag}`, makeRoundedBox(0.05 * S, 0.16 * S, 0.18 * S, 0.012 * S, 1, 2.4), matDarkIron);
        clevis.position.set(sgn * 0.095 * S, L.turretDeckH + 0.08 * S, 0.52 * S);
        turretPivot.add(cheek, clevis);
    }
    makeStrutBetween('boom_trunnion_pin', [-0.25 * S, L.boomPinY, L.boomPinZ], [0.25 * S, L.boomPinY, L.boomPinZ], 0.048 * S, matChrome, { parent: turretPivot });

    // ---- 5. Articulated Main Boom (`boom_pivot`) & Telescoping Inner Boom (`boom_tele_pivot`) ----
    const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', turretPivot, [0, L.boomPinY, L.boomPinZ], {
        role: 'boom_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-72, 12] }
    }));
    const boomOffset = makeOffsetGroup(boomPivot, 'boom_elev_offset', { rot: [-L.boomAngleRad, 0, 0] });

    const outerBoom = markNamedPart(makeMesh('boom_outer_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.outerBoomW, L.outerBoomH, L.outerBoomLen, 0.026 * S, 2, 2.5)), matBody));
    outerBoom.position.set(0, 0, L.outerBoomLen * 0.5 - 0.18 * S);
    const boomCollar = makeMesh('boom_tip_collar', bakeConvexEdgeHighlight(makeRoundedBox(L.outerBoomW + 0.045 * S, L.outerBoomH + 0.045 * S, 0.16 * S, 0.016 * S, 2, 2.4)), matDarkIron);
    boomCollar.position.set(0, 0, L.outerBoomLen - 0.22 * S);
    const hoseTrack = makeMesh('boom_hose_carrier', makeRoundedBox(0.065 * S, 0.10 * S, L.outerBoomLen * 0.84, 0.012 * S, 1, 2.4), matDarkIron);
    hoseTrack.position.set(L.outerBoomW * 0.5 + 0.036 * S, 0.04 * S, L.outerBoomLen * 0.44);
    const pistonBracket = makeMesh('boom_piston_bracket', makeRoundedBox(0.20 * S, 0.12 * S, 0.24 * S, 0.016 * S, 1, 2.4), matDarkIron);
    pistonBracket.position.set(0, -L.outerBoomH * 0.5 - 0.04 * S, 1.12 * S);
    boomOffset.add(outerBoom, boomCollar, hoseTrack, pistonBracket);

    mountSurfaceDecal('decal_boom_side_l', outerBoom, matBoomDecal, [L.outerBoomLen * 0.62, L.outerBoomH * 0.68], { face: '+x', surfaceOffset: 0.0045 });
    mountSurfaceDecal('decal_boom_side_r', outerBoom, matBoomDecal, [L.outerBoomLen * 0.62, L.outerBoomH * 0.68], { face: '-x', surfaceOffset: 0.0045 });

    // Coupled main hydraulic luffing piston (turret -> outer boom)
    buildTelescopingPiston(
        'boom_luff_piston',
        turretPivot, [0, L.turretDeckH + 0.08 * S, 0.52 * S],
        boomOffset, [0, -L.outerBoomH * 0.5 - 0.05 * S, 1.12 * S],
        [0.062 * S, 0.038 * S],
        { cylinder: matDarkIron, rod: matChrome },
        { embed: 0.02 * S, maxStrokeRatio: 2.3 }
    );

    // Prismatic telescoping inner boom
    const boomTelePivot = markNamedPart(mountPivotAtLocal('boom_tele_pivot', boomOffset, [0, 0, L.outerBoomLen - 0.18 * S], {
        role: 'boom_telescope', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [0, L.teleMaxSlide] }
    }));
    const boomTeleOffset = makeOffsetGroup(boomTelePivot, 'boom_tele_offset', { pos: [0, 0, L.teleSlide] });

    const innerBoomLen = L.teleMaxSlide + L.innerBoomTipZ + 0.42 * S;
    const innerBoom = makeMesh('boom_inner_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.innerBoomW, L.innerBoomH, innerBoomLen, 0.02 * S, 2, 2.5)), matChassis);
    innerBoom.position.set(0, 0, L.innerBoomTipZ - innerBoomLen * 0.5);
    const jibKnuckle = makeMesh('boom_jib_knuckle', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.28 * S, 0.22 * S, 0.024 * S, 2, 2.4)), matDarkIron);
    jibKnuckle.position.set(0, 0, L.innerBoomTipZ - 0.02 * S);
    boomTeleOffset.add(innerBoom, jibKnuckle);

    // ---- 6. Articulating Jib Arm (`jib_pivot`) ----
    const jibPivot = markNamedPart(mountPivotAtLocal('jib_pivot', boomTeleOffset, [0, 0, L.innerBoomTipZ], {
        role: 'jib_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-65, 65] }
    }));
    const jibOffset = makeOffsetGroup(jibPivot, 'jib_level_offset', { rot: [L.boomAngleRad * 0.65, 0, 0] });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const jibBarUpper = makeMesh(`jib_arm_upper_${tag}`, makeRoundedBox(0.048 * S, 0.075 * S, L.jibLen + 0.08 * S, 0.012 * S, 1, 2.4), matBody);
        jibBarUpper.position.set(sgn * 0.09 * S, 0.065 * S, L.jibLen * 0.5);
        const jibBarLower = makeMesh(`jib_arm_lower_${tag}`, makeRoundedBox(0.042 * S, 0.055 * S, L.jibLen + 0.06 * S, 0.010 * S, 1, 2.4), matDarkIron);
        jibBarLower.position.set(sgn * 0.09 * S, -0.065 * S, L.jibLen * 0.5);
        jibOffset.add(jibBarUpper, jibBarLower);
    }
    makeStrutBetween('jib_hinge_pin', [-0.14 * S, 0.065 * S, 0], [0.14 * S, 0.065 * S, 0], 0.028 * S, matChrome, { parent: jibOffset });

    buildTelescopingPiston(
        'jib_level_piston',
        boomTeleOffset, [0, -0.14 * S, L.innerBoomTipZ - 0.18 * S],
        jibOffset, [0, -0.07 * S, L.jibLen * 0.58],
        [0.036 * S, 0.022 * S],
        { cylinder: matDarkIron, rod: matChrome },
        { embed: 0.015 * S, maxStrokeRatio: 2.2 }
    );

    // ---- 7. Self-Leveling Aerial Work Platform / Operator Basket (`basket_pivot`) ----
    const basketPivot = markNamedPart(mountPivotAtLocal('basket_pivot', jibOffset, [0, 0, L.jibLen], {
        role: 'basket_level', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-45, 45], y: [-90, 90] }
    }));
    const basketOffset = makeOffsetGroup(basketPivot, 'basket_level_offset', { rot: [L.boomAngleRad * 0.35, 0, 0] });

    const basketCenterZ = L.basketD * 0.5 + 0.14 * S;
    const floorY = -0.34 * S;
    const rotDrumGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.11 * S, 0.22 * S], [0, 0.22 * S]], lodSeg(12, 10));
    const rotDrum = makeMesh('basket_rotator_drum', rotDrumGeo, matDarkIron);
    rotDrum.position.set(0, -0.14 * S, 0.04 * S);
    rotDrumGeo.dispose();

    const mountBracket = makeMesh('basket_mount_bracket', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.32 * S, 0.16 * S, 0.018 * S, 2, 2.4)), matChassis);
    mountBracket.position.set(0, -0.16 * S, 0.14 * S);

    const basketFloor = markNamedPart(makeMesh('basket_floor_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.basketW, L.basketFloorH, L.basketD, 0.016 * S, 2, 2.5)), matChassis));
    basketFloor.position.set(0, floorY, basketCenterZ);
    basketOffset.add(rotDrum, mountBracket, basketFloor);

    // Toe-boards around floor perimeter
    const toeH = 0.15 * S;
    const toeY = floorY + L.basketFloorH * 0.5 + toeH * 0.5 - 0.01 * S;
    const frontToe = makeMesh('basket_toe_front', makeRoundedBox(L.basketW - 0.04 * S, toeH, 0.036 * S, 0.008 * S, 1, 2.4), matBody);
    frontToe.position.set(0, toeY, basketCenterZ + L.basketD * 0.5 - 0.025 * S);
    const rearToe = makeMesh('basket_toe_rear', makeRoundedBox(L.basketW - 0.04 * S, toeH, 0.036 * S, 0.008 * S, 1, 2.4), matBody);
    rearToe.position.set(0, toeY, basketCenterZ - L.basketD * 0.5 + 0.025 * S);
    basketOffset.add(frontToe, rearToe);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideToe = makeMesh(`basket_toe_${tag}`, makeRoundedBox(0.036 * S, toeH, L.basketD - 0.08 * S, 0.008 * S, 1, 2.4), matBody);
        sideToe.position.set(sgn * (L.basketW * 0.5 - 0.025 * S), toeY, basketCenterZ);
        basketOffset.add(sideToe);
    }

    // Corner & mid guardrail stanchions
    const railTopY = floorY + L.basketRailH;
    const railMidY = floorY + L.basketRailH * 0.54;
    const hx = L.basketW * 0.5 - 0.03 * S;
    const zF = basketCenterZ + L.basketD * 0.5 - 0.03 * S;
    const zR = basketCenterZ - L.basketD * 0.5 + 0.03 * S;
    const postPts = [
        ['fl', hx, zF], ['fr', -hx, zF],
        ['rl', hx, zR], ['rr', -hx, zR],
        ['ml', 0, zF], ['mr', 0, zR]
    ];
    for (const [tag, px, pz] of postPts) {
        makeStrutBetween(`basket_post_${tag}`, [px, floorY, pz], [px, railTopY, pz], 0.022 * S, matSteel, { embed: 0.015 * S, parent: basketOffset });
    }

    // Horizontal top & mid guardrails (stepped cleanly in Z/X thickness to prevent coplanar Z-fighting)
    for (const [tier, ry, rTube] of [['top', railTopY, 0.024 * S], ['mid', railMidY, 0.019 * S]]) {
        makeStrutBetween(`basket_rail_${tier}_front`, [-hx, ry, zF], [hx, ry, zF], rTube, matBody, { embed: 0.015 * S, parent: basketOffset });
        makeStrutBetween(`basket_rail_${tier}_rear`, [-hx, ry, zR], [hx, ry, zR], rTube, matBody, { embed: 0.015 * S, parent: basketOffset });
        makeStrutBetween(`basket_rail_${tier}_l`, [hx, ry - 0.004 * S, zR], [hx, ry - 0.004 * S, zF], rTube * 0.92, matBody, { embed: 0.015 * S, parent: basketOffset });
        makeStrutBetween(`basket_rail_${tier}_r`, [-hx, ry - 0.004 * S, zR], [-hx, ry - 0.004 * S, zF], rTube * 0.92, matBody, { embed: 0.015 * S, parent: basketOffset });
    }

    // Operator Control Console on front rail + joysticks + E-stop + work floodlights
    const consoleBox = makeMesh('basket_control_console', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.16 * S, 0.24 * S, 0.02 * S, 2, 2.4)), matDarkIron);
    consoleBox.position.set(0, railTopY + 0.06 * S, zF + 0.03 * S);
    consoleBox.rotation.x = 0.24;
    basketOffset.add(consoleBox);
    mountSurfaceDecal('decal_basket_console', consoleBox, matPanelDecal, [0.38 * S, 0.18 * S], { face: '+y', surfaceOffset: 0.0045 });

    for (const [tag, jx] of [['l', 0.12 * S], ['r', -0.06 * S]]) {
        makeStrutBetween(`basket_joystick_${tag}`, [jx, railTopY + 0.12 * S, zF + 0.03 * S], [jx, railTopY + 0.25 * S, zF + 0.06 * S], 0.014 * S, matDarkIron, { parent: basketOffset });
        const knob = makeMesh(`basket_joy_knob_${tag}`, makeRoundedBox(0.042 * S, 0.042 * S, 0.016 * S, 1, 2.6), matChassis);
        knob.position.set(jx, railTopY + 0.26 * S, zF + 0.06 * S);
        basketOffset.add(knob);
    }
    const eStop = makeMesh('basket_estop_button', makeRoundedBox(0.055 * S, 0.042 * S, 0.055 * S, 0.02 * S, 1, 2.6), matAccent);
    eStop.position.set(-0.16 * S, railTopY + 0.15 * S, zF + 0.02 * S);
    basketOffset.add(eStop);

    // Twin LED work floodlights under front handrail + asymmetric side tool tray
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lampHousing = makeMesh(`basket_worklight_body_${tag}`, makeRoundedBox(0.14 * S, 0.09 * S, 0.08 * S, 0.014 * S, 1, 2.4), matDarkIron);
        lampHousing.position.set(sgn * 0.44 * S, railTopY - 0.06 * S, zF + 0.04 * S);
        const lampLens = makeMesh(`basket_worklight_lens_${tag}`, makeRoundedBox(0.105 * S, 0.058 * S, 0.022 * S, 0.006 * S, 1, 2.6), matWorkLight, false);
        lampLens.position.set(sgn * 0.44 * S, railTopY - 0.06 * S, zF + 0.082 * S);
        basketOffset.add(lampHousing, lampLens);
    }
    const toolTray = makeMesh('basket_tool_tray', makeRecessedPanel(0.16 * S, 0.14 * S, 0.42 * S, 0.022 * S, 0.06 * S, 0.008 * S, { upAxis: '+y' }), matAccent);
    toolTray.position.set(hx - 0.09 * S, railMidY + 0.04 * S, basketCenterZ);
    basketOffset.add(toolTray);

    // ---- 8. Sockets & Analytical Colliders ----
    addSocket('driver_seat', basketOffset, [0, floorY + L.basketFloorH * 0.5, basketCenterZ - 0.04 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('claw_tip', jibOffset, [0, 0, L.jibLen], [0, 0, 0], {
        accepts: ['tool', 'prop_small']
    });

    addAutoCollider(chassisMesh, { name: 'col_lift_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(turretDeck, { name: 'col_lift_turret', type: 'box', parentNode: turretPivot, layer: 'vehicle' });
    addAutoCollider(outerBoom, { name: 'col_lift_boom', type: 'box', parentNode: boomOffset, layer: 'vehicle' });
    addAutoCollider(basketFloor, { name: 'col_lift_basket', type: 'box', parentNode: basketOffset, layer: 'vehicle' });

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