// Asset: express_bullet_train | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Aerodynamic high-speed bullet train lead car with lofted duckbill nose, dual articulated bogies, sliding plug doors, and roof pantograph.
// Rig: wheeled_vehicle (chassis_pivot -> bogie_f/r_pivot -> wheel_*_pivot, door_l/r_pivot, pantograph_pivot)

export const meta = {
    id: 'express_bullet_train',
    name: 'Express Bullet Train',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'passenger_transit'],
    sceneTags: ['vehicle', 'train', 'bullet_train', 'high_speed_rail', 'transit', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'shinkansen_white', options: ['shinkansen_white', 'emerald_hayabusa', 'crimson_komachi'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 8.4, min: 7.4, max: 9.6, step: 0.2 },
        hasPantograph: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Shinkansen Express', values: { colorway: 'shinkansen_white', accentColor: '', bodyLength: 8.4, hasPantograph: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Komachi', values: { colorway: 'crimson_komachi', accentColor: '', bodyLength: 7.4, hasPantograph: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Hayabusa Open', values: { colorway: 'emerald_hayabusa', accentColor: '', bodyLength: 9.6, hasPantograph: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Midnight Express', values: { colorway: 'shinkansen_white', accentColor: '#00E5FF', bodyLength: 8.6, hasPantograph: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Aero Lead Car', values: { colorway: 'emerald_hayabusa', accentColor: '#FF4D8D', bodyLength: 8.8, hasPantograph: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['bullet_train_passenger_car', 'high_speed_rail_track', 'shinkansen_station_platform', 'rail_overhead_catenary'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['shinkansen_white', 'emerald_hayabusa', 'crimson_komachi'], 'shinkansen_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 7.4, 9.6, 8.4);
    const hasPantograph = options.hasPantograph !== undefined ? Boolean(options.hasPantograph) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hasPantograph, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        shinkansen_white: { body: '#F2F6FA', lower: '#DCE4EC', stripe: '#1E5CC8', trim: '#252B36', bogie: '#323945', light: '#E6F7FF', emblem: 'N700X' },
        emerald_hayabusa: { body: '#1A8C78', lower: '#EEF4F7', stripe: '#E8487C', trim: '#222831', bogie: '#2E3540', light: '#00E5FF', emblem: 'E5-HX' },
        crimson_komachi: { body: '#C83242', lower: '#F2F5F8', stripe: '#D4A24C', trim: '#242933', bogie: '#303642', light: '#FFE4A3', emblem: 'E6-KM' }
    };
    const pal = PALETTES[colorway] || PALETTES.shinkansen_white;
    const stripeHex = resolveHex(accentColor, pal.stripe);
    const lightHex = resolveHex(accentColor, pal.light);

    const len = bodyLength * S;
    const zRear = -len * 0.5;
    const zFront = len * 0.5;
    const noseLen = 2.48 * S;
    const zNoseStart = zFront - noseLen;
    const frontBogieZ = zNoseStart - 0.52 * S;
    const rearBogieZ = zRear + 1.48 * S;

    const L = strictLayout({
        S,
        length: len,
        zRear,
        zFront,
        noseLen,
        zNoseStart,
        halfW: 1.14 * S,
        roofHalfW: 0.86 * S,
        skirtHalfW: 1.06 * S,
        skirtBotY: 0.36 * S,
        floorY: 0.78 * S,
        beltlineY: 1.48 * S,
        winTopY: 2.02 * S,
        roofY: 2.50 * S,
        rWheel: 0.34 * S,
        tireW: 0.14 * S,
        trackHalfW: 0.72 * S,
        bogieAxleHalfSpan: 0.58 * S,
        frontBogieZ,
        rearBogieZ,
        doorZ: zRear + 0.96 * S,
        doorW: 0.82 * S,
        doorH: 1.56 * S,
        doorSlide: 0.72 * S,
        hasPantograph: hasPantograph ? 1 : 0
    });

    const makeSectionProfile = (hw, yBot, yBelt, yShoulder, yTop, roofHW, skirtHW) => [
        [-skirtHW, yBot],
        [-hw, yBot + (yBelt - yBot) * 0.45],
        [-hw, yBelt],
        [-hw * 0.96, yShoulder],
        [-roofHW, yTop - (yTop - yShoulder) * 0.28],
        [-roofHW * 0.48, yTop],
        [roofHW * 0.48, yTop],
        [roofHW, yTop - (yTop - yShoulder) * 0.28],
        [hw * 0.96, yShoulder],
        [hw, yBelt],
        [hw, yBot + (yBelt - yBot) * 0.45],
        [skirtHW, yBot]
    ];

    const sCabin = makeSectionProfile(L.halfW, L.floorY, L.beltlineY, L.winTopY + 0.08 * S, L.roofY, L.roofHalfW, L.skirtHalfW);
    const sNoseRoot = makeSectionProfile(L.halfW * 0.98, L.floorY - 0.02 * S, L.beltlineY - 0.02 * S, L.winTopY + 0.02 * S, L.roofY - 0.08 * S, L.roofHalfW * 0.90, L.skirtHalfW * 0.96);
    const sNoseCab = makeSectionProfile(L.halfW * 0.91, L.floorY - 0.08 * S, L.beltlineY - 0.12 * S, L.winTopY - 0.24 * S, L.roofY - 0.42 * S, L.roofHalfW * 0.72, L.skirtHalfW * 0.88);
    const sNoseDuck = makeSectionProfile(L.halfW * 0.76, L.floorY - 0.16 * S, L.beltlineY - 0.28 * S, L.winTopY - 0.62 * S, L.roofY - 0.94 * S, L.roofHalfW * 0.52, L.skirtHalfW * 0.74);
    const sNoseMid = makeSectionProfile(L.halfW * 0.54, L.floorY - 0.20 * S, L.beltlineY - 0.40 * S, L.winTopY - 0.84 * S, L.roofY - 1.24 * S, L.roofHalfW * 0.34, L.skirtHalfW * 0.52);
    const sNoseTip = makeSectionProfile(L.halfW * 0.24, L.floorY - 0.16 * S, L.beltlineY - 0.50 * S, L.winTopY - 1.00 * S, L.roofY - 1.48 * S, L.roofHalfW * 0.14, L.skirtHalfW * 0.22);
    const sNosePoint = makeSectionProfile(0.05 * S, L.floorY - 0.06 * S, L.floorY + 0.04 * S, L.floorY + 0.10 * S, L.floorY + 0.16 * S, 0.03 * S, 0.04 * S);

    const matBody = makeMat('mat_train_body', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.22, metalness: 0.14,
        hdrClearcoat: 0.84, hdrClearcoatRoughness: 0.10, microKind: 'panel_lines'
    });
    const matLower = makeMat('mat_train_lower', 'primary_surface', {
        color: pal.lower, roughness: 0.28, metalness: 0.12, hdrClearcoat: 0.65
    });
    const matStripe = makeMat('mat_train_stripe', 'cloth_accent', {
        color: stripeHex, roughness: 0.24, metalness: 0.18, hdrClearcoat: 0.72
    });
    const matTrim = makeMat('mat_train_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.74, metalness: 0.08, microKind: 'carbon_weave'
    });
    const matBogie = makeMat('mat_train_bogie', 'secondary_trim', {
        color: pal.bogie, roughness: 0.78, metalness: 0.18, microKind: 'metal'
    });
    const matRubber = makeMat('mat_train_rubber', 'secondary_trim', {
        color: '#1C2026', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matSteel = makeMat('mat_train_steel', 'metal_hardware', {
        color: '#C0CCD8', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matWheelSteel = makeMat('mat_train_wheel', 'metal_hardware', {
        color: '#9AA6B4', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matBrakeDisc = makeMat('mat_train_brake', 'metal_hardware', {
        color: '#5C6470', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82, aoAxis: 'radial_x'
    });
    const matCeramic = makeMat('mat_train_ceramic', 'stone_mineral', {
        color: '#D8CFC2', roughness: 0.42, metalness: 0.04
    });
    const matCopper = makeMat('mat_train_copper', 'metal_hardware', {
        color: '#C88446', roughness: 0.30, metalness: 0.55, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_train_glass', 'glass_clear', {
        color: '#6BB8DC', roughness: 0.08, metalness: 0.18,
        transparent: true, opacity: 0.54, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_train_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.10, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.6 : 0.35,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.35, nightEmissive: lightHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_train_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.12, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.5 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });
    const matCabinGlow = makeMat('mat_train_cabin_glow', 'emissive_core', {
        color: '#2B3442', roughness: 0.65, metalness: 0.05,
        emissive: '#FFE0A8', emissiveIntensity: nightMode ? 0.65 : 0.04,
        dayEmissive: '#FFE0A8', dayEmissiveIntensity: 0.04, nightEmissive: '#FFE0A8', nightEmissiveIntensity: 0.65, nightUseAccent: false
    });

    const decalSideLivery = makeCanvasDecal('decal_train_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = stripeHex;
        ctx.fillRect(16, h * 0.56, w - 32, h * 0.18);
        ctx.fillStyle = '#252B36';
        ctx.fillRect(16, h * 0.78, w - 32, h * 0.08);
        ctx.font = 'bold 74px sans-serif';
        ctx.fillStyle = '#1E2633';
        ctx.textAlign = 'left';
        ctx.fillText(pal.emblem, 26, h * 0.44, w - 180);
        ctx.font = 'bold 54px sans-serif';
        ctx.fillStyle = stripeHex;
        ctx.textAlign = 'right';
        ctx.fillText('CAR 01', w - 26, h * 0.44, 170);
    }, { width: 512, height: 192, roughness: 0.28, metalness: 0.10 });

    const decalRoofNum = makeCanvasDecal('decal_train_roof_num', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = stripeHex;
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.font = 'bold 124px sans-serif';
        ctx.fillStyle = '#252B36';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('01', w * 0.5, h * 0.54, w - 64);
    }, { width: 256, height: 256, roughness: 0.34, metalness: 0.06 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.shinkansen_white;
        const sx = rHex(applied.accentColor, p.stripe);
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_train_body) matByName.mat_train_body.color.set(p.body);
        if (matByName.mat_train_lower) matByName.mat_train_lower.color.set(p.lower);
        if (matByName.mat_train_stripe) matByName.mat_train_stripe.color.set(sx);
        if (matByName.mat_train_trim) matByName.mat_train_trim.color.set(p.trim);
        if (matByName.mat_train_bogie) matByName.mat_train_bogie.color.set(p.bogie);
        if (matByName.mat_train_headlight) {
            matByName.mat_train_headlight.color.set(lx);
            setDayEmissive(matByName.mat_train_headlight, lx, 0.35);
            setNightEmissive(matByName.mat_train_headlight, lx, 1.6);
        }
        if (matByName.mat_train_cabin_glow) {
            setDayEmissive(matByName.mat_train_cabin_glow, '#FFE0A8', 0.04);
            setNightEmissive(matByName.mat_train_cabin_glow, '#FFE0A8', 0.65);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-5, 5] }
    }));

    // ---- 1. Primary Aerodynamic Fuselage & Bullet Nose ----
    const fuselagePts = [
        [0, 0, L.zRear],
        [0, 0, L.zNoseStart],
        [0, 0, L.zNoseStart + L.noseLen * 0.24],
        [0, 0, L.zNoseStart + L.noseLen * 0.52],
        [0, 0, L.zNoseStart + L.noseLen * 0.76],
        [0, 0, L.zNoseStart + L.noseLen * 0.93],
        [0, 0, L.zFront]
    ];
    const tNose0 = (L.zNoseStart - L.zRear) / L.length;
    const tNose1 = (L.zNoseStart + L.noseLen * 0.24 - L.zRear) / L.length;
    const tNose2 = (L.zNoseStart + L.noseLen * 0.52 - L.zRear) / L.length;
    const tNose3 = (L.zNoseStart + L.noseLen * 0.76 - L.zRear) / L.length;
    const tNose4 = (L.zNoseStart + L.noseLen * 0.93 - L.zRear) / L.length;

    const fuselageGeo = makeLoftSurface(fuselagePts, [
        { t: 0.0, profile: sCabin },
        { t: tNose0, profile: sNoseRoot },
        { t: tNose1, profile: sNoseCab },
        { t: tNose2, profile: sNoseDuck },
        { t: tNose3, profile: sNoseMid },
        { t: tNose4, profile: sNoseTip },
        { t: 1.0, profile: sNosePoint }
    ], { tubularSeg: 32, radialSeg: 24, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true });
    const fuselageMesh = markNamedPart(makeMesh('train_fuselage_body', fuselageGeo, matBody));
    chassisPivot.add(fuselageMesh);
    fuselageGeo.dispose();

    // Underframe floor deck & center equipment belly (clear of bogie bays)
    const bellyLen = (L.frontBogieZ - 0.98 * S) - (L.rearBogieZ + 0.98 * S);
    const bellyZ = ((L.frontBogieZ - 0.98 * S) + (L.rearBogieZ + 0.98 * S)) * 0.5;
    const underDeck = makeMesh('train_underframe_deck', makeRoundedBox(L.skirtHalfW * 1.92, 0.14 * S, L.zNoseStart - L.zRear + 0.45 * S, 0.02 * S, 2, 2.4), matBogie);
    underDeck.position.set(0, L.floorY - 0.06 * S, (L.zRear + L.zNoseStart + 0.45 * S) * 0.5);
    chassisPivot.add(underDeck);

    if (bellyLen > 0.6 * S) {
        const bellySkirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skirtHalfW * 1.98, L.floorY - L.skirtBotY, bellyLen, 0.03 * S, 2, 2.4));
        const bellySkirt = markNamedPart(makeMesh('center_underframe_skirt', bellySkirtGeo, matLower));
        bellySkirt.position.set(0, (L.floorY + L.skirtBotY) * 0.5, bellyZ);
        chassisPivot.add(bellySkirt);
        bellySkirtGeo.dispose();

        for (const sgn of [-1, 1]) {
            const vent = makeMesh(`underframe_vent_${sgn > 0 ? 'l' : 'r'}`, makeRecessedPanel(0.08 * S, 0.24 * S, bellyLen * 0.46, 0.024 * S, 0.04 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
            vent.position.set(sgn * (L.skirtHalfW * 0.99 + 0.012 * S), (L.floorY + L.skirtBotY) * 0.5, bellyZ);
            chassisPivot.add(vent);
        }
    }

    // Rear short skirt behind rear bogie
    const rearSkirtLen = Math.max(0.32 * S, (L.rearBogieZ - 0.96 * S) - L.zRear);
    const rearSkirt = makeMesh('rear_underframe_skirt', makeRoundedBox(L.skirtHalfW * 1.94, L.floorY - L.skirtBotY, rearSkirtLen, 0.025 * S, 2, 2.4), matLower);
    rearSkirt.position.set(0, (L.floorY + L.skirtBotY) * 0.5, L.zRear + rearSkirtLen * 0.5);
    chassisPivot.add(rearSkirt);

    // Aerodynamic front snowplow / cowcatcher skirt under the bullet nose (clear of front bogie)
    const plowStartZ = L.frontBogieZ + 1.02 * S;
    const plowEndZ = L.zFront - 0.10 * S;
    const plowGeo = makeLoftSurface([
        [0, 0, plowStartZ],
        [0, 0, plowStartZ + (plowEndZ - plowStartZ) * 0.55],
        [0, 0, plowEndZ]
    ], [
        { t: 0.0, profile: [[-L.skirtHalfW * 0.90, L.skirtBotY], [-L.skirtHalfW * 0.94, L.floorY], [L.skirtHalfW * 0.94, L.floorY], [L.skirtHalfW * 0.90, L.skirtBotY]] },
        { t: 0.55, profile: [[-L.skirtHalfW * 0.66, L.skirtBotY + 0.03 * S], [-L.skirtHalfW * 0.72, L.floorY - 0.04 * S], [L.skirtHalfW * 0.72, L.floorY - 0.04 * S], [L.skirtHalfW * 0.66, L.skirtBotY + 0.03 * S]] },
        { t: 1.0, profile: [[-0.14 * S, L.skirtBotY + 0.14 * S], [-0.18 * S, L.floorY - 0.08 * S], [0.18 * S, L.floorY - 0.08 * S], [0.14 * S, L.skirtBotY + 0.14 * S]] }
    ], { tubularSeg: 14, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true });
    const nosePlow = markNamedPart(makeMesh('nose_cowcatcher_skirt', plowGeo, matTrim));
    chassisPivot.add(nosePlow);
    plowGeo.dispose();

    // Recessed nose coupler service hatch seam
    const couplerHatch = makeMesh('nose_coupler_hatch', makeRoundedBox(0.36 * S, 0.22 * S, 0.12 * S, 0.03 * S, 2, 2.5), matLower);
    couplerHatch.position.set(0, L.floorY - 0.02 * S, L.zFront - 0.20 * S);
    couplerHatch.rotation.x = 0.28;
    chassisPivot.add(couplerHatch);

    // ---- 2. Sculpted Cockpit Canopy, Wipers & Headlights ----
    const canopyGeo = makeLoftSurface([
        [0, 0, L.zNoseStart + 0.08 * S],
        [0, 0, L.zNoseStart + 0.56 * S],
        [0, 0, L.zNoseStart + 1.04 * S]
    ], [
        { t: 0.0, profile: [[-0.84 * S, L.winTopY - 0.08 * S], [-0.74 * S, L.roofY - 0.12 * S], [0.74 * S, L.roofY - 0.12 * S], [0.84 * S, L.winTopY - 0.08 * S]] },
        { t: 0.5, profile: [[-0.78 * S, L.winTopY - 0.26 * S], [-0.66 * S, L.roofY - 0.42 * S], [0.66 * S, L.roofY - 0.42 * S], [0.78 * S, L.winTopY - 0.26 * S]] },
        { t: 1.0, profile: [[-0.58 * S, L.winTopY - 0.56 * S], [-0.46 * S, L.roofY - 0.78 * S], [0.46 * S, L.roofY - 0.78 * S], [0.58 * S, L.winTopY - 0.56 * S]] }
    ], { tubularSeg: 14, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true });
    const cockpitCanopy = markNamedPart(makeMesh('cockpit_windshield_glass', canopyGeo, matGlass, false));
    chassisPivot.add(cockpitCanopy);
    canopyGeo.dispose();

    const cockpitBacking = makeMesh('cockpit_interior_console', makeRoundedBox(1.12 * S, 0.34 * S, 0.76 * S, 0.04 * S, 2, 2.4), matCabinGlow);
    cockpitBacking.position.set(0, L.beltlineY + 0.20 * S, L.zNoseStart + 0.44 * S);
    chassisPivot.add(cockpitBacking);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        // Twin windshield wipers
        makeStrutBetween(`windshield_wiper_${tag}`, [sgn * 0.26 * S, L.winTopY - 0.54 * S, L.zNoseStart + 1.04 * S], [sgn * 0.44 * S, L.winTopY - 0.30 * S, L.zNoseStart + 0.64 * S], 0.012 * S, matTrim, { parent: chassisPivot });

        // Swept aerodynamic headlight pods on nose shoulders
        const hlZ = L.zNoseStart + L.noseLen * 0.56;
        const hlY = L.beltlineY - 0.20 * S;
        const hlX = sgn * (L.halfW * 0.64);
        const hlPod = makeMesh(`headlight_housing_${tag}`, makeRecessedPanel(0.24 * S, 0.14 * S, 0.42 * S, 0.022 * S, 0.045 * S, 0.01 * S, { upAxis: '+z' }), matTrim);
        hlPod.position.set(hlX, hlY, hlZ);
        hlPod.rotation.set(0.26, sgn * 0.38, 0);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.18 * S, 0.085 * S, 0.36 * S, 0.014 * S, 2, 2.6), matHeadlight, false);
        hlLens.position.set(hlX + sgn * 0.018 * S, hlY + 0.01 * S, hlZ + 0.028 * S);
        hlLens.rotation.set(0.26, sgn * 0.38, 0);
        chassisPivot.add(hlPod, hlLens);

        // Swept aerodynamic livery accent stripe along flank into nose
        const stripePts = [
            [sgn * (L.halfW + 0.012 * S), L.beltlineY - 0.14 * S, L.zRear + 0.06 * S],
            [sgn * (L.halfW + 0.012 * S), L.beltlineY - 0.14 * S, L.zNoseStart],
            [sgn * (L.halfW * 0.89 + 0.012 * S), L.beltlineY - 0.24 * S, L.zNoseStart + L.noseLen * 0.30],
            [sgn * (L.halfW * 0.64 + 0.012 * S), L.beltlineY - 0.38 * S, L.zNoseStart + L.noseLen * 0.64],
            [sgn * (L.halfW * 0.28 + 0.012 * S), L.beltlineY - 0.50 * S, L.zFront - 0.16 * S]
        ];
        const stripeGeo = makeTaperedTube(stripePts, [0.095 * S, 0.095 * S, 0.082 * S, 0.062 * S, 0.032 * S], 22, 8, { profile: 'ribbon', aspect: 0.26, normalHint: [sgn, 0, 0] });
        chassisPivot.add(makeMesh(`livery_stripe_${tag}`, stripeGeo, matStripe));
        stripeGeo.dispose();
    }

    // ---- 3. Recessed Passenger Windows & Articulated Sliding Plug Doors ----
    const cabinSpanStart = L.doorZ + L.doorW * 0.72;
    const cabinSpanEnd = L.zNoseStart - 0.34 * S;
    const winCount = 4;
    const winPitch = (cabinSpanEnd - cabinSpanStart) / winCount;
    const winLen = Math.min(0.86 * S, winPitch * 0.74);
    const winH = 0.50 * S;
    const winY = (L.beltlineY + L.winTopY) * 0.5;

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const upAxis = sgn > 0 ? '+x' : '-x';

        for (let i = 0; i < winCount; i++) {
            const wz = cabinSpanStart + winPitch * (i + 0.5);
            const wFrame = makeMesh(`passenger_win_frame_${side}_${i + 1}`, makeRecessedPanel(0.08 * S, winH, winLen, 0.036 * S, 0.048 * S, 0.01 * S, { upAxis }), matTrim);
            wFrame.position.set(sgn * (L.halfW - 0.014 * S), winY, wz);
            const wBack = makeMesh(`passenger_win_glow_${side}_${i + 1}`, makeRoundedBox(0.02 * S, winH - 0.08 * S, winLen - 0.08 * S, 0.008 * S, 1, 2.4), matCabinGlow, false);
            wBack.position.set(sgn * (L.halfW - 0.022 * S), winY, wz);
            const wGlass = makeMesh(`passenger_win_glass_${side}_${i + 1}`, makeRoundedBox(0.018 * S, winH - 0.07 * S, winLen - 0.07 * S, 0.008 * S, 1, 2.4), matGlass, false);
            wGlass.position.set(sgn * (L.halfW + 0.012 * S), winY, wz);
            chassisPivot.add(wFrame, wBack, wGlass);
        }

        // Recessed door vestibule alcove (zero BLIND_SEALED_DOOR)
        const doorCenterY = L.floorY + L.doorH * 0.5;
        const vestibule = markNamedPart(makeMesh(`door_vestibule_${side}`, makeRecessedPanel(0.22 * S, L.doorH, L.doorW, 0.048 * S, 0.16 * S, 0.012 * S, { upAxis }), matTrim));
        vestibule.position.set(sgn * (L.halfW - 0.075 * S), doorCenterY, L.doorZ);
        const stepSill = makeMesh(`door_step_sill_${side}`, makeRoundedBox(0.18 * S, 0.045 * S, L.doorW - 0.06 * S, 0.008 * S, 2, 2.4), matSteel);
        stepSill.position.set(sgn * (L.halfW - 0.04 * S), L.floorY + 0.022 * S, L.doorZ);
        const vestibuleBack = makeMesh(`door_vestibule_interior_${side}`, makeRoundedBox(0.025 * S, L.doorH - 0.12 * S, L.doorW - 0.12 * S, 0.008 * S, 1, 2.2), matCabinGlow, false);
        vestibuleBack.position.set(sgn * (L.halfW - 0.145 * S), doorCenterY, L.doorZ);
        chassisPivot.add(vestibule, stepSill, vestibuleBack);

        // Prismatic sliding plug door (zeroed rest pose pivot + offset sink)
        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, chassisPivot, [sgn * (L.halfW + 0.018 * S), doorCenterY, L.doorZ], {
            role: 'sliding_door', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-L.doorSlide, 0] }, defaultOpenRatio: openAmount
        }));
        const doorHost = makeOffsetGroup(doorPivot, `door_${side}_offset`, { rot: [0, 0, 0], pos: [0, 0, -openAmount * L.doorSlide] });
        const doorLeaf = makeMesh(`door_leaf_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, L.doorH - 0.04 * S, L.doorW - 0.04 * S, 0.014 * S, 2, 2.5)), matBody);
        const doorWinFrame = makeMesh(`door_win_frame_${side}`, makeRecessedPanel(0.04 * S, 0.56 * S, 0.36 * S, 0.028 * S, 0.022 * S, 0.006 * S, { upAxis }), matTrim);
        doorWinFrame.position.set(sgn * 0.016 * S, 0.24 * S, 0);
        const doorWinGlass = makeMesh(`door_win_glass_${side}`, makeRoundedBox(0.016 * S, 0.48 * S, 0.28 * S, 0.006 * S, 1, 2.4), matGlass, false);
        doorWinGlass.position.set(sgn * 0.028 * S, 0.24 * S, 0);
        const doorStripe = makeMesh(`door_stripe_${side}`, makeRoundedBox(0.018 * S, 0.12 * S, L.doorW - 0.06 * S, 0.004 * S, 1, 2.4), matStripe);
        doorStripe.position.set(sgn * 0.028 * S, -0.22 * S, 0);
        doorHost.add(doorLeaf, doorWinFrame, doorWinGlass, doorStripe);
    }

    // ---- 4. Rear Gangway Diaphragm, Tail Lights & Coupler (Back-3/4 Polish) ----
    const gangwayBellows = markNamedPart(makeMesh('rear_gangway_bellows', makeRecessedPanel(1.36 * S, 1.54 * S, 0.22 * S, 0.14 * S, 0.14 * S, 0.02 * S, { upAxis: '-z' }), matRubber));
    gangwayBellows.position.set(0, L.floorY + 0.82 * S, L.zRear - 0.08 * S);
    const gangwayDoor = makeMesh('rear_gangway_door', makeRoundedBox(0.96 * S, 1.32 * S, 0.06 * S, 0.016 * S, 2, 2.4), matSteel);
    gangwayDoor.position.set(0, L.floorY + 0.80 * S, L.zRear - 0.06 * S);
    const gangwayWindow = makeMesh('rear_gangway_window', makeRoundedBox(0.42 * S, 0.46 * S, 0.025 * S, 0.01 * S, 1, 2.4), matGlass, false);
    gangwayWindow.position.set(0, L.floorY + 1.04 * S, L.zRear - 0.095 * S);
    const rearCoupler = makeMesh('rear_scharfenberg_coupler', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.20 * S, 0.34 * S, 0.03 * S, 2, 2.4)), matBogie);
    rearCoupler.position.set(0, L.floorY - 0.22 * S, L.zRear - 0.14 * S);
    chassisPivot.add(gangwayBellows, gangwayDoor, gangwayWindow, rearCoupler);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.24 * S, 0.12 * S, 0.06 * S, 0.018 * S, 0.028 * S, 0.006 * S, { upAxis: '-z' }), matTrim);
        tlBezel.position.set(sgn * 0.86 * S, L.beltlineY - 0.06 * S, L.zRear + 0.008 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.18 * S, 0.068 * S, 0.024 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.86 * S, L.beltlineY - 0.06 * S, L.zRear - 0.016 * S);
        const hoseGeo = makeTaperedTube([
            [sgn * 0.36 * S, L.floorY - 0.16 * S, L.zRear + 0.02 * S],
            [sgn * 0.28 * S, L.floorY - 0.34 * S, L.zRear - 0.14 * S],
            [sgn * 0.14 * S, L.floorY - 0.26 * S, L.zRear - 0.16 * S]
        ], 0.022 * S, 10, 6);
        chassisPivot.add(tlBezel, tlLens, makeMesh(`rear_brake_hose_${tag}`, hoseGeo, matRubber));
        hoseGeo.dispose();
    }

    // ---- 5. Roof Fairing, HVAC Pods, Asymmetric Details & Articulated Pantograph ----
    const roofSpineLen = L.zNoseStart - L.zRear - 0.36 * S;
    const roofSpineZ = (L.zRear + L.zNoseStart) * 0.5 - 0.08 * S;
    const roofFairing = markNamedPart(makeMesh('roof_aero_fairing', bakeConvexEdgeHighlight(makeRoundedBox(1.24 * S, 0.10 * S, roofSpineLen, 0.03 * S, 2, 2.6)), matLower));
    roofFairing.position.set(0, L.roofY + 0.02 * S, roofSpineZ);
    chassisPivot.add(roofFairing);

    for (const [idx, hz] of [L.zNoseStart - 1.12 * S, L.zRear + 2.38 * S].entries()) {
        const hvac = makeMesh(`roof_hvac_pod_${idx + 1}`, makeRecessedPanel(0.84 * S, 0.11 * S, 0.92 * S, 0.055 * S, 0.045 * S, 0.012 * S, { upAxis: '+y' }), matTrim);
        hvac.position.set(0, L.roofY + 0.095 * S, hz);
        chassisPivot.add(hvac);
    }

    // Hero Asymmetry: offset HV roof conduit (+X), asymmetric ATC radio fin (-X), driver crew grab handle (+X)
    const hvConduitGeo = makeTaperedTube([
        [0.44 * S, L.roofY + 0.075 * S, L.zRear + 0.18 * S],
        [0.44 * S, L.roofY + 0.075 * S, L.zNoseStart - 0.44 * S]
    ], 0.026 * S, 10, 8);
    chassisPivot.add(makeMesh('roof_hv_conduit_asym', hvConduitGeo, matCopper));
    hvConduitGeo.dispose();

    const atcFin = makeMesh('roof_atc_antenna_asym', bakeConvexEdgeHighlight(makeRoundedBox(0.045 * S, 0.18 * S, 0.34 * S, 0.012 * S, 2, 2.5)), matTrim);
    atcFin.position.set(-0.36 * S, L.roofY + 0.13 * S, L.zNoseStart - 0.28 * S);
    const crewGrab = makeStrutBetween('cab_crew_grab_rail_asym', [L.halfW + 0.015 * S, L.beltlineY - 0.22 * S, L.zNoseStart - 0.16 * S], [L.halfW + 0.015 * S, L.beltlineY + 0.34 * S, L.zNoseStart - 0.16 * S], 0.014 * S, matSteel, { parent: chassisPivot });
    chassisPivot.add(atcFin, crewGrab);

    const pantoZ = L.zRear + 1.02 * S;
    if (hasPantograph) {
        const shroud = markNamedPart(makeMesh('pantograph_acoustic_shroud', bakeConvexEdgeHighlight(makeRoundedBox(1.18 * S, 0.22 * S, 1.38 * S, 0.04 * S, 2, 2.4)), matBody));
        shroud.position.set(0, L.roofY + 0.12 * S, pantoZ);
        chassisPivot.add(shroud);

        const rInsulator = 0.048 * S;
        const insGeo = makeLatheProfile([
            [0, 0], [rInsulator * 1.1, 0], [rInsulator, 0.04 * S], [rInsulator * 0.65, 0.06 * S],
            [rInsulator, 0.09 * S], [rInsulator * 0.65, 0.12 * S], [rInsulator, 0.15 * S], [0, 0.16 * S]
        ], 10);
        for (const [ix, iz] of [[-0.28 * S, -0.22 * S], [0.28 * S, -0.22 * S], [0, 0.24 * S]]) {
            const ins = makeMesh('panto_insulator', insGeo, matCeramic);
            ins.position.set(ix, L.roofY + 0.18 * S, pantoZ + iz);
            chassisPivot.add(ins);
        }
        insGeo.dispose();

        const pantoPivot = markNamedPart(mountPivotAtLocal('pantograph_pivot', chassisPivot, [0, L.roofY + 0.34 * S, pantoZ - 0.18 * S], {
            role: 'pantograph_lift', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-22, 16] }
        }));
        const pantoHost = makeOffsetGroup(pantoPivot, 'pantograph_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });
        const pantoBase = makeMesh('panto_base_frame', makeRoundedBox(0.64 * S, 0.055 * S, 0.56 * S, 0.012 * S, 2, 2.4), matBogie);
        pantoBase.position.set(0, 0, 0.18 * S);
        pantoHost.add(pantoBase);

        const elbowPos = [0, 0.42 * S, 0.56 * S];
        const headPos = [0, 0.78 * S, 0.10 * S];
        makeStrutBetween('panto_lower_arm', [0, 0.02 * S, 0.02 * S], elbowPos, 0.032 * S, matSteel, { parent: pantoHost });
        makeStrutBetween('panto_upper_arm_l', [-0.14 * S, elbowPos[1], elbowPos[2]], [-0.18 * S, headPos[1], headPos[2]], 0.022 * S, matSteel, { parent: pantoHost });
        makeStrutBetween('panto_upper_arm_r', [0.14 * S, elbowPos[1], elbowPos[2]], [0.18 * S, headPos[1], headPos[2]], 0.022 * S, matSteel, { parent: pantoHost });
        const elbowBar = makeMesh('panto_elbow_knuckle', makeRoundedBox(0.36 * S, 0.06 * S, 0.07 * S, 0.014 * S, 2, 2.4), matTrim);
        elbowBar.position.set(elbowPos[0], elbowPos[1], elbowPos[2]);
        const collectorPan = markNamedPart(makeMesh('panto_collector_pan', bakeConvexEdgeHighlight(makeRoundedBox(1.16 * S, 0.042 * S, 0.18 * S, 0.010 * S, 2, 2.5)), matCopper));
        collectorPan.position.set(headPos[0], headPos[1] + 0.02 * S, headPos[2]);
        pantoHost.add(elbowBar, collectorPan);
        for (const sgn of [-1, 1]) {
            const horn = makeMesh(`panto_horn_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.16 * S, 0.032 * S, 0.08 * S, 0.008 * S, 1, 2.4), matStripe);
            horn.position.set(sgn * 0.63 * S, headPos[1] - 0.012 * S, headPos[2]);
            horn.rotation.z = -sgn * 0.34;
            pantoHost.add(horn);
        }
    } else {
        const aeroCap = makeMesh('roof_aero_blanking_cap', bakeConvexEdgeHighlight(makeRoundedBox(1.06 * S, 0.10 * S, 1.18 * S, 0.035 * S, 2, 2.6)), matBody);
        aeroCap.position.set(0, L.roofY + 0.06 * S, pantoZ);
        chassisPivot.add(aeroCap);
    }

    // ---- 6. Dual Articulated Rail Bogies & 8 Flanged Steel Wheels ----
    const rAxle = 0.055 * S;
    const rSpring = 0.075 * S;
    const wheelLatheGeo = makeLatheProfile([
        [0, -L.tireW * 0.5],
        [L.rWheel * 0.96, -L.tireW * 0.5],
        [L.rWheel, -L.tireW * 0.35],
        [L.rWheel, L.tireW * 0.24],
        [L.rWheel + 0.032 * S, L.tireW * 0.34],
        [L.rWheel + 0.032 * S, L.tireW * 0.48],
        [L.rWheel * 0.72, L.tireW * 0.5],
        [0, L.tireW * 0.5]
    ], 14);
    const brakeLatheGeo = makeLatheProfile([
        [0, -0.024 * S], [L.rWheel * 0.66, -0.024 * S], [L.rWheel * 0.66, 0.024 * S], [0, 0.024 * S]
    ], 12);
    const springGeo = makeLatheProfile([
        [0, 0], [rSpring, 0], [rSpring, 0.04 * S], [rSpring * 0.78, 0.06 * S],
        [rSpring, 0.09 * S], [rSpring * 0.78, 0.12 * S], [rSpring, 0.15 * S],
        [rSpring * 0.78, 0.18 * S], [rSpring, 0.21 * S], [0, 0.22 * S]
    ], 10);

    for (const [bogieTag, bogieZ] of [['f', L.frontBogieZ], ['r', L.rearBogieZ]]) {
        const bogiePivot = markNamedPart(mountPivotAtLocal(`bogie_${bogieTag}_pivot`, chassisPivot, [0, L.rWheel, bogieZ], {
            role: 'bogie_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-14, 14] }
        }));

        const bolster = makeMesh(`bogie_bolster_${bogieTag}`, makeRoundedBox(L.trackHalfW * 2.26, 0.18 * S, 0.42 * S, 0.028 * S, 2, 2.4), matBogie);
        bolster.position.set(0, 0.24 * S, 0);
        bogiePivot.add(bolster);

        // Mechanical pivot bridge into underframe
        makeStrutBetween(`bogie_kingpin_${bogieTag}`, [0, 0.20 * S, 0], [0, L.floorY - L.rWheel + 0.04 * S, 0], 0.11 * S, matBogie, { parent: bogiePivot });

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const sideFrame = makeMesh(`bogie_sideframe_${bogieTag}${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.22 * S, L.bogieAxleHalfSpan * 2.46, 0.028 * S, 2, 2.4)), matBogie);
            sideFrame.position.set(sgn * (L.trackHalfW + 0.16 * S), 0.14 * S, 0);
            bogiePivot.add(sideFrame);

            // Yaw damper & air-spring bolster bellows
            const airSpring = makeMesh(`bogie_airspring_${bogieTag}${side}`, springGeo, matRubber);
            airSpring.position.set(sgn * (L.trackHalfW + 0.06 * S), 0.24 * S, 0);
            bogiePivot.add(airSpring);
            makeStrutBetween(`bogie_yaw_damper_${bogieTag}${side}`, [sgn * (L.trackHalfW + 0.20 * S), 0.22 * S, 0.32 * S], [sgn * (L.trackHalfW + 0.20 * S), 0.28 * S, -0.32 * S], 0.026 * S, matSteel, { parent: bogiePivot });
        }

        for (const [axleIdx, localZ] of [[1, L.bogieAxleHalfSpan], [2, -L.bogieAxleHalfSpan]]) {
            const axleKey = axleIdx === 1 ? bogieTag : `${bogieTag}2`;
            makeStrutBetween(`axle_shaft_${axleKey}`, [-L.trackHalfW, 0, localZ], [L.trackHalfW, 0, localZ], rAxle, matSteel, { parent: bogiePivot });

            for (const side of ['l', 'r']) {
                const sgn = side === 'l' ? 1 : -1;
                const wPivot = mountPivotAtLocal(`wheel_${axleKey}${side}_pivot`, bogiePivot, [sgn * L.trackHalfW, 0, localZ], {
                    role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
                });
                const wGeo = wheelLatheGeo.clone();
                wGeo.rotateZ(sgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5);
                const bGeo = brakeLatheGeo.clone();
                bGeo.rotateZ(Math.PI * 0.5);

                const wMesh = makeMesh(`rail_wheel_${axleKey}${side}`, wGeo, matWheelSteel);
                const bMesh = makeMesh(`brake_disc_${axleKey}${side}`, bGeo, matBrakeDisc);
                bMesh.position.set(sgn * (L.tireW * 0.48), 0, 0);
                wPivot.add(wMesh, bMesh);
                wGeo.dispose();
                bGeo.dispose();

                // Primary axlebox coil spring
                const pSpring = makeMesh(`axlebox_spring_${axleKey}${side}`, springGeo, matTrim);
                pSpring.position.set(sgn * (L.trackHalfW + 0.16 * S), 0.06 * S, localZ);
                bogiePivot.add(pSpring);
            }
        }
    }
    wheelLatheGeo.dispose();
    brakeLatheGeo.dispose();
    springGeo.dispose();

    // ---- 7. 512px Livery & Roof Unit Decals ----
    mountSurfaceDecal('decal_livery_l', fuselageMesh, decalSideLivery, [1.56 * S, 0.58 * S], {
        face: '+x', offsetUV: [0.35 * S, -0.34 * S], surfaceOffset: 0.0045, conformToSurface: 'auto', parent: chassisPivot
    });
    mountSurfaceDecal('decal_livery_r', fuselageMesh, decalSideLivery, [1.56 * S, 0.58 * S], {
        face: '-x', offsetUV: [-0.35 * S, -0.34 * S], surfaceOffset: 0.0045, conformToSurface: 'auto', parent: chassisPivot
    });
    mountSurfaceDecal('decal_roof_unit', roofFairing, decalRoofNum, [0.58 * S, 0.58 * S], {
        face: '+y', offsetUV: [0, -0.32 * S], surfaceOffset: 0.0045, conformToSurface: 'auto', parent: chassisPivot
    });

    // ---- 8. Sockets & Colliders ----
    addSocket('driver_seat', chassisPivot, [0, L.floorY + 0.44 * S, L.zNoseStart + 0.24 * S], [0, 0, 0], { accepts: ['character_driver'] });
    for (let i = 0; i < 4; i++) {
        const sgn = i % 2 === 0 ? 1 : -1;
        const rowZ = cabinSpanStart + winPitch * (Math.floor(i / 2) + 0.8);
        addSocket(`passenger_seat_${i + 1}`, chassisPivot, [sgn * 0.56 * S, L.floorY + 0.42 * S, rowZ], [0, 0, 0], { accepts: ['character_rider'] });
    }
    addSocket('coupler_rear', chassisPivot, [0, L.floorY - 0.22 * S, L.zRear - 0.30 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider(chassisPivot, { name: 'col_train_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_train_nose', type: 'box', parentNode: chassisPivot,
        center: [0, L.floorY + 0.42 * S, L.zNoseStart + L.noseLen * 0.46],
        rot: [0.24, 0, 0], halfExtents: [L.halfW * 0.72, 0.52 * S, L.noseLen * 0.48], layer: 'vehicle'
    });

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