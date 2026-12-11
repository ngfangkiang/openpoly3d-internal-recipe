// Asset: classic_lowrider | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Classic 1960s-inspired custom hydraulic lowrider with chrome bumpers, wire whitewall wheels, pinstriping & optional Continental kit.

export const meta = {
    id: 'classic_lowrider',
    name: 'Classic Hydraulic Lowrider',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors'],
    sceneTags: ['vehicle', 'car', 'lowrider', 'classic', 'custom', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'candy_grape', options: ['candy_grape', 'cherry_gold', 'teal_pearl'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.16, min: 3.84, max: 4.48, step: 0.16 },
        hasContinentalKit: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Candy Grape Cruiser',
            values: { colorway: 'candy_grape', accentColor: '', chassisLength: 4.16, hasContinentalKit: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Teal Shaved Coupe',
            values: { colorway: 'teal_pearl', accentColor: '', chassisLength: 3.84, hasContinentalKit: false, openAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Showroom Stretch Open',
            values: { colorway: 'cherry_gold', accentColor: '', chassisLength: 4.48, hasContinentalKit: true, openAmount: 0.75, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Boulevard Night Glow',
            values: { colorway: 'candy_grape', accentColor: '#FF3B6B', chassisLength: 4.16, hasContinentalKit: false, openAmount: 0.0, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Cherry Show Doors',
            values: { colorway: 'cherry_gold', accentColor: '#FF9E2C', chassisLength: 4.32, hasContinentalKit: true, openAmount: 0.5, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['city_cruiser_boulevard_road', 'vinyl_lowrider_driver', 'neon_drivein_diner', 'custom_hydraulic_garage'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['candy_grape', 'cherry_gold', 'teal_pearl'], 'candy_grape');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.84, 4.48, 4.16);
    const hasContinentalKit = options.hasContinentalKit !== undefined ? Boolean(options.hasContinentalKit) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasContinentalKit, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        candy_grape: {
            body: '#5D2A86', roof: '#E6D6F5', trim: '#2A1D36',
            rim: '#DFB048', caliper: '#D4A24C', pinstripe: '#F2C96B',
            underglow: '#D946EF', headlight: '#FFF4D6'
        },
        cherry_gold: {
            body: '#9E1B32', roof: '#F5E6C8', trim: '#2B1B1E',
            rim: '#E2B64E', caliper: '#E63946', pinstripe: '#F6D57A',
            underglow: '#FF9E2C', headlight: '#FFF4D6'
        },
        teal_pearl: {
            body: '#167D7F', roof: '#E8F6F5', trim: '#19292C',
            rim: '#DCE4EC', caliper: '#00E5FF', pinstripe: '#A8F0EC',
            underglow: '#00E5FF', headlight: '#F2FAFF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.candy_grape;
    const glowHex = resolveHex(accentColor, pal.underglow);
    const stripeHex = resolveHex(accentColor, pal.pinstripe);

    const L = strictLayout({
        S,
        length: chassisLength * S,
        width: 1.94 * S,
        groundClearance: 0.17 * S,
        beltlineY: 0.86 * S,
        roofY: 1.57 * S,
        rWheel: 0.36 * S,
        tireW: 0.27 * S,
        frontAxleZ: chassisLength * 0.315 * S,
        rearAxleZ: -chassisLength * 0.315 * S,
        trackHalfW: 0.83 * S,
        doorFrontZ: 0.62 * S,
        doorRearZ: -0.34 * S,
        rHeadlight: 0.088 * S,
        rTaillight: 0.062 * S,
        rSpare: 0.32 * S,
        hasContinentalKit
    });

    const matBody = makeMat('mat_lowrider_body', 'primary_surface', {
        color: pal.body, roughness: 0.18, metalness: 0.22, hdrClearcoat: 0.90, hdrClearcoatRoughness: 0.08
    });
    const matRoof = makeMat('mat_lowrider_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.24, metalness: 0.18, hdrClearcoat: 0.78
    });
    const matTrim = makeMat('mat_lowrider_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.82, metalness: 0.03, microKind: 'leather'
    });
    const matTire = makeMat('mat_lowrider_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matWhitewall = makeMat('mat_lowrider_whitewall', 'secondary_trim', {
        color: '#F4EFE4', roughness: 0.74, metalness: 0.02, aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_lowrider_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.14, metalness: 0.58, hdrMetalness: 0.95
    });
    const matRim = makeMat('mat_lowrider_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94, aoAxis: 'radial_x'
    });
    const matGold = makeMat('mat_lowrider_gold', 'metal_hardware', {
        color: '#DFB048', roughness: 0.20, metalness: 0.56, hdrMetalness: 0.92
    });
    const matRotor = makeMat('mat_lowrider_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_lowrider_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.28, metalness: 0.18, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_lowrider_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.14, transparent: true, opacity: 0.50,
        side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_lowrider_headlight', 'emissive_core', {
        color: pal.headlight, roughness: 0.10, metalness: 0.04,
        emissive: pal.headlight, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: pal.headlight, dayEmissiveIntensity: 0.28,
        nightEmissive: pal.headlight, nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matTurnSignal = makeMat('mat_lowrider_turn', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.14, metalness: 0.04,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.25 : 0.18,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.18,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.25, nightUseAccent: false
    });
    const matTailLight = makeMat('mat_lowrider_taillight', 'emissive_core', {
        color: '#FF2438', roughness: 0.12, metalness: 0.04,
        emissive: '#FF2438', emissiveIntensity: nightMode ? 1.50 : 0.24,
        dayEmissive: '#FF2438', dayEmissiveIntensity: 0.24,
        nightEmissive: '#FF2438', nightEmissiveIntensity: 1.50, nightUseAccent: false
    });
    const matUnderglow = makeMat('mat_lowrider_underglow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.0,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.0,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const hoodDecalMat = makeCanvasDecal('decal_lowrider_hood_pinstripe', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = stripeHex;
        ctx.lineWidth = 5;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        const cx = w * 0.5;
        for (const sgn of [-1, 1]) {
            ctx.beginPath();
            ctx.moveTo(cx, h * 0.12);
            ctx.bezierCurveTo(cx + sgn * 80, h * 0.16, cx + sgn * 155, h * 0.34, cx + sgn * 90, h * 0.56);
            ctx.bezierCurveTo(cx + sgn * 45, h * 0.70, cx + sgn * 135, h * 0.80, cx + sgn * 44, h * 0.88);
            ctx.stroke();

            ctx.beginPath();
            ctx.moveTo(cx + sgn * 24, h * 0.24);
            ctx.quadraticCurveTo(cx + sgn * 110, h * 0.44, cx + sgn * 28, h * 0.72);
            ctx.stroke();

            ctx.beginPath();
            ctx.moveTo(cx + sgn * 14, h * 0.42);
            ctx.lineTo(cx + sgn * 62, h * 0.48);
            ctx.lineTo(cx + sgn * 14, h * 0.54);
            ctx.stroke();
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.moveTo(cx, h * 0.34);
        ctx.lineTo(cx + 16, h * 0.48);
        ctx.lineTo(cx, h * 0.62);
        ctx.lineTo(cx - 16, h * 0.48);
        ctx.closePath();
        ctx.fill();
    }, { width: 512, height: 512, roughness: 0.22, metalness: 0.35 });

    const roofDecalMat = makeCanvasDecal('decal_lowrider_roof_lace', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.body;
        ctx.lineWidth = 6;
        ctx.strokeRect(42, 42, w - 84, h - 84);
        ctx.strokeStyle = stripeHex;
        ctx.lineWidth = 4;
        ctx.strokeRect(58, 58, w - 116, h - 116);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.beginPath();
        ctx.moveTo(cx, 88);
        ctx.lineTo(w - 88, cy);
        ctx.lineTo(cx, h - 88);
        ctx.lineTo(88, cy);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = stripeHex;
        ctx.beginPath();
        ctx.arc(cx, cy, 18, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 512, height: 512, roughness: 0.26, metalness: 0.28 });

    const plateDecalMat = makeCanvasDecal('decal_lowrider_plate', (ctx, w, h) => {
        ctx.fillStyle = '#181A1F';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#DFB048';
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#DFB048';
        ctx.font = 'bold 20px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('BOULEVARD', w * 0.5, 36, w - 32);
        ctx.font = 'bold 54px monospace';
        ctx.fillText('LO-64', w * 0.5, 96, w - 28);
    }, { width: 256, height: 128, transparent: false, roughness: 0.34, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.candy_grape;
        const gx = rHex(applied.accentColor, p.underglow);
        if (matByName.mat_lowrider_body) matByName.mat_lowrider_body.color.set(p.body);
        if (matByName.mat_lowrider_roof) matByName.mat_lowrider_roof.color.set(p.roof);
        if (matByName.mat_lowrider_trim) matByName.mat_lowrider_trim.color.set(p.trim);
        if (matByName.mat_lowrider_rim) matByName.mat_lowrider_rim.color.set(p.rim);
        if (matByName.mat_lowrider_caliper) matByName.mat_lowrider_caliper.color.set(p.caliper);
        if (matByName.mat_lowrider_headlight) {
            matByName.mat_lowrider_headlight.color.set(p.headlight);
            setDayEmissive(matByName.mat_lowrider_headlight, p.headlight, 0.28);
            setNightEmissive(matByName.mat_lowrider_headlight, p.headlight, 1.55);
        }
        if (matByName.mat_lowrider_underglow) {
            matByName.mat_lowrider_underglow.color.set(gx);
            setDayEmissive(matByName.mat_lowrider_underglow, gx, 0.0);
            setNightEmissive(matByName.mat_lowrider_underglow, gx, 1.65);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-7, 7] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.045 * S,
        trunkSlopeDrop: 0.035 * S,
        hoodLength: L.length * 0.34,
        trunkLength: L.length * 0.30,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.groundClearance + 0.13 * S },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.048 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.048 * S, tireWidth: L.tireW }
        ]
    });
    const chassisMesh = markNamedPart(makeMesh('lowrider_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(chassisMesh);
    chassisGeo.dispose();

    const frontBumper = markNamedPart(makeMesh(
        'front_chrome_bumper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width + 0.08 * S, 0.15 * S, 0.22 * S, 0.028 * S, 2, 2.4)),
        matChrome
    ));
    frontBumper.position.set(0, L.groundClearance + 0.11 * S, L.length * 0.5 + 0.03 * S);

    const rearBumper = markNamedPart(makeMesh(
        'rear_chrome_bumper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width + 0.08 * S, 0.15 * S, 0.22 * S, 0.028 * S, 2, 2.4)),
        matChrome
    ));
    rearBumper.position.set(0, L.groundClearance + 0.11 * S, -L.length * 0.5 - 0.03 * S);

    const grillePanel = markNamedPart(makeMesh(
        'front_chrome_grille',
        makeRecessedPanel(L.width * 0.62, 0.22 * S, 0.08 * S, 0.022 * S, 0.042 * S, 0.008 * S),
        matChrome
    ));
    grillePanel.position.set(0, L.groundClearance + 0.34 * S, L.length * 0.5 - 0.005 * S);

    const rearCove = makeMesh(
        'rear_taillight_cove',
        makeRecessedPanel(L.width * 0.86, 0.18 * S, 0.07 * S, 0.020 * S, 0.032 * S, 0.008 * S),
        matChrome
    );
    rearCove.rotation.y = Math.PI;
    rearCove.position.set(0, L.beltlineY - 0.22 * S, -L.length * 0.5 + 0.005 * S);

    const hoodOrnament = makeMesh(
        'hood_ornament_spear',
        bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.035 * S, 0.42 * S, 0.012 * S, 2, 2.4)),
        matGold
    );
    hoodOrnament.position.set(0, L.beltlineY - 0.015 * S, L.length * 0.5 - 0.28 * S);

    chassisPivot.add(frontBumper, rearBumper, grillePanel, rearCove, hoodOrnament);

    for (let i = -2; i <= 2; i++) {
        const bar = makeMesh(`grille_bar_${i + 2}`, makeRoundedBox(L.width * 0.56, 0.018 * S, 0.025 * S, 0.005 * S, 1, 2.6), matChrome);
        bar.position.set(0, L.groundClearance + (0.27 + (i + 2) * 0.035) * S, L.length * 0.5 + 0.012 * S);
        chassisPivot.add(bar);
    }

    const headBezelGeo = makeLatheProfile([
        [0, 0], [L.rHeadlight, 0], [L.rHeadlight, 0.055 * S],
        [L.rHeadlight * 0.82, 0.062 * S], [L.rHeadlight * 0.78, 0.025 * S], [0, 0.025 * S]
    ], 14);
    headBezelGeo.rotateX(Math.PI * 0.5);
    const headLensGeo = makeLatheProfile([
        [0, 0], [L.rHeadlight * 0.76, 0], [L.rHeadlight * 0.72, 0.028 * S], [0, 0.036 * S]
    ], 12);
    headLensGeo.rotateX(Math.PI * 0.5);

    const tailBezelGeo = makeLatheProfile([
        [0, 0], [L.rTaillight, 0], [L.rTaillight, 0.048 * S],
        [L.rTaillight * 0.80, 0.052 * S], [L.rTaillight * 0.76, 0.020 * S], [0, 0.020 * S]
    ], 12);
    tailBezelGeo.rotateX(-Math.PI * 0.5);
    const tailLensGeo = makeLatheProfile([
        [0, 0], [L.rTaillight * 0.74, 0], [L.rTaillight * 0.68, 0.026 * S], [0, 0.032 * S]
    ], 10);
    tailLensGeo.rotateX(-Math.PI * 0.5);

    const exhaustGeo = makeLatheProfile([
        [0, 0], [0.034 * S, 0], [0.044 * S, 0.14 * S], [0.038 * S, 0.24 * S], [0.030 * S, 0.24 * S], [0, 0.20 * S]
    ], 10);
    exhaustGeo.rotateX(-Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';

        const fGuard = makeMesh(`front_bumperette_${tag}`, makeRoundedBox(0.08 * S, 0.21 * S, 0.11 * S, 0.020 * S, 2, 2.4), matChrome);
        fGuard.position.set(sgn * 0.44 * S, L.groundClearance + 0.14 * S, L.length * 0.5 + 0.11 * S);
        const rGuard = makeMesh(`rear_bumperette_${tag}`, makeRoundedBox(0.08 * S, 0.21 * S, 0.11 * S, 0.020 * S, 2, 2.4), matChrome);
        rGuard.position.set(sgn * 0.44 * S, L.groundClearance + 0.14 * S, -L.length * 0.5 - 0.11 * S);
        chassisPivot.add(fGuard, rGuard);

        for (let k = 0; k < 2; k++) {
            const hx = sgn * (0.66 + k * 0.185) * S;
            const hy = L.beltlineY - 0.24 * S;
            const bezel = makeMesh(`headlight_bezel_${tag}_${k}`, headBezelGeo, matChrome);
            bezel.position.set(hx, hy, L.length * 0.5 - 0.012 * S);
            const lens = makeMesh(`headlight_lens_${tag}_${k}`, headLensGeo, matHeadlight, false);
            lens.position.set(hx, hy, L.length * 0.5 + 0.018 * S);
            chassisPivot.add(bezel, lens);
        }

        const turnLamp = makeMesh(`turn_signal_${tag}`, makeRoundedBox(0.18 * S, 0.055 * S, 0.04 * S, 0.010 * S, 1, 2.6), matTurnSignal, false);
        turnLamp.position.set(sgn * 0.72 * S, L.groundClearance + 0.14 * S, L.length * 0.5 + 0.125 * S);
        chassisPivot.add(turnLamp);

        for (let k = 0; k < 3; k++) {
            const tx = sgn * (0.48 + k * 0.155) * S;
            const ty = L.beltlineY - 0.22 * S;
            const tBezel = makeMesh(`taillight_bezel_${tag}_${k}`, tailBezelGeo, matChrome);
            tBezel.position.set(tx, ty, -L.length * 0.5 + 0.008 * S);
            const tLens = makeMesh(`taillight_lens_${tag}_${k}`, tailLensGeo, matTailLight, false);
            tLens.position.set(tx, ty, -L.length * 0.5 - 0.016 * S);
            chassisPivot.add(tBezel, tLens);
        }

        const pipe = makeMesh(`bellflower_exhaust_${tag}`, exhaustGeo, matChrome);
        pipe.position.set(sgn * 0.54 * S, L.groundClearance + 0.04 * S, -L.length * 0.5 + 0.04 * S);
        chassisPivot.add(pipe);

        const spearF = makeMesh(`side_spear_front_${tag}`, makeRoundedBox(0.028 * S, 0.042 * S, L.length * 0.5 - L.doorFrontZ - 0.08 * S, 0.008 * S, 1, 2.5), matChrome);
        spearF.position.set(sgn * (L.width * 0.5 + 0.010 * S), L.beltlineY - 0.16 * S, (L.length * 0.5 + L.doorFrontZ) * 0.5);
        const spearR = makeMesh(`side_spear_rear_${tag}`, makeRoundedBox(0.028 * S, 0.042 * S, L.length * 0.5 + L.doorRearZ - 0.08 * S, 0.008 * S, 1, 2.5), matChrome);
        spearR.position.set(sgn * (L.width * 0.5 + 0.010 * S), L.beltlineY - 0.16 * S, (-L.length * 0.5 + L.doorRearZ) * 0.5);

        const rocker = makeMesh(`chrome_rocker_${tag}`, makeRoundedBox(0.036 * S, 0.068 * S, L.frontAxleZ - L.rearAxleZ - L.rWheel * 2.22, 0.012 * S, 1, 2.4), matChrome);
        rocker.position.set(sgn * (L.width * 0.5 + 0.012 * S), L.groundClearance + 0.055 * S, 0);

        const glowBar = makeMesh(`underglow_tube_${tag}`, makeRoundedBox(0.028 * S, 0.024 * S, L.frontAxleZ - L.rearAxleZ - L.rWheel * 2.35, 0.008 * S, 1, 2.6), matUnderglow, false);
        glowBar.position.set(sgn * (L.width * 0.43), L.groundClearance - 0.014 * S, 0);

        chassisPivot.add(spearF, spearR, rocker, glowBar);
    }
    headBezelGeo.dispose();
    headLensGeo.dispose();
    tailBezelGeo.dispose();
    tailLensGeo.dispose();
    exhaustGeo.dispose();

    const plateX = hasContinentalKit ? 0.56 * S : 0;
    const plateFrame = makeMesh('rear_plate_frame', makeRoundedBox(0.34 * S, 0.17 * S, 0.03 * S, 0.008 * S, 1, 2.5), matChrome);
    plateFrame.position.set(plateX, L.groundClearance + 0.27 * S, -L.length * 0.5 - 0.012 * S);
    chassisPivot.add(plateFrame);
    mountSurfaceDecal('rear_license_plate', plateFrame, plateDecalMat, null, { face: '-z', fitRatio: 0.88, surfaceOffset: 0.0045 });

    const gh = buildVehicleGreenhouse('lowrider_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.roofY,
        cabinHalfW: L.width * 0.45,
        roofHalfW: L.width * 0.38,
        frontBotZ: L.doorFrontZ,
        frontTopZ: 0.22 * S,
        rearBotZ: -1.04 * S,
        rearTopZ: -0.76 * S,
        openableFrontDoors: true,
        doorFrontZ: L.doorFrontZ,
        doorRearZ: L.doorRearZ
    }, { body: matRoof, trim: matChrome, glass: matGlass });

    mountSurfaceDecal('hood_pinstripe_decal', chassisMesh, hoodDecalMat, [L.width * 0.58, 0.92 * S], {
        face: '+y', offsetUV: [0, -(L.doorFrontZ + L.length * 0.5) * 0.5], surfaceOffset: 0.0045, conformToSurface: 'auto'
    });
    mountSurfaceDecal('roof_lace_decal', gh.roofMesh, roofDecalMat, [L.width * 0.52, 0.78 * S], {
        face: '+y', offsetUV: [0, 0], surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S,
            greenhouse: gh,
            doorFrontZ: L.doorFrontZ,
            doorRearZ: L.doorRearZ,
            doorBotY: L.groundClearance + 0.13 * S,
            beltlineY: L.beltlineY,
            bodyHalfW: L.width * 0.5,
            openAmount
        }, { body: matBody, trim: matChrome, interior: matTrim, glass: matGlass, accent: matGold });
        buildVehicleSideMirror(side, door, { body: matChrome, trim: matChrome, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ,
        hudColor: glowHex
    }, { trim: matTrim, hardware: matChrome });

    // Hero Asymmetry 1: Driver-side chrome A-pillar cruiser spotlight (+X)
    const spotBase = makeMesh('pillar_spotlight_mount', makeRoundedBox(0.055 * S, 0.055 * S, 0.075 * S, 0.012 * S, 1, 2.4), matChrome);
    spotBase.position.set(L.width * 0.445, L.beltlineY + 0.17 * S, L.doorFrontZ - 0.12 * S);
    const spotHousingGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0.025 * S], [0.078 * S, 0.095 * S], [0.072 * S, 0.125 * S], [0, 0.115 * S]
    ], 12);
    spotHousingGeo.rotateX(Math.PI * 0.5);
    const spotHousing = makeMesh('pillar_spotlight_housing', spotHousingGeo, matChrome);
    spotHousing.position.set(L.width * 0.495, L.beltlineY + 0.18 * S, L.doorFrontZ - 0.07 * S);
    const spotLens = makeMesh('pillar_spotlight_lens', makeRoundedBox(0.11 * S, 0.11 * S, 0.022 * S, 0.045 * S, 1, 2.4), matHeadlight, false);
    spotLens.position.set(L.width * 0.495, L.beltlineY + 0.18 * S, L.doorFrontZ + 0.052 * S);
    chassisPivot.add(spotBase, spotHousing, spotLens);
    spotHousingGeo.dispose();

    // Hero Asymmetry 2: Rear-right tilted chrome whip antenna (-X)
    const antBase = makeMesh('whip_antenna_base', makeRoundedBox(0.052 * S, 0.048 * S, 0.065 * S, 0.012 * S, 1, 2.4), matChrome);
    antBase.position.set(-L.width * 0.43, L.beltlineY - 0.02 * S, -L.length * 0.5 + 0.26 * S);
    makeStrutBetween(
        'whip_antenna_mast',
        [-L.width * 0.43, L.beltlineY - 0.01 * S, -L.length * 0.5 + 0.26 * S],
        [-L.width * 0.45, L.roofY + 0.28 * S, -L.length * 0.5 - 0.06 * S],
        [0.012 * S, 0.005 * S], matChrome, { parent: chassisPivot, embed: 0.015 * S }
    );
    chassisPivot.add(antBase);

    if (hasContinentalKit) {
        const spareCenterZ = -L.length * 0.5 - 0.22 * S;
        const spareCenterY = L.groundClearance + 0.42 * S;
        const spareCradle = makeMesh('continental_kit_cradle', bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, 0.12 * S, 0.28 * S, 0.02 * S, 2, 2.4)), matChrome);
        spareCradle.position.set(0, L.groundClearance + 0.13 * S, -L.length * 0.5 - 0.16 * S);

        const spareShroudGeo = makeLatheProfile([
            [0, -0.095 * S], [L.rSpare * 0.92, -0.095 * S], [L.rSpare, -0.065 * S],
            [L.rSpare, 0.065 * S], [L.rSpare * 0.92, 0.095 * S], [0, 0.095 * S]
        ], 18);
        spareShroudGeo.rotateX(Math.PI * 0.5);
        const spareShroud = markNamedPart(makeMesh('continental_spare_shroud', spareShroudGeo, matBody));
        spareShroud.position.set(0, spareCenterY, spareCenterZ);
        spareShroudGeo.dispose();

        const spareRingGeo = new THREE.TorusGeometry(L.rSpare, 0.026 * S, 8, 22);
        const spareRing = makeMesh('continental_chrome_ring', spareRingGeo, matChrome);
        spareRing.position.set(0, spareCenterY, spareCenterZ);
        spareRingGeo.dispose();

        const spareHub = makeMesh('continental_gold_medallion', makeRoundedBox(0.18 * S, 0.18 * S, 0.045 * S, 0.065 * S, 2, 2.4), matGold);
        spareHub.position.set(0, spareCenterY, spareCenterZ - 0.092 * S);

        const sunVisor = markNamedPart(makeMesh(
            'windshield_sun_visor',
            bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.76, 0.042 * S, 0.24 * S, 0.012 * S, 2, 2.4)),
            matRoof
        ));
        sunVisor.position.set(0, L.roofY - 0.055 * S, 0.34 * S);
        sunVisor.rotation.x = 0.24;

        const visorTrim = makeMesh('sun_visor_chrome_lip', makeRoundedBox(L.width * 0.77, 0.022 * S, 0.032 * S, 0.008 * S, 1, 2.5), matChrome);
        visorTrim.position.set(0, L.roofY - 0.082 * S, 0.455 * S);

        chassisPivot.add(spareCradle, spareShroud, spareRing, spareHub, sunVisor, visorTrim);
    }

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.048 * S, 0.030 * S, 6, 16, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    const whitewallGeo = new THREE.TorusGeometry(L.rWheel * 0.74, 0.032 * S, 6, 18);
    whitewallGeo.rotateY(Math.PI * 0.5);
    const knockoffGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0.012 * S], [0.036 * S, 0.058 * S], [0.014 * S, 0.072 * S], [0, 0.074 * S]
    ], 10);

    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.042 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`chrome_arch_trim_${axleTag}${side}`, flareGeo, matChrome);
            flare.position.set(sgn * (L.width * 0.5 + 0.008 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            makeStrutBetween(
                `hydraulic_ram_${axleTag}${side}`,
                [sgn * (L.trackHalfW - 0.16 * S), L.rWheel + 0.02 * S, zPos],
                [sgn * (L.trackHalfW - 0.19 * S), L.rWheel + 0.34 * S, zPos],
                [0.026 * S, 0.020 * S], matChrome, { parent: chassisPivot, embed: 0.02 * S }
            );

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-30, 30] }
                })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, {
                scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 8
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

            const ww = makeMesh(`whitewall_${axleTag}${side}`, whitewallGeo, matWhitewall);
            ww.position.set(sgn * (L.tireW * 0.48), 0, 0);
            const ko = makeMesh(`knockoff_spinner_${axleTag}${side}`, knockoffGeo, matRim);
            ko.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            ko.position.set(sgn * (L.tireW * 0.46), 0, 0);
            wPivot.add(ww, ko);
        }
    }
    flareGeo.dispose();
    whitewallGeo.dispose();
    knockoffGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.36 * S, L.groundClearance + 0.34 * S, 0.02 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addAutoCollider(chassisPivot, { name: 'col_lowrider_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}