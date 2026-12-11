// Asset: armored_railcar | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Dual-Bogie Armored Railcar

export const meta = {
    id: 'armored_railcar',
    name: 'Armored Railcar',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'turret_aim', 'openable_doors'],
    sceneTags: ['vehicle', 'railcar', 'armored', 'train', 'military', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'iron_dreadnought', 'desert_sand'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        carLength: { type: 'number', group: 'proportion', default: 5.4, min: 4.8, max: 6.0, step: 0.3 },
        hasRoofTurret: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Field Gun Car', values: { colorway: 'olive_drab', accentColor: '', carLength: 5.4, hasRoofTurret: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Recon Car', values: { colorway: 'iron_dreadnought', accentColor: '', carLength: 4.8, hasRoofTurret: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Dreadnought Open', values: { colorway: 'olive_drab', accentColor: '', carLength: 6.0, hasRoofTurret: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Patrol Car', values: { colorway: 'iron_dreadnought', accentColor: '#FF9E2C', carLength: 5.4, hasRoofTurret: true, openAmount: 0.0, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Desert Supply Car', values: { colorway: 'desert_sand', accentColor: '#00E5FF', carLength: 5.1, hasRoofTurret: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['armored_locomotive', 'rail_turret_flatcar', 'heavy_rail_track_6m', 'tactical_rail_trooper'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        buildElevatedTurret, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'iron_dreadnought', 'desert_sand'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const carLength = clamp(options.carLength, 4.8, 6.0, 5.4);
    const hasRoofTurret = options.hasRoofTurret !== undefined ? Boolean(options.hasRoofTurret) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, carLength, hasRoofTurret, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_drab: { body: '#4B5943', bodyDark: '#364130', trim: '#2A2F35', stripe: '#D4A24C', light: '#FF9E2C' },
        iron_dreadnought: { body: '#47505C', bodyDark: '#313842', trim: '#1F242B', stripe: '#C93B4B', light: '#00E5FF' },
        desert_sand: { body: '#B89B6E', bodyDark: '#8C724A', trim: '#3B342B', stripe: '#3A414A', light: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        length: carLength * S,
        width: 2.24 * S,
        rWheel: 0.35 * S,
        rFlange: 0.40 * S,
        wheelW: 0.14 * S,
        trackHalfW: 0.76 * S,
        bogieAxleHalfSpan: 0.54 * S,
        frontBogieZ: carLength * 0.29 * S,
        rearBogieZ: -carLength * 0.29 * S,
        deckY: 0.84 * S,
        beltlineY: 1.50 * S,
        roofY: 2.28 * S,
        doorZ: -0.10 * S,
        doorW: 0.76 * S,
        doorH: 1.08 * S,
        turretZ: 0.28 * S,
        hasRoofTurret
    });

    const matArmor = makeMat('mat_rail_armor', 'primary_surface', {
        color: pal.body, roughness: 0.50, metalness: 0.28, hdrMetalness: 0.58,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matArmorDark = makeMat('mat_rail_armor_dark', 'primary_surface', {
        color: pal.bodyDark, roughness: 0.58, metalness: 0.30, hdrMetalness: 0.62,
        microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_rail_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.74, metalness: 0.34, hdrMetalness: 0.64,
        microKind: 'metal'
    });
    const matSteel = makeMat('mat_rail_steel', 'metal_hardware', {
        color: '#9BA6B2', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        aoAxis: 'radial_x'
    });
    const matDarkMetal = makeMat('mat_rail_dark_metal', 'metal_hardware', {
        color: '#3A414A', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
    });
    const matBrass = makeMat('mat_rail_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_rail_rubber', 'secondary_trim', {
        color: '#23262C', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_rail_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.58, side: THREE.FrontSide, depthWrite: false
    });
    const matLight = makeMat('mat_rail_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.06,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.32,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_rail_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matSideLivery = makeCanvasDecal('mat_rail_side_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(16, 22, w - 32, 16);
        ctx.fillRect(16, h - 38, w - 32, 16);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('AR-04', w * 0.5, h * 0.44, w - 48);
        ctx.font = 'bold 26px sans-serif';
        ctx.fillStyle = '#D4A24C';
        ctx.fillText('IRON RAIL CORPS', w * 0.5, h * 0.72, w - 48);
    }, { width: 512, height: 256, roughness: 0.55, metalness: 0.10 });

    const matRoofMark = makeCanvasDecal('mat_rail_roof_mark', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#EEF5FB';
        ctx.lineWidth = 14;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 124px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('04', w * 0.5, h * 0.52, w - 72);
    }, { width: 256, height: 256, roughness: 0.58, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_rail_armor) matByName.mat_rail_armor.color.set(p.body);
        if (matByName.mat_rail_armor_dark) matByName.mat_rail_armor_dark.color.set(p.bodyDark);
        if (matByName.mat_rail_trim) matByName.mat_rail_trim.color.set(p.trim);
        if (matByName.mat_rail_headlight) {
            matByName.mat_rail_headlight.color.set(lx);
            setDayEmissive(matByName.mat_rail_headlight, lx, 0.32);
            setNightEmissive(matByName.mat_rail_headlight, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 4], z: [-4, 4] }
    }));

    // 1. Primary Underframe & Armored Casemate Hull
    const underframeH = 0.24 * S;
    const underframe = markNamedPart(makeMesh(
        'railcar_underframe',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.96, underframeH, L.length * 0.98, 0.026 * S, 2, 2.4)),
        matTrim
    ));
    underframe.position.set(0, L.deckY + underframeH * 0.5, 0);
    chassisPivot.add(underframe);

    // Lower armored hull belt
    const lowerHullH = L.beltlineY - (L.deckY + underframeH * 0.78);
    const lowerHull = markNamedPart(makeMesh(
        'railcar_lower_hull',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width, lowerHullH, L.length * 0.90, 0.04 * S, 2, 2.4, 1.0)),
        matArmor
    ));
    lowerHull.position.set(0, L.deckY + underframeH * 0.78 + lowerHullH * 0.5, 0);
    chassisPivot.add(lowerHull);

    // Upper sloped ballistic casemate (tapered inward toward roof)
    const upperHullH = L.roofY - L.beltlineY + 0.02 * S;
    const upperHull = markNamedPart(makeMesh(
        'railcar_upper_casemate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.98, upperHullH, L.length * 0.86, 0.045 * S, 2, 2.4, 0.84)),
        matArmor
    ));
    upperHull.position.set(0, L.beltlineY - 0.02 * S + upperHullH * 0.5, 0);
    chassisPivot.add(upperHull);

    // Heavy armored belt rub-rail & roof armor cap
    const beltBand = makeMesh(
        'armor_belt_trim',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width + 0.06 * S, 0.095 * S, L.length * 0.915, 0.02 * S, 2, 2.5)),
        matArmorDark
    );
    beltBand.position.set(0, L.beltlineY, 0);
    const roofCap = markNamedPart(makeMesh(
        'railcar_roof_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.84, 0.09 * S, L.length * 0.74, 0.024 * S, 2, 2.5)),
        matArmorDark
    ));
    roofCap.position.set(0, L.roofY + 0.03 * S, 0);
    chassisPivot.add(beltBand, roofCap);

    // Armored side bogie skirt plates (with clear openings over bogies)
    const midSkirtLen = Math.max(0.60 * S, (L.frontBogieZ - L.rearBogieZ) - (L.bogieAxleHalfSpan * 2 + L.rWheel * 2 + 0.28 * S));
    const midSkirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.42 * S, midSkirtLen, 0.016 * S, 2, 2.4));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const skirt = makeMesh(`side_center_skirt_${tag}`, midSkirtGeo, matArmorDark);
        skirt.position.set(sgn * (L.width * 0.5 - 0.02 * S), L.deckY - 0.14 * S, 0);
        chassisPivot.add(skirt);

        const browSkirt = makeMesh(
            `bogie_guard_rail_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, 0.12 * S, L.length * 0.94, 0.016 * S, 2, 2.5)),
            matTrim
        );
        browSkirt.position.set(sgn * (L.width * 0.5 + 0.012 * S), L.deckY + 0.04 * S, 0);
        chassisPivot.add(browSkirt);
    }
    midSkirtGeo.dispose();

    // 2. Front & Rear End Buffers, Couplers, Cowcatcher & Gangway
    const bufferBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.width * 1.02, 0.26 * S, 0.14 * S, 0.02 * S, 2, 2.5));
    const bufferProfile = [
        [0, 0], [0.095 * S, 0], [0.095 * S, 0.08 * S],
        [0.062 * S, 0.10 * S], [0.062 * S, 0.22 * S],
        [0.135 * S, 0.23 * S], [0.135 * S, 0.27 * S], [0, 0.27 * S]
    ];
    const bufferGeo = makeLatheProfile(bufferProfile, 12);
    bufferGeo.rotateX(Math.PI * 0.5);

    for (const endSgn of [-1, 1]) {
        const endTag = endSgn > 0 ? 'front' : 'rear';
        const zEnd = endSgn * (L.length * 0.5);
        const beam = makeMesh(`buffer_beam_${endTag}`, bufferBeamGeo, matTrim);
        beam.position.set(0, L.deckY + 0.06 * S, zEnd - endSgn * 0.04 * S);
        chassisPivot.add(beam);

        for (const xSgn of [-1, 1]) {
            const buf = makeMesh(`rail_buffer_${endTag}_${xSgn > 0 ? 'l' : 'r'}`, bufferGeo, matDarkMetal);
            buf.position.set(xSgn * 0.72 * S, L.deckY + 0.05 * S, zEnd);
            if (endSgn < 0) buf.rotation.y = Math.PI;
            chassisPivot.add(buf);
        }

        const couplerShank = makeMesh(
            `coupler_${endTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.18 * S, 0.34 * S, 0.025 * S, 2, 2.4)),
            matDarkMetal
        );
        couplerShank.position.set(0, L.deckY - 0.02 * S, zEnd + endSgn * 0.14 * S);
        chassisPivot.add(couplerShank);
    }
    bufferBeamGeo.dispose();
    bufferGeo.dispose();

    // Front V-plow cowcatcher (+Z)
    const plowPts = [
        [0, 0.04 * S], [0.92 * S, 0.04 * S], [0.82 * S, 0.52 * S], [0, 0.52 * S]
    ];
    const plowGeo = makeBeveledExtrude(plowPts, 0.065 * S, 0.012 * S, { bevelSegments: 2 });
    for (const sgn of [-1, 1]) {
        const wing = makeMesh(`cowcatcher_wing_${sgn > 0 ? 'l' : 'r'}`, plowGeo, matArmorDark);
        wing.position.set(0, L.deckY - 0.54 * S, L.length * 0.5 + 0.34 * S);
        wing.rotation.y = sgn > 0 ? -Math.PI * 0.24 : Math.PI * 1.24;
        if (sgn < 0) wing.position.set(0, L.deckY - 0.54 * S, L.length * 0.5 + 0.34 * S);
        chassisPivot.add(wing);
        makeStrutBetween(
            `cowcatcher_brace_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.58 * S, L.deckY - 0.02 * S, L.length * 0.5 - 0.04 * S],
            [sgn * 0.62 * S, L.deckY - 0.32 * S, L.length * 0.5 + 0.06 * S],
            0.032 * S, matDarkMetal, { parent: chassisPivot, embed: 0.025 * S }
        );
    }
    plowGeo.dispose();

    // Front armored driver visor hood & dual caged searchlights (+Z)
    const frontFaceZ = L.length * 0.44;
    const visorRecess = makeMesh(
        'front_driver_visor_frame',
        makeRecessedPanel(1.16 * S, 0.34 * S, 0.14 * S, 0.055 * S, 0.09 * S, 0.014 * S),
        matArmorDark
    );
    visorRecess.position.set(0, L.beltlineY + 0.30 * S, frontFaceZ - 0.01 * S);
    const visorGlass = makeMesh(
        'front_driver_visor_glass',
        makeRoundedBox(1.00 * S, 0.20 * S, 0.03 * S, 0.008 * S, 1, 2.6),
        matGlass, false
    );
    visorGlass.position.set(0, L.beltlineY + 0.30 * S, frontFaceZ + 0.02 * S);
    const visorBrow = makeMesh(
        'front_visor_brow',
        bakeConvexEdgeHighlight(makeRoundedBox(1.24 * S, 0.06 * S, 0.22 * S, 0.012 * S, 2, 2.5)),
        matTrim
    );
    visorBrow.position.set(0, L.beltlineY + 0.47 * S, frontFaceZ + 0.06 * S);
    visorBrow.rotation.x = 0.22;
    chassisPivot.add(visorRecess, visorGlass, visorBrow);

    const hlHousingGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.135 * S, 0.05 * S], [0.145 * S, 0.16 * S], [0.115 * S, 0.18 * S], [0, 0.18 * S]
    ], 12);
    hlHousingGeo.rotateX(Math.PI * 0.5);
    const hlLensGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.10 * S, 0.03 * S], [0, 0.03 * S]], 12);
    hlLensGeo.rotateX(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hlBody = makeMesh(`headlight_housing_${tag}`, hlHousingGeo, matTrim);
        hlBody.position.set(sgn * 0.66 * S, L.beltlineY - 0.16 * S, L.length * 0.45);
        const hlLens = makeMesh(`headlight_lens_${tag}`, hlLensGeo, matLight, false);
        hlLens.position.set(sgn * 0.66 * S, L.beltlineY - 0.16 * S, L.length * 0.45 + 0.165 * S);
        chassisPivot.add(hlBody, hlLens);
    }
    hlHousingGeo.dispose();
    hlLensGeo.dispose();

    // Rear armored gangway bellows & red marker lanterns (-Z)
    const rearFaceZ = -L.length * 0.45;
    const gangwayFrame = makeMesh(
        'rear_gangway_frame',
        makeRecessedPanel(0.92 * S, 1.24 * S, 0.20 * S, 0.08 * S, 0.12 * S, 0.018 * S),
        matRubber
    );
    gangwayFrame.rotation.y = Math.PI;
    gangwayFrame.position.set(0, L.deckY + 0.86 * S, rearFaceZ - 0.06 * S);
    const rearDoorPlate = makeMesh(
        'rear_gangway_door',
        bakeConvexEdgeHighlight(makeRoundedBox(0.72 * S, 1.06 * S, 0.06 * S, 0.015 * S, 2, 2.4)),
        matArmorDark
    );
    rearDoorPlate.position.set(0, L.deckY + 0.86 * S, rearFaceZ - 0.03 * S);
    chassisPivot.add(gangwayFrame, rearDoorPlate);

    const tlHousingGeo = makeRoundedBox(0.16 * S, 0.16 * S, 0.10 * S, 0.02 * S, 2, 2.5);
    const tlLensGeo = makeRoundedBox(0.11 * S, 0.11 * S, 0.03 * S, 0.012 * S, 1, 2.6);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tlBox = makeMesh(`rear_marker_box_${tag}`, tlHousingGeo, matTrim);
        tlBox.position.set(sgn * 0.74 * S, L.beltlineY + 0.14 * S, rearFaceZ - 0.03 * S);
        const tlLens = makeMesh(`rear_marker_lens_${tag}`, tlLensGeo, matTailLight, false);
        tlLens.position.set(sgn * 0.74 * S, L.beltlineY + 0.14 * S, rearFaceZ - 0.08 * S);
        chassisPivot.add(tlBox, tlLens);
    }
    tlHousingGeo.dispose();
    tlLensGeo.dispose();

    // 3. Articulated Armored Side Crew Doors (Recessed Alcove + Hinged Door Leaf) & Side Firing Ports
    const doorBotY = L.deckY + 0.24 * S;
    const doorMidY = doorBotY + L.doorH * 0.5;
    const wheelHandleGeo = makeLatheProfile([
        [0, 0], [0.065 * S, 0], [0.065 * S, 0.028 * S], [0.022 * S, 0.034 * S], [0, 0.034 * S]
    ], 10);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const faceAxis = sgn > 0 ? '+x' : '-x';
        const wallX = sgn * (L.width * 0.5);

        // Recessed doorway alcove
        const alcove = makeMesh(
            `crew_door_alcove_${side}`,
            makeRecessedPanel(0.20 * S, L.doorH + 0.08 * S, L.doorW + 0.08 * S, 0.055 * S, 0.15 * S, 0.012 * S, { upAxis: faceAxis }),
            matTrim
        );
        alcove.position.set(wallX - sgn * 0.04 * S, doorMidY, L.doorZ);
        chassisPivot.add(alcove);

        // Boarding step stirrup below door
        makeStrutBetween(
            `door_step_l_${side}`,
            [wallX - sgn * 0.02 * S, L.deckY + 0.02 * S, L.doorZ + 0.24 * S],
            [wallX + sgn * 0.04 * S, L.deckY - 0.26 * S, L.doorZ + 0.24 * S],
            0.022 * S, matDarkMetal, { parent: chassisPivot }
        );
        makeStrutBetween(
            `door_step_r_${side}`,
            [wallX - sgn * 0.02 * S, L.deckY + 0.02 * S, L.doorZ - 0.24 * S],
            [wallX + sgn * 0.04 * S, L.deckY - 0.26 * S, L.doorZ - 0.24 * S],
            0.022 * S, matDarkMetal, { parent: chassisPivot }
        );
        makeStrutBetween(
            `door_step_bar_${side}`,
            [wallX + sgn * 0.04 * S, L.deckY - 0.26 * S, L.doorZ + 0.26 * S],
            [wallX + sgn * 0.04 * S, L.deckY - 0.26 * S, L.doorZ - 0.26 * S],
            0.024 * S, matDarkMetal, { parent: chassisPivot }
        );

        // Articulated door pivot at forward edge of door opening
        const doorPivot = markNamedPart(mountPivotAtLocal(
            `door_${side}_pivot`, chassisPivot,
            [wallX + sgn * 0.025 * S, doorMidY, L.doorZ + L.doorW * 0.5],
            { role: 'vehicle_door', axes: ['y'], limitsDeg: { y: sgn > 0 ? [-105, 0] : [0, 105] } }
        ));
        const openRad = sgn > 0 ? -openAmount * 1.45 : openAmount * 1.45;
        const doorHost = makeOffsetGroup(doorPivot, `door_${side}_offset`, { rot: [0, openRad, 0] });

        const doorSlab = makeMesh(
            `crew_door_slab_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, L.doorH, L.doorW, 0.014 * S, 2, 2.5)),
            matArmor
        );
        doorSlab.position.set(0, 0, -L.doorW * 0.5);
        const doorSlit = makeMesh(
            `crew_door_slit_${side}`,
            makeRoundedBox(0.078 * S, 0.14 * S, 0.34 * S, 0.01 * S, 1, 2.6),
            matGlass, false
        );
        doorSlit.position.set(0, 0.24 * S, -L.doorW * 0.5);
        const doorLock = makeMesh(`crew_door_lock_${side}`, wheelHandleGeo, matBrass);
        doorLock.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        doorLock.position.set(sgn * 0.035 * S, -0.04 * S, -L.doorW * 0.82);
        doorHost.add(doorSlab, doorSlit, doorLock);

        // Twin armored firing/vision ports flanking each crew door
        for (const [pIdx, portZ] of [L.length * 0.26, -L.length * 0.28].entries()) {
            const portFrame = makeMesh(
                `side_gunport_${side}_${pIdx}`,
                makeRecessedPanel(0.11 * S, 0.24 * S, 0.52 * S, 0.036 * S, 0.065 * S, 0.01 * S, { upAxis: faceAxis }),
                matArmorDark
            );
            portFrame.position.set(sgn * (L.width * 0.455), L.beltlineY + 0.34 * S, portZ);
            portFrame.rotation.z = sgn * 0.12;
            const portGlass = makeMesh(
                `side_gunport_glass_${side}_${pIdx}`,
                makeRoundedBox(0.03 * S, 0.12 * S, 0.38 * S, 0.008 * S, 1, 2.6),
                matGlass, false
            );
            portGlass.position.set(sgn * (L.width * 0.478), L.beltlineY + 0.34 * S, portZ);
            portGlass.rotation.z = sgn * 0.12;
            chassisPivot.add(portFrame, portGlass);
        }
    }
    wheelHandleGeo.dispose();

    // 4. Roof Engine Cooling Louvers & Twin Exhaust Stacks (Top-Down & Back-3/4 Polish)
    const louverZ = -L.length * 0.26;
    const louverBay = makeMesh(
        'roof_engine_louvers',
        makeRecessedPanel(1.18 * S, 0.10 * S, 0.92 * S, 0.06 * S, 0.055 * S, 0.012 * S, { upAxis: '+y' }),
        matTrim
    );
    louverBay.position.set(0, L.roofY + 0.075 * S, louverZ);
    chassisPivot.add(louverBay);

    for (let i = 0; i < 4; i++) {
        const slat = makeMesh(
            `roof_louver_slat_${i}`,
            makeRoundedBox(1.02 * S, 0.028 * S, 0.08 * S, 0.006 * S, 1, 2.5),
            matDarkMetal
        );
        slat.position.set(0, L.roofY + 0.092 * S, louverZ - 0.30 * S + i * 0.20 * S);
        slat.rotation.x = 0.28;
        chassisPivot.add(slat);
    }

    const stackGeo = makeLatheProfile([
        [0, 0], [0.085 * S, 0], [0.085 * S, 0.34 * S], [0.105 * S, 0.38 * S], [0.065 * S, 0.40 * S], [0, 0.40 * S]
    ], 10);
    for (const sgn of [-1, 1]) {
        const stack = makeMesh(`exhaust_stack_${sgn > 0 ? 'l' : 'r'}`, stackGeo, matDarkMetal);
        stack.position.set(sgn * 0.68 * S, L.roofY + 0.04 * S, louverZ - 0.32 * S);
        chassisPivot.add(stack);
    }
    stackGeo.dispose();

    // 5. Hero Asymmetry: Left Rear Radio Antenna Mast (+X) & Right Rear Crew Ladder + Fuel Drum (-X)
    const antBase = makeMesh(
        'comms_antenna_base',
        makeLatheProfile([[0, 0], [0.09 * S, 0], [0.075 * S, 0.14 * S], [0.045 * S, 0.20 * S], [0, 0.20 * S]], 10),
        matBrass
    );
    antBase.position.set(0.76 * S, L.roofY + 0.05 * S, -L.length * 0.36);
    chassisPivot.add(antBase);
    makeStrutBetween(
        'comms_antenna_whip',
        [0.76 * S, L.roofY + 0.22 * S, -L.length * 0.36],
        [0.80 * S, L.roofY + 1.32 * S, -L.length * 0.39],
        [0.022 * S, 0.008 * S], matDarkMetal, { parent: chassisPivot }
    );

    // Right rear crew ladder (-X)
    const ladderX = -L.width * 0.5 - 0.03 * S;
    const ladderZ = -L.length * 0.36;
    for (const dz of [-0.18 * S, 0.18 * S]) {
        makeStrutBetween(
            `crew_ladder_rail_${dz > 0 ? 'f' : 'r'}`,
            [ladderX, L.deckY + 0.04 * S, ladderZ + dz],
            [ladderX + 0.14 * S, L.roofY + 0.06 * S, ladderZ + dz],
            0.02 * S, matDarkMetal, { parent: chassisPivot }
        );
    }
    for (let r = 0; r < 5; r++) {
        const t = (r + 0.5) / 5;
        const ry = L.deckY + 0.06 * S + t * (L.roofY - L.deckY);
        const rx = ladderX + t * 0.14 * S;
        makeStrutBetween(
            `crew_ladder_rung_${r}`,
            [rx, ry, ladderZ - 0.18 * S],
            [rx, ry, ladderZ + 0.18 * S],
            0.016 * S, matDarkMetal, { parent: chassisPivot }
        );
    }

    // 6. Roof Superstructure: Elevated Armored Turret OR Armored Observation Cupola + Cargo Rack
    let turretRes = null;
    if (L.hasRoofTurret) {
        turretRes = buildElevatedTurret(chassisPivot, {
            scale: S, baseY: L.roofY + 0.04 * S, turretZ: L.turretZ,
            frontDeckY: L.roofY + 0.08 * S, barrelOffsetZ: 0.16 * S,
            trunnionHeight: 0.26 * S, cradleHalfW: 0.24 * S, recoilStroke: 0.20 * S
        }, { frame: matTrim, trim: matDarkMetal, armor: matArmor });

        const turretShell = markNamedPart(makeMesh(
            'turret_armor_housing',
            bakeConvexEdgeHighlight(makeRoundedBox(1.18 * S, 0.52 * S, 1.38 * S, 0.055 * S, 2, 2.4, 0.80)),
            matArmor
        ));
        turretShell.position.set(0, 0.26 * S, -0.08 * S);

        const turretBustle = makeMesh(
            'turret_rear_bustle',
            bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.34 * S, 0.44 * S, 0.03 * S, 2, 2.5)),
            matArmorDark
        );
        turretBustle.position.set(0, 0.28 * S, -0.82 * S);

        const cmdCupola = makeMesh(
            'turret_commander_cupola',
            makeLatheProfile([[0, 0], [0.24 * S, 0], [0.24 * S, 0.14 * S], [0.20 * S, 0.18 * S], [0, 0.18 * S]], 12),
            matArmorDark
        );
        cmdCupola.position.set(0.24 * S, 0.50 * S, -0.18 * S);

        const opticLens = makeMesh(
            'turret_optic_lens',
            makeRoundedBox(0.14 * S, 0.09 * S, 0.06 * S, 0.012 * S, 1, 2.6),
            matLight, false
        );
        opticLens.position.set(-0.28 * S, 0.55 * S, 0.34 * S);
        turretRes.turretYaw.add(turretShell, turretBustle, cmdCupola, opticLens);

        // Gun mantlet on barrel_pitch_pivot (fits cleanly within cradleInnerHalfW * 1.85)
        const mantletW = Math.min(0.42 * S, turretRes.cradleInnerHalfW * 1.85);
        const mantlet = makeMesh(
            'turret_gun_mantlet',
            bakeConvexEdgeHighlight(makeRoundedBox(mantletW, 0.28 * S, 0.42 * S, 0.03 * S, 2, 2.5)),
            matArmorDark
        );
        mantlet.position.set(0, 0, 0.24 * S);
        turretRes.barrelPitch.add(mantlet);

        // Main cannon barrel + fume extractor + muzzle brake on recoil_pivot
        const barrelProfile = [
            [0, 0], [0.085 * S, 0], [0.078 * S, 0.55 * S],
            [0.098 * S, 0.60 * S], [0.098 * S, 0.92 * S], [0.072 * S, 0.96 * S],
            [0.064 * S, 1.62 * S], [0.105 * S, 1.66 * S], [0.105 * S, 1.88 * S],
            [0.070 * S, 1.90 * S], [0, 1.90 * S]
        ];
        const barrelGeo = makeLatheProfile(barrelProfile, 14);
        barrelGeo.rotateX(Math.PI * 0.5);
        const barrelMesh = markNamedPart(makeMesh('turret_main_barrel', barrelGeo, matDarkMetal));
        barrelMesh.position.set(0, 0, 0.28 * S);
        turretRes.recoilPivot.add(barrelMesh);
        barrelGeo.dispose();

        addSocket('turret_muzzle', turretRes.recoilPivot, [0, 0, 2.18 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    } else {
        // Armored Observation Cupola + Hinged Roof Hatch + Armored Supply Rack
        const cupola = markNamedPart(makeMesh(
            'recon_cupola_base',
            makeLatheProfile([[0, 0], [0.56 * S, 0], [0.52 * S, 0.34 * S], [0.46 * S, 0.38 * S], [0, 0.38 * S]], 14),
            matArmor
        ));
        cupola.position.set(0, L.roofY + 0.05 * S, 0.52 * S);
        chassisPivot.add(cupola);

        const hatchPivot = markNamedPart(mountPivotAtLocal('hatch_pivot', chassisPivot, [0, L.roofY + 0.43 * S, 0.14 * S], {
            role: 'roof_hatch', axes: ['x'], limitsDeg: { x: [-95, 0] }
        }));
        const hatchHost = makeOffsetGroup(hatchPivot, 'hatch_offset', { rot: [-openAmount * 1.35, 0, 0] });
        const hatchLid = makeMesh(
            'cupola_hatch_lid',
            makeLatheProfile([[0, 0], [0.42 * S, 0], [0.38 * S, 0.08 * S], [0, 0.08 * S]], 12),
            matArmorDark
        );
        hatchLid.position.set(0, 0, 0.38 * S);
        hatchHost.add(hatchLid);

        const crateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.30 * S, 0.42 * S, 0.022 * S, 2, 2.5));
        for (const sgn of [-1, 1]) {
            const crate = makeMesh(`roof_supply_crate_${sgn > 0 ? 'l' : 'r'}`, crateGeo, matArmorDark);
            crate.position.set(sgn * 0.36 * S, L.roofY + 0.22 * S, -0.30 * S);
            chassisPivot.add(crate);
        }
        crateGeo.dispose();

        addSocket('pintle_mount', chassisPivot, [0, L.roofY + 0.48 * S, 0.86 * S], [0, 0, 0], { accepts: ['weapon_ranged'] });
    }

    // 7. Dual 2-Axle Heavy Rail Bogies (8 Flanged Steel Wheels with Radial AO)
    const railWheelProfile = [
        [0, -L.wheelW * 0.5],
        [L.rFlange, -L.wheelW * 0.5],
        [L.rFlange, -L.wheelW * 0.32],
        [L.rWheel, -L.wheelW * 0.26],
        [L.rWheel, L.wheelW * 0.46],
        [L.rWheel * 0.86, L.wheelW * 0.5],
        [L.rWheel * 0.40, L.wheelW * 0.34],
        [L.rWheel * 0.28, L.wheelW * 0.52],
        [0, L.wheelW * 0.52]
    ];
    const railWheelGeoL = makeLatheProfile(railWheelProfile, 16);
    railWheelGeoL.rotateZ(-Math.PI * 0.5);
    const railWheelGeoR = makeLatheProfile(railWheelProfile, 16);
    railWheelGeoR.rotateZ(Math.PI * 0.5);

    const springGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.095 * S, 0.05 * S], [0.075 * S, 0.08 * S],
        [0.095 * S, 0.11 * S], [0.075 * S, 0.14 * S], [0.095 * S, 0.17 * S],
        [0.095 * S, 0.22 * S], [0, 0.22 * S]
    ], 10);

    for (const [bogieTag, bogieZ] of [['f', L.frontBogieZ], ['r', L.rearBogieZ]]) {
        const bogiePivot = markNamedPart(mountPivotAtLocal(`bogie_${bogieTag}_pivot`, chassisPivot, [0, L.rWheel, bogieZ], {
            role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-12, 12] }
        }));

        // Bogie bolster & side frames
        const bolster = makeMesh(
            `bogie_bolster_${bogieTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.trackHalfW * 2 + 0.34 * S, 0.24 * S, 0.38 * S, 0.025 * S, 2, 2.5)),
            matTrim
        );
        bolster.position.set(0, 0.20 * S, 0);
        bogiePivot.add(bolster);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const sideBeam = makeMesh(
                `bogie_sidebeam_${bogieTag}${side}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.22 * S, L.bogieAxleHalfSpan * 2 + 0.42 * S, 0.02 * S, 2, 2.5)),
                matDarkMetal
            );
            sideBeam.position.set(sgn * (L.trackHalfW + 0.15 * S), 0.04 * S, 0);
            const spring = makeMesh(`bogie_spring_${bogieTag}${side}`, springGeo, matBrass);
            spring.position.set(sgn * (L.trackHalfW + 0.15 * S), 0.12 * S, 0);
            bogiePivot.add(sideBeam, spring);
        }

        for (const [aIdx, dz] of [[1, L.bogieAxleHalfSpan], [2, -L.bogieAxleHalfSpan]]) {
            makeStrutBetween(
                `rail_axle_${bogieTag}${aIdx}`,
                [-L.trackHalfW - 0.12 * S, 0, dz],
                [L.trackHalfW + 0.12 * S, 0, dz],
                0.052 * S, matDarkMetal, { parent: bogiePivot }
            );
            for (const side of ['l', 'r']) {
                const sgn = side === 'l' ? 1 : -1;
                const wPivot = mountPivotAtLocal(`wheel_${bogieTag}${aIdx}${side}_pivot`, bogiePivot, [sgn * L.trackHalfW, 0, dz], {
                    role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
                });
                const wMesh = makeMesh(`rail_wheel_${bogieTag}${aIdx}${side}`, sgn > 0 ? railWheelGeoL : railWheelGeoR, matSteel);
                wPivot.add(wMesh);
            }
        }
    }
    railWheelGeoL.dispose();
    railWheelGeoR.dispose();
    springGeo.dispose();

    // 8. 512px Livery Decals (Side Tactical Markings + Rear Roof Number)
    mountSurfaceDecal('decal_side_l', lowerHull, matSideLivery, [0.92 * S, 0.46 * S], {
        face: '+x', offsetUV: [L.length * 0.22, 0], surfaceOffset: 0.005, conformToSurface: 'auto', parent: chassisPivot
    });
    mountSurfaceDecal('decal_side_r', lowerHull, matSideLivery, [0.92 * S, 0.46 * S], {
        face: '-x', offsetUV: [-L.length * 0.22, 0], surfaceOffset: 0.005, conformToSurface: 'auto', parent: chassisPivot
    });
    mountSurfaceDecal('decal_roof_id', roofCap, matRoofMark, [0.56 * S, 0.56 * S], {
        face: '+y', offsetUV: [0, -L.length * 0.26], surfaceOffset: 0.005, conformToSurface: 'auto', parent: chassisPivot
    });

    // 9. Sockets & Analytical Physics Colliders
    addSocket('driver_seat', chassisPivot, [0, L.deckY + 0.46 * S, L.length * 0.26], [0, 0, 0], { accepts: ['character_driver'] });
    addAutoCollider(chassisPivot, { name: 'col_railcar_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    if (turretRes) {
        addAutoCollider(turretRes.turretYaw, { name: 'col_railcar_turret', type: 'box', parentNode: turretRes.turretYaw, layer: 'vehicle' });
    }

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
            wheelbase: Number((L.frontBogieZ - L.rearBogieZ).toFixed(4))
        }
    });
}