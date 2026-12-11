// Asset: street_skateboard | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sculpted 7-ply concave kicktail skateboard with articulated trucks, bearings, slide rails & underglow.
// Rig: wheeled_vehicle (chassis_pivot -> steer_fl/fr_pivot -> wheel_fl/fr_pivot, wheel_rl/rr_pivot)

export const meta = {
    id: 'street_skateboard',
    name: 'Street Skateboard',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'rideable_board'],
    sceneTags: ['vehicle', 'skateboard', 'street', 'cruiser', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'street_classic', options: ['street_classic', 'neon_cyber', 'sunset_cruiser'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        deckLength: { type: 'number', group: 'proportion', default: 0.86, min: 0.78, max: 0.98, step: 0.04 },
        hasDeckRails: { type: 'boolean', group: 'structure', default: true },
        hasUnderGlow: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Street Classic', values: { colorway: 'street_classic', accentColor: '', deckLength: 0.86, hasDeckRails: true, hasUnderGlow: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Street', values: { colorway: 'street_classic', accentColor: '', deckLength: 0.78, hasDeckRails: false, hasUnderGlow: false, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Longboard Cruiser', values: { colorway: 'sunset_cruiser', accentColor: '', deckLength: 0.98, hasDeckRails: true, hasUnderGlow: true, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Underglow', values: { colorway: 'neon_cyber', accentColor: '#00E5FF', deckLength: 0.90, hasDeckRails: false, hasUnderGlow: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Pro Rail Deck', values: { colorway: 'sunset_cruiser', accentColor: '#FF9E2C', deckLength: 0.82, hasDeckRails: true, hasUnderGlow: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['street_skate_ramp', 'urban_helmet_visor', 'city_asphalt_road', 'vinyl_street_skater'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeLoftSurface, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['street_classic', 'neon_cyber', 'sunset_cruiser'], 'street_classic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const deckLength = clamp(options.deckLength, 0.78, 0.98, 0.86);
    const hasDeckRails = options.hasDeckRails !== undefined ? Boolean(options.hasDeckRails) : true;
    const hasUnderGlow = options.hasUnderGlow !== undefined ? Boolean(options.hasUnderGlow) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, deckLength, hasDeckRails, hasUnderGlow, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        street_classic: {
            wood: '#B88450', deckPaint: '#C93B4B', grip: '#23272F', metal: '#B8C4D0',
            wheel: '#FFF2DC', core: '#C93B4B', bushing: '#FF9E2C', rail: '#2B303A',
            glow: '#00E5FF', stripe: '#FF9E2C'
        },
        neon_cyber: {
            wood: '#7A583B', deckPaint: '#242B38', grip: '#1A1E26', metal: '#8F9AA8',
            wheel: '#D6F5FF', core: '#00E5FF', bushing: '#FF3B6B', rail: '#1E232D',
            glow: '#00E5FF', stripe: '#FF3B6B'
        },
        sunset_cruiser: {
            wood: '#C58E54', deckPaint: '#2F6FD6', grip: '#252932', metal: '#D4A24C',
            wheel: '#FFB347', core: '#2F6FD6', bushing: '#3B8C5A', rail: '#F5EFE0',
            glow: '#FF9E2C', stripe: '#F7C948'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.street_classic;
    const accentHex = resolveHex(accentColor, pal.glow);
    const bushingHex = resolveHex(accentColor, pal.bushing);

    const L = strictLayout({
        S,
        length: deckLength * S,
        halfL: deckLength * 0.5 * S,
        flatHalfL: deckLength * 0.29 * S,
        deckWidth: 0.24 * S,
        deckThick: 0.015 * S,
        concaveDepth: 0.008 * S,
        kickH: 0.044 * S,
        rWheel: 0.036 * S,
        tireW: 0.044 * S,
        rCore: 0.019 * S,
        rBearing: 0.011 * S,
        rAxle: 0.006 * S,
        rKingpin: 0.0065 * S,
        rBolt: 0.0042 * S,
        deckY: 0.106 * S,
        deckTopY: (0.106 + 0.0075) * S,
        deckBotY: (0.106 - 0.0075) * S,
        riserH: 0.008 * S,
        baseplateH: 0.009 * S,
        frontAxleZ: deckLength * 0.235 * S,
        rearAxleZ: -deckLength * 0.235 * S,
        trackHalfW: 0.102 * S,
        hasDeckRails,
        hasUnderGlow
    });

    const matWood = makeMat('mat_deck_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.68, metalness: 0.02, microTexture: true, microKind: 'wood',
        weathering: roleProfile.weatheringPreset
    });
    const matGrip = makeMat('mat_deck_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.92, metalness: 0.02, microTexture: true, microKind: 'rubber'
    });
    const matTruckMetal = makeMat('mat_truck_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSteel = makeMat('mat_hardware_steel', 'metal_hardware', {
        color: '#D6DFE8', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matRiser = makeMat('mat_riser_rubber', 'secondary_trim', {
        color: '#20242C', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matBushing = makeMat('mat_bushing_accent', 'cloth_accent', {
        color: bushingHex, roughness: 0.42, metalness: 0.04
    });
    const matRail = makeMat('mat_slide_rail', 'secondary_trim', {
        color: pal.rail, roughness: 0.46, metalness: 0.06
    });
    const matStripe = makeMat('mat_nose_stripe', 'primary_surface', {
        color: pal.stripe, roughness: 0.36, metalness: 0.08
    });
    const matWheel = makeMat('mat_wheel_urethane', 'primary_surface', {
        color: pal.wheel, roughness: 0.44, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matWheelCore = makeMat('mat_wheel_core', 'metal_hardware', {
        color: pal.core, roughness: 0.28, metalness: 0.48, hdrMetalness: 0.82, aoAxis: 'radial_x'
    });
    const matBearing = makeMat('mat_bearing_shield', 'metal_hardware', {
        color: '#E63946', roughness: 0.20, metalness: 0.52, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matWheelNut = makeMat('mat_wheel_nut', 'metal_hardware', {
        color: '#D6DFE8', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matGlow = makeMat('mat_underglow_led', 'emissive_core', {
        color: accentHex, roughness: 0.14, metalness: 0.04,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.28,
        nightEmissive: accentHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLed = makeMat('mat_tail_led', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.04,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.24,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matBottomDecal = makeCanvasDecal('mat_deck_graphic', (ctx, w, h) => {
        ctx.fillStyle = pal.deckPaint;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.beginPath();
        ctx.moveTo(0, h * 0.14);
        ctx.lineTo(w, h * 0.04);
        ctx.lineTo(w, h * 0.24);
        ctx.lineTo(0, h * 0.34);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = accentHex;
        ctx.beginPath();
        ctx.moveTo(0, h * 0.66);
        ctx.lineTo(w, h * 0.56);
        ctx.lineTo(w, h * 0.72);
        ctx.lineTo(0, h * 0.82);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.48, w * 0.26, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#1C2028';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.48, w * 0.22, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 74px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SK8', w * 0.5, h * 0.46, w * 0.40);
        ctx.fillStyle = pal.stripe;
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('OPENPOLY', w * 0.5, h * 0.57, w * 0.42);
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.06, transparent: false });

    const matStickerDecal = makeCanvasDecal('mat_nose_sticker', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = pal.deckPaint;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 88px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('01', w * 0.5, h * 0.52, w * 0.58);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.street_classic;
        const gx = rHex(applied.accentColor, p.glow);
        const bx = rHex(applied.accentColor, p.bushing);
        if (matByName.mat_deck_wood) matByName.mat_deck_wood.color.set(p.wood);
        if (matByName.mat_deck_grip) matByName.mat_deck_grip.color.set(p.grip);
        if (matByName.mat_truck_metal) matByName.mat_truck_metal.color.set(p.metal);
        if (matByName.mat_wheel_urethane) matByName.mat_wheel_urethane.color.set(p.wheel);
        if (matByName.mat_wheel_core) matByName.mat_wheel_core.color.set(p.core);
        if (matByName.mat_bushing_accent) matByName.mat_bushing_accent.color.set(bx);
        if (matByName.mat_slide_rail) matByName.mat_slide_rail.color.set(p.rail);
        if (matByName.mat_nose_stripe) matByName.mat_nose_stripe.color.set(p.stripe);
        if (matByName.mat_underglow_led) {
            matByName.mat_underglow_led.color.set(gx);
            setDayEmissive(matByName.mat_underglow_led, gx, 0.28);
            setNightEmissive(matByName.mat_underglow_led, gx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 12], z: [-14, 14] }
    }));

    const evalDeckY = (z) => {
        const az = Math.abs(z);
        if (az <= L.flatHalfL) return L.deckY;
        const u = Math.min(1, (az - L.flatHalfL) / Math.max(0.001, L.halfL - L.flatHalfL));
        return L.deckY + L.kickH * u * u;
    };

    const makeDeckSection = (halfW, thick, conc) => [
        [halfW, conc * 0.5],
        [halfW * 0.93, thick * 0.5 + conc],
        [halfW * 0.48, thick * 0.5 + conc * 0.28],
        [0, thick * 0.5],
        [-halfW * 0.48, thick * 0.5 + conc * 0.28],
        [-halfW * 0.93, thick * 0.5 + conc],
        [-halfW, conc * 0.5],
        [-halfW * 0.93, -thick * 0.5 + conc],
        [-halfW * 0.48, -thick * 0.5 + conc * 0.28],
        [0, -thick * 0.5],
        [halfW * 0.48, -thick * 0.5 + conc * 0.28],
        [halfW * 0.93, -thick * 0.5 + conc]
    ];

    const stationDefs = [
        { u: -1.0, wf: 0.20, cf: 0.0 },
        { u: -0.94, wf: 0.62, cf: 0.15 },
        { u: -0.82, wf: 0.88, cf: 0.45 },
        { u: -0.64, wf: 0.98, cf: 0.85 },
        { u: -0.45, wf: 1.00, cf: 1.0 },
        { u: 0.0, wf: 1.00, cf: 1.0 },
        { u: 0.45, wf: 1.00, cf: 1.0 },
        { u: 0.64, wf: 0.98, cf: 0.85 },
        { u: 0.82, wf: 0.88, cf: 0.45 },
        { u: 0.94, wf: 0.62, cf: 0.15 },
        { u: 1.0, wf: 0.20, cf: 0.0 }
    ];

    const deckPath = stationDefs.map((st) => {
        const z = st.u * L.halfL;
        return [0, evalDeckY(z), z];
    });
    const deckStations = stationDefs.map((st, idx) => ({
        t: idx / (stationDefs.length - 1),
        profile: makeDeckSection(L.deckWidth * 0.5 * st.wf, L.deckThick, L.concaveDepth * st.cf),
        scaleX: 1, scaleY: 1
    }));
    const deckGeo = makeLoftSurface(deckPath, deckStations, {
        tubularSeg: 28, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const deckMesh = markNamedPart(makeMesh('deck_maple_body', deckGeo, matWood));
    chassisPivot.add(deckMesh);
    deckGeo.dispose();

    const gripPath = stationDefs.map((st) => {
        const z = st.u * L.halfL * 0.965;
        return [0, evalDeckY(z) + L.deckThick * 0.5 + 0.0018 * S, z];
    });
    const gripStations = stationDefs.map((st, idx) => ({
        t: idx / (stationDefs.length - 1),
        profile: makeDeckSection(L.deckWidth * 0.46 * st.wf, 0.0056 * S, L.concaveDepth * st.cf),
        scaleX: 1, scaleY: 1
    }));
    const gripGeo = makeLoftSurface(gripPath, gripStations, {
        tubularSeg: 24, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    chassisPivot.add(markNamedPart(makeMesh('deck_griptape_top', gripGeo, matGrip)));
    gripGeo.dispose();

    const noseStripe = makeMesh(
        'deck_nose_inlay_stripe',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckWidth * 0.84, 0.006 * S, 0.022 * S, 0.002 * S, 1, 2.4)),
        matStripe
    );
    noseStripe.position.set(0, L.deckTopY + 0.0062 * S, L.frontAxleZ - 0.068 * S);
    noseStripe.rotation.y = 0.14;
    chassisPivot.add(noseStripe);

    mountSurfaceDecal('deck_bottom_graphic_decal', deckMesh, matBottomDecal, [L.deckWidth * 0.76, L.flatHalfL * 1.44], {
        face: '-y', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: chassisPivot
    });
    mountSurfaceDecal('deck_nose_sticker_decal', deckMesh, matStickerDecal, [0.064 * S, 0.064 * S], {
        face: '-y', shape: 'circle', offsetUV: [0.036 * S, -L.frontAxleZ * 0.58],
        surfaceOffset: 0.0055 * S, conformToSurface: 'auto', parent: chassisPivot
    });

    const riserGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.riserH + 0.004 * S, 0.088 * S, 0.004 * S, 2, 2.5));
    const baseplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.060 * S, L.baseplateH + 0.003 * S, 0.084 * S, 0.004 * S, 2, 2.4));
    const boltHeadGeo = makeLatheProfile([
        [0, 0], [L.rBolt, 0], [L.rBolt, 0.0032 * S], [L.rBolt * 0.65, 0.0048 * S], [0, 0.0048 * S]
    ], 8);
    const botNutGeo = makeLatheProfile([
        [0, 0], [L.rBolt * 1.18, 0], [L.rBolt * 1.18, 0.0055 * S], [0, 0.0055 * S]
    ], 6);
    const pivotCupGeo = makeLatheProfile([
        [0, 0], [0.014 * S, 0], [0.015 * S, 0.012 * S], [0.011 * S, 0.024 * S], [0, 0.024 * S]
    ], 10);
    const kingpinGeo = makeLatheProfile([
        [0, 0], [L.rKingpin * 1.45, 0], [L.rKingpin * 1.45, 0.007 * S],
        [L.rKingpin, 0.007 * S], [L.rKingpin, 0.056 * S], [0, 0.056 * S]
    ], 8);
    const bushingBotGeo = makeLatheProfile([
        [0, 0], [0.0145 * S, 0], [0.0155 * S, 0.007 * S], [0.0145 * S, 0.014 * S], [0, 0.014 * S]
    ], 10);
    const bushingTopGeo = makeLatheProfile([
        [0, 0], [0.011 * S, 0], [0.0145 * S, 0.012 * S], [0, 0.012 * S]
    ], 10);
    const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.024 * S, 0.036 * S, 0.006 * S, 2, 2.4));

    const wheelUrethaneGeo = makeLatheProfile([
        [0, -L.tireW * 0.5],
        [L.rCore * 0.95, -L.tireW * 0.5],
        [L.rWheel * 0.88, -L.tireW * 0.48],
        [L.rWheel, -L.tireW * 0.34],
        [L.rWheel, L.tireW * 0.34],
        [L.rWheel * 0.88, L.tireW * 0.48],
        [L.rCore * 0.95, L.tireW * 0.5],
        [0, L.tireW * 0.5]
    ], 18);
    wheelUrethaneGeo.rotateZ(Math.PI * 0.5);

    const wheelCoreGeo = makeLatheProfile([
        [0, -L.tireW * 0.46],
        [L.rCore, -L.tireW * 0.46],
        [L.rCore, L.tireW * 0.46],
        [0, L.tireW * 0.46]
    ], 12);
    wheelCoreGeo.rotateZ(Math.PI * 0.5);

    const bearingGeo = makeLatheProfile([
        [0, -0.004 * S], [L.rBearing, -0.004 * S], [L.rBearing, 0.004 * S], [0, 0.004 * S]
    ], 10);
    bearingGeo.rotateZ(Math.PI * 0.5);

    const axleNutGeo = makeLatheProfile([
        [0, 0], [L.rAxle * 1.35, 0], [L.rAxle * 1.35, 0.007 * S], [L.rAxle * 0.9, 0.009 * S], [0, 0.009 * S]
    ], 6);
    axleNutGeo.rotateZ(Math.PI * 0.5);

    const riserY = L.deckBotY - L.riserH * 0.5 + 0.002 * S;
    const baseplateY = L.deckBotY - L.riserH - L.baseplateH * 0.5 + 0.001 * S;
    const baseplateBotY = baseplateY - L.baseplateH * 0.5;

    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        const dirOut = axleTag === 'f' ? 1 : -1;
        const riser = makeMesh(`truck_riser_${axleTag}`, riserGeo, matRiser);
        riser.position.set(0, riserY, zPos);
        const baseplate = makeMesh(`truck_baseplate_${axleTag}`, baseplateGeo, matTruckMetal);
        baseplate.position.set(0, baseplateY, zPos);

        const pivotCup = makeMesh(`truck_pivot_cup_${axleTag}`, pivotCupGeo, matTruckMetal);
        pivotCup.position.set(0, baseplateBotY - 0.018 * S, zPos + dirOut * 0.024 * S);
        pivotCup.rotation.x = dirOut * 0.36;

        const kingpin = makeMesh(`truck_kingpin_${axleTag}`, kingpinGeo, matSteel);
        kingpin.position.set(0, L.rWheel - 0.006 * S, zPos - dirOut * 0.008 * S);

        const bushBot = makeMesh(`truck_bushing_bot_${axleTag}`, bushingBotGeo, matBushing);
        bushBot.position.set(0, baseplateBotY - 0.015 * S, zPos - dirOut * 0.008 * S);
        const bushTop = makeMesh(`truck_bushing_top_${axleTag}`, bushingTopGeo, matBushing);
        bushTop.position.set(0, L.rWheel + 0.002 * S, zPos - dirOut * 0.008 * S);

        const yoke = markNamedPart(makeMesh(`truck_hanger_yoke_${axleTag}`, yokeGeo, matTruckMetal));
        yoke.position.set(0, L.rWheel + 0.006 * S, zPos);

        chassisPivot.add(riser, baseplate, pivotCup, kingpin, bushBot, bushTop, yoke);

        makeStrutBetween(
            `truck_pivot_nose_${axleTag}`,
            [0, baseplateBotY - 0.004 * S, zPos + dirOut * 0.022 * S],
            [0, L.rWheel + 0.006 * S, zPos],
            [0.010 * S, 0.008 * S], matTruckMetal, { embed: 0.008 * S, radialSeg: 8, parent: chassisPivot }
        );
        makeStrutBetween(
            `truck_axle_beam_${axleTag}`,
            [-L.trackHalfW, L.rWheel, zPos],
            [L.trackHalfW, L.rWheel, zPos],
            L.rAxle, matSteel, { embed: 0.016 * S, radialSeg: 8, parent: chassisPivot }
        );

        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(
                `truck_hanger_arm_${axleTag}${sideTag}`,
                [sgn * 0.014 * S, L.rWheel + 0.006 * S, zPos],
                [sgn * (L.trackHalfW - L.tireW * 0.45), L.rWheel, zPos],
                [0.013 * S, 0.0095 * S], matTruckMetal, { embed: 0.012 * S, radialSeg: 8, parent: chassisPivot }
            );
        }

        const boltOffsets = [
            [-0.020 * S, 0.028 * S], [0.020 * S, 0.028 * S],
            [-0.020 * S, -0.028 * S], [0.020 * S, -0.028 * S]
        ];
        for (const [bIdx, [bx, bz]] of boltOffsets.entries()) {
            const isNoseMarker = axleTag === 'f' && bz > 0;
            const bTop = makeMesh(`truck_bolt_top_${axleTag}_${bIdx + 1}`, boltHeadGeo, isNoseMarker ? matBushing : matSteel);
            bTop.position.set(bx, L.deckTopY + 0.0042 * S, zPos + bz);
            const bNut = makeMesh(`truck_nut_bot_${axleTag}_${bIdx + 1}`, botNutGeo, matSteel);
            bNut.position.set(bx, baseplateBotY - 0.005 * S, zPos + bz);
            chassisPivot.add(bTop, bNut);
        }

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const steerHost = canSteer
                ? markNamedPart(mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                    role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-24, 24] }
                }))
                : chassisPivot;
            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, steerHost, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }));

            const wTire = makeMesh(`wheel_urethane_${axleTag}${side}`, wheelUrethaneGeo, matWheel);
            const wCore = makeMesh(`wheel_core_${axleTag}${side}`, wheelCoreGeo, matWheelCore);
            const wBearOut = makeMesh(`wheel_bearing_out_${axleTag}${side}`, bearingGeo, matBearing);
            wBearOut.position.set(sgn * (L.tireW * 0.44), 0, 0);
            const wBearIn = makeMesh(`wheel_bearing_in_${axleTag}${side}`, bearingGeo, matBearing);
            wBearIn.position.set(-sgn * (L.tireW * 0.44), 0, 0);
            const wNut = makeMesh(`wheel_axle_nut_${axleTag}${side}`, axleNutGeo, matWheelNut);
            wNut.position.set(sgn * (L.tireW * 0.48), 0, 0);
            if (sgn < 0) wNut.rotation.y = Math.PI;
            wPivot.add(wTire, wCore, wBearOut, wBearIn, wNut);
        }
    }

    if (L.hasDeckRails) {
        const railLen = L.flatHalfL * 1.24;
        const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.011 * S, railLen, 0.003 * S, 2, 2.4));
        const tailSkidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.009 * S, 0.036 * S, 0.003 * S, 2, 2.4));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const rail = markNamedPart(makeMesh(`deck_slide_rail_${tag}`, railGeo, matRail));
            rail.position.set(sgn * (L.deckWidth * 0.40), L.deckBotY - 0.003 * S, 0);
            chassisPivot.add(rail);
            for (const [sIdx, sz] of [-0.38, 0.0, 0.38].entries()) {
                const screw = makeMesh(`rail_screw_${tag}_${sIdx + 1}`, botNutGeo, matSteel);
                screw.position.set(sgn * (L.deckWidth * 0.40), L.deckBotY - 0.010 * S, sz * railLen);
                chassisPivot.add(screw);
            }
        }
        const tailSkid = markNamedPart(makeMesh('deck_tail_skid_guard', tailSkidGeo, matRail));
        tailSkid.position.set(0, evalDeckY(-L.halfL * 0.88) - L.deckThick * 0.5 - 0.002 * S, -L.halfL * 0.88);
        tailSkid.rotation.x = -0.26;
        chassisPivot.add(tailSkid);
        railGeo.dispose();
        tailSkidGeo.dispose();
    }

    if (L.hasUnderGlow) {
        const ledLen = L.flatHalfL * 1.12;
        const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.008 * S, ledLen, 0.002 * S, 1, 2.4));
        const stripGeo = makeRoundedBox(0.009 * S, 0.005 * S, ledLen * 0.94, 0.0018 * S, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const house = makeMesh(`underglow_housing_${tag}`, housingGeo, matRiser);
            house.position.set(sgn * (L.deckWidth * 0.28), L.deckBotY - 0.002 * S, 0);
            const strip = makeMesh(`underglow_strip_${tag}`, stripGeo, matGlow, false);
            strip.position.set(sgn * (L.deckWidth * 0.28), L.deckBotY - 0.0065 * S, 0);
            chassisPivot.add(house, strip);
        }
        const batBox = markNamedPart(makeMesh(
            'underglow_battery_pack',
            bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.014 * S, 0.092 * S, 0.004 * S, 2, 2.4)),
            matRiser
        ));
        batBox.position.set(0, L.deckBotY - 0.005 * S, -0.02 * S);
        const nosePod = makeMesh('nose_headlight_led', makeRoundedBox(0.042 * S, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.5), matGlow, false);
        nosePod.position.set(0, baseplateY, L.frontAxleZ + 0.044 * S);
        const tailPod = makeMesh('tail_brake_led', makeRoundedBox(0.042 * S, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.5), matTailLed, false);
        tailPod.position.set(0, baseplateY, L.rearAxleZ - 0.044 * S);
        chassisPivot.add(batBox, nosePod, tailPod);
        housingGeo.dispose();
        stripGeo.dispose();
    }

    riserGeo.dispose();
    baseplateGeo.dispose();
    boltHeadGeo.dispose();
    botNutGeo.dispose();
    pivotCupGeo.dispose();
    kingpinGeo.dispose();
    bushingBotGeo.dispose();
    bushingTopGeo.dispose();
    yokeGeo.dispose();
    wheelUrethaneGeo.dispose();
    wheelCoreGeo.dispose();
    bearingGeo.dispose();
    axleNutGeo.dispose();

    addSocket('driver_seat', chassisPivot, [0, L.deckTopY + 0.005 * S, 0], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('foot_ik_front', chassisPivot, [0, L.deckTopY + 0.005 * S, L.frontAxleZ * 0.72], [0, 0, 0], { accepts: ['character_foot_ik'] });
    addSocket('foot_ik_rear', chassisPivot, [0, L.deckTopY + 0.005 * S, L.rearAxleZ * 0.78], [0, 0, 0], { accepts: ['character_foot_ik'] });

    addAutoCollider(chassisPivot, { name: 'col_skateboard_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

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