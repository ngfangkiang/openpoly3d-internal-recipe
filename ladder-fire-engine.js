// Asset: ladder_fire_engine | Pack: emergency_rescue | OpenPoly3D V1.0 Recipe
// Hero-stylized 16A fire engine with openable cab doors, recessed roll-up lockers, pump panel, and articulated aerial ladder.

export const meta = {
    id: 'ladder_fire_engine',
    name: 'Ladder Fire Engine',
    pack: 'emergency_rescue',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'articulated_ladder'],
    sceneTags: ['vehicle', 'fire_engine', 'emergency', 'rescue', 'truck', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_rescue', options: ['crimson_rescue', 'lime_airport', 'vintage_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 5.4, min: 4.8, max: 6.0, step: 0.3 },
        hasAerialLadder: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Crimson Ladder Engine',
            values: { colorway: 'crimson_rescue', accentColor: '', chassisLength: 5.4, hasAerialLadder: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact City Pumper',
            values: { colorway: 'crimson_rescue', accentColor: '', chassisLength: 4.8, hasAerialLadder: false, openAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Grand Aerial Deployed',
            values: { colorway: 'crimson_rescue', accentColor: '', chassisLength: 6.0, hasAerialLadder: true, openAmount: 0.8, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Airport Crash Tender',
            values: { colorway: 'lime_airport', accentColor: '#00E5FF', chassisLength: 5.7, hasAerialLadder: true, openAmount: 0.2, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Heritage Brass Pumper',
            values: { colorway: 'vintage_brass', accentColor: '#FF9E2C', chassisLength: 5.1, hasAerialLadder: false, openAmount: 0.6, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['emergency_ambulance_van', 'fire_station_garage', 'firefighter_vinyl_hero', 'pressurized_fire_hydrant'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior, buildTelescopingPiston,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_rescue', 'lime_airport', 'vintage_brass'], 'crimson_rescue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 4.8, 6.0, 5.4);
    const hasAerialLadder = options.hasAerialLadder !== undefined ? Boolean(options.hasAerialLadder) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasAerialLadder, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_rescue: {
            body: '#C92A35', stripe: '#F4F7FA', trim: '#252A34', shutter: '#B6C1CC',
            chrome: '#DCE4EC', brass: '#D4A24C', rim: '#C8D3DE', caliper: '#E63946',
            beaconA: '#FF2A3C', beaconB: '#00E5FF', headLight: '#FFF4D6'
        },
        lime_airport: {
            body: '#A9D628', stripe: '#1F262E', trim: '#1E232B', shutter: '#AEB9C4',
            chrome: '#D4DDE6', brass: '#CFA049', rim: '#B4BFC9', caliper: '#FF9E2C',
            beaconA: '#FF9E2C', beaconB: '#00E5FF', headLight: '#EEF9FF'
        },
        vintage_brass: {
            body: '#8E1F28', stripe: '#E8C468', trim: '#2B2320', shutter: '#A89F94',
            chrome: '#E2C06D', brass: '#D9A543', rim: '#D4A24C', caliper: '#C93B4B',
            beaconA: '#FF3B30', beaconB: '#FF9E2C', headLight: '#FFE4A8'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_rescue;
    const beaconBHex = resolveHex(accentColor, pal.beaconB);
    const headLightHex = pal.headLight;

    const L = strictLayout({
        S,
        length: chassisLength * S,
        width: 2.28 * S,
        halfW: 1.14 * S,
        rWheel: 0.46 * S,
        tireW: 0.34 * S,
        groundClearance: 0.28 * S,
        beltlineY: 1.26 * S,
        roofY: 2.24 * S,
        bodyTopY: 2.04 * S,
        frontAxleZ: chassisLength * 0.30 * S,
        rearAxleZ: -chassisLength * 0.29 * S,
        trackHalfW: 0.98 * S,
        doorFrontZ: (chassisLength * 0.30 + 0.42) * S,
        doorRearZ: (chassisLength * 0.30 - 0.52) * S,
        doorBotY: (0.46 * 2 + 0.08) * S,
        cabRearZ: (chassisLength * 0.30 - 0.94) * S,
        bodyFrontZ: (chassisLength * 0.30 - 0.98) * S,
        bodyRearZ: (-chassisLength * 0.5 + 0.08) * S,
        turretZ: (-chassisLength * 0.29 + 0.10) * S,
        hasAerialLadder
    });

    const bodyLen = L.bodyFrontZ - L.bodyRearZ;
    const bodyCenterZ = (L.bodyFrontZ + L.bodyRearZ) * 0.5;
    const bodyUpperH = L.bodyTopY - L.beltlineY;

    const matBody = makeMat('mat_fire_body', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.24, metalness: 0.14, hdrClearcoat: 0.82
    });
    const matStripe = makeMat('mat_fire_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.34, metalness: 0.08
    });
    const matTrim = makeMat('mat_fire_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.80, metalness: 0.06, microKind: 'rubber'
    });
    const matShutter = makeMat('mat_fire_shutter', 'metal_hardware', {
        color: pal.shutter, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86, microKind: 'panel_lines'
    });
    const matChrome = makeMat('mat_fire_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matBrass = makeMat('mat_fire_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLadder = makeMat('mat_fire_ladder', 'metal_hardware', {
        color: '#D5DEE6', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matHose = makeMat('mat_fire_hose', 'cloth_accent', {
        color: '#E5D3A3', roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matTire = makeMat('mat_fire_tire', 'secondary_trim', {
        color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_fire_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_fire_rotor', 'metal_hardware', {
        color: '#6C7480', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_fire_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.28, metalness: 0.20, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_fire_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.14, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_fire_headlight', 'emissive_core', {
        color: headLightHex, roughness: 0.12, metalness: 0.05,
        emissive: headLightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: headLightHex, dayEmissiveIntensity: 0.28, nightEmissive: headLightHex, nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matBeaconA = makeMat('mat_fire_beacon_a', 'emissive_core', {
        color: pal.beaconA, roughness: 0.12, metalness: 0.05,
        emissive: pal.beaconA, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: pal.beaconA, dayEmissiveIntensity: 0.35, nightEmissive: pal.beaconA, nightEmissiveIntensity: 1.65, nightUseAccent: false
    });
    const matBeaconB = makeMat('mat_fire_beacon_b', 'emissive_core', {
        color: beaconBHex, roughness: 0.12, metalness: 0.05,
        emissive: beaconBHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: beaconBHex, dayEmissiveIntensity: 0.35, nightEmissive: beaconBHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matTaillight = makeMat('mat_fire_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.4 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.4, nightUseAccent: false
    });

    const matDecalCrest = makeCanvasDecal('decal_fire_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#F4F7FA';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.055;
        ctx.stroke();
        ctx.fillStyle = '#B81D24';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.33, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#F4F7FA';
        ctx.fillRect(cx - w * 0.07, cy - h * 0.24, w * 0.14, h * 0.48);
        ctx.fillRect(cx - w * 0.24, cy - h * 0.07, w * 0.48, h * 0.14);
        ctx.fillStyle = '#D4A24C';
        ctx.font = `bold ${Math.round(w * 0.13)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FD', cx, cy + h * 0.01, w * 0.40);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.32 });

    const matDecalRoofId = makeCanvasDecal('decal_roof_unit', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E232B';
        ctx.fillRect(w * 0.06, h * 0.14, w * 0.88, h * 0.72);
        ctx.strokeStyle = '#F4F7FA';
        ctx.lineWidth = 10;
        ctx.strokeRect(w * 0.09, h * 0.19, w * 0.82, h * 0.62);
        ctx.fillStyle = '#F4F7FA';
        ctx.font = 'bold 138px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('E-01', w * 0.5, h * 0.52, w * 0.74);
    }, { width: 512, height: 256, roughness: 0.36 });

    const matDecalChevron = makeCanvasDecal('decal_rear_chevron', (ctx, w, h) => {
        ctx.fillStyle = '#F5C400';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#C92A35';
        const stripeW = w * 0.11;
        for (let i = -4; i < 10; i++) {
            const bx = i * stripeW * 2;
            ctx.beginPath();
            ctx.moveTo(w * 0.5, bx);
            ctx.lineTo(w, bx + w * 0.5);
            ctx.lineTo(w, bx + w * 0.5 + stripeW);
            ctx.lineTo(w * 0.5, bx + stripeW);
            ctx.lineTo(0, bx + w * 0.5 + stripeW);
            ctx.lineTo(0, bx + w * 0.5);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#1E232B';
        ctx.lineWidth = 12;
        ctx.strokeRect(6, 6, w - 12, h - 12);
    }, { width: 512, height: 256, roughness: 0.32 });

    const matDecalGauge = makeCanvasDecal('decal_pump_gauge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#F8FAFC';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.45, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#252A34';
        ctx.lineWidth = 10;
        ctx.stroke();
        ctx.strokeStyle = '#C92A35';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.34, -Math.PI * 0.15, Math.PI * 0.25);
        ctx.stroke();
        ctx.strokeStyle = '#11151C';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + w * 0.24, cy - h * 0.20);
        ctx.stroke();
        ctx.fillStyle = '#11151C';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('PSI', cx, cy + h * 0.26, w * 0.45);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.20 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_rescue;
        const bHex = rHex(applied.accentColor, p.beaconB);
        if (matByName.mat_fire_body) matByName.mat_fire_body.color.set(p.body);
        if (matByName.mat_fire_stripe) matByName.mat_fire_stripe.color.set(p.stripe);
        if (matByName.mat_fire_chrome) matByName.mat_fire_chrome.color.set(p.chrome);
        if (matByName.mat_fire_brass) matByName.mat_fire_brass.color.set(p.brass);
        if (matByName.mat_fire_rim) matByName.mat_fire_rim.color.set(p.rim);
        if (matByName.mat_fire_caliper) matByName.mat_fire_caliper.color.set(p.caliper);
        if (matByName.mat_fire_headlight) {
            matByName.mat_fire_headlight.color.set(p.headLight);
            setDayEmissive(matByName.mat_fire_headlight, p.headLight, 0.28);
            setNightEmissive(matByName.mat_fire_headlight, p.headLight, 1.55);
        }
        if (matByName.mat_fire_beacon_a) {
            matByName.mat_fire_beacon_a.color.set(p.beaconA);
            setDayEmissive(matByName.mat_fire_beacon_a, p.beaconA, 0.35);
            setNightEmissive(matByName.mat_fire_beacon_a, p.beaconA, 1.65);
        }
        if (matByName.mat_fire_beacon_b) {
            matByName.mat_fire_beacon_b.color.set(bHex);
            setDayEmissive(matByName.mat_fire_beacon_b, bHex, 0.35);
            setNightEmissive(matByName.mat_fire_beacon_b, bHex, 1.65);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.04 * S,
        trunkSlopeDrop: 0.0,
        hoodLength: 0.28 * S,
        trunkLength: 0.24 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.068 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.068 * S, tireWidth: L.tireW }
        ]
    });
    const chassisMesh = markNamedPart(makeMesh('fire_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(chassisMesh);
    chassisGeo.dispose();

    const frontBumper = makeMesh('front_chrome_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.03, 0.24 * S, 0.32 * S, 0.025 * S, 2, 2.4)), matChrome);
    frontBumper.position.set(0, L.groundClearance + 0.14 * S, L.length * 0.5 + 0.08 * S);
    const frontGrille = makeMesh('front_radiator_grille', makeRecessedPanel(L.width * 0.56, 0.44 * S, 0.09 * S, 0.032 * S, 0.048 * S, 0.010 * S), matChrome);
    frontGrille.position.set(0, L.groundClearance + 0.58 * S, L.length * 0.5 - 0.008 * S);
    chassisPivot.add(frontBumper, frontGrille);

    for (let i = -2; i <= 2; i++) {
        const slat = makeMesh(`grille_slat_${i + 2}`, makeRoundedBox(L.width * 0.48, 0.024 * S, 0.032 * S, 0.005 * S, 1, 2.4), matTrim);
        slat.position.set(0, L.groundClearance + 0.58 * S + i * 0.072 * S, L.length * 0.5 + 0.012 * S);
        chassisPivot.add(slat);
    }

    const qSirenGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.105 * S, 0.05 * S], [0.105 * S, 0.14 * S], [0.078 * S, 0.18 * S], [0, 0.18 * S]
    ], 12);
    qSirenGeo.rotateX(Math.PI * 0.5);
    const qSiren = makeMesh('front_q_siren', qSirenGeo, matChrome);
    qSiren.position.set(0.56 * S, L.groundClearance + 0.30 * S, L.length * 0.5 + 0.10 * S);
    chassisPivot.add(qSiren);
    qSirenGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const towHook = makeMesh(`tow_hook_${tag}`, makeRoundedBox(0.06 * S, 0.09 * S, 0.12 * S, 0.012 * S, 1, 2.4), matTrim);
        towHook.position.set(sgn * 0.72 * S, L.groundClearance + 0.14 * S, L.length * 0.5 + 0.24 * S);
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.36 * S, 0.18 * S, 0.08 * S, 0.022 * S, 0.038 * S, 0.008 * S), matChrome);
        hlBezel.position.set(sgn * 0.84 * S, L.groundClearance + 0.52 * S, L.length * 0.5 - 0.008 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.28 * S, 0.11 * S, 0.028 * S, 0.010 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.84 * S, L.groundClearance + 0.52 * S, L.length * 0.5 + 0.018 * S);
        const strobe = makeMesh(`front_strobe_${tag}`, makeRoundedBox(0.18 * S, 0.075 * S, 0.034 * S, 0.008 * S, 1, 2.6), sgn > 0 ? matBeaconA : matBeaconB, false);
        strobe.position.set(sgn * 0.84 * S, L.groundClearance + 0.72 * S, L.length * 0.5 + 0.012 * S);
        chassisPivot.add(towHook, hlBezel, hlLens, strobe);
    }

    const gh = buildVehicleGreenhouse('fire_cab_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.roofY,
        cabinHalfW: L.halfW * 0.96,
        roofHalfW: L.halfW * 0.88,
        frontBotZ: L.doorFrontZ,
        frontTopZ: L.doorFrontZ - 0.18 * S,
        rearBotZ: L.cabRearZ,
        rearTopZ: L.cabRearZ + 0.06 * S,
        openableFrontDoors: true,
        doorFrontZ: L.doorFrontZ,
        doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S,
            greenhouse: gh,
            doorFrontZ: L.doorFrontZ,
            doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY,
            beltlineY: L.beltlineY,
            bodyHalfW: L.halfW,
            openAmount
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matChrome, trim: matTrim, glass: matGlass }, { scale: S });

        const stepSill = makeMesh(`crew_step_sill_${side}`, makeRoundedBox(0.14 * S, 0.06 * S, 0.52 * S, 0.01 * S, 1, 2.4), matChrome);
        stepSill.position.set(sgn * (L.halfW + 0.02 * S), L.groundClearance + 0.16 * S, L.doorRearZ - 0.16 * S);
        const grabRail = makeStrutBetween(`cab_grab_rail_${side}`,
            [sgn * (L.halfW + 0.04 * S), L.beltlineY - 0.10 * S, L.doorRearZ - 0.05 * S],
            [sgn * (L.halfW + 0.04 * S), L.roofY - 0.28 * S, L.doorRearZ - 0.05 * S],
            0.018 * S, matChrome, { parent: chassisPivot });
        chassisPivot.add(stepSill, grabRail);
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, seatZ: L.frontAxleZ - 0.04 * S, hudColor: beaconBHex
    }, { trim: matTrim });

    const lightbarBase = makeMesh('roof_lightbar_base', makeRoundedBox(1.56 * S, 0.065 * S, 0.26 * S, 0.016 * S, 2, 2.4), matChrome);
    lightbarBase.position.set(0, L.roofY + 0.045 * S, L.doorFrontZ - 0.36 * S);
    const barLensL = makeMesh('roof_lightbar_l', makeRoundedBox(0.56 * S, 0.095 * S, 0.22 * S, 0.02 * S, 2, 2.5), matBeaconA, false);
    barLensL.position.set(0.46 * S, L.roofY + 0.115 * S, L.doorFrontZ - 0.36 * S);
    const barLensR = makeMesh('roof_lightbar_r', makeRoundedBox(0.56 * S, 0.095 * S, 0.22 * S, 0.02 * S, 2, 2.5), matBeaconB, false);
    barLensR.position.set(-0.46 * S, L.roofY + 0.115 * S, L.doorFrontZ - 0.36 * S);
    const barCenter = makeMesh('roof_lightbar_center', makeRoundedBox(0.32 * S, 0.088 * S, 0.20 * S, 0.018 * S, 2, 2.5), matChrome);
    barCenter.position.set(0, L.roofY + 0.11 * S, L.doorFrontZ - 0.36 * S);
    chassisPivot.add(lightbarBase, barLensL, barLensR, barCenter);

    const hornGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.026 * S, 0.22 * S], [0.056 * S, 0.34 * S], [0.062 * S, 0.36 * S], [0, 0.36 * S]
    ], 10);
    hornGeo.rotateX(Math.PI * 0.5);
    for (const [idx, xOff] of [[0, -0.58 * S], [1, -0.72 * S]]) {
        const horn = makeMesh(`roof_air_horn_${idx}`, hornGeo, matChrome);
        horn.position.set(xOff, L.roofY + 0.075 * S, L.doorFrontZ - 0.56 * S);
        chassisPivot.add(horn);
    }
    hornGeo.dispose();

    const radioMast = makeStrutBetween('cab_radio_antenna',
        [0, L.roofY - 0.02 * S, L.cabRearZ + 0.16 * S],
        [0, L.roofY + 0.54 * S, L.cabRearZ + 0.12 * S],
        [0.016 * S, 0.008 * S], matTrim, { parent: chassisPivot });
    chassisPivot.add(radioMast);

    mountSurfaceDecal('roof_unit_decal', gh.roofMesh, matDecalRoofId, [0.92 * S, 0.46 * S], {
        face: '+y', surfaceOffset: 0.006 * S, offsetUV: [0, 0.28 * S]
    });

    const apparatusBody = markNamedPart(makeMesh(
        'apparatus_upper_body',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.99, bodyUpperH, bodyLen, 0.04 * S, 2, 2.4)),
        matBody
    ));
    apparatusBody.position.set(0, L.beltlineY + bodyUpperH * 0.5 - 0.02 * S, bodyCenterZ);
    chassisPivot.add(apparatusBody);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stripe = makeMesh(`body_stripe_${tag}`, makeRoundedBox(0.022 * S, 0.16 * S, bodyLen * 0.96, 0.006 * S, 1, 2.4), matStripe);
        stripe.position.set(sgn * (L.halfW + 0.006 * S), L.beltlineY + 0.12 * S, bodyCenterZ);
        chassisPivot.add(stripe);

        const frontBayZ = L.bodyFrontZ - bodyLen * 0.24;
        const rearBayZ = L.bodyRearZ + bodyLen * 0.24;
        for (const [bIdx, bZ, bLen] of [[0, frontBayZ, bodyLen * 0.36], [1, rearBayZ, bodyLen * 0.34]]) {
            const shutter = makeMesh(
                `side_shutter_${tag}_${bIdx}`,
                makeRecessedPanel(0.06 * S, bodyUpperH * 0.72, bLen, 0.03 * S, 0.032 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
                matShutter
            );
            shutter.position.set(sgn * (L.halfW - 0.015 * S), L.beltlineY + bodyUpperH * 0.48, bZ);
            chassisPivot.add(shutter);
        }

        const railTop = makeStrutBetween(`roof_guard_rail_${tag}`,
            [sgn * (L.halfW - 0.08 * S), L.bodyTopY + 0.10 * S, L.bodyFrontZ - 0.14 * S],
            [sgn * (L.halfW - 0.08 * S), L.bodyTopY + 0.10 * S, L.bodyRearZ + 0.14 * S],
            0.020 * S, matChrome, { parent: chassisPivot });
        chassisPivot.add(railTop);

        mountSurfaceDecal(`body_crest_${tag}`, apparatusBody, matDecalCrest, [0.42 * S, 0.42 * S], {
            face: sgn > 0 ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.012 * S, offsetUV: [0, 0.16 * S]
        });
    }

    const valveGeo = makeLatheProfile([
        [0, 0], [0.065 * S, 0], [0.065 * S, 0.05 * S], [0.082 * S, 0.065 * S], [0.082 * S, 0.10 * S], [0.048 * S, 0.11 * S], [0, 0.11 * S]
    ], 10);
    valveGeo.rotateZ(-Math.PI * 0.5);
    for (let v = 0; v < 2; v++) {
        const valve = makeMesh(`pump_valve_l_${v}`, valveGeo, matBrass);
        valve.position.set(L.halfW - 0.01 * S, L.beltlineY + 0.30 * S, L.bodyFrontZ - (0.36 + v * 0.26) * S);
        chassisPivot.add(valve);
    }
    valveGeo.dispose();

    const gaugeGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.10 * S, 0.025 * S], [0.095 * S, 0.05 * S], [0, 0.05 * S]
    ], 14);
    gaugeGeo.rotateZ(-Math.PI * 0.5);
    const gaugeBody = makeMesh('pump_pressure_gauge', gaugeGeo, matChrome);
    gaugeBody.position.set(L.halfW - 0.005 * S, L.beltlineY + 0.56 * S, L.bodyFrontZ - 0.48 * S);
    chassisPivot.add(gaugeBody);
    gaugeGeo.dispose();
    mountSurfaceDecal('pump_gauge_face', gaugeBody, matDecalGauge, [0.165 * S, 0.165 * S], {
        face: '+x', shape: 'circle', surfaceOffset: 0.005 * S
    });

    const reelDrumGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.22 * S, 0.03 * S], [0.18 * S, 0.04 * S], [0.18 * S, 0.20 * S], [0.22 * S, 0.21 * S], [0.22 * S, 0.24 * S], [0, 0.24 * S]
    ], 14);
    reelDrumGeo.rotateZ(Math.PI * 0.5);
    const sideHoseReel = makeMesh('side_hose_reel_r', reelDrumGeo, matHose);
    sideHoseReel.position.set(-L.halfW + 0.02 * S, L.beltlineY + 0.44 * S, L.bodyFrontZ - 0.48 * S);
    chassisPivot.add(sideHoseReel);
    reelDrumGeo.dispose();

    const rearTailboard = makeMesh('rear_tailboard_step', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.01, 0.10 * S, 0.34 * S, 0.016 * S, 2, 2.4)), matChrome);
    rearTailboard.position.set(0, L.groundClearance + 0.08 * S, -L.length * 0.5 - 0.08 * S);
    const rearHoseBay = makeMesh('rear_hose_compartment', makeRecessedPanel(L.width * 0.52, bodyUpperH * 0.62, 0.10 * S, 0.03 * S, 0.048 * S, 0.008 * S, { upAxis: '-z' }), matTrim);
    rearHoseBay.position.set(0, L.beltlineY + bodyUpperH * 0.56, L.bodyRearZ - 0.02 * S);
    const hoseStack = makeMesh('rear_folded_hose', makeRoundedBox(L.width * 0.44, bodyUpperH * 0.42, 0.12 * S, 0.02 * S, 2, 2.5), matHose);
    hoseStack.position.set(0, L.beltlineY + bodyUpperH * 0.52, L.bodyRearZ - 0.01 * S);
    chassisPivot.add(rearTailboard, rearHoseBay, hoseStack);

    mountSurfaceDecal('rear_chevron_decal', chassisMesh, matDecalChevron, [L.width * 0.86, 0.46 * S], {
        face: '-z', surfaceOffset: 0.008 * S, offsetUV: [0, -0.10 * S]
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tlBezel = makeMesh(`rear_light_bezel_${tag}`, makeRecessedPanel(0.18 * S, 0.42 * S, 0.06 * S, 0.02 * S, 0.026 * S, 0.006 * S, { upAxis: '-z' }), matChrome);
        tlBezel.position.set(sgn * (L.halfW - 0.16 * S), L.beltlineY - 0.20 * S, -L.length * 0.5 + 0.01 * S);
        const tlLens = makeMesh(`rear_taillight_${tag}`, makeRoundedBox(0.11 * S, 0.30 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTaillight, false);
        tlLens.position.set(sgn * (L.halfW - 0.16 * S), L.beltlineY - 0.20 * S, -L.length * 0.5 - 0.014 * S);
        const rearBeacon = makeMesh(`rear_corner_beacon_${tag}`, makeRoundedBox(0.14 * S, 0.12 * S, 0.12 * S, 0.02 * S, 1, 2.5), sgn > 0 ? matBeaconA : matBeaconB, false);
        rearBeacon.position.set(sgn * (L.halfW - 0.14 * S), L.bodyTopY + 0.06 * S, L.bodyRearZ + 0.10 * S);
        const rearRail = makeStrutBetween(`rear_grab_rail_${tag}`,
            [sgn * (L.halfW - 0.14 * S), L.groundClearance + 0.36 * S, L.bodyRearZ - 0.06 * S],
            [sgn * (L.halfW - 0.14 * S), L.bodyTopY - 0.10 * S, L.bodyRearZ - 0.06 * S],
            0.018 * S, matChrome, { parent: chassisPivot });
        chassisPivot.add(tlBezel, tlLens, rearBeacon, rearRail);
    }

    const suctionPipeGeo = makeLatheProfile([[0, 0], [0.065 * S, 0], [0.065 * S, bodyLen * 0.86], [0, bodyLen * 0.86]], 10);
    suctionPipeGeo.rotateX(Math.PI * 0.5);
    const suctionHose = makeMesh('roof_suction_hose_r', suctionPipeGeo, matTrim);
    suctionHose.position.set(-(L.halfW - 0.24 * S), L.bodyTopY + 0.065 * S, L.bodyRearZ + bodyLen * 0.07);
    chassisPivot.add(suctionHose);
    suctionPipeGeo.dispose();

    let muzzleHost = chassisPivot;
    let muzzleLocalPos = [0, L.bodyTopY + 0.55 * S, L.turretZ + 0.45 * S];
    let boomColliderNode = null;

    const pedestalGeo = makeLatheProfile([
        [0, 0], [0.46 * S, 0], [0.46 * S, 0.08 * S], [0.40 * S, 0.12 * S], [0.40 * S, 0.24 * S], [0, 0.24 * S]
    ], 16);
    const pedestal = makeMesh('turret_pedestal_base', pedestalGeo, matTrim);
    pedestal.position.set(0, L.bodyTopY - 0.02 * S, L.turretZ);
    chassisPivot.add(pedestal);
    pedestalGeo.dispose();

    const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', chassisPivot, [0, L.bodyTopY + 0.20 * S, L.turretZ], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));

    const turntableDeck = makeMesh('turntable_deck', bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, 0.10 * S, 0.92 * S, 0.02 * S, 2, 2.4)), matBody);
    turntableDeck.position.set(0, 0.05 * S, 0);
    turretPivot.add(turntableDeck);

    if (hasAerialLadder) {
        for (const sgn of [-1, 1]) {
            const cheek = makeMesh(`ladder_trunnion_cheek_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.46 * S, 0.48 * S, 0.018 * S, 2, 2.4)), matBody);
            cheek.position.set(sgn * 0.36 * S, 0.28 * S, -0.08 * S);
            turretPivot.add(cheek);
        }

        const opConsole = makeMesh('turntable_operator_console', makeRoundedBox(0.22 * S, 0.36 * S, 0.28 * S, 0.016 * S, 1, 2.4), matChrome);
        opConsole.position.set(0.46 * S, 0.26 * S, 0.20 * S);
        turretPivot.add(opConsole);

        const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', turretPivot, [0, 0.42 * S, -0.08 * S], {
            role: 'boom_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-65, 0] }
        }));
        const boomElevRad = -openAmount * 0.62;
        const boomOffset = makeOffsetGroup(boomPivot, 'boom_offset', { rot: [boomElevRad, 0, 0], pos: [0, 0, 0] });
        boomColliderNode = boomOffset;

        const baseLadderLen = L.length * 0.68;
        const ladderHalfW = 0.28 * S;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const lowerRail = makeMesh(`ladder_base_rail_bot_${tag}`, makeRoundedBox(0.055 * S, 0.065 * S, baseLadderLen, 0.01 * S, 1, 2.4), matLadder);
            lowerRail.position.set(sgn * ladderHalfW, 0, baseLadderLen * 0.5 - 0.14 * S);
            const upperRail = makeMesh(`ladder_base_rail_top_${tag}`, makeRoundedBox(0.042 * S, 0.045 * S, baseLadderLen * 0.96, 0.008 * S, 1, 2.4), matLadder);
            upperRail.position.set(sgn * ladderHalfW, 0.24 * S, baseLadderLen * 0.5 - 0.14 * S);
            boomOffset.add(lowerRail, upperRail);

            const postCount = 6;
            for (let p = 0; p <= postCount; p++) {
                const zP = -0.06 * S + (baseLadderLen * 0.92) * (p / postCount);
                makeStrutBetween(`ladder_truss_post_${tag}_${p}`, [sgn * ladderHalfW, 0, zP], [sgn * ladderHalfW, 0.24 * S, zP], 0.016 * S, matLadder, { parent: boomOffset });
                if (p < postCount) {
                    const zNext = -0.06 * S + (baseLadderLen * 0.92) * ((p + 1) / postCount);
                    makeStrutBetween(`ladder_truss_diag_${tag}_${p}`, [sgn * ladderHalfW, 0, zP], [sgn * ladderHalfW, 0.24 * S, zNext], 0.012 * S, matLadder, { parent: boomOffset });
                }
            }
        }

        const baseRungs = 9;
        for (let r = 0; r < baseRungs; r++) {
            const zR = 0.08 * S + (baseLadderLen - 0.34 * S) * (r / (baseRungs - 1));
            makeStrutBetween(`ladder_base_rung_${r}`, [-ladderHalfW, 0.01 * S, zR], [ladderHalfW, 0.01 * S, zR], 0.016 * S, matChrome, { parent: boomOffset });
        }

        const boomTelePivot = markNamedPart(mountPivotAtLocal('boom_tele_pivot', boomOffset, [0, 0.06 * S, 0.30 * S], {
            role: 'boom_extend', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [0, 1.8 * S] }, defaultOpenRatio: openAmount
        }));
        const boomTeleOffset = makeOffsetGroup(boomTelePivot, 'boom_tele_offset', { rot: [0, 0, 0], pos: [0, 0, openAmount * 1.15 * S] });

        const flyLen = baseLadderLen * 0.84;
        const flyHalfW = 0.20 * S;
        for (const sgn of [-1, 1]) {
            const flyRail = makeMesh(`ladder_fly_rail_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.044 * S, 0.055 * S, flyLen, 0.008 * S, 1, 2.4), matChrome);
            flyRail.position.set(sgn * flyHalfW, 0, flyLen * 0.5);
            boomTeleOffset.add(flyRail);
        }
        const flyRungs = 7;
        for (let r = 0; r < flyRungs; r++) {
            const zR = 0.14 * S + (flyLen - 0.28 * S) * (r / (flyRungs - 1));
            makeStrutBetween(`ladder_fly_rung_${r}`, [-flyHalfW, 0, zR], [flyHalfW, 0, zR], 0.014 * S, matChrome, { parent: boomTeleOffset });
        }

        const nozzleGeo = makeLatheProfile([
            [0, 0], [0.055 * S, 0], [0.055 * S, 0.12 * S], [0.036 * S, 0.28 * S], [0.046 * S, 0.32 * S], [0, 0.32 * S]
        ], 10);
        nozzleGeo.rotateX(Math.PI * 0.5);
        const monitorBase = makeMesh('ladder_monitor_base', makeRoundedBox(0.16 * S, 0.14 * S, 0.16 * S, 0.015 * S, 1, 2.4), matBody);
        monitorBase.position.set(0, 0.06 * S, flyLen - 0.04 * S);
        const monitorNozzle = makeMesh('ladder_water_nozzle', nozzleGeo, matBrass);
        monitorNozzle.position.set(0, 0.12 * S, flyLen + 0.02 * S);
        boomTeleOffset.add(monitorBase, monitorNozzle);
        nozzleGeo.dispose();

        muzzleHost = boomTeleOffset;
        muzzleLocalPos = [0, 0.12 * S, flyLen + 0.36 * S];

        for (const sgn of [-1, 1]) {
            buildTelescopingPiston(
                `ladder_luff_piston_${sgn > 0 ? 'l' : 'r'}`,
                turretPivot, [sgn * 0.24 * S, 0.12 * S, 0.34 * S],
                boomOffset, [sgn * 0.24 * S, -0.02 * S, 0.96 * S],
                [0.044 * S, 0.026 * S],
                { cylinder: matBody, rod: matChrome },
                { maxStrokeRatio: 2.2 }
            );
        }
    } else {
        const deckGunPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretPivot, [0, 0.26 * S, 0.08 * S], {
            role: 'cannon_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-40, 10] }
        }));
        const gunBody = makeMesh('deck_gun_body', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.20 * S, 0.32 * S, 0.02 * S, 2, 2.4)), matBody);
        const gunNozzleGeo = makeLatheProfile([
            [0, 0], [0.065 * S, 0], [0.065 * S, 0.14 * S], [0.042 * S, 0.36 * S], [0.052 * S, 0.40 * S], [0, 0.40 * S]
        ], 12);
        gunNozzleGeo.rotateX(Math.PI * 0.5);
        const gunNozzle = makeMesh('deck_gun_nozzle', gunNozzleGeo, matBrass);
        gunNozzle.position.set(0, 0.02 * S, 0.14 * S);
        deckGunPivot.add(gunBody, gunNozzle);
        gunNozzleGeo.dispose();

        const portableLadder = makeMesh('portable_ground_ladder', makeRoundedBox(0.36 * S, 0.08 * S, bodyLen * 0.84, 0.012 * S, 1, 2.4), matLadder);
        portableLadder.position.set(L.halfW - 0.30 * S, L.bodyTopY + 0.05 * S, bodyCenterZ);
        chassisPivot.add(portableLadder);

        muzzleHost = deckGunPivot;
        muzzleLocalPos = [0, 0.02 * S, 0.56 * S];
    }

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.068 * S, 0.044 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.058 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matChrome);
            flare.position.set(sgn * (L.halfW + 0.012 * S), L.rWheel, zPos);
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

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.46 * S, L.groundClearance + 0.62 * S, L.frontAxleZ - 0.04 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });
    addSocket('turret_muzzle', muzzleHost, muzzleLocalPos, [0, 0, 0], {
        accepts: ['vfx_muzzle']
    });

    addAutoCollider(chassisPivot, { name: 'col_fire_engine_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    if (boomColliderNode) {
        addAutoCollider(boomColliderNode, { name: 'col_aerial_ladder', type: 'box', parentNode: boomColliderNode, layer: 'vehicle' });
    }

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