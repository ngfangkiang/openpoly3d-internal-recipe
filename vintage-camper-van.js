// Asset: vintage_camper_van | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Two-Tone Retro Camper Van

export const meta = {
    id: 'vintage_camper_van',
    name: 'Vintage Camper Van',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'camp_shelter'],
    sceneTags: ['vehicle', 'van', 'camper', 'vintage', 'retro', 'roadtrip', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mint_cream', options: ['mint_cream', 'sunset_coral', 'surf_turquoise'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.10, min: 3.74, max: 4.46, step: 0.18 },
        hasCamperKit: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Mint Roadtrip',
            values: { colorway: 'mint_cream', accentColor: '', chassisLength: 4.10, hasCamperKit: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Coral Van',
            values: { colorway: 'sunset_coral', accentColor: '', chassisLength: 3.74, hasCamperKit: false, openAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Grand Camp Open',
            values: { colorway: 'mint_cream', accentColor: '', chassisLength: 4.46, hasCamperKit: true, openAmount: 0.8, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Starlight Campsite',
            values: { colorway: 'surf_turquoise', accentColor: '#FF9E2C', chassisLength: 4.10, hasCamperKit: true, openAmount: 0.2, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Stripped Cruiser Open',
            values: { colorway: 'sunset_coral', accentColor: '#00E5FF', chassisLength: 4.28, hasCamperKit: false, openAmount: 0.5, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['retro_camping_tent', 'coastal_surfboard_rack', 'vintage_camp_lantern', 'highway_scenic_overlook'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior, buildTelescopingPiston,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
        makeStrutBetween, bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mint_cream', 'sunset_coral', 'surf_turquoise'], 'mint_cream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.74, 4.46, 4.10);
    const hasCamperKit = options.hasCamperKit !== undefined ? Boolean(options.hasCamperKit) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasCamperKit, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mint_cream: {
            body: '#4FA892', cream: '#FFF6E5', stripe: '#E07A5F',
            trim: '#2E343D', rim: '#FFF6E5', caliper: '#C93B4B',
            awning: '#E07A5F', surf: '#F2CC8F', light: '#FFD180'
        },
        sunset_coral: {
            body: '#D96B43', cream: '#FFF5E1', stripe: '#2F6FD6',
            trim: '#2C2A29', rim: '#FFF5E1', caliper: '#D4A24C',
            awning: '#3B8C5A', surf: '#8FD3F4', light: '#FFB74D'
        },
        surf_turquoise: {
            body: '#2C8DA6', cream: '#F7FAFC', stripe: '#F4A261',
            trim: '#252B33', rim: '#F7FAFC', caliper: '#E76F51',
            awning: '#F4A261', surf: '#E76F51', light: '#FFE082'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.mint_cream;
    const lightHex = resolveHex(accentColor, pal.light);

    const len = chassisLength * S;
    const rWheel = 0.35 * S;
    const frontAxleZ = len * 0.32;
    const rearAxleZ = -len * 0.31;
    const doorFrontZ = len * 0.5 - 0.24 * S;
    const doorRearZ = doorFrontZ - 0.88 * S;
    const doorBotY = rWheel * 2 + 0.07 * S;

    const L = strictLayout({
        S, length: len, halfL: len * 0.5, width: 1.90 * S, halfW: 0.95 * S,
        groundClearance: 0.22 * S, beltlineY: 1.12 * S, roofY: 1.88 * S,
        rWheel, tireW: 0.26 * S, frontAxleZ, rearAxleZ, trackHalfW: 0.84 * S,
        doorFrontZ, doorRearZ, doorBotY,
        frontTopZ: doorFrontZ - 0.24 * S,
        rearBotZ: -len * 0.5 + 0.10 * S,
        rearTopZ: -len * 0.5 + 0.22 * S,
        popHingeZ: -len * 0.5 + 0.38 * S,
        popLen: len * 0.44,
        rHeadlight: 0.125 * S,
        rSpare: 0.32 * S,
        rAwning: 0.068 * S,
        rLantern: 0.065 * S,
        hasCamperKit
    });

    const matBody = makeMat('mat_van_body', 'primary_surface', {
        color: pal.body, roughness: 0.24, metalness: 0.14, hdrClearcoat: 0.78
    });
    const matCream = makeMat('mat_van_cream', 'primary_surface', {
        color: pal.cream, roughness: 0.26, metalness: 0.10, hdrClearcoat: 0.72
    });
    const matTrim = makeMat('mat_van_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.80, metalness: 0.05, microKind: 'rubber'
    });
    const matChrome = makeMat('mat_van_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_van_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matTire = makeMat('mat_van_tire', 'secondary_trim', {
        color: '#20242B', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_van_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.24, metalness: 0.48, hdrMetalness: 0.80, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_van_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_van_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.28, metalness: 0.18, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_van_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matWood = makeMat('mat_van_wood', 'wood_natural', {
        color: '#9C6B3F', roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matLeather = makeMat('mat_van_leather', 'cloth_accent', {
        color: '#6E4726', roughness: 0.68, metalness: 0.04, microKind: 'leather'
    });
    const matCanvas = makeMat('mat_van_canvas', 'cloth_accent', {
        color: pal.awning, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matBellows = makeMat('mat_van_bellows', 'cloth_accent', {
        color: '#E6D7BE', roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matSurf = makeMat('mat_van_surfboard', 'cloth_accent', {
        color: pal.surf, roughness: 0.22, metalness: 0.08, hdrClearcoat: 0.74
    });
    const matStripe = makeMat('mat_van_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.30, metalness: 0.08
    });
    const matLight = makeMat('mat_van_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.32,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matSignal = makeMat('mat_van_signal', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.16, metalness: 0.05,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.2 : 0.2,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.2,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.2, nightUseAccent: false
    });
    const matTailLight = makeMat('mat_van_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matLanternGlow = makeMat('mat_van_lantern_glow', 'emissive_core', {
        color: '#FFAE42', roughness: 0.12, metalness: 0.04,
        emissive: '#FFAE42', emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: '#FFAE42', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FFAE42', nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const decalPlate = makeCanvasDecal('decal_van_plate', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#2E343D';
        ctx.lineWidth = 14;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#E07A5F';
        ctx.fillRect(26, 26, w - 52, 48);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('SUNSHINE COAST', w * 0.5, 60, w - 80);
        ctx.fillStyle = '#252A34';
        ctx.font = 'bold 96px sans-serif';
        ctx.fillText('CMP 74', w * 0.5, h * 0.78, w - 80);
    }, { width: 512, height: 224, roughness: 0.36 });

    const decalSpareCover = makeCanvasDecal('decal_spare_cover', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E07A5F';
        ctx.lineWidth = 22;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FF9E2C';
        ctx.beginPath();
        ctx.arc(cx, cy - r * 0.08, r * 0.34, Math.PI, 0);
        ctx.fill();
        ctx.fillStyle = '#3B8C5A';
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.62, cy + r * 0.16);
        ctx.lineTo(cx - r * 0.14, cy - r * 0.24);
        ctx.lineTo(cx + r * 0.22, cy + r * 0.16);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#2E6F40';
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.08, cy + r * 0.16);
        ctx.lineTo(cx + r * 0.28, cy - r * 0.16);
        ctx.lineTo(cx + r * 0.62, cy + r * 0.16);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#2E343D';
        ctx.font = 'bold 44px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('NOMAD', cx, cy + r * 0.50, r * 1.2);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.64 });

    const decalNoseCrest = makeCanvasDecal('decal_nose_crest', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#DCE4EC';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#2E343D';
        ctx.lineWidth = 18;
        ctx.stroke();
        ctx.fillStyle = '#2E343D';
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.56);
        ctx.lineTo(cx + r * 0.48, cy + r * 0.38);
        ctx.lineTo(cx - r * 0.48, cy + r * 0.38);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.22);
        ctx.lineTo(cx + r * 0.22, cy + r * 0.24);
        ctx.lineTo(cx - r * 0.22, cy + r * 0.24);
        ctx.closePath();
        ctx.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.26, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mint_cream;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_van_body) matByName.mat_van_body.color.set(p.body);
        if (matByName.mat_van_cream) matByName.mat_van_cream.color.set(p.cream);
        if (matByName.mat_van_rim) matByName.mat_van_rim.color.set(p.rim);
        if (matByName.mat_van_caliper) matByName.mat_van_caliper.color.set(p.caliper);
        if (matByName.mat_van_canvas) matByName.mat_van_canvas.color.set(p.awning);
        if (matByName.mat_van_surfboard) matByName.mat_van_surfboard.color.set(p.surf);
        if (matByName.mat_van_stripe) matByName.mat_van_stripe.color.set(p.stripe);
        if (matByName.mat_van_headlight) {
            matByName.mat_van_headlight.color.set(lx);
            setDayEmissive(matByName.mat_van_headlight, lx, 0.32);
            setNightEmissive(matByName.mat_van_headlight, lx, 1.55);
        }
        if (matByName.mat_van_lantern_glow) {
            matByName.mat_van_lantern_glow.color.set(lx);
            setDayEmissive(matByName.mat_van_lantern_glow, lx, 0.28);
            setNightEmissive(matByName.mat_van_lantern_glow, lx, 1.65);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.03 * S, trunkSlopeDrop: 0.02 * S, hoodLength: 0.28 * S, trunkLength: 0.20 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.048 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.048 * S, tireWidth: L.tireW }
        ]
    });
    const lowerBody = markNamedPart(makeMesh('van_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(lowerBody);
    chassisGeo.dispose();

    const beltTrimFront = makeMesh('beltline_trim_front', makeRoundedBox(L.width + 0.028 * S, 0.042 * S, 0.032 * S, 0.012 * S, 2, 2.6), matChrome);
    beltTrimFront.position.set(0, L.beltlineY - 0.02 * S, L.halfL + 0.008 * S);
    const beltTrimRear = makeMesh('beltline_trim_rear', makeRoundedBox(L.width + 0.028 * S, 0.042 * S, 0.032 * S, 0.012 * S, 2, 2.6), matChrome);
    beltTrimRear.position.set(0, L.beltlineY - 0.02 * S, -L.halfL - 0.008 * S);
    chassisPivot.add(beltTrimFront, beltTrimRear);

    const sideTrimLen = L.doorRearZ - (-L.halfL + 0.02 * S);
    const sideTrimZ = (-L.halfL + 0.02 * S + L.doorRearZ) * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const beltSide = makeMesh(`beltline_trim_side_${tag}`, makeRoundedBox(0.028 * S, 0.042 * S, sideTrimLen, 0.010 * S, 2, 2.6), matChrome);
        beltSide.position.set(sgn * (L.halfW + 0.008 * S), L.beltlineY - 0.02 * S, sideTrimZ);
        const rocker = makeMesh(`rocker_sill_${tag}`, makeRoundedBox(0.045 * S, 0.065 * S, L.frontAxleZ - L.rearAxleZ - L.rWheel * 2.25, 0.014 * S, 2, 2.6), matTrim);
        rocker.position.set(sgn * (L.halfW + 0.004 * S), L.groundClearance + 0.038 * S, (L.frontAxleZ + L.rearAxleZ) * 0.5);
        chassisPivot.add(beltSide, rocker);
    }

    const frontBumper = markNamedPart(makeMesh('front_chrome_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width + 0.08 * S, 0.13 * S, 0.16 * S, 0.032 * S, 2, 2.5)), matChrome));
    frontBumper.position.set(0, L.groundClearance + 0.09 * S, L.halfL + 0.05 * S);
    const rearBumper = markNamedPart(makeMesh('rear_chrome_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width + 0.08 * S, 0.13 * S, 0.16 * S, 0.032 * S, 2, 2.5)), matChrome));
    rearBumper.position.set(0, L.groundClearance + 0.09 * S, -L.halfL - 0.05 * S);
    chassisPivot.add(frontBumper, rearBumper);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fGuard = makeMesh(`bumper_guard_f_${tag}`, makeRoundedBox(0.075 * S, 0.21 * S, 0.09 * S, 0.022 * S, 2, 2.5), matChrome);
        fGuard.position.set(sgn * 0.44 * S, L.groundClearance + 0.12 * S, L.halfL + 0.11 * S);
        const rGuard = makeMesh(`bumper_guard_r_${tag}`, makeRoundedBox(0.075 * S, 0.21 * S, 0.09 * S, 0.022 * S, 2, 2.5), matChrome);
        rGuard.position.set(sgn * 0.44 * S, L.groundClearance + 0.12 * S, -L.halfL - 0.11 * S);
        chassisPivot.add(fGuard, rGuard);
    }

    const noseVPanel = makeMesh('nose_cream_accent', makeBeveledExtrude([
        [-0.78 * S, 0.42 * S], [0.78 * S, 0.42 * S], [0.22 * S, -0.18 * S], [-0.22 * S, -0.18 * S]
    ], 0.032 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.035 * S, bevelSegments: 2 }), matCream);
    noseVPanel.position.set(0, L.beltlineY - 0.42 * S, L.halfL - 0.002 * S);
    chassisPivot.add(noseVPanel);

    const crestMedallion = makeMesh('nose_crest_medallion', makeLatheProfile([
        [0, 0], [0.135 * S, 0], [0.145 * S, 0.022 * S], [0.125 * S, 0.034 * S], [0, 0.034 * S]
    ], 18), matChrome);
    crestMedallion.rotation.x = Math.PI * 0.5;
    crestMedallion.position.set(0, L.beltlineY - 0.30 * S, L.halfL + 0.012 * S);
    chassisPivot.add(crestMedallion);
    mountSurfaceDecal('decal_nose_badge', crestMedallion, decalNoseCrest, [0.21 * S, 0.21 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: crestMedallion
    });

    const frontVent = makeMesh('front_vent_grille', makeRecessedPanel(0.76 * S, 0.14 * S, 0.055 * S, 0.022 * S, 0.032 * S, 0.008 * S), matTrim);
    frontVent.position.set(0, L.beltlineY - 0.09 * S, L.halfL - 0.005 * S);
    chassisPivot.add(frontVent);

    const fPlateMesh = makeMesh('front_license_plate', makeRoundedBox(0.36 * S, 0.16 * S, 0.022 * S, 0.006 * S, 1, 2.6), matTrim);
    fPlateMesh.position.set(0, L.groundClearance + 0.26 * S, L.halfL + 0.015 * S);
    chassisPivot.add(fPlateMesh);
    mountSurfaceDecal('decal_front_plate', fPlateMesh, decalPlate, [0.34 * S, 0.145 * S], {
        face: '+z', surfaceOffset: 0.0045, parent: fPlateMesh
    });

    const hlRingGeo = makeLatheProfile([
        [0, 0], [L.rHeadlight + 0.026 * S, 0], [L.rHeadlight + 0.030 * S, 0.055 * S],
        [L.rHeadlight * 0.92, 0.068 * S], [L.rHeadlight * 0.86, 0.032 * S], [0, 0.032 * S]
    ], 18);
    hlRingGeo.rotateX(Math.PI * 0.5);
    const hlLensGeo = makeLatheProfile([
        [0, 0], [L.rHeadlight * 0.88, 0], [L.rHeadlight * 0.82, 0.032 * S], [0, 0.044 * S]
    ], 16);
    hlLensGeo.rotateX(Math.PI * 0.5);
    const sigGeo = makeRoundedBox(0.11 * S, 0.062 * S, 0.052 * S, 0.018 * S, 2, 2.4);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlY = L.groundClearance + 0.44 * S;
        const hlX = sgn * 0.62 * S;
        const bezel = makeMesh(`headlight_bezel_${tag}`, hlRingGeo, matChrome);
        bezel.position.set(hlX, hlY, L.halfL - 0.012 * S);
        const lens = makeMesh(`headlight_lens_${tag}`, hlLensGeo, matLight, false);
        lens.position.set(hlX, hlY, L.halfL + 0.022 * S);
        const signal = makeMesh(`turn_signal_${tag}`, sigGeo, matSignal, false);
        signal.position.set(hlX, hlY + 0.21 * S, L.halfL + 0.012 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRoundedBox(0.13 * S, 0.28 * S, 0.065 * S, 0.028 * S, 2, 2.4), matChrome);
        tlBezel.position.set(sgn * 0.72 * S, L.groundClearance + 0.44 * S, -L.halfL - 0.012 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.088 * S, 0.22 * S, 0.042 * S, 0.020 * S, 2, 2.4), matTailLight, false);
        tlLens.position.set(sgn * 0.72 * S, L.groundClearance + 0.44 * S, -L.halfL - 0.034 * S);
        chassisPivot.add(bezel, lens, signal, tlBezel, tlLens);
    }
    hlRingGeo.dispose();
    hlLensGeo.dispose();
    sigGeo.dispose();

    const rearLouver = makeMesh('rear_engine_louver', makeRecessedPanel(0.84 * S, 0.24 * S, 0.06 * S, 0.024 * S, 0.032 * S, 0.008 * S), matTrim);
    rearLouver.rotation.y = Math.PI;
    rearLouver.position.set(0, L.groundClearance + 0.36 * S, -L.halfL + 0.005 * S);
    const rPlateMesh = makeMesh('rear_license_plate', makeRoundedBox(0.36 * S, 0.16 * S, 0.022 * S, 0.006 * S, 1, 2.6), matTrim);
    rPlateMesh.position.set(-0.32 * S, L.groundClearance + 0.62 * S, -L.halfL - 0.015 * S);
    chassisPivot.add(rearLouver, rPlateMesh);
    mountSurfaceDecal('decal_rear_plate', rPlateMesh, decalPlate, [0.34 * S, 0.145 * S], {
        face: '-z', surfaceOffset: 0.0045, parent: rPlateMesh
    });

    const exhaustGeo = makeLatheProfile([[0.032 * S, 0], [0.040 * S, 0.02 * S], [0.040 * S, 0.18 * S], [0.028 * S, 0.18 * S]], 10);
    exhaustGeo.rotateX(Math.PI * 0.5);
    const exhaustPipe = makeMesh('exhaust_tailpipe', exhaustGeo, matChrome);
    exhaustPipe.position.set(-0.56 * S, L.groundClearance + 0.02 * S, -L.halfL - 0.07 * S);
    chassisPivot.add(exhaustPipe);
    exhaustGeo.dispose();

    const spareMount = makeMesh('rear_spare_mount', makeRoundedBox(0.18 * S, 0.18 * S, 0.14 * S, 0.02 * S, 1, 2.6), matTrim);
    spareMount.position.set(0.34 * S, L.beltlineY - 0.22 * S, -L.halfL - 0.04 * S);
    const spareTireGeo = makeLatheProfile([
        [0, 0], [L.rSpare * 0.90, 0], [L.rSpare, 0.04 * S], [L.rSpare, 0.17 * S], [L.rSpare * 0.88, 0.21 * S], [0, 0.21 * S]
    ], 22);
    spareTireGeo.rotateX(-Math.PI * 0.5);
    const spareTire = markNamedPart(makeMesh('rear_spare_tire_cover', spareTireGeo, matCream));
    spareTire.position.set(0.34 * S, L.beltlineY - 0.22 * S, -L.halfL - 0.07 * S);
    chassisPivot.add(spareMount, spareTire);
    spareTireGeo.dispose();
    mountSurfaceDecal('decal_rear_spare_art', spareTire, decalSpareCover, [L.rSpare * 1.56, L.rSpare * 1.56], {
        face: '-z', shape: 'circle', surfaceOffset: 0.005, conformToSurface: 'auto', parent: spareTire
    });

    const gh = buildVehicleGreenhouse('van_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY,
        cabinHalfW: L.halfW * 0.94, roofHalfW: L.halfW * 0.84,
        frontBotZ: L.doorFrontZ, frontTopZ: L.frontTopZ,
        rearBotZ: L.rearBotZ, rearTopZ: L.rearTopZ,
        roofThick: 0.095 * S, pillarRadius: 0.042 * S,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matCream, trim: matTrim, glass: matGlass });

    const sideBaySpan = L.doorRearZ - L.rearBotZ - 0.16 * S;
    const midWindowZ = (L.doorRearZ + L.rearBotZ) * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const mullionX = sgn * (L.halfW * 0.89);
        const mullion = makeMesh(`side_window_mullion_${tag}`, makeRoundedBox(0.055 * S, L.roofY - L.beltlineY - 0.08 * S, 0.065 * S, 0.012 * S, 1, 2.5), matCream);
        mullion.position.set(mullionX, (L.beltlineY + L.roofY) * 0.5, midWindowZ);
        const curtain = makeMesh(`camper_curtain_${tag}`, makeRoundedBox(0.045 * S, (L.roofY - L.beltlineY) * 0.68, sideBaySpan * 0.24, 0.014 * S, 2, 2.4), matCanvas);
        curtain.position.set(sgn * (L.halfW * 0.81), (L.beltlineY + L.roofY) * 0.5 + 0.04 * S, L.rearBotZ + 0.36 * S);
        chassisPivot.add(mullion, curtain);
    }

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY, beltlineY: L.beltlineY, bodyHalfW: L.halfW, openAmount
        }, { body: matBody, trim: matTrim, interior: matWood, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matChrome, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, hudColor: lightHex
    }, { trim: matTrim });

    const camperCounter = makeMesh('interior_kitchenette', makeRoundedBox(0.46 * S, 0.62 * S, 1.05 * S, 0.025 * S, 2, 2.5), matWood);
    camperCounter.position.set(L.halfW * 0.54, L.groundClearance + 0.42 * S, L.rearAxleZ + 0.22 * S);
    const camperBench = makeMesh('interior_camper_bench', makeRoundedBox(0.68 * S, 0.46 * S, 1.18 * S, 0.035 * S, 2, 2.4), matCanvas);
    camperBench.position.set(-L.halfW * 0.42, L.groundClearance + 0.34 * S, L.rearAxleZ + 0.26 * S);
    chassisPivot.add(camperCounter, camperBench);

    const poptopPivot = markNamedPart(mountPivotAtLocal('poptop_pivot', chassisPivot, [0, L.roofY + 0.04 * S, L.popHingeZ], {
        role: 'camper_poptop', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-26, 0] }, defaultOpenRatio: openAmount
    }));
    const poptopHost = makeOffsetGroup(poptopPivot, 'poptop_offset', { rot: [-openAmount * 0.34, 0, 0] });
    const poptopShell = markNamedPart(makeMesh('poptop_roof_shell', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.72, 0.14 * S, L.popLen, 0.055 * S, 2, 2.4, 0.92)), matCream));
    poptopShell.position.set(0, 0.065 * S, L.popLen * 0.5);
    const poptopTrim = makeMesh('poptop_stripe_band', makeRoundedBox(L.width * 0.735, 0.035 * S, L.popLen + 0.012 * S, 0.012 * S, 2, 2.5), matStripe);
    poptopTrim.position.set(0, 0.022 * S, L.popLen * 0.5);
    poptopHost.add(poptopShell, poptopTrim);

    if (openAmount > 0.05) {
        const tentH = Math.max(0.14 * S, openAmount * L.popLen * 0.30);
        const tentCanvas = makeMesh('poptop_canvas_tent', makeRoundedBox(L.width * 0.64, tentH, L.popLen * 0.86, 0.022 * S, 2, 2.5), matBellows);
        tentCanvas.position.set(0, L.roofY + tentH * 0.42, L.popHingeZ + L.popLen * 0.54);
        chassisPivot.add(tentCanvas);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        buildTelescopingPiston(
            `poptop_strut_${tag}`,
            chassisPivot, [sgn * 0.52 * S, L.roofY - 0.04 * S, L.popHingeZ + L.popLen * 0.58],
            poptopHost, [sgn * 0.52 * S, 0.02 * S, L.popLen * 0.78],
            [0.018 * S, 0.011 * S], { cylinder: matTrim, rod: matChrome },
            { maxStrokeRatio: 2.6 }
        );
    }

    if (L.hasCamperKit) {
        const rackFrontZ = L.frontTopZ - 0.08 * S;
        const rackRearZ = L.popHingeZ + L.popLen + 0.06 * S;
        const rackLen = Math.max(0.68 * S, rackFrontZ - rackRearZ);
        const rackZ = rackFrontZ - rackLen * 0.5;
        const rackW = L.width * 0.74;
        const rackY = L.roofY + 0.14 * S;

        for (const sgnX of [-1, 1]) {
            for (const sgnZ of [-1, 1]) {
                makeStrutBetween(
                    `rack_leg_${sgnX > 0 ? 'l' : 'r'}_${sgnZ > 0 ? 'f' : 'r'}`,
                    [sgnX * rackW * 0.46, L.roofY - 0.02 * S, rackZ + sgnZ * rackLen * 0.42],
                    [sgnX * rackW * 0.46, rackY + 0.05 * S, rackZ + sgnZ * rackLen * 0.42],
                    0.016 * S, matChrome, { parent: chassisPivot }
                );
            }
            makeStrutBetween(
                `rack_rail_side_${sgnX > 0 ? 'l' : 'r'}`,
                [sgnX * rackW * 0.48, rackY + 0.05 * S, rackZ - rackLen * 0.48],
                [sgnX * rackW * 0.48, rackY + 0.05 * S, rackZ + rackLen * 0.48],
                0.018 * S, matChrome, { parent: chassisPivot }
            );
        }
        for (const sgnZ of [-1, 1]) {
            makeStrutBetween(
                `rack_rail_end_${sgnZ > 0 ? 'f' : 'r'}`,
                [-rackW * 0.48, rackY + 0.05 * S, rackZ + sgnZ * rackLen * 0.48],
                [rackW * 0.48, rackY + 0.05 * S, rackZ + sgnZ * rackLen * 0.48],
                0.018 * S, matChrome, { parent: chassisPivot }
            );
        }

        const slatGeo = makeRoundedBox(rackW * 0.90, 0.024 * S, 0.075 * S, 0.006 * S, 1, 2.6);
        for (let i = 0; i < 4; i++) {
            const zSlat = rackZ - rackLen * 0.36 + (i / 3) * rackLen * 0.72;
            const slat = makeMesh(`rack_wood_slat_${i}`, slatGeo, matWood);
            slat.position.set(0, rackY - 0.01 * S, zSlat);
            chassisPivot.add(slat);
        }
        slatGeo.dispose();

        const suitcase = markNamedPart(makeMesh('roof_vintage_suitcase', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.24 * S, 0.38 * S, 0.032 * S, 2, 2.4)), matLeather));
        suitcase.position.set(-0.22 * S, rackY + 0.115 * S, rackZ - 0.02 * S);
        suitcase.rotation.y = 0.08;
        chassisPivot.add(suitcase);
        for (const sgn of [-1, 1]) {
            const strap = makeMesh(`suitcase_strap_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.045 * S, 0.256 * S, 0.396 * S, 0.008 * S, 1, 2.5), matBrass);
            strap.position.set(sgn * 0.16 * S, 0, 0);
            suitcase.add(strap);
        }

        const bedrollGeo = makeLatheProfile([
            [0, 0], [0.105 * S, 0], [0.115 * S, 0.04 * S], [0.115 * S, 0.48 * S], [0.105 * S, 0.52 * S], [0, 0.52 * S]
        ], 14);
        bedrollGeo.rotateZ(Math.PI * 0.5);
        const bedroll = makeMesh('roof_sleeping_roll', bedrollGeo, matCanvas);
        bedroll.position.set(0.26 * S, rackY + 0.105 * S, rackZ + 0.16 * S);
        chassisPivot.add(bedroll);
        bedrollGeo.dispose();

        const surfPts = [
            [0, 0.92 * S], [0.14 * S, 0.68 * S], [0.22 * S, 0.25 * S], [0.21 * S, -0.35 * S],
            [0.14 * S, -0.80 * S], [0, -0.92 * S], [-0.14 * S, -0.80 * S], [-0.21 * S, -0.35 * S],
            [-0.22 * S, 0.25 * S], [-0.14 * S, 0.68 * S]
        ];
        const surfBoard = markNamedPart(makeMesh('roof_surfboard', makeBeveledExtrude(surfPts, 0.055 * S, 0.018 * S, { axis: 'y', cornerRadius: 0.04 * S, bevelSegments: 2 }), matSurf));
        surfBoard.position.set(0.46 * S, L.roofY + 0.26 * S, rackZ - 0.16 * S);
        surfBoard.rotation.set(0.03, -0.05, -0.14);
        const surfStripe = makeMesh('surfboard_stripe', makeRoundedBox(0.08 * S, 0.068 * S, 1.54 * S, 0.012 * S, 1, 2.5), matStripe);
        surfBoard.add(surfStripe);
        chassisPivot.add(surfBoard);

        const awningLen = L.length * 0.54;
        const awningZ = -0.26 * S;
        const awningTubeGeo = makeLatheProfile([
            [0, 0], [L.rAwning, 0], [L.rAwning, awningLen], [0, awningLen]
        ], 14);
        awningTubeGeo.rotateX(Math.PI * 0.5);
        const awningRoller = markNamedPart(makeMesh('side_awning_roller', awningTubeGeo, matCanvas));
        awningRoller.position.set(-L.halfW * 0.88 - 0.05 * S, L.roofY - 0.02 * S, awningZ - awningLen * 0.5);
        chassisPivot.add(awningRoller);
        awningTubeGeo.dispose();

        for (const sgnZ of [-1, 1]) {
            makeStrutBetween(
                `awning_bracket_${sgnZ > 0 ? 'f' : 'r'}`,
                [-L.halfW * 0.80, L.roofY - 0.04 * S, awningZ + sgnZ * awningLen * 0.42],
                [-L.halfW * 0.88 - 0.05 * S, L.roofY - 0.02 * S, awningZ + sgnZ * awningLen * 0.42],
                0.020 * S, matChrome, { parent: chassisPivot }
            );
        }

        if (openAmount > 0.15) {
            const canopyOut = (0.55 + openAmount * 0.65) * S;
            const awningCanopy = makeMesh('side_awning_canopy', makeRoundedBox(canopyOut, 0.032 * S, awningLen * 0.94, 0.010 * S, 1, 2.6), matCanvas);
            awningCanopy.position.set(-L.halfW * 0.88 - 0.06 * S - canopyOut * 0.48, L.roofY - 0.08 * S, awningZ);
            awningCanopy.rotation.z = 0.14;
            chassisPivot.add(awningCanopy);
        }

        const ladderX = -0.42 * S;
        const ladderZ = -L.halfL - 0.085 * S;
        const ladderBotY = L.groundClearance + 0.24 * S;
        const ladderTopY = L.roofY + 0.04 * S;
        for (const dx of [-0.14 * S, 0.14 * S]) {
            makeStrutBetween(
                `rear_ladder_rail_${dx > 0 ? 'l' : 'r'}`,
                [ladderX + dx, ladderBotY, ladderZ],
                [ladderX + dx, ladderTopY, ladderZ + 0.08 * S],
                0.016 * S, matChrome, { parent: chassisPivot }
            );
        }
        for (let i = 0; i < 4; i++) {
            const frac = (i + 0.5) / 4;
            const yRung = ladderBotY + frac * (ladderTopY - ladderBotY);
            const zRung = ladderZ + frac * 0.08 * S;
            makeStrutBetween(
                `rear_ladder_rung_${i}`,
                [ladderX - 0.14 * S, yRung, zRung],
                [ladderX + 0.14 * S, yRung, zRung],
                0.013 * S, matChrome, { parent: chassisPivot }
            );
        }

        const lanternBase = makeMesh('camp_lantern_cap', makeLatheProfile([
            [0, 0], [L.rLantern, 0], [L.rLantern * 0.85, 0.04 * S], [L.rLantern * 0.72, 0.16 * S], [L.rLantern * 1.05, 0.18 * S], [0, 0.22 * S]
        ], 12), matBrass);
        lanternBase.position.set(L.halfW * 0.88, L.roofY - 0.18 * S, L.popHingeZ - 0.04 * S);
        const lanternCore = makeMesh('camp_lantern_glass', makeLatheProfile([
            [0, 0], [L.rLantern * 0.64, 0], [L.rLantern * 0.64, 0.11 * S], [0, 0.11 * S]
        ], 12), matLanternGlow, false);
        lanternCore.position.set(0, 0.042 * S, 0);
        lanternBase.add(lanternCore);
        chassisPivot.add(lanternBase);
        makeStrutBetween(
            'camp_lantern_hook',
            [L.halfW * 0.78, L.roofY - 0.02 * S, L.popHingeZ - 0.04 * S],
            [L.halfW * 0.88, L.roofY + 0.02 * S, L.popHingeZ - 0.04 * S],
            0.012 * S, matBrass, { parent: chassisPivot }
        );
    }

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.052 * S, 0.032 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.042 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matBody);
            flare.position.set(sgn * (L.halfW + 0.010 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-30, 30] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, {
                scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 5
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.38 * S, L.groundClearance + 0.42 * S, L.doorFrontZ - 0.42 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('roof_cargo', chassisPivot, [0, L.roofY + 0.16 * S, L.frontTopZ - 0.48 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('rear_hitch', chassisPivot, [0, L.groundClearance + 0.06 * S, -L.halfL - 0.08 * S], [0, Math.PI, 0], { accepts: ['prop_small'] });

    addAutoCollider(chassisPivot, { name: 'col_van_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}