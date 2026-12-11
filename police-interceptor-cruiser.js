// Asset: police_interceptor_cruiser | Pack: emergency_rescue | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16A_wheeled_aircraft) | Rig: wheeled_vehicle
// Wide-body patrol interceptor with PIT push bumper, dual-zone strobe bar, security partition cage, and 512px liveries.

export const meta = {
    id: 'police_interceptor_cruiser',
    name: 'Police Interceptor Cruiser',
    pack: 'emergency_rescue',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'emergency_siren'],
    sceneTags: ['vehicle', 'police', 'interceptor', 'cruiser', 'emergency', 'patrol', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'metro_panda', options: ['metro_panda', 'highway_navy', 'stealth_pursuit'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.04, min: 3.76, max: 4.32, step: 0.14 },
        tacticalKit: { type: 'select', group: 'structure', default: 'full_patrol', options: ['full_patrol', 'heavy_pit', 'slicktop'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Metro Patrol', values: { colorway: 'metro_panda', accentColor: '', chassisLength: 4.04, tacticalKit: 'full_patrol', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Slicktop', values: { colorway: 'highway_navy', accentColor: '', chassisLength: 3.76, tacticalKit: 'slicktop', openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy PIT Open', values: { colorway: 'metro_panda', accentColor: '', chassisLength: 4.32, tacticalKit: 'heavy_pit', openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Pursuit', values: { colorway: 'stealth_pursuit', accentColor: '#00E5FF', chassisLength: 4.04, tacticalKit: 'heavy_pit', openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Undercover Open', values: { colorway: 'stealth_pursuit', accentColor: '#FF9E2C', chassisLength: 4.18, tacticalKit: 'slicktop', openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['paramedic_rescue_ambulance', 'tactical_swat_apc', 'highway_traffic_barricade', 'metro_patrol_officer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['metro_panda', 'highway_navy', 'stealth_pursuit'], 'metro_panda');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.76, 4.32, 4.04);
    const tacticalKit = pick(options.tacticalKit, ['full_patrol', 'heavy_pit', 'slicktop'], 'full_patrol');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, tacticalKit, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        metro_panda: {
            body: '#1D222B', doorWhite: '#F2F6FA', trim: '#252B34', steel: '#343B46',
            rim: '#3A424E', caliper: '#E63946', blueStrobe: '#00A8FF', headLight: '#E6F7FF',
            badgeGold: '#D4A24C', stripeHex: '#1D222B', textHex: '#141922', roofText: '#141922'
        },
        highway_navy: {
            body: '#1B3358', doorWhite: '#EDF3FA', trim: '#222832', steel: '#363E4A',
            rim: '#B8C4D0', caliper: '#FF9E2C', blueStrobe: '#00B4FF', headLight: '#E8F6FF',
            badgeGold: '#E0B04B', stripeHex: '#1B3358', textHex: '#102340', roofText: '#102340'
        },
        stealth_pursuit: {
            body: '#282E38', doorWhite: '#323946', trim: '#191D24', steel: '#2C323C',
            rim: '#2A303A', caliper: '#00E5FF', blueStrobe: '#00E5FF', headLight: '#DFF8FF',
            badgeGold: '#8FA0B5', stripeHex: '#465062', textHex: '#C8D4E3', roofText: '#C8D4E3'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.metro_panda;
    const blueHex = resolveHex(accentColor, pal.blueStrobe);
    const hasRoofLightbar = tacticalKit !== 'slicktop';
    const hasPushBumper = tacticalKit !== 'slicktop';
    const isHeavyPit = tacticalKit === 'heavy_pit';

    const L = strictLayout({
        S,
        length: chassisLength * S,
        width: 1.94 * S,
        groundClearance: 0.21 * S,
        beltlineY: 0.88 * S,
        roofY: 1.60 * S,
        rWheel: 0.40 * S,
        tireW: 0.30 * S,
        frontAxleZ: chassisLength * 0.315 * S,
        rearAxleZ: -chassisLength * 0.315 * S,
        trackHalfW: 0.85 * S,
        doorFrontZ: 0.64 * S,
        doorRearZ: -0.26 * S,
        doorBotY: 0.35 * S,
        cabinHalfW: 1.94 * 0.45 * S,
        roofHalfW: 1.94 * 0.37 * S,
        frontTopZ: 0.22 * S,
        rearBotZ: -1.18 * S,
        rearTopZ: -0.84 * S,
        hasRoofLightbar,
        hasPushBumper,
        isHeavyPit
    });

    const paintRough = roleProfile?.roughnessLadder?.armorOrPaint ?? 0.20;
    const matBody = makeMat('mat_cruiser_body', 'primary_surface', {
        color: pal.body, roughness: paintRough, metalness: 0.16, hdrClearcoat: 0.86, hdrClearcoatRoughness: 0.08
    });
    const matDoorWhite = makeMat('mat_cruiser_door_white', 'primary_surface', {
        color: pal.doorWhite, roughness: paintRough + 0.02, metalness: 0.12, hdrClearcoat: 0.82, hdrClearcoatRoughness: 0.09
    });
    const matTrim = makeMat('mat_cruiser_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.05, microKind: 'carbon_weave'
    });
    const matSteel = makeMat('mat_cruiser_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84
    });
    const matChrome = makeMat('mat_cruiser_chrome', 'metal_hardware', {
        color: '#D6DFE8', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matTire = makeMat('mat_cruiser_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_cruiser_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_cruiser_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_cruiser_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.26, metalness: 0.20, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_cruiser_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.15, transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_cruiser_headlight', 'emissive_core', {
        color: pal.headLight, roughness: 0.12, metalness: 0.05,
        emissive: pal.headLight, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: pal.headLight, dayEmissiveIntensity: 0.28, nightEmissive: pal.headLight, nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matStrobeRed = makeMat('mat_cruiser_strobe_red', 'emissive_core', {
        color: '#FF2438', roughness: 0.12, metalness: 0.05,
        emissive: '#FF2438', emissiveIntensity: nightMode ? 1.85 : 0.42,
        dayEmissive: '#FF2438', dayEmissiveIntensity: 0.42, nightEmissive: '#FF2438', nightEmissiveIntensity: 1.85, nightUseAccent: false
    });
    const matStrobeBlue = makeMat('mat_cruiser_strobe_blue', 'emissive_core', {
        color: blueHex, roughness: 0.12, metalness: 0.05,
        emissive: blueHex, emissiveIntensity: nightMode ? 1.85 : 0.42,
        dayEmissive: blueHex, dayEmissiveIntensity: 0.42, nightEmissive: blueHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_cruiser_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.26,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.26, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matAmber = makeMat('mat_cruiser_amber', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.35 : 0.24,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.24, nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.35, nightUseAccent: false
    });

    const matDoorDecal = makeCanvasDecal('mat_cruiser_door_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripeHex;
        ctx.fillRect(14, h * 0.64, w - 28, h * 0.14);
        ctx.fillStyle = pal.badgeGold;
        ctx.fillRect(14, h * 0.60, w - 28, h * 0.035);
        ctx.fillRect(14, h * 0.785, w - 28, h * 0.03);
        const cx = 86;
        const cy = h * 0.34;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.fillStyle = pal.badgeGold;
        ctx.beginPath();
        for (let i = 0; i < 12; i++) {
            const ang = (i * Math.PI) / 6 - Math.PI * 0.5;
            const r = i % 2 === 0 ? 48 : 24;
            const px = Math.cos(ang) * r;
            const py = Math.sin(ang) * r;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = pal.body;
        ctx.beginPath();
        ctx.arc(0, 0, 17, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = pal.badgeGold;
        ctx.beginPath();
        ctx.arc(0, 0, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        ctx.fillStyle = pal.textHex;
        ctx.font = '900 72px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('POLICE', 152, h * 0.31, 336);
        ctx.fillStyle = '#F2F6FA';
        ctx.font = '700 22px sans-serif';
        ctx.fillText('INTERCEPTOR · UNIT 09', 26, h * 0.71, w - 52);
    }, { width: 512, height: 256, roughness: 0.32, metalness: 0.10 });

    const matRoofDecal = makeCanvasDecal('mat_cruiser_roof_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.roofText;
        ctx.font = '900 176px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('P-09', w * 0.5, h * 0.52, w - 40);
    }, { width: 512, height: 256, roughness: 0.35, metalness: 0.08 });

    const matHoodCrest = makeCanvasDecal('mat_cruiser_hood_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.body;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.badgeGold;
        ctx.lineWidth = 14;
        ctx.stroke();
        ctx.fillStyle = pal.badgeGold;
        ctx.beginPath();
        for (let i = 0; i < 12; i++) {
            const ang = (i * Math.PI) / 6 - Math.PI * 0.5;
            const r = i % 2 === 0 ? w * 0.30 : w * 0.14;
            const px = w * 0.5 + Math.cos(ang) * r;
            const py = h * 0.5 + Math.sin(ang) * r;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.22 });

    const matPlateDecal = makeCanvasDecal('mat_cruiser_plate_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F2F6FA';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1B3358';
        ctx.fillRect(0, 0, w, h * 0.28);
        ctx.strokeStyle = '#1D222B';
        ctx.lineWidth = 8;
        ctx.strokeRect(4, 4, w - 8, h - 8);
        ctx.fillStyle = '#F2F6FA';
        ctx.font = '700 22px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('METRO PATROL', w * 0.5, h * 0.15, w - 24);
        ctx.fillStyle = '#141922';
        ctx.font = '900 62px monospace';
        ctx.fillText('POL-911', w * 0.5, h * 0.64, w - 28);
    }, {
        width: 256, height: 128, transparent: false, roughness: 0.34, metalness: 0.08,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: '#DDEEFF', nightEmissiveIntensity: 0.45, nightUseAccent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.metro_panda;
        const bx = rHex(applied.accentColor, p.blueStrobe);
        if (matByName.mat_cruiser_body) matByName.mat_cruiser_body.color.set(p.body);
        if (matByName.mat_cruiser_door_white) matByName.mat_cruiser_door_white.color.set(p.doorWhite);
        if (matByName.mat_cruiser_trim) matByName.mat_cruiser_trim.color.set(p.trim);
        if (matByName.mat_cruiser_steel) matByName.mat_cruiser_steel.color.set(p.steel);
        if (matByName.mat_cruiser_rim) matByName.mat_cruiser_rim.color.set(p.rim);
        if (matByName.mat_cruiser_caliper) matByName.mat_cruiser_caliper.color.set(p.caliper);
        if (matByName.mat_cruiser_strobe_blue) {
            matByName.mat_cruiser_strobe_blue.color.set(bx);
            setDayEmissive(matByName.mat_cruiser_strobe_blue, bx, 0.42);
            setNightEmissive(matByName.mat_cruiser_strobe_blue, bx, 1.85);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.14 * S, trunkSlopeDrop: 0.06 * S, hoodLength: 1.12 * S, trunkLength: 0.78 * S,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.054 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.054 * S, tireWidth: L.tireW }
        ]
    });
    const lowerChassisMesh = markNamedPart(makeMesh('cruiser_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(lowerChassisMesh);
    chassisGeo.dispose();

    const hoodBulge = makeMesh('hood_power_bulge', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.055 * S, 0.88 * S, 0.022 * S, 2, 2.5, 0.86)), matBody);
    hoodBulge.position.set(0, L.beltlineY - 0.045 * S, L.doorFrontZ + 0.52 * S);
    hoodBulge.rotation.x = 0.095;
    chassisPivot.add(hoodBulge);
    mountSurfaceDecal('decal_hood_badge', hoodBulge, matHoodCrest, [0.18 * S, 0.18 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, offsetUV: [0, -0.32 * S], conformToSurface: 'auto', parent: hoodBulge
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hoodVent = makeMesh(`hood_heat_vent_${tag}`, makeRecessedPanel(0.24 * S, 0.036 * S, 0.28 * S, 0.022 * S, 0.020 * S, 0.006 * S, { upAxis: '+y' }), matTrim);
        hoodVent.position.set(sgn * 0.50 * S, L.beltlineY - 0.032 * S, L.doorFrontZ + 0.36 * S);
        hoodVent.rotation.x = 0.095;
        const skirt = makeMesh(`side_rocker_skirt_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.09 * S, (L.frontAxleZ - L.rearAxleZ) - L.rWheel * 2.18, 0.016 * S, 2, 2.5)), matTrim);
        skirt.position.set(sgn * (L.width * 0.5 - 0.02 * S), L.groundClearance + 0.045 * S, 0);
        const sideVent = makeMesh(`fender_intake_${tag}`, makeRecessedPanel(0.045 * S, 0.15 * S, 0.24 * S, 0.018 * S, 0.024 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        sideVent.position.set(sgn * (L.width * 0.5 - 0.012 * S), L.beltlineY - 0.24 * S, L.doorFrontZ + 0.16 * S);
        chassisPivot.add(hoodVent, skirt, sideVent);
    }

    const splitter = makeMesh('front_splitter', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.99, 0.068 * S, 0.24 * S, 0.014 * S, 2, 2.6)), matTrim);
    splitter.position.set(0, L.groundClearance + 0.026 * S, L.length * 0.5 - 0.04 * S);
    const grille = makeMesh('front_grille', makeRecessedPanel(L.width * 0.54, 0.21 * S, 0.08 * S, 0.024 * S, 0.046 * S, 0.008 * S), matTrim);
    grille.position.set(0, L.groundClearance + 0.31 * S, L.length * 0.5 - 0.012 * S);
    const lowerIntake = makeMesh('front_lower_intake', makeRecessedPanel(L.width * 0.64, 0.12 * S, 0.07 * S, 0.018 * S, 0.036 * S, 0.006 * S), matTrim);
    lowerIntake.position.set(0, L.groundClearance + 0.13 * S, L.length * 0.5 - 0.010 * S);
    const grilleBar = makeMesh('grille_center_bar', makeRoundedBox(L.width * 0.48, 0.028 * S, 0.024 * S, 0.006 * S, 1, 2.6), matChrome);
    grilleBar.position.set(0, L.groundClearance + 0.31 * S, L.length * 0.5 + 0.016 * S);
    chassisPivot.add(splitter, grille, lowerIntake, grilleBar);

    if (L.hasPushBumper) {
        const pushZ = L.length * 0.5 + 0.10 * S;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const upright = makeMesh(`pit_upright_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.44 * S, 0.18 * S, 0.014 * S, 2, 2.5)), matSteel);
            upright.position.set(sgn * 0.42 * S, L.groundClearance + 0.27 * S, pushZ - 0.04 * S);
            const pad = makeMesh(`pit_rubber_pad_${tag}`, makeRoundedBox(0.056 * S, 0.38 * S, 0.042 * S, 0.008 * S, 1, 2.4), matTrim);
            pad.position.set(sgn * 0.42 * S, L.groundClearance + 0.27 * S, pushZ + 0.052 * S);
            const strobePod = makeMesh(`pit_strobe_${tag}`, makeRoundedBox(0.11 * S, 0.042 * S, 0.032 * S, 0.008 * S, 1, 2.6), sgn > 0 ? matStrobeRed : matStrobeBlue, false);
            strobePod.position.set(sgn * 0.22 * S, L.groundClearance + 0.44 * S, pushZ + 0.025 * S);
            chassisPivot.add(upright, pad, strobePod);
            if (L.isHeavyPit) {
                const wrapTop = makeMesh(`pit_wrap_top_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.048 * S, 0.065 * S, 0.010 * S, 2, 2.4)), matSteel);
                wrapTop.position.set(sgn * 0.66 * S, L.groundClearance + 0.42 * S, pushZ - 0.04 * S);
                wrapTop.rotation.y = -sgn * 0.16;
                const wrapBot = makeMesh(`pit_wrap_bot_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.046 * S, 0.065 * S, 0.010 * S, 2, 2.4)), matSteel);
                wrapBot.position.set(sgn * 0.66 * S, L.groundClearance + 0.22 * S, pushZ - 0.04 * S);
                wrapBot.rotation.y = -sgn * 0.16;
                const wrapSide = makeMesh(`pit_wrap_side_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.25 * S, 0.14 * S, 0.010 * S, 2, 2.4)), matSteel);
                wrapSide.position.set(sgn * 0.87 * S, L.groundClearance + 0.32 * S, pushZ - 0.11 * S);
                chassisPivot.add(wrapTop, wrapBot, wrapSide);
            }
        }
        const barTop = makeMesh('pit_crossbar_top', bakeConvexEdgeHighlight(makeRoundedBox(0.86 * S, 0.056 * S, 0.068 * S, 0.012 * S, 2, 2.5)), matSteel);
        barTop.position.set(0, L.groundClearance + 0.44 * S, pushZ - 0.01 * S);
        const barBot = makeMesh('pit_crossbar_bot', bakeConvexEdgeHighlight(makeRoundedBox(0.86 * S, 0.056 * S, 0.068 * S, 0.012 * S, 2, 2.5)), matSteel);
        barBot.position.set(0, L.groundClearance + 0.18 * S, pushZ - 0.01 * S);
        chassisPivot.add(barTop, barBot);
    }

    const diffuser = makeMesh('rear_diffuser', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.95, 0.15 * S, 0.18 * S, 0.016 * S, 2, 2.6)), matTrim);
    diffuser.position.set(0, L.groundClearance + 0.075 * S, -L.length * 0.5 + 0.02 * S);
    chassisPivot.add(diffuser);
    for (const fx of [-0.30, -0.10, 0.10, 0.30]) {
        const strake = makeMesh(`diffuser_strake_${fx > 0 ? 'l' : 'r'}_${Math.abs(Math.round(fx * 100))}`, makeRoundedBox(0.024 * S, 0.12 * S, 0.10 * S, 0.005 * S, 1, 2.4), matTrim);
        strake.position.set(fx * S, L.groundClearance + 0.065 * S, -L.length * 0.5 - 0.03 * S);
        chassisPivot.add(strake);
    }

    const exhaustGeo = makeLatheProfile([
        [0, 0.03 * S], [0.026 * S, 0.03 * S], [0.030 * S, 0.145 * S], [0.042 * S, 0.155 * S],
        [0.042 * S, 0.02 * S], [0.034 * S, 0], [0, 0]
    ], 10);
    exhaustGeo.rotateX(-Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (const [idx, dx] of [0.54, 0.65].entries()) {
            const pipe = makeMesh(`exhaust_tip_${tag}${idx + 1}`, exhaustGeo, matChrome);
            pipe.position.set(sgn * dx * S, L.groundClearance + 0.075 * S, -L.length * 0.5 + 0.04 * S);
            chassisPivot.add(pipe);
        }
    }
    exhaustGeo.dispose();

    const platePlinth = makeMesh('rear_license_plinth', makeRoundedBox(0.38 * S, 0.19 * S, 0.04 * S, 0.008 * S, 1, 2.5), matTrim);
    platePlinth.position.set(0, L.groundClearance + 0.28 * S, -L.length * 0.5 - 0.008 * S);
    chassisPivot.add(platePlinth);
    mountSurfaceDecal('decal_rear_plate', platePlinth, matPlateDecal, [0.34 * S, 0.16 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: platePlinth
    });

    if (L.isHeavyPit) {
        const wingBlade = makeMesh('pursuit_rear_wing', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.88, 0.048 * S, 0.24 * S, 0.012 * S, 2, 2.5)), matTrim);
        wingBlade.position.set(0, L.beltlineY + 0.14 * S, -L.length * 0.5 + 0.16 * S);
        wingBlade.rotation.x = 0.10;
        chassisPivot.add(wingBlade);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const pylon = makeMesh(`wing_pylon_${tag}`, makeRoundedBox(0.048 * S, 0.20 * S, 0.14 * S, 0.008 * S, 1, 2.4), matSteel);
            pylon.position.set(sgn * 0.54 * S, L.beltlineY + 0.045 * S, -L.length * 0.5 + 0.18 * S);
            const endplate = makeMesh(`wing_endplate_${tag}`, makeRoundedBox(0.026 * S, 0.14 * S, 0.26 * S, 0.006 * S, 1, 2.4), matBody);
            endplate.position.set(sgn * (L.width * 0.44), L.beltlineY + 0.14 * S, -L.length * 0.5 + 0.16 * S);
            chassisPivot.add(pylon, endplate);
        }
    } else {
        const lipSpoiler = makeMesh('trunk_lip_spoiler', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.84, 0.055 * S, 0.14 * S, 0.014 * S, 2, 2.5)), matTrim);
        lipSpoiler.position.set(0, L.beltlineY - 0.01 * S, -L.length * 0.5 + 0.10 * S);
        lipSpoiler.rotation.x = 0.16;
        chassisPivot.add(lipSpoiler);
    }

    const gh = buildVehicleGreenhouse('cruiser_greenhouse', chassisPivot, {
        scale: S, beltlineY: L.beltlineY, roofY: L.roofY, cabinHalfW: L.cabinHalfW, roofHalfW: L.roofHalfW,
        frontBotZ: L.doorFrontZ, frontTopZ: L.frontTopZ, rearBotZ: L.rearBotZ, rearTopZ: L.rearTopZ,
        openableFrontDoors: true, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ
    }, { body: matDoorWhite, trim: matTrim, glass: matGlass });

    mountSurfaceDecal('decal_roof_unit', gh.roofMesh, matRoofDecal, [0.68 * S, 0.34 * S], {
        face: '+y', surfaceOffset: 0.005 * S, offsetUV: [0, 0.28 * S], conformToSurface: 'auto', parent: gh.roofMesh
    });

    const sharkFin = makeMesh('roof_sharkfin_antenna', bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.11 * S, 0.22 * S, 0.016 * S, 2, 2.4, 0.52)), matTrim);
    sharkFin.position.set(0, L.roofY + 0.042 * S, L.rearTopZ + 0.12 * S);
    sharkFin.rotation.x = -0.18;
    chassisPivot.add(sharkFin);

    const whipBase = makeMesh('trunk_whip_base_l', makeRoundedBox(0.052 * S, 0.045 * S, 0.052 * S, 0.010 * S, 1, 2.4), matChrome);
    whipBase.position.set(L.width * 0.39, L.beltlineY - 0.03 * S, -L.length * 0.5 + 0.34 * S);
    const whipMast = makeStrutBetween('trunk_whip_antenna_l',
        [L.width * 0.39, L.beltlineY - 0.02 * S, -L.length * 0.5 + 0.34 * S],
        [L.width * 0.39, L.roofY + 0.36 * S, -L.length * 0.5 + 0.24 * S],
        [0.010 * S, 0.004 * S], matSteel, { parent: chassisPivot, embedA: 0.02 * S, embedB: 0 }
    );
    chassisPivot.add(whipBase, whipMast);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const door = buildArticulatedVehicleDoor(side, chassisPivot, {
            scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ,
            doorBotY: L.doorBotY, beltlineY: L.beltlineY, bodyHalfW: L.width * 0.5, openAmount
        }, { body: matDoorWhite, trim: matTrim, interior: matTrim, glass: matGlass });
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
        mountSurfaceDecal(`decal_door_${side}`, door.outerPanel, matDoorDecal, [0.76 * S, 0.36 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005 * S, offsetUV: [0, 0.02 * S],
            conformToSurface: 'auto', parent: door.doorHost
        });
    }

    const spotlightSides = L.isHeavyPit ? ['l', 'r'] : ['l'];
    for (const side of spotlightSides) {
        const sgn = side === 'l' ? 1 : -1;
        const spArm = makeStrutBetween(`spotlight_arm_${side}`,
            [sgn * (L.cabinHalfW - 0.04 * S), L.beltlineY + 0.08 * S, L.doorFrontZ - 0.06 * S],
            [sgn * (L.cabinHalfW + 0.13 * S), L.beltlineY + 0.18 * S, L.doorFrontZ - 0.02 * S],
            0.016 * S, matChrome, { parent: chassisPivot, embedA: 0.02 * S, embedB: 0.02 * S }
        );
        const spPodGeo = makeLatheProfile([[0, 0], [0.068 * S, 0.015 * S], [0.072 * S, 0.085 * S], [0.045 * S, 0.135 * S], [0, 0.145 * S]], 12);
        spPodGeo.rotateX(-Math.PI * 0.5);
        const spPod = makeMesh(`spotlight_housing_${side}`, spPodGeo, matChrome);
        spPod.position.set(sgn * (L.cabinHalfW + 0.14 * S), L.beltlineY + 0.19 * S, L.doorFrontZ + 0.02 * S);
        spPodGeo.dispose();
        const spLens = makeMesh(`spotlight_lens_${side}`, makeRoundedBox(0.105 * S, 0.105 * S, 0.022 * S, 0.042 * S, 2, 2.2), matHeadlight, false);
        spLens.position.set(sgn * (L.cabinHalfW + 0.14 * S), L.beltlineY + 0.19 * S, L.doorFrontZ + 0.032 * S);
        chassisPivot.add(spArm, spPod, spLens);
    }

    const interior = buildVehicleInterior(chassisPivot, {
        scale: S, width: L.width, groundClearance: L.groundClearance, beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ, hudColor: blueHex,
        partitionCage: true, roofY: L.roofY, partitionZ: gh.bBotZ,
        cabinHalfW: gh.cabinHalfW, roofHalfW: gh.roofHalfW, partitionBars: 7
    }, { trim: matTrim, interior: matTrim, hardware: matSteel });

    const mdtPost = makeStrutBetween('mdt_console_post',
        [0, L.groundClearance + 0.24 * S, L.doorFrontZ - 0.34 * S],
        [0.04 * S, L.beltlineY - 0.08 * S, L.doorFrontZ - 0.30 * S],
        0.018 * S, matSteel, { parent: chassisPivot }
    );
    const mdtScreen = makeMesh('mdt_terminal_screen', makeRoundedBox(0.24 * S, 0.17 * S, 0.028 * S, 0.008 * S, 1, 2.5), matTrim);
    mdtScreen.position.set(0.04 * S, L.beltlineY - 0.04 * S, L.doorFrontZ - 0.30 * S);
    mdtScreen.rotation.set(-0.22, 0.24, 0);
    const mdtGlow = makeMesh('mdt_screen_glow', makeRoundedBox(0.20 * S, 0.13 * S, 0.012 * S, 0.004 * S, 1, 2.5), matStrobeBlue, false);
    mdtGlow.position.set(0, 0, -0.014 * S);
    mdtScreen.add(mdtGlow);
    chassisPivot.add(mdtPost, mdtScreen);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlY = L.beltlineY - 0.22 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.36 * S, 0.14 * S, 0.08 * S, 0.020 * S, 0.038 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.64 * S, hlY, L.length * 0.5 - 0.014 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.29 * S, 0.072 * S, 0.026 * S, 0.010 * S, 1, 2.8), matHeadlight, false);
        hlLens.position.set(sgn * 0.64 * S, hlY + 0.008 * S, L.length * 0.5 + 0.015 * S);
        const drlBar = makeMesh(`headlight_amber_drl_${tag}`, makeRoundedBox(0.28 * S, 0.022 * S, 0.022 * S, 0.005 * S, 1, 2.6), matAmber, false);
        drlBar.position.set(sgn * 0.64 * S, hlY - 0.038 * S, L.length * 0.5 + 0.014 * S);

        const tlY = L.beltlineY - 0.17 * S;
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.38 * S, 0.14 * S, 0.07 * S, 0.020 * S, 0.032 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.62 * S, tlY, -L.length * 0.5 + 0.014 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.30 * S, 0.078 * S, 0.024 * S, 0.008 * S, 1, 2.8), matTailLight, false);
        tlLens.position.set(sgn * 0.62 * S, tlY + 0.008 * S, -L.length * 0.5 - 0.014 * S);
        const tlAmber = makeMesh(`taillight_signal_${tag}`, makeRoundedBox(0.14 * S, 0.024 * S, 0.022 * S, 0.005 * S, 1, 2.6), matAmber, false);
        tlAmber.position.set(sgn * 0.70 * S, tlY - 0.036 * S, -L.length * 0.5 - 0.014 * S);
        chassisPivot.add(hlBezel, hlLens, drlBar, tlBezel, tlLens, tlAmber);
    }
    const rearBridge = makeMesh('taillight_center_bridge', makeRoundedBox(0.84 * S, 0.048 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTailLight, false);
    rearBridge.position.set(0, L.beltlineY - 0.16 * S, -L.length * 0.5 - 0.012 * S);
    chassisPivot.add(rearBridge);

    if (L.hasRoofLightbar) {
        const barZ = -0.06 * S;
        const barY = L.roofY + 0.088 * S;
        const barSpine = makeMesh('lightbar_frame', bakeConvexEdgeHighlight(makeRoundedBox(1.16 * S, 0.056 * S, 0.24 * S, 0.014 * S, 2, 2.5)), matTrim);
        barSpine.position.set(0, barY - 0.018 * S, barZ);
        const redWing = makeMesh('lightbar_strobe_red_l', makeRoundedBox(0.46 * S, 0.072 * S, 0.21 * S, 0.018 * S, 2, 2.4), matStrobeRed, false);
        redWing.position.set(0.32 * S, barY + 0.014 * S, barZ);
        const blueWing = makeMesh('lightbar_strobe_blue_r', makeRoundedBox(0.46 * S, 0.072 * S, 0.21 * S, 0.018 * S, 2, 2.4), matStrobeBlue, false);
        blueWing.position.set(-0.32 * S, barY + 0.014 * S, barZ);
        const takedown = makeMesh('lightbar_takedown_center', makeRoundedBox(0.18 * S, 0.066 * S, 0.22 * S, 0.014 * S, 2, 2.4), matHeadlight, false);
        takedown.position.set(0, barY + 0.012 * S, barZ + 0.006 * S);
        const rearAdvisor = makeMesh('lightbar_traffic_advisor', makeRoundedBox(0.74 * S, 0.032 * S, 0.024 * S, 0.006 * S, 1, 2.5), matAmber, false);
        rearAdvisor.position.set(0, barY + 0.006 * S, barZ - 0.118 * S);
        chassisPivot.add(barSpine, redWing, blueWing, takedown, rearAdvisor);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const foot = makeMesh(`lightbar_mount_${tag}`, makeRoundedBox(0.09 * S, 0.072 * S, 0.18 * S, 0.012 * S, 1, 2.4), matSteel);
            foot.position.set(sgn * 0.48 * S, L.roofY + 0.030 * S, barZ);
            chassisPivot.add(foot);
            if (L.isHeavyPit) {
                const alpr = makeMesh(`alpr_camera_pod_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.068 * S, 0.16 * S, 0.014 * S, 2, 2.4)), matSteel);
                alpr.position.set(sgn * (L.roofHalfW - 0.14 * S), L.roofY + 0.036 * S, L.rearTopZ + 0.22 * S);
                alpr.rotation.y = sgn * 0.45;
                chassisPivot.add(alpr);
            }
        }
    }

    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.056 * S, 0.038 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.046 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.012 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-32, 32] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 5 }, {
                tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper
            });
        }
    }
    flareGeo.dispose();

    addSocket('driver_seat', chassisPivot, interior?.driverSeatPos || [0.36 * S, L.groundClearance + 0.35 * S, 0.02 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('roof_mount', chassisPivot, [0, L.roofY + (L.hasRoofLightbar ? 0.145 * S : 0.025 * S), -0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('exhaust_fx_l', chassisPivot, [0.595 * S, L.groundClearance + 0.075 * S, -L.length * 0.5 - 0.12 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('exhaust_fx_r', chassisPivot, [-0.595 * S, L.groundClearance + 0.075 * S, -L.length * 0.5 - 0.12 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(chassisPivot, { name: 'col_cruiser_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_cruiser_cabin', type: 'box', parentNode: chassisPivot, layer: 'vehicle',
        center: [0, (L.beltlineY + L.roofY) * 0.5, (L.frontTopZ + L.rearTopZ) * 0.5],
        halfExtents: [L.cabinHalfW, (L.roofY - L.beltlineY) * 0.5, (L.doorFrontZ - L.rearBotZ) * 0.46]
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}