// Asset: toy_racing_car | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Pivot: bottom-center

export const meta = {
    id: 'toy_racing_car',
    name: 'Toy Racing Car',
    pack: 'racing_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.3, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'windup_key'],
    sceneTags: ['vehicle', 'racing', 'toy', 'car', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_racer', options: ['crimson_racer', 'cobalt_turbo', 'sunburst_gp'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 3.84, min: 3.6, max: 4.24, step: 0.16 },
        aeroKit: { type: 'select', group: 'structure', default: 'wing_and_key', options: ['wing_and_key', 'wing_only', 'key_only', 'street_clean'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Crimson Turbo',
            values: { colorway: 'crimson_racer', accentColor: '', chassisLength: 3.84, aeroKit: 'wing_and_key', openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Wind-Up',
            values: { colorway: 'sunburst_gp', accentColor: '', chassisLength: 3.6, aeroKit: 'key_only', openAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Grand Prix Open',
            values: { colorway: 'cobalt_turbo', accentColor: '', chassisLength: 4.24, aeroKit: 'wing_and_key', openAmount: 0.8, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Track GT',
            values: { colorway: 'cobalt_turbo', accentColor: '#00E5FF', chassisLength: 3.84, aeroKit: 'wing_only', openAmount: 0.0, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Street Coupe Open',
            values: { colorway: 'sunburst_gp', accentColor: '#FF9E2C', chassisLength: 4.0, aeroKit: 'street_clean', openAmount: 0.5, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['racing_checkered_gate', 'toy_pit_stop_garage', 'mini_turbo_kart', 'racing_trophy_podium'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_racer', 'cobalt_turbo', 'sunburst_gp'], 'crimson_racer');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.6, 4.24, 3.84);
    const aeroKit = pick(options.aeroKit, ['wing_and_key', 'wing_only', 'key_only', 'street_clean'], 'wing_and_key');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, aeroKit, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_racer: { body: '#C93B4B', stripe: '#FFF6E5', trim: '#252A34', rim: '#D4A24C', caliper: '#FF9E2C', light: '#FFF3C4', numBg: '#FFF6E5', numInk: '#1F242D', numText: '01' },
        cobalt_turbo: { body: '#2F6FD6', stripe: '#EEF5FB', trim: '#1F242E', rim: '#C2CDD8', caliper: '#FF3B6B', light: '#00E5FF', numBg: '#EEF5FB', numInk: '#1A2B4C', numText: '07' },
        sunburst_gp: { body: '#E89B2D', stripe: '#FFF6E5', trim: '#262B35', rim: '#B8C4D0', caliper: '#C93B4B', light: '#FF9E2C', numBg: '#FFF6E5', numInk: '#2B2218', numText: '88' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_racer;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        length: chassisLength * S,
        width: 1.92 * S,
        groundClearance: 0.22 * S,
        beltlineY: 0.88 * S,
        roofY: 1.58 * S,
        rWheel: 0.40 * S,
        tireW: 0.30 * S,
        frontAxleZ: chassisLength * 0.31 * S,
        rearAxleZ: -chassisLength * 0.31 * S,
        trackHalfW: 0.84 * S,
        doorFrontZ: 0.62 * S,
        doorRearZ: -0.26 * S,
        doorBotY: 0.36 * S,
        cabinHalfW: 0.86 * S,
        roofHalfW: 0.71 * S,
        frontTopZ: 0.22 * S,
        rearBotZ: -1.14 * S,
        rearTopZ: -0.80 * S,
        hasRearWing: aeroKit === 'wing_and_key' || aeroKit === 'wing_only',
        hasWindupKey: aeroKit === 'wing_and_key' || aeroKit === 'key_only'
    });

    const matBody = makeMat('mat_racer_body', 'primary_surface', {
        color: pal.body, roughness: Math.min(0.22, roleProfile.roughnessLadder.armorOrPaint),
        metalness: 0.12, hdrClearcoat: 0.88, hdrClearcoatRoughness: 0.08
    });
    const matStripe = makeMat('mat_racer_stripe', 'secondary_trim', {
        color: pal.stripe, roughness: 0.26, metalness: 0.06, hdrClearcoat: 0.72
    });
    const matTrim = makeMat('mat_racer_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.06, microKind: 'carbon_weave'
    });
    const matTire = makeMat('mat_racer_tire', 'secondary_trim', {
        color: '#1F232A', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_racer_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_racer_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_racer_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.26, metalness: 0.20, aoAxis: 'radial_x'
    });
    const matBrass = makeMat('mat_racer_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matChrome = makeMat('mat_racer_chrome', 'metal_hardware', {
        color: '#D6DFE8', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matGlass = makeMat('mat_racer_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.15,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matLight = makeMat('mat_racer_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.5 : 0.3,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.3,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_racer_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matDecalRoundel = makeCanvasDecal('mat_racer_roundel', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.45;
        ctx.fillStyle = pal.numBg;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = w * 0.045;
        ctx.strokeStyle = pal.numInk;
        ctx.stroke();
        ctx.lineWidth = w * 0.018;
        ctx.strokeStyle = pal.body;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.numInk;
        ctx.font = `900 ${Math.round(w * 0.44)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.numText, cx, cy + h * 0.03, w * 0.68);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.30, metalness: 0.04 });

    const matDecalPlate = makeCanvasDecal('mat_racer_plate', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = '#252A34';
        ctx.lineWidth = 14;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.fillStyle = pal.body;
        ctx.fillRect(28, 28, w - 56, 34);
        ctx.fillStyle = '#1F242D';
        ctx.font = '900 108px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`TOY-${pal.numText}`, w * 0.5, h * 0.60, w - 76);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.06 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_racer;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_racer_body) matByName.mat_racer_body.color.set(p.body);
        if (matByName.mat_racer_stripe) matByName.mat_racer_stripe.color.set(p.stripe);
        if (matByName.mat_racer_rim) matByName.mat_racer_rim.color.set(p.rim);
        if (matByName.mat_racer_caliper) matByName.mat_racer_caliper.color.set(p.caliper);
        if (matByName.mat_racer_light) {
            matByName.mat_racer_light.color.set(lx);
            setDayEmissive(matByName.mat_racer_light, lx, 0.3);
            setNightEmissive(matByName.mat_racer_light, lx, 1.5);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-6, 6], z: [-6, 6] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.14 * S, trunkSlopeDrop: 0.06 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW }
        ]
    });
    const chassisMesh = markNamedPart(makeMesh('racer_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(chassisMesh);
    chassisGeo.dispose();

    const splitter = makeMesh('front_splitter', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.07 * S, 0.28 * S, 0.016 * S, 2, 2.5)), matTrim);
    splitter.position.set(0, L.groundClearance + 0.025 * S, L.length * 0.5 - 0.02 * S);
    const grille = makeMesh('front_grille', makeRecessedPanel(L.width * 0.54, 0.22 * S, 0.08 * S, 0.024 * S, 0.045 * S, 0.008 * S), matTrim);
    grille.position.set(0, L.groundClearance + 0.25 * S, L.length * 0.5 - 0.01 * S);
    const frontLipStripe = makeMesh('front_lip_stripe', makeRoundedBox(L.width * 0.90, 0.026 * S, 0.04 * S, 0.008 * S, 1, 2.4), matStripe);
    frontLipStripe.position.set(0, L.groundClearance + 0.04 * S, L.length * 0.5 + 0.11 * S);
    chassisPivot.add(splitter, grille, frontLipStripe);

    const hoodBulge = makeMesh('hood_power_bulge', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.065 * S, 0.92 * S, 0.022 * S, 2, 2.4, 0.88)), matBody);
    hoodBulge.position.set(0, L.beltlineY - 0.05 * S, L.frontAxleZ - 0.04 * S);
    hoodBulge.rotation.x = 0.095;
    chassisPivot.add(hoodBulge);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hStripe = makeMesh(`hood_racing_stripe_${tag}`, makeRoundedBox(0.11 * S, 0.02 * S, 0.90 * S, 0.006 * S, 1, 2.4), matStripe);
        hStripe.position.set(sgn * 0.12 * S, L.beltlineY - 0.014 * S, L.frontAxleZ - 0.04 * S);
        hStripe.rotation.x = 0.095;
        chassisPivot.add(hStripe);
    }
    mountSurfaceDecal('hood_number_roundel', hoodBulge, matDecalRoundel, [0.54 * S, 0.54 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, conformToSurface: 'auto'
    });

    const towRingGeo = new THREE.TorusGeometry(0.052 * S, 0.016 * S, 8, 16);
    towRingGeo.rotateX(Math.PI * 0.5);
    const towHook = markNamedPart(makeMesh('front_tow_hook_r', towRingGeo, matBrass));
    towHook.position.set(-0.54 * S, L.groundClearance + 0.12 * S, L.length * 0.5 + 0.09 * S);
    chassisPivot.add(towHook);
    towRingGeo.dispose();

    const diffuser = makeMesh('rear_diffuser', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.16 * S, 0.20 * S, 0.018 * S, 2, 2.5)), matTrim);
    diffuser.position.set(0, L.groundClearance + 0.08 * S, -L.length * 0.5 + 0.02 * S);
    chassisPivot.add(diffuser);
    for (let i = -1; i <= 1; i++) {
        const strake = makeMesh(`diffuser_strake_${i + 1}`, makeRoundedBox(0.028 * S, 0.13 * S, 0.14 * S, 0.006 * S, 1, 2.4), matTrim);
        strake.position.set(i * 0.22 * S, L.groundClearance + 0.065 * S, -L.length * 0.5 - 0.055 * S);
        chassisPivot.add(strake);
    }

    const plateHolder = makeMesh('rear_plate_holder', makeRoundedBox(0.46 * S, 0.21 * S, 0.036 * S, 0.008 * S, 1, 2.4), matTrim);
    plateHolder.position.set(0, L.groundClearance + 0.24 * S, -L.length * 0.5 - 0.006 * S);
    chassisPivot.add(plateHolder);
    mountSurfaceDecal('rear_license_plate', plateHolder, matDecalPlate, [0.42 * S, 0.18 * S], {
        face: '-z', shape: 'rect', surfaceOffset: 0.0045 * S
    });

    const exhaustGeo = makeLatheProfile([
        [0, 0], [0.046 * S, 0], [0.052 * S, 0.02 * S], [0.052 * S, 0.18 * S],
        [0.036 * S, 0.18 * S], [0.034 * S, 0.12 * S], [0, 0.12 * S]
    ], 12);
    exhaustGeo.rotateX(-Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pipe = makeMesh(`exhaust_tip_${tag}`, exhaustGeo, matChrome);
        pipe.position.set(sgn * 0.54 * S, L.groundClearance + 0.09 * S, -L.length * 0.5 + 0.02 * S);
        chassisPivot.add(pipe);
    }
    exhaustGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const skirt = makeMesh(`side_skirt_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.08 * S, 1.48 * S, 0.018 * S, 2, 2.5)), matTrim);
        skirt.position.set(sgn * (L.width * 0.5 + 0.02 * S), L.groundClearance + 0.04 * S, 0.02 * S);
        const scoop = makeMesh(`side_intake_${tag}`, makeRecessedPanel(0.08 * S, 0.24 * S, 0.52 * S, 0.022 * S, 0.042 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        scoop.position.set(sgn * (L.width * 0.5 - 0.012 * S), L.beltlineY - 0.26 * S, -0.58 * S);
        chassisPivot.add(skirt, scoop);
    }

    const gh = buildVehicleGreenhouse('racer_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY,
        cabinHalfW: L.cabinHalfW, roofHalfW: L.roofHalfW,
        frontBotZ: L.doorFrontZ, frontTopZ: L.frontTopZ,
        rearBotZ: L.rearBotZ, rearTopZ: L.rearTopZ,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    mountSurfaceDecal('roof_number_roundel', gh.roofMesh, matDecalRoundel, [0.56 * S, 0.56 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, offsetUV: [0, 0.06 * S]
    });

    const roofFin = makeMesh('roof_shark_fin', bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.095 * S, 0.22 * S, 0.012 * S, 2, 2.4, 0.45)), matTrim);
    roofFin.position.set(0, L.roofY + 0.04 * S, L.rearTopZ + 0.14 * S);
    chassisPivot.add(roofFin);

    const antBaseZ = -L.length * 0.5 + 0.34 * S;
    const antBasePos = [0.64 * S, L.beltlineY - 0.06 * S, antBaseZ];
    const antTipPos = [0.68 * S, L.beltlineY + 0.52 * S, antBaseZ - 0.10 * S];
    makeStrutBetween('radio_antenna_mast_l', antBasePos, antTipPos, [0.016 * S, 0.007 * S], matChrome, { embedA: 0.025 * S, parent: chassisPivot });
    const antBall = makeMesh('radio_antenna_tip_l', new THREE.SphereGeometry(0.026 * S, 10, 8), matBrass);
    antBall.position.set(antTipPos[0], antTipPos[1], antTipPos[2]);
    chassisPivot.add(antBall);

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY, beltlineY: L.beltlineY, bodyHalfW: L.width * 0.5, openAmount
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, hudColor: lightHex
    }, { trim: matTrim });

    const hlRingGeo = new THREE.TorusGeometry(0.115 * S, 0.018 * S, 8, 16);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlY = L.beltlineY - 0.22 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.24 * S, 0.08 * S, 0.022 * S, 0.036 * S, 0.01 * S), matTrim);
        hlBezel.position.set(sgn * 0.62 * S, hlY, L.length * 0.5 - 0.012 * S);
        const hlRing = makeMesh(`headlight_ring_${tag}`, hlRingGeo, matChrome);
        hlRing.position.set(sgn * 0.62 * S, hlY, L.length * 0.5 + 0.022 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.20 * S, 0.16 * S, 0.03 * S, 0.04 * S, 2, 2.2), matLight, false);
        hlLens.position.set(sgn * 0.62 * S, hlY, L.length * 0.5 + 0.016 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.36 * S, 0.14 * S, 0.07 * S, 0.020 * S, 0.032 * S, 0.008 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.62 * S, L.beltlineY - 0.17 * S, -L.length * 0.5 + 0.012 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.28 * S, 0.08 * S, 0.024 * S, 0.012 * S, 1, 2.5), matTailLight, false);
        tlLens.position.set(sgn * 0.62 * S, L.beltlineY - 0.17 * S, -L.length * 0.5 - 0.016 * S);
        chassisPivot.add(hlBezel, hlRing, hlLens, tlBezel, tlLens);
    }
    hlRingGeo.dispose();

    if (L.hasRearWing) {
        const wingY = L.beltlineY + 0.34 * S;
        const wingZ = -L.length * 0.5 + 0.22 * S;
        const wingSpanHalf = L.width * 0.48;
        const wingBladeGeo = makeLoftSurface(
            [[-wingSpanHalf, wingY, wingZ], [wingSpanHalf, wingY, wingZ]],
            [
                { t: 0, profile: 'airfoil', thickness: 0.052 * S, chord: 0.34 * S },
                { t: 1, profile: 'airfoil', thickness: 0.052 * S, chord: 0.34 * S }
            ],
            { tubularSeg: 8, radialSeg: 14, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
        );
        const wingBlade = markNamedPart(makeMesh('rear_gt_wing', wingBladeGeo, matBody));
        chassisPivot.add(wingBlade);
        wingBladeGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const pylon = makeMesh(`rear_wing_pylon_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.40 * S, 0.20 * S, 0.012 * S, 2, 2.4)), matTrim);
            pylon.position.set(sgn * 0.46 * S, L.beltlineY + 0.14 * S, wingZ + 0.03 * S);
            pylon.rotation.x = -0.18;
            const endplate = makeMesh(`rear_wing_endplate_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.22 * S, 0.42 * S, 0.010 * S, 2, 2.4)), matStripe);
            endplate.position.set(sgn * (wingSpanHalf + 0.014 * S), wingY + 0.01 * S, wingZ + 0.02 * S);
            chassisPivot.add(pylon, endplate);
        }
    }

    if (L.hasWindupKey) {
        const keyY = L.beltlineY - 0.17 * S;
        const keyZ = -L.length * 0.5 + 0.01 * S;
        const escutcheonGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.03 * S], [0.072 * S, 0.05 * S], [0, 0.05 * S]], 14);
        escutcheonGeo.rotateX(-Math.PI * 0.5);
        const escutcheon = makeMesh('windup_key_escutcheon', escutcheonGeo, matTrim);
        escutcheon.position.set(0, keyY, keyZ + 0.01 * S);
        chassisPivot.add(escutcheon);
        escutcheonGeo.dispose();

        const keyPivot = markNamedPart(mountPivotAtLocal('windup_key_pivot', chassisPivot, [0, keyY, keyZ], {
            role: 'windup_key', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 14, spinAxis: 'z' }
        }));
        const shaftGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.26 * S], [0.055 * S, 0.28 * S], [0, 0.28 * S]], 12);
        shaftGeo.rotateX(-Math.PI * 0.5);
        const keyShaft = makeMesh('windup_key_shaft', shaftGeo, matBrass);
        keyShaft.position.set(0, 0, 0.02 * S);
        keyPivot.add(keyShaft);
        shaftGeo.dispose();

        const bowGeo = new THREE.TorusGeometry(0.145 * S, 0.036 * S, 10, 20);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bow = makeMesh(`windup_key_bow_${tag}`, bowGeo, matBrass);
            bow.position.set(sgn * 0.145 * S, 0, -0.34 * S);
            bow.scale.set(1.0, 1.18, 0.85);
            keyPivot.add(bow);
        }
        bowGeo.dispose();
    }

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.058 * S, 0.042 * S, 6, 16, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.045 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.014 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-32, 32] }
                })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, {
                scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 5
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.36 * S, L.groundClearance + 0.35 * S, 0.02 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('thruster_fx_l', chassisPivot, [0.54 * S, L.groundClearance + 0.09 * S, -L.length * 0.5 - 0.16 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_r', chassisPivot, [-0.54 * S, L.groundClearance + 0.09 * S, -L.length * 0.5 - 0.16 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(chassisPivot, { name: 'col_racer_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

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