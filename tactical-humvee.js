// Asset: tactical_humvee | Pack: military_tactics | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'tactical_humvee',
    name: 'Tactical Humvee',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'turret_mounted'],
    sceneTags: ['vehicle', 'humvee', 'military', 'tactical', '4x4', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'desert_tan', options: ['desert_tan', 'olive_drab', 'urban_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.30, min: 4.00, max: 4.60, step: 0.15 },
        hasRoofTurret: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Desert Guntruck', values: { colorway: 'desert_tan', accentColor: '', chassisLength: 4.30, hasRoofTurret: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Utility', values: { colorway: 'olive_drab', accentColor: '', chassisLength: 4.00, hasRoofTurret: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Command Carrier Open', values: { colorway: 'olive_drab', accentColor: '', chassisLength: 4.60, hasRoofTurret: true, openAmount: 0.75, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Recon', values: { colorway: 'urban_slate', accentColor: '#00E5FF', chassisLength: 4.15, hasRoofTurret: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Armored Cargo Open', values: { colorway: 'desert_tan', accentColor: '#FF9E2C', chassisLength: 4.45, hasRoofTurret: false, openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_apc_carrier', 'military_radar_trailer', 'sandbag_bunker_wall', 'field_comm_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior, buildElevatedTurret,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['desert_tan', 'olive_drab', 'urban_slate'], 'desert_tan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 4.00, 4.60, 4.30);
    const hasRoofTurret = options.hasRoofTurret !== undefined ? Boolean(options.hasRoofTurret) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasRoofTurret, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        desert_tan: { body: '#C6AE87', trim: '#2E3236', rim: '#8C7B60', caliper: '#A63A32', canvas: '#7A6C53', light: '#FFF4D6', stencil: '#2C261E' },
        olive_drab: { body: '#586647', trim: '#252926', rim: '#48523C', caliper: '#B84A39', canvas: '#4A523B', light: '#FFF4D6', stencil: '#E6DEC8' },
        urban_slate: { body: '#49525E', trim: '#1E232A', rim: '#5A6370', caliper: '#00A8CC', canvas: '#38404B', light: '#00E5FF', stencil: '#D7E0EA' }
    };
    const pal = PALETTES[colorway] || PALETTES.desert_tan;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        length: chassisLength * S,
        width: 2.14 * S,
        groundClearance: 0.36 * S,
        beltlineY: 1.06 * S,
        roofY: 1.78 * S,
        rWheel: 0.46 * S,
        tireW: 0.33 * S,
        frontAxleZ: chassisLength * 0.34 * S,
        rearAxleZ: -chassisLength * 0.33 * S,
        trackHalfW: 0.93 * S,
        doorFrontZ: 0.62 * S,
        doorRearZ: -0.26 * S,
        hoodFrontZ: chassisLength * 0.5 * S,
        rearEndZ: -chassisLength * 0.5 * S
    });

    const matBody = makeMat('mat_humvee_body', 'primary_surface', {
        color: pal.body, roughness: 0.64, metalness: 0.10, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_humvee_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.58, metalness: 0.26, microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matTire = makeMat('mat_humvee_tire', 'secondary_trim', {
        color: '#1D2024', roughness: 0.90, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_humvee_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_humvee_rotor', 'metal_hardware', {
        color: '#6A717B', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_humvee_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.38, metalness: 0.24, aoAxis: 'radial_x'
    });
    const matGunmetal = makeMat('mat_humvee_gunmetal', 'metal_hardware', {
        color: '#343A42', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_humvee_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCanvas = makeMat('mat_humvee_canvas', 'cloth_accent', {
        color: pal.canvas, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_humvee_glass', 'glass_clear', {
        color: '#7EC4DF', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.56, side: THREE.FrontSide, depthWrite: false
    });
    const matLight = makeMat('mat_humvee_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.06,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.25, nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matAmber = makeMat('mat_humvee_amber', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.14, metalness: 0.06,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.35 : 0.20,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.20, nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.35, nightUseAccent: false
    });
    const matTailLight = makeMat('mat_humvee_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.06,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.22, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matHoodStencil = makeCanvasDecal('mat_humvee_hood_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.stencil;
        ctx.fillStyle = pal.stencil;
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.moveTo(w * 0.30, h * 0.42);
        ctx.lineTo(w * 0.50, h * 0.16);
        ctx.lineTo(w * 0.70, h * 0.42);
        ctx.stroke();
        ctx.font = 'bold 54px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('HMMWV // 04', w * 0.5, h * 0.74, w * 0.84);
        ctx.fillRect(w * 0.18, h * 0.84, w * 0.64, 10);
    }, { width: 512, height: 256, roughness: 0.72, metalness: 0.05 });

    const matSideStencil = makeCanvasDecal('mat_humvee_side_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.stencil;
        ctx.fillStyle = pal.stencil;
        ctx.lineWidth = 10;
        ctx.strokeRect(20, 24, w - 40, h - 48);
        ctx.font = 'bold 52px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('TAC-04', w * 0.5, h * 0.54, w * 0.80);
        ctx.font = 'bold 28px monospace';
        ctx.fillText('4X4 RECON UNIT', w * 0.5, h * 0.80, w * 0.80);
    }, { width: 512, height: 256, roughness: 0.72, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.desert_tan;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_humvee_body) matByName.mat_humvee_body.color.set(p.body);
        if (matByName.mat_humvee_trim) matByName.mat_humvee_trim.color.set(p.trim);
        if (matByName.mat_humvee_rim) matByName.mat_humvee_rim.color.set(p.rim);
        if (matByName.mat_humvee_caliper) matByName.mat_humvee_caliper.color.set(p.caliper);
        if (matByName.mat_humvee_canvas) matByName.mat_humvee_canvas.color.set(p.canvas);
        if (matByName.mat_humvee_light) {
            matByName.mat_humvee_light.color.set(lx);
            setDayEmissive(matByName.mat_humvee_light, lx, 0.25);
            setNightEmissive(matByName.mat_humvee_light, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-6, 6], z: [-6, 6] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.055 * S,
        trunkSlopeDrop: 0.02 * S,
        hoodLength: L.length * 0.34,
        trunkLength: L.length * 0.26,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.groundClearance + 0.16 * S },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.065 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.065 * S, tireWidth: L.tireW }
        ]
    });
    chassisPivot.add(markNamedPart(makeMesh('humvee_lower_chassis', chassisGeo, matBody)));
    chassisGeo.dispose();

    const hoodPlate = makeMesh('hood_armor_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.56, 0.048 * S, L.length * 0.26, 0.012 * S, 2, 2.4)), matBody);
    hoodPlate.position.set(0, L.beltlineY - 0.008 * S, L.doorFrontZ + L.length * 0.165);
    chassisPivot.add(hoodPlate);

    const hoodVent = makeMesh('hood_intake_louver', makeRecessedPanel(0.58 * S, 0.055 * S, 0.34 * S, 0.032 * S, 0.026 * S, 0.008 * S, { upAxis: '+y' }), matTrim);
    hoodVent.position.set(0, L.beltlineY + 0.026 * S, L.doorFrontZ + 0.28 * S);
    chassisPivot.add(hoodVent);

    mountSurfaceDecal('decal_hood_stencil', hoodPlate, matHoodStencil, [0.76 * S, 0.38 * S], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [0, -0.22 * S], conformToSurface: 'auto'
    });

    const frontBumper = makeMesh('front_steel_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.18 * S, 0.24 * S, 0.018 * S, 2, 2.5)), matTrim);
    frontBumper.position.set(0, L.groundClearance + 0.12 * S, L.hoodFrontZ + 0.05 * S);
    chassisPivot.add(frontBumper);

    const winchDrumGeo = makeLatheProfile([
        [0, -0.14 * S], [0.095 * S, -0.14 * S], [0.095 * S, -0.11 * S],
        [0.068 * S, -0.11 * S], [0.068 * S, 0.11 * S], [0.095 * S, 0.11 * S],
        [0.095 * S, 0.14 * S], [0, 0.14 * S]
    ], 12);
    winchDrumGeo.rotateZ(Math.PI * 0.5);
    const winchDrum = makeMesh('front_winch_drum', winchDrumGeo, matGunmetal);
    winchDrum.position.set(0, L.groundClearance + 0.24 * S, L.hoodFrontZ + 0.07 * S);
    chassisPivot.add(winchDrum);
    winchDrumGeo.dispose();

    const grilleFrame = makeMesh('front_grille_bay', makeRecessedPanel(1.06 * S, 0.34 * S, 0.09 * S, 0.036 * S, 0.048 * S, 0.010 * S), matTrim);
    grilleFrame.position.set(0, L.beltlineY - 0.26 * S, L.hoodFrontZ - 0.01 * S);
    chassisPivot.add(grilleFrame);

    for (let i = -3; i <= 3; i++) {
        const slat = makeMesh(`grille_slat_${i + 4}`, makeRoundedBox(0.055 * S, 0.27 * S, 0.04 * S, 0.008 * S, 1, 2.4), matBody);
        slat.position.set(i * 0.135 * S, L.beltlineY - 0.26 * S, L.hoodFrontZ + 0.005 * S);
        chassisPivot.add(slat);
    }

    const bgTopY = L.beltlineY - 0.04 * S;
    const bgBotY = L.groundClearance + 0.16 * S;
    const bgZ = L.hoodFrontZ + 0.13 * S;
    makeStrutBetween('brushguard_top', [-0.74 * S, bgTopY, bgZ], [0.74 * S, bgTopY, bgZ], 0.024 * S, matTrim, { parent: chassisPivot });
    makeStrutBetween('brushguard_mid', [-0.74 * S, bgTopY - 0.20 * S, bgZ], [0.74 * S, bgTopY - 0.20 * S, bgZ], 0.020 * S, matTrim, { parent: chassisPivot });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`brushguard_upright_in_${tag}`, [sgn * 0.42 * S, bgBotY, bgZ - 0.02 * S], [sgn * 0.42 * S, bgTopY, bgZ], 0.026 * S, matTrim, { parent: chassisPivot });
        makeStrutBetween(`brushguard_upright_out_${tag}`, [sgn * 0.74 * S, bgBotY + 0.06 * S, bgZ - 0.02 * S], [sgn * 0.74 * S, bgTopY, bgZ], 0.022 * S, matTrim, { parent: chassisPivot });
        makeStrutBetween(`brushguard_brace_${tag}`, [sgn * 0.42 * S, bgTopY, bgZ], [sgn * 0.42 * S, bgTopY - 0.02 * S, L.hoodFrontZ - 0.04 * S], 0.022 * S, matTrim, { parent: chassisPivot });

        const shackle = makeMesh(`front_shackle_${tag}`, makeRoundedBox(0.08 * S, 0.11 * S, 0.10 * S, 0.016 * S, 1, 2.2), matGunmetal);
        shackle.position.set(sgn * 0.56 * S, L.groundClearance + 0.12 * S, L.hoodFrontZ + 0.18 * S);
        chassisPivot.add(shackle);

        const hlHousingGeo = makeLatheProfile([[0, 0], [0.105 * S, 0], [0.112 * S, 0.05 * S], [0.095 * S, 0.075 * S], [0, 0.075 * S]], 14);
        hlHousingGeo.rotateX(Math.PI * 0.5);
        const hlHousing = makeMesh(`headlight_housing_${tag}`, hlHousingGeo, matTrim);
        hlHousing.position.set(sgn * 0.72 * S, L.beltlineY - 0.25 * S, L.hoodFrontZ - 0.015 * S);
        hlHousingGeo.dispose();

        const hlLensGeo = makeLatheProfile([[0, 0], [0.082 * S, 0], [0.078 * S, 0.026 * S], [0, 0.026 * S]], 12);
        hlLensGeo.rotateX(Math.PI * 0.5);
        const hlLens = makeMesh(`headlight_lens_${tag}`, hlLensGeo, matLight, false);
        hlLens.position.set(sgn * 0.72 * S, L.beltlineY - 0.25 * S, L.hoodFrontZ + 0.045 * S);
        hlLensGeo.dispose();

        const turnLamp = makeMesh(`front_turn_lamp_${tag}`, makeRoundedBox(0.11 * S, 0.055 * S, 0.04 * S, 0.010 * S, 1, 2.4), matAmber, false);
        turnLamp.position.set(sgn * 0.88 * S, L.beltlineY - 0.14 * S, L.hoodFrontZ + 0.005 * S);

        const latch = makeMesh(`hood_latch_${tag}`, makeRoundedBox(0.055 * S, 0.09 * S, 0.06 * S, 0.010 * S, 1, 2.2), matGunmetal);
        latch.position.set(sgn * (L.width * 0.5 + 0.01 * S), L.beltlineY - 0.10 * S, L.hoodFrontZ - 0.34 * S);

        chassisPivot.add(hlHousing, hlLens, turnLamp, latch);
    }

    const blackoutLight = makeMesh('fender_blackout_lamp', makeRoundedBox(0.11 * S, 0.085 * S, 0.14 * S, 0.016 * S, 2, 2.3), matTrim);
    blackoutLight.position.set(0.76 * S, L.beltlineY + 0.042 * S, L.hoodFrontZ - 0.26 * S);
    chassisPivot.add(blackoutLight);

    const gh = buildVehicleGreenhouse('humvee_greenhouse', chassisPivot, {
        scale: S,
        beltlineY: L.beltlineY,
        roofY: L.roofY,
        cabinHalfW: L.width * 0.44,
        roofHalfW: L.width * 0.40,
        frontBotZ: L.doorFrontZ,
        frontTopZ: 0.46 * S,
        rearBotZ: -1.36 * S,
        rearTopZ: -1.16 * S,
        roofThick: 0.08 * S,
        pillarRadius: 0.044 * S,
        openableFrontDoors: true,
        doorFrontZ: L.doorFrontZ,
        doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    makeStrutBetween('windshield_center_divider', [0, L.beltlineY - 0.01 * S, L.doorFrontZ + 0.01 * S], [0, L.roofY - 0.02 * S, 0.46 * S + 0.01 * S], 0.028 * S, matTrim, { parent: chassisPivot });

    for (let i = -1; i <= 1; i++) {
        const marker = makeMesh(`roof_marker_${i + 2}`, makeRoundedBox(0.075 * S, 0.036 * S, 0.055 * S, 0.008 * S, 1, 2.4), matAmber, false);
        marker.position.set(i * 0.26 * S, L.roofY + 0.025 * S, 0.42 * S);
        chassisPivot.add(marker);
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.groundClearance + 0.16 * S, beltlineY: L.beltlineY, bodyHalfW: L.width * 0.5, openAmount
        }, { body: matBody, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });

        const rockSlider = makeMesh(`rock_slider_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.075 * S, 1.62 * S, 0.016 * S, 2, 2.5)), matTrim);
        rockSlider.position.set(sgn * (L.width * 0.5 + 0.028 * S), L.groundClearance + 0.04 * S, 0.02 * S);
        chassisPivot.add(rockSlider);

        const rearArmorPanel = makeMesh(`rear_quarter_plate_${side}`, makeRoundedBox(0.036 * S, 0.36 * S, 0.62 * S, 0.008 * S, 1, 2.4), matBody);
        rearArmorPanel.position.set(sgn * (L.width * 0.5 + 0.008 * S), L.beltlineY - 0.22 * S, -0.78 * S);
        chassisPivot.add(rearArmorPanel);
        mountSurfaceDecal(`decal_side_${side}`, rearArmorPanel, matSideStencil, [0.46 * S, 0.23 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, hudColor: lightHex
    }, { trim: matTrim });

    const snorkelPts = [
        [-L.width * 0.49, L.beltlineY - 0.16 * S, L.doorFrontZ + 0.24 * S],
        [-L.width * 0.535, L.beltlineY - 0.06 * S, L.doorFrontZ + 0.16 * S],
        [-L.width * 0.515, L.beltlineY + 0.34 * S, L.doorFrontZ - 0.02 * S],
        [-L.width * 0.485, L.roofY + 0.10 * S, 0.42 * S]
    ];
    const snorkelPipe = makeMesh('fording_snorkel_pipe', makeTaperedTube(snorkelPts, [0.044 * S, 0.042 * S, 0.040 * S, 0.038 * S], 14, 10), matTrim);
    const snorkelCapGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.088 * S, 0.04 * S], [0.088 * S, 0.095 * S], [0, 0.105 * S]], 12);
    const snorkelCap = makeMesh('fording_snorkel_cap', snorkelCapGeo, matTrim);
    snorkelCap.position.set(-L.width * 0.485, L.roofY + 0.09 * S, 0.42 * S);
    snorkelCapGeo.dispose();
    chassisPivot.add(snorkelPipe, snorkelCap);

    const antBaseGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.045 * S, 0.08 * S], [0.028 * S, 0.14 * S], [0, 0.14 * S]], 10);
    const antBase = makeMesh('radio_antenna_base', antBaseGeo, matGunmetal);
    antBase.position.set(L.width * 0.44, L.beltlineY + 0.02 * S, L.rearEndZ + 0.18 * S);
    antBaseGeo.dispose();
    const antWhipPts = [
        [L.width * 0.44, L.beltlineY + 0.14 * S, L.rearEndZ + 0.18 * S],
        [L.width * 0.46, L.roofY + 0.48 * S, L.rearEndZ + 0.08 * S],
        [L.width * 0.49, L.roofY + 1.02 * S, L.rearEndZ - 0.06 * S]
    ];
    const antWhip = makeMesh('radio_antenna_whip', makeTaperedTube(antWhipPts, [0.014 * S, 0.009 * S, 0.005 * S], 10, 6), matGunmetal);
    chassisPivot.add(antBase, antWhip);

    const rearBumper = makeMesh('rear_steel_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, 0.18 * S, 0.22 * S, 0.018 * S, 2, 2.5)), matTrim);
    rearBumper.position.set(0, L.groundClearance + 0.12 * S, L.rearEndZ - 0.04 * S);
    const rearHatch = makeMesh('rear_cargo_hatch', makeRecessedPanel(1.36 * S, 0.44 * S, 0.08 * S, 0.038 * S, 0.036 * S, 0.010 * S), matBody);
    rearHatch.rotation.y = Math.PI;
    rearHatch.position.set(0, L.beltlineY - 0.24 * S, L.rearEndZ + 0.015 * S);
    const pintleHook = makeMesh('rear_pintle_hitch', makeRoundedBox(0.11 * S, 0.11 * S, 0.14 * S, 0.018 * S, 1, 2.3), matGunmetal);
    pintleHook.position.set(0, L.groundClearance + 0.10 * S, L.rearEndZ - 0.18 * S);
    chassisPivot.add(rearBumper, rearHatch, pintleHook);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.24 * S, 0.13 * S, 0.07 * S, 0.020 * S, 0.028 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.84 * S, L.beltlineY - 0.16 * S, L.rearEndZ + 0.01 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.16 * S, 0.072 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.84 * S, L.beltlineY - 0.16 * S, L.rearEndZ - 0.018 * S);
        const rShackle = makeMesh(`rear_shackle_${tag}`, makeRoundedBox(0.08 * S, 0.10 * S, 0.10 * S, 0.016 * S, 1, 2.2), matGunmetal);
        rShackle.position.set(sgn * 0.56 * S, L.groundClearance + 0.12 * S, L.rearEndZ - 0.16 * S);
        chassisPivot.add(tlBezel, tlLens, rShackle);
    }

    const spareCarrierArm = makeStrutBetween('spare_carrier_arm', [-0.62 * S, L.groundClearance + 0.24 * S, L.rearEndZ - 0.08 * S], [-0.26 * S, L.beltlineY - 0.08 * S, L.rearEndZ - 0.26 * S], 0.032 * S, matTrim, { parent: chassisPivot });
    const spareHub = makeMesh('spare_carrier_hub', makeRoundedBox(0.20 * S, 0.20 * S, 0.12 * S, 0.02 * S, 1, 2.4), matTrim);
    spareHub.position.set(-0.26 * S, L.beltlineY - 0.08 * S, L.rearEndZ - 0.22 * S);
    chassisPivot.add(spareHub);
    const spareMount = new THREE.Group();
    spareMount.name = 'spare_wheel_mount';
    spareMount.position.set(-0.26 * S, L.beltlineY - 0.08 * S, L.rearEndZ - 0.30 * S);
    spareMount.rotation.y = Math.PI * 0.5;
    buildVehicleWheel('spare_wheel', spareMount, { scale: S, wheelR: L.rWheel * 0.88, tireW: L.tireW * 0.85, side: 'r', spokeCount: 6 }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
    chassisPivot.add(spareMount);

    const jerryRack = makeMesh('jerry_can_rack', makeRoundedBox(0.32 * S, 0.12 * S, 0.24 * S, 0.014 * S, 1, 2.3), matTrim);
    jerryRack.position.set(0.56 * S, L.groundClearance + 0.26 * S, L.rearEndZ - 0.18 * S);
    const jerryCan = makeMesh('rear_jerry_can', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.44 * S, 0.18 * S, 0.022 * S, 2, 2.4)), matCanvas);
    jerryCan.position.set(0.56 * S, L.groundClearance + 0.50 * S, L.rearEndZ - 0.18 * S);
    const jerryCapGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.045 * S], [0, 0.045 * S]], 8);
    const jerryCap = makeMesh('rear_jerry_cap', jerryCapGeo, matGunmetal);
    jerryCap.position.set(0.52 * S, L.groundClearance + 0.72 * S, L.rearEndZ - 0.18 * S);
    jerryCapGeo.dispose();
    chassisPivot.add(jerryRack, jerryCan, jerryCap);
    void spareCarrierArm;

    if (hasRoofTurret) {
        const ringGeo = makeLatheProfile([
            [0, 0], [0.46 * S, 0], [0.48 * S, 0.04 * S], [0.45 * S, 0.10 * S], [0, 0.10 * S]
        ], 18);
        const cupolaRing = makeMesh('turret_cupola_ring', ringGeo, matTrim);
        cupolaRing.position.set(0, L.roofY - 0.01 * S, -0.34 * S);
        ringGeo.dispose();
        chassisPivot.add(cupolaRing);

        const turret = buildElevatedTurret(chassisPivot, {
            scale: S,
            baseY: L.roofY + 0.06 * S,
            turretZ: -0.34 * S,
            cockpitRoofY: L.roofY,
            driverSeatZ: 0.02 * S,
            barrelOffsetZ: 0.14 * S,
            recoilStroke: 0.08 * S,
            trunnionHeight: 0.28 * S,
            cradleHalfW: 0.13 * S
        }, { frame: matTrim, trim: matGunmetal, armor: matBody });

        const shieldFrontL = makeMesh('gun_shield_front_l', bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.42 * S, 0.036 * S, 0.008 * S, 1, 2.4)), matBody);
        shieldFrontL.position.set(0.24 * S, 0.24 * S, 0.24 * S);
        const shieldFrontR = makeMesh('gun_shield_front_r', bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.42 * S, 0.036 * S, 0.008 * S, 1, 2.4)), matBody);
        shieldFrontR.position.set(-0.24 * S, 0.24 * S, 0.24 * S);
        const shieldLower = makeMesh('gun_shield_lower', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.16 * S, 0.036 * S, 0.008 * S, 1, 2.4)), matBody);
        shieldLower.position.set(0, 0.11 * S, 0.24 * S);
        const shieldCheekL = makeMesh('gun_shield_cheek_l', bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.40 * S, 0.34 * S, 0.008 * S, 1, 2.4)), matBody);
        shieldCheekL.position.set(0.40 * S, 0.24 * S, 0.09 * S);
        shieldCheekL.rotation.y = 0.22;
        const shieldCheekR = makeMesh('gun_shield_cheek_r', bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.40 * S, 0.34 * S, 0.008 * S, 1, 2.4)), matBody);
        shieldCheekR.position.set(-0.40 * S, 0.24 * S, 0.09 * S);
        shieldCheekR.rotation.y = -0.22;
        turret.turretYaw.add(shieldFrontL, shieldFrontR, shieldLower, shieldCheekL, shieldCheekR);

        const recW = Math.min(0.18 * S, turret.cradleInnerHalfW * 1.75);
        const receiver = makeMesh('hmg_receiver', bakeConvexEdgeHighlight(makeRoundedBox(recW, 0.16 * S, 0.54 * S, 0.016 * S, 2, 2.5)), matGunmetal);
        receiver.position.set(0, 0.01 * S, 0.06 * S);
        const topRail = makeMesh('hmg_top_rail', makeRoundedBox(0.065 * S, 0.032 * S, 0.36 * S, 0.006 * S, 1, 2.4), matTrim);
        topRail.position.set(0, 0.105 * S, 0.06 * S);

        const barrelGeo = makeLatheProfile([
            [0, 0], [0.052 * S, 0], [0.052 * S, 0.24 * S], [0.034 * S, 0.26 * S],
            [0.028 * S, 0.86 * S], [0.042 * S, 0.88 * S], [0.042 * S, 0.96 * S], [0, 0.96 * S]
        ], 12);
        barrelGeo.rotateX(Math.PI * 0.5);
        const barrel = makeMesh('hmg_barrel', barrelGeo, matGunmetal);
        barrel.position.set(0, 0.02 * S, 0.31 * S);
        barrelGeo.dispose();

        const ammoBox = makeMesh('hmg_ammo_box', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.20 * S, 0.28 * S, 0.014 * S, 1, 2.4)), matCanvas);
        ammoBox.position.set(recW * 0.5 + 0.09 * S, -0.02 * S, 0.08 * S);
        const ammoBelt = makeMesh('hmg_ammo_belt', makeRoundedBox(0.08 * S, 0.045 * S, 0.14 * S, 0.008 * S, 1, 2.2), matBrass);
        ammoBelt.position.set(recW * 0.5 + 0.02 * S, 0.05 * S, 0.08 * S);

        for (const sgn of [-1, 1]) {
            const grip = makeMesh(`hmg_spade_grip_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.032 * S, 0.13 * S, 0.036 * S, 0.008 * S, 1, 2.3), matTrim);
            grip.position.set(sgn * 0.075 * S, 0.01 * S, -0.25 * S);
            turret.recoilPivot.add(grip);
        }
        turret.recoilPivot.add(receiver, topRail, barrel, ammoBox, ammoBelt);

        addSocket('turret_muzzle', turret.recoilPivot, [0, 0.02 * S, 1.28 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    } else {
        for (const sgn of [-1, 1]) {
            const rail = makeMesh(`roof_rack_rail_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.045 * S, 0.085 * S, 1.48 * S, 0.012 * S, 1, 2.4), matTrim);
            rail.position.set(sgn * 0.68 * S, L.roofY + 0.055 * S, -0.34 * S);
            chassisPivot.add(rail);
        }
        for (const zBar of [0.28 * S, -0.34 * S, -0.96 * S]) {
            const crossbar = makeMesh(`roof_rack_bar_${Math.round(zBar * 100)}`, makeRoundedBox(1.38 * S, 0.04 * S, 0.055 * S, 0.010 * S, 1, 2.4), matTrim);
            crossbar.position.set(0, L.roofY + 0.045 * S, zBar);
            chassisPivot.add(crossbar);
        }
        const cargoCrate = makeMesh('roof_supply_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.24 * S, 0.58 * S, 0.02 * S, 2, 2.5)), matCanvas);
        cargoCrate.position.set(-0.24 * S, L.roofY + 0.17 * S, -0.52 * S);
        const tarpRoll = makeMesh('roof_tarp_roll', makeRoundedBox(0.42 * S, 0.20 * S, 0.82 * S, 0.075 * S, 2, 2.2), matCanvas);
        tarpRoll.position.set(0.36 * S, L.roofY + 0.15 * S, -0.44 * S);
        chassisPivot.add(cargoCrate, tarpRoll);
        addSocket('pintle_mount', chassisPivot, [0, L.roofY + 0.06 * S, -0.34 * S], [0, 0, 0], { accepts: ['weapon_ranged'] });
    }

    const skidPlate = makeMesh('underbody_skid_plate', makeRoundedBox(1.12 * S, 0.06 * S, L.length * 0.68, 0.016 * S, 1, 2.4), matTrim);
    skidPlate.position.set(0, L.groundClearance + 0.02 * S, 0);
    chassisPivot.add(skidPlate);

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.068 * S, 0.048 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.055 * S, matTrim, { parent: chassisPivot });
        const diffPump = makeMesh(`diff_pumpkin_${axleTag}`, makeSmoothBlob(0.14 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.0, scaleY: 0.9, scaleZ: 1.15 }), matGunmetal);
        diffPump.position.set(0, L.rWheel, zPos);
        chassisPivot.add(diffPump);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            makeStrutBetween(`coil_shock_${axleTag}${side}`, [sgn * 0.66 * S, L.rWheel + 0.04 * S, zPos], [sgn * 0.56 * S, L.groundClearance + 0.34 * S, zPos], 0.032 * S, matGunmetal, { parent: chassisPivot });

            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.016 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-32, 32] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6 }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.42 * S, L.groundClearance + 0.38 * S, 0.02 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addAutoCollider(chassisPivot, { name: 'col_humvee_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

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