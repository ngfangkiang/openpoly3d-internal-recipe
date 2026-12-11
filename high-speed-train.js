// Asset: high_speed_train | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sculpted Shinkansen-class aerodynamic lead power car with bogies, plug doors & pantograph
// Rig: wheeled_vehicle | Sub-Archetype: 16A_wheeled_aircraft

export const meta = {
    id: 'high_speed_train',
    name: 'Apex High-Speed Train',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'passenger_transit'],
    sceneTags: ['vehicle', 'train', 'bullet_train', 'high_speed_rail', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'shinkansen_white', options: ['shinkansen_white', 'aero_cobalt', 'crimson_express'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        carLength: { type: 'number', group: 'proportion', default: 7.4, min: 6.4, max: 8.6, step: 0.2 },
        hasPantograph: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Shinkansen White', values: { colorway: 'shinkansen_white', accentColor: '', carLength: 7.4, hasPantograph: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Express', values: { colorway: 'crimson_express', accentColor: '', carLength: 6.4, hasPantograph: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Cobalt Open', values: { colorway: 'aero_cobalt', accentColor: '', carLength: 8.4, hasPantograph: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Sleeper', values: { colorway: 'aero_cobalt', accentColor: '#00E5FF', carLength: 7.2, hasPantograph: true, openAmount: 0.2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Aero Open', values: { colorway: 'crimson_express', accentColor: '#FF9E2C', carLength: 7.8, hasPantograph: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['high_speed_rail_track', 'bullet_train_passenger_car', 'modern_rail_station_platform', 'railway_signal_gantry'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeLoftSurface, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['shinkansen_white', 'aero_cobalt', 'crimson_express'], 'shinkansen_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const carLength = clamp(options.carLength, 6.4, 8.6, 7.4);
    const hasPantograph = options.hasPantograph !== undefined ? Boolean(options.hasPantograph) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, carLength, hasPantograph, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        shinkansen_white: { body: '#EEF5FB', stripe: '#1D5FD6', trim: '#252B36', bogie: '#323844', steel: '#B8C4D0', light: '#00E5FF', cabinGlow: '#FFE6B0' },
        aero_cobalt: { body: '#244A8A', stripe: '#E8F1FA', trim: '#1B202A', bogie: '#2A303B', steel: '#C2CDD8', light: '#00E5FF', cabinGlow: '#D8F3FF' },
        crimson_express: { body: '#C93B4B', stripe: '#FFF6E5', trim: '#23262E', bogie: '#2F343F', steel: '#C8D0D8', light: '#FF9E2C', cabinGlow: '#FFE3A8' }
    };
    const pal = PALETTES[colorway] || PALETTES.shinkansen_white;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        length: carLength * S,
        halfL: carLength * 0.5 * S,
        width: 2.36 * S,
        halfW: 1.18 * S,
        roofY: 2.48 * S,
        floorY: 0.64 * S,
        beltlineY: 1.44 * S,
        rWheel: 0.34 * S,
        wheelThick: 0.13 * S,
        railHalfW: 0.64 * S,
        bogieHalfSpan: 0.68 * S,
        frontBogieZ: (carLength * 0.5 - 2.38) * S,
        rearBogieZ: -(carLength * 0.5 - 1.56) * S,
        noseStartZ: (carLength * 0.5 - 2.24) * S,
        doorZ: -(carLength * 0.5 - 1.18) * S,
        doorW: 0.78 * S,
        doorH: 1.52 * S,
        doorBotY: 0.72 * S,
        couplerY: 0.76 * S,
        hasPantograph
    });

    const matBody = makeMat('mat_train_body', 'primary_surface', {
        color: pal.body, roughness: 0.20, metalness: 0.16, hdrClearcoat: 0.85, clearcoatRoughness: 0.12
    });
    const matStripe = makeMat('mat_train_stripe', 'primary_surface', {
        color: pal.stripe, roughness: 0.24, metalness: 0.18, hdrClearcoat: 0.75
    });
    const matTrim = makeMat('mat_train_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.74, metalness: 0.08, microKind: 'panel_lines'
    });
    const matBogie = makeMat('mat_train_bogie', 'secondary_trim', {
        color: pal.bogie, roughness: 0.78, metalness: 0.24, microKind: 'metal'
    });
    const matRubber = makeMat('mat_train_rubber', 'secondary_trim', {
        color: '#20242B', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matSteel = makeMat('mat_train_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matWheel = makeMat('mat_train_wheel', 'metal_hardware', {
        color: '#9BA7B4', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matWheelHub = makeMat('mat_train_wheel_hub', 'secondary_trim', {
        color: '#343B47', roughness: 0.52, metalness: 0.42, aoAxis: 'radial_x'
    });
    const matCopper = makeMat('mat_train_copper', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.55, hdrMetalness: 0.86
    });
    const matGlass = makeMat('mat_train_glass', 'glass_clear', {
        color: '#5CA8D6', roughness: 0.09, metalness: 0.22, transparent: true, opacity: 0.62, side: THREE.FrontSide, depthWrite: false
    });
    const matLight = makeMat('mat_train_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.35,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matCabinGlow = makeMat('mat_train_cabin_glow', 'emissive_core', {
        color: pal.cabinGlow, roughness: 0.28, metalness: 0.02,
        emissive: pal.cabinGlow, emissiveIntensity: nightMode ? 1.15 : 0.08,
        dayEmissive: pal.cabinGlow, dayEmissiveIntensity: 0.08,
        nightEmissive: pal.cabinGlow, nightEmissiveIntensity: 1.15, nightUseAccent: false
    });
    const matTailLight = makeMat('mat_train_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matLiveryDecal = makeCanvasDecal('mat_train_livery_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(14, h * 0.56, w - 28, h * 0.22);
        ctx.fillStyle = lightHex;
        ctx.fillRect(14, h * 0.80, w * 0.68, h * 0.08);
        ctx.fillStyle = pal.stripe;
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('APEX-350', 22, h * 0.32, w * 0.62);
        ctx.fillStyle = pal.trim;
        ctx.fillRect(w - 118, h * 0.14, 96, h * 0.36);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('01', w - 70, h * 0.33, 84);
    }, { width: 512, height: 128, roughness: 0.26, metalness: 0.12 });

    const matNoseBadge = makeCanvasDecal('mat_train_nose_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 18);
        ctx.lineTo(w - 26, h * 0.68);
        ctx.lineTo(w * 0.5, h - 22);
        ctx.lineTo(26, h * 0.68);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 74px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('01', w * 0.5, h * 0.56, w * 0.55);
    }, { width: 256, height: 256, roughness: 0.24, metalness: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.shinkansen_white;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_train_body) matByName.mat_train_body.color.set(p.body);
        if (matByName.mat_train_stripe) matByName.mat_train_stripe.color.set(p.stripe);
        if (matByName.mat_train_trim) matByName.mat_train_trim.color.set(p.trim);
        if (matByName.mat_train_bogie) matByName.mat_train_bogie.color.set(p.bogie);
        if (matByName.mat_train_light) {
            matByName.mat_train_light.color.set(lx);
            setDayEmissive(matByName.mat_train_light, lx, 0.35);
            setNightEmissive(matByName.mat_train_light, lx, 1.65);
        }
        if (matByName.mat_train_cabin_glow) {
            matByName.mat_train_cabin_glow.color.set(p.cabinGlow);
            setDayEmissive(matByName.mat_train_cabin_glow, p.cabinGlow, 0.08);
            setNightEmissive(matByName.mat_train_cabin_glow, p.cabinGlow, 1.15);
        }
    });

    function makeTrainSection(halfW, botY, roofY, roofHalfRatio, tumblePow) {
        const pts = [];
        const segs = 16;
        const midY = (botY + roofY) * 0.5;
        const halfH = (roofY - botY) * 0.5;
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            const cs = Math.cos(a);
            const sn = Math.sin(a);
            const sx = Math.sign(cs) * Math.pow(Math.abs(cs), 0.72);
            const sy = Math.sign(sn) * Math.pow(Math.abs(sn), 0.78);
            const topBlend = Math.max(0, sy);
            const botBlend = Math.max(0, -sy);
            const wFactor = 1.0 - topBlend * (1.0 - roofHalfRatio) * tumblePow - botBlend * 0.10;
            pts.push([sx * halfW * wFactor, midY + sy * halfH]);
        }
        return pts;
    }

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-3, 3], z: [-4, 4] }
    }));

    // 1. Primary Sculpted Aerodynamic Bullet Carbody (Lofted Shell)
    const bodyPath = [
        [0, 0, -L.halfL],
        [0, 0, -L.halfL + 0.25 * S],
        [0, 0, L.noseStartZ - 0.15 * S],
        [0, 0, L.noseStartZ + 0.55 * S],
        [0, 0, L.noseStartZ + 1.25 * S],
        [0, 0, L.halfL - 0.42 * S],
        [0, 0, L.halfL - 0.10 * S],
        [0, 0, L.halfL]
    ];
    const bodyStations = [
        { t: 0.00, profile: makeTrainSection(L.halfW * 0.96, L.floorY + 0.04 * S, L.roofY - 0.04 * S, 0.76, 1.0), scale: 1 },
        { t: 0.04, profile: makeTrainSection(L.halfW, L.floorY, L.roofY, 0.76, 1.0), scale: 1 },
        { t: 0.67, profile: makeTrainSection(L.halfW, L.floorY, L.roofY, 0.76, 1.0), scale: 1 },
        { t: 0.78, profile: makeTrainSection(L.halfW * 0.95, L.floorY - 0.02 * S, L.roofY - 0.26 * S, 0.68, 1.1), scale: 1 },
        { t: 0.88, profile: makeTrainSection(L.halfW * 0.80, L.floorY - 0.06 * S, L.roofY - 0.86 * S, 0.58, 1.15), scale: 1 },
        { t: 0.95, profile: makeTrainSection(L.halfW * 0.50, L.floorY - 0.08 * S, L.floorY + 0.56 * S, 0.50, 1.1), scale: 1 },
        { t: 0.99, profile: makeTrainSection(L.halfW * 0.24, L.floorY - 0.02 * S, L.floorY + 0.34 * S, 0.48, 1.0), scale: 1 },
        { t: 1.00, profile: makeTrainSection(L.halfW * 0.08, L.floorY + 0.04 * S, L.floorY + 0.22 * S, 0.50, 1.0), scale: 1 }
    ];
    const bodyGeo = makeLoftSurface(bodyPath, bodyStations, {
        tubularSeg: 32, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const mainHull = markNamedPart(makeMesh('train_aero_hull', bodyGeo, matBody));
    chassisPivot.add(mainHull);
    bodyGeo.dispose();

    // Aerodynamic nose snowplow / cowcatcher skirt & nose coupler hatch
    const cowcatcher = makeMesh('nose_cowcatcher', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.76, 0.26 * S, 0.82 * S, 0.06 * S, 2, 2.4, 0.84)), matTrim);
    cowcatcher.position.set(0, L.floorY - 0.14 * S, L.halfL - 0.68 * S);
    const noseSplitter = makeMesh('nose_splitter_lip', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.62, 0.075 * S, 0.36 * S, 0.018 * S, 2, 2.5)), matStripe);
    noseSplitter.position.set(0, L.floorY - 0.22 * S, L.halfL - 0.28 * S);
    const noseHatch = makeMesh('nose_coupler_hatch', makeRoundedBox(0.56 * S, 0.22 * S, 0.16 * S, 0.025 * S, 2, 2.5), matTrim);
    noseHatch.position.set(0, L.floorY + 0.08 * S, L.halfL - 0.08 * S);
    chassisPivot.add(cowcatcher, noseSplitter, noseHatch);

    // Sculpted nose aerodynamic stripe belt & swept LED headlights
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stripeBar = makeMesh(`side_stripe_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.04 * S, 0.18 * S, L.noseStartZ + L.halfL - 0.18 * S, 0.012 * S, 2, 2.4)), matStripe);
        stripeBar.position.set(sgn * (L.halfW - 0.01 * S), L.beltlineY - 0.30 * S, (L.noseStartZ - L.halfL) * 0.5 + 0.06 * S);

        const noseCurve = [
            [sgn * (L.halfW - 0.03 * S), L.beltlineY - 0.30 * S, L.noseStartZ],
            [sgn * (L.halfW * 0.88), L.beltlineY - 0.36 * S, L.noseStartZ + 0.78 * S],
            [sgn * (L.halfW * 0.64), L.floorY + 0.34 * S, L.halfL - 0.62 * S],
            [sgn * (L.halfW * 0.28), L.floorY + 0.22 * S, L.halfL - 0.14 * S]
        ];
        const noseTrim = makeMesh(`nose_accent_strip_${tag}`, makeTaperedTube(noseCurve, [0.045 * S, 0.042 * S, 0.034 * S, 0.022 * S], 12, 8, { profile: 'd_trim', normalHint: [sgn, 0.2, 0] }), matStripe);

        const hlHousing = makeMesh(`headlight_housing_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.12 * S, 0.44 * S, 0.024 * S, 2, 2.4)), matTrim);
        hlHousing.position.set(sgn * (L.halfW * 0.62), L.floorY + 0.44 * S, L.halfL - 0.84 * S);
        hlHousing.rotation.set(0.22, sgn * 0.34, 0);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.12 * S, 0.075 * S, 0.38 * S, 0.016 * S, 1, 2.6), matLight, false);
        hlLens.position.set(sgn * (L.halfW * 0.65), L.floorY + 0.45 * S, L.halfL - 0.80 * S);
        hlLens.rotation.set(0.22, sgn * 0.34, 0);

        chassisPivot.add(stripeBar, noseTrim, hlHousing, hlLens);
    }

    // 2. Wrap-Around Driver Cockpit Canopy & Interior Console
    const canopyZ0 = L.noseStartZ - 0.08 * S;
    const canopyZ1 = L.noseStartZ + 1.06 * S;
    const canopyFrame = makeMesh('cockpit_canopy_frame', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.74, 0.44 * S, 1.12 * S, 0.09 * S, 2, 2.3, 0.82)), matTrim);
    canopyFrame.position.set(0, L.roofY - 0.34 * S, (canopyZ0 + canopyZ1) * 0.5);
    canopyFrame.rotation.x = 0.42;
    const canopyGlass = makeMesh('cockpit_windshield_glass', makeRoundedBox(L.width * 0.68, 0.34 * S, 0.98 * S, 0.08 * S, 2, 2.4, 0.84), matGlass, false);
    canopyGlass.position.set(0, L.roofY - 0.30 * S, (canopyZ0 + canopyZ1) * 0.5 + 0.04 * S);
    canopyGlass.rotation.x = 0.42;

    const driverDash = makeMesh('cockpit_dash_console', makeRoundedBox(L.width * 0.54, 0.24 * S, 0.38 * S, 0.03 * S, 2, 2.4), matTrim);
    driverDash.position.set(0, L.beltlineY + 0.26 * S, L.noseStartZ + 0.56 * S);
    const driverHud = makeMesh('cockpit_hud_screen', makeRoundedBox(0.32 * S, 0.10 * S, 0.03 * S, 0.008 * S, 1, 2.6), matLight, false);
    driverHud.position.set(0, L.beltlineY + 0.42 * S, L.noseStartZ + 0.58 * S);
    driverHud.rotation.x = -0.25;
    const driverChair = makeMesh('driver_bucket_seat', makeRoundedBox(0.46 * S, 0.56 * S, 0.42 * S, 0.06 * S, 2, 2.3), matBogie);
    driverChair.position.set(0, L.beltlineY + 0.28 * S, L.noseStartZ + 0.02 * S);
    chassisPivot.add(canopyFrame, canopyGlass, driverDash, driverHud, driverChair);

    // 3. Recessed Side Passenger Window Ribbon & Mullions (Zero Coplanar Z-Fighting)
    const winStartZ = L.doorZ + L.doorW * 0.5 + 0.30 * S;
    const winEndZ = L.noseStartZ - 0.24 * S;
    const winLen = Math.max(1.2 * S, winEndZ - winStartZ);
    const winCenterZ = (winStartZ + winEndZ) * 0.5;
    const winY = L.beltlineY + 0.32 * S;
    const winH = 0.56 * S;
    const mullionCount = Math.max(3, Math.round(winLen / (0.85 * S)));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const upAxis = sgn > 0 ? '+x' : '-x';
        const winBay = makeMesh(`passenger_window_bay_${tag}`, makeRecessedPanel(0.14 * S, winH, winLen, 0.045 * S, 0.075 * S, 0.012 * S, { upAxis }), matTrim);
        winBay.position.set(sgn * (L.halfW - 0.04 * S), winY, winCenterZ);

        const winGlowBack = makeMesh(`passenger_cabin_glow_${tag}`, makeRoundedBox(0.02 * S, winH - 0.11 * S, winLen - 0.11 * S, 0.006 * S, 1, 2.6), matCabinGlow, false);
        winGlowBack.position.set(sgn * (L.halfW - 0.055 * S), winY, winCenterZ);

        const winPane = makeMesh(`passenger_window_glass_${tag}`, makeRoundedBox(0.024 * S, winH - 0.09 * S, winLen - 0.09 * S, 0.008 * S, 1, 2.6), matGlass, false);
        winPane.position.set(sgn * (L.halfW - 0.012 * S), winY, winCenterZ);

        chassisPivot.add(winBay, winGlowBack, winPane);

        for (let m = 1; m < mullionCount; m++) {
            const zM = winStartZ + (m / mullionCount) * winLen;
            const mullion = makeMesh(`window_mullion_${tag}_${m}`, makeRoundedBox(0.042 * S, winH - 0.06 * S, 0.065 * S, 0.008 * S, 1, 2.6), matTrim);
            mullion.position.set(sgn * (L.halfW - 0.004 * S), winY, zM);
            chassisPivot.add(mullion);
        }
    }

    // 4. Articulated Sliding Plug Passenger Doors + Recessed Vestibule Alcoves (BLIND_SEALED_DOOR Compliant)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const upAxis = sgn > 0 ? '+x' : '-x';
        const doorCenterY = L.doorBotY + L.doorH * 0.5;

        const vestibule = makeMesh(`door_vestibule_${side}`, makeRecessedPanel(0.24 * S, L.doorH, L.doorW, 0.055 * S, 0.17 * S, 0.014 * S, { upAxis }), matTrim);
        vestibule.position.set(sgn * (L.halfW - 0.09 * S), doorCenterY, L.doorZ);
        const stepSill = makeMesh(`door_step_sill_${side}`, makeRoundedBox(0.16 * S, 0.055 * S, L.doorW - 0.08 * S, 0.010 * S, 1, 2.6), matSteel);
        stepSill.position.set(sgn * (L.halfW - 0.04 * S), L.doorBotY + 0.03 * S, L.doorZ);
        const vestGlow = makeMesh(`vestibule_light_${side}`, makeRoundedBox(0.04 * S, 0.04 * S, L.doorW * 0.62, 0.008 * S, 1, 2.6), matCabinGlow, false);
        vestGlow.position.set(sgn * (L.halfW - 0.12 * S), L.doorBotY + L.doorH - 0.08 * S, L.doorZ);
        chassisPivot.add(vestibule, stepSill, vestGlow);

        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, chassisPivot, [sgn * L.halfW, doorCenterY, L.doorZ], {
            role: 'sliding_door', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [-0.72 * S, 0] }, defaultOpenRatio: openAmount
        }));
        const plugPopX = openAmount > 0.02 ? sgn * (0.048 * S) : 0;
        const doorHost = makeOffsetGroup(doorPivot, `door_${side}_offset`, { rot: [0, 0, 0], pos: [plugPopX, 0, -openAmount * 0.68 * S] });

        const doorPanel = makeMesh(`door_panel_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.doorH - 0.04 * S, L.doorW - 0.04 * S, 0.016 * S, 2, 2.4)), matBody);
        doorPanel.position.set(sgn * 0.008 * S, 0, 0);
        const doorWinFrame = makeMesh(`door_window_frame_${side}`, makeRecessedPanel(0.04 * S, 0.54 * S, 0.42 * S, 0.03 * S, 0.022 * S, 0.008 * S, { upAxis }), matTrim);
        doorWinFrame.position.set(sgn * 0.032 * S, 0.24 * S, 0);
        const doorWinGlass = makeMesh(`door_window_glass_${side}`, makeRoundedBox(0.018 * S, 0.46 * S, 0.34 * S, 0.006 * S, 1, 2.6), matGlass, false);
        doorWinGlass.position.set(sgn * 0.042 * S, 0.24 * S, 0);
        const doorStripe = makeMesh(`door_stripe_${side}`, makeRoundedBox(0.026 * S, 0.17 * S, L.doorW - 0.06 * S, 0.006 * S, 1, 2.6), matStripe);
        doorStripe.position.set(sgn * 0.038 * S, L.beltlineY - 0.30 * S - doorCenterY, 0);
        const doorLed = makeMesh(`door_status_led_${side}`, makeRoundedBox(0.024 * S, 0.045 * S, 0.16 * S, 0.006 * S, 1, 2.6), matLight, false);
        doorLed.position.set(sgn * 0.042 * S, L.doorH * 0.42, 0);

        doorHost.add(doorPanel, doorWinFrame, doorWinGlass, doorStripe, doorLed);
    }

    // 5. Underbody Equipment Pods & Bogie Side Skirts (Clear of Wheels)
    const midBayLen = Math.max(1.2 * S, (L.frontBogieZ - L.bogieHalfSpan - 0.56 * S) - (L.rearBogieZ + L.bogieHalfSpan + 0.56 * S));
    const midBayZ = (L.frontBogieZ + L.rearBogieZ) * 0.5;
    const underPod = makeMesh('underbody_inverter_pod', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.84, 0.34 * S, midBayLen, 0.04 * S, 2, 2.4)), matTrim);
    underPod.position.set(0, L.floorY - 0.14 * S, midBayZ);
    chassisPivot.add(underPod);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const upAxis = sgn > 0 ? '+x' : '-x';
        const louverBay = makeMesh(`underbody_louver_${tag}`, makeRecessedPanel(0.08 * S, 0.24 * S, midBayLen * 0.82, 0.026 * S, 0.04 * S, 0.008 * S, { upAxis }), matBogie);
        louverBay.position.set(sgn * (L.width * 0.42 + 0.01 * S), L.floorY - 0.14 * S, midBayZ);
        chassisPivot.add(louverBay);
    }

    // 6. Roof HVAC Fairings, Hero Asymmetry (Offset Telemetry Antenna + Service Hatch) & Articulated Pantograph
    const hvacPod = makeMesh('roof_hvac_pod', bakeConvexEdgeHighlight(makeRoundedBox(1.16 * S, 0.18 * S, 1.85 * S, 0.05 * S, 2, 2.5, 0.88)), matBody);
    hvacPod.position.set(0, L.roofY + 0.06 * S, L.noseStartZ - 1.15 * S);
    const hvacGrille = makeMesh('roof_hvac_grille', makeRecessedPanel(0.76 * S, 0.05 * S, 1.12 * S, 0.04 * S, 0.028 * S, 0.008 * S, { upAxis: '+y' }), matTrim);
    hvacGrille.position.set(0, L.roofY + 0.145 * S, L.noseStartZ - 1.15 * S);
    chassisPivot.add(hvacPod, hvacGrille);

    // Hero Asymmetry: Offset roof ETCS shark-fin antenna on +X shoulder & maintenance access hatch on -X flank
    const roofFin = makeMesh('roof_etcs_antenna', bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.24 * S, 0.44 * S, 0.015 * S, 2, 2.3, 0.62)), matTrim);
    roofFin.position.set(0.36 * S, L.roofY + 0.10 * S, L.noseStartZ - 0.12 * S);
    const serviceHatch = makeMesh('side_service_hatch_r', makeRecessedPanel(0.05 * S, 0.44 * S, 0.52 * S, 0.025 * S, 0.022 * S, 0.008 * S, { upAxis: '-x' }), matTrim);
    serviceHatch.position.set(-(L.halfW - 0.008 * S), L.floorY + 0.34 * S, L.frontBogieZ + 0.84 * S);
    chassisPivot.add(roofFin, serviceHatch);

    if (L.hasPantograph) {
        const pantoZ = L.rearBogieZ + 0.32 * S;
        const pantoBaseY = L.roofY + 0.05 * S;
        const pantoFoldRad = openAmount * 0.24;

        for (const sgn of [-1, 1]) {
            const shield = makeMesh(`panto_acoustic_shield_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.28 * S, 1.38 * S, 0.02 * S, 2, 2.4, 0.85)), matBody);
            shield.position.set(sgn * 0.62 * S, pantoBaseY + 0.08 * S, pantoZ);
            chassisPivot.add(shield);
        }

        const pantoPlinth = makeMesh('panto_base_plinth', makeRoundedBox(0.76 * S, 0.08 * S, 0.84 * S, 0.018 * S, 2, 2.5), matTrim);
        pantoPlinth.position.set(0, pantoBaseY + 0.02 * S, pantoZ);
        chassisPivot.add(pantoPlinth);

        const insGeo = makeLatheProfile([
            [0, 0], [0.055 * S, 0], [0.055 * S, 0.03 * S], [0.032 * S, 0.05 * S],
            [0.052 * S, 0.08 * S], [0.032 * S, 0.11 * S], [0.048 * S, 0.14 * S], [0, 0.14 * S]
        ], 10);
        for (const [ix, iz] of [[-0.26 * S, -0.26 * S], [0.26 * S, -0.26 * S], [-0.26 * S, 0.26 * S], [0.26 * S, 0.26 * S]]) {
            const ins = makeMesh('panto_insulator', insGeo, matSteel);
            ins.position.set(ix, pantoBaseY + 0.05 * S, pantoZ + iz);
            chassisPivot.add(ins);
        }
        insGeo.dispose();

        const pantoBasePivot = markNamedPart(mountPivotAtLocal('pantograph_base_pivot', chassisPivot, [0, pantoBaseY + 0.18 * S, pantoZ - 0.22 * S], {
            role: 'pantograph_lower', axes: ['x'], limitsDeg: { x: [-28, 12] }
        }));
        const pantoLowerHost = makeOffsetGroup(pantoBasePivot, 'panto_lower_offset', { rot: [-pantoFoldRad, 0, 0] });
        const lowerArmEnd = [0, 0.42 * S, 0.56 * S];
        makeStrutBetween('panto_lower_arm', [0, 0, 0], lowerArmEnd, [0.032 * S, 0.026 * S], matSteel, { embed: 0.02 * S, parent: pantoLowerHost });
        const kneeJoint = makeMesh('panto_knee_knuckle', makeRoundedBox(0.14 * S, 0.08 * S, 0.08 * S, 0.02 * S, 1, 2.5), matTrim);
        kneeJoint.position.set(...lowerArmEnd);
        pantoLowerHost.add(kneeJoint);

        const pantoUpperPivot = markNamedPart(mountPivotAtLocal('pantograph_upper_pivot', pantoLowerHost, lowerArmEnd, {
            role: 'pantograph_upper', axes: ['x'], limitsDeg: { x: [-24, 24] }
        }));
        const pantoUpperHost = makeOffsetGroup(pantoUpperPivot, 'panto_upper_offset', { rot: [pantoFoldRad * 1.9, 0, 0] });
        const panPos = [0, 0.36 * S, -0.52 * S];
        makeStrutBetween('panto_upper_arm_l', [-0.04 * S, 0, 0], [-0.14 * S, panPos[1], panPos[2]], 0.020 * S, matSteel, { embed: 0.02 * S, parent: pantoUpperHost });
        makeStrutBetween('panto_upper_arm_r', [0.04 * S, 0, 0], [0.14 * S, panPos[1], panPos[2]], 0.020 * S, matSteel, { embed: 0.02 * S, parent: pantoUpperHost });

        const panHead = makeMesh('panto_collector_head', bakeConvexEdgeHighlight(makeRoundedBox(1.12 * S, 0.048 * S, 0.18 * S, 0.012 * S, 2, 2.5)), matCopper);
        panHead.position.set(...panPos);
        const panStrip = makeMesh('panto_carbon_strip', makeRoundedBox(0.96 * S, 0.024 * S, 0.08 * S, 0.006 * S, 1, 2.6), matTrim);
        panStrip.position.set(0, panPos[1] + 0.028 * S, panPos[2]);
        pantoUpperHost.add(panHead, panStrip);
    }

    // 7. Rear Inter-Car Articulated Gangway Diaphragm, Coupler & Taillights (Back-3/4 Polish)
    const rearWallZ = -L.halfL;
    for (let i = 0; i < 4; i++) {
        const inset = i * 0.022 * S;
        const ring = makeMesh(`gangway_bellow_${i}`, makeRoundedBox(1.52 * S - inset * 2, 1.56 * S - inset * 2, 0.095 * S, 0.03 * S, 2, 2.4), i % 2 === 0 ? matRubber : matTrim);
        ring.position.set(0, L.floorY + 0.92 * S, rearWallZ - 0.04 * S - i * 0.082 * S);
        chassisPivot.add(ring);
    }
    const gangwayDoor = makeMesh('gangway_end_door', makeRecessedPanel(0.92 * S, 1.38 * S, 0.08 * S, 0.05 * S, 0.04 * S, 0.01 * S, { upAxis: '-z' }), matSteel);
    gangwayDoor.position.set(0, L.floorY + 0.92 * S, rearWallZ - 0.34 * S);
    const couplerHead = makeMesh('rear_coupler_head', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.22 * S, 0.36 * S, 0.03 * S, 2, 2.4)), matBogie);
    couplerHead.position.set(0, L.couplerY, rearWallZ - 0.14 * S);
    chassisPivot.add(gangwayDoor, couplerHead);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.14 * S, 0.44 * S, 0.07 * S, 0.022 * S, 0.032 * S, 0.008 * S, { upAxis: '-z' }), matTrim);
        tlBezel.position.set(sgn * (L.halfW - 0.24 * S), L.beltlineY - 0.04 * S, rearWallZ + 0.02 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.08 * S, 0.36 * S, 0.026 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * (L.halfW - 0.24 * S), L.beltlineY - 0.04 * S, rearWallZ - 0.018 * S);

        const hosePts = [
            [sgn * 0.34 * S, L.couplerY + 0.06 * S, rearWallZ + 0.02 * S],
            [sgn * 0.30 * S, L.couplerY - 0.14 * S, rearWallZ - 0.18 * S],
            [sgn * 0.16 * S, L.couplerY - 0.06 * S, rearWallZ - 0.24 * S]
        ];
        const brakeHose = makeMesh(`rear_brake_hose_${tag}`, makeTaperedTube(hosePts, 0.024 * S, 8, 6), matRubber);
        chassisPivot.add(tlBezel, tlLens, brakeHose);
    }

    // 8. Front & Rear Articulated Rail Bogies + 8 Flanged Steel Rail Wheels (aoAxis: 'radial_x')
    const railWheelGeo = makeLatheProfile([
        [0, -L.wheelThick * 0.5],
        [L.rWheel * 1.07, -L.wheelThick * 0.5],
        [L.rWheel * 1.07, -L.wheelThick * 0.30],
        [L.rWheel, -L.wheelThick * 0.24],
        [L.rWheel * 0.98, L.wheelThick * 0.5],
        [0, L.wheelThick * 0.5]
    ], 18);
    railWheelGeo.rotateZ(Math.PI * 0.5);

    const wheelHubGeo = makeLatheProfile([
        [0, -L.wheelThick * 0.58],
        [L.rWheel * 0.56, -L.wheelThick * 0.58],
        [L.rWheel * 0.62, 0],
        [L.rWheel * 0.56, L.wheelThick * 0.58],
        [0, L.wheelThick * 0.58]
    ], 14);
    wheelHubGeo.rotateZ(Math.PI * 0.5);

    for (const [bTag, bZ] of [['f', L.frontBogieZ], ['r', L.rearBogieZ]]) {
        const bogiePivot = markNamedPart(mountPivotAtLocal(`bogie_${bTag}_pivot`, chassisPivot, [0, L.rWheel, bZ], {
            role: 'rail_bogie_yaw', axes: ['y'], limitsDeg: { y: [-12, 12] }
        }));

        const bolster = makeMesh(`bogie_bolster_${bTag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.railHalfW * 2.28, 0.22 * S, 0.44 * S, 0.03 * S, 2, 2.4)), matBogie);
        bolster.position.set(0, 0.18 * S, 0);
        bogiePivot.add(bolster);

        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const sideBeam = makeMesh(`bogie_sideframe_${bTag}${sideTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.18 * S, L.bogieHalfSpan * 2.45, 0.025 * S, 2, 2.4)), matBogie);
            sideBeam.position.set(sgn * (L.railHalfW + 0.18 * S), 0.08 * S, 0);
            const airSpring = makeMesh(`bogie_airspring_${bTag}${sideTag}`, makeRoundedBox(0.24 * S, 0.16 * S, 0.24 * S, 0.06 * S, 2, 2.2), matRubber);
            airSpring.position.set(sgn * (L.railHalfW + 0.16 * S), 0.25 * S, 0);
            bogiePivot.add(sideBeam, airSpring);
        }

        for (const [axIdx, axZ] of [['1', L.bogieHalfSpan], ['2', -L.bogieHalfSpan]]) {
            makeStrutBetween(`bogie_axle_${bTag}${axIdx}`, [-L.railHalfW - 0.14 * S, 0, axZ], [L.railHalfW + 0.14 * S, 0, axZ], 0.052 * S, matSteel, { parent: bogiePivot });
            for (const side of ['l', 'r']) {
                const sgn = side === 'l' ? 1 : -1;
                const wPivot = mountPivotAtLocal(`wheel_${bTag}${axIdx}${side}_pivot`, bogiePivot, [sgn * L.railHalfW, 0, axZ], {
                    role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
                });
                const wGroup = makeGroup(`wheel_mesh_${bTag}${axIdx}${side}`);
                const wRim = makeMesh(`rail_wheel_${bTag}${axIdx}${side}`, railWheelGeo, matWheel);
                if (sgn < 0) wRim.rotation.y = Math.PI;
                const wHub = makeMesh(`rail_hub_${bTag}${axIdx}${side}`, wheelHubGeo, matWheelHub);
                wGroup.add(wRim, wHub);
                wPivot.add(wGroup);
            }
        }
    }
    railWheelGeo.dispose();
    wheelHubGeo.dispose();

    // 9. Surface Livery & Nose Number Decals
    mountSurfaceDecal('decal_livery_l', mainHull, matLiveryDecal, [1.56 * S, 0.39 * S], {
        face: '+x', surfaceOffset: 0.006 * S, offsetUV: [L.noseStartZ - 0.85 * S, -0.34 * S], conformToSurface: 'auto', parent: chassisPivot
    });
    mountSurfaceDecal('decal_livery_r', mainHull, matLiveryDecal, [1.56 * S, 0.39 * S], {
        face: '-x', surfaceOffset: 0.006 * S, offsetUV: [-(L.noseStartZ - 0.85 * S), -0.34 * S], conformToSurface: 'auto', parent: chassisPivot
    });
    mountSurfaceDecal('decal_nose_badge', mainHull, matNoseBadge, [0.46 * S, 0.46 * S], {
        face: '+y', surfaceOffset: 0.006 * S, offsetUV: [0, -(L.halfL - 0.92 * S)], conformToSurface: 'auto', parent: chassisPivot
    });

    // 10. Sockets & Colliders
    addSocket('driver_seat', chassisPivot, [0, L.beltlineY + 0.14 * S, L.noseStartZ + 0.06 * S], [0, 0, 0], { accepts: ['character_driver'] });
    const seatZList = [winStartZ + winLen * 0.28, winStartZ + winLen * 0.72];
    let pIdx = 1;
    for (const sz of seatZList) {
        for (const sgn of [-1, 1]) {
            addSocket(`passenger_seat_${pIdx++}`, chassisPivot, [sgn * 0.56 * S, L.floorY + 0.42 * S, sz], [0, 0, 0], { accepts: ['character_rider'] });
        }
    }
    addSocket('rear_coupler', chassisPivot, [0, L.couplerY, rearWallZ - 0.32 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider(chassisPivot, { name: 'col_train_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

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
            wheelbase: Number((L.frontBogieZ - L.rearBogieZ).toFixed(4))
        }
    });
}