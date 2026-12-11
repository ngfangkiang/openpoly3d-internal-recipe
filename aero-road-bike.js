// Asset: aero_road_bike | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | 700c Aero Carbon Road Bike
export const meta = {
    id: 'aero_road_bike',
    name: 'Aero Carbon Road Bike',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'steerable_front_fork', 'spinning_drivetrain'],
    sceneTags: ['vehicle', 'bicycle', 'road_bike', 'cycling', 'racing', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 22, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'pro_peloton', options: ['pro_peloton', 'crimson_sprint', 'stealth_carbon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wheelbase: { type: 'number', group: 'proportion', default: 1.02, min: 0.94, max: 1.10, step: 0.04 },
        hasAeroBars: { type: 'boolean', group: 'structure', default: false },
        hasTouringKit: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Pro Peloton', values: { colorway: 'pro_peloton', accentColor: '', wheelbase: 1.02, hasAeroBars: false, hasTouringKit: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Climbing Featherweight', values: { colorway: 'crimson_sprint', accentColor: '', wheelbase: 0.94, hasAeroBars: false, hasTouringKit: false, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Tour TT', values: { colorway: 'pro_peloton', accentColor: '#FF9E2C', wheelbase: 1.10, hasAeroBars: true, hasTouringKit: true, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Aero Sprint', values: { colorway: 'stealth_carbon', accentColor: '#00E5FF', wheelbase: 1.06, hasAeroBars: true, hasTouringKit: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Triathlon Pursuit', values: { colorway: 'crimson_sprint', accentColor: '#FFD166', wheelbase: 0.98, hasAeroBars: true, hasTouringKit: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cycling_helmet_aero', 'urban_bike_rack_station', 'pro_cyclist_racer', 'city_asphalt_bike_lane'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['pro_peloton', 'crimson_sprint', 'stealth_carbon'], 'pro_peloton');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wheelbase = clamp(options.wheelbase, 0.94, 1.10, 1.02);
    const hasAeroBars = options.hasAeroBars !== undefined ? Boolean(options.hasAeroBars) : false;
    const hasTouringKit = options.hasTouringKit !== undefined ? Boolean(options.hasTouringKit) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wheelbase, hasAeroBars, hasTouringKit, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        pro_peloton: { frame: '#2F6FD6', accent: '#00E5FF', carbon: '#232831', tape: '#1F242C', bottle: '#EEF5FB', light: '#FFF6E5' },
        crimson_sprint: { frame: '#C93B4B', accent: '#FF9E2C', carbon: '#20242B', tape: '#282326', bottle: '#FFF6E5', light: '#FFF6E5' },
        stealth_carbon: { frame: '#2B313B', accent: '#00E5FF', carbon: '#1A1E24', tape: '#1B1F26', bottle: '#3A414A', light: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.pro_peloton;
    const accentHex = resolveHex(accentColor, pal.accent);
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        wb: wheelbase * S,
        rWheel: 0.355 * S,
        rTire: 0.023 * S,
        rimDepth: 0.052 * S,
        rimHalfW: 0.015 * S,
        rHub: 0.024 * S,
        rRotor: 0.082 * S,
        frontAxleZ: wheelbase * 0.52 * S,
        rearAxleZ: -wheelbase * 0.48 * S,
        bbZ: (-wheelbase * 0.48 + 0.415) * S,
        bbY: (0.355 - 0.068) * S,
        seatClusterZ: (-wheelbase * 0.48 + 0.268) * S,
        seatClusterY: (0.355 - 0.068 + 0.515) * S,
        saddleZ: (-wheelbase * 0.48 + 0.215) * S,
        saddleY: (0.355 - 0.068 + 0.695) * S,
        headBotZ: (wheelbase * 0.52 - 0.118) * S,
        headBotY: (0.355 + 0.362) * S,
        headTopZ: (wheelbase * 0.52 - 0.165) * S,
        headTopY: (0.355 + 0.528) * S,
        barZ: (wheelbase * 0.52 - 0.052) * S,
        barY: (0.355 + 0.562) * S,
        barHalfW: 0.212 * S,
        rChainringOuter: 0.106 * S,
        rChainringInner: 0.078 * S,
        crankLen: 0.172 * S,
        crankOffsetX: 0.072 * S,
        rearDropoutHalfW: 0.068 * S,
        frontDropoutHalfW: 0.052 * S,
        hasAeroBars,
        hasTouringKit
    });

    const matFrame = makeMat('mat_bike_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.18, metalness: 0.16, hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.10
    });
    const matAccent = makeMat('mat_bike_accent', 'cloth_accent', {
        color: accentHex, roughness: 0.24, metalness: 0.12, hdrClearcoat: 0.65
    });
    const matCarbon = makeMat('mat_bike_carbon', 'secondary_trim', {
        color: pal.carbon, roughness: 0.42, metalness: 0.08, microKind: 'carbon_weave'
    });
    const matTape = makeMat('mat_bike_tape', 'secondary_trim', {
        color: pal.tape, roughness: 0.84, metalness: 0.02, microKind: 'leather'
    });
    const matTire = makeMat('mat_bike_tire', 'secondary_trim', {
        color: '#1D2127', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_bike_rim', 'secondary_trim', {
        color: pal.carbon, roughness: 0.34, metalness: 0.10, microKind: 'carbon_weave', aoAxis: 'radial_x'
    });
    const matRimStripe = makeMat('mat_bike_rim_stripe', 'cloth_accent', {
        color: accentHex, roughness: 0.26, metalness: 0.14, aoAxis: 'radial_x'
    });
    const matAlloy = makeMat('mat_bike_alloy', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matAlloyWheel = makeMat('mat_bike_alloy_wheel', 'metal_hardware', {
        color: '#C2CDD8', roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matDarkMetal = makeMat('mat_bike_dark_metal', 'metal_hardware', {
        color: '#3A414A', roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86
    });
    const matBottle = makeMat('mat_bike_bottle', 'primary_surface', {
        color: pal.bottle, roughness: 0.44, metalness: 0.04
    });
    const matHeadlight = makeMat('mat_bike_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.10, metalness: 0.06,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matTaillight = makeMat('mat_bike_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.12, metalness: 0.06,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.24,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });

    const matGpsScreen = makeCanvasDecal('mat_bike_gps_screen', (ctx, w, h) => {
        ctx.fillStyle = '#0D1520';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 104px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('42.8', w * 0.5, h * 0.34, w - 48);
        ctx.fillStyle = '#9BB4CC';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('KM/H', w * 0.5, h * 0.45, w - 48);
        ctx.strokeStyle = '#25394D';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(28, h * 0.52);
        ctx.lineTo(w - 28, h * 0.52);
        ctx.stroke();
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('312W', 36, h * 0.70, w * 0.44);
        ctx.fillStyle = '#56E39F';
        ctx.textAlign = 'right';
        ctx.fillText('94RPM', w - 36, h * 0.70, w * 0.44);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(40, h * 0.88);
        ctx.lineTo(w * 0.32, h * 0.80);
        ctx.lineTo(w * 0.58, h * 0.85);
        ctx.lineTo(w - 40, h * 0.76);
        ctx.stroke();
    }, {
        width: 512, height: 512, roughness: 0.14, metalness: 0.08, transparent: false,
        emissive: '#38BDF8', emissiveIntensity: nightMode ? 1.15 : 0.35,
        dayEmissive: '#38BDF8', dayEmissiveIntensity: 0.35,
        nightEmissive: '#38BDF8', nightEmissiveIntensity: 1.15, nightUseAccent: false
    });

    const matHeadBadge = makeCanvasDecal('mat_bike_head_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#181C24';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 16);
        ctx.lineTo(w - 24, h * 0.28);
        ctx.lineTo(w * 0.82, h - 24);
        ctx.lineTo(w * 0.5, h - 10);
        ctx.lineTo(w * 0.18, h - 24);
        ctx.lineTo(24, h * 0.28);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 92px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('V1', w * 0.5, h * 0.62, w - 70);
    }, { width: 256, height: 256, roughness: 0.25, metalness: 0.42, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.pro_peloton;
        const ax = rHex(applied.accentColor, p.accent);
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_bike_frame) matByName.mat_bike_frame.color.set(p.frame);
        if (matByName.mat_bike_accent) matByName.mat_bike_accent.color.set(ax);
        if (matByName.mat_bike_rim_stripe) matByName.mat_bike_rim_stripe.color.set(ax);
        if (matByName.mat_bike_carbon) matByName.mat_bike_carbon.color.set(p.carbon);
        if (matByName.mat_bike_rim) matByName.mat_bike_rim.color.set(p.carbon);
        if (matByName.mat_bike_tape) matByName.mat_bike_tape.color.set(p.tape);
        if (matByName.mat_bike_bottle) matByName.mat_bike_bottle.color.set(p.bottle);
        if (matByName.mat_bike_headlight) {
            matByName.mat_bike_headlight.color.set(lx);
            setDayEmissive(matByName.mat_bike_headlight, lx, 0.28);
            setNightEmissive(matByName.mat_bike_headlight, lx, 1.65);
        }
        if (matByName.mat_bike_taillight) {
            setDayEmissive(matByName.mat_bike_taillight, '#FF2A3C', 0.24);
            setNightEmissive(matByName.mat_bike_taillight, '#FF2A3C', 1.55);
        }
        if (matByName.mat_bike_gps_screen) {
            setDayEmissive(matByName.mat_bike_gps_screen, '#38BDF8', 0.35);
            setNightEmissive(matByName.mat_bike_gps_screen, '#38BDF8', 1.15);
        }
    });

    // ---- Shared Wheel Builder (Radial-X AO Safe) ----
    const tireSeg = lodSeg(28, 16);
    const tireRing = lodSeg(10, 8);
    const rTireCenter = L.rWheel - L.rTire;
    const tirePts = [];
    for (let i = 0; i <= tireRing; i++) {
        const a = (i / tireRing) * Math.PI * 2;
        tirePts.push([rTireCenter + Math.cos(a) * L.rTire, Math.sin(a) * L.rTire * 0.94]);
    }
    const tireGeo = makeLatheProfile(tirePts, tireSeg);
    tireGeo.rotateZ(Math.PI * 0.5);

    const rRimOuter = L.rWheel - L.rTire * 1.65;
    const rRimInner = rRimOuter - L.rimDepth;
    const rimPts = [
        [rRimOuter, -L.rimHalfW],
        [rRimOuter, L.rimHalfW],
        [rRimOuter - L.rimDepth * 0.38, L.rimHalfW * 0.92],
        [rRimInner + 0.005 * S, L.rimHalfW * 0.36],
        [rRimInner, 0],
        [rRimInner + 0.005 * S, -L.rimHalfW * 0.36],
        [rRimOuter - L.rimDepth * 0.38, -L.rimHalfW * 0.92],
        [rRimOuter, -L.rimHalfW]
    ];
    const rimGeo = makeLatheProfile(rimPts, tireSeg);
    rimGeo.rotateZ(Math.PI * 0.5);

    const rStripe = rRimInner + L.rimDepth * 0.45;
    const stripePts = [
        [rStripe + 0.007 * S, -L.rimHalfW * 0.96],
        [rStripe + 0.007 * S, L.rimHalfW * 0.96],
        [rStripe - 0.007 * S, L.rimHalfW * 0.84],
        [rStripe - 0.007 * S, -L.rimHalfW * 0.84],
        [rStripe + 0.007 * S, -L.rimHalfW * 0.96]
    ];
    const stripeGeo = makeLatheProfile(stripePts, tireSeg);
    stripeGeo.rotateZ(Math.PI * 0.5);

    const hubGeo = makeLatheProfile([
        [0, -0.052 * S], [0.015 * S, -0.052 * S], [0.015 * S, -0.036 * S],
        [L.rHub, -0.034 * S], [L.rHub, -0.028 * S], [0.014 * S, -0.025 * S],
        [0.014 * S, 0.025 * S], [L.rHub, 0.028 * S], [L.rHub, 0.034 * S],
        [0.015 * S, 0.036 * S], [0.015 * S, 0.052 * S], [0, 0.052 * S]
    ], lodSeg(14, 10));
    hubGeo.rotateZ(Math.PI * 0.5);

    const rotorGeo = makeLatheProfile([
        [0, -0.003 * S], [L.rRotor, -0.003 * S], [L.rRotor, 0.003 * S], [0, 0.003 * S]
    ], lodSeg(18, 12));
    rotorGeo.rotateZ(Math.PI * 0.5);

    const valveGeo = makeLatheProfile([
        [0, 0], [0.0035 * S, 0], [0.0035 * S, 0.032 * S], [0.002 * S, 0.038 * S], [0, 0.038 * S]
    ], 6);

    function mountRoadWheel(tag, parentPivot, isRear) {
        parentPivot.add(makeMesh(`wheel_tire_${tag}`, tireGeo, matTire));
        parentPivot.add(makeMesh(`wheel_rim_${tag}`, rimGeo, matRim));
        parentPivot.add(makeMesh(`wheel_rim_stripe_${tag}`, stripeGeo, matRimStripe, false));
        parentPivot.add(makeMesh(`wheel_hub_${tag}`, hubGeo, matAlloyWheel));

        const rotor = makeMesh(`wheel_rotor_${tag}`, rotorGeo, matAlloyWheel);
        rotor.position.set(0.038 * S, 0, 0);
        parentPivot.add(rotor);

        const valve = makeMesh(`wheel_valve_${tag}`, valveGeo, matAlloyWheel, false);
        valve.position.set(0, -rRimInner + 0.006 * S, 0);
        parentPivot.add(valve);

        const spokeCount = 10;
        for (let i = 0; i < spokeCount; i++) {
            const ang = (i / spokeCount) * Math.PI * 2;
            const flX = (i % 2 === 0 ? 1 : -1) * 0.028 * S;
            const pA = [flX, Math.cos(ang) * (L.rHub * 0.86), Math.sin(ang) * (L.rHub * 0.86)];
            const angB = ang + (i % 2 === 0 ? 0.24 : -0.24);
            const pB = [0, Math.cos(angB) * (rRimInner + 0.008 * S), Math.sin(angB) * (rRimInner + 0.008 * S)];
            makeStrutBetween(`spoke_${tag}_${i}`, pA, pB, 0.0026 * S, matAlloyWheel, {
                embed: 0.008 * S, radialSeg: 5, shadow: false, parent: parentPivot
            });
        }

        if (isRear) {
            const cogSpec = [[0.062 * S, -0.026 * S], [0.048 * S, -0.034 * S], [0.035 * S, -0.042 * S]];
            cogSpec.forEach(([rCog, xPos], idx) => {
                const cGeo = makeLatheProfile([[0, -0.0035 * S], [rCog, -0.0035 * S], [rCog, 0.0035 * S], [0, 0.0035 * S]], 14);
                cGeo.rotateZ(Math.PI * 0.5);
                const cog = makeMesh(`rear_cassette_cog_${idx}`, cGeo, matAlloyWheel);
                cog.position.set(xPos, 0, 0);
                parentPivot.add(cog);
                cGeo.dispose();
            });
        }
    }

    // ---- 1. Single-Root Chassis Pivot & Carbon Aero Frame ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-18, 18] }
    }));

    const bbGeo = makeLatheProfile([
        [0, -0.044 * S], [0.030 * S, -0.044 * S], [0.032 * S, -0.038 * S],
        [0.032 * S, 0.038 * S], [0.030 * S, 0.044 * S], [0, 0.044 * S]
    ], 14);
    bbGeo.rotateZ(Math.PI * 0.5);
    const bbShell = markNamedPart(makeMesh('frame_bb_shell', bbGeo, matFrame));
    bbShell.position.set(0, L.bbY, L.bbZ);
    chassisPivot.add(bbShell);
    bbGeo.dispose();

    const headTubeGeo = makeTaperedTube(
        [[0, L.headBotY - 0.012 * S, L.headBotZ + 0.004 * S], [0, L.headTopY + 0.012 * S, L.headTopZ - 0.004 * S]],
        [0.028 * S, 0.025 * S], 8, 12, { profile: 'd_trim', aspect: 1.32, normalHint: [0, 0, 1] }
    );
    const headTube = markNamedPart(makeMesh('frame_head_tube', headTubeGeo, matFrame));
    chassisPivot.add(headTube);
    headTubeGeo.dispose();
    mountSurfaceDecal('frame_head_badge_decal', headTube, matHeadBadge, [0.036 * S, 0.048 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: chassisPivot
    });

    const downTubeGeo = makeTaperedTube(
        [[0, L.bbY + 0.006 * S, L.bbZ + 0.010 * S], [0, L.headBotY + 0.028 * S, L.headBotZ - 0.008 * S]],
        [0.031 * S, 0.027 * S], 10, 12, { profile: 'd_trim', aspect: 1.55, normalHint: [0, 1, 0] }
    );
    const topTubeGeo = makeTaperedTube(
        [[0, L.seatClusterY - 0.018 * S, L.seatClusterZ + 0.006 * S], [0, L.headTopY - 0.022 * S, L.headTopZ - 0.004 * S]],
        [0.021 * S, 0.025 * S], 10, 12, { profile: 'd_trim', aspect: 1.25, normalHint: [0, 1, 0] }
    );
    const seatTubeGeo = makeTaperedTube(
        [[0, L.bbY + 0.008 * S, L.bbZ], [0, L.seatClusterY + 0.012 * S, L.seatClusterZ]],
        [0.026 * S, 0.022 * S], 10, 12, { profile: 'd_trim', aspect: 1.48, normalHint: [0, 0, 1] }
    );
    const downStripeGeo = makeTaperedTube(
        [[0, L.bbY + 0.13 * S, L.bbZ + 0.13 * S], [0, L.headBotY - 0.06 * S, L.headBotZ - 0.09 * S]],
        [0.033 * S, 0.030 * S], 8, 10, { profile: 'd_trim', aspect: 1.50, normalHint: [0, 1, 0] }
    );
    chassisPivot.add(
        markNamedPart(makeMesh('frame_down_tube', downTubeGeo, matFrame)),
        markNamedPart(makeMesh('frame_top_tube', topTubeGeo, matFrame)),
        markNamedPart(makeMesh('frame_seat_tube', seatTubeGeo, matFrame)),
        makeMesh('frame_accent_band', downStripeGeo, matAccent)
    );
    downTubeGeo.dispose();
    topTubeGeo.dispose();
    seatTubeGeo.dispose();
    downStripeGeo.dispose();

    // Dropped Aero Seatstays & Asymmetric Chainstays
    const stayTopY = L.seatClusterY - 0.092 * S;
    const stayTopZ = L.seatClusterZ + 0.024 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const seatStayGeo = makeTaperedTube([
            [sgn * 0.014 * S, stayTopY, stayTopZ],
            [sgn * L.rearDropoutHalfW * 0.86, L.rWheel + 0.18 * S, L.rearAxleZ + 0.12 * S],
            [sgn * L.rearDropoutHalfW, L.rWheel, L.rearAxleZ]
        ], [0.011 * S, 0.010 * S, 0.012 * S], 10, 8, { profile: 'round' });
        const chainStayGeo = makeTaperedTube([
            [sgn * 0.028 * S, L.bbY - 0.004 * S, L.bbZ - 0.008 * S],
            [sgn * L.rearDropoutHalfW * 0.92, L.bbY + 0.018 * S, L.rearAxleZ + 0.16 * S],
            [sgn * L.rearDropoutHalfW, L.rWheel, L.rearAxleZ]
        ], [0.018 * S, 0.015 * S, 0.013 * S], 10, 8, { profile: 'd_trim', aspect: 1.4, normalHint: [0, 1, 0] });
        chassisPivot.add(
            makeMesh(`frame_seatstay_${tag}`, seatStayGeo, matFrame),
            makeMesh(`frame_chainstay_${tag}`, chainStayGeo, matCarbon)
        );
        seatStayGeo.dispose();
        chainStayGeo.dispose();
    }

    makeStrutBetween('rear_thru_axle', [-L.rearDropoutHalfW - 0.008 * S, L.rWheel, L.rearAxleZ], [L.rearDropoutHalfW + 0.008 * S, L.rWheel, L.rearAxleZ], 0.010 * S, matDarkMetal, { parent: chassisPivot });

    // Rear Disc Brake Caliper (Left +X) & Rear LED Tail Light
    const rearCaliper = makeMesh('rear_brake_caliper', bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.044 * S, 0.056 * S, 0.006 * S, 2, 2.5)), matDarkMetal);
    rearCaliper.position.set(L.rearDropoutHalfW - 0.016 * S, L.rWheel + 0.062 * S, L.rearAxleZ + 0.052 * S);
    chassisPivot.add(rearCaliper);

    const tailHousing = makeMesh('rear_taillight_housing', makeRoundedBox(0.026 * S, 0.058 * S, 0.028 * S, 0.006 * S, 2, 2.4), matDarkMetal);
    tailHousing.position.set(0, L.seatClusterY + 0.055 * S, L.seatClusterZ - 0.032 * S);
    const tailLens = makeMesh('rear_taillight_lens', makeRoundedBox(0.018 * S, 0.044 * S, 0.012 * S, 0.004 * S, 1, 2.6), matTaillight, false);
    tailLens.position.set(0, L.seatClusterY + 0.055 * S, L.seatClusterZ - 0.045 * S);
    chassisPivot.add(tailHousing, tailLens);

    // ---- 2. Aero Seatpost & Sculpted Road Saddle ----
    const seatpostGeo = makeTaperedTube(
        [[0, L.seatClusterY - 0.025 * S, L.seatClusterZ + 0.006 * S], [0, L.saddleY - 0.036 * S, L.saddleZ + 0.010 * S]],
        [0.017 * S, 0.016 * S], 8, 10, { profile: 'd_trim', aspect: 1.55, normalHint: [0, 0, 1] }
    );
    const seatpost = markNamedPart(makeMesh('aero_seatpost', seatpostGeo, matCarbon));
    seatpostGeo.dispose();

    const saddleClamp = makeMesh('saddle_clamp', makeRoundedBox(0.036 * S, 0.026 * S, 0.044 * S, 0.006 * S, 2, 2.5), matDarkMetal);
    saddleClamp.position.set(0, L.saddleY - 0.030 * S, L.saddleZ + 0.006 * S);

    const saddlePts = [
        [-0.072 * S, -0.125 * S], [0.072 * S, -0.125 * S],
        [0.068 * S, -0.055 * S], [0.028 * S, 0.025 * S],
        [0.016 * S, 0.135 * S], [-0.016 * S, 0.135 * S],
        [-0.028 * S, 0.025 * S], [-0.068 * S, -0.055 * S]
    ];
    const saddleGeo = makeBeveledExtrude(saddlePts, 0.022 * S, 0.009 * S, { axis: 'y', cornerRadius: 0.018 * S, bevelSegments: 2 });
    const saddle = markNamedPart(makeMesh('road_saddle', saddleGeo, matTape));
    saddle.position.set(0, L.saddleY - 0.004 * S, L.saddleZ + 0.008 * S);
    saddleGeo.dispose();
    chassisPivot.add(seatpost, saddleClamp, saddle);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(`saddle_rail_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.022 * S, L.saddleY - 0.026 * S, L.saddleZ - 0.055 * S],
            [sgn * 0.016 * S, L.saddleY - 0.012 * S, L.saddleZ + 0.075 * S],
            0.004 * S, matAlloy, { parent: chassisPivot }
        );
    }

    // ---- 3. Rear Wheel Pivot ----
    const rearWheelPivot = markNamedPart(mountPivotAtLocal('wheel_rear_pivot', chassisPivot, [0, L.rWheel, L.rearAxleZ], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    mountRoadWheel('rear', rearWheelPivot, true);

    // ---- 4. Drivetrain: Crankset, Chainrings, Pedals, Chain & Derailleurs ----
    const crankPivot = markNamedPart(mountPivotAtLocal('crank_pivot', chassisPivot, [0, L.bbY, L.bbZ], {
        role: 'crank_spin', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));

    const ringOuterGeo = makeLatheProfile([
        [L.rChainringOuter * 0.62, -0.004 * S], [L.rChainringOuter, -0.004 * S],
        [L.rChainringOuter, 0.004 * S], [L.rChainringOuter * 0.62, 0.004 * S],
        [L.rChainringOuter * 0.62, -0.004 * S]
    ], 24);
    ringOuterGeo.rotateZ(Math.PI * 0.5);
    const ringOuter = markNamedPart(makeMesh('chainring_outer', ringOuterGeo, matDarkMetal));
    ringOuter.position.set(-0.048 * S, 0, 0);
    ringOuterGeo.dispose();

    const ringInnerGeo = makeLatheProfile([
        [L.rChainringInner * 0.60, -0.003 * S], [L.rChainringInner, -0.003 * S],
        [L.rChainringInner, 0.003 * S], [L.rChainringInner * 0.60, 0.003 * S],
        [L.rChainringInner * 0.60, -0.003 * S]
    ], 20);
    ringInnerGeo.rotateZ(Math.PI * 0.5);
    const ringInner = makeMesh('chainring_inner', ringInnerGeo, matAlloy);
    ringInner.position.set(-0.040 * S, 0, 0);
    ringInnerGeo.dispose();

    const spiderGeo = makeRoundedBox(0.012 * S, L.rChainringOuter * 1.48, L.rChainringOuter * 1.48, 0.010 * S, 2, 2.4);
    const spider = makeMesh('crank_spider', spiderGeo, matCarbon);
    spider.position.set(-0.052 * S, 0, 0);
    spiderGeo.dispose();
    crankPivot.add(ringOuter, ringInner, spider);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const dirZ = sgn > 0 ? -1 : 1;
        const arm = makeMesh(`crank_arm_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.032 * S, L.crankLen, 0.006 * S, 2, 2.6)), matCarbon);
        arm.position.set(sgn * L.crankOffsetX, 0, dirZ * L.crankLen * 0.44);
        const pedalAxle = makeStrutBetween(`pedal_axle_${tag}`,
            [sgn * L.crankOffsetX, 0, dirZ * L.crankLen * 0.86],
            [sgn * (L.crankOffsetX + 0.058 * S), 0, dirZ * L.crankLen * 0.86],
            0.006 * S, matAlloy, { parent: crankPivot }
        );
        const pedalBody = makeMesh(`pedal_${tag}`, makeRoundedBox(0.068 * S, 0.016 * S, 0.088 * S, 0.005 * S, 2, 2.5), matDarkMetal);
        pedalBody.position.set(sgn * (L.crankOffsetX + 0.046 * S), 0, dirZ * L.crankLen * 0.86);
        crankPivot.add(arm, pedalAxle, pedalBody);
    }

    // Chain Runs & Rear/Front Derailleurs (Right -X Side)
    const chainX = -0.046 * S;
    makeStrutBetween('chain_run_upper',
        [chainX, L.bbY + L.rChainringOuter * 0.94, L.bbZ],
        [chainX + 0.008 * S, L.rWheel + 0.046 * S, L.rearAxleZ],
        0.0055 * S, matAlloy, { radialSeg: 6, parent: chassisPivot }
    );
    makeStrutBetween('chain_run_lower',
        [chainX, L.bbY - L.rChainringOuter * 0.92, L.bbZ],
        [chainX + 0.004 * S, L.rWheel - 0.095 * S, L.rearAxleZ - 0.010 * S],
        0.0055 * S, matAlloy, { radialSeg: 6, parent: chassisPivot }
    );

    const rearDerailleur = makeMesh('rear_derailleur_cage', makeRoundedBox(0.022 * S, 0.098 * S, 0.036 * S, 0.006 * S, 2, 2.4), matDarkMetal);
    rearDerailleur.position.set(-L.rearDropoutHalfW + 0.012 * S, L.rWheel - 0.055 * S, L.rearAxleZ - 0.010 * S);
    const frontDerailleur = makeMesh('front_derailleur', makeRoundedBox(0.024 * S, 0.058 * S, 0.062 * S, 0.006 * S, 2, 2.4), matDarkMetal);
    frontDerailleur.position.set(-0.042 * S, L.bbY + L.rChainringOuter + 0.018 * S, L.bbZ - 0.032 * S);
    chassisPivot.add(rearDerailleur, frontDerailleur);

    // ---- 5. Optional Touring / Hydration & Telemetry Kit ----
    if (L.hasTouringKit) {
        const bottleGeo = makeLatheProfile([
            [0, 0], [0.034 * S, 0], [0.036 * S, 0.02 * S], [0.036 * S, 0.145 * S],
            [0.028 * S, 0.165 * S], [0.033 * S, 0.185 * S], [0.033 * S, 0.198 * S],
            [0.014 * S, 0.205 * S], [0.011 * S, 0.222 * S], [0, 0.222 * S]
        ], 14);

        const dtBottle = makeMesh('water_bottle_downtube', bottleGeo, matBottle);
        dtBottle.position.set(0, L.bbY + 0.125 * S, L.bbZ + 0.165 * S);
        dtBottle.rotation.x = 0.72;
        const dtCage = makeMesh('bottle_cage_downtube', makeRoundedBox(0.080 * S, 0.088 * S, 0.080 * S, 0.012 * S, 2, 2.4), matCarbon);
        dtCage.position.set(0, L.bbY + 0.155 * S, L.bbZ + 0.195 * S);
        dtCage.rotation.x = 0.72;

        const stBottle = makeMesh('water_bottle_seattube', bottleGeo, matBottle);
        stBottle.position.set(0, L.bbY + 0.155 * S, L.bbZ - 0.008 * S);
        stBottle.rotation.x = -0.26;
        const stCage = makeMesh('bottle_cage_seattube', makeRoundedBox(0.080 * S, 0.088 * S, 0.080 * S, 0.012 * S, 2, 2.4), matCarbon);
        stCage.position.set(0, L.bbY + 0.195 * S, L.bbZ - 0.018 * S);
        stCage.rotation.x = -0.26;

        const saddleBag = makeMesh('under_saddle_bag', bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.068 * S, 0.135 * S, 0.018 * S, 2, 2.4)), matCarbon);
        saddleBag.position.set(0, L.saddleY - 0.056 * S, L.saddleZ - 0.072 * S);
        chassisPivot.add(dtBottle, dtCage, stBottle, stCage, saddleBag);
        bottleGeo.dispose();
    }

    // ---- 6. Steerable Front Fork, Aero Stem, Drop Handlebars & Front Wheel ----
    const steerPivot = markNamedPart(mountPivotAtLocal('steer_front_pivot', chassisPivot, [0, L.headBotY, L.headBotZ], {
        role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-38, 38] }
    }));

    const relFrontZ = L.frontAxleZ - L.headBotZ;
    const relFrontY = L.rWheel - L.headBotY;
    const relHeadTopZ = L.headTopZ - L.headBotZ;
    const relHeadTopY = L.headTopY - L.headBotY;
    const relBarZ = L.barZ - L.headBotZ;
    const relBarY = L.barY - L.headBotY;

    const forkCrown = makeMesh('fork_crown', bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.044 * S, 0.058 * S, 0.012 * S, 2, 2.5)), matFrame);
    forkCrown.position.set(0, -0.012 * S, 0.006 * S);
    steerPivot.add(forkCrown);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bladeGeo = makeTaperedTube([
            [sgn * 0.024 * S, -0.010 * S, 0.008 * S],
            [sgn * L.frontDropoutHalfW * 0.94, relFrontY * 0.52, relFrontZ * 0.44],
            [sgn * L.frontDropoutHalfW, relFrontY, relFrontZ]
        ], [0.019 * S, 0.016 * S, 0.013 * S], 10, 10, { profile: 'd_trim', aspect: 1.65, normalHint: [0, 0, 1] });
        steerPivot.add(makeMesh(`fork_blade_${tag}`, bladeGeo, matFrame));
        bladeGeo.dispose();
    }

    makeStrutBetween('front_thru_axle', [-L.frontDropoutHalfW - 0.008 * S, relFrontY, relFrontZ], [L.frontDropoutHalfW + 0.008 * S, relFrontY, relFrontZ], 0.010 * S, matDarkMetal, { parent: steerPivot });

    const frontCaliper = makeMesh('front_brake_caliper', bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.048 * S, 0.054 * S, 0.006 * S, 2, 2.5)), matDarkMetal);
    frontCaliper.position.set(L.frontDropoutHalfW - 0.014 * S, relFrontY + 0.055 * S, relFrontZ - 0.050 * S);
    steerPivot.add(frontCaliper);

    // Aero Spacer Stack, Integrated Stem & Road Drop Handlebars
    const spacerGeo = makeTaperedTube(
        [[0, relHeadTopY - 0.008 * S, relHeadTopZ + 0.002 * S], [0, relBarY + 0.004 * S, relHeadTopZ - 0.012 * S]],
        [0.021 * S, 0.019 * S], 6, 10, { profile: 'd_trim', aspect: 1.35, normalHint: [0, 0, 1] }
    );
    const stemGeo = makeTaperedTube(
        [[0, relBarY - 0.004 * S, relHeadTopZ - 0.010 * S], [0, relBarY, relBarZ]],
        [0.020 * S, 0.018 * S], 8, 10, { profile: 'rect', aspect: 1.25, normalHint: [0, 1, 0] }
    );
    const barCenterGeo = makeTaperedTube(
        [[-L.barHalfW, relBarY, relBarZ], [0, relBarY, relBarZ], [L.barHalfW, relBarY, relBarZ]],
        [0.015 * S, 0.019 * S, 0.015 * S], 10, 10, { profile: 'd_trim', aspect: 1.35, normalHint: [0, 0, 1] }
    );
    steerPivot.add(
        makeMesh('steerer_spacer_stack', spacerGeo, matCarbon),
        markNamedPart(makeMesh('aero_stem', stemGeo, matCarbon)),
        markNamedPart(makeMesh('handlebar_tops', barCenterGeo, matCarbon))
    );
    spacerGeo.dispose();
    stemGeo.dispose();
    barCenterGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const xW = sgn * L.barHalfW;
        const dropGeo = makeTaperedTube([
            [xW * 0.96, relBarY, relBarZ],
            [xW, relBarY - 0.004 * S, relBarZ + 0.072 * S],
            [xW, relBarY - 0.068 * S, relBarZ + 0.095 * S],
            [xW, relBarY - 0.128 * S, relBarZ + 0.056 * S],
            [xW, relBarY - 0.132 * S, relBarZ - 0.036 * S]
        ], [0.015 * S, 0.016 * S, 0.016 * S, 0.016 * S, 0.015 * S], 14, 10, { profile: 'round' });
        steerPivot.add(makeMesh(`handlebar_drop_${tag}`, dropGeo, matTape));
        dropGeo.dispose();

        const hood = makeMesh(`sti_hood_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.068 * S, 0.064 * S, 0.012 * S, 2, 2.4)), matTape);
        hood.position.set(xW, relBarY + 0.022 * S, relBarZ + 0.092 * S);
        hood.rotation.x = 0.24;
        const lever = makeMesh(`brake_lever_${tag}`, makeRoundedBox(0.014 * S, 0.096 * S, 0.018 * S, 0.005 * S, 2, 2.5), matDarkMetal);
        lever.position.set(xW, relBarY - 0.052 * S, relBarZ + 0.114 * S);
        lever.rotation.x = -0.18;
        steerPivot.add(hood, lever);
    }

    // Front High-Lumen LED Headlight
    const hlHousing = makeMesh('front_headlight_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.034 * S, 0.078 * S, 0.010 * S, 2, 2.5)), matDarkMetal);
    hlHousing.position.set(0, relBarY - 0.034 * S, relBarZ + 0.044 * S);
    const hlLens = makeMesh('front_headlight_lens', makeRoundedBox(0.028 * S, 0.022 * S, 0.012 * S, 0.005 * S, 1, 2.6), matHeadlight, false);
    hlLens.position.set(0, relBarY - 0.034 * S, relBarZ + 0.084 * S);
    steerPivot.add(hlHousing, hlLens);

    // Out-Front GPS Cycling Computer (When Touring Kit Active)
    if (L.hasTouringKit) {
        const gpsArm = makeMesh('gps_outfront_mount', makeRoundedBox(0.022 * S, 0.012 * S, 0.082 * S, 0.004 * S, 2, 2.4), matDarkMetal);
        gpsArm.position.set(0, relBarY + 0.010 * S, relBarZ + 0.046 * S);
        const gpsBody = makeMesh('gps_computer_body', bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.018 * S, 0.084 * S, 0.006 * S, 2, 2.5)), matDarkMetal);
        gpsBody.position.set(0, relBarY + 0.018 * S, relBarZ + 0.082 * S);
        gpsBody.rotation.x = -0.18;
        steerPivot.add(gpsArm, gpsBody);
        mountSurfaceDecal('gps_computer_screen', gpsBody, matGpsScreen, [0.044 * S, 0.068 * S], {
            face: '+y', surfaceOffset: 0.0035 * S, parent: steerPivot
        });
    }

    // Optional Time-Trial Aero Extension Bars
    if (L.hasAeroBars) {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const padX = sgn * 0.095 * S;
            const clampMesh = makeMesh(`tt_clamp_${tag}`, makeRoundedBox(0.026 * S, 0.034 * S, 0.036 * S, 0.006 * S, 2, 2.5), matDarkMetal);
            clampMesh.position.set(padX, relBarY + 0.012 * S, relBarZ);
            const armPad = makeMesh(`tt_arm_pad_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.022 * S, 0.096 * S, 0.010 * S, 2, 2.4)), matTape);
            armPad.position.set(padX, relBarY + 0.032 * S, relBarZ - 0.008 * S);
            const extGeo = makeTaperedTube([
                [padX, relBarY + 0.014 * S, relBarZ - 0.018 * S],
                [padX * 0.92, relBarY + 0.018 * S, relBarZ + 0.145 * S],
                [padX * 0.72, relBarY + 0.058 * S, relBarZ + 0.245 * S],
                [padX * 0.64, relBarY + 0.072 * S, relBarZ + 0.295 * S]
            ], [0.012 * S, 0.012 * S, 0.011 * S, 0.010 * S], 12, 8, { profile: 'round' });
            steerPivot.add(clampMesh, armPad, makeMesh(`tt_aero_extension_${tag}`, extGeo, matCarbon));
            extGeo.dispose();
        }
    }

    // Front Wheel Pivot (Child of steer_front_pivot)
    const frontWheelPivot = markNamedPart(mountPivotAtLocal('wheel_front_pivot', steerPivot, [0, relFrontY, relFrontZ], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    mountRoadWheel('front', frontWheelPivot, false);

    // Dispose shared wheel templates
    tireGeo.dispose();
    rimGeo.dispose();
    stripeGeo.dispose();
    hubGeo.dispose();
    rotorGeo.dispose();
    valveGeo.dispose();

    // ---- 7. Standard Sockets & Analytical Colliders ----
    addSocket('driver_seat', chassisPivot, [0, L.saddleY + 0.018 * S, L.saddleZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('pedal_l', crankPivot, [L.crankOffsetX + 0.046 * S, 0.012 * S, -L.crankLen * 0.86], [0, 0, 0], { accepts: ['character_foot_ik'] });
    addSocket('pedal_r', crankPivot, [-(L.crankOffsetX + 0.046 * S), 0.012 * S, L.crankLen * 0.86], [0, 0, 0], { accepts: ['character_foot_ik'] });

    addAutoCollider(chassisPivot, { name: 'col_road_bike_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(steerPivot, { name: 'col_road_bike_fork', type: 'box', parentNode: steerPivot, layer: 'vehicle' });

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