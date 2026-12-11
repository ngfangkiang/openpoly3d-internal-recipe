// Asset: rts_transport_chopper | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Dual-Rotor Tactical Transport Helicopter

export const meta = {
    id: 'rts_transport_chopper',
    name: 'RTS Transport Chopper',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flyable_aircraft', 'troop_transport', 'openable_cargo_ramp', 'articulated_turret'],
    sceneTags: ['helicopter', 'chopper', 'transport', 'military', 'rts', 'aircraft', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'desert_sand', 'arctic_ops'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fuselageLength: { type: 'number', group: 'proportion', default: 4.8, min: 4.4, max: 5.4, step: 0.2 },
        hasSidePods: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tactical Airlift', values: { colorway: 'olive_drab', accentColor: '', fuselageLength: 4.8, hasSidePods: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Recon Utility', values: { colorway: 'desert_sand', accentColor: '', fuselageLength: 4.4, hasSidePods: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Drop Open', values: { colorway: 'olive_drab', accentColor: '#FF9E2C', fuselageLength: 5.4, hasSidePods: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Arctic Night Ops', values: { colorway: 'arctic_ops', accentColor: '#00E5FF', fuselageLength: 4.8, hasSidePods: false, openAmount: 0.2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Medevac', values: { colorway: 'desert_sand', accentColor: '#FF9E2C', fuselageLength: 5.0, hasSidePods: true, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_helipad_depot', 'rts_armored_apc', 'rts_paratrooper_squad', 'rts_supply_drop_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeStrutBetween, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'desert_sand', 'arctic_ops'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fuselageLength = clamp(options.fuselageLength, 4.4, 5.4, 4.8);
    const hasSidePods = options.hasSidePods !== undefined ? Boolean(options.hasSidePods) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, fuselageLength, hasSidePods, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_drab: { hull: '#4B5A42', secondary: '#343D32', trim: '#252A2E', metal: '#8F9AA6', stripe: '#D4A24C', light: '#FF9E2C', insignia: '#E8E3D0' },
        desert_sand: { hull: '#C2A87E', secondary: '#8E7858', trim: '#2E2A26', metal: '#9AA2AA', stripe: '#C93B4B', light: '#FF9E2C', insignia: '#2B2620' },
        arctic_ops: { hull: '#D6E0E8', secondary: '#647486', trim: '#242B34', metal: '#A8B6C4', stripe: '#2F6FD6', light: '#00E5FF', insignia: '#1E252E' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const lightHex = resolveHex(accentColor, pal.light);

    const lenRatio = fuselageLength / 4.8;
    const L = strictLayout({
        S,
        fuselageLen: fuselageLength * S,
        cabinW: 1.84 * S,
        cabinHalfW: 0.92 * S,
        bellyY: 0.56 * S,
        beltlineY: 1.30 * S,
        roofY: 2.04 * S,
        deckY: 2.38 * S,
        noseZ: 2.06 * lenRatio * S,
        cockpitFrontZ: 1.46 * lenRatio * S,
        cockpitRearZ: 0.54 * lenRatio * S,
        cargoFrontZ: 0.52 * lenRatio * S,
        cargoRearZ: -1.06 * lenRatio * S,
        tailStartZ: -1.10 * lenRatio * S,
        tailTipZ: -2.92 * lenRatio * S,
        skidHalfW: 1.06 * S,
        skidLen: 2.68 * lenRatio * S,
        skidCenterZ: 0.12 * lenRatio * S,
        rSkidTube: 0.055 * S,
        doorW: 1.18 * lenRatio * S,
        doorH: 1.04 * S,
        doorSlideMax: 0.88 * lenRatio * S,
        rampLen: 1.12 * S,
        rampW: 1.24 * S,
        mastZ: -0.04 * lenRatio * S,
        mastTopY: 2.74 * S,
        rMainRotor: 2.78 * S,
        rotorDiameter: 5.56 * S,
        rTailRotor: 0.54 * S,
        tailRotorX: 0.24 * S,
        tailRotorY: 2.26 * S,
        tailRotorZ: -2.84 * lenRatio * S,
        rExhaust: 0.14 * S,
        rPod: 0.20 * S,
        rTurret: 0.20 * S,
        turretY: 0.58 * S,
        turretZ: 1.66 * lenRatio * S
    });

    const matHull = makeMat('mat_chopper_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.64, metalness: 0.12, hdrClearcoat: 0.18,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matSecondary = makeMat('mat_chopper_secondary', 'secondary_trim', {
        color: pal.secondary, roughness: 0.72, metalness: 0.10, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_chopper_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.08, microKind: 'carbon_weave'
    });
    const matRubber = makeMat('mat_chopper_rubber', 'secondary_trim', {
        color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_chopper_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matChrome = makeMat('mat_chopper_chrome', 'metal_hardware', {
        color: '#D6E0EA', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matStripe = makeMat('mat_chopper_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.48, metalness: 0.08
    });
    const matBlade = makeMat('mat_chopper_blade', 'secondary_trim', {
        color: '#2A2F36', roughness: 0.52, metalness: 0.18, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_chopper_glass', 'glass_clear', {
        color: '#7EC4E0', roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matLight = makeMat('mat_chopper_light', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.30,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matNavRed = makeMat('mat_chopper_nav_red', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.5 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });
    const matNavGreen = makeMat('mat_chopper_nav_green', 'emissive_core', {
        color: '#2CE66B', roughness: 0.14, metalness: 0.05,
        emissive: '#2CE66B', emissiveIntensity: nightMode ? 1.5 : 0.25,
        dayEmissive: '#2CE66B', dayEmissiveIntensity: 0.25,
        nightEmissive: '#2CE66B', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });

    const decalSideMat = makeCanvasDecal('mat_chopper_side_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(18, h * 0.22, w - 36, 18);
        ctx.fillStyle = pal.insignia;
        ctx.font = 'bold 74px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('04', 28, h * 0.64, 150);
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('AIRLIFT // RTS', 180, h * 0.64, w - 210);
    }, { width: 512, height: 192, roughness: 0.56, metalness: 0.04 });

    const decalDeckMat = makeCanvasDecal('mat_chopper_deck_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 10;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.fillStyle = pal.insignia;
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('NO STEP // H-04', w * 0.5, h * 0.5, w - 70);
    }, { width: 512, height: 160, roughness: 0.60, metalness: 0.04 });

    const decalMfdMat = makeCanvasDecal('mat_chopper_mfd', (ctx, w, h) => {
        ctx.fillStyle = '#0C161C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = lightHex;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(w * 0.30, h * 0.52, h * 0.30, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.14, h * 0.52);
        ctx.lineTo(w * 0.46, h * 0.52);
        ctx.stroke();
        ctx.fillStyle = '#2CE66B';
        ctx.fillRect(w * 0.58, h * 0.24, w * 0.30, 20);
        ctx.fillRect(w * 0.58, h * 0.46, w * 0.22, 20);
        ctx.fillStyle = lightHex;
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('ALT 420M', w * 0.58, h * 0.74, w * 0.34);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.18, metalness: 0.05,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.35,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_chopper_hull) matByName.mat_chopper_hull.color.set(p.hull);
        if (matByName.mat_chopper_secondary) matByName.mat_chopper_secondary.color.set(p.secondary);
        if (matByName.mat_chopper_trim) matByName.mat_chopper_trim.color.set(p.trim);
        if (matByName.mat_chopper_metal) matByName.mat_chopper_metal.color.set(p.metal);
        if (matByName.mat_chopper_stripe) matByName.mat_chopper_stripe.color.set(p.stripe);
        if (matByName.mat_chopper_light) {
            matByName.mat_chopper_light.color.set(lx);
            setDayEmissive(matByName.mat_chopper_light, lx, 0.30);
            setNightEmissive(matByName.mat_chopper_light, lx, 1.55);
        }
        if (matByName.mat_chopper_mfd) {
            setDayEmissive(matByName.mat_chopper_mfd, lx, 0.35);
            setNightEmissive(matByName.mat_chopper_mfd, lx, 1.15);
        }
    });

    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'aircraft_fuselage', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-18, 18], z: [-22, 22] }
    }));

    const makeHullStation = (halfW, topY, chineY, bellyY, topRatio = 0.78, bellyRatio = 0.72) => [
        [-halfW * topRatio, topY],
        [halfW * topRatio, topY],
        [halfW, chineY],
        [halfW * bellyRatio, bellyY],
        [-halfW * bellyRatio, bellyY],
        [-halfW, chineY]
    ];

    const fusePts = [
        [0, 0, L.tailStartZ],
        [0, 0, L.cargoRearZ],
        [0, 0, L.cargoFrontZ],
        [0, 0, L.cockpitFrontZ],
        [0, 0, L.noseZ - 0.24 * S],
        [0, 0, L.noseZ]
    ];
    const fuseStations = [
        { t: 0.0, profile: makeHullStation(L.cabinHalfW * 0.76, L.roofY - 0.08 * S, L.beltlineY + 0.06 * S, L.bellyY + 0.14 * S, 0.72, 0.66) },
        { t: 0.04, profile: makeHullStation(L.cabinHalfW, L.roofY, L.beltlineY, L.bellyY, 0.80, 0.76) },
        { t: 0.52, profile: makeHullStation(L.cabinHalfW, L.roofY, L.beltlineY, L.bellyY, 0.80, 0.76) },
        { t: 0.82, profile: makeHullStation(L.cabinHalfW * 0.82, L.beltlineY + 0.10 * S, L.beltlineY - 0.10 * S, L.bellyY + 0.04 * S, 0.74, 0.68) },
        { t: 0.94, profile: makeHullStation(L.cabinHalfW * 0.50, L.beltlineY - 0.12 * S, L.bellyY + 0.34 * S, L.bellyY + 0.14 * S, 0.66, 0.62) },
        { t: 1.0, profile: makeHullStation(L.cabinHalfW * 0.18, L.bellyY + 0.44 * S, L.bellyY + 0.36 * S, L.bellyY + 0.28 * S, 0.60, 0.60) }
    ];
    const fuseGeo = bakeConvexEdgeHighlight(makeLoftSurface(fusePts, fuseStations, {
        tubularSeg: 18, closed: false, normalHint: [1, 0, 0], binormalHint: [0, 1, 0]
    }));
    const fuselageMesh = markNamedPart(makeMesh('fuselage_hull', fuseGeo, matHull));
    fuselagePivot.add(fuselageMesh);
    fuseGeo.dispose();

    const bellyPlate = makeMesh('belly_armor_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW * 0.72, 0.08 * S, (L.cockpitFrontZ - L.cargoRearZ) * 0.96, 0.018 * S, 2, 2.5)), matSecondary);
    bellyPlate.position.set(0, L.bellyY - 0.015 * S, (L.cockpitFrontZ + L.cargoRearZ) * 0.5);
    fuselagePivot.add(bellyPlate);

    const noseRadome = makeMesh('nose_radome_bumper', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.24 * S, 0.22 * S, 0.05 * S, 2, 2.4)), matTrim);
    noseRadome.position.set(0, L.bellyY + 0.36 * S, L.noseZ - 0.02 * S);
    fuselagePivot.add(noseRadome);

    const cockpitGroup = makeGroup('cockpit_greenhouse');
    const cockpitFloor = makeMesh('cockpit_floor', makeRoundedBox(L.cabinW * 0.72, 0.06 * S, (L.cockpitFrontZ - L.cockpitRearZ) * 0.96, 0.01 * S, 1, 2.6), matTrim);
    cockpitFloor.position.set(0, L.bellyY + 0.22 * S, (L.cockpitFrontZ + L.cockpitRearZ) * 0.5);
    cockpitGroup.add(cockpitFloor);

    const glareShield = makeMesh('cockpit_glare_shield', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW * 0.68, 0.26 * S, 0.34 * S, 0.024 * S, 2, 2.5)), matTrim);
    glareShield.position.set(0, L.beltlineY - 0.04 * S, L.cockpitFrontZ - 0.22 * S);
    cockpitGroup.add(glareShield);
    mountSurfaceDecal('cockpit_mfd_screen', glareShield, decalMfdMat, [0.46 * S, 0.16 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: false
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const seatX = sgn * 0.32 * S;
        const seatZ = L.cockpitRearZ + 0.32 * S;
        const seatBase = makeMesh(`pilot_seat_base_${tag}`, makeRoundedBox(0.36 * S, 0.12 * S, 0.38 * S, 0.02 * S, 1, 2.5), matRubber);
        seatBase.position.set(seatX, L.bellyY + 0.34 * S, seatZ);
        const seatBack = makeMesh(`pilot_seat_back_${tag}`, makeRoundedBox(0.34 * S, 0.56 * S, 0.10 * S, 0.02 * S, 1, 2.5), matRubber);
        seatBack.position.set(seatX, L.bellyY + 0.64 * S, seatZ - 0.14 * S);
        seatBack.rotation.x = -0.14;
        const stick = makeMesh(`pilot_cyclic_${tag}`, makeRoundedBox(0.036 * S, 0.28 * S, 0.036 * S, 0.008 * S, 1, 2.5), matMetal);
        stick.position.set(seatX, L.bellyY + 0.52 * S, seatZ + 0.24 * S);
        stick.rotation.x = 0.16;
        cockpitGroup.add(seatBase, seatBack, stick);
    }

    const browRoof = makeMesh('cockpit_brow_roof', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW * 0.76, 0.10 * S, 0.58 * S, 0.022 * S, 2, 2.5)), matHull);
    browRoof.position.set(0, L.roofY - 0.02 * S, L.cockpitRearZ + 0.24 * S);
    cockpitGroup.add(browRoof);

    const windTopZ = L.cockpitRearZ + 0.50 * S;
    const windBotZ = L.cockpitFrontZ - 0.02 * S;
    const windTopY = L.roofY - 0.05 * S;
    const windBotY = L.beltlineY + 0.05 * S;
    const windLen = Math.hypot(windTopY - windBotY, windBotZ - windTopZ);
    const windTilt = Math.atan2(windBotZ - windTopZ, windTopY - windBotY);

    const frontWindshield = makeMesh('cockpit_windshield', makeRoundedBox(L.cabinW * 0.68, windLen, 0.028 * S, 0.008 * S, 1, 2.6), matGlass, false);
    frontWindshield.userData.aoOccluder = false;
    frontWindshield.position.set(0, (windTopY + windBotY) * 0.5, (windTopZ + windBotZ) * 0.5);
    frontWindshield.rotation.x = -windTilt;
    cockpitGroup.add(frontWindshield);

    makeStrutBetween('cockpit_pillar_c', [0, windBotY - 0.02 * S, windBotZ + 0.01 * S], [0, windTopY + 0.02 * S, windTopZ + 0.01 * S], 0.026 * S, matTrim, { embed: 0.02 * S, parent: cockpitGroup });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const botX = sgn * L.cabinHalfW * 0.78;
        const topX = sgn * L.cabinHalfW * 0.70;
        makeStrutBetween(`cockpit_pillar_a_${tag}`, [botX, windBotY - 0.03 * S, windBotZ], [topX, windTopY + 0.02 * S, windTopZ], 0.038 * S, matTrim, { embed: 0.025 * S, parent: cockpitGroup });
        makeStrutBetween(`cockpit_pillar_b_${tag}`, [sgn * L.cabinHalfW * 0.86, L.beltlineY, L.cockpitRearZ + 0.02 * S], [sgn * L.cabinHalfW * 0.76, L.roofY - 0.02 * S, L.cockpitRearZ + 0.02 * S], 0.042 * S, matTrim, { embed: 0.025 * S, parent: cockpitGroup });
        const sideGlass = makeMesh(`cockpit_side_glass_${tag}`, makeRoundedBox(0.026 * S, 0.62 * S, 0.66 * S, 0.006 * S, 1, 2.6), matGlass, false);
        sideGlass.userData.aoOccluder = false;
        sideGlass.position.set(sgn * L.cabinHalfW * 0.80, (L.beltlineY + L.roofY) * 0.5 - 0.02 * S, L.cockpitRearZ + 0.36 * S);
        sideGlass.rotation.z = sgn * 0.12;
        cockpitGroup.add(sideGlass);
    }
    fuselagePivot.add(cockpitGroup);

    const cargoCenterZ = (L.cargoFrontZ + L.cargoRearZ) * 0.5;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bayRecess = makeMesh(`cargo_bay_recess_${side}`, makeRecessedPanel(0.18 * S, L.doorH, L.doorW, 0.06 * S, 0.14 * S, 0.012 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        bayRecess.position.set(sgn * (L.cabinHalfW - 0.07 * S), L.bellyY + 0.66 * S, cargoCenterZ);
        fuselagePivot.add(bayRecess);

        const railTop = makeMesh(`door_rail_top_${side}`, makeRoundedBox(0.055 * S, 0.045 * S, L.doorW * 1.66, 0.01 * S, 1, 2.6), matMetal);
        railTop.position.set(sgn * (L.cabinHalfW + 0.024 * S), L.bellyY + 1.22 * S, cargoCenterZ - 0.30 * S);
        const railBot = makeMesh(`door_rail_bot_${side}`, makeRoundedBox(0.050 * S, 0.040 * S, L.doorW * 1.66, 0.01 * S, 1, 2.6), matMetal);
        railBot.position.set(sgn * (L.cabinHalfW + 0.024 * S), L.bellyY + 0.12 * S, cargoCenterZ - 0.30 * S);
        fuselagePivot.add(railTop, railBot);

        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, fuselagePivot, [sgn * (L.cabinHalfW + 0.048 * S), L.bellyY + 0.66 * S, cargoCenterZ], {
            role: 'door_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [-L.doorSlideMax, 0] }, defaultOpenRatio: openAmount
        }));
        const doorHost = makeOffsetGroup(doorPivot, `door_${side}_offset`, { rot: [0, 0, 0], pos: [0, 0, -openAmount * L.doorSlideMax] });
        const doorPanel = makeMesh(`cargo_door_panel_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, L.doorH * 0.96, L.doorW * 0.96, 0.018 * S, 2, 2.5)), matHull);
        const doorWinFrame = makeMesh(`cargo_door_win_frame_${side}`, makeRecessedPanel(0.04 * S, 0.36 * S, 0.56 * S, 0.03 * S, 0.02 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        doorWinFrame.position.set(sgn * 0.026 * S, 0.18 * S, 0);
        const doorGlass = makeMesh(`cargo_door_glass_${side}`, makeRoundedBox(0.022 * S, 0.28 * S, 0.48 * S, 0.005 * S, 1, 2.6), matGlass, false);
        doorGlass.userData.aoOccluder = false;
        doorGlass.position.set(sgn * 0.034 * S, 0.18 * S, 0);
        const doorHandle = makeMesh(`cargo_door_handle_${side}`, makeRoundedBox(0.032 * S, 0.042 * S, 0.16 * S, 0.008 * S, 1, 2.5), matMetal);
        doorHandle.position.set(sgn * 0.048 * S, -0.06 * S, 0.36 * S);
        doorHost.add(doorPanel, doorWinFrame, doorGlass, doorHandle);
    }

    const rearBay = makeMesh('rear_cargo_bay_recess', makeRecessedPanel(L.rampW, 0.96 * S, 0.22 * S, 0.07 * S, 0.18 * S, 0.014 * S, { upAxis: '-z' }), matTrim);
    rearBay.position.set(0, L.bellyY + 0.56 * S, L.tailStartZ + 0.08 * S);
    fuselagePivot.add(rearBay);

    const rampPivot = markNamedPart(mountPivotAtLocal('ramp_pivot', fuselagePivot, [0, L.bellyY + 0.14 * S, L.tailStartZ + 0.02 * S], {
        role: 'cargo_ramp', axes: ['x'], limitsDeg: { x: [0, 52] }, defaultOpenRatio: openAmount
    }));
    const rampOpenRad = openAmount * (48 * Math.PI / 180);
    const rampHost = makeOffsetGroup(rampPivot, 'ramp_offset', { rot: [rampOpenRad, 0, 0], pos: [0, 0, 0] });
    const rampDoor = makeMesh('rear_cargo_ramp', bakeConvexEdgeHighlight(makeRoundedBox(L.rampW * 0.92, L.rampLen, 0.095 * S, 0.018 * S, 2, 2.5)), matSecondary);
    rampDoor.position.set(0, L.rampLen * 0.48, -0.02 * S);
    rampHost.add(rampDoor);
    for (let i = 0; i < 4; i++) {
        const rib = makeMesh(`ramp_tread_${i}`, makeRoundedBox(L.rampW * 0.78, 0.055 * S, 0.032 * S, 0.008 * S, 1, 2.5), matRubber);
        rib.position.set(0, (0.20 + i * 0.22) * L.rampLen, 0.036 * S);
        rampHost.add(rib);
    }
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        buildTelescopingPiston(
            `ramp_piston_${tag}`, fuselagePivot,
            [sgn * (L.rampW * 0.44), L.bellyY + 0.92 * S, L.tailStartZ + 0.04 * S],
            rampHost,
            [sgn * (L.rampW * 0.44), L.rampLen * 0.58, 0.02 * S],
            [0.024 * S, 0.014 * S],
            { cylinder: matTrim, rod: matChrome },
            { maxStrokeRatio: 2.2 }
        );
    }

    const doghouse = makeMesh('engine_doghouse', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW * 0.68, 0.40 * S, 2.18 * lenRatio * S, 0.07 * S, 2, 2.35)), matHull);
    doghouse.position.set(0, L.roofY + 0.16 * S, -0.06 * lenRatio * S);
    fuselagePivot.add(doghouse);
    mountSurfaceDecal('deck_stencil_decal', doghouse, decalDeckMat, [0.88 * S, 0.28 * S], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [0, 0.68 * S], conformToSurface: false
    });

    const exhaustGeo = makeLatheProfile([
        [0, 0], [L.rExhaust * 0.76, 0], [L.rExhaust, 0.04 * S],
        [L.rExhaust * 0.92, 0.44 * S], [L.rExhaust * 0.66, 0.44 * S], [0, 0.34 * S]
    ], 12);
    exhaustGeo.rotateX(-Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pod = makeMesh(`turbine_nacelle_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.36 * S, 1.46 * lenRatio * S, 0.08 * S, 2, 2.35)), matSecondary);
        pod.position.set(sgn * 0.56 * S, L.roofY + 0.14 * S, -0.18 * lenRatio * S);
        const intake = makeMesh(`turbine_intake_${tag}`, makeRecessedPanel(0.32 * S, 0.24 * S, 0.12 * S, 0.03 * S, 0.06 * S, 0.008 * S), matTrim);
        intake.position.set(sgn * 0.56 * S, L.roofY + 0.14 * S, -0.18 * lenRatio * S + 0.70 * lenRatio * S);
        const vent = makeMesh(`turbine_side_vent_${tag}`, makeRecessedPanel(0.06 * S, 0.18 * S, 0.48 * S, 0.025 * S, 0.035 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        vent.position.set(sgn * 0.76 * S, L.roofY + 0.14 * S, -0.14 * lenRatio * S);
        const nozzle = makeMesh(`turbine_exhaust_${tag}`, exhaustGeo, matMetal);
        nozzle.position.set(sgn * 0.56 * S, L.roofY + 0.14 * S, -0.18 * lenRatio * S - 0.68 * lenRatio * S);
        const glowCore = makeMesh(`turbine_glow_${tag}`, makeRoundedBox(0.14 * S, 0.14 * S, 0.06 * S, 0.03 * S, 1, 2.5), matLight, false);
        glowCore.position.set(sgn * 0.56 * S, L.roofY + 0.14 * S, -0.18 * lenRatio * S - 1.04 * lenRatio * S);
        fuselagePivot.add(pod, intake, vent, nozzle, glowCore);
    }
    exhaustGeo.dispose();

    const mastCollarGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.20 * S, 0.14 * S], [0.13 * S, 0.18 * S],
        [0.13 * S, 0.42 * S], [0, 0.42 * S]
    ], 12);
    const mastCollar = makeMesh('main_rotor_mast_collar', mastCollarGeo, matMetal);
    mastCollar.position.set(0, L.deckY - 0.04 * S, L.mastZ);
    fuselagePivot.add(mastCollar);
    mastCollarGeo.dispose();

    const rotorMainPivot = markNamedPart(mountPivotAtLocal('rotor_main_pivot', fuselagePivot, [0, L.mastTopY, L.mastZ], {
        role: 'rotor_spin', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 320, spinAxis: 'y' }
    }));
    const hubCapGeo = makeLatheProfile([
        [0, -0.06 * S], [0.22 * S, -0.06 * S], [0.26 * S, 0.04 * S],
        [0.20 * S, 0.16 * S], [0.08 * S, 0.21 * S], [0, 0.22 * S]
    ], 12);
    rotorMainPivot.add(makeMesh('main_rotor_hub', hubCapGeo, matMetal));
    hubCapGeo.dispose();

    const bladeGeo = makeLoftSurface(
        [[0.22 * S, 0, 0], [L.rMainRotor * 0.55, -0.015 * S, 0], [L.rMainRotor, -0.045 * S, 0]],
        [
            { t: 0.0, profile: 'airfoil', thickness: 0.046 * S, chord: 0.20 * S },
            { t: 0.55, profile: 'airfoil', thickness: 0.042 * S, chord: 0.23 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.032 * S, chord: 0.19 * S }
        ],
        { tubularSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
    );
    for (let i = 0; i < 4; i++) {
        const bWrap = makeGroup(`main_blade_arm_${i}`);
        bWrap.rotation.y = i * Math.PI * 0.5 + Math.PI * 0.25;
        const grip = makeMesh(`main_blade_grip_${i}`, makeRoundedBox(0.32 * S, 0.075 * S, 0.12 * S, 0.014 * S, 1, 2.5), matTrim);
        grip.position.set(0.24 * S, 0, 0);
        const blade = makeMesh(`main_blade_${i}`, bladeGeo, matBlade);
        const tipBand = makeMesh(`main_blade_tip_${i}`, makeRoundedBox(0.26 * S, 0.042 * S, 0.205 * S, 0.008 * S, 1, 2.6), matStripe);
        tipBand.position.set(L.rMainRotor - 0.16 * S, -0.042 * S, 0);
        bWrap.add(grip, blade, tipBand);
        rotorMainPivot.add(bWrap);
    }
    bladeGeo.dispose();

    const tailPts = [
        [0, 0, L.tailStartZ + 0.16 * S],
        [0, 0, (L.tailStartZ + L.tailTipZ) * 0.5],
        [0, 0, L.tailTipZ]
    ];
    const tailStations = [
        { t: 0.0, profile: makeHullStation(0.42 * S, L.roofY - 0.14 * S, L.roofY - 0.42 * S, L.beltlineY + 0.08 * S, 0.72, 0.72) },
        { t: 0.5, profile: makeHullStation(0.26 * S, L.roofY - 0.22 * S, L.roofY - 0.40 * S, L.beltlineY + 0.24 * S, 0.70, 0.70) },
        { t: 1.0, profile: makeHullStation(0.15 * S, L.roofY - 0.28 * S, L.roofY - 0.40 * S, L.beltlineY + 0.34 * S, 0.68, 0.68) }
    ];
    const tailBoomGeo = bakeConvexEdgeHighlight(makeLoftSurface(tailPts, tailStations, {
        tubularSeg: 12, closed: false, normalHint: [1, 0, 0], binormalHint: [0, 1, 0]
    }));
    const tailBoomMesh = markNamedPart(makeMesh('tail_boom', tailBoomGeo, matHull));
    fuselagePivot.add(tailBoomMesh);
    tailBoomGeo.dispose();

    for (const sgn of [-1, 1]) {
        mountSurfaceDecal(`boom_livery_${sgn > 0 ? 'l' : 'r'}`, tailBoomMesh, decalSideMat, [0.96 * S, 0.30 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005, offsetUV: [0.16 * S, 0.02 * S], conformToSurface: 'auto'
        });
    }

    const dorsalSpineGeo = makeLoftSurface(
        [[0, L.roofY - 0.12 * S, L.tailStartZ + 0.10 * S], [0, L.roofY - 0.26 * S, L.tailTipZ + 0.08 * S]],
        [
            { t: 0.0, profile: 'd_trim', scaleX: 0.14 * S, scaleY: 0.18 * S },
            { t: 1.0, profile: 'd_trim', scaleX: 0.09 * S, scaleY: 0.10 * S }
        ],
        { tubularSeg: 8, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] }
    );
    fuselagePivot.add(makeMesh('tail_driveshaft_spine', dorsalSpineGeo, matSecondary));
    dorsalSpineGeo.dispose();

    const vFinGeo = makeLoftSurface(
        [[0, L.roofY - 0.34 * S, L.tailTipZ + 0.24 * S], [0, L.roofY + 0.56 * S, L.tailTipZ - 0.24 * S]],
        [
            { t: 0.0, profile: 'airfoil', thickness: 0.16 * S, chord: 0.68 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.11 * S, chord: 0.42 * S }
        ],
        { tubularSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    );
    fuselagePivot.add(makeMesh('tail_vertical_fin', vFinGeo, matHull));
    vFinGeo.dispose();

    const hStabZ = L.tailTipZ + 0.36 * S;
    const hStabY = L.roofY - 0.34 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stabGeo = makeLoftSurface(
            [[sgn * 0.10 * S, hStabY, hStabZ], [sgn * 0.72 * S, hStabY - 0.02 * S, hStabZ - 0.08 * S]],
            [
                { t: 0.0, profile: 'airfoil', thickness: 0.065 * S, chord: 0.36 * S },
                { t: 1.0, profile: 'airfoil', thickness: 0.045 * S, chord: 0.26 * S }
            ],
            { tubularSeg: 6, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
        );
        fuselagePivot.add(makeMesh(`tail_stabilator_${tag}`, stabGeo, matSecondary));
        stabGeo.dispose();

        const endplate = makeMesh(`tail_endplate_${tag}`, makeRoundedBox(0.036 * S, 0.24 * S, 0.28 * S, 0.008 * S, 1, 2.5), matStripe);
        endplate.position.set(sgn * 0.72 * S, hStabY, hStabZ - 0.08 * S);
        fuselagePivot.add(endplate);
    }

    const tailBeacon = makeMesh('tail_anti_collision_beacon', makeRoundedBox(0.08 * S, 0.09 * S, 0.12 * S, 0.02 * S, 1, 2.5), matNavRed, false);
    tailBeacon.position.set(0, L.roofY + 0.59 * S, L.tailTipZ - 0.22 * S);
    fuselagePivot.add(tailBeacon);

    const tailGuard = makeStrutBetween('tail_bumper_skid', [0, L.roofY - 0.42 * S, L.tailTipZ + 0.18 * S], [0, L.roofY - 0.78 * S, L.tailTipZ - 0.02 * S], 0.024 * S, matTrim, { embed: 0.02 * S, parent: fuselagePivot });
    void tailGuard;

    const tailGearbox = makeMesh('tail_rotor_gearbox', makeRoundedBox(0.22 * S, 0.20 * S, 0.22 * S, 0.04 * S, 1, 2.5), matMetal);
    tailGearbox.position.set(0.10 * S, L.tailRotorY, L.tailRotorZ);
    fuselagePivot.add(tailGearbox);

    const rotorTailPivot = markNamedPart(mountPivotAtLocal('rotor_tail_pivot', fuselagePivot, [L.tailRotorX, L.tailRotorY, L.tailRotorZ], {
        role: 'rotor_spin', axes: ['x'], limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 960, spinAxis: 'x' }
    }));
    const tailHub = makeMesh('tail_rotor_hub', makeRoundedBox(0.09 * S, 0.13 * S, 0.13 * S, 0.03 * S, 1, 2.5), matMetal);
    rotorTailPivot.add(tailHub);
    for (let i = 0; i < 4; i++) {
        const tbWrap = makeGroup(`tail_blade_arm_${i}`);
        tbWrap.rotation.x = i * Math.PI * 0.5 + 0.35;
        const tb = makeMesh(`tail_blade_${i}`, makeRoundedBox(0.022 * S, L.rTailRotor, 0.085 * S, 0.006 * S, 1, 2.5), matBlade);
        tb.position.set(0.02 * S, L.rTailRotor * 0.5, 0);
        const tbTip = makeMesh(`tail_blade_tip_${i}`, makeRoundedBox(0.026 * S, 0.08 * S, 0.09 * S, 0.005 * S, 1, 2.5), matStripe);
        tbTip.position.set(0.02 * S, L.rTailRotor - 0.04 * S, 0);
        tbWrap.add(tb, tbTip);
        rotorTailPivot.add(tbWrap);
    }

    const skidFrontZ = L.skidCenterZ + L.skidLen * 0.5;
    const skidRearZ = L.skidCenterZ - L.skidLen * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const skidX = sgn * L.skidHalfW;
        const skidPts = [
            [skidX, L.rSkidTube, skidRearZ],
            [skidX, L.rSkidTube, skidFrontZ - 0.28 * S],
            [skidX, L.rSkidTube + 0.16 * S, skidFrontZ + 0.06 * S]
        ];
        const skidGeo = makeTaperedTube(skidPts, L.rSkidTube, 14, 10, { capEnds: true });
        fuselagePivot.add(makeMesh(`landing_skid_${tag}`, skidGeo, matTrim));
        skidGeo.dispose();

        const stepPad = makeMesh(`skid_step_pad_${tag}`, makeRoundedBox(0.16 * S, 0.036 * S, 0.78 * S, 0.008 * S, 1, 2.5), matRubber);
        stepPad.position.set(skidX, L.rSkidTube * 2.0 + 0.01 * S, cargoCenterZ);
        fuselagePivot.add(stepPad);

        for (const [sIdx, zOff] of [[0, L.skidCenterZ + 0.68 * S], [1, L.skidCenterZ - 0.72 * S]]) {
            makeStrutBetween(
                `skid_strut_${tag}_${sIdx}`,
                [skidX, L.rSkidTube + 0.01 * S, zOff],
                [sgn * (L.cabinHalfW * 0.62), L.bellyY + 0.08 * S, zOff],
                0.040 * S, matMetal, { embed: 0.025 * S, parent: fuselagePivot }
            );
        }
    }

    const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', fuselagePivot, [0, L.turretY, L.turretZ], {
        role: 'turret_yaw', axes: ['y'], limitsDeg: { y: [-110, 110] }
    }));
    const turretBase = makeMesh('chin_turret_housing', makeRoundedBox(0.32 * S, 0.18 * S, 0.32 * S, 0.05 * S, 2, 2.4), matTrim);
    turretBase.position.set(0, -0.06 * S, 0);
    const flirBall = makeMesh('chin_flir_sensor', makeRoundedBox(0.14 * S, 0.13 * S, 0.14 * S, 0.04 * S, 1, 2.4), matMetal);
    flirBall.position.set(-0.14 * S, -0.10 * S, 0.08 * S);
    const flirLens = makeMesh('chin_flir_lens', makeRoundedBox(0.07 * S, 0.07 * S, 0.03 * S, 0.02 * S, 1, 2.5), matLight, false);
    flirLens.position.set(-0.14 * S, -0.10 * S, 0.15 * S);
    turretPivot.add(turretBase, flirBall, flirLens);

    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretPivot, [0.06 * S, -0.13 * S, 0.08 * S], {
        role: 'barrel_pitch', axes: ['x'], limitsDeg: { x: [-15, 42] }
    }));
    const gunReceiver = makeMesh('chin_gun_receiver', makeRoundedBox(0.16 * S, 0.13 * S, 0.28 * S, 0.02 * S, 1, 2.5), matTrim);
    gunReceiver.position.set(0, 0, 0.10 * S);
    barrelPitchPivot.add(gunReceiver);

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0, 0.22 * S], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-0.08 * S, 0] }
    }));
    const barrelGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.44 * S], [0.030 * S, 0.44 * S], [0.030 * S, 0.49 * S], [0, 0.49 * S]], 8);
    barrelGeo.rotateX(Math.PI * 0.5);
    for (const bx of [-0.034 * S, 0.034 * S]) {
        const brl = makeMesh(`chin_barrel_${bx > 0 ? 'l' : 'r'}`, barrelGeo, matMetal);
        brl.position.set(bx, 0, 0);
        recoilPivot.add(brl);
    }
    barrelGeo.dispose();

    const hoistBoom = makeMesh('rescue_hoist_boom_l', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.12 * S, 0.22 * S, 0.02 * S, 1, 2.5)), matStripe);
    hoistBoom.position.set(L.cabinHalfW + 0.14 * S, L.roofY - 0.10 * S, cargoCenterZ + 0.16 * S);
    const hoistDrumGeo = makeLatheProfile([[0, -0.10 * S], [0.095 * S, -0.10 * S], [0.095 * S, 0.10 * S], [0, 0.10 * S]], 10);
    hoistDrumGeo.rotateX(Math.PI * 0.5);
    const hoistDrum = makeMesh('rescue_hoist_drum_l', hoistDrumGeo, matMetal);
    hoistDrum.position.set(L.cabinHalfW + 0.24 * S, L.roofY - 0.16 * S, cargoCenterZ + 0.16 * S);
    hoistDrumGeo.dispose();
    fuselagePivot.add(hoistBoom, hoistDrum);

    const whipBase = makeMesh('comms_antenna_base_r', makeRoundedBox(0.08 * S, 0.07 * S, 0.16 * S, 0.015 * S, 1, 2.5), matTrim);
    whipBase.position.set(-0.24 * S, L.roofY - 0.18 * S, L.tailStartZ - 0.64 * S);
    fuselagePivot.add(whipBase);
    makeStrutBetween('comms_whip_antenna_r', [-0.24 * S, L.roofY - 0.16 * S, L.tailStartZ - 0.64 * S], [-0.40 * S, L.roofY + 0.34 * S, L.tailStartZ - 0.96 * S], [0.014 * S, 0.006 * S], matMetal, { embed: 0.02 * S, parent: fuselagePivot });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const spotBezel = makeMesh(`landing_light_bezel_${tag}`, makeRoundedBox(0.14 * S, 0.11 * S, 0.10 * S, 0.02 * S, 1, 2.5), matTrim);
        spotBezel.position.set(sgn * 0.44 * S, L.bellyY + 0.26 * S, L.noseZ - 0.24 * S);
        const spotLens = makeMesh(`landing_light_lens_${tag}`, makeRoundedBox(0.09 * S, 0.07 * S, 0.03 * S, 0.015 * S, 1, 2.5), matLight, false);
        spotLens.position.set(sgn * 0.44 * S, L.bellyY + 0.26 * S, L.noseZ - 0.19 * S);
        fuselagePivot.add(spotBezel, spotLens);
    }

    if (hasSidePods) {
        const podGeo = makeLatheProfile([
            [0, -0.58 * S], [L.rPod * 0.68, -0.58 * S], [L.rPod, -0.44 * S],
            [L.rPod, 0.44 * S], [L.rPod * 0.82, 0.56 * S], [0, 0.56 * S]
        ], 12);
        podGeo.rotateX(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const wingGeo = makeLoftSurface(
                [[sgn * (L.cabinHalfW - 0.08 * S), L.beltlineY + 0.32 * S, cargoCenterZ - 0.10 * S], [sgn * (L.cabinHalfW + 0.88 * S), L.beltlineY + 0.22 * S, cargoCenterZ - 0.24 * S]],
                [
                    { t: 0.0, profile: 'airfoil', thickness: 0.12 * S, chord: 0.64 * S },
                    { t: 1.0, profile: 'airfoil', thickness: 0.08 * S, chord: 0.42 * S }
                ],
                { tubularSeg: 6, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
            );
            fuselagePivot.add(makeMesh(`stub_wing_${tag}`, wingGeo, matHull));
            wingGeo.dispose();

            const pylon = makeMesh(`pod_pylon_${tag}`, makeRoundedBox(0.10 * S, 0.20 * S, 0.38 * S, 0.014 * S, 1, 2.5), matTrim);
            pylon.position.set(sgn * (L.cabinHalfW + 0.62 * S), L.beltlineY + 0.14 * S, cargoCenterZ - 0.18 * S);
            const pod = makeMesh(`rocket_supply_pod_${tag}`, podGeo, matSecondary);
            pod.position.set(sgn * (L.cabinHalfW + 0.62 * S), L.beltlineY - 0.08 * S, cargoCenterZ - 0.18 * S);
            const podStripe = makeMesh(`pod_stripe_${tag}`, makeRoundedBox(L.rPod * 2.08, 0.06 * S, 0.14 * S, 0.01 * S, 1, 2.5), matStripe);
            podStripe.position.set(sgn * (L.cabinHalfW + 0.62 * S), L.beltlineY - 0.08 * S, cargoCenterZ + 0.12 * S);
            const navLight = makeMesh(`wingtip_nav_${tag}`, makeRoundedBox(0.06 * S, 0.06 * S, 0.12 * S, 0.015 * S, 1, 2.5), sgn > 0 ? matNavRed : matNavGreen, false);
            navLight.position.set(sgn * (L.cabinHalfW + 0.90 * S), L.beltlineY + 0.22 * S, cargoCenterZ - 0.24 * S);
            fuselagePivot.add(pylon, pod, podStripe, navLight);
        }
        podGeo.dispose();
    } else {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const navLight = makeMesh(`hull_nav_${tag}`, makeRoundedBox(0.055 * S, 0.06 * S, 0.12 * S, 0.015 * S, 1, 2.5), sgn > 0 ? matNavRed : matNavGreen, false);
            navLight.position.set(sgn * (L.cabinHalfW + 0.02 * S), L.roofY - 0.16 * S, L.cargoRearZ);
            fuselagePivot.add(navLight);
        }
    }

    addSocket('driver_seat', fuselagePivot, [0.32 * S, L.bellyY + 0.42 * S, L.cockpitRearZ + 0.32 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', recoilPivot, [0, 0, 0.50 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    for (let i = 0; i < 4; i++) {
        const sgn = i % 2 === 0 ? 1 : -1;
        const zSlot = cargoCenterZ + (i < 2 ? 0.26 * S : -0.26 * S);
        addSocket(`passenger_seat_${i + 1}`, fuselagePivot, [sgn * 0.48 * S, L.bellyY + 0.36 * S, zSlot], [0, sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5, 0], { accepts: ['character_rider'] });
    }
    addSocket('thruster_fx_1', fuselagePivot, [0.56 * S, L.roofY + 0.14 * S, -0.18 * lenRatio * S - 1.12 * lenRatio * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', fuselagePivot, [-0.56 * S, L.roofY + 0.14 * S, -0.18 * lenRatio * S - 1.12 * lenRatio * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addCollider({
        name: 'col_chopper_fuselage', type: 'box', parentNode: fuselagePivot,
        center: [0, (L.roofY + 0.24 * S) * 0.5, 0.32 * lenRatio * S],
        halfExtents: [L.skidHalfW + 0.08 * S, (L.roofY + 0.24 * S) * 0.5, 1.72 * lenRatio * S],
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_chopper_tail_boom', type: 'box', parentNode: fuselagePivot,
        center: [0, L.roofY - 0.16 * S, (L.tailStartZ + L.tailTipZ) * 0.5],
        halfExtents: [0.42 * S, 0.52 * S, Math.abs(L.tailTipZ - L.tailStartZ) * 0.52],
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_chopper_main_rotor', type: 'box', parentNode: rotorMainPivot,
        center: [0, 0.04 * S, 0],
        halfExtents: [L.rMainRotor, 0.14 * S, L.rMainRotor],
        layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wingSpan: Number(L.rotorDiameter.toFixed(4)),
            wheelRadius: Number(L.rSkidTube.toFixed(4)),
            rotorRadius: Number(L.rMainRotor.toFixed(4))
        }
    });
}