// Asset: railway_monorail_car | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Aerodynamic straddle-beam monorail transit car with bogies, sliding plug doors, full cabin interior, 512px LED signage, and rooftop HVAC.
// Hierarchy: anim_root -> chassis_pivot -> (bogie_f/r_pivot -> wheel_*_pivot, door_l/r_fwd/aft_pivot [prismatic_slide])

export const meta = {
    id: 'railway_monorail_car',
    name: 'Railway Monorail Car',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'passenger_transit'],
    sceneTags: ['vehicle', 'monorail', 'train', 'transit', 'railway', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'metro_azure', options: ['metro_azure', 'express_crimson', 'eco_emerald'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        carLength: { type: 'number', group: 'proportion', default: 6.0, min: 5.2, max: 6.8, step: 0.4 },
        hasRoofHvac: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Metro Azure',
            values: { colorway: 'metro_azure', accentColor: '', carLength: 6.0, hasRoofHvac: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Shuttle',
            values: { colorway: 'eco_emerald', accentColor: '', carLength: 5.2, hasRoofHvac: false, openAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Express Boarding',
            values: { colorway: 'express_crimson', accentColor: '', carLength: 6.8, hasRoofHvac: true, openAmount: 1.0, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Commuter',
            values: { colorway: 'metro_azure', accentColor: '#00E5FF', carLength: 6.0, hasRoofHvac: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Low-Profile Express',
            values: { colorway: 'express_crimson', accentColor: '#FF9E2C', carLength: 6.4, hasRoofHvac: false, openAmount: 0.75, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['monorail_elevated_track', 'monorail_station_platform', 'metro_ticket_kiosk', 'commuter_vinyl_character'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeWheelWellChassis, buildVehicleWheel,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['metro_azure', 'express_crimson', 'eco_emerald'], 'metro_azure');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const carLength = clamp(options.carLength, 5.2, 6.8, 6.0);
    const hasRoofHvac = options.hasRoofHvac !== undefined ? Boolean(options.hasRoofHvac) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, carLength, hasRoofHvac, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        metro_azure: { body: '#EEF5FB', stripe: '#2F6FD6', trim: '#2A313C', roof: '#D5DEE8', seat: '#365E9D', rim: '#C2CDD8', caliper: '#2F6FD6', led: '#00E5FF', code: 'M1' },
        express_crimson: { body: '#F6F4EF', stripe: '#C93B4B', trim: '#262930', roof: '#D6D9DF', seat: '#9A3442', rim: '#D4A24C', caliper: '#C93B4B', led: '#FF9E2C', code: 'E2' },
        eco_emerald: { body: '#EFF6F2', stripe: '#3B8C5A', trim: '#25312C', roof: '#CFDCD4', seat: '#2E6F40', rim: '#B8C4D0', caliper: '#3B8C5A', led: '#00E5FF', code: 'G3' }
    };
    const pal = PALETTES[colorway] || PALETTES.metro_azure;
    const ledHex = resolveHex(accentColor, pal.led);
    const stripeHex = resolveHex(accentColor, pal.stripe);

    const bodyLen = carLength * S;
    const halfLen = bodyLen * 0.5;
    const L = strictLayout({
        S,
        length: bodyLen,
        halfLen,
        width: 2.16 * S,
        halfW: 1.08 * S,
        groundClearance: 0.28 * S,
        floorY: 0.72 * S,
        beltlineY: 1.24 * S,
        windowTopY: 2.02 * S,
        roofY: 2.26 * S,
        rWheel: 0.36 * S,
        tireW: 0.26 * S,
        rGuide: 0.14 * S,
        trackHalfW: 0.74 * S,
        frontAxleZ: halfLen - 1.22 * S,
        rearAxleZ: -halfLen + 1.12 * S,
        noseStartZ: halfLen - 0.86 * S,
        rearWallZ: -halfLen + 0.16 * S,
        doorCenterZ: -0.06 * S,
        doorLeafW: 0.56 * S,
        doorSlideMax: 0.48 * S,
        doorTopY: 2.08 * S,
        cabBulkheadZ: halfLen - 1.38 * S,
        hasRoofHvac: hasRoofHvac ? 1 : 0
    });

    const matBody = makeMat('mat_mono_body', 'primary_surface', {
        color: pal.body, roughness: 0.22, metalness: 0.16, hdrClearcoat: 0.82, weathering: roleProfile.weatheringPreset
    });
    const matStripe = makeMat('mat_mono_stripe', 'primary_surface', {
        color: stripeHex, roughness: 0.32, metalness: 0.14, hdrClearcoat: 0.65
    });
    const matRoof = makeMat('mat_mono_roof', 'secondary_trim', {
        color: pal.roof, roughness: 0.58, metalness: 0.10, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_mono_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.76, metalness: 0.06, microKind: 'carbon_weave'
    });
    const matRubber = makeMat('mat_mono_rubber', 'secondary_trim', {
        color: '#23272E', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matTire = makeMat('mat_mono_tire', 'secondary_trim', {
        color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_mono_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_mono_rotor', 'metal_hardware', {
        color: '#6C7582', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_mono_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.28, metalness: 0.22, aoAxis: 'radial_x'
    });
    const matSteel = makeMat('mat_mono_steel', 'metal_hardware', {
        color: '#C8D2DC', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matSeat = makeMat('mat_mono_seat', 'cloth_accent', {
        color: pal.seat, roughness: 0.82, metalness: 0.02, microKind: 'cloth'
    });
    const matFloor = makeMat('mat_mono_floor', 'secondary_trim', {
        color: '#49505C', roughness: 0.84, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_mono_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.16, transparent: true, opacity: 0.48, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_mono_headlight', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.10, metalness: 0.06,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.32, nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matLedAccent = makeMat('mat_mono_led_accent', 'emissive_core', {
        color: ledHex, roughness: 0.12, metalness: 0.05,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.28, nightEmissive: ledHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matTaillight = makeMat('mat_mono_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.26,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.26, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matCabinLight = makeMat('mat_mono_cabin_light', 'emissive_core', {
        color: '#FFF4DC', roughness: 0.16, metalness: 0.04,
        emissive: '#FFF4DC', emissiveIntensity: nightMode ? 1.05 : 0.16,
        dayEmissive: '#FFF4DC', dayEmissiveIntensity: 0.16, nightEmissive: '#FFF4DC', nightEmissiveIntensity: 1.05, nightUseAccent: false
    });

    const matDestDecal = makeCanvasDecal('decal_dest_sign', (ctx, w, h) => {
        ctx.fillStyle = '#11161E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#2B3544';
        ctx.lineWidth = 6;
        ctx.strokeRect(4, 4, w - 8, h - 8);
        ctx.fillStyle = stripeHex;
        ctx.fillRect(18, 22, 92, h - 44);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.code, 64, h * 0.52, 82);
        ctx.fillStyle = ledHex;
        ctx.font = 'bold 42px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('CENTRAL EXPRESS', 128, h * 0.52, w - 146);
    }, {
        width: 512, height: 128, transparent: false, roughness: 0.18, metalness: 0.08,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.15 : 0.24,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.24, nightEmissive: ledHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matSideLivery = makeCanvasDecal('decal_side_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = stripeHex;
        ctx.fillRect(10, 46, w - 20, 32);
        ctx.beginPath();
        ctx.moveTo(36, 20);
        ctx.lineTo(106, 20);
        ctx.lineTo(84, 104);
        ctx.lineTo(14, 104);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.code, 60, 64, 62);
        ctx.fillStyle = '#1F2630';
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'right';
        ctx.fillText('MONORAIL 01', w - 28, 34, 240);
    }, { width: 512, height: 128, transparent: true, alphaTest: 0.25, roughness: 0.30, metalness: 0.10 });

    const matCabHud = makeCanvasDecal('decal_cab_hud', (ctx, w, h) => {
        ctx.fillStyle = '#0E1520';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = ledHex;
        ctx.lineWidth = 5;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = ledHex;
        ctx.font = 'bold 44px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('82 KM/H', 26, 72, 210);
        ctx.fillStyle = '#7CE8FF';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('AUTO PILOT ON', 26, 130, 220);
        for (let i = 0; i < 6; i++) {
            ctx.fillStyle = i < 4 ? '#34D399' : '#263445';
            ctx.fillRect(280 + i * 32, 46, 22, 92);
        }
    }, {
        width: 512, height: 192, transparent: false, roughness: 0.16, metalness: 0.06,
        emissive: ledHex, emissiveIntensity: nightMode ? 0.95 : 0.25,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.25, nightEmissive: ledHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.metro_azure;
        const lx = rHex(applied.accentColor, p.led);
        const sx = rHex(applied.accentColor, p.stripe);
        if (matByName.mat_mono_body) matByName.mat_mono_body.color.set(p.body);
        if (matByName.mat_mono_stripe) matByName.mat_mono_stripe.color.set(sx);
        if (matByName.mat_mono_roof) matByName.mat_mono_roof.color.set(p.roof);
        if (matByName.mat_mono_trim) matByName.mat_mono_trim.color.set(p.trim);
        if (matByName.mat_mono_seat) matByName.mat_mono_seat.color.set(p.seat);
        if (matByName.mat_mono_rim) matByName.mat_mono_rim.color.set(p.rim);
        if (matByName.mat_mono_caliper) matByName.mat_mono_caliper.color.set(p.caliper);
        if (matByName.mat_mono_led_accent) {
            matByName.mat_mono_led_accent.color.set(lx);
            setDayEmissive(matByName.mat_mono_led_accent, lx, 0.28);
            setNightEmissive(matByName.mat_mono_led_accent, lx, 1.45);
        }
        if (matByName.decal_dest_sign) {
            setDayEmissive(matByName.decal_dest_sign, lx, 0.24);
            setNightEmissive(matByName.decal_dest_sign, lx, 1.15);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-5, 5] }
    }));

    // Lower straddle-beam underframe with wheel-arch cutouts
    const lowerChassisGeo = makeWheelWellChassis({
        length: L.length - 0.56 * S,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.08 * S,
        trunkSlopeDrop: 0.02 * S,
        hoodLength: 0.64 * S,
        trunkLength: 0.34 * S,
        doorCutout: { zRear: L.doorCenterZ - L.doorLeafW, zFront: L.doorCenterZ + L.doorLeafW, botY: L.floorY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.055 * S, tireWidth: L.tireW }
        ]
    });
    const lowerChassis = markNamedPart(makeMesh('monorail_lower_chassis', lowerChassisGeo, matBody));
    lowerChassis.position.set(0, 0, -0.18 * S);
    chassisPivot.add(lowerChassis);
    lowerChassisGeo.dispose();

    // Central underframe straddle-beam guide skirts & battery bays
    const skirtMidW = 0.26 * S;
    const skirtMidLen = (L.frontAxleZ - L.rearAxleZ) - L.rWheel * 2.55;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const skirt = makeMesh(`underframe_skirt_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(skirtMidW, 0.42 * S, skirtMidLen, 0.03 * S, 2, 2.4)), matTrim);
        skirt.position.set(sgn * (L.halfW - skirtMidW * 0.52), L.groundClearance + 0.24 * S, (L.frontAxleZ + L.rearAxleZ) * 0.5);
        chassisPivot.add(skirt);

        const accentRail = makeMesh(`beltline_stripe_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.12 * S, L.length * 0.72, 0.01 * S, 2, 2.6)), matStripe);
        accentRail.position.set(sgn * (L.halfW + 0.008 * S), L.beltlineY - 0.14 * S, -0.18 * S);
        chassisPivot.add(accentRail);

        mountSurfaceDecal(`livery_decal_${tag}`, lowerChassis, matSideLivery, [1.55 * S, 0.38 * S], {
            face: sgn > 0 ? '+x' : '-x',
            surfaceOffset: 0.006 * S,
            offsetUV: [sgn > 0 ? 1.15 * S : -1.15 * S, -0.02 * S],
            parent: chassisPivot
        });
    }

    // Streamlined aerodynamic front nose cone (lofted +Z)
    const nosePts = [
        [0, L.floorY + 0.34 * S, L.noseStartZ - 0.06 * S],
        [0, L.floorY + 0.26 * S, L.noseStartZ + 0.36 * S],
        [0, L.floorY + 0.14 * S, L.halfLen - 0.06 * S],
        [0, L.floorY + 0.04 * S, L.halfLen + 0.16 * S]
    ];
    const noseStations = [
        { t: 0.0, profile: 'rect', scaleX: L.halfW * 0.99, scaleY: 0.48 * S },
        { t: 0.45, profile: 'rect', scaleX: L.halfW * 0.92, scaleY: 0.41 * S },
        { t: 0.82, profile: 'd_trim', scaleX: L.halfW * 0.74, scaleY: 0.30 * S },
        { t: 1.0, profile: 'circle', scaleX: L.halfW * 0.42, scaleY: 0.18 * S }
    ];
    const noseGeo = makeLoftSurface(nosePts, noseStations, {
        tubularSeg: 12, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    chassisPivot.add(markNamedPart(makeMesh('front_aero_nose', noseGeo, matBody)));
    noseGeo.dispose();

    const frontBumper = makeMesh('front_bumper', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.86, 0.18 * S, 0.32 * S, 0.045 * S, 2, 2.4)), matTrim);
    frontBumper.position.set(0, L.groundClearance + 0.26 * S, L.halfLen - 0.04 * S);
    const frontIntake = makeMesh('front_lower_grille', makeRecessedPanel(L.width * 0.50, 0.16 * S, 0.08 * S, 0.022 * S, 0.042 * S, 0.008 * S), matTrim);
    frontIntake.position.set(0, L.groundClearance + 0.48 * S, L.halfLen + 0.08 * S);
    const frontCouplerHatch = makeMesh('front_coupler_hatch', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.22 * S, 0.10 * S, 0.022 * S, 2, 2.5)), matStripe);
    frontCouplerHatch.position.set(0, L.groundClearance + 0.28 * S, L.halfLen + 0.10 * S);
    chassisPivot.add(frontBumper, frontIntake, frontCouplerHatch);

    // Panoramic raked front windshield + A-pillars + LED destination forehead
    const wsMesh = markNamedPart(makeMesh('front_windshield_glass', makeRoundedBox(L.width * 0.82, 0.78 * S, 0.05 * S, 0.02 * S, 2, 2.6), matGlass, false));
    wsMesh.position.set(0, L.beltlineY + 0.38 * S, L.noseStartZ + 0.34 * S);
    wsMesh.rotation.x = -0.34;
    chassisPivot.add(wsMesh);

    const destBox = markNamedPart(makeMesh('front_dest_bezel', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.72, 0.22 * S, 0.20 * S, 0.025 * S, 2, 2.5)), matTrim));
    destBox.position.set(0, L.windowTopY + 0.06 * S, L.noseStartZ + 0.10 * S);
    destBox.rotation.x = -0.18;
    chassisPivot.add(destBox);

    mountSurfaceDecal('front_dest_led', destBox, matDestDecal, [L.width * 0.64, 0.16 * S], {
        face: '+z', surfaceOffset: 0.005 * S, parent: destBox
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `front_a_pillar_${tag}`,
            [sgn * (L.halfW - 0.10 * S), L.beltlineY - 0.04 * S, L.noseStartZ + 0.44 * S],
            [sgn * (L.halfW - 0.16 * S), L.roofY - 0.04 * S, L.noseStartZ - 0.04 * S],
            0.062 * S,
            matTrim,
            { embed: 0.03 * S, parent: chassisPivot }
        );
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.36 * S, 0.15 * S, 0.08 * S, 0.022 * S, 0.036 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.60 * S, L.floorY + 0.22 * S, L.halfLen + 0.02 * S);
        hlBezel.rotation.y = sgn * 0.22;
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.28 * S, 0.082 * S, 0.028 * S, 0.01 * S, 1, 2.6), matHeadlight, false);
        hlLens.position.set(sgn * 0.61 * S, L.floorY + 0.22 * S, L.halfLen + 0.055 * S);
        hlLens.rotation.y = sgn * 0.22;
        const drlStrip = makeMesh(`front_drl_${tag}`, makeRoundedBox(0.30 * S, 0.028 * S, 0.024 * S, 0.006 * S, 1, 2.6), matLedAccent, false);
        drlStrip.position.set(sgn * 0.60 * S, L.floorY + 0.31 * S, L.halfLen + 0.04 * S);
        drlStrip.rotation.y = sgn * 0.22;
        chassisPivot.add(hlBezel, hlLens, drlStrip);
    }

    // Asymmetric hero details: single panoramic windshield wiper + driver-side camera pod
    const wiperBase = makeMesh('wiper_pivot_hub', makeRoundedBox(0.08 * S, 0.06 * S, 0.06 * S, 0.015 * S, 1, 2.5), matTrim);
    wiperBase.position.set(0.32 * S, L.beltlineY + 0.04 * S, L.noseStartZ + 0.48 * S);
    const wiperArm = makeStrutBetween(
        'wiper_arm',
        [0.32 * S, L.beltlineY + 0.04 * S, L.noseStartZ + 0.49 * S],
        [-0.14 * S, L.beltlineY + 0.42 * S, L.noseStartZ + 0.36 * S],
        0.014 * S,
        matSteel,
        { parent: chassisPivot }
    );
    const camArm = makeStrutBetween(
        'side_cam_arm_l',
        [L.halfW - 0.06 * S, L.beltlineY + 0.54 * S, L.noseStartZ + 0.14 * S],
        [L.halfW + 0.16 * S, L.beltlineY + 0.58 * S, L.noseStartZ + 0.20 * S],
        0.020 * S,
        matTrim,
        { parent: chassisPivot }
    );
    const camPod = makeMesh('side_cam_pod_l', bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.12 * S, 0.14 * S, 0.022 * S, 2, 2.4)), matBody);
    camPod.position.set(L.halfW + 0.17 * S, L.beltlineY + 0.58 * S, L.noseStartZ + 0.20 * S);
    chassisPivot.add(wiperBase, wiperArm, camArm, camPod);

    // Side structural walls, window piers, cant rails & panoramic passenger windows
    const pillarZList = [
        L.noseStartZ - 0.10 * S,
        L.doorCenterZ + L.doorLeafW + 0.06 * S,
        L.doorCenterZ - L.doorLeafW - 0.06 * S,
        L.rearWallZ + 0.08 * S
    ];
    const wallSpanZ = L.noseStartZ - L.rearWallZ;
    const wallCenterZ = (L.noseStartZ + L.rearWallZ) * 0.5;
    const winH = L.windowTopY - L.beltlineY;
    const winMidY = (L.windowTopY + L.beltlineY) * 0.5;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wallX = sgn * (L.halfW - 0.06 * S);

        // Upper cant rail above windows & doors
        const cantRail = makeMesh(`cant_rail_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.24 * S, wallSpanZ + 0.16 * S, 0.025 * S, 2, 2.4)), matBody);
        cantRail.position.set(sgn * (L.halfW - 0.08 * S), L.windowTopY + 0.11 * S, wallCenterZ);
        chassisPivot.add(cantRail);

        // Door header LED status strip
        const doorLed = makeMesh(`door_status_led_${tag}`, makeRoundedBox(0.025 * S, 0.032 * S, L.doorLeafW * 1.85, 0.008 * S, 1, 2.6), matLedAccent, false);
        doorLed.position.set(sgn * (L.halfW + 0.004 * S), L.doorTopY + 0.04 * S, L.doorCenterZ);
        chassisPivot.add(doorLed);

        // Structural window mullions
        pillarZList.forEach((pz, idx) => {
            const pW = idx === 0 || idx === 3 ? 0.18 * S : 0.14 * S;
            const pier = makeMesh(`side_pillar_${tag}_${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, winH + 0.08 * S, pW, 0.018 * S, 2, 2.5)), matTrim);
            pier.position.set(wallX, winMidY, pz);
            chassisPivot.add(pier);
        });

        // Forward and aft panoramic side window bays (2 bays per side flanking central sliding door)
        const bays = [
            { name: 'fwd', z0: L.doorCenterZ + L.doorLeafW + 0.13 * S, z1: L.noseStartZ - 0.19 * S },
            { name: 'aft', z0: L.rearWallZ + 0.17 * S, z1: L.doorCenterZ - L.doorLeafW - 0.13 * S }
        ];
        for (const bay of bays) {
            const bayLen = Math.max(0.35 * S, bay.z1 - bay.z0);
            const bayZ = (bay.z0 + bay.z1) * 0.5;
            const winGlass = makeMesh(`side_window_${tag}_${bay.name}`, makeRoundedBox(0.032 * S, winH - 0.04 * S, bayLen, 0.012 * S, 1, 2.6), matGlass, false);
            winGlass.position.set(sgn * (L.halfW - 0.045 * S), winMidY, bayZ);
            const midMullion = makeMesh(`window_mullion_${tag}_${bay.name}`, makeRoundedBox(0.055 * S, winH, 0.048 * S, 0.008 * S, 1, 2.6), matTrim);
            midMullion.position.set(sgn * (L.halfW - 0.048 * S), winMidY, bayZ);
            chassisPivot.add(winGlass, midMullion);
        }
    }

    // Articulated double-leaf sliding plug doors (4 prismatic_slide pivots)
    const doorH = L.doorTopY - L.floorY;
    const doorMidY = (L.doorTopY + L.floorY) * 0.5;
    for (const sgn of [-1, 1]) {
        const sTag = sgn > 0 ? 'l' : 'r';
        for (const [dTag, dirZ] of [['fwd', 1], ['aft', -1]]) {
            const restZ = L.doorCenterZ + dirZ * (L.doorLeafW * 0.5 + 0.006 * S);
            const slideOffset = dirZ * L.doorSlideMax * openAmount;
            const plugOutX = sgn * (0.048 * S * Math.min(1, openAmount * 2.5));
            const doorPivot = markNamedPart(mountPivotAtLocal(`door_${sTag}_${dTag}_pivot`, chassisPivot, [sgn * (L.halfW - 0.03 * S), doorMidY, restZ], {
                role: 'door_slide',
                kind: 'prismatic_slide',
                axes: ['z'],
                limitsMeters: { z: dirZ > 0 ? [0, L.doorSlideMax] : [-L.doorSlideMax, 0] },
                defaultOpenRatio: openAmount
            }));
            const doorHost = makeOffsetGroup(doorPivot, `door_${sTag}_${dTag}_offset`, { rot: [0, 0, 0], pos: [plugOutX, 0, slideOffset] });

            const lowerLeafH = (L.beltlineY - L.floorY);
            const lowerLeaf = makeMesh(`door_lower_${sTag}_${dTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, lowerLeafH, L.doorLeafW - 0.016 * S, 0.014 * S, 2, 2.5)), matBody);
            lowerLeaf.position.set(0, -doorH * 0.5 + lowerLeafH * 0.5, 0);

            const doorStripe = makeMesh(`door_stripe_${sTag}_${dTag}`, makeRoundedBox(0.022 * S, 0.12 * S, L.doorLeafW - 0.03 * S, 0.006 * S, 1, 2.6), matStripe);
            doorStripe.position.set(sgn * 0.032 * S, -doorH * 0.5 + lowerLeafH - 0.14 * S, 0);

            const frameThick = 0.065 * S;
            const upperH = doorH - lowerLeafH;
            const topBar = makeMesh(`door_top_${sTag}_${dTag}`, makeRoundedBox(0.068 * S, 0.075 * S, L.doorLeafW - 0.016 * S, 0.012 * S, 1, 2.6), matTrim);
            topBar.position.set(0, doorH * 0.5 - 0.038 * S, 0);
            const stileA = makeMesh(`door_stile_a_${sTag}_${dTag}`, makeRoundedBox(0.068 * S, upperH, frameThick, 0.012 * S, 1, 2.6), matTrim);
            stileA.position.set(0, doorH * 0.5 - upperH * 0.5, (L.doorLeafW - frameThick) * 0.5 - 0.008 * S);
            const stileB = makeMesh(`door_stile_b_${sTag}_${dTag}`, makeRoundedBox(0.068 * S, upperH, frameThick, 0.012 * S, 1, 2.6), matTrim);
            stileB.position.set(0, doorH * 0.5 - upperH * 0.5, -(L.doorLeafW - frameThick) * 0.5 + 0.008 * S);
            const doorGlass = makeMesh(`door_glass_${sTag}_${dTag}`, makeRoundedBox(0.024 * S, upperH - 0.09 * S, L.doorLeafW - frameThick * 2.1, 0.008 * S, 1, 2.6), matGlass, false);
            doorGlass.position.set(0, doorH * 0.5 - upperH * 0.5 - 0.02 * S, 0);
            const doorGrip = makeMesh(`door_grip_${sTag}_${dTag}`, makeRoundedBox(0.024 * S, 0.24 * S, 0.032 * S, 0.008 * S, 1, 2.6), matSteel);
            doorGrip.position.set(sgn * 0.042 * S, -0.06 * S, -dirZ * (L.doorLeafW * 0.34));

            doorHost.add(lowerLeaf, doorStripe, topBar, stileA, stileB, doorGlass, doorGrip);
        }
    }

    // Sculpted roof crown + aerodynamic fairings
    const roofCrown = markNamedPart(makeMesh('monorail_roof_crown', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.90, 0.16 * S, wallSpanZ + 0.36 * S, 0.06 * S, 2, 2.4)), matRoof));
    roofCrown.position.set(0, L.roofY - 0.02 * S, wallCenterZ + 0.04 * S);
    const roofNoseCowl = makeMesh('roof_front_cowl', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.80, 0.14 * S, 0.56 * S, 0.05 * S, 2, 2.4)), matBody);
    roofNoseCowl.position.set(0, L.roofY - 0.06 * S, L.noseStartZ + 0.06 * S);
    roofNoseCowl.rotation.x = 0.20;
    chassisPivot.add(roofCrown, roofNoseCowl);

    // Optional rooftop HVAC pods & asymmetric communications fin (structure knob)
    let hvacGroup = null;
    if (hasRoofHvac) {
        hvacGroup = makeOffsetGroup(chassisPivot, 'roof_hvac_assembly', { rot: [0, 0, 0], pos: [0, 0, 0] });
        for (const [idx, hz] of [[-1.18 * S], [0.96 * S]].entries()) {
            const pod = markNamedPart(makeMesh(`roof_hvac_pod_${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(1.26 * S, 0.24 * S, 1.32 * S, 0.05 * S, 2, 2.4)), matRoof));
            pod.position.set(0, L.roofY + 0.14 * S, hz);
            const grilleTop = makeMesh(`roof_hvac_grille_${idx}`, makeRecessedPanel(0.96 * S, 0.05 * S, 0.88 * S, 0.05 * S, 0.03 * S, 0.01 * S, { upAxis: '+y' }), matTrim);
            grilleTop.position.set(0, L.roofY + 0.25 * S, hz);
            const fanHub = makeMesh(`roof_hvac_fan_${idx}`, makeLatheProfile([[0, 0], [0.22 * S, 0], [0.22 * S, 0.035 * S], [0, 0.045 * S]], 10), matSteel);
            fanHub.position.set(0, L.roofY + 0.24 * S, hz);
            hvacGroup.add(pod, grilleTop, fanHub);
        }
        const conduit = makeMesh('roof_power_conduit', makeRoundedBox(0.14 * S, 0.08 * S, 1.10 * S, 0.02 * S, 2, 2.5), matTrim);
        conduit.position.set(-0.34 * S, L.roofY + 0.09 * S, -0.10 * S);
        const commsFin = makeMesh('roof_comms_fin', bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.26 * S, 0.42 * S, 0.016 * S, 2, 2.5)), matStripe);
        commsFin.position.set(0.42 * S, L.roofY + 0.16 * S, L.noseStartZ - 0.36 * S);
        commsFin.rotation.x = -0.24;
        hvacGroup.add(conduit, commsFin);
    }

    // Rear bulkhead, accordion inter-car gangway bellows, magnetic coupler & tail lights (back_34 polish)
    const rearWall = markNamedPart(makeMesh('rear_bulkhead', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, L.roofY - L.floorY, 0.18 * S, 0.03 * S, 2, 2.4)), matBody));
    rearWall.position.set(0, (L.roofY + L.floorY) * 0.5, L.rearWallZ);
    chassisPivot.add(rearWall);

    for (let i = 0; i < 3; i++) {
        const ribScale = 1.0 - (i % 2) * 0.06;
        const rib = makeMesh(`rear_gangway_rib_${i}`, bakeConvexEdgeHighlight(makeRoundedBox(1.16 * S * ribScale, 1.38 * S * ribScale, 0.075 * S, 0.022 * S, 2, 2.5)), matRubber);
        rib.position.set(0, L.floorY + 0.76 * S, L.rearWallZ - 0.12 * S - i * 0.072 * S);
        chassisPivot.add(rib);
    }
    const gangwayDoor = makeMesh('rear_gangway_door', makeRecessedPanel(0.84 * S, 1.24 * S, 0.06 * S, 0.05 * S, 0.035 * S, 0.01 * S, { upAxis: '-z' }), matTrim);
    gangwayDoor.position.set(0, L.floorY + 0.76 * S, L.rearWallZ - 0.31 * S);
    const couplerGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.11 * S, 0.18 * S], [0.15 * S, 0.22 * S], [0.15 * S, 0.30 * S], [0, 0.30 * S]], 10);
    couplerGeo.rotateX(-Math.PI * 0.5);
    const rearCoupler = markNamedPart(makeMesh('rear_coupler', couplerGeo, matSteel));
    rearCoupler.position.set(0, L.groundClearance + 0.24 * S, L.rearWallZ - 0.08 * S);
    couplerGeo.dispose();
    chassisPivot.add(gangwayDoor, rearCoupler);

    // Rear tail lights + asymmetric maintenance ladder on +X rear corner
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.24 * S, 0.34 * S, 0.07 * S, 0.02 * S, 0.032 * S, 0.008 * S, { upAxis: '-z' }), matTrim);
        tlBezel.position.set(sgn * 0.80 * S, L.floorY + 0.32 * S, L.rearWallZ - 0.09 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.16 * S, 0.26 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTaillight, false);
        tlLens.position.set(sgn * 0.80 * S, L.floorY + 0.32 * S, L.rearWallZ - 0.125 * S);
        chassisPivot.add(tlBezel, tlLens);
    }
    for (const lx of [0.68 * S, 0.88 * S]) {
        makeStrutBetween(`rear_ladder_rail_${lx > 0.75 * S ? 'out' : 'in'}`, [lx, L.floorY + 0.58 * S, L.rearWallZ - 0.13 * S], [lx, L.roofY - 0.06 * S, L.rearWallZ - 0.13 * S], 0.016 * S, matSteel, { parent: chassisPivot });
    }
    for (let r = 0; r < 4; r++) {
        const ry = L.floorY + 0.72 * S + r * 0.24 * S;
        makeStrutBetween(`rear_ladder_rung_${r}`, [0.68 * S, ry, L.rearWallZ - 0.13 * S], [0.88 * S, ry, L.rearWallZ - 0.13 * S], 0.013 * S, matSteel, { parent: chassisPivot });
    }

    // Full passenger cabin & driver cab interior (visible through windows & open plug doors)
    const cabinFloor = makeMesh('cabin_floor_deck', makeRoundedBox(L.width - 0.18 * S, 0.07 * S, L.length - 0.72 * S, 0.015 * S, 1, 2.6), matFloor);
    cabinFloor.position.set(0, L.floorY + 0.02 * S, -0.14 * S);
    const cabPartition = makeMesh('cab_bulkhead_partition', makeRoundedBox(L.width - 0.26 * S, 0.86 * S, 0.06 * S, 0.015 * S, 1, 2.6), matTrim);
    cabPartition.position.set(0, L.floorY + 0.48 * S, L.cabBulkheadZ);
    const cabDash = markNamedPart(makeMesh('driver_console_desk', bakeConvexEdgeHighlight(makeRoundedBox(1.42 * S, 0.34 * S, 0.44 * S, 0.035 * S, 2, 2.5)), matTrim));
    cabDash.position.set(0, L.floorY + 0.44 * S, L.noseStartZ + 0.02 * S);
    const throttleLever = makeStrutBetween(
        'driver_throttle_lever',
        [-0.28 * S, L.floorY + 0.58 * S, L.noseStartZ - 0.08 * S],
        [-0.28 * S, L.floorY + 0.76 * S, L.noseStartZ - 0.02 * S],
        0.018 * S,
        matSteel,
        { parent: chassisPivot }
    );
    chassisPivot.add(cabinFloor, cabPartition, cabDash, throttleLever);

    mountSurfaceDecal('cab_hud_screen', cabDash, matCabHud, [0.54 * S, 0.20 * S], {
        face: '-z', surfaceOffset: 0.005 * S, offsetUV: [0, 0.04 * S], parent: cabDash
    });

    // Driver seat in front cab
    const driverSeatZ = L.cabBulkheadZ + 0.42 * S;
    const dSeatBase = makeMesh('driver_seat_cushion', makeRoundedBox(0.46 * S, 0.14 * S, 0.44 * S, 0.03 * S, 2, 2.4), matSeat);
    dSeatBase.position.set(0, L.floorY + 0.32 * S, driverSeatZ);
    const dSeatBack = makeMesh('driver_seat_back', makeRoundedBox(0.44 * S, 0.54 * S, 0.12 * S, 0.03 * S, 2, 2.4), matSeat);
    dSeatBack.position.set(0, L.floorY + 0.62 * S, driverSeatZ - 0.18 * S);
    const dSeatPed = makeMesh('driver_seat_pedestal', makeRoundedBox(0.18 * S, 0.28 * S, 0.18 * S, 0.02 * S, 1, 2.6), matTrim);
    dSeatPed.position.set(0, L.floorY + 0.16 * S, driverSeatZ);
    chassisPivot.add(dSeatBase, dSeatBack, dSeatPed);

    // Longitudinal passenger benches, grab poles & ceiling cove lights
    const benchZones = [
        { tag: 'fwd', z: (L.cabBulkheadZ - 0.14 * S + L.doorCenterZ + L.doorLeafW + 0.12 * S) * 0.5, len: Math.max(0.70 * S, (L.cabBulkheadZ - 0.22 * S) - (L.doorCenterZ + L.doorLeafW + 0.16 * S)) },
        { tag: 'aft', z: (L.doorCenterZ - L.doorLeafW - 0.12 * S + L.rearWallZ + 0.18 * S) * 0.5, len: Math.max(0.95 * S, (L.doorCenterZ - L.doorLeafW - 0.16 * S) - (L.rearWallZ + 0.22 * S)) }
    ];
    for (const sgn of [-1, 1]) {
        const sTag = sgn > 0 ? 'l' : 'r';
        for (const bz of benchZones) {
            const benchBase = makeMesh(`passenger_bench_${sTag}_${bz.tag}`, makeRoundedBox(0.42 * S, 0.36 * S, bz.len, 0.03 * S, 2, 2.4), matSeat);
            benchBase.position.set(sgn * (L.halfW - 0.32 * S), L.floorY + 0.24 * S, bz.z);
            const benchBack = makeMesh(`passenger_back_${sTag}_${bz.tag}`, makeRoundedBox(0.10 * S, 0.44 * S, bz.len, 0.025 * S, 2, 2.4), matSeat);
            benchBack.position.set(sgn * (L.halfW - 0.16 * S), L.floorY + 0.54 * S, bz.z);
            chassisPivot.add(benchBase, benchBack);
        }
        // Overhead grab rail & 2 vertical stanchion poles
        makeStrutBetween(`overhead_rail_${sTag}`, [sgn * 0.48 * S, L.windowTopY - 0.04 * S, L.rearWallZ + 0.32 * S], [sgn * 0.48 * S, L.windowTopY - 0.04 * S, L.cabBulkheadZ - 0.20 * S], 0.018 * S, matSteel, { parent: chassisPivot });
        for (const [pIdx, pz] of [[0, L.doorCenterZ + L.doorLeafW + 0.16 * S], [1, L.doorCenterZ - L.doorLeafW - 0.16 * S]]) {
            makeStrutBetween(`stanchion_pole_${sTag}_${pIdx}`, [sgn * 0.48 * S, L.floorY + 0.04 * S, pz], [sgn * 0.48 * S, L.windowTopY + 0.04 * S, pz], 0.020 * S, matSteel, { parent: chassisPivot });
        }
        // Localized ceiling light strip
        const coveLight = makeMesh(`cabin_light_strip_${sTag}`, makeRoundedBox(0.06 * S, 0.025 * S, L.length * 0.54, 0.008 * S, 1, 2.6), matCabinLight, false);
        coveLight.position.set(sgn * 0.34 * S, L.roofY - 0.12 * S, -0.22 * S);
        chassisPivot.add(coveLight);
    }

    // Articulated straddle-beam bogies (2 yaw bogies -> 4 rubber load wheels + 4 lateral guide wheels)
    const guideWheelGeo = makeLatheProfile([[0, -0.045 * S], [L.rGuide, -0.045 * S], [L.rGuide, 0.045 * S], [0, 0.045 * S]], 12);
    for (const [bTag, zPos] of [['f', L.frontAxleZ], ['r', L.rearAxleZ]]) {
        const bogiePivot = markNamedPart(mountPivotAtLocal(`bogie_${bTag}_pivot`, chassisPivot, [0, L.rWheel, zPos], {
            role: 'bogie_steer', axes: ['y'], limitsDeg: { y: [-14, 14] }
        }));
        const bogieFrame = makeMesh(`bogie_frame_${bTag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.trackHalfW * 2.08, 0.24 * S, 0.78 * S, 0.03 * S, 2, 2.4)), matTrim);
        bogieFrame.position.set(0, 0.14 * S, 0);
        bogiePivot.add(bogieFrame);
        makeStrutBetween(`bogie_axle_${bTag}`, [-L.trackHalfW, 0, 0], [L.trackHalfW, 0, 0], 0.055 * S, matSteel, { parent: bogiePivot });

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${bTag}${side}_pivot`, bogiePivot, [sgn * L.trackHalfW, 0, 0], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }));
            buildVehicleWheel(`wheel_${bTag}${side}`, wPivot, {
                scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 5
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

            // Horizontal lateral guide wheel gripping the straddle beam
            const guideMesh = makeMesh(`guide_roller_${bTag}${side}`, guideWheelGeo, matRubber);
            guideMesh.position.set(sgn * (L.trackHalfW - 0.24 * S), -0.14 * S, 0.34 * S * (bTag === 'f' ? 1 : -1));
            bogiePivot.add(guideMesh);
        }
    }
    guideWheelGeo.dispose();

    // Sockets: driver seat + 6 passenger seats (N <= 12 indexed family)
    addSocket('driver_seat', chassisPivot, [0, L.floorY + 0.38 * S, driverSeatZ], [0, 0, 0], { accepts: ['character_driver'] });
    const seatZOffsets = [benchZones[0].z, benchZones[1].z + 0.28 * S, benchZones[1].z - 0.28 * S];
    let pSeatIdx = 1;
    for (const sgn of [1, -1]) {
        for (const sz of seatZOffsets) {
            addSocket(`passenger_seat_${pSeatIdx}`, chassisPivot, [sgn * (L.halfW - 0.36 * S), L.floorY + 0.42 * S, sz], [0, sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5, 0], {
                accepts: ['character_rider']
            });
            pSeatIdx++;
        }
    }

    // Colliders
    addAutoCollider(chassisPivot, { name: 'col_monorail_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    if (hvacGroup) {
        addAutoCollider(hvacGroup, { name: 'col_monorail_hvac', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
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