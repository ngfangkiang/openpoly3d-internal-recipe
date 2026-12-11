// Asset: railway_bullet_train | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'railway_bullet_train',
    name: 'High-Speed Bullet Train',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'passenger_transit'],
    sceneTags: ['vehicle', 'train', 'bullet_train', 'railway', 'shinkansen', 'transit', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'shinkansen_white', options: ['shinkansen_white', 'crimson_express', 'midnight_maglev'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        carLength: { type: 'number', group: 'proportion', default: 7.4, min: 6.4, max: 8.2, step: 0.3 },
        hasPantograph: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Shinkansen Express', values: { colorway: 'shinkansen_white', accentColor: '', carLength: 7.4, hasPantograph: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Commuter', values: { colorway: 'crimson_express', accentColor: '', carLength: 6.4, hasPantograph: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Express Open', values: { colorway: 'shinkansen_white', accentColor: '', carLength: 8.2, hasPantograph: true, openAmount: 0.85, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Midnight Maglev', values: { colorway: 'midnight_maglev', accentColor: '#00E5FF', carLength: 7.6, hasPantograph: true, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Aero Open', values: { colorway: 'crimson_express', accentColor: '#FF9E2C', carLength: 7.0, hasPantograph: false, openAmount: 0.5, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['high_speed_rail_track', 'modern_metro_station', 'railway_signal_gantry', 'bullet_train_coach'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeLoftSurface, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['shinkansen_white', 'crimson_express', 'midnight_maglev'], 'shinkansen_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const carLength = clamp(options.carLength, 6.4, 8.2, 7.4);
    const hasPantograph = options.hasPantograph !== undefined ? Boolean(options.hasPantograph) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, carLength, hasPantograph, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        shinkansen_white: { body: '#F2F6FA', stripe: '#1E5BB8', skirt: '#2B313B', roofTrim: '#D6DEE8', light: '#00E5FF', code: 'E-01' },
        crimson_express: { body: '#C93B4B', stripe: '#E8B84B', skirt: '#232730', roofTrim: '#EAEFF5', light: '#FF9E2C', code: 'R-07' },
        midnight_maglev: { body: '#252B36', stripe: '#00B4D8', skirt: '#171B22', roofTrim: '#3B4454', light: '#00E5FF', code: 'M-09' }
    };
    const pal = PALETTES[colorway] || PALETTES.shinkansen_white;
    const lightHex = resolveHex(accentColor, pal.light);

    const lenS = carLength * S;
    const halfL = lenS * 0.5;
    const L = strictLayout({
        S,
        length: lenS,
        halfL,
        width: 2.18 * S,
        halfW: 1.09 * S,
        rWheel: 0.30 * S,
        wheelThick: 0.11 * S,
        trackHalfW: 0.72 * S,
        floorY: 0.74 * S,
        beltY: 1.48 * S,
        roofY: 2.52 * S,
        frontBogieZ: halfL * 0.34,
        rearBogieZ: -halfL * 0.56,
        bogieAxleHalfSpan: 0.54 * S,
        doorZ: -halfL * 0.18,
        doorW: 0.86 * S,
        doorH: 1.56 * S,
        cabStartZ: halfL * 0.36,
        noseTipZ: halfL,
        rearZ: -halfL,
        rAxle: 0.055 * S,
        rSpring: 0.078 * S,
        rInsulator: 0.062 * S
    });

    const matBody = makeMat('mat_train_body', 'primary_surface', {
        color: pal.body, roughness: 0.18, metalness: 0.14, hdrClearcoat: 0.86, hdrClearcoatRoughness: 0.10, weathering: roleProfile.weatheringPreset
    });
    const matStripe = makeMat('mat_train_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.28, metalness: 0.24, hdrClearcoat: 0.65
    });
    const matRoofTrim = makeMat('mat_train_roof', 'secondary_trim', {
        color: pal.roofTrim, roughness: 0.42, metalness: 0.16, microKind: 'panel_lines'
    });
    const matSkirt = makeMat('mat_train_skirt', 'secondary_trim', {
        color: pal.skirt, roughness: 0.80, metalness: 0.06, microKind: 'carbon_weave'
    });
    const matBogie = makeMat('mat_train_bogie', 'metal_hardware', {
        color: '#2D333D', roughness: 0.72, metalness: 0.28, microKind: 'metal'
    });
    const matSteel = makeMat('mat_train_steel', 'metal_hardware', {
        color: '#BFCAD6', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matWheel = makeMat('mat_train_wheel', 'metal_hardware', {
        color: '#9BA6B4', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_train_rotor', 'metal_hardware', {
        color: '#67707D', roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matRubber = makeMat('mat_train_rubber', 'secondary_trim', {
        color: '#1D2128', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matCeramic = makeMat('mat_train_ceramic', 'stone_mineral', {
        color: '#8D5B4C', roughness: 0.34, metalness: 0.04
    });
    const matGlass = makeMat('mat_train_glass', 'glass_clear', {
        color: '#6BB8E8', roughness: 0.08, metalness: 0.16, transparent: true, opacity: 0.56, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_train_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.35, nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTaillight = makeMat('mat_train_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.28, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matCabinGlow = makeMat('mat_train_cabinglow', 'emissive_core', {
        color: '#FFE6B0', roughness: 0.25, metalness: 0.02,
        emissive: '#FFE6B0', emissiveIntensity: nightMode ? 0.90 : 0.12,
        dayEmissive: '#FFE6B0', dayEmissiveIntensity: 0.12, nightEmissive: '#FFE6B0', nightEmissiveIntensity: 0.90, nightUseAccent: false
    });
    const matStatusLamp = makeMat('mat_train_status', 'emissive_core', {
        color: '#34E89E', roughness: 0.14, metalness: 0.05,
        emissive: '#34E89E', emissiveIntensity: nightMode ? 1.35 : 0.30,
        dayEmissive: '#34E89E', dayEmissiveIntensity: 0.30, nightEmissive: '#34E89E', nightEmissiveIntensity: 1.35, nightUseAccent: false
    });

    const liveryDecalMat = makeCanvasDecal('mat_train_livery_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(0, h * 0.24, w, h * 0.52);
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, h * 0.16, w, h * 0.06);
        ctx.fillRect(0, h * 0.78, w, h * 0.06);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(`EXPRESS ${pal.code}`, 24, h * 0.50, w - 150);
        ctx.fillStyle = '#FFBE0B';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText('CAR 01', w - 24, h * 0.50, 120);
    }, { width: 512, height: 128, roughness: 0.26, metalness: 0.10, transparent: true });

    const roofCodeDecalMat = makeCanvasDecal('mat_train_roof_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(16, 16, w - 32, h - 32);
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 8;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 96px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.code, w * 0.5, h * 0.52, w - 72);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.08, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.shinkansen_white;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_train_body) matByName.mat_train_body.color.set(p.body);
        if (matByName.mat_train_stripe) matByName.mat_train_stripe.color.set(p.stripe);
        if (matByName.mat_train_skirt) matByName.mat_train_skirt.color.set(p.skirt);
        if (matByName.mat_train_roof) matByName.mat_train_roof.color.set(p.roofTrim);
        if (matByName.mat_train_headlight) {
            matByName.mat_train_headlight.color.set(lx);
            setDayEmissive(matByName.mat_train_headlight, lx, 0.35);
            setNightEmissive(matByName.mat_train_headlight, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-4, 4] }
    }));

    // 1. Primary Sculpted Aerodynamic Bullet Carbody Loft (12-point symmetric closed section)
    const makeTrainSection = (hw, topY, shoulderY, beltY, bellyY, tumbleRatio = 0.84) => {
        const shW = hw * tumbleRatio;
        const crownW = hw * 0.44;
        const botW = hw * 0.90;
        return [
            [0, topY],
            [crownW, topY - (topY - shoulderY) * 0.14],
            [shW, shoulderY],
            [hw, beltY],
            [hw * 0.98, bellyY + (beltY - bellyY) * 0.35],
            [botW, bellyY],
            [0, bellyY],
            [-botW, bellyY],
            [-hw * 0.98, bellyY + (beltY - bellyY) * 0.35],
            [-hw, beltY],
            [-shW, shoulderY],
            [-crownW, topY - (topY - shoulderY) * 0.14]
        ];
    };

    const sRear = makeTrainSection(L.halfW, L.roofY, L.roofY - 0.34 * S, L.beltY, L.floorY, 0.84);
    const sCabin = makeTrainSection(L.halfW, L.roofY, L.roofY - 0.32 * S, L.beltY, L.floorY, 0.85);
    const sCabCrown = makeTrainSection(L.halfW * 0.96, L.roofY - 0.08 * S, L.roofY - 0.42 * S, L.beltY - 0.02 * S, L.floorY, 0.80);
    const sWindshieldMid = makeTrainSection(L.halfW * 0.88, L.roofY - 0.56 * S, L.roofY - 0.86 * S, L.beltY - 0.10 * S, L.floorY + 0.02 * S, 0.72);
    const sDuckbill = makeTrainSection(L.halfW * 0.72, L.beltY - 0.06 * S, L.beltY - 0.24 * S, L.floorY + 0.36 * S, L.floorY + 0.05 * S, 0.68);
    const sNoseFront = makeTrainSection(L.halfW * 0.40, L.floorY + 0.44 * S, L.floorY + 0.32 * S, L.floorY + 0.20 * S, L.floorY + 0.07 * S, 0.64);
    const sNoseTip = makeTrainSection(0.11 * S, L.floorY + 0.24 * S, L.floorY + 0.20 * S, L.floorY + 0.15 * S, L.floorY + 0.10 * S, 0.60);

    const hullPath = [
        [0, 0, L.rearZ + 0.18 * S],
        [0, 0, L.rearZ + 0.48 * S],
        [0, 0, L.cabStartZ],
        [0, 0, L.cabStartZ + (L.noseTipZ - L.cabStartZ) * 0.24],
        [0, 0, L.cabStartZ + (L.noseTipZ - L.cabStartZ) * 0.54],
        [0, 0, L.cabStartZ + (L.noseTipZ - L.cabStartZ) * 0.84],
        [0, 0, L.noseTipZ]
    ];
    const hullStations = [
        { t: 0.0, profile: sRear, scaleX: 1, scaleY: 1 },
        { t: 0.06, profile: sCabin, scaleX: 1, scaleY: 1 },
        { t: 0.64, profile: sCabCrown, scaleX: 1, scaleY: 1 },
        { t: 0.76, profile: sWindshieldMid, scaleX: 1, scaleY: 1 },
        { t: 0.88, profile: sDuckbill, scaleX: 1, scaleY: 1 },
        { t: 0.96, profile: sNoseFront, scaleX: 1, scaleY: 1 },
        { t: 1.0, profile: sNoseTip, scaleX: 1, scaleY: 1 }
    ];
    const hullGeo = makeLoftSurface(hullPath, hullStations, {
        tubularSeg: 30, radialSeg: 18, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothStep: true, smoothCapNormals: true
    });
    const hullMesh = markNamedPart(makeMesh('train_aero_hull', hullGeo, matBody));
    chassisPivot.add(hullMesh);
    hullGeo.dispose();

    // 2. Aerodynamic Underframe Core, Snowplow Chin & Side Fairing Skirts (Clear of Bogies)
    const underframe = makeMesh('train_underframe', makeRoundedBox(L.width * 0.72, 0.24 * S, L.length * 0.86, 0.03 * S, 2, 2.4), matSkirt);
    underframe.position.set(0, L.floorY - 0.08 * S, -0.14 * S);
    chassisPivot.add(underframe);

    const chinPlowPts = [
        [-L.halfW * 0.56, 0], [L.halfW * 0.56, 0], [L.halfW * 0.34, 0.38 * S], [-L.halfW * 0.34, 0.38 * S]
    ];
    const chinPlowGeo = makeBeveledExtrude(chinPlowPts, 0.30 * S, 0.025 * S, { axis: 'y', cornerRadius: 0.04 * S });
    const chinPlow = makeMesh('nose_snowplow_skirt', bakeConvexEdgeHighlight(chinPlowGeo), matSkirt);
    chinPlow.position.set(0, L.floorY - 0.26 * S, L.noseTipZ - 0.44 * S);
    chassisPivot.add(chinPlow);
    chinPlowGeo.dispose();

    const midSkirtLen = Math.max(0.9 * S, (L.frontBogieZ - L.rearBogieZ) - 2.04 * S);
    const midSkirtZ = (L.frontBogieZ + L.rearBogieZ) * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const midSkirt = makeMesh(`side_skirt_mid_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.38 * S, midSkirtLen, 0.024 * S, 2, 2.5)), matSkirt);
        midSkirt.position.set(sgn * (L.halfW - 0.09 * S), L.floorY - 0.14 * S, midSkirtZ);
        const liveryBand = makeMesh(`side_livery_stripe_${tag}`, makeRoundedBox(0.032 * S, 0.16 * S, L.length * 0.62, 0.008 * S, 1, 2.4), matStripe);
        liveryBand.position.set(sgn * (L.halfW + 0.002 * S), L.beltY - 0.16 * S, -0.44 * S);
        chassisPivot.add(midSkirt, liveryBand);
    }

    // 3. Twin Railway Bogies + 8 Flanged Steel Wheels (Zero Clip, Radial X AO)
    const wheelProfile = [
        [0, -L.wheelThick * 0.5],
        [L.rWheel, -L.wheelThick * 0.5],
        [L.rWheel, L.wheelThick * 0.18],
        [L.rWheel + 0.036 * S, L.wheelThick * 0.32],
        [L.rWheel + 0.036 * S, L.wheelThick * 0.50],
        [L.rWheel * 0.72, L.wheelThick * 0.50],
        [L.rWheel * 0.68, L.wheelThick * 0.24],
        [0, L.wheelThick * 0.24]
    ];
    const wheelGeoL = makeLatheProfile(wheelProfile, 18);
    wheelGeoL.rotateZ(-Math.PI * 0.5);
    const wheelGeoR = makeLatheProfile(wheelProfile, 18);
    wheelGeoR.rotateZ(Math.PI * 0.5);

    const rotorGeo = makeLatheProfile([
        [0, -0.025 * S], [L.rWheel * 0.62, -0.025 * S], [L.rWheel * 0.62, 0.025 * S], [0, 0.025 * S]
    ], 14);
    rotorGeo.rotateZ(Math.PI * 0.5);

    const springGeo = makeLatheProfile([
        [0, 0], [L.rSpring, 0], [L.rSpring * 0.86, 0.04 * S], [L.rSpring, 0.08 * S],
        [L.rSpring * 0.86, 0.12 * S], [L.rSpring, 0.16 * S], [L.rSpring * 0.86, 0.20 * S],
        [L.rSpring, 0.24 * S], [0, 0.24 * S]
    ], 12);

    const bogies = [
        { tag: 'f', z: L.frontBogieZ },
        { tag: 'r', z: L.rearBogieZ }
    ];
    for (const bogie of bogies) {
        const bolster = makeMesh(`bogie_bolster_${bogie.tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.trackHalfW * 2.18, 0.18 * S, 0.42 * S, 0.025 * S, 2, 2.4)), matBogie);
        bolster.position.set(0, L.rWheel + 0.18 * S, bogie.z);
        chassisPivot.add(bolster);

        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const sideBeam = makeMesh(`bogie_frame_${bogie.tag}_${sideTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.16 * S, L.bogieAxleHalfSpan * 2.38, 0.02 * S, 2, 2.4)), matBogie);
            sideBeam.position.set(sgn * (L.trackHalfW + 0.14 * S), L.rWheel + 0.06 * S, bogie.z);
            const spring = makeMesh(`bogie_spring_${bogie.tag}_${sideTag}`, springGeo, matSteel);
            spring.position.set(sgn * (L.trackHalfW + 0.14 * S), L.rWheel + 0.14 * S, bogie.z);
            chassisPivot.add(sideBeam, spring);
        }

        const axleOffsets = [
            { sub: '', dz: L.bogieAxleHalfSpan },
            { sub: '2', dz: -L.bogieAxleHalfSpan }
        ];
        for (const ax of axleOffsets) {
            const zAx = bogie.z + ax.dz;
            makeStrutBetween(`axle_shaft_${bogie.tag}${ax.sub}`, [-L.trackHalfW - 0.12 * S, L.rWheel, zAx], [L.trackHalfW + 0.12 * S, L.rWheel, zAx], L.rAxle, matBogie, { parent: chassisPivot });
            for (const side of ['l', 'r']) {
                const sgn = side === 'l' ? 1 : -1;
                const wPivot = mountPivotAtLocal(`wheel_${bogie.tag}${side}${ax.sub}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zAx], {
                    role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
                });
                const wMesh = makeMesh(`rail_wheel_${bogie.tag}${side}${ax.sub}`, side === 'l' ? wheelGeoL : wheelGeoR, matWheel);
                const rMesh = makeMesh(`rail_rotor_${bogie.tag}${side}${ax.sub}`, rotorGeo, matRotor);
                rMesh.position.x = -sgn * 0.075 * S;
                wPivot.add(wMesh, rMesh);

                const box = makeMesh(`axlebox_${bogie.tag}${side}${ax.sub}`, makeRoundedBox(0.14 * S, 0.17 * S, 0.18 * S, 0.02 * S, 1, 2.4), matBogie);
                box.position.set(sgn * (L.trackHalfW + 0.14 * S), L.rWheel, zAx);
                chassisPivot.add(box);
            }
        }
    }
    wheelGeoL.dispose();
    wheelGeoR.dispose();
    rotorGeo.dispose();
    springGeo.dispose();

    // 4. Swept Panoramic Cab Windshield, Driver Interior & Wipers
    const wsBack = makeMesh('cab_interior_backing', makeRoundedBox(L.width * 0.62, 0.48 * S, 0.76 * S, 0.04 * S, 1, 2.2), matSkirt);
    wsBack.position.set(0, L.beltY + 0.34 * S, L.cabStartZ + 0.56 * S);
    const driverSeat = makeMesh('cab_driver_seat', makeRoundedBox(0.46 * S, 0.58 * S, 0.42 * S, 0.05 * S, 2, 2.3), matStripe);
    driverSeat.position.set(0, L.beltY + 0.18 * S, L.cabStartZ + 0.34 * S);
    const dashGlow = makeMesh('cab_hud_console', makeRoundedBox(0.68 * S, 0.14 * S, 0.18 * S, 0.02 * S, 1, 2.4), matHeadlight, false);
    dashGlow.position.set(0, L.beltY + 0.16 * S, L.cabStartZ + 0.88 * S);
    chassisPivot.add(wsBack, driverSeat, dashGlow);

    const canopyPts = [
        [0, L.roofY - 0.16 * S, L.cabStartZ + 0.10 * S],
        [0, L.roofY - 0.42 * S, L.cabStartZ + 0.66 * S],
        [0, L.beltY + 0.16 * S, L.cabStartZ + 1.24 * S]
    ];
    const canopyStations = [
        { t: 0.0, profile: 'd_trim', scaleX: 0.22 * S, scaleY: L.halfW * 0.74 },
        { t: 0.5, profile: 'd_trim', scaleX: 0.20 * S, scaleY: L.halfW * 0.70 },
        { t: 1.0, profile: 'd_trim', scaleX: 0.14 * S, scaleY: L.halfW * 0.56 }
    ];
    const wsGeo = makeLoftSurface(canopyPts, canopyStations, {
        tubularSeg: 14, radialSeg: 14, normalHint: [0, 1, 0], binormalHint: [1, 0, 0], smoothCapNormals: true
    });
    const windshield = markNamedPart(makeMesh('cab_windshield_glass', wsGeo, matGlass, false));
    chassisPivot.add(windshield);
    wsGeo.dispose();

    const wsFrame = makeMesh('cab_windshield_mullion', makeRoundedBox(0.06 * S, 0.07 * S, 1.18 * S, 0.012 * S, 1, 2.4), matSkirt);
    wsFrame.position.set(0, L.roofY - 0.42 * S, L.cabStartZ + 0.66 * S);
    wsFrame.rotation.x = 0.52;
    chassisPivot.add(wsFrame);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `cab_wiper_${tag}`,
            [sgn * 0.18 * S, L.beltY + 0.14 * S, L.cabStartZ + 1.18 * S],
            [sgn * 0.48 * S, L.beltY + 0.46 * S, L.cabStartZ + 0.78 * S],
            0.014 * S, matRubber, { parent: chassisPivot }
        );
    }

    // 5. Recessed Passenger Window Ribbons & Articulated Sliding Boarding Doors (Left & Right)
    const winBandZ = L.cabStartZ - 1.12 * S;
    const winBandLen = Math.max(1.8 * S, (L.cabStartZ - (L.doorZ + L.doorW * 0.62)) - 0.14 * S);
    const aftWinLen = Math.max(1.1 * S, ((L.doorZ - L.doorW * 0.62) - (L.rearZ + 0.36 * S)) - 0.14 * S);
    const aftWinZ = ((L.doorZ - L.doorW * 0.62) + (L.rearZ + 0.36 * S)) * 0.5;
    const fwdWinZ = (L.cabStartZ + (L.doorZ + L.doorW * 0.62)) * 0.5;

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const faceAxis = side === 'l' ? '+x' : '-x';

        // Forward passenger window ribbon
        const fwdFrame = makeMesh(`win_frame_fwd_${side}`, makeRecessedPanel(0.08 * S, 0.54 * S, winBandLen, 0.04 * S, 0.045 * S, 0.01 * S, { upAxis: faceAxis }), matSkirt);
        fwdFrame.position.set(sgn * (L.halfW - 0.03 * S), L.beltY + 0.36 * S, fwdWinZ);
        const fwdGlow = makeMesh(`win_glow_fwd_${side}`, makeRoundedBox(0.02 * S, 0.42 * S, winBandLen - 0.12 * S, 0.006 * S, 1, 2.2), matCabinGlow, false);
        fwdGlow.position.set(sgn * (L.halfW - 0.045 * S), L.beltY + 0.36 * S, fwdWinZ);
        const fwdGlass = makeMesh(`win_glass_fwd_${side}`, makeRoundedBox(0.022 * S, 0.45 * S, winBandLen - 0.08 * S, 0.008 * S, 1, 2.4), matGlass, false);
        fwdGlass.position.set(sgn * (L.halfW + 0.002 * S), L.beltY + 0.36 * S, fwdWinZ);
        chassisPivot.add(fwdFrame, fwdGlow, fwdGlass);

        // Window mullions stepped proudly in X
        for (let i = 0; i < 3; i++) {
            const mz = fwdWinZ - winBandLen * 0.30 + i * (winBandLen * 0.30);
            const mullion = makeMesh(`win_mullion_${side}_${i}`, makeRoundedBox(0.034 * S, 0.48 * S, 0.055 * S, 0.008 * S, 1, 2.4), matSkirt);
            mullion.position.set(sgn * (L.halfW + 0.012 * S), L.beltY + 0.36 * S, mz);
            chassisPivot.add(mullion);
        }

        // Aft passenger window ribbon
        const aftFrame = makeMesh(`win_frame_aft_${side}`, makeRecessedPanel(0.08 * S, 0.54 * S, aftWinLen, 0.04 * S, 0.045 * S, 0.01 * S, { upAxis: faceAxis }), matSkirt);
        aftFrame.position.set(sgn * (L.halfW - 0.03 * S), L.beltY + 0.36 * S, aftWinZ);
        const aftGlow = makeMesh(`win_glow_aft_${side}`, makeRoundedBox(0.02 * S, 0.42 * S, aftWinLen - 0.12 * S, 0.006 * S, 1, 2.2), matCabinGlow, false);
        aftGlow.position.set(sgn * (L.halfW - 0.045 * S), L.beltY + 0.36 * S, aftWinZ);
        const aftGlass = makeMesh(`win_glass_aft_${side}`, makeRoundedBox(0.022 * S, 0.45 * S, aftWinLen - 0.08 * S, 0.008 * S, 1, 2.4), matGlass, false);
        aftGlass.position.set(sgn * (L.halfW + 0.002 * S), L.beltY + 0.36 * S, aftWinZ);
        chassisPivot.add(aftFrame, aftGlow, aftGlass);

        // Recessed boarding vestibule alcove (zero BLIND_SEALED_DOOR)
        const vestibule = makeMesh(`door_vestibule_${side}`, makeRecessedPanel(0.18 * S, L.doorH, L.doorW, 0.045 * S, 0.14 * S, 0.012 * S, { upAxis: faceAxis }), matSkirt);
        vestibule.position.set(sgn * (L.halfW - 0.07 * S), L.floorY + L.doorH * 0.5 + 0.04 * S, L.doorZ);
        const stepSill = makeMesh(`door_sill_${side}`, makeRoundedBox(0.14 * S, 0.045 * S, L.doorW * 0.94, 0.01 * S, 1, 2.4), matSteel);
        stepSill.position.set(sgn * (L.halfW - 0.02 * S), L.floorY + 0.03 * S, L.doorZ);
        const statusLamp = makeMesh(`door_status_lamp_${side}`, makeRoundedBox(0.03 * S, 0.045 * S, 0.16 * S, 0.008 * S, 1, 2.6), matStatusLamp, false);
        statusLamp.position.set(sgn * (L.halfW + 0.012 * S), L.floorY + L.doorH + 0.10 * S, L.doorZ);
        chassisPivot.add(vestibule, stepSill, statusLamp);

        // Articulated Prismatic Sliding Door
        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, chassisPivot, [sgn * (L.halfW + 0.016 * S), L.floorY + L.doorH * 0.5 + 0.04 * S, L.doorZ], {
            role: 'door_slide', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-0.72 * S, 0] }, defaultOpenRatio: openAmount
        }));
        const doorOffset = makeOffsetGroup(doorPivot, `door_${side}_offset`, { pos: [0, 0, -openAmount * 0.68 * S] });
        const doorLeaf = makeMesh(`door_leaf_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, L.doorH * 0.96, L.doorW * 0.96, 0.014 * S, 2, 2.5)), matBody);
        const doorStripe = makeMesh(`door_stripe_${side}`, makeRoundedBox(0.052 * S, 0.15 * S, L.doorW * 0.94, 0.008 * S, 1, 2.4), matStripe);
        doorStripe.position.set(0, -0.22 * S, 0);
        const doorWindow = makeMesh(`door_window_${side}`, makeRoundedBox(0.054 * S, 0.56 * S, L.doorW * 0.52, 0.012 * S, 1, 2.5), matGlass, false);
        doorWindow.position.set(0, 0.24 * S, 0);
        const grabRail = makeMesh(`door_rail_${side}`, makeRoundedBox(0.026 * S, 0.38 * S, 0.026 * S, 0.008 * S, 1, 2.4), matSteel);
        grabRail.position.set(sgn * 0.028 * S, -0.02 * S, L.doorW * 0.34);
        doorOffset.add(doorLeaf, doorStripe, doorWindow, grabRail);
    }

    // 6. Nose Headlights, DRL Chevrons & Split Coupler Hatch Seam
    const couplerSeam = makeMesh('nose_coupler_cover', bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.24 * S, 0.32 * S, 0.04 * S, 2, 2.4)), matRoofTrim);
    couplerSeam.position.set(0, L.floorY + 0.18 * S, L.noseTipZ - 0.16 * S);
    chassisPivot.add(couplerSeam);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.28 * S, 0.14 * S, 0.10 * S, 0.022 * S, 0.04 * S, 0.008 * S), matSkirt);
        hlBezel.position.set(sgn * 0.52 * S, L.floorY + 0.50 * S, L.noseTipZ - 0.62 * S);
        hlBezel.rotation.y = sgn * 0.34;
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.22 * S, 0.08 * S, 0.03 * S, 0.01 * S, 1, 2.8), matHeadlight, false);
        hlLens.position.set(sgn * 0.54 * S, L.floorY + 0.50 * S, L.noseTipZ - 0.58 * S);
        hlLens.rotation.y = sgn * 0.34;
        const drlStrip = makeMesh(`nose_drl_${tag}`, makeRoundedBox(0.036 * S, 0.042 * S, 0.58 * S, 0.008 * S, 1, 2.6), matHeadlight, false);
        drlStrip.position.set(sgn * 0.64 * S, L.floorY + 0.54 * S, L.noseTipZ - 0.96 * S);
        drlStrip.rotation.y = sgn * 0.22;
        chassisPivot.add(hlBezel, hlLens, drlStrip);
    }

    // 7. Rear Inter-Car Accordion Gangway Bellows, Scharfenberg Coupler & Tail Light Bar (Back 3/4 Polish)
    for (let i = 0; i < 4; i++) {
        const ribW = (1.36 - (i % 2) * 0.06) * S;
        const ribH = (1.62 - (i % 2) * 0.05) * S;
        const rib = makeMesh(`gangway_rib_${i}`, makeRoundedBox(ribW, ribH, 0.065 * S, 0.018 * S, 1, 2.4), matRubber);
        rib.position.set(0, L.floorY + 0.86 * S, L.rearZ + 0.12 * S - i * 0.068 * S);
        chassisPivot.add(rib);
    }
    const rearDoor = makeMesh('rear_gangway_door', makeRecessedPanel(0.86 * S, 1.46 * S, 0.08 * S, 0.05 * S, 0.04 * S, 0.01 * S, { upAxis: '-z' }), matRoofTrim);
    rearDoor.position.set(0, L.floorY + 0.84 * S, L.rearZ - 0.11 * S);
    const rearCoupler = makeMesh('rear_coupler_head', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.22 * S, 0.44 * S, 0.03 * S, 2, 2.4)), matSteel);
    rearCoupler.position.set(0, L.floorY - 0.04 * S, L.rearZ - 0.16 * S);
    const tailBar = makeMesh('rear_taillight_bar', makeRoundedBox(1.56 * S, 0.085 * S, 0.04 * S, 0.012 * S, 1, 2.8), matTaillight, false);
    tailBar.position.set(0, L.roofY - 0.22 * S, L.rearZ + 0.14 * S);
    chassisPivot.add(rearDoor, rearCoupler, tailBar);

    for (const sgn of [-1, 1]) {
        const hose = makeMesh(`rear_brake_hose_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube([
            [sgn * 0.26 * S, L.floorY - 0.02 * S, L.rearZ + 0.04 * S],
            [sgn * 0.34 * S, L.floorY - 0.22 * S, L.rearZ - 0.14 * S],
            [sgn * 0.16 * S, L.floorY - 0.14 * S, L.rearZ - 0.24 * S]
        ], 0.024 * S, 10, 8), matRubber);
        chassisPivot.add(hose);
    }

    // 8. Roof HVAC Pod, Asymmetric Telemetry Antenna & Side Service Hatch (Top-Down + Asymmetry)
    const hvacPod = makeMesh('roof_hvac_pod', bakeConvexEdgeHighlight(makeRoundedBox(1.16 * S, 0.18 * S, 1.86 * S, 0.04 * S, 2, 2.4)), matRoofTrim);
    hvacPod.position.set(0, L.roofY + 0.06 * S, 0.18 * S);
    const hvacGrille = makeMesh('roof_hvac_grille', makeRecessedPanel(0.84 * S, 0.05 * S, 1.32 * S, 0.04 * S, 0.03 * S, 0.008 * S, { upAxis: '+y' }), matSkirt);
    hvacGrille.position.set(0, L.roofY + 0.14 * S, 0.18 * S);
    chassisPivot.add(hvacPod, hvacGrille);

    // Macro Asymmetric Focal Accent 1: Offset +X Roof Telemetry Fin & Whip Antenna
    const antennaBase = makeMesh('roof_telemetry_fin', bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.22 * S, 0.34 * S, 0.018 * S, 2, 2.5)), matStripe);
    antennaBase.position.set(0.46 * S, L.roofY + 0.08 * S, L.cabStartZ - 0.36 * S);
    const antennaMast = makeMesh('roof_telemetry_mast', makeTaperedTube([
        [0.46 * S, L.roofY + 0.16 * S, L.cabStartZ - 0.42 * S],
        [0.46 * S, L.roofY + 0.46 * S, L.cabStartZ - 0.54 * S]
    ], [0.018 * S, 0.009 * S], 8, 8), matSteel);
    chassisPivot.add(antennaBase, antennaMast);

    // Macro Asymmetric Focal Accent 2: Driver-Side (-X) Emergency Release Hatch
    const serviceHatch = makeMesh('side_service_hatch_r', makeRecessedPanel(0.05 * S, 0.30 * S, 0.36 * S, 0.025 * S, 0.024 * S, 0.008 * S, { upAxis: '-x' }), matRoofTrim);
    serviceHatch.position.set(-L.halfW + 0.005 * S, L.floorY + 0.34 * S, L.cabStartZ - 0.18 * S);
    chassisPivot.add(serviceHatch);

    // 9. Optional Roof High-Voltage Pantograph Assembly (Structure Knob: hasPantograph)
    if (hasPantograph) {
        const pantoZ = L.rearBogieZ + 0.28 * S;
        const pantoBase = makeMesh('pantograph_base_frame', bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.08 * S, 0.96 * S, 0.018 * S, 2, 2.4)), matSkirt);
        pantoBase.position.set(0, L.roofY + 0.03 * S, pantoZ);
        chassisPivot.add(pantoBase);

        const insGeo = makeLatheProfile([
            [0, 0], [L.rInsulator, 0], [L.rInsulator * 0.65, 0.03 * S], [L.rInsulator, 0.06 * S],
            [L.rInsulator * 0.65, 0.09 * S], [L.rInsulator, 0.12 * S], [L.rInsulator * 0.72, 0.15 * S], [0, 0.15 * S]
        ], 10);
        for (const sx of [-0.34 * S, 0.34 * S]) {
            for (const sz of [-0.34 * S, 0.34 * S]) {
                const ins = makeMesh(`panto_insulator_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, insGeo, matCeramic);
                ins.position.set(sx, L.roofY + 0.05 * S, pantoZ + sz);
                chassisPivot.add(ins);
            }
        }
        insGeo.dispose();

        // Aerodynamic Noise-Reduction Side Shields
        const shieldPts = [[-0.58 * S, 0], [0.58 * S, 0], [0.38 * S, 0.28 * S], [-0.38 * S, 0.28 * S]];
        const shieldGeo = makeBeveledExtrude(shieldPts, 0.06 * S, 0.012 * S, { axis: 'x', cornerRadius: 0.02 * S });
        for (const sgn of [-1, 1]) {
            const shield = makeMesh(`panto_noise_shield_${sgn > 0 ? 'l' : 'r'}`, shieldGeo, matBody);
            shield.position.set(sgn * 0.62 * S, L.roofY + 0.02 * S, pantoZ);
            chassisPivot.add(shield);
        }
        shieldGeo.dispose();

        // High-Voltage Roof Conduit Cable
        const hvCable = makeMesh('roof_hv_cable', makeTaperedTube([
            [0.24 * S, L.roofY + 0.09 * S, pantoZ + 0.34 * S],
            [0.28 * S, L.roofY + 0.08 * S, pantoZ + 0.92 * S],
            [0.18 * S, L.roofY + 0.08 * S, 0.18 * S - 0.86 * S]
        ], 0.022 * S, 10, 8), matCeramic);
        chassisPivot.add(hvCable);

        // Articulated Single-Arm Pantograph Pivot
        const pantoPivot = markNamedPart(mountPivotAtLocal('pantograph_pivot', chassisPivot, [0, L.roofY + 0.18 * S, pantoZ - 0.26 * S], {
            role: 'pantograph_lift', axes: ['x'], limitsDeg: { x: [-28, 12] }, defaultOpenRatio: openAmount
        }));
        const pantoOffset = makeOffsetGroup(pantoPivot, 'pantograph_offset', { rot: [-openAmount * 0.26, 0, 0] });
        makeStrutBetween('panto_lower_arm', [0, 0, 0], [0, 0.34 * S, 0.68 * S], 0.028 * S, matSteel, { parent: pantoOffset });
        makeStrutBetween('panto_upper_arm', [0, 0.34 * S, 0.68 * S], [0, 0.68 * S, 0.14 * S], 0.022 * S, matSteel, { parent: pantoOffset });
        const collectorBow = makeMesh('panto_collector_bow', makeRoundedBox(1.18 * S, 0.042 * S, 0.14 * S, 0.01 * S, 1, 2.4), matSteel);
        collectorBow.position.set(0, 0.70 * S, 0.14 * S);
        pantoOffset.add(collectorBow);
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`panto_horn_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.56 * S, 0.70 * S, 0.14 * S], [sgn * 0.72 * S, 0.62 * S, 0.14 * S], 0.014 * S, matStripe, { parent: pantoOffset });
        }
    }

    // 10. 512px Livery & Roof Identification Decals
    mountSurfaceDecal('decal_livery_l', hullMesh, liveryDecalMat, [1.52 * S, 0.34 * S], {
        face: '+x', surfaceOffset: 0.008 * S, offsetUV: [0.35 * S, -0.30 * S], conformToSurface: 'auto', parent: chassisPivot
    });
    mountSurfaceDecal('decal_livery_r', hullMesh, liveryDecalMat, [1.52 * S, 0.34 * S], {
        face: '-x', surfaceOffset: 0.008 * S, offsetUV: [-0.35 * S, -0.30 * S], conformToSurface: 'auto', parent: chassisPivot
    });
    mountSurfaceDecal('decal_roof_id', hullMesh, roofCodeDecalMat, [0.96 * S, 0.48 * S], {
        face: '+y', surfaceOffset: 0.008 * S, offsetUV: [0, -1.35 * S], conformToSurface: 'auto', parent: chassisPivot
    });

    // 11. Sockets (Driver + 6 Passenger Transit Seats) & Colliders
    addSocket('driver_seat', chassisPivot, [0, L.beltY + 0.04 * S, L.cabStartZ + 0.34 * S], [0, 0, 0], { accepts: ['character_driver'] });
    const seatZList = [L.cabStartZ - 0.58 * S, L.cabStartZ - 1.38 * S, L.rearZ + 0.96 * S];
    let seatIdx = 1;
    for (const sz of seatZList) {
        for (const sgn of [1, -1]) {
            addSocket(`passenger_seat_${seatIdx++}`, chassisPivot, [sgn * 0.52 * S, L.floorY + 0.34 * S, sz], [0, 0, 0], { accepts: ['character_rider'] });
        }
    }

    addAutoCollider(chassisPivot, { name: 'col_train_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_train_nose_obb', type: 'box', parentNode: chassisPivot,
        center: [0, L.floorY + 0.62 * S, L.cabStartZ + (L.noseTipZ - L.cabStartZ) * 0.52],
        rot: [0.34, 0, 0],
        halfExtents: [L.halfW * 0.78, 0.54 * S, (L.noseTipZ - L.cabStartZ) * 0.48],
        layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontBogieZ - L.rearBogieZ).toFixed(4))
        }
    });
}