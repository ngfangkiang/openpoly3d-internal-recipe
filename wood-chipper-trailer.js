// Asset: wood_chipper_trailer | Pack: construction | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Towable Industrial Brush Chipper

export const meta = {
    id: 'wood_chipper_trailer',
    name: 'Wood Chipper Trailer',
    pack: 'construction',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['towable_trailer', 'swivel_chute', 'folding_feed_table', 'rotary_drum'],
    sceneTags: ['construction', 'forestry', 'wood_chipper', 'trailer', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'forestry_amber', options: ['forestry_amber', 'arborist_green', 'municipal_orange'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        axleCount: { type: 'select', group: 'structure', default: 'tandem', options: ['single', 'tandem'] },
        hasToolboxAndBeacon: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.75, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Forestry Tandem Active', values: { colorway: 'forestry_amber', accentColor: '', axleCount: 'tandem', hasToolboxAndBeacon: true, openAmount: 0.75, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Single Tow', values: { colorway: 'municipal_orange', accentColor: '', axleCount: 'single', hasToolboxAndBeacon: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Arborist Full Open', values: { colorway: 'arborist_green', accentColor: '', axleCount: 'tandem', hasToolboxAndBeacon: true, openAmount: 1.0, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Roadwork Shift', values: { colorway: 'forestry_amber', accentColor: '#FF9E2C', axleCount: 'single', hasToolboxAndBeacon: true, openAmount: 0.75, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Tandem Transport', values: { colorway: 'arborist_green', accentColor: '#00E5FF', axleCount: 'tandem', hasToolboxAndBeacon: false, openAmount: 0.25, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['utility_dump_truck', 'forestry_log_stack', 'mobile_light_tower', 'roadwork_traffic_barrier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        buildVehicleWheel, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeCogPoints, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['forestry_amber', 'arborist_green', 'municipal_orange'], 'forestry_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const axleCount = pick(options.axleCount, ['single', 'tandem'], 'tandem');
    const hasToolboxAndBeacon = options.hasToolboxAndBeacon !== undefined ? Boolean(options.hasToolboxAndBeacon) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.75);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, axleCount, hasToolboxAndBeacon, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        forestry_amber: { body: '#E59A1A', trim: '#2A3038', safety: '#D62828', rim: '#C4CCD4', beacon: '#FF9E2C' },
        arborist_green: { body: '#2E6F40', trim: '#232830', safety: '#F4A226', rim: '#D0D6DC', beacon: '#FF9E2C' },
        municipal_orange: { body: '#DF5A1E', trim: '#252B33', safety: '#F7C927', rim: '#B8C2CC', beacon: '#FFAE00' }
    };
    const pal = PALETTES[colorway] || PALETTES.forestry_amber;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const isTandem = axleCount === 'tandem';
    const L = strictLayout({
        S,
        isTandem: isTandem ? 1 : 0,
        frameW: 1.16 * S,
        frameH: 0.12 * S,
        frameY: 0.50 * S,
        deckTopY: 0.56 * S,
        frameRearZ: -1.16 * S,
        frameFrontZ: 0.96 * S,
        hitchZ: 1.92 * S,
        rWheel: 0.36 * S,
        tireW: 0.24 * S,
        trackHalfW: 0.80 * S,
        frontAxleZ: isTandem ? 0.18 * S : -0.22 * S,
        rearAxleZ: isTandem ? -0.62 * S : -0.22 * S,
        wheelbase: isTandem ? 0.80 * S : 1.70 * S,
        rDrum: 0.50 * S,
        drumZ: -0.34 * S,
        drumY: 1.04 * S,
        drumW: 0.82 * S,
        slewY: 1.56 * S,
        rSlew: 0.23 * S,
        hopperRearZ: -1.18 * S,
        hopperBotY: 0.76 * S,
        hopperTopY: 1.40 * S,
        rJockey: 0.11 * S
    });

    const matBody = makeMat('mat_chipper_body', 'primary_surface', {
        color: pal.body, roughness: 0.34, metalness: 0.12, hdrClearcoat: 0.45, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_chipper_frame', 'secondary_trim', {
        color: pal.trim, roughness: 0.62, metalness: 0.32, hdrMetalness: 0.65, microKind: 'metal'
    });
    const matSteel = makeMat('mat_chipper_steel', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSafety = makeMat('mat_chipper_safety', 'cloth_accent', {
        color: pal.safety, roughness: 0.40, metalness: 0.08
    });
    const matRubber = makeMat('mat_chipper_rubber', 'secondary_trim', {
        color: '#1E2229', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matTire = makeMat('mat_chipper_tire', 'secondary_trim', {
        color: '#1D2128', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_chipper_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_chipper_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_chipper_caliper', 'primary_surface', {
        color: pal.safety, roughness: 0.30, metalness: 0.18, aoAxis: 'radial_x'
    });
    const matBeacon = makeMat('mat_chipper_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.12, metalness: 0.06,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.32,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_chipper_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.50 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.50, nightUseAccent: false
    });
    const matWorkLight = makeMat('mat_chipper_worklight', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.10, metalness: 0.05,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.60 : 0.20,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.20,
        nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.60, nightUseAccent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.forestry_amber;
        const bx = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_chipper_body) matByName.mat_chipper_body.color.set(p.body);
        if (matByName.mat_chipper_frame) matByName.mat_chipper_frame.color.set(p.trim);
        if (matByName.mat_chipper_safety) matByName.mat_chipper_safety.color.set(p.safety);
        if (matByName.mat_chipper_rim) matByName.mat_chipper_rim.color.set(p.rim);
        if (matByName.mat_chipper_caliper) matByName.mat_chipper_caliper.color.set(p.safety);
        if (matByName.mat_chipper_beacon) {
            matByName.mat_chipper_beacon.color.set(bx);
            setDayEmissive(matByName.mat_chipper_beacon, bx, 0.32);
            setNightEmissive(matByName.mat_chipper_beacon, bx, 1.65);
        }
    });

    // ---- 1. Single-Root Chassis Pivot & Heavy Trailer Frame ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-6, 6], z: [-6, 6] }
    }));

    const railLen = L.frameFrontZ - L.frameRearZ;
    const railMidZ = (L.frameFrontZ + L.frameRearZ) * 0.5;
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.frameH, railLen, 0.016 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`frame_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matFrame);
        rail.position.set(sgn * (L.frameW * 0.45), L.frameY, railMidZ);
        chassisPivot.add(rail);
    }
    railGeo.dispose();

    const deckPlate = markNamedPart(makeMesh('trailer_deck_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.frameW * 0.94, 0.045 * S, railLen * 0.96, 0.010 * S, 2, 2.6)), matFrame));
    deckPlate.position.set(0, L.deckTopY - 0.018 * S, railMidZ);
    chassisPivot.add(deckPlate);

    const crossBeamGeo = makeRoundedBox(L.frameW + 0.06 * S, L.frameH * 0.92, 0.11 * S, 0.014 * S, 1, 2.6);
    for (const [tag, zPos] of [['rear', L.frameRearZ + 0.04 * S], ['mid', 0.06 * S], ['front', L.frameFrontZ - 0.04 * S]]) {
        const cb = makeMesh(`frame_crossmember_${tag}`, crossBeamGeo, matFrame);
        cb.position.set(0, L.frameY - 0.006 * S, zPos);
        chassisPivot.add(cb);
    }
    crossBeamGeo.dispose();

    // Rear DOT Taillight Bumper Pods
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const tlBox = makeMesh(`rear_light_housing_${side}`, makeRoundedBox(0.22 * S, 0.11 * S, 0.09 * S, 0.014 * S, 1, 2.6), matFrame);
        tlBox.position.set(sgn * 0.48 * S, L.frameY - 0.01 * S, L.frameRearZ - 0.02 * S);
        const tlLens = makeMesh(`rear_taillight_${side}`, makeRoundedBox(0.16 * S, 0.065 * S, 0.026 * S, 0.008 * S, 1, 2.6), matTailLight, false);
        tlLens.position.set(sgn * 0.48 * S, L.frameY - 0.01 * S, L.frameRearZ - 0.068 * S);
        const sideMarker = makeMesh(`side_marker_${side}`, makeRoundedBox(0.024 * S, 0.042 * S, 0.10 * S, 0.006 * S, 1, 2.6), matBeacon, false);
        sideMarker.position.set(sgn * (L.frameW * 0.50 + 0.016 * S), L.frameY, L.frameFrontZ - 0.12 * S);
        chassisPivot.add(tlBox, tlLens, sideMarker);
    }

    // ---- 2. Front A-Frame Tow Tongue, Pintle Hitch, Chains & Stabilizer Jack ----
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`tow_tongue_arm_${side}`, [sgn * 0.48 * S, L.frameY, L.frameFrontZ - 0.04 * S], [sgn * 0.06 * S, L.frameY, L.hitchZ - 0.16 * S], 0.055 * S, matFrame, { embed: 0.03 * S, parent: chassisPivot });
        const chainPts = [
            [sgn * 0.12 * S, L.frameY - 0.04 * S, L.hitchZ - 0.22 * S],
            [sgn * 0.14 * S, L.frameY - 0.20 * S, L.hitchZ - 0.10 * S],
            [sgn * 0.07 * S, L.frameY - 0.06 * S, L.hitchZ - 0.02 * S]
        ];
        const chainGeo = makeTaperedTube(chainPts, 0.016 * S, 10, 6);
        chassisPivot.add(makeMesh(`safety_chain_${side}`, chainGeo, matSteel));
        chainGeo.dispose();
    }
    const hitchPlate = markNamedPart(makeMesh('hitch_coupler_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.16 * S, 0.18 * S, 0.016 * S, 2, 2.5)), matFrame));
    hitchPlate.position.set(0, L.frameY, L.hitchZ - 0.12 * S);
    const pintleGeo = new THREE.TorusGeometry(0.068 * S, 0.020 * S, 8, 16);
    pintleGeo.rotateX(Math.PI * 0.5);
    const pintleRing = makeMesh('hitch_pintle_ring', pintleGeo, matSteel);
    pintleRing.position.set(0, L.frameY, L.hitchZ + 0.01 * S);
    pintleGeo.dispose();
    chassisPivot.add(hitchPlate, pintleRing);

    const jackPost = markNamedPart(makeMesh('tongue_jack_post', makeRoundedBox(0.085 * S, 0.56 * S, 0.085 * S, 0.012 * S, 1, 2.6), matFrame));
    jackPost.position.set(0, L.frameY - 0.04 * S, 1.48 * S);
    const jackCrankArm = makeMesh('tongue_jack_crank', makeRoundedBox(0.14 * S, 0.022 * S, 0.026 * S, 0.006 * S, 1, 2.6), matSteel);
    jackCrankArm.position.set(0.06 * S, L.frameY + 0.25 * S, 1.48 * S);
    const jackHandle = makeMesh('tongue_jack_handle', makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.09 * S], [0, 0.09 * S]], 8), matRubber);
    jackHandle.position.set(0.12 * S, L.frameY + 0.25 * S, 1.48 * S);
    const jackFoot = makeMesh('tongue_jack_foot', makeRoundedBox(0.18 * S, 0.03 * S, 0.16 * S, 0.008 * S, 1, 2.6), matSteel);
    jackFoot.position.set(0, L.frameY - 0.34 * S, 1.48 * S);
    chassisPivot.add(jackPost, jackCrankArm, jackHandle, jackFoot);

    const breakawayBox = makeMesh('breakaway_brake_box', makeRoundedBox(0.14 * S, 0.14 * S, 0.16 * S, 0.014 * S, 1, 2.5), matRubber);
    breakawayBox.position.set(-0.22 * S, L.frameY + 0.10 * S, 1.24 * S);
    chassisPivot.add(breakawayBox);

    // ---- 3. Trailer Axles, Suspension, Wheels & Heavy Diamond-Plate Fenders ----
    const axleConfigs = isTandem
        ? [['f', L.frontAxleZ], ['r', L.rearAxleZ]]
        : [['r', L.rearAxleZ]];

    for (const [axleTag, zPos] of axleConfigs) {
        makeStrutBetween(`trailer_axle_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.046 * S, matFrame, { embed: 0.02 * S, parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const springPack = makeMesh(`leaf_spring_${axleTag}${side}`, makeRoundedBox(0.075 * S, 0.065 * S, 0.42 * S, 0.010 * S, 1, 2.6), matFrame);
            springPack.position.set(sgn * (L.frameW * 0.45), L.rWheel + 0.065 * S, zPos);
            chassisPivot.add(springPack);

            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }));
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, {
                scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }

    // Steel Fenders (Tandem Long Trapezoid vs Single Arch) with >= 0.055 * S clearance above rWheel
    const fenderTopY = L.rWheel * 2 + 0.075 * S;
    const fenderLen = isTandem ? 1.66 * S : 0.88 * S;
    const fenderMidZ = isTandem ? (L.frontAxleZ + L.rearAxleZ) * 0.5 : L.rearAxleZ;
    const fenderPts = [
        [-fenderLen * 0.5, L.rWheel + 0.04 * S],
        [-fenderLen * 0.36, fenderTopY],
        [fenderLen * 0.36, fenderTopY],
        [fenderLen * 0.5, L.rWheel + 0.04 * S],
        [fenderLen * 0.44, L.rWheel + 0.01 * S],
        [fenderLen * 0.32, fenderTopY - 0.055 * S],
        [-fenderLen * 0.32, fenderTopY - 0.055 * S],
        [-fenderLen * 0.44, L.rWheel + 0.01 * S]
    ];
    const fenderGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(fenderPts, L.tireW + 0.11 * S, 0.012 * S, { axis: 'x', bevelSegments: 1 }));
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const fender = markNamedPart(makeMesh(`trailer_fender_${side}`, fenderGeo, matFrame));
        fender.position.set(sgn * (L.trackHalfW - 0.01 * S), 0, fenderMidZ);
        chassisPivot.add(fender);
        makeStrutBetween(`fender_brace_${side}`, [sgn * (L.frameW * 0.48), L.frameY + 0.04 * S, fenderMidZ], [sgn * (L.trackHalfW - 0.08 * S), fenderTopY - 0.04 * S, fenderMidZ], 0.026 * S, matFrame, { embed: 0.02 * S, parent: chassisPivot });
    }
    fenderGeo.dispose();

    // ---- 4. Diesel Engine Cowling, Radiator Grille, Side Louvers & Asymmetric Stack/Console ----
    const engW = 0.88 * S;
    const engH = 0.78 * S;
    const engD = 0.86 * S;
    const engZ = 0.50 * S;
    const engY = L.deckTopY + engH * 0.5 - 0.02 * S;
    const engineHood = markNamedPart(makeMesh('engine_cowling_main', bakeConvexEdgeHighlight(makeRoundedBox(engW, engH, engD, 0.045 * S, 2, 2.55)), matBody));
    engineHood.position.set(0, engY, engZ);
    chassisPivot.add(engineHood);

    const hoodCap = makeMesh('engine_hood_cap', bakeConvexEdgeHighlight(makeRoundedBox(engW * 0.90, 0.065 * S, engD * 0.90, 0.020 * S, 2, 2.5)), matFrame);
    hoodCap.position.set(0, L.deckTopY + engH + 0.006 * S, engZ);
    chassisPivot.add(hoodCap);

    const radGrille = markNamedPart(makeMesh('engine_radiator_grille', makeRecessedPanel(engW * 0.72, engH * 0.64, 0.07 * S, 0.032 * S, 0.040 * S, 0.008 * S, { upAxis: '+z' }), matFrame));
    radGrille.position.set(0, engY + 0.02 * S, engZ + engD * 0.5 - 0.012 * S);
    chassisPivot.add(radGrille);

    for (let i = 0; i < 4; i++) {
        const slat = makeMesh(`rad_louver_${i + 1}`, makeRoundedBox(engW * 0.62, 0.024 * S, 0.026 * S, 0.005 * S, 1, 2.6), matSteel);
        slat.position.set(0, engY - 0.14 * S + i * 0.105 * S, engZ + engD * 0.5 + 0.012 * S);
        chassisPivot.add(slat);
    }

    // Side Ventilation Panels using upAxis: '+x' | '-x'
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const vent = makeMesh(`engine_side_vent_${side}`, makeRecessedPanel(0.055 * S, 0.34 * S, 0.42 * S, 0.024 * S, 0.032 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matFrame);
        vent.position.set(sgn * (engW * 0.5 - 0.008 * S), engY - 0.04 * S, engZ + 0.06 * S);
        chassisPivot.add(vent);
    }

    // 512px Industrial Branding & Warning Decals on Engine Cowling Sides
    const matBrandDecal = makeCanvasDecal('mat_chipper_brand_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C22';
        ctx2d.fillRect(0, 0, w, h);
        // Hazard yellow/black chevron band at bottom
        ctx2d.fillStyle = '#F7C927';
        ctx2d.fillRect(0, h * 0.70, w, h * 0.30);
        ctx2d.fillStyle = '#181C22';
        for (let x = -h; x < w + h; x += 48) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, h);
            ctx2d.lineTo(x + 24, h);
            ctx2d.lineTo(x + 56, h * 0.70);
            ctx2d.lineTo(x + 32, h * 0.70);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CHIP-PRO 1500', w * 0.5, h * 0.42, w * 0.88);
        ctx2d.fillStyle = '#F7C927';
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('HEAVY BRUSH CHIPPER', w * 0.5, h * 0.62, w * 0.86);
    }, { width: 512, height: 192, roughness: 0.42 });

    mountSurfaceDecal('engine_brand_decal_l', engineHood, matBrandDecal, [0.58 * S, 0.20 * S], { face: '+x', offsetUV: [0, 0.24 * S], surfaceOffset: 0.005 * S, parent: chassisPivot });
    mountSurfaceDecal('engine_brand_decal_r', engineHood, matBrandDecal, [0.58 * S, 0.20 * S], { face: '-x', offsetUV: [0, 0.24 * S], surfaceOffset: 0.005 * S, parent: chassisPivot });

    // Asymmetric Right-Side (-X) Diesel Exhaust Stack, Muffler & Air Cleaner
    const mufflerGeo = makeLatheProfile([[0, 0], [0.088 * S, 0], [0.095 * S, 0.04 * S], [0.095 * S, 0.40 * S], [0.068 * S, 0.44 * S], [0.044 * S, 0.44 * S], [0.044 * S, 0.66 * S], [0, 0.66 * S]], 14);
    const exhaustStack = markNamedPart(makeMesh('diesel_exhaust_stack', mufflerGeo, matSteel));
    exhaustStack.position.set(-0.46 * S, L.deckTopY + 0.68 * S, 0.58 * S);
    mufflerGeo.dispose();
    const exhaustTipPts = [
        [-0.46 * S, L.deckTopY + 1.30 * S, 0.58 * S],
        [-0.46 * S, L.deckTopY + 1.42 * S, 0.58 * S],
        [-0.54 * S, L.deckTopY + 1.48 * S, 0.56 * S]
    ];
    const exhaustTipGeo = makeTaperedTube(exhaustTipPts, 0.040 * S, 10, 10);
    chassisPivot.add(exhaustStack, makeMesh('diesel_exhaust_tip', exhaustTipGeo, matSteel));
    exhaustTipGeo.dispose();
    makeStrutBetween('exhaust_mount_bracket', [-0.40 * S, L.deckTopY + 0.74 * S, 0.58 * S], [-0.46 * S, L.deckTopY + 0.74 * S, 0.58 * S], 0.026 * S, matFrame, { embed: 0.02 * S, parent: chassisPivot });

    const airCleanerGeo = makeLatheProfile([[0, 0], [0.085 * S, 0], [0.085 * S, 0.26 * S], [0.050 * S, 0.28 * S], [0, 0.28 * S]], 12);
    airCleanerGeo.rotateX(Math.PI * 0.5);
    const airCleaner = makeMesh('engine_air_cleaner', airCleanerGeo, matRubber);
    airCleaner.position.set(-0.44 * S, L.deckTopY + 0.82 * S, 0.32 * S);
    airCleanerGeo.dispose();
    chassisPivot.add(airCleaner);

    // Belt-Drive Guard Housing on Right Side (-X) bridging Engine to Cutter Drum
    const beltGuardPts = [
        [0.42 * S, 0.80 * S],
        [0.42 * S, 1.06 * S],
        [-0.34 * S, 1.28 * S],
        [-0.56 * S, 1.04 * S],
        [-0.34 * S, 0.74 * S]
    ];
    const beltGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(beltGuardPts, 0.14 * S, 0.016 * S, { axis: 'x', bevelSegments: 1, cornerRadius: 0.08 * S }));
    const beltGuard = markNamedPart(makeMesh('belt_drive_guard', beltGuardGeo, matBody));
    beltGuard.position.set(-0.48 * S, 0, 0);
    beltGuardGeo.dispose();
    chassisPivot.add(beltGuard);

    // Asymmetric Left-Side (+X) Hydraulic Tank, Filter & Operator Control Console
    const hydroTank = markNamedPart(makeMesh('hydraulic_fluid_tank', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.34 * S, 0.38 * S, 0.022 * S, 2, 2.5)), matFrame));
    hydroTank.position.set(0.46 * S, L.deckTopY + 0.18 * S, 0.22 * S);
    const tankCap = makeMesh('hydraulic_tank_cap', makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.045 * S], [0, 0.045 * S]], 10), matSteel);
    tankCap.position.set(0.46 * S, L.deckTopY + 0.35 * S, 0.28 * S);
    const hydroFilter = makeMesh('hydraulic_spin_filter', makeLatheProfile([[0, 0], [0.044 * S, 0], [0.044 * S, 0.16 * S], [0, 0.16 * S]], 10), matSafety);
    hydroFilter.position.set(0.46 * S, L.deckTopY + 0.35 * S, 0.12 * S);
    chassisPivot.add(hydroTank, tankCap, hydroFilter);

    const hosePts = [
        [0.46 * S, L.deckTopY + 0.44 * S, 0.12 * S],
        [0.50 * S, L.deckTopY + 0.62 * S, -0.06 * S],
        [0.42 * S, L.drumY + 0.20 * S, L.drumZ - 0.12 * S]
    ];
    const hoseGeo = makeTaperedTube(hosePts, 0.018 * S, 12, 8);
    chassisPivot.add(makeMesh('hydraulic_pressure_hose', hoseGeo, matRubber));
    hoseGeo.dispose();

    const controlBox = markNamedPart(makeMesh('operator_control_console', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.28 * S, 0.30 * S, 0.018 * S, 2, 2.5)), matFrame));
    controlBox.position.set(0.48 * S, L.deckTopY + 0.56 * S, -0.78 * S);
    chassisPivot.add(controlBox);
    makeStrutBetween('control_console_pedestal', [0.46 * S, L.deckTopY, -0.78 * S], [0.48 * S, L.deckTopY + 0.44 * S, -0.78 * S], 0.032 * S, matFrame, { embed: 0.02 * S, parent: chassisPivot });

    const eStopBtn = makeMesh('emergency_stop_button', makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.025 * S], [0.038 * S, 0.028 * S], [0.038 * S, 0.052 * S], [0, 0.055 * S]], 10), matSafety);
    eStopBtn.position.set(0.48 * S, L.deckTopY + 0.695 * S, -0.86 * S);
    const throttleLever = makeMesh('throttle_control_lever', makeRoundedBox(0.024 * S, 0.14 * S, 0.024 * S, 0.006 * S, 1, 2.6), matSteel);
    throttleLever.position.set(0.48 * S, L.deckTopY + 0.74 * S, -0.72 * S);
    throttleLever.rotation.x = 0.28;
    chassisPivot.add(eStopBtn, throttleLever);

    const matControlDecal = makeCanvasDecal('mat_chipper_console_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#14181F';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#4A5568';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        // RPM dial
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 5;
        ctx2d.beginPath(); ctx2d.arc(w * 0.32, h * 0.42, 46, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 6;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.32, h * 0.42); ctx2d.lineTo(w * 0.45, h * 0.26); ctx2d.stroke();
        // Temp dial
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 5;
        ctx2d.beginPath(); ctx2d.arc(w * 0.72, h * 0.42, 34, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#3FB950';
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.72, h * 0.42); ctx2d.lineTo(w * 0.72, h * 0.28); ctx2d.stroke();
        // Status bar
        ctx2d.fillStyle = '#3FB950';
        ctx2d.fillRect(28, h * 0.74, 48, 22);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.fillRect(92, h * 0.74, 48, 22);
        ctx2d.fillStyle = '#E2E8F0';
        ctx2d.font = 'bold 20px sans-serif';
        ctx2d.fillText('RPM / HYD', 156, h * 0.84, w - 170);
    }, { width: 256, height: 224, dayEmissive: '#3FB950', dayEmissiveIntensity: 0.18, nightEmissive: '#3FB950', nightEmissiveIntensity: 0.95 });
    mountSurfaceDecal('console_gauge_decal', controlBox, matControlDecal, [0.24 * S, 0.21 * S], { face: '+x', surfaceOffset: 0.005 * S, parent: chassisPivot });

    // ---- 5. Heavy Armored Cutter Drum Housing & Spinning Rotor (`rotor_pivot`) ----
    const drumGeo = makeLatheProfile([
        [0, -L.drumW * 0.5], [L.rDrum * 0.96, -L.drumW * 0.5],
        [L.rDrum, -L.drumW * 0.44], [L.rDrum, L.drumW * 0.44],
        [L.rDrum * 0.96, L.drumW * 0.5], [0, L.drumW * 0.5]
    ], 20);
    drumGeo.rotateZ(Math.PI * 0.5);
    const drumHousing = markNamedPart(makeMesh('cutter_drum_housing', drumGeo, matBody));
    drumHousing.position.set(0, L.drumY, L.drumZ);
    drumGeo.dispose();
    chassisPivot.add(drumHousing);

    const flangeRingGeo = new THREE.TorusGeometry(L.rDrum * 0.96, 0.028 * S, 8, 20);
    flangeRingGeo.rotateY(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const ring = makeMesh(`drum_flange_ring_${sgn > 0 ? 'l' : 'r'}`, flangeRingGeo, matFrame);
        ring.position.set(sgn * (L.drumW * 0.48), L.drumY, L.drumZ);
        chassisPivot.add(ring);
    }
    flangeRingGeo.dispose();

    // Spinning Cutter Drum / Feed Roller visible inside hopper throat
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', chassisPivot, [0, L.drumY, L.drumZ - 0.34 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] }, idleMotion: { spinRpm: 45, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rollerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, 0.16 * S, 0.125 * S, 0.44), 0.62 * S, 0.008 * S, { axis: 'x', bevelSegments: 1 }));
    rotorPivot.add(markNamedPart(makeMesh('feed_tooth_roller', rollerGeo, matRotor)));
    rollerGeo.dispose();

    // Top Hydraulic Feed-Roller Yoke Cylinder on Throat Collar
    const yokeBox = makeMesh('feed_roller_yoke', makeRoundedBox(0.68 * S, 0.14 * S, 0.24 * S, 0.02 * S, 1, 2.5), matFrame);
    yokeBox.position.set(0, L.drumY + 0.38 * S, L.drumZ - 0.36 * S);
    const yokeCyl = makeMesh('feed_downpressure_cyl', makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.22 * S], [0, 0.22 * S]], 10), matSteel);
    yokeCyl.position.set(0, L.drumY + 0.44 * S, L.drumZ - 0.36 * S);
    chassisPivot.add(yokeBox, yokeCyl);

    // ---- 6. 360-Deg Swiveling Gooseneck Discharge Chute (`turret_pivot` -> `barrel_pitch_pivot`) ----
    const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(18, L.rSlew, L.rSlew * 0.86, 0.45), 0.065 * S, 0.008 * S, { axis: 'y', bevelSegments: 1 }));
    const slewRing = markNamedPart(makeMesh('chute_slew_ring', slewGearGeo, matFrame));
    slewRing.position.set(0, L.slewY - 0.03 * S, L.drumZ);
    slewGearGeo.dispose();
    chassisPivot.add(slewRing);

    const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', chassisPivot, [0, L.slewY, L.drumZ], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));
    const chutePreviewYaw = openAmount * 0.40;
    const turretHost = makeOffsetGroup(turretPivot, 'chute_yaw_offset', { rot: [0, chutePreviewYaw, 0] });

    const chuteBaseFlange = makeMesh('chute_base_flange', makeLatheProfile([[0, 0], [L.rSlew * 0.84, 0], [L.rSlew * 0.84, 0.06 * S], [L.rSlew * 0.68, 0.09 * S], [0, 0.09 * S]], 14), matFrame);
    turretHost.add(chuteBaseFlange);

    const chutePath = [
        [0, 0.04 * S, 0],
        [0, 0.34 * S, 0.02 * S],
        [0, 0.62 * S, 0.14 * S],
        [0, 0.74 * S, 0.34 * S],
        [0, 0.72 * S, 0.50 * S]
    ];
    const chuteStations = [
        { t: 0.0, profile: 'rect', scaleX: 0.135 * S, scaleY: 0.135 * S },
        { t: 0.35, profile: 'rect', scaleX: 0.125 * S, scaleY: 0.125 * S },
        { t: 0.72, profile: 'rect', scaleX: 0.115 * S, scaleY: 0.110 * S },
        { t: 1.0, profile: 'rect', scaleX: 0.110 * S, scaleY: 0.098 * S }
    ];
    const chuteGeo = bakeConvexEdgeHighlight(makeLoftSurface(chutePath, chuteStations, { tubularSeg: 16, radialSeg: 12, normalHint: [1, 0, 0] }));
    turretHost.add(markNamedPart(makeMesh('discharge_chute_duct', chuteGeo, matBody)));
    chuteGeo.dispose();

    const chuteLightHousing = makeMesh('chute_worklight_housing', makeRoundedBox(0.11 * S, 0.08 * S, 0.07 * S, 0.012 * S, 1, 2.5), matFrame);
    chuteLightHousing.position.set(0.15 * S, 0.56 * S, 0.18 * S);
    const chuteLightLens = makeMesh('chute_worklight_lens', makeRoundedBox(0.085 * S, 0.055 * S, 0.018 * S, 0.006 * S, 1, 2.5), matWorkLight, false);
    chuteLightLens.position.set(0.15 * S, 0.56 * S, 0.218 * S);
    turretHost.add(chuteLightHousing, chuteLightLens);

    // Articulated Discharge Deflector Flap (`barrel_pitch_pivot`)
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretHost, [0, 0.72 * S, 0.50 * S], {
        role: 'turret_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 25] }
    }));
    const deflectorOffset = makeOffsetGroup(barrelPitchPivot, 'chute_deflector_offset', { rot: [0.18 - openAmount * 0.22, 0, 0] });
    const deflectorTop = markNamedPart(makeMesh('chute_deflector_hood', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.036 * S, 0.30 * S, 0.008 * S, 1, 2.5)), matFrame));
    deflectorTop.position.set(0, 0.095 * S, 0.13 * S);
    deflectorTop.rotation.x = 0.26;
    deflectorOffset.add(deflectorTop);
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`chute_deflector_cheek_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.024 * S, 0.16 * S, 0.26 * S, 0.006 * S, 1, 2.5), matFrame);
        cheek.position.set(sgn * 0.118 * S, 0.015 * S, 0.12 * S);
        cheek.rotation.x = 0.18;
        deflectorOffset.add(cheek);
    }

    // ---- 7. Rear Open-Throat Infeed Hopper, Safety Panic Bar & Folding Feed Table (`lid_pivot`) ----
    const hopperMidZ = -0.94 * S;
    const hopperLen = 0.52 * S;
    const hopperFloor = makeMesh('infeed_hopper_floor', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.045 * S, hopperLen, 0.010 * S, 1, 2.5)), matBody);
    hopperFloor.position.set(0, L.hopperBotY, hopperMidZ);
    const hopperRoof = markNamedPart(makeMesh('infeed_hopper_roof', bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, 0.055 * S, hopperLen * 0.88, 0.012 * S, 1, 2.5)), matBody));
    hopperRoof.position.set(0, L.hopperTopY, hopperMidZ + 0.03 * S);
    hopperRoof.rotation.x = -0.18;
    chassisPivot.add(hopperFloor, hopperRoof);

    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const hWall = makeMesh(`infeed_hopper_wall_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.05 * S, 0.64 * S, hopperLen, 0.012 * S, 1, 2.5)), matBody);
        hWall.position.set(sgn * 0.40 * S, (L.hopperBotY + L.hopperTopY) * 0.5, hopperMidZ);
        hWall.rotation.y = sgn * 0.14;
        chassisPivot.add(hWall);
    }

    // Rubber Anti-Kickback Curtain Strips hanging inside hopper mouth
    for (let k = -2; k <= 2; k++) {
        const flap = makeMesh(`kickback_curtain_${k + 3}`, makeRoundedBox(0.11 * S, 0.34 * S, 0.018 * S, 0.004 * S, 1, 2.5), matRubber);
        flap.position.set(k * 0.135 * S, L.hopperTopY - 0.22 * S, L.hopperRearZ + 0.12 * S);
        chassisPivot.add(flap);
    }

    // Iconic 3-Sided Safety Panic Stop Bar framing the Infeed Mouth
    const panicBarPts = [
        [-0.45 * S, L.hopperBotY + 0.06 * S, L.hopperRearZ - 0.04 * S],
        [-0.48 * S, L.hopperTopY + 0.05 * S, L.hopperRearZ - 0.06 * S],
        [0, L.hopperTopY + 0.09 * S, L.hopperRearZ - 0.08 * S],
        [0.48 * S, L.hopperTopY + 0.05 * S, L.hopperRearZ - 0.06 * S],
        [0.45 * S, L.hopperBotY + 0.06 * S, L.hopperRearZ - 0.04 * S]
    ];
    const panicBarGeo = makeTaperedTube(panicBarPts, 0.024 * S, 18, 8);
    chassisPivot.add(markNamedPart(makeMesh('safety_panic_stop_bar', panicBarGeo, matSafety)));
    panicBarGeo.dispose();

    // Rear Warning Placard on Hopper Header
    const matWarnDecal = makeCanvasDecal('mat_chipper_warn_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F7C927';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#181C22';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(6, 6, w - 12, h - 12);
        ctx2d.fillStyle = '#D62828';
        ctx2d.fillRect(14, 14, w - 28, h * 0.42);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('DANGER', w * 0.5, h * 0.42, w - 40);
        ctx2d.fillStyle = '#181C22';
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('KEEP HANDS CLEAR', w * 0.5, h * 0.80, w - 40);
    }, { width: 384, height: 128, roughness: 0.45 });
    mountSurfaceDecal('hopper_warning_decal', hopperRoof, matWarnDecal, [0.58 * S, 0.16 * S], { face: '+y', surfaceOffset: 0.005 * S, parent: chassisPivot });

    // Hinged Folding Infeed Table (`lid_pivot`, preview fold angle sunk into makeOffsetGroup)
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', chassisPivot, [0, L.hopperBotY, L.hopperRearZ], {
        role: 'hinge_lid', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-85, 10] }
    }));
    const foldAngle = (1.0 - openAmount) * -1.38;
    const feedTableOffset = makeOffsetGroup(lidPivot, 'feed_table_offset', { rot: [foldAngle, 0, 0] });

    const tableLen = 0.66 * S;
    const tableW = 0.86 * S;
    const tableSlab = markNamedPart(makeMesh('infeed_folding_table', bakeConvexEdgeHighlight(makeRoundedBox(tableW, 0.048 * S, tableLen, 0.010 * S, 2, 2.5)), matBody));
    tableSlab.position.set(0, 0, -tableLen * 0.5);
    feedTableOffset.add(tableSlab);

    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const rail = makeMesh(`feed_table_rail_${side}`, makeRoundedBox(0.042 * S, 0.16 * S, tableLen * 0.96, 0.008 * S, 1, 2.5), matFrame);
        rail.position.set(sgn * (tableW * 0.48), 0.09 * S, -tableLen * 0.5);
        const hingeKnuckle = makeMesh(`feed_table_hinge_${side}`, makeLatheProfile([[0, -0.04 * S], [0.032 * S, -0.04 * S], [0.032 * S, 0.04 * S], [0, 0.04 * S]], 8), matSteel);
        hingeKnuckle.rotation.z = Math.PI * 0.5;
        hingeKnuckle.position.set(sgn * 0.32 * S, 0, 0);
        feedTableOffset.add(rail, hingeKnuckle);
    }

    // ---- 8. Optional Structure Knob: Roof Amber Strobe Beacon + Lockable Deck Toolbox ----
    if (hasToolboxAndBeacon) {
        const beaconBase = makeMesh('strobe_beacon_base', makeLatheProfile([[0, 0], [0.075 * S, 0], [0.075 * S, 0.045 * S], [0.058 * S, 0.06 * S], [0, 0.06 * S]], 12), matFrame);
        beaconBase.position.set(0.30 * S, L.deckTopY + engH + 0.035 * S, engZ - 0.18 * S);
        const beaconDome = markNamedPart(makeMesh('strobe_beacon_dome', makeLatheProfile([[0, 0], [0.056 * S, 0], [0.054 * S, 0.095 * S], [0.038 * S, 0.125 * S], [0, 0.132 * S]], 12), matBeacon, false));
        beaconDome.position.set(0.30 * S, L.deckTopY + engH + 0.090 * S, engZ - 0.18 * S);
        const cageRingGeo = new THREE.TorusGeometry(0.078 * S, 0.008 * S, 6, 14);
        cageRingGeo.rotateX(Math.PI * 0.5);
        const cageRing = makeMesh('strobe_beacon_cage', cageRingGeo, matSteel);
        cageRing.position.set(0.30 * S, L.deckTopY + engH + 0.15 * S, engZ - 0.18 * S);
        cageRingGeo.dispose();
        chassisPivot.add(beaconBase, beaconDome, cageRing);

        const toolBox = markNamedPart(makeMesh('deck_chainsaw_toolbox', bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.24 * S, 0.42 * S, 0.018 * S, 2, 2.5)), matFrame));
        toolBox.position.set(0.34 * S, L.deckTopY + 0.13 * S, 1.08 * S);
        const toolLid = makeMesh('deck_toolbox_lid', makeRoundedBox(0.36 * S, 0.045 * S, 0.44 * S, 0.012 * S, 1, 2.6), matSteel);
        toolLid.position.set(0.34 * S, L.deckTopY + 0.26 * S, 1.08 * S);
        const toolLatch = makeMesh('deck_toolbox_latch', makeRoundedBox(0.025 * S, 0.07 * S, 0.08 * S, 0.005 * S, 1, 2.5), matSafety);
        toolLatch.position.set(0.52 * S, L.deckTopY + 0.22 * S, 1.08 * S);
        chassisPivot.add(toolBox, toolLid, toolLatch);
    }

    // ---- 9. Standard Sockets & Analytical Colliders ----
    addSocket('turret_muzzle', barrelPitchPivot, [0, 0.02 * S, 0.26 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('vfx_exhaust', chassisPivot, [-0.54 * S, L.deckTopY + 1.49 * S, 0.56 * S], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('port_a', chassisPivot, [0.58 * S, L.deckTopY + 0.24 * S, 0.22 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([deckPlate, engineHood, hitchPlate], { name: 'col_trailer_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider([drumHousing, hopperRoof, hopperFloor], { name: 'col_chipper_drum_hopper', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(turretHost, { name: 'col_discharge_chute', type: 'box', parentNode: turretPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number(L.wheelbase.toFixed(4))
        }
    });
}