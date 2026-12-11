// Asset: urban_cargo_bike | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Dutch Long-John electric urban cargo bike with articulated front steer fork, hollow birch cargo bay, hinged weather cover, and asymmetric commuter details.

export const meta = {
    id: 'urban_cargo_bike',
    name: 'Urban Cargo Bike',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_cargo_bay'],
    sceneTags: ['vehicle', 'bicycle', 'cargo_bike', 'urban', 'electric', 'delivery', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'nordic_birch', options: ['nordic_birch', 'courier_amber', 'metro_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cargoBoxLength: { type: 'number', group: 'proportion', default: 0.88, min: 0.72, max: 1.04, step: 0.08 },
        hasCargoCover: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Nordic Birch E-Cargo', values: { colorway: 'nordic_birch', accentColor: '', cargoBoxLength: 0.88, hasCargoCover: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Open Courier', values: { colorway: 'courier_amber', accentColor: '', cargoBoxLength: 0.72, hasCargoCover: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Hauler Open Lid', values: { colorway: 'nordic_birch', accentColor: '', cargoBoxLength: 1.04, hasCargoCover: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Metro Express', values: { colorway: 'metro_slate', accentColor: '#00E5FF', cargoBoxLength: 0.96, hasCargoCover: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Bay Parcel Run', values: { colorway: 'courier_amber', accentColor: '#FF9E2C', cargoBoxLength: 0.88, hasCargoCover: false, openAmount: 0.0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['city_delivery_scooter', 'urban_bike_rack', 'city_asphalt_road', 'courier_rider_chibi'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['nordic_birch', 'courier_amber', 'metro_slate'], 'nordic_birch');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cargoBoxLength = clamp(options.cargoBoxLength, 0.72, 1.04, 0.88);
    const hasCargoCover = options.hasCargoCover !== undefined ? Boolean(options.hasCargoCover) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, cargoBoxLength, hasCargoCover, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        nordic_birch: { frame: '#2E6F5E', wood: '#D2A673', cover: '#34404A', leather: '#6B4226', accent: '#E8A838', light: '#FFF3D6', parcelA: '#C99E6B', parcelB: '#3B6EA5' },
        courier_amber: { frame: '#D97B24', wood: '#B88450', cover: '#2B3038', leather: '#4B2E1B', accent: '#FF9E2C', light: '#FFE4A3', parcelA: '#C29563', parcelB: '#2E7D5B' },
        metro_slate: { frame: '#343D4B', wood: '#8B6542', cover: '#1E242C', leather: '#3B2820', accent: '#00E5FF', light: '#00E5FF', parcelA: '#B58B5B', parcelB: '#C93B4B' }
    };
    const pal = PALETTES[colorway] || PALETTES.nordic_birch;
    const lightHex = resolveHex(accentColor, pal.light);
    const accentHex = resolveHex(accentColor, pal.accent);

    const boxLen = cargoBoxLength * S;
    const rearAxleZ = -0.82 * S;
    const bbZ = -0.34 * S;
    const boxRearZ = -0.10 * S;
    const boxFrontZ = boxRearZ + boxLen;
    const frontAxleZ = boxFrontZ + 0.25 * S;

    const L = strictLayout({
        S,
        rWheelRear: 0.34 * S,
        rWheelFront: 0.26 * S,
        tireW: 0.082 * S,
        rearAxleZ,
        frontAxleZ,
        bbZ,
        bbY: 0.31 * S,
        boxLen,
        boxW: 0.62 * S,
        boxH: 0.44 * S,
        boxWallT: 0.024 * S,
        boxBotY: 0.32 * S,
        boxTopY: 0.76 * S,
        boxFloorTopY: 0.352 * S,
        boxRearZ,
        boxFrontZ,
        boxCenterZ: (boxRearZ + boxFrontZ) * 0.5,
        seatTubeTopZ: -0.46 * S,
        seatTubeTopY: 0.78 * S,
        saddleZ: -0.49 * S,
        saddleTopY: 0.98 * S,
        stemZ: boxRearZ - 0.06 * S,
        stemTopY: 1.09 * S,
        forkCrownY: 0.56 * S,
        rackTopY: 0.75 * S,
        rackRearZ: rearAxleZ - 0.20 * S,
        rackFrontZ: rearAxleZ + 0.24 * S,
        hasCargoCover: hasCargoCover ? 1 : 0
    });

    const matFrame = makeMat('mat_bike_frame', 'primary_surface', { color: pal.frame, roughness: 0.28, metalness: 0.22, hdrClearcoat: 0.65 });
    const matWood = makeMat('mat_cargo_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood' });
    const matCover = makeMat('mat_cargo_cover', 'cloth_accent', { color: pal.cover, roughness: 0.78, metalness: 0.04, microKind: 'cloth_fold' });
    const matDarkMetal = makeMat('mat_bike_dark_metal', 'secondary_trim', { color: '#262B33', roughness: 0.44, metalness: 0.46, hdrMetalness: 0.80 });
    const matChrome = makeMat('mat_bike_chrome', 'metal_hardware', { color: '#CDD6DF', roughness: 0.18, metalness: 0.56, hdrMetalness: 0.92 });
    const matBrass = makeMat('mat_bike_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.55, hdrMetalness: 0.88 });
    const matLeather = makeMat('mat_bike_leather', 'cloth_accent', { color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matAccent = makeMat('mat_bike_accent', 'primary_surface', { color: accentHex, roughness: 0.34, metalness: 0.18 });
    const matTire = makeMat('mat_bike_tire', 'secondary_trim', { color: '#1D2127', roughness: 0.89, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_bike_rim', 'metal_hardware', { color: '#39404A', roughness: 0.32, metalness: 0.52, hdrMetalness: 0.86, aoAxis: 'radial_x' });
    const matSpoke = makeMat('mat_bike_spoke', 'metal_hardware', { color: '#C2CCD6', roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x' });
    const matRotor = makeMat('mat_bike_rotor', 'metal_hardware', { color: '#9BA6B2', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x' });
    const matCaliper = makeMat('mat_bike_caliper', 'primary_surface', { color: '#D64545', roughness: 0.30, metalness: 0.22, aoAxis: 'radial_x' });
    const matParcelA = makeMat('mat_parcel_cardboard', 'wood_natural', { color: pal.parcelA, roughness: 0.86, metalness: 0.01, microKind: 'cork' });
    const matParcelB = makeMat('mat_parcel_tote', 'cloth_accent', { color: pal.parcelB, roughness: 0.80, metalness: 0.03, microKind: 'woven_basket' });
    const matMirrorGlass = makeMat('mat_mirror_glass', 'glass_clear', { color: '#BFE4F5', roughness: 0.08, metalness: 0.45, hdrMetalness: 0.85 });
    const matHeadLight = makeMat('mat_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28, nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matAmberRefl = makeMat('mat_amber_refl', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.18, metalness: 0.08,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 0.95 : 0.15,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.15, nightEmissive: '#FF9E2C', nightEmissiveIntensity: 0.95, nightUseAccent: false
    });

    const matSideLivery = makeCanvasDecal('mat_cargo_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E252D';
        ctx.beginPath();
        ctx.roundRect(14, 22, w - 28, h - 44, 18);
        ctx.fill();
        ctx.strokeStyle = accentHex;
        ctx.lineWidth = 8;
        ctx.stroke();
        ctx.fillStyle = accentHex;
        ctx.beginPath();
        ctx.arc(82, h * 0.5, 42, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#1E252D';
        ctx.beginPath();
        ctx.moveTo(86, h * 0.5 - 24);
        ctx.lineTo(66, h * 0.5 + 4);
        ctx.lineTo(82, h * 0.5 + 4);
        ctx.lineTo(76, h * 0.5 + 26);
        ctx.lineTo(98, h * 0.5 - 4);
        ctx.lineTo(82, h * 0.5 - 4);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#F5F7FA';
        ctx.font = 'bold 46px sans-serif';
        ctx.fillText('METRO CARGO', 142, h * 0.47, w - 172);
        ctx.fillStyle = '#B8C4D0';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('E-04  ·  MAX 180 KG', 144, h * 0.72, w - 176);
    }, { width: 512, height: 224, roughness: 0.45, metalness: 0.05 });

    const matFrontBadge = makeCanvasDecal('mat_front_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#202730';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = accentHex;
        ctx.lineWidth = 10;
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('E-04', w * 0.5, h * 0.58, w * 0.72);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.12 });

    const matLcdScreen = makeCanvasDecal('mat_ebike_lcd', (ctx, w, h) => {
        ctx.fillStyle = '#0F1820';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 58px sans-serif';
        ctx.fillText('24', 24, 96, 110);
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('KM/H', 112, 92, 90);
        for (let i = 0; i < 5; i++) {
            ctx.fillStyle = i < 4 ? '#4CE08A' : '#263440';
            ctx.fillRect(24 + i * 38, 128, 30, 26);
        }
    }, {
        width: 256, height: 192, transparent: false, roughness: 0.14, metalness: 0.08,
        emissive: '#00E5FF', emissiveIntensity: nightMode ? 0.95 : 0.35,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.35, nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.95
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.nordic_birch;
        const lx = rHex(applied.accentColor, p.light);
        const ax = rHex(applied.accentColor, p.accent);
        if (matByName.mat_bike_frame) matByName.mat_bike_frame.color.set(p.frame);
        if (matByName.mat_cargo_wood) matByName.mat_cargo_wood.color.set(p.wood);
        if (matByName.mat_cargo_cover) matByName.mat_cargo_cover.color.set(p.cover);
        if (matByName.mat_bike_leather) matByName.mat_bike_leather.color.set(p.leather);
        if (matByName.mat_bike_accent) matByName.mat_bike_accent.color.set(ax);
        if (matByName.mat_parcel_cardboard) matByName.mat_parcel_cardboard.color.set(p.parcelA);
        if (matByName.mat_parcel_tote) matByName.mat_parcel_tote.color.set(p.parcelB);
        if (matByName.mat_headlight) {
            matByName.mat_headlight.color.set(lx);
            setDayEmissive(matByName.mat_headlight, lx, 0.28);
            setNightEmissive(matByName.mat_headlight, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-14, 14] }
    }));

    const buildBikeWheel = (prefix, parentPivot, rWheel, tireW, isMotorHub) => {
        const rRimOuter = rWheel - tireW * 0.56;
        const rRimInner = rRimOuter - 0.028 * S;
        const halfT = tireW * 0.5;
        const tireProfile = [
            [rRimOuter - 0.004 * S, -halfT * 0.72],
            [rWheel - tireW * 0.22, -halfT],
            [rWheel - 0.004 * S, -halfT * 0.74],
            [rWheel, -halfT * 0.32],
            [rWheel, halfT * 0.32],
            [rWheel - 0.004 * S, halfT * 0.74],
            [rWheel - tireW * 0.22, halfT],
            [rRimOuter - 0.004 * S, halfT * 0.72],
            [rRimOuter - 0.004 * S, -halfT * 0.72]
        ];
        const tireGeo = makeLatheProfile(tireProfile, 22);
        tireGeo.rotateZ(Math.PI * 0.5);
        parentPivot.add(markNamedPart(makeMesh(`${prefix}_tire`, tireGeo, matTire)));
        tireGeo.dispose();

        const rimHalfW = halfT * 0.62;
        const rimProfile = [
            [rRimInner, -rimHalfW * 0.76],
            [rRimOuter, -rimHalfW],
            [rRimOuter, rimHalfW],
            [rRimInner, rimHalfW * 0.76],
            [rRimInner, -rimHalfW * 0.76]
        ];
        const rimGeo = makeLatheProfile(rimProfile, 20);
        rimGeo.rotateZ(Math.PI * 0.5);
        parentPivot.add(makeMesh(`${prefix}_rim`, rimGeo, matRim));
        rimGeo.dispose();

        const rHub = (isMotorHub ? 0.072 : 0.036) * S;
        const hubHalfW = (isMotorHub ? 0.056 : 0.048) * S;
        const hubGeo = makeLatheProfile([
            [0, -hubHalfW], [rHub * 0.85, -hubHalfW], [rHub, -hubHalfW * 0.65],
            [rHub, hubHalfW * 0.65], [rHub * 0.85, hubHalfW], [0, hubHalfW]
        ], 14);
        hubGeo.rotateZ(Math.PI * 0.5);
        parentPivot.add(makeMesh(`${prefix}_hub`, hubGeo, isMotorHub ? matDarkMetal : matSpoke));
        hubGeo.dispose();

        const rRotor = 0.088 * S;
        const rotorGeo = makeLatheProfile([
            [0, -0.004 * S], [rRotor, -0.004 * S], [rRotor, 0.004 * S], [0, 0.004 * S]
        ], 16);
        rotorGeo.rotateZ(Math.PI * 0.5);
        const rotor = makeMesh(`${prefix}_brake_rotor`, rotorGeo, matRotor);
        rotor.position.set(hubHalfW + 0.006 * S, 0, 0);
        parentPivot.add(rotor);
        rotorGeo.dispose();

        const spokeCount = 8;
        for (let i = 0; i < spokeCount; i++) {
            const ang = (i / spokeCount) * Math.PI * 2;
            const sideSgn = i % 2 === 0 ? 1 : -1;
            const pHub = [sideSgn * hubHalfW * 0.74, Math.cos(ang) * rHub * 0.82, Math.sin(ang) * rHub * 0.82];
            const pRim = [0, Math.cos(ang + 0.14) * (rRimInner + 0.006 * S), Math.sin(ang + 0.14) * (rRimInner + 0.006 * S)];
            makeStrutBetween(`${prefix}_spoke_${i}`, pHub, pRim, 0.0045 * S, matSpoke, { embed: 0.006 * S, radialSeg: 5, parent: parentPivot });
        }
    };

    // ---- 1. Primary Long-John Hydroformed Frame ----
    const rMainTube = 0.030 * S;
    const rStay = 0.014 * S;
    const rearDropX = 0.068 * S;
    const frontHeadZ = L.frontAxleZ - 0.02 * S;

    const spineCenter = makeMesh('frame_lower_spine', makeTaperedTube([
        [0, L.bbY, L.bbZ],
        [0, L.boxBotY - 0.032 * S, L.boxRearZ + 0.06 * S],
        [0, L.boxBotY - 0.032 * S, L.boxFrontZ - 0.06 * S],
        [0, L.forkCrownY - 0.02 * S, frontHeadZ]
    ], [rMainTube * 1.15, rMainTube * 1.1, rMainTube * 1.1, rMainTube], 14, 10), matFrame);
    chassisPivot.add(markNamedPart(spineCenter));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const subRail = makeMesh(`frame_cargo_rail_${tag}`, makeTaperedTube([
            [sgn * 0.05 * S, L.bbY + 0.02 * S, L.bbZ + 0.08 * S],
            [sgn * 0.24 * S, L.boxBotY - 0.020 * S, L.boxRearZ + 0.04 * S],
            [sgn * 0.24 * S, L.boxBotY - 0.020 * S, L.boxFrontZ - 0.04 * S],
            [sgn * 0.04 * S, L.forkCrownY - 0.06 * S, frontHeadZ - 0.03 * S]
        ], 0.017 * S, 12, 8), matFrame);
        chassisPivot.add(subRail);

        makeStrutBetween(`frame_chainstay_${tag}`, [sgn * 0.044 * S, L.bbY - 0.01 * S, L.bbZ], [sgn * rearDropX, L.rWheelRear, L.rearAxleZ], rStay, matFrame, { embed: 0.02 * S, parent: chassisPivot });
        makeStrutBetween(`frame_seatstay_${tag}`, [sgn * 0.024 * S, L.seatTubeTopY - 0.06 * S, L.seatTubeTopZ], [sgn * rearDropX, L.rWheelRear, L.rearAxleZ], rStay * 0.9, matFrame, { embed: 0.02 * S, parent: chassisPivot });
    }

    const seatTube = makeMesh('frame_seat_tube', makeTaperedTube([
        [0, L.bbY, L.bbZ],
        [0, L.seatTubeTopY, L.seatTubeTopZ]
    ], [rMainTube * 1.05, rMainTube * 0.92], 8, 10), matFrame);
    const downTube = makeMesh('frame_down_tube', makeTaperedTube([
        [0, L.bbY + 0.02 * S, L.bbZ + 0.02 * S],
        [0, L.boxTopY - 0.10 * S, L.stemZ + 0.01 * S]
    ], [rMainTube * 1.05, rMainTube * 0.95], 8, 10), matFrame);
    const stepBrace = makeMesh('frame_step_brace', makeTaperedTube([
        [0, L.seatTubeTopY - 0.14 * S, L.seatTubeTopZ + 0.03 * S],
        [0, L.boxTopY - 0.18 * S, L.stemZ + 0.01 * S]
    ], 0.020 * S, 8, 8), matFrame);
    const steerHeadTube = makeMesh('frame_steer_head_tube', makeTaperedTube([
        [0, L.boxBotY - 0.02 * S, L.stemZ],
        [0, L.boxTopY + 0.06 * S, L.stemZ]
    ], 0.032 * S, 6, 10), matFrame);
    const frontHeadTube = makeMesh('frame_front_head_tube', makeTaperedTube([
        [0, L.forkCrownY - 0.04 * S, frontHeadZ],
        [0, L.forkCrownY + 0.14 * S, frontHeadZ]
    ], 0.030 * S, 6, 10), matFrame);
    chassisPivot.add(seatTube, downTube, stepBrace, steerHeadTube, frontHeadTube);

    const gussetGeo = makeBeveledExtrude([[-0.06 * S, -0.05 * S], [0.06 * S, -0.05 * S], [0.02 * S, 0.06 * S], [-0.04 * S, 0.04 * S]], 0.022 * S, 0.004 * S, { axis: 'x' });
    const gusset = makeMesh('frame_bb_gusset', gussetGeo, matFrame);
    gusset.position.set(0, L.bbY + 0.06 * S, L.bbZ + 0.06 * S);
    chassisPivot.add(gusset);
    gussetGeo.dispose();

    // Mid-drive motor housing & downtube lithium battery pack
    const motorHousing = makeMesh('ebike_motor_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.13 * S, 0.18 * S, 0.024 * S, 2, 2.5)), matDarkMetal);
    motorHousing.position.set(0, L.bbY, L.bbZ + 0.02 * S);
    const batteryPack = makeMesh('ebike_battery_pack', bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, 0.30 * S, 0.095 * S, 0.018 * S, 2, 2.4)), matDarkMetal);
    batteryPack.position.set(0, L.bbY + 0.25 * S, L.bbZ + 0.07 * S);
    batteryPack.rotation.x = 0.28;
    const batteryLed = makeMesh('ebike_battery_led', makeRoundedBox(0.032 * S, 0.065 * S, 0.012 * S, 0.004 * S, 1, 2.4), matHeadLight, false);
    batteryLed.position.set(0, L.bbY + 0.32 * S, L.bbZ + 0.138 * S);
    batteryLed.rotation.x = 0.28;
    chassisPivot.add(motorHousing, batteryPack, batteryLed);

    // Under-box steering linkage rod
    makeStrutBetween('steering_linkage_rod', [0.08 * S, L.boxBotY - 0.055 * S, L.stemZ + 0.04 * S], [0.07 * S, L.forkCrownY - 0.03 * S, frontHeadZ - 0.02 * S], 0.009 * S, matChrome, { embed: 0.015 * S, parent: chassisPivot });

    // ---- 2. Hollow Birch Plywood & Alloy Cargo Bay ----
    const innerW = L.boxW - L.boxWallT * 2;
    const innerL = L.boxLen - L.boxWallT * 2;
    const cargoFloor = makeMesh('cargo_box_floor', bakeConvexEdgeHighlight(makeRoundedBox(innerW, 0.032 * S, innerL, 0.006 * S, 1, 2.4)), matWood);
    cargoFloor.position.set(0, L.boxBotY + 0.016 * S, L.boxCenterZ);
    const cargoWallL = makeMesh('cargo_wall_l', bakeConvexEdgeHighlight(makeRoundedBox(L.boxWallT, L.boxH, L.boxLen, 0.007 * S, 2, 2.4)), matWood);
    cargoWallL.position.set(L.boxW * 0.5 - L.boxWallT * 0.5, L.boxBotY + L.boxH * 0.5, L.boxCenterZ);
    const cargoWallR = makeMesh('cargo_wall_r', bakeConvexEdgeHighlight(makeRoundedBox(L.boxWallT, L.boxH, L.boxLen, 0.007 * S, 2, 2.4)), matWood);
    cargoWallR.position.set(-L.boxW * 0.5 + L.boxWallT * 0.5, L.boxBotY + L.boxH * 0.5, L.boxCenterZ);
    const cargoWallF = makeMesh('cargo_wall_f', bakeConvexEdgeHighlight(makeRoundedBox(innerW, L.boxH * 0.92, L.boxWallT, 0.007 * S, 2, 2.4)), matWood);
    cargoWallF.position.set(0, L.boxBotY + L.boxH * 0.46, L.boxFrontZ - L.boxWallT * 0.5);
    const cargoWallB = makeMesh('cargo_wall_b', bakeConvexEdgeHighlight(makeRoundedBox(innerW, L.boxH, L.boxWallT, 0.007 * S, 2, 2.4)), matWood);
    cargoWallB.position.set(0, L.boxBotY + L.boxH * 0.5, L.boxRearZ + L.boxWallT * 0.5);
    chassisPivot.add(markNamedPart(cargoFloor), markNamedPart(cargoWallL), markNamedPart(cargoWallR), markNamedPart(cargoWallF), cargoWallB);

    // Exterior aluminum corner guards & top rim rails
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const postH = sz > 0 ? L.boxH * 0.94 : L.boxH + 0.012 * S;
            const post = makeMesh(`cargo_corner_${sx > 0 ? 'l' : 'r'}${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.032 * S, postH, 0.032 * S, 0.007 * S, 1, 2.4), matDarkMetal);
            post.position.set(sx * (L.boxW * 0.5 + 0.004 * S), L.boxBotY + postH * 0.5, L.boxCenterZ + sz * (L.boxLen * 0.5 + 0.004 * S));
            chassisPivot.add(post);
        }
        const topRail = makeMesh(`cargo_top_rail_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.034 * S, 0.026 * S, L.boxLen + 0.02 * S, 0.008 * S, 1, 2.4), matDarkMetal);
        topRail.position.set(sx * (L.boxW * 0.5), L.boxTopY + 0.010 * S, L.boxCenterZ);
        chassisPivot.add(topRail);

        const amberSide = makeMesh(`cargo_side_reflector_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.012 * S, 0.028 * S, 0.095 * S, 0.004 * S, 1, 2.4), matAmberRefl, false);
        amberSide.position.set(sx * (L.boxW * 0.5 + 0.006 * S), L.boxBotY + 0.075 * S, L.boxFrontZ - 0.14 * S);
        chassisPivot.add(amberSide);
    }

    // Interior Delivery Parcels (always visible when open or uncovered)
    const parcelBox1 = makeMesh('cargo_parcel_main', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.24 * S, 0.34 * S, 0.014 * S, 2, 2.4)), matParcelA);
    parcelBox1.position.set(-0.08 * S, L.boxFloorTopY + 0.118 * S, L.boxCenterZ - 0.14 * S);
    parcelBox1.rotation.y = 0.05;
    const parcelTape1 = makeMesh('cargo_parcel_tape', makeRoundedBox(0.055 * S, 0.008 * S, 0.344 * S, 0.002 * S, 1, 2.4), matAccent);
    parcelTape1.position.set(-0.08 * S, L.boxFloorTopY + 0.240 * S, L.boxCenterZ - 0.14 * S);
    parcelTape1.rotation.y = 0.05;
    const courierTote = makeMesh('cargo_courier_tote', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.28 * S, 0.28 * S, 0.022 * S, 2, 2.3)), matParcelB);
    courierTote.position.set(0.03 * S, L.boxFloorTopY + 0.138 * S, L.boxCenterZ + 0.20 * S);
    const toteLid = makeMesh('cargo_courier_tote_lid', makeRoundedBox(0.435 * S, 0.036 * S, 0.295 * S, 0.012 * S, 2, 2.3), matAccent);
    toteLid.position.set(0.03 * S, L.boxFloorTopY + 0.286 * S, L.boxCenterZ + 0.20 * S);
    const smallParcel = makeMesh('cargo_parcel_small', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.18 * S, 0.22 * S, 0.012 * S, 1, 2.4)), matParcelA);
    smallParcel.position.set(0.17 * S, L.boxFloorTopY + 0.088 * S, L.boxCenterZ - 0.16 * S);
    smallParcel.rotation.y = -0.08;
    chassisPivot.add(parcelBox1, parcelTape1, courierTote, toteLid, smallParcel);

    // Side Livery & Front Badge Decals
    mountSurfaceDecal('decal_livery_l', cargoWallL, matSideLivery, [L.boxLen * 0.72, L.boxH * 0.62], { face: '+x', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: chassisPivot });
    mountSurfaceDecal('decal_livery_r', cargoWallR, matSideLivery, [L.boxLen * 0.72, L.boxH * 0.62], { face: '-x', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: chassisPivot });
    mountSurfaceDecal('decal_front_badge', cargoWallF, matFrontBadge, [0.20 * S, 0.20 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: chassisPivot });

    // Optional Hinged Weatherproof Cargo Lid
    const cargoLidPivot = markNamedPart(mountPivotAtLocal('cargo_lid_pivot', chassisPivot, [0, L.boxTopY + 0.022 * S, L.boxRearZ + 0.02 * S], {
        role: 'lid_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-80, 0] }, defaultOpenRatio: openAmount
    }));
    const cargoLidOffset = makeOffsetGroup(cargoLidPivot, 'cargo_lid_offset', { rot: [-openAmount * 1.12, 0, 0] });
    if (hasCargoCover) {
        const lidShell = makeMesh('cargo_lid_shell', bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.028 * S, 0.048 * S, L.boxLen + 0.01 * S, 0.018 * S, 2, 2.4)), matCover);
        lidShell.position.set(0, 0.024 * S, L.boxLen * 0.5 - 0.02 * S);
        const lidStripe = makeMesh('cargo_lid_accent_stripe', makeRoundedBox(L.boxW * 0.74, 0.010 * S, 0.075 * S, 0.004 * S, 1, 2.4), matAccent);
        lidStripe.position.set(0, 0.050 * S, L.boxLen * 0.78);
        const lidHandle = makeMesh('cargo_lid_handle', makeRoundedBox(0.16 * S, 0.024 * S, 0.032 * S, 0.008 * S, 1, 2.4), matChrome);
        lidHandle.position.set(0, 0.058 * S, L.boxLen - 0.07 * S);
        for (const sx of [-1, 1]) {
            const hinge = makeMesh(`cargo_lid_hinge_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.036 * S, 0.026 * S, 0.044 * S, 0.006 * S, 1, 2.4), matChrome);
            hinge.position.set(sx * 0.20 * S, 0.008 * S, 0.006 * S);
            cargoLidOffset.add(hinge);
        }
        cargoLidOffset.add(markNamedPart(lidShell), lidStripe, lidHandle);
    }

    // ---- 3. Saddle, Cockpit Steering Column, Handlebars & Asymmetric Accessories ----
    const seatPost = makeMesh('seat_post', makeTaperedTube([[0, L.seatTubeTopY - 0.04 * S, L.seatTubeTopZ], [0, L.saddleTopY - 0.05 * S, L.saddleZ]], 0.016 * S, 6, 8), matChrome);
    const seatClamp = makeMesh('seat_clamp', makeRoundedBox(0.054 * S, 0.030 * S, 0.054 * S, 0.008 * S, 1, 2.4), matDarkMetal);
    seatClamp.position.set(0, L.seatTubeTopY, L.seatTubeTopZ);
    const saddleRear = makeMesh('bike_saddle_base', bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, 0.062 * S, 0.24 * S, 0.024 * S, 2, 2.3, 0.78)), matLeather);
    saddleRear.position.set(0, L.saddleTopY - 0.030 * S, L.saddleZ + 0.01 * S);
    const saddleNose = makeMesh('bike_saddle_nose', makeRoundedBox(0.078 * S, 0.048 * S, 0.13 * S, 0.018 * S, 2, 2.3), matLeather);
    saddleNose.position.set(0, L.saddleTopY - 0.028 * S, L.saddleZ + 0.12 * S);
    chassisPivot.add(seatPost, seatClamp, markNamedPart(saddleRear), saddleNose);

    const handlebarPivot = markNamedPart(mountPivotAtLocal('handlebar_pivot', chassisPivot, [0, L.stemTopY, L.stemZ], {
        role: 'wheel_steer', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-38, 38] }
    }));
    const stemPost = makeMesh('handlebar_stem', makeTaperedTube([[0, -0.32 * S, 0], [0, 0.01 * S, 0]], 0.018 * S, 6, 8), matDarkMetal);
    const stemClamp = makeMesh('handlebar_clamp', makeRoundedBox(0.064 * S, 0.046 * S, 0.068 * S, 0.012 * S, 1, 2.4), matDarkMetal);
    stemClamp.position.set(0, 0.012 * S, -0.01 * S);
    const barTube = makeMesh('handlebar_tube', makeTaperedTube([
        [-0.33 * S, 0.01 * S, -0.14 * S],
        [-0.20 * S, 0.024 * S, -0.03 * S],
        [0, 0.024 * S, 0],
        [0.20 * S, 0.024 * S, -0.03 * S],
        [0.33 * S, 0.01 * S, -0.14 * S]
    ], 0.014 * S, 14, 8), matChrome);
    handlebarPivot.add(stemPost, stemClamp, markNamedPart(barTube));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const grip = makeMesh(`handlebar_grip_${tag}`, makeTaperedTube([
            [sgn * 0.24 * S, 0.018 * S, -0.06 * S],
            [sgn * 0.34 * S, 0.008 * S, -0.148 * S]
        ], 0.019 * S, 6, 10), matLeather);
        const lever = makeMesh(`brake_lever_${tag}`, makeRoundedBox(0.085 * S, 0.014 * S, 0.022 * S, 0.005 * S, 1, 2.4), matDarkMetal);
        lever.position.set(sgn * 0.24 * S, 0.004 * S, -0.022 * S);
        lever.rotation.y = sgn * 0.42;
        handlebarPivot.add(grip, lever);
    }

    // Center E-Bike LCD Display
    const lcdHousing = makeMesh('ebike_lcd_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.026 * S, 0.082 * S, 0.008 * S, 1, 2.4)), matDarkMetal);
    lcdHousing.position.set(0, 0.048 * S, 0.01 * S);
    lcdHousing.rotation.x = -0.35;
    handlebarPivot.add(lcdHousing);
    mountSurfaceDecal('decal_ebike_lcd', lcdHousing, matLcdScreen, [0.092 * S, 0.064 * S], { face: '+y', surfaceOffset: 0.003 * S, parent: lcdHousing });

    // Asymmetric Details: Left brass bell + Left bar-end rearview mirror + Right bottle cage
    const bellGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.018 * S], [0.018 * S, 0.032 * S], [0, 0.036 * S]], 12);
    const brassBell = makeMesh('handlebar_brass_bell', bellGeo, matBrass);
    brassBell.position.set(0.16 * S, 0.034 * S, -0.02 * S);
    handlebarPivot.add(brassBell);
    bellGeo.dispose();

    makeStrutBetween('side_mirror_arm_l', [0.33 * S, 0.01 * S, -0.14 * S], [0.39 * S, 0.11 * S, -0.11 * S], 0.006 * S, matDarkMetal, { embed: 0.012 * S, parent: handlebarPivot });
    const mirrorCap = makeMesh('side_mirror_cap_l', bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.068 * S, 0.024 * S, 0.012 * S, 2, 2.4)), matDarkMetal);
    mirrorCap.position.set(0.40 * S, 0.12 * S, -0.105 * S);
    mirrorCap.rotation.y = -0.22;
    const mirrorGlass = makeMesh('side_mirror_glass_l', makeRoundedBox(0.080 * S, 0.054 * S, 0.006 * S, 0.006 * S, 1, 2.4), matMirrorGlass);
    mirrorGlass.position.set(0.40 * S, 0.12 * S, -0.118 * S);
    mirrorGlass.rotation.y = -0.22;
    handlebarPivot.add(mirrorCap, mirrorGlass);

    const bottleGeo = makeLatheProfile([[0, 0], [0.034 * S, 0], [0.036 * S, 0.14 * S], [0.026 * S, 0.165 * S], [0.024 * S, 0.195 * S], [0, 0.195 * S]], 12);
    const bottle = makeMesh('commuter_water_bottle_r', bottleGeo, matAccent);
    bottle.position.set(-0.072 * S, L.seatTubeTopY - 0.24 * S, L.seatTubeTopZ + 0.04 * S);
    bottle.rotation.x = -0.22;
    chassisPivot.add(bottle);
    bottleGeo.dispose();

    // ---- 4. Rear Luggage Rack, Rear Fender, Taillight & Rear Wheel ----
    const rackDeck = makeMesh('rear_rack_deck', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.024 * S, L.rackFrontZ - L.rackRearZ, 0.008 * S, 1, 2.4)), matDarkMetal);
    rackDeck.position.set(0, L.rackTopY, (L.rackFrontZ + L.rackRearZ) * 0.5);
    chassisPivot.add(markNamedPart(rackDeck));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`rear_rack_stay_back_${tag}`, [sgn * rearDropX, L.rWheelRear + 0.02 * S, L.rearAxleZ], [sgn * 0.082 * S, L.rackTopY, L.rackRearZ + 0.04 * S], 0.008 * S, matDarkMetal, { embed: 0.014 * S, parent: chassisPivot });
        makeStrutBetween(`rear_rack_stay_fwd_${tag}`, [sgn * 0.024 * S, L.seatTubeTopY - 0.05 * S, L.seatTubeTopZ], [sgn * 0.082 * S, L.rackTopY, L.rackFrontZ - 0.03 * S], 0.008 * S, matDarkMetal, { embed: 0.014 * S, parent: chassisPivot });
    }
    const rearTailHousing = makeMesh('rear_taillight_housing', makeRoundedBox(0.11 * S, 0.038 * S, 0.034 * S, 0.008 * S, 1, 2.4), matDarkMetal);
    rearTailHousing.position.set(0, L.rackTopY - 0.012 * S, L.rackRearZ - 0.014 * S);
    const rearTailLens = makeMesh('rear_taillight_lens', makeRoundedBox(0.088 * S, 0.022 * S, 0.014 * S, 0.005 * S, 1, 2.4), matTailLight, false);
    rearTailLens.position.set(0, L.rackTopY - 0.012 * S, L.rackRearZ - 0.030 * S);
    chassisPivot.add(rearTailHousing, rearTailLens);

    const rearFenderGeo = new THREE.TorusGeometry(L.rWheelRear + 0.036 * S, 0.028 * S, 8, 20, Math.PI * 1.15);
    rearFenderGeo.rotateY(Math.PI * 0.5);
    rearFenderGeo.rotateX(-Math.PI * 0.12);
    const rearFender = makeMesh('rear_fender', rearFenderGeo, matDarkMetal);
    rearFender.position.set(0, L.rWheelRear, L.rearAxleZ);
    chassisPivot.add(rearFender);
    rearFenderGeo.dispose();

    const rearCaliper = makeMesh('rear_brake_caliper', makeRoundedBox(0.032 * S, 0.056 * S, 0.052 * S, 0.008 * S, 1, 2.4), matCaliper);
    rearCaliper.position.set(0.066 * S, L.rWheelRear + 0.072 * S, L.rearAxleZ + 0.058 * S);
    chassisPivot.add(rearCaliper);

    const wheelRPivot = markNamedPart(mountPivotAtLocal('wheel_r_pivot', chassisPivot, [0, L.rWheelRear, L.rearAxleZ], {
        role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildBikeWheel('wheel_r', wheelRPivot, L.rWheelRear, L.tireW, true);

    // ---- 5. Articulated Front Fork, Headlamp, Fender & Front Wheel ----
    const steerFPivot = markNamedPart(mountPivotAtLocal('steer_f_pivot', chassisPivot, [0, L.forkCrownY, L.frontAxleZ], {
        role: 'wheel_steer', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-38, 38] }
    }));
    const forkCrown = makeMesh('front_fork_crown', bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.044 * S, 0.068 * S, 0.012 * S, 1, 2.4)), matDarkMetal);
    steerFPivot.add(forkCrown);

    const frontDropY = L.rWheelFront - L.forkCrownY;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`front_fork_upper_${tag}`, [sgn * 0.062 * S, 0, 0], [sgn * 0.062 * S, frontDropY * 0.52, 0], 0.018 * S, matDarkMetal, { embed: 0.012 * S, parent: steerFPivot });
        makeStrutBetween(`front_fork_lower_${tag}`, [sgn * 0.062 * S, frontDropY * 0.48, 0], [sgn * 0.062 * S, frontDropY, 0], 0.014 * S, matChrome, { embed: 0.012 * S, parent: steerFPivot });
    }

    const frontFenderGeo = new THREE.TorusGeometry(L.rWheelFront + 0.032 * S, 0.025 * S, 8, 18, Math.PI * 0.95);
    frontFenderGeo.rotateY(Math.PI * 0.5);
    frontFenderGeo.rotateX(0.10);
    const frontFender = makeMesh('front_fender', frontFenderGeo, matDarkMetal);
    frontFender.position.set(0, frontDropY, 0);
    steerFPivot.add(frontFender);
    frontFenderGeo.dispose();

    // Front Headlamp Pod mounted to fork crown
    const lampPodGeo = makeLatheProfile([[0, -0.045 * S], [0.028 * S, -0.045 * S], [0.042 * S, 0.02 * S], [0.042 * S, 0.045 * S], [0, 0.045 * S]], 14);
    lampPodGeo.rotateX(Math.PI * 0.5);
    const lampPod = makeMesh('front_headlamp_pod', lampPodGeo, matChrome);
    lampPod.position.set(0, 0.045 * S, 0.065 * S);
    const lampLensGeo = makeLatheProfile([[0, 0], [0.035 * S, 0], [0.032 * S, 0.016 * S], [0, 0.020 * S]], 14);
    lampLensGeo.rotateX(Math.PI * 0.5);
    const lampLens = makeMesh('front_headlamp_lens', lampLensGeo, matHeadLight, false);
    lampLens.position.set(0, 0.045 * S, 0.108 * S);
    steerFPivot.add(lampPod, lampLens);
    lampPodGeo.dispose();
    lampLensGeo.dispose();

    const frontCaliper = makeMesh('front_brake_caliper', makeRoundedBox(0.030 * S, 0.052 * S, 0.048 * S, 0.008 * S, 1, 2.4), matCaliper);
    frontCaliper.position.set(0.058 * S, frontDropY + 0.062 * S, -0.048 * S);
    steerFPivot.add(frontCaliper);

    const wheelFPivot = markNamedPart(mountPivotAtLocal('wheel_f_pivot', steerFPivot, [0, frontDropY, 0], {
        role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildBikeWheel('wheel_f', wheelFPivot, L.rWheelFront, L.tireW * 0.96, false);

    // ---- 6. Drivetrain, Chain Guard & Bipod Kickstand ----
    const chainGuard = makeMesh('drivetrain_chain_guard', bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.11 * S, Math.abs(L.rearAxleZ - L.bbZ) + 0.10 * S, 0.014 * S, 2, 2.4)), matDarkMetal);
    chainGuard.position.set(-0.078 * S, (L.bbY + L.rWheelRear) * 0.5, (L.bbZ + L.rearAxleZ) * 0.5);
    chassisPivot.add(chainGuard);

    const crankPivot = markNamedPart(mountPivotAtLocal('crank_pivot', chassisPivot, [0, L.bbY, L.bbZ], {
        role: 'crank_spin', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const arm = makeMesh(`crank_arm_${tag}`, makeRoundedBox(0.018 * S, 0.15 * S, 0.028 * S, 0.006 * S, 1, 2.4), matDarkMetal);
        arm.position.set(sgn * 0.088 * S, sgn * 0.062 * S, 0);
        const pedal = makeMesh(`bike_pedal_${tag}`, makeRoundedBox(0.088 * S, 0.022 * S, 0.072 * S, 0.006 * S, 1, 2.4), matDarkMetal);
        pedal.position.set(sgn * 0.142 * S, sgn * 0.128 * S, 0);
        crankPivot.add(arm, pedal);
    }

    const kickstandPivot = markNamedPart(mountPivotAtLocal('kickstand_pivot', chassisPivot, [0, L.boxBotY - 0.035 * S, L.boxRearZ + 0.14 * S], {
        role: 'kickstand_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 75] }
    }));
    const ksOffset = makeOffsetGroup(kickstandPivot, 'kickstand_offset', { rot: [0.45, 0, 0] });
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`kickstand_leg_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.07 * S, 0, 0], [sgn * 0.21 * S, -0.22 * S, -0.04 * S], 0.010 * S, matDarkMetal, { embed: 0.010 * S, parent: ksOffset });
    }
    makeStrutBetween('kickstand_crossbar', [-0.19 * S, -0.19 * S, -0.034 * S], [0.19 * S, -0.19 * S, -0.034 * S], 0.008 * S, matDarkMetal, { embed: 0.010 * S, parent: ksOffset });

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('driver_seat', chassisPivot, [0, L.saddleTopY + 0.015 * S, L.saddleZ], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('cargo_slot_1', chassisPivot, [0, L.boxFloorTopY + 0.02 * S, L.boxCenterZ + 0.18 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cargo_slot_2', chassisPivot, [0, L.boxFloorTopY + 0.02 * S, L.boxCenterZ - 0.18 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(chassisPivot, { name: 'col_urban_cargo_bike', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheelRear.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}