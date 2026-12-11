// Asset: farm_trailer | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Agricultural tipping farm trailer with articulated hydraulic bed, drop tailgate, tandem/single axle & optional wood grain racks.
export const meta = {
    id: 'farm_trailer',
    name: 'Agricultural Tipping Farm Trailer',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['towable_trailer', 'tipping_bed', 'openable_tailgate'],
    sceneTags: ['vehicle', 'trailer', 'farm', 'agricultural', 'cargo', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'harvest_green', options: ['harvest_green', 'barn_crimson', 'galvanized_steel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        axleCount: { type: 'select', group: 'structure', default: 'tandem', options: ['tandem', 'single'] },
        hasSideRacks: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Harvest Tandem', values: { colorway: 'harvest_green', accentColor: '', axleCount: 'tandem', hasSideRacks: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Single Utility', values: { colorway: 'galvanized_steel', accentColor: '', axleCount: 'single', hasSideRacks: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Crimson Tipping', values: { colorway: 'barn_crimson', accentColor: '', axleCount: 'tandem', hasSideRacks: true, openAmount: 0.8, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Flatbed Haul', values: { colorway: 'harvest_green', accentColor: '#FF9E2C', axleCount: 'tandem', hasSideRacks: false, openAmount: 0.2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Single Grain Dump', values: { colorway: 'barn_crimson', accentColor: '#FFBE0B', axleCount: 'single', hasSideRacks: true, openAmount: 0.6, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['farm_tractor', 'hay_bale_stack', 'wooden_barn', 'country_dirt_road'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        buildVehicleWheel, buildTelescopingPiston,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['harvest_green', 'barn_crimson', 'galvanized_steel'], 'harvest_green');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const axleCount = pick(options.axleCount, ['tandem', 'single'], 'tandem');
    const hasSideRacks = options.hasSideRacks !== undefined ? Boolean(options.hasSideRacks) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, axleCount, hasSideRacks, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        harvest_green: { body: '#2E7D47', chassis: '#2B313A', rim: '#F2C14E', caliper: '#D4A24C', wood: '#A47141', light: '#FF9E2C', badge: '#F2C14E' },
        barn_crimson: { body: '#B8343E', chassis: '#252A32', rim: '#EEF5FB', caliper: '#E63946', wood: '#9C6B3F', light: '#FFBE0B', badge: '#FFF6E5' },
        galvanized_steel: { body: '#9AA6B4', chassis: '#343B46', rim: '#C4CDD8', caliper: '#FF9E2C', wood: '#8B5E34', light: '#FF9E2C', badge: '#2E333B' }
    };
    const pal = PALETTES[colorway] || PALETTES.harvest_green;
    const amberHex = resolveHex(accentColor, pal.light);
    const isTandem = axleCount === 'tandem';

    const L = strictLayout({
        S,
        rWheel: 0.42 * S,
        tireW: 0.34 * S,
        trackHalfW: 0.86 * S,
        frontAxleZ: 0.16 * S,
        rearAxleZ: -0.92 * S,
        singleAxleZ: -0.38 * S,
        frameY: 0.74 * S,
        frameH: 0.14 * S,
        frameRailW: 0.085 * S,
        frameHalfW: 0.54 * S,
        frameFrontZ: 1.18 * S,
        frameRearZ: -1.86 * S,
        drawbarTipZ: 2.38 * S,
        drawbarTipY: 0.58 * S,
        bedW: 1.96 * S,
        bedL: 3.16 * S,
        bedCenterZ: -0.34 * S,
        bedFrontZ: 1.24 * S,
        bedRearZ: -1.92 * S,
        bedBaseY: 0.96 * S,
        bedHingeY: 0.90 * S,
        bedHingeZ: -1.80 * S,
        floorThick: 0.08 * S,
        wallH: 0.62 * S,
        wallThick: 0.065 * S,
        rackH: 0.46 * S,
        pistonBaseZ: -0.05 * S,
        pistonTopZ: 0.62 * S,
        rHitch: 0.068 * S,
        rJockey: 0.11 * S
    });

    const bedLocalCenterZ = L.bedCenterZ - L.bedHingeZ;
    const bedLocalFrontZ = L.bedFrontZ - L.bedHingeZ;
    const bedLocalRearZ = L.bedRearZ - L.bedHingeZ;
    const bedLocalFloorY = L.bedBaseY - L.bedHingeY;
    const bedHalfW = L.bedW * 0.5;
    const sm = roleProfile.smoothness || 2.35;

    const matBody = makeMat('mat_trailer_body', 'primary_surface', {
        color: pal.body, roughness: 0.30, metalness: 0.16, hdrClearcoat: 0.62, weathering: 'subtle'
    });
    const matChassis = makeMat('mat_trailer_chassis', 'secondary_trim', {
        color: pal.chassis, roughness: 0.56, metalness: 0.28, hdrMetalness: 0.64, microKind: 'panel_lines'
    });
    const matWood = makeMat('mat_trailer_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matHay = makeMat('mat_trailer_hay', 'cloth_accent', {
        color: '#D9AE5B', roughness: 0.86, metalness: 0.0, microKind: 'woven_basket'
    });
    const matTwine = makeMat('mat_trailer_twine', 'cloth_accent', {
        color: '#6E4726', roughness: 0.80, metalness: 0.02, microKind: 'cloth'
    });
    const matTire = makeMat('mat_trailer_tire', 'secondary_trim', {
        color: '#1F232A', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_trailer_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.26, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_trailer_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_trailer_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.28, metalness: 0.22, aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_trailer_chrome', 'metal_hardware', {
        color: '#D0DAE4', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92
    });
    const matTailLight = makeMat('mat_trailer_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.5 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.5, nightUseAccent: false
    });
    const matAmberLight = makeMat('mat_trailer_amber', 'emissive_core', {
        color: amberHex, roughness: 0.14, metalness: 0.05,
        emissive: amberHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: amberHex, dayEmissiveIntensity: 0.25,
        nightEmissive: amberHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matSideLivery = makeCanvasDecal('mat_trailer_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(24, 28, 34, 0.82)';
        ctx.fillRect(18, 22, w - 36, h - 44);
        ctx.strokeStyle = pal.badge;
        ctx.lineWidth = 7;
        ctx.strokeRect(24, 28, w - 48, h - 56);
        ctx.fillStyle = pal.badge;
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('AGRI-HAUL 450', w * 0.5, h * 0.44, w - 76);
        ctx.fillStyle = '#E8EEF4';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('HEAVY DUTY TIPPING TRAILER', w * 0.5, h * 0.72, w - 76);
    }, { width: 512, height: 192, roughness: 0.42, metalness: 0.08, transparent: true });

    const matSmvSign = makeCanvasDecal('mat_trailer_smv', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 16);
        ctx.lineTo(w - 18, h - 22);
        ctx.lineTo(18, h - 22);
        ctx.closePath();
        ctx.fillStyle = '#D92632';
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 52);
        ctx.lineTo(w - 50, h - 46);
        ctx.lineTo(50, h - 46);
        ctx.closePath();
        ctx.fillStyle = '#FF7A1A';
        ctx.fill();
    }, { width: 256, height: 256, roughness: 0.36, metalness: 0.05, transparent: true });

    const matPlate = makeCanvasDecal('mat_trailer_plate', (ctx, w, h) => {
        ctx.fillStyle = '#F2F5F8';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#252A32';
        ctx.lineWidth = 8;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#1E242B';
        ctx.font = 'bold 42px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FM-450T', w * 0.5, h * 0.52, w - 28);
    }, { width: 256, height: 96, roughness: 0.40, metalness: 0.08, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.harvest_green;
        const ax = rHex(applied.accentColor, p.light);
        if (matByName.mat_trailer_body) matByName.mat_trailer_body.color.set(p.body);
        if (matByName.mat_trailer_chassis) matByName.mat_trailer_chassis.color.set(p.chassis);
        if (matByName.mat_trailer_rim) matByName.mat_trailer_rim.color.set(p.rim);
        if (matByName.mat_trailer_caliper) matByName.mat_trailer_caliper.color.set(p.caliper);
        if (matByName.mat_trailer_wood) matByName.mat_trailer_wood.color.set(p.wood);
        if (matByName.mat_trailer_amber) {
            matByName.mat_trailer_amber.color.set(ax);
            setDayEmissive(matByName.mat_trailer_amber, ax, 0.25);
            setNightEmissive(matByName.mat_trailer_amber, ax, 1.45);
        }
    });

    // ---- 1. Single-Root Chassis & Ladder Frame ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-6, 6], z: [-6, 6] }
    }));

    const frameLen = L.frameFrontZ - L.frameRearZ;
    const frameMidZ = (L.frameFrontZ + L.frameRearZ) * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rail = makeMesh(`frame_rail_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.frameRailW, L.frameH, frameLen, 0.014 * S, 2, sm)), matChassis);
        rail.position.set(sgn * L.frameHalfW, L.frameY, frameMidZ);
        chassisPivot.add(rail);
    }

    for (const [i, zc] of [1.08 * S, 0.34 * S, -0.44 * S, -1.24 * S, -1.80 * S].entries()) {
        const cross = makeMesh(`frame_crossmember_${i + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(L.frameHalfW * 2 - L.frameRailW * 0.4, L.frameH * 0.84, 0.095 * S, 0.012 * S, 2, sm)), matChassis);
        cross.position.set(0, L.frameY, zc);
        chassisPivot.add(cross);
    }

    // Rear tipping hinge clevis ears on chassis
    for (const sgn of [-1, 1]) {
        const ear = makeMesh(`bed_hinge_ear_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.14 * S, 0.14 * S, 0.014 * S, 2, sm)), matChassis);
        ear.position.set(sgn * L.frameHalfW, L.bedHingeY - 0.04 * S, L.bedHingeZ);
        chassisPivot.add(ear);
    }
    makeStrutBetween('bed_hinge_pin', [-L.frameHalfW - 0.06 * S, L.bedHingeY, L.bedHingeZ], [L.frameHalfW + 0.06 * S, L.bedHingeY, L.bedHingeZ], 0.024 * S, matChrome, { parent: chassisPivot });

    // A-Frame Drawbar / Towbar & Forged Hitch Clevis
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`drawbar_beam_${tag}`, [sgn * L.frameHalfW, L.frameY, L.frameFrontZ - 0.06 * S], [sgn * 0.055 * S, L.drawbarTipY, L.drawbarTipZ - 0.14 * S], [0.058 * S, 0.048 * S], matChassis, { embed: 0.03 * S, parent: chassisPivot });
    }
    const hitchHead = makeMesh('tow_hitch_head', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.11 * S, 0.24 * S, 0.016 * S, 2, sm)), matChassis);
    hitchHead.position.set(0, L.drawbarTipY, L.drawbarTipZ - 0.12 * S);
    chassisPivot.add(hitchHead);

    const hitchRingGeo = new THREE.TorusGeometry(L.rHitch, 0.022 * S, 8, 16);
    hitchRingGeo.rotateX(Math.PI * 0.5);
    const hitchRing = markNamedPart(makeMesh('tow_hitch_ring', hitchRingGeo, matChrome));
    hitchRing.position.set(0, L.drawbarTipY, L.drawbarTipZ + 0.04 * S);
    chassisPivot.add(hitchRing);
    hitchRingGeo.dispose();

    // Crank-Down Jockey Support Leg & Wheel (slightly offset on +X side of tongue)
    const jockeyPost = makeMesh('jockey_stand_tube', makeRoundedBox(0.08 * S, 0.44 * S, 0.08 * S, 0.014 * S, 2, sm), matChassis);
    jockeyPost.position.set(0.12 * S, L.drawbarTipY - 0.14 * S, L.drawbarTipZ - 0.48 * S);
    const jockeyFoot = makeMesh('jockey_stand_pad', makeRoundedBox(0.16 * S, 0.035 * S, 0.18 * S, 0.008 * S, 2, sm), matChrome);
    jockeyFoot.position.set(0.12 * S, L.drawbarTipY - 0.36 * S, L.drawbarTipZ - 0.48 * S);
    const jockeyCrank = makeMesh('jockey_crank_handle', makeRoundedBox(0.14 * S, 0.032 * S, 0.032 * S, 0.008 * S, 2, sm), matChrome);
    jockeyCrank.position.set(0.18 * S, L.drawbarTipY + 0.10 * S, L.drawbarTipZ - 0.48 * S);
    chassisPivot.add(jockeyPost, jockeyFoot, jockeyCrank);

    // Asymmetric Chassis Equipment: Left Side Toolbox (+X) & Right Side Hydraulic Tank (-X)
    const toolBox = makeMesh('chassis_toolbox_l', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.24 * S, 0.44 * S, 0.018 * S, 2, sm)), matChassis);
    toolBox.position.set(L.frameHalfW + 0.16 * S, L.frameY - 0.06 * S, 0.84 * S);
    const toolLatch = makeMesh('chassis_toolbox_latch', makeRoundedBox(0.03 * S, 0.07 * S, 0.09 * S, 0.006 * S, 2, sm), matChrome);
    toolLatch.position.set(L.frameHalfW + 0.305 * S, L.frameY - 0.02 * S, 0.84 * S);
    chassisPivot.add(toolBox, toolLatch);

    const tankGeo = makeLatheProfile([
        [0, -0.22 * S], [0.105 * S, -0.22 * S], [0.115 * S, -0.18 * S],
        [0.115 * S, 0.18 * S], [0.105 * S, 0.22 * S], [0, 0.22 * S]
    ], 12);
    tankGeo.rotateX(Math.PI * 0.5);
    const hydTank = makeMesh('hydraulic_reservoir_r', tankGeo, matChrome);
    hydTank.position.set(-(L.frameHalfW + 0.14 * S), L.frameY - 0.04 * S, 0.84 * S);
    chassisPivot.add(hydTank);
    tankGeo.dispose();

    // Rear Underrun Bumper, Recessed Taillight Clusters & License Plate
    const rearBumper = markNamedPart(makeMesh('rear_bumper_bar', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 0.94, 0.15 * S, 0.12 * S, 0.016 * S, 2, sm)), matChassis));
    rearBumper.position.set(0, L.frameY - 0.12 * S, L.frameRearZ - 0.06 * S);
    chassisPivot.add(rearBumper);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`bumper_stay_${tag}`, [sgn * L.frameHalfW, L.frameY, L.frameRearZ + 0.04 * S], [sgn * L.frameHalfW, L.frameY - 0.12 * S, L.frameRearZ - 0.04 * S], 0.036 * S, matChassis, { parent: chassisPivot });
        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.32 * S, 0.12 * S, 0.06 * S, 0.018 * S, 0.028 * S, 0.006 * S), matChassis);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.68 * S, L.frameY - 0.12 * S, L.frameRearZ - 0.11 * S);
        const redLens = makeMesh(`taillight_red_${tag}`, makeRoundedBox(0.13 * S, 0.068 * S, 0.022 * S, 0.006 * S, 1, 2.6), matTailLight, false);
        redLens.position.set(sgn * 0.62 * S, L.frameY - 0.12 * S, L.frameRearZ - 0.135 * S);
        const ambLens = makeMesh(`taillight_amber_${tag}`, makeRoundedBox(0.095 * S, 0.068 * S, 0.022 * S, 0.006 * S, 1, 2.6), matAmberLight, false);
        ambLens.position.set(sgn * 0.76 * S, L.frameY - 0.12 * S, L.frameRearZ - 0.135 * S);
        chassisPivot.add(tlBezel, redLens, ambLens);
    }
    mountSurfaceDecal('rear_license_plate', rearBumper, matPlate, [0.34 * S, 0.12 * S], { face: '-z', surfaceOffset: 0.005 * S });

    // ---- 2. Axles, Leaf Springs, Mudguards & Agricultural Wheels ----
    const axleList = isTandem
        ? [['f', L.frontAxleZ], ['r', L.rearAxleZ]]
        : [['f', L.singleAxleZ]];

    const mudguardLen = isTandem ? (L.frontAxleZ - L.rearAxleZ + L.rWheel * 2.25) : (L.rWheel * 2.25);
    const mudguardMidZ = isTandem ? (L.frontAxleZ + L.rearAxleZ) * 0.5 : L.singleAxleZ;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const fenderTop = makeMesh(`mudguard_top_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(L.tireW + 0.06 * S, 0.036 * S, mudguardLen, 0.010 * S, 2, sm)), matChassis);
        fenderTop.position.set(sgn * L.trackHalfW, L.rWheel * 2 + 0.065 * S, mudguardMidZ);
        chassisPivot.add(fenderTop);
        makeStrutBetween(`mudguard_stay_f_${side}`, [sgn * L.frameHalfW, L.frameY, mudguardMidZ + mudguardLen * 0.34], [sgn * L.trackHalfW, L.rWheel * 2 + 0.055 * S, mudguardMidZ + mudguardLen * 0.34], 0.022 * S, matChassis, { parent: chassisPivot });
        makeStrutBetween(`mudguard_stay_r_${side}`, [sgn * L.frameHalfW, L.frameY, mudguardMidZ - mudguardLen * 0.34], [sgn * L.trackHalfW, L.rWheel * 2 + 0.055 * S, mudguardMidZ - mudguardLen * 0.34], 0.022 * S, matChassis, { parent: chassisPivot });
    }

    for (const [axleTag, zPos] of axleList) {
        makeStrutBetween(`axle_beam_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.052 * S, matChassis, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const springPack = makeMesh(`leaf_spring_${axleTag}${side}`, makeRoundedBox(0.08 * S, 0.075 * S, 0.62 * S, 0.012 * S, 2, sm), matChassis);
            springPack.position.set(sgn * L.frameHalfW, (L.frameY + L.rWheel) * 0.5, zPos);
            chassisPivot.add(springPack);
            makeStrutBetween(`spring_shackle_${axleTag}${side}`, [sgn * L.frameHalfW, L.rWheel, zPos], [sgn * L.frameHalfW, L.frameY - 0.05 * S, zPos], 0.036 * S, matChrome, { parent: chassisPivot });

            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }));
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, {
                scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 6
            }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }

    // ---- 3. Articulated Hydraulic Tipping Bed & Coupled Piston ----
    const tipRad = openAmount * 0.56;
    const bedTiltPivot = markNamedPart(mountPivotAtLocal('bed_tilt_pivot', chassisPivot, [0, L.bedHingeY, L.bedHingeZ], {
        role: 'bed_tip', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-38, 0] }, defaultOpenRatio: openAmount
    }));
    const bedTiltOffset = makeOffsetGroup(bedTiltPivot, 'bed_tilt_offset', { rot: [-tipRad, 0, 0] });

    const pistonLocalB = [0, bedLocalFloorY - 0.02 * S, L.pistonTopZ - L.bedHingeZ];
    buildTelescopingPiston(
        'tip_hydraulic_ram',
        chassisPivot, [0, L.frameY - 0.04 * S, L.pistonBaseZ],
        bedTiltOffset, pistonLocalB,
        [0.052 * S, 0.032 * S],
        { cylinder: matChassis, rod: matChrome },
        { embed: 0.02 * S, maxStrokeRatio: 2.6 }
    );

    // Bed Floor Deck & Corrugated Anti-Slip Ribs
    const bedFloor = markNamedPart(makeMesh('bed_floor_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW, L.floorThick, L.bedL, 0.016 * S, 2, sm)), matChassis));
    bedFloor.position.set(0, bedLocalFloorY, bedLocalCenterZ);
    bedTiltOffset.add(bedFloor);

    for (const [i, rx] of [-0.66 * S, -0.22 * S, 0.22 * S, 0.66 * S].entries()) {
        const rib = makeMesh(`bed_floor_rib_${i + 1}`, makeRoundedBox(0.055 * S, 0.024 * S, L.bedL - 0.14 * S, 0.006 * S, 2, sm), matChassis);
        rib.position.set(rx, bedLocalFloorY + L.floorThick * 0.5 + 0.006 * S, bedLocalCenterZ);
        bedTiltOffset.add(rib);
    }

    // Left & Right Steel Side Walls + Stiffening Stakes + Side Livery Decals
    const wallCenterY = bedLocalFloorY + L.floorThick * 0.5 + L.wallH * 0.5;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const sideWall = markNamedPart(makeMesh(`bed_side_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(L.wallThick, L.wallH, L.bedL - 0.06 * S, 0.014 * S, 2, sm)), matBody));
        sideWall.position.set(sgn * (bedHalfW - L.wallThick * 0.5), wallCenterY, bedLocalCenterZ);
        bedTiltOffset.add(sideWall);

        const topLip = makeMesh(`bed_top_rail_${side}`, makeRoundedBox(L.wallThick + 0.028 * S, 0.048 * S, L.bedL, 0.010 * S, 2, sm), matChassis);
        topLip.position.set(sgn * (bedHalfW - L.wallThick * 0.5), bedLocalFloorY + L.floorThick * 0.5 + L.wallH + 0.018 * S, bedLocalCenterZ);
        bedTiltOffset.add(topLip);

        for (const [si, sz] of [bedLocalFrontZ - 0.12 * S, bedLocalCenterZ + 0.66 * S, bedLocalCenterZ - 0.66 * S, bedLocalRearZ + 0.12 * S].entries()) {
            const stake = makeMesh(`bed_stake_${side}_${si + 1}`, makeRoundedBox(0.046 * S, L.wallH + 0.04 * S, 0.068 * S, 0.008 * S, 2, sm), matChassis);
            stake.position.set(sgn * (bedHalfW + 0.012 * S), wallCenterY, sz);
            bedTiltOffset.add(stake);
        }

        mountSurfaceDecal(`side_livery_${side}`, sideWall, matSideLivery, [1.14 * S, 0.42 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005 * S
        });
    }

    // Front Headboard + Upper Sight Grille + Asymmetric Left Access Ladder (+X)
    const frontWall = markNamedPart(makeMesh('bed_front_headboard', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - L.wallThick * 0.6, L.wallH + 0.18 * S, L.wallThick, 0.014 * S, 2, sm)), matBody));
    frontWall.position.set(0, wallCenterY + 0.09 * S, bedLocalFrontZ - L.wallThick * 0.5);
    bedTiltOffset.add(frontWall);

    const sightFrame = makeMesh('headboard_sight_frame', makeRecessedPanel(L.bedW * 0.58, 0.18 * S, 0.06 * S, 0.024 * S, 0.028 * S, 0.006 * S), matChassis);
    sightFrame.position.set(0, bedLocalFloorY + L.floorThick * 0.5 + L.wallH + 0.08 * S, bedLocalFrontZ - 0.02 * S);
    bedTiltOffset.add(sightFrame);

    for (const lx of [0.46 * S, 0.78 * S]) {
        const rail = makeMesh(`front_ladder_rail_${lx > 0.6 * S ? 'out' : 'in'}`, makeRoundedBox(0.032 * S, L.wallH + 0.22 * S, 0.032 * S, 0.006 * S, 2, sm), matChrome);
        rail.position.set(lx, wallCenterY + 0.02 * S, bedLocalFrontZ + 0.045 * S);
        bedTiltOffset.add(rail);
    }
    for (const [ri, ry] of [0.14 * S, 0.38 * S, 0.62 * S].entries()) {
        const rung = makeMesh(`front_ladder_rung_${ri + 1}`, makeRoundedBox(0.32 * S, 0.028 * S, 0.028 * S, 0.006 * S, 2, sm), matChrome);
        rung.position.set(0.62 * S, bedLocalFloorY + ry, bedLocalFrontZ + 0.055 * S);
        bedTiltOffset.add(rung);
    }

    // Front Amber Clearance Marker Lights
    for (const sgn of [-1, 1]) {
        const marker = makeMesh(`front_marker_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.06 * S, 0.048 * S, 0.04 * S, 0.008 * S, 1, 2.6), matAmberLight, false);
        marker.position.set(sgn * (bedHalfW - 0.05 * S), bedLocalFloorY + 0.08 * S, bedLocalFrontZ + 0.018 * S);
        bedTiltOffset.add(marker);
    }

    // ---- 4. Articulated Drop-Down Rear Tailgate ----
    const tailgateRad = openAmount * 1.15;
    const tailgatePivot = markNamedPart(mountPivotAtLocal('tailgate_pivot', bedTiltOffset, [0, bedLocalFloorY + L.floorThick * 0.5, bedLocalRearZ + 0.04 * S], {
        role: 'tailgate_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-95, 0] }, defaultOpenRatio: openAmount
    }));
    const tailgateOffset = makeOffsetGroup(tailgatePivot, 'tailgate_offset', { rot: [-tailgateRad, 0, 0] });

    const tailgatePanel = markNamedPart(makeMesh('tailgate_panel', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - L.wallThick * 2.1, L.wallH, L.wallThick, 0.014 * S, 2, sm)), matBody));
    tailgatePanel.position.set(0, L.wallH * 0.5, 0);
    tailgateOffset.add(tailgatePanel);

    for (const [ti, tx] of [-0.56 * S, 0, 0.56 * S].entries()) {
        const rib = makeMesh(`tailgate_rib_${ti + 1}`, makeRoundedBox(0.055 * S, L.wallH - 0.04 * S, 0.028 * S, 0.006 * S, 2, sm), matChassis);
        rib.position.set(tx, L.wallH * 0.5, -L.wallThick * 0.5 - 0.010 * S);
        tailgateOffset.add(rib);
    }
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const latch = makeMesh(`tailgate_latch_${tag}`, makeRoundedBox(0.045 * S, 0.14 * S, 0.048 * S, 0.008 * S, 2, sm), matChrome);
        latch.position.set(sgn * (bedHalfW - L.wallThick * 1.15), L.wallH - 0.10 * S, -L.wallThick * 0.45);
        tailgateOffset.add(latch);
    }
    mountSurfaceDecal('tailgate_smv_triangle', tailgatePanel, matSmvSign, [0.34 * S, 0.34 * S], {
        face: '-z', surfaceOffset: 0.005 * S, offsetUV: [0, 0.02 * S]
    });

    // ---- 5. Optional Wooden Grain Side Racks & Stacked Hay Bales ----
    if (hasSideRacks) {
        const rackBaseY = bedLocalFloorY + L.floorThick * 0.5 + L.wallH + 0.04 * S;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            for (const [pi, pyOff] of [0.09 * S, 0.23 * S, 0.37 * S].entries()) {
                const plank = makeMesh(`wood_rack_${side}_${pi + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.105 * S, L.bedL - 0.08 * S, 0.008 * S, 2, sm)), matWood);
                plank.position.set(sgn * (bedHalfW - L.wallThick * 0.5), rackBaseY + pyOff, bedLocalCenterZ);
                bedTiltOffset.add(plank);
            }
            for (const [si, sz] of [bedLocalFrontZ - 0.12 * S, bedLocalCenterZ, bedLocalRearZ + 0.12 * S].entries()) {
                const post = makeMesh(`rack_post_${side}_${si + 1}`, makeRoundedBox(0.056 * S, L.rackH + 0.04 * S, 0.056 * S, 0.008 * S, 2, sm), matChassis);
                post.position.set(sgn * (bedHalfW - L.wallThick * 0.5), rackBaseY + L.rackH * 0.5, sz);
                bedTiltOffset.add(post);
            }
        }
        for (const [pi, pyOff] of [0.16 * S, 0.32 * S].entries()) {
            const fPlank = makeMesh(`wood_rack_front_${pi + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - L.wallThick * 0.8, 0.105 * S, 0.048 * S, 0.008 * S, 2, sm)), matWood);
            fPlank.position.set(0, rackBaseY + pyOff, bedLocalFrontZ - L.wallThick * 0.5);
            bedTiltOffset.add(fPlank);
        }

        // Stacked Golden Hay Bales with Twine Straps
        const baleW = 0.78 * S, baleH = 0.44 * S, baleD = 1.18 * S;
        const baleCoords = [
            [-0.44 * S, bedLocalFloorY + L.floorThick * 0.5 + baleH * 0.5 + 0.01 * S, bedLocalCenterZ + 0.68 * S, 0.02],
            [0.44 * S, bedLocalFloorY + L.floorThick * 0.5 + baleH * 0.5 + 0.01 * S, bedLocalCenterZ + 0.66 * S, -0.025],
            [-0.43 * S, bedLocalFloorY + L.floorThick * 0.5 + baleH * 0.5 + 0.01 * S, bedLocalCenterZ - 0.58 * S, -0.018],
            [0.43 * S, bedLocalFloorY + L.floorThick * 0.5 + baleH * 0.5 + 0.01 * S, bedLocalCenterZ - 0.60 * S, 0.022],
            [0.02 * S, bedLocalFloorY + L.floorThick * 0.5 + baleH * 1.48 + 0.01 * S, bedLocalCenterZ + 0.14 * S, 0.04]
        ];
        for (const [bi, [bx, by, bz, yaw]] of baleCoords.entries()) {
            const bale = makeMesh(`hay_bale_${bi + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(baleW, baleH, baleD, 0.065 * S, 2, 2.2)), matHay);
            bale.position.set(bx, by, bz);
            bale.rotation.y = yaw + (rand() - 0.5) * 0.03;
            bedTiltOffset.add(bale);
            for (const tz of [-0.30 * S, 0.30 * S]) {
                const band = makeMesh(`hay_twine_${bi + 1}_${tz > 0 ? 'f' : 'r'}`, makeRoundedBox(baleW + 0.016 * S, baleH + 0.016 * S, 0.024 * S, 0.008 * S, 1, 2.4), matTwine);
                band.position.set(bx, by, bz + tz);
                band.rotation.y = bale.rotation.y;
                bedTiltOffset.add(band);
            }
        }
    }

    // ---- 6. Sockets & Analytical Colliders ----
    const cargoY = bedLocalFloorY + L.floorThick * 0.5 + 0.02 * S;
    addSocket('cargo_slot_1', bedTiltOffset, [-0.44 * S, cargoY, bedLocalCenterZ + 0.66 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cargo_slot_2', bedTiltOffset, [0.44 * S, cargoY, bedLocalCenterZ + 0.66 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cargo_slot_3', bedTiltOffset, [-0.44 * S, cargoY, bedLocalCenterZ - 0.60 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cargo_slot_4', bedTiltOffset, [0.44 * S, cargoY, bedLocalCenterZ - 0.60 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', bedTiltOffset, [0, bedLocalFloorY + L.floorThick * 0.5 + L.wallH + (hasSideRacks ? L.rackH : 0), bedLocalCenterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(chassisPivot, { name: 'col_trailer_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(bedTiltOffset, { name: 'col_trailer_bed', type: 'box', parentNode: bedTiltOffset, layer: 'vehicle' });

    const effectiveWheelbase = isTandem ? (L.frontAxleZ - L.rearAxleZ) : (L.drawbarTipZ - L.singleAxleZ);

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
            wheelbase: Number(effectiveWheelbase.toFixed(4))
        }
    });
}