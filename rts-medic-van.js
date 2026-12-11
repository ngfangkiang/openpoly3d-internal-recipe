// Asset: rts_medic_van | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Tactical RTS field ambulance with articulated cab & rear doors, armored med module, and rotating bio-scanner.
// Single-root wheeled_vehicle rig with 512px red-cross liveries, radial wheel AO, and night-safe beacons.

export const meta = {
    id: 'rts_medic_van',
    name: 'RTS Medic Van',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'support_unit'],
    sceneTags: ['vehicle', 'rts', 'medic', 'ambulance', 'military', 'van', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'field_white', options: ['field_white', 'olive_medic', 'desert_rescue'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.16, min: 3.84, max: 4.48, step: 0.16 },
        hasMedRadar: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Field Medic Van', values: { colorway: 'field_white', accentColor: '', chassisLength: 4.16, hasMedRadar: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Rapid Med-Scout', values: { colorway: 'olive_medic', accentColor: '', chassisLength: 3.84, hasMedRadar: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Triage Rig', values: { colorway: 'field_white', accentColor: '', chassisLength: 4.48, hasMedRadar: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Evac Active', values: { colorway: 'olive_medic', accentColor: '#00E5FF', chassisLength: 4.16, hasMedRadar: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Desert Recon Van', values: { colorway: 'desert_rescue', accentColor: '#FF9E2C', chassisLength: 4.0, hasMedRadar: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['field_medical_tent', 'armored_supply_truck', 'rts_combat_medic', 'mobile_radar_station'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeWheelWellChassis, buildVehicleGreenhouse, buildArticulatedVehicleDoor,
        buildVehicleSideMirror, buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCurvedPatch, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['field_white', 'olive_medic', 'desert_rescue'], 'field_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.84, 4.48, 4.16);
    const hasMedRadar = options.hasMedRadar !== undefined ? Boolean(options.hasMedRadar) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, hasMedRadar, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        field_white: { body: '#EEF3F7', trim: '#2E343E', stripe: '#C93B4B', rim: '#8C96A4', caliper: '#C93B4B', beacon: '#FF3B4E', scan: '#00E5FF' },
        olive_medic: { body: '#5D6E52', trim: '#282E29', stripe: '#D64045', rim: '#6F776B', caliper: '#FF9E2C', beacon: '#FF3B4E', scan: '#00E5FF' },
        desert_rescue: { body: '#D9C39E', trim: '#3A352E', stripe: '#C93B4B', rim: '#8E8473', caliper: '#FF9E2C', beacon: '#FF9E2C', scan: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.field_white;
    const beaconHex = resolveHex(accentColor, pal.beacon);
    const scanHex = resolveHex(accentColor, pal.scan);

    const doorFrontZVal = chassisLength * 0.165 * S;
    const doorRearZVal = doorFrontZVal - 0.86 * S;
    const medFrontZVal = doorRearZVal - 0.04 * S;
    const medRearZVal = -chassisLength * 0.5 * S + 0.04 * S;
    const medLenVal = Math.max(1.2 * S, medFrontZVal - medRearZVal);

    const L = strictLayout({
        S,
        length: chassisLength * S,
        width: 1.96 * S,
        groundClearance: 0.28 * S,
        beltlineY: 0.96 * S,
        cabRoofY: 1.68 * S,
        boxRoofY: 1.98 * S,
        rWheel: 0.42 * S,
        tireW: 0.32 * S,
        frontAxleZ: chassisLength * 0.31 * S,
        rearAxleZ: -chassisLength * 0.31 * S,
        trackHalfW: 0.86 * S,
        doorFrontZ: doorFrontZVal,
        doorRearZ: doorRearZVal,
        doorBotY: 0.42 * S,
        medFrontZ: medFrontZVal,
        medRearZ: medRearZVal,
        medLen: medLenVal,
        medCenterZ: (medFrontZVal + medRearZVal) * 0.5,
        medW: 1.94 * S,
        medHalfW: 0.97 * S,
        medBaseY: 0.94 * S,
        medBoxH: 1.04 * S,
        hasMedRadar: hasMedRadar ? 1 : 0
    });

    const rl = roleProfile.roughnessLadder;
    const matBody = makeMat('mat_van_body', 'primary_surface', { color: pal.body, roughness: Math.min(0.46, rl.armorOrPaint + 0.12), metalness: 0.14, hdrClearcoat: 0.45, microKind: 'panel_lines' });
    const matTrim = makeMat('mat_van_trim', 'secondary_trim', { color: pal.trim, roughness: 0.80, metalness: 0.08, microKind: 'rubber' });
    const matStripe = makeMat('mat_van_stripe', 'cloth_accent', { color: pal.stripe, roughness: 0.42, metalness: 0.08 });
    const matSteel = makeMat('mat_van_steel', 'metal_hardware', { color: '#7D8794', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matChrome = makeMat('mat_van_chrome', 'metal_hardware', { color: '#CBD4DE', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92 });
    const matTire = makeMat('mat_van_tire', 'secondary_trim', { color: '#20242B', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_van_rim', 'metal_hardware', { color: pal.rim, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_van_rotor', 'metal_hardware', { color: '#69717C', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_van_caliper', 'primary_surface', { color: pal.caliper, roughness: 0.28, metalness: 0.20, aoAxis: 'radial_x' });
    const matGlass = makeMat('mat_van_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.09, metalness: 0.16, transparent: true, opacity: 0.56, side: THREE.FrontSide, depthWrite: false });
    const matInterior = makeMat('mat_van_interior', 'secondary_trim', { color: '#39404A', roughness: 0.82, metalness: 0.04 });
    const matHeadlight = makeMat('mat_van_headlight', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.12, metalness: 0.05,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.5 : 0.28,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.28, nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });
    const matTailLight = makeMat('mat_van_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matBeacon = makeMat('mat_van_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.12, metalness: 0.06,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.42, nightEmissive: beaconHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matScanCore = makeMat('mat_van_scancore', 'emissive_core', {
        color: scanHex, roughness: 0.12, metalness: 0.08,
        emissive: scanHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: scanHex, dayEmissiveIntensity: 0.35, nightEmissive: scanHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const drawCross = (ctx, cx, cy, armLen, armThick, color) => {
        ctx.fillStyle = color;
        ctx.fillRect(cx - armThick * 0.5, cy - armLen * 0.5, armThick, armLen);
        ctx.fillRect(cx - armLen * 0.5, cy - armThick * 0.5, armLen, armThick);
    };

    const decalRoofCross = makeCanvasDecal('decal_med_roof', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#F6F9FC';
        ctx.beginPath();
        ctx.roundRect(24, 24, w - 48, h - 48, 36);
        ctx.fill();
        ctx.strokeStyle = '#2E343E';
        ctx.lineWidth = 12;
        ctx.stroke();
        drawCross(ctx, w * 0.5, h * 0.44, w * 0.50, w * 0.17, '#C93B4B');
        ctx.fillStyle = '#252B34';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MED-04', w * 0.5, h * 0.83, w * 0.78);
    }, { width: 512, height: 512, roughness: 0.42 });

    const decalSideBadge = makeCanvasDecal('decal_med_side', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#F7FAFC';
        ctx.beginPath();
        ctx.arc(140, h * 0.5, 108, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = 12;
        ctx.stroke();
        drawCross(ctx, 140, h * 0.5, 134, 46, '#C93B4B');
        ctx.fillStyle = '#C93B4B';
        ctx.fillRect(272, h * 0.30, 212, 26);
        ctx.fillStyle = '#252B34';
        ctx.font = 'bold 48px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('FIELD MED', 274, h * 0.54, 214);
        ctx.font = 'bold 34px sans-serif';
        ctx.fillStyle = '#4B5563';
        ctx.fillText('UNIT 04 // RTS', 274, h * 0.74, 214);
    }, { width: 512, height: 256, roughness: 0.44 });

    const decalHoodCross = makeCanvasDecal('decal_med_hood', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#F7FAFC';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#2E343E';
        ctx.lineWidth = 10;
        ctx.stroke();
        drawCross(ctx, w * 0.5, h * 0.5, w * 0.54, w * 0.19, '#C93B4B');
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.42 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.field_white;
        const bx = rHex(applied.accentColor, p.beacon);
        const sx = rHex(applied.accentColor, p.scan);
        if (matByName.mat_van_body) matByName.mat_van_body.color.set(p.body);
        if (matByName.mat_van_trim) matByName.mat_van_trim.color.set(p.trim);
        if (matByName.mat_van_stripe) matByName.mat_van_stripe.color.set(p.stripe);
        if (matByName.mat_van_rim) matByName.mat_van_rim.color.set(p.rim);
        if (matByName.mat_van_caliper) matByName.mat_van_caliper.color.set(p.caliper);
        if (matByName.mat_van_beacon) {
            matByName.mat_van_beacon.color.set(bx);
            setDayEmissive(matByName.mat_van_beacon, bx, 0.42);
            setNightEmissive(matByName.mat_van_beacon, bx, 1.65);
        }
        if (matByName.mat_van_scancore) {
            matByName.mat_van_scancore.color.set(sx);
            setDayEmissive(matByName.mat_van_scancore, sx, 0.35);
            setNightEmissive(matByName.mat_van_scancore, sx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-6, 6], z: [-6, 6] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        hoodLength: L.length * 0.27, hoodSlopeDrop: 0.13 * S, trunkLength: 0.08 * S, trunkSlopeDrop: 0.0,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW }
        ]
    });
    const lowerChassis = markNamedPart(makeMesh('van_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(lowerChassis);
    chassisGeo.dispose();

    const frontBumper = makeMesh('front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.18 * S, 0.24 * S, 0.022 * S, 2, 2.5)), matTrim);
    frontBumper.position.set(0, L.groundClearance + 0.09 * S, L.length * 0.5 + 0.02 * S);
    const skidPlate = makeMesh('front_skid_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.56, 0.10 * S, 0.22 * S, 0.014 * S, 2, 2.4)), matSteel);
    skidPlate.position.set(0, L.groundClearance + 0.01 * S, L.length * 0.5 - 0.02 * S);
    skidPlate.rotation.x = 0.24;
    const frontGrille = makeMesh('front_grille', makeRecessedPanel(L.width * 0.56, 0.26 * S, 0.08 * S, 0.026 * S, 0.048 * S, 0.008 * S), matTrim);
    frontGrille.position.set(0, L.groundClearance + 0.34 * S, L.length * 0.5 - 0.01 * S);
    chassisPivot.add(frontBumper, skidPlate, frontGrille);

    const bullbarTop = makeMesh('bullbar_top_rail', makeTaperedTube([
        [-0.48 * S, L.groundClearance + 0.14 * S, L.length * 0.5 + 0.08 * S],
        [-0.44 * S, L.groundClearance + 0.54 * S, L.length * 0.5 + 0.11 * S],
        [0.44 * S, L.groundClearance + 0.54 * S, L.length * 0.5 + 0.11 * S],
        [0.48 * S, L.groundClearance + 0.14 * S, L.length * 0.5 + 0.08 * S]
    ], 0.026 * S, 18, 8), matTrim);
    const bullbarMid = makeStrutBetween('bullbar_mid_rail', [-0.45 * S, L.groundClearance + 0.36 * S, L.length * 0.5 + 0.10 * S], [0.45 * S, L.groundClearance + 0.36 * S, L.length * 0.5 + 0.10 * S], 0.022 * S, matTrim, { parent: chassisPivot });
    chassisPivot.add(bullbarTop);
    void bullbarMid;

    const winchGeo = makeLatheProfile([[0, -0.14 * S], [0.068 * S, -0.14 * S], [0.068 * S, -0.11 * S], [0.048 * S, -0.10 * S], [0.048 * S, 0.10 * S], [0.068 * S, 0.11 * S], [0.068 * S, 0.14 * S], [0, 0.14 * S]], 12);
    winchGeo.rotateZ(Math.PI * 0.5);
    const winchDrum = makeMesh('front_winch_drum', winchGeo, matSteel);
    winchDrum.position.set(0, L.groundClearance + 0.19 * S, L.length * 0.5 + 0.08 * S);
    chassisPivot.add(winchDrum);
    winchGeo.dispose();

    const hoodPad = makeMesh('hood_badge_plate', makeRoundedBox(0.56 * S, 0.024 * S, 0.46 * S, 0.008 * S, 1, 2.6), matBody);
    hoodPad.position.set(0, L.beltlineY - 0.06 * S, L.length * 0.5 - 0.48 * S);
    hoodPad.rotation.x = 0.16;
    chassisPivot.add(hoodPad);
    mountSurfaceDecal('hood_cross_decal', hoodPad, decalHoodCross, [0.36 * S, 0.36 * S], { face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    const gh = buildVehicleGreenhouse('cab_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.cabRoofY,
        cabinHalfW: L.width * 0.46, roofHalfW: L.width * 0.40,
        frontBotZ: L.doorFrontZ, frontTopZ: L.doorFrontZ - 0.32 * S,
        rearBotZ: L.doorRearZ - 0.06 * S, rearTopZ: L.doorRearZ - 0.04 * S,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matBody, trim: matTrim, glass: matGlass });

    for (const side of ['l', 'r']) {
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY, beltlineY: L.beltlineY, bodyHalfW: L.width * 0.5, openAmount
        }, { body: matBody, trim: matTrim, interior: matInterior, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, hudColor: scanHex,
        partitionCage: true, roofY: L.cabRoofY, partitionZ: gh.bBotZ,
        cabinHalfW: gh.cabinHalfW, roofHalfW: gh.roofHalfW
    }, { trim: matTrim, interior: matInterior, hardware: matSteel });

    const medBoxBody = markNamedPart(makeMesh('med_box_body', bakeConvexEdgeHighlight(makeRoundedBox(L.medW, L.medBoxH, L.medLen, 0.055 * S, 2, 2.4)), matBody));
    medBoxBody.position.set(0, L.medBaseY + L.medBoxH * 0.5, L.medCenterZ);
    const medRoofCap = markNamedPart(makeMesh('med_roof_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.medW - 0.08 * S, 0.07 * S, L.medLen - 0.08 * S, 0.025 * S, 2, 2.5)), matBody));
    medRoofCap.position.set(0, L.boxRoofY + 0.025 * S, L.medCenterZ);
    const medVisorBrow = makeMesh('med_front_brow', bakeConvexEdgeHighlight(makeRoundedBox(L.medW * 0.86, 0.14 * S, 0.18 * S, 0.022 * S, 2, 2.5)), matStripe);
    medVisorBrow.position.set(0, L.boxRoofY - 0.14 * S, L.medFrontZ + 0.06 * S);
    chassisPivot.add(medBoxBody, medRoofCap, medVisorBrow);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stripe = makeMesh(`med_side_stripe_${tag}`, makeRoundedBox(0.024 * S, 0.11 * S, L.medLen - 0.14 * S, 0.006 * S, 1, 2.6), matStripe);
        stripe.position.set(sgn * (L.medHalfW + 0.006 * S), L.medBaseY + 0.18 * S, L.medCenterZ);
        const winPanel = makeMesh(`med_side_window_frame_${tag}`, makeRecessedPanel(0.06 * S, 0.28 * S, 0.54 * S, 0.024 * S, 0.032 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        winPanel.position.set(sgn * (L.medHalfW - 0.005 * S), L.boxRoofY - 0.26 * S, L.medFrontZ - 0.42 * S);
        const winGlass = makeMesh(`med_side_window_glass_${tag}`, makeRoundedBox(0.018 * S, 0.21 * S, 0.46 * S, 0.006 * S, 1, 2.6), matGlass, false);
        winGlass.position.set(sgn * (L.medHalfW + 0.004 * S), L.boxRoofY - 0.26 * S, L.medFrontZ - 0.42 * S);
        const roofRail = makeStrutBetween(`med_roof_rail_${tag}`, [sgn * (L.medHalfW - 0.12 * S), L.boxRoofY + 0.10 * S, L.medFrontZ - 0.14 * S], [sgn * (L.medHalfW - 0.12 * S), L.boxRoofY + 0.10 * S, L.medRearZ + 0.14 * S], 0.018 * S, matTrim, { parent: chassisPivot });
        for (const zPost of [L.medFrontZ - 0.18 * S, L.medCenterZ, L.medRearZ + 0.18 * S]) {
            makeStrutBetween(`med_rail_post_${tag}_${Math.round(zPost * 100)}`, [sgn * (L.medHalfW - 0.12 * S), L.boxRoofY + 0.02 * S, zPost], [sgn * (L.medHalfW - 0.12 * S), L.boxRoofY + 0.10 * S, zPost], 0.015 * S, matTrim, { parent: chassisPivot });
        }
        chassisPivot.add(stripe, winPanel, winGlass);
        void roofRail;
    }

    mountSurfaceDecal('med_roof_cross_decal', medRoofCap, decalRoofCross, [0.96 * S, 0.96 * S], { face: '+y', surfaceOffset: 0.0045, offsetUV: [0, -0.18 * S], conformToSurface: 'auto' });
    mountSurfaceDecal('med_side_decal_l', medBoxBody, decalSideBadge, [0.88 * S, 0.44 * S], { face: '+x', surfaceOffset: 0.005, offsetUV: [-0.22 * S, 0.08 * S], conformToSurface: 'auto' });
    mountSurfaceDecal('med_side_decal_r', medBoxBody, decalSideBadge, [0.88 * S, 0.44 * S], { face: '-x', surfaceOffset: 0.005, offsetUV: [0.22 * S, 0.08 * S], conformToSurface: 'auto' });

    const rearAlcove = makeMesh('rear_med_alcove', makeRecessedPanel(1.38 * S, 0.96 * S, 0.24 * S, 0.06 * S, 0.18 * S, 0.012 * S), matInterior);
    rearAlcove.rotation.y = Math.PI;
    rearAlcove.position.set(0, L.medBaseY + 0.44 * S, L.medRearZ + 0.08 * S);
    const stretcherRail = makeMesh('rear_stretcher_rail', makeRoundedBox(0.56 * S, 0.06 * S, 0.18 * S, 0.012 * S, 1, 2.5), matSteel);
    stretcherRail.position.set(0, L.medBaseY + 0.08 * S, L.medRearZ + 0.10 * S);
    chassisPivot.add(rearAlcove, stretcherRail);

    const rearDoorW = 0.64 * S;
    const rearDoorH = 0.90 * S;
    const rearDoorY = L.medBaseY + 0.44 * S;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hingeX = sgn * (rearDoorW + 0.01 * S);
        const rPivot = markNamedPart(mountPivotAtLocal(`rear_door_${side}_pivot`, chassisPivot, [hingeX, rearDoorY, L.medRearZ - 0.02 * S], {
            role: 'rear_door_hinge', axes: ['y'], limitsDeg: { y: side === 'l' ? [-110, 0] : [0, 110] }
        }));
        const openAngle = (side === 'l' ? -1 : 1) * openAmount * 1.45;
        const rHost = makeOffsetGroup(rPivot, `rear_door_${side}_offset`, { rot: [0, openAngle, 0] });
        const dSlab = makeMesh(`rear_door_${side}_panel`, bakeConvexEdgeHighlight(makeRoundedBox(rearDoorW - 0.014 * S, rearDoorH, 0.058 * S, 0.014 * S, 2, 2.5)), matBody);
        dSlab.position.set(-sgn * rearDoorW * 0.5, 0, 0);
        const dStripe = makeMesh(`rear_door_${side}_stripe`, makeRoundedBox(rearDoorW - 0.04 * S, 0.10 * S, 0.02 * S, 0.005 * S, 1, 2.6), matStripe);
        dStripe.position.set(-sgn * rearDoorW * 0.5, -0.24 * S, -0.028 * S);
        const dWin = makeMesh(`rear_door_${side}_glass`, makeRoundedBox(0.36 * S, 0.28 * S, 0.024 * S, 0.008 * S, 1, 2.6), matGlass, false);
        dWin.position.set(-sgn * rearDoorW * 0.5, 0.19 * S, -0.024 * S);
        const dHandle = makeMesh(`rear_door_${side}_handle`, makeRoundedBox(0.04 * S, 0.14 * S, 0.036 * S, 0.008 * S, 1, 2.5), matTrim);
        dHandle.position.set(-sgn * (rearDoorW - 0.09 * S), -0.04 * S, -0.036 * S);
        rHost.add(dSlab, dStripe, dWin, dHandle);
    }

    const rearBumper = makeMesh('rear_step_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.98, 0.14 * S, 0.22 * S, 0.018 * S, 2, 2.5)), matTrim);
    rearBumper.position.set(0, L.groundClearance + 0.08 * S, -L.length * 0.5 - 0.04 * S);
    const stepTread = makeMesh('rear_step_tread', makeRoundedBox(1.12 * S, 0.026 * S, 0.15 * S, 0.006 * S, 1, 2.6), matSteel);
    stepTread.position.set(0, L.groundClearance + 0.155 * S, -L.length * 0.5 - 0.05 * S);
    chassisPivot.add(rearBumper, stepTread);

    const exhaustGeo = makeLatheProfile([[0, 0], [0.038 * S, 0], [0.044 * S, 0.02 * S], [0.044 * S, 0.18 * S], [0.034 * S, 0.18 * S], [0, 0.16 * S]], 10);
    exhaustGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const pipe = makeMesh(`exhaust_tip_${sgn > 0 ? 'l' : 'r'}`, exhaustGeo, matChrome);
        pipe.position.set(sgn * 0.58 * S, L.groundClearance + 0.04 * S, -L.length * 0.5 - 0.06 * S);
        chassisPivot.add(pipe);
    }
    exhaustGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.16 * S, 0.08 * S, 0.022 * S, 0.036 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.66 * S, L.groundClearance + 0.38 * S, L.length * 0.5 - 0.012 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.25 * S, 0.095 * S, 0.024 * S, 0.008 * S, 1, 2.8), matHeadlight, false);
        hlLens.position.set(sgn * 0.66 * S, L.groundClearance + 0.38 * S, L.length * 0.5 + 0.016 * S);
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.16 * S, 0.30 * S, 0.07 * S, 0.018 * S, 0.03 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.80 * S, L.medBaseY + 0.24 * S, L.medRearZ - 0.008 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.10 * S, 0.23 * S, 0.024 * S, 0.006 * S, 1, 2.8), matTailLight, false);
        tlLens.position.set(sgn * 0.80 * S, L.medBaseY + 0.24 * S, L.medRearZ - 0.032 * S);
        chassisPivot.add(hlBezel, hlLens, tlBezel, tlLens);
    }

    const barBase = makeMesh('cab_lightbar_base', bakeConvexEdgeHighlight(makeRoundedBox(1.12 * S, 0.05 * S, 0.22 * S, 0.014 * S, 2, 2.5)), matTrim);
    barBase.position.set(0, L.cabRoofY + 0.04 * S, L.doorFrontZ - 0.54 * S);
    const barCenter = makeMesh('cab_lightbar_center', makeRoundedBox(0.32 * S, 0.08 * S, 0.18 * S, 0.014 * S, 1, 2.6), matHeadlight, false);
    barCenter.position.set(0, L.cabRoofY + 0.09 * S, L.doorFrontZ - 0.54 * S);
    chassisPivot.add(barBase, barCenter);
    for (const sgn of [-1, 1]) {
        const pod = makeMesh(`cab_lightbar_pod_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.34 * S, 0.09 * S, 0.19 * S, 0.022 * S, 2, 2.5), matBeacon, false);
        pod.position.set(sgn * 0.36 * S, L.cabRoofY + 0.092 * S, L.doorFrontZ - 0.54 * S);
        chassisPivot.add(pod);
    }

    const hvacUnit = makeMesh('roof_hvac_unit', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.14 * S, 0.44 * S, 0.024 * S, 2, 2.5)), matTrim);
    hvacUnit.position.set(0.32 * S, L.boxRoofY + 0.10 * S, L.medRearZ + 0.44 * S);
    chassisPivot.add(hvacUnit);

    const antBase = makeMesh('comms_antenna_base', makeLatheProfile([[0, 0], [0.042 * S, 0], [0.036 * S, 0.06 * S], [0.024 * S, 0.08 * S], [0, 0.08 * S]], 8), matTrim);
    antBase.position.set(L.medHalfW - 0.12 * S, L.boxRoofY + 0.03 * S, L.medRearZ + 0.18 * S);
    const antWhip = makeMesh('comms_antenna_whip', makeTaperedTube([
        [L.medHalfW - 0.12 * S, L.boxRoofY + 0.08 * S, L.medRearZ + 0.18 * S],
        [L.medHalfW - 0.14 * S, L.boxRoofY + 0.52 * S, L.medRearZ + 0.08 * S],
        [L.medHalfW - 0.18 * S, L.boxRoofY + 0.92 * S, L.medRearZ - 0.06 * S]
    ], [0.012 * S, 0.008 * S, 0.004 * S], 10, 6), matTrim);
    chassisPivot.add(antBase, antWhip);

    if (hasMedRadar) {
        const pedGeo = makeLatheProfile([[0, 0], [0.16 * S, 0], [0.14 * S, 0.10 * S], [0.10 * S, 0.16 * S], [0, 0.16 * S]], 12);
        const radarPed = makeMesh('med_radar_pedestal', pedGeo, matTrim);
        radarPed.position.set(-0.40 * S, L.boxRoofY + 0.04 * S, L.medRearZ + 0.44 * S);
        chassisPivot.add(radarPed);
        pedGeo.dispose();

        const radarPivot = markNamedPart(mountPivotAtLocal('radar_pivot', chassisPivot, [-0.40 * S, L.boxRoofY + 0.18 * S, L.medRearZ + 0.44 * S], {
            role: 'radar_spinner', axes: ['y'], limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 16, spinAxis: 'y' }
        }));
        const rHead = makeMesh('med_radar_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.14 * S, 0.18 * S, 0.02 * S, 2, 2.5)), matSteel);
        rHead.position.set(0, 0.06 * S, 0);
        const rDish = makeMesh('med_radar_dish', makeCurvedPatch(0.42 * S, 0.24 * S, 0.028 * S, 0.85, 0.45, { oval: 0.75 }), matBody);
        rDish.position.set(0, 0.14 * S, 0.11 * S);
        rDish.rotation.x = -0.22;
        const rFeed = makeMesh('med_radar_feed', makeRoundedBox(0.05 * S, 0.05 * S, 0.14 * S, 0.01 * S, 1, 2.6), matTrim);
        rFeed.position.set(0, 0.15 * S, 0.17 * S);
        const rTip = makeMesh('med_radar_tip', makeRoundedBox(0.055 * S, 0.055 * S, 0.04 * S, 0.012 * S, 1, 2.6), matScanCore, false);
        rTip.position.set(0, 0.15 * S, 0.24 * S);
        radarPivot.add(rHead, rDish, rFeed, rTip);

        const pannier = makeMesh('side_med_pannier', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.36 * S, 0.52 * S, 0.022 * S, 2, 2.5)), matTrim);
        pannier.position.set(-L.medHalfW - 0.06 * S, L.medBaseY + 0.44 * S, L.medRearZ + 0.42 * S);
        const pannierStripe = makeMesh('side_med_pannier_latch', makeRoundedBox(0.025 * S, 0.08 * S, 0.36 * S, 0.006 * S, 1, 2.6), matStripe);
        pannierStripe.position.set(-L.medHalfW - 0.135 * S, L.medBaseY + 0.52 * S, L.medRearZ + 0.42 * S);
        chassisPivot.add(pannier, pannierStripe);

        for (const sgn of [-1, 1]) {
            const flood = makeMesh(`rear_floodlight_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.18 * S, 0.07 * S, 0.08 * S, 0.012 * S, 1, 2.5), matHeadlight, false);
            flood.position.set(sgn * 0.58 * S, L.boxRoofY - 0.04 * S, L.medRearZ - 0.04 * S);
            chassisPivot.add(flood);
        }
    }

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.058 * S, 0.042 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.05 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.014 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-30, 30] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6 }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.38 * S, L.groundClearance + 0.38 * S, L.doorFrontZ - 0.52 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('roof_mount', chassisPivot, [0, L.boxRoofY + 0.07 * S, L.medCenterZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('rear_cargo', chassisPivot, [0, L.medBaseY + 0.14 * S, L.medRearZ + 0.24 * S], [0, Math.PI, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(chassisPivot, { name: 'col_van_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_med_module', type: 'box', parentNode: chassisPivot,
        center: [0, L.medBaseY + L.medBoxH * 0.5, L.medCenterZ],
        halfExtents: [L.medHalfW, L.medBoxH * 0.5, L.medLen * 0.5],
        layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: { wheelRadius: Number(L.rWheel.toFixed(4)), wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4)) }
    });
}