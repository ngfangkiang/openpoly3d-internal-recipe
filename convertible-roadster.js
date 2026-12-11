// Asset: convertible_roadster | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | 2-Seat Open Roadster / Soft-Top Convertible

export const meta = {
    id: 'convertible_roadster',
    name: 'Convertible Roadster',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_doors', 'retractable_soft_top'],
    sceneTags: ['vehicle', 'car', 'convertible', 'roadster', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'riviera_crimson', options: ['riviera_crimson', 'coastal_azure', 'champagne_gold', 'midnight_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chassisLength: { type: 'number', group: 'proportion', default: 4.04, min: 3.72, max: 4.36, step: 0.16 },
        topMode: { type: 'select', group: 'structure', default: 'open_roadster', options: ['open_roadster', 'soft_top_up'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Riviera Open Roadster', values: { colorway: 'riviera_crimson', accentColor: '', chassisLength: 4.04, topMode: 'open_roadster', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Sport Spyder', values: { colorway: 'coastal_azure', accentColor: '', chassisLength: 3.72, topMode: 'open_roadster', openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Touring Soft-Top', values: { colorway: 'champagne_gold', accentColor: '', chassisLength: 4.36, topMode: 'soft_top_up', openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Midnight Boulevard', values: { colorway: 'midnight_obsidian', accentColor: '#00E5FF', chassisLength: 4.04, topMode: 'soft_top_up', openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Coastal Doors Open', values: { colorway: 'coastal_azure', accentColor: '#FF9E2C', chassisLength: 4.20, topMode: 'open_roadster', openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['city_asphalt_road', 'coastal_palm_boulevard', 'vinyl_racer_driver', 'gt_sports_coupe'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeWheelWellChassis,
        buildVehicleGreenhouse, buildArticulatedVehicleDoor, buildVehicleSideMirror,
        buildVehicleWheel, buildVehicleInterior,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['riviera_crimson', 'coastal_azure', 'champagne_gold', 'midnight_obsidian'], 'riviera_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chassisLength = clamp(options.chassisLength, 3.72, 4.36, 4.04);
    const topMode = pick(options.topMode, ['open_roadster', 'soft_top_up'], 'open_roadster');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chassisLength, topMode, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        riviera_crimson: { body: '#C93B4B', trim: '#22262E', leather: '#8C5230', softTop: '#2B282A', rim: '#D6DEE6', caliper: '#FFBE0B', light: '#FFF4D2' },
        coastal_azure: { body: '#2F6FD6', trim: '#1F242D', leather: '#D8B88C', softTop: '#262E3D', rim: '#DCE3EB', caliper: '#E63946', light: '#E6F7FF' },
        champagne_gold: { body: '#D4A86A', trim: '#242220', leather: '#5A3A22', softTop: '#332922', rim: '#C8D0D8', caliper: '#C93B4B', light: '#FFF2CC' },
        midnight_obsidian: { body: '#282E38', trim: '#171A20', leather: '#7B2D36', softTop: '#1D2026', rim: '#B8C4D0', caliper: '#00E5FF', light: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.riviera_crimson;
    const lightHex = resolveHex(accentColor, pal.light);
    const isSoftTopUp = topMode === 'soft_top_up';

    const L = strictLayout({
        S,
        length: chassisLength * S,
        width: 1.92 * S,
        groundClearance: 0.19 * S,
        beltlineY: 0.86 * S,
        roofY: 1.56 * S,
        windshieldTopY: 1.46 * S,
        rWheel: 0.39 * S,
        tireW: 0.30 * S,
        frontAxleZ: chassisLength * 0.32 * S,
        rearAxleZ: -chassisLength * 0.31 * S,
        trackHalfW: 0.84 * S,
        doorFrontZ: 0.56 * S,
        doorRearZ: -0.44 * S,
        doorBotY: 0.32 * S,
        cockpitFrontZ: 0.54 * S,
        cockpitRearZ: -0.62 * S,
        floorY: 0.28 * S,
        hoodLen: (chassisLength * 0.5 - 0.56) * S,
        trunkLen: (chassisLength * 0.5 - 0.62) * S
    });

    const matBody = makeMat('mat_conv_body', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.18, metalness: 0.18, hdrClearcoat: 0.88, hdrClearcoatRoughness: 0.08
    });
    const matTrim = makeMat('mat_conv_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.06, microKind: 'carbon_weave'
    });
    const matLeather = makeMat('mat_conv_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.68, metalness: 0.03, microKind: 'leather'
    });
    const matSoftTop = makeMat('mat_conv_softtop', 'cloth_accent', {
        color: pal.softTop, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matChrome = makeMat('mat_conv_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matTire = makeMat('mat_conv_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_conv_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_conv_rotor', 'metal_hardware', {
        color: '#6E7682', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_conv_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.26, metalness: 0.20, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_conv_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.16, transparent: true, opacity: 0.48, side: THREE.FrontSide, depthWrite: false
    });
    const matLight = makeMat('mat_conv_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.06,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28, nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_conv_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25, nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const matPlateDecal = makeCanvasDecal('mat_conv_plate', (ctx, w, h) => {
        ctx.fillStyle = '#F2F5F8';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E242E';
        ctx.lineWidth = 14;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#2F6FD6';
        ctx.fillRect(16, 16, 68, h - 32);
        ctx.fillStyle = '#FFBE0B';
        ctx.beginPath();
        ctx.arc(50, h * 0.42, 16, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#181D26';
        ctx.font = 'bold 86px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('OP3D-GT', w * 0.56, h * 0.54, w * 0.72);
    }, { width: 512, height: 160, roughness: 0.36, metalness: 0.12, transparent: false });

    const matCrestDecal = makeCanvasDecal('mat_conv_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1D222B';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#DCE4EC';
        ctx.lineWidth = 14;
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.18);
        ctx.lineTo(w * 0.72, h * 0.52);
        ctx.lineTo(w * 0.5, h * 0.82);
        ctx.lineTo(w * 0.28, h * 0.52);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 52px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('GT', w * 0.5, h * 0.52, w * 0.48);
    }, { width: 256, height: 256, roughness: 0.22, metalness: 0.48, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.riviera_crimson;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_conv_body) matByName.mat_conv_body.color.set(p.body);
        if (matByName.mat_conv_trim) matByName.mat_conv_trim.color.set(p.trim);
        if (matByName.mat_conv_leather) matByName.mat_conv_leather.color.set(p.leather);
        if (matByName.mat_conv_softtop) matByName.mat_conv_softtop.color.set(p.softTop);
        if (matByName.mat_conv_rim) matByName.mat_conv_rim.color.set(p.rim);
        if (matByName.mat_conv_caliper) matByName.mat_conv_caliper.color.set(p.caliper);
        if (matByName.mat_conv_headlight) {
            matByName.mat_conv_headlight.color.set(lx);
            setDayEmissive(matByName.mat_conv_headlight, lx, 0.28);
            setNightEmissive(matByName.mat_conv_headlight, lx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    const chassisGeo = makeWheelWellChassis({
        length: L.length,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        hoodSlopeDrop: 0.14 * S,
        trunkSlopeDrop: 0.06 * S,
        hoodLength: L.hoodLen,
        trunkLength: L.trunkLen,
        doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
        cockpitCutout: { zRear: L.cockpitRearZ, zFront: L.cockpitFrontZ, floorY: L.floorY },
        axles: [
            { z: L.frontAxleZ, wheelRadius: L.rWheel, clearance: 0.052 * S, tireWidth: L.tireW },
            { z: L.rearAxleZ, wheelRadius: L.rWheel, clearance: 0.052 * S, tireWidth: L.tireW }
        ]
    });
    const lowerChassisMesh = markNamedPart(makeMesh('roadster_lower_chassis', chassisGeo, matBody));
    chassisPivot.add(lowerChassisMesh);
    chassisGeo.dispose();

    // Sculpted hood power dome & front nose aero
    const hoodDome = makeMesh('hood_power_dome', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.44, 0.068 * S, L.hoodLen * 0.72, 0.024 * S, 2, 2.4, 0.86)), matBody);
    hoodDome.position.set(0, L.beltlineY - 0.045 * S, L.cockpitFrontZ + L.hoodLen * 0.44);
    hoodDome.rotation.x = 0.075;
    chassisPivot.add(hoodDome);
    mountSurfaceDecal('hood_emblem_decal', hoodDome, matCrestDecal, [0.13 * S, 0.13 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005, offsetUV: [0, -L.hoodLen * 0.24], conformToSurface: 'auto', parent: chassisPivot
    });

    const frontSplitter = makeMesh('front_splitter', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.98, 0.058 * S, 0.26 * S, 0.014 * S, 2, 2.6)), matTrim);
    frontSplitter.position.set(0, L.groundClearance + 0.022 * S, L.length * 0.5 - 0.03 * S);
    const frontGrille = makeMesh('front_grille', makeRecessedPanel(L.width * 0.58, 0.20 * S, 0.08 * S, 0.022 * S, 0.046 * S, 0.008 * S), matTrim);
    frontGrille.position.set(0, L.groundClearance + 0.22 * S, L.length * 0.5 - 0.008 * S);
    const grilleBarTop = makeMesh('grille_chrome_bar_top', makeRoundedBox(L.width * 0.52, 0.020 * S, 0.024 * S, 0.006 * S, 1, 2.5), matChrome);
    grilleBarTop.position.set(0, L.groundClearance + 0.25 * S, L.length * 0.5 + 0.014 * S);
    const grilleBarBot = makeMesh('grille_chrome_bar_bot', makeRoundedBox(L.width * 0.48, 0.018 * S, 0.024 * S, 0.006 * S, 1, 2.5), matChrome);
    grilleBarBot.position.set(0, L.groundClearance + 0.18 * S, L.length * 0.5 + 0.014 * S);
    chassisPivot.add(frontSplitter, frontGrille, grilleBarTop, grilleBarBot);

    const frontPlateMesh = makeMesh('front_plate_backing', makeRoundedBox(0.42 * S, 0.125 * S, 0.024 * S, 0.006 * S, 1, 2.4), matTrim);
    frontPlateMesh.position.set(0, L.groundClearance + 0.105 * S, L.length * 0.5 + 0.014 * S);
    chassisPivot.add(frontPlateMesh);
    mountSurfaceDecal('front_plate_decal', frontPlateMesh, matPlateDecal, [0.39 * S, 0.105 * S], { face: '+z', surfaceOffset: 0.0045, parent: chassisPivot });

    // Rear diffuser, ducktail lip spoiler, rear plate, and quad chrome exhausts
    const rearDiffuser = makeMesh('rear_diffuser', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.94, 0.145 * S, 0.20 * S, 0.016 * S, 2, 2.6)), matTrim);
    rearDiffuser.position.set(0, L.groundClearance + 0.068 * S, -L.length * 0.5 + 0.02 * S);
    chassisPivot.add(rearDiffuser);

    for (const dx of [-0.30, -0.10, 0.10, 0.30]) {
        const fin = makeMesh(`diffuser_fin_${dx > 0 ? 'l' : 'r'}_${Math.round(Math.abs(dx) * 100)}`, makeRoundedBox(0.024 * S, 0.11 * S, 0.14 * S, 0.005 * S, 1, 2.5), matTrim);
        fin.position.set(dx * S, L.groundClearance + 0.055 * S, -L.length * 0.5 - 0.02 * S);
        chassisPivot.add(fin);
    }

    const rearLip = makeMesh('rear_ducktail_spoiler', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.88, 0.055 * S, 0.16 * S, 0.014 * S, 2, 2.5)), matBody);
    rearLip.position.set(0, L.beltlineY - 0.025 * S, -L.length * 0.5 + 0.09 * S);
    rearLip.rotation.x = -0.22;
    const chmsl = makeMesh('rear_chmsl_bar', makeRoundedBox(0.36 * S, 0.024 * S, 0.026 * S, 0.006 * S, 1, 2.6), matTailLight, false);
    chmsl.position.set(0, L.beltlineY - 0.03 * S, -L.length * 0.5 + 0.015 * S);
    const rearPlateMesh = makeMesh('rear_plate_backing', makeRoundedBox(0.42 * S, 0.125 * S, 0.024 * S, 0.006 * S, 1, 2.4), matTrim);
    rearPlateMesh.position.set(0, L.groundClearance + 0.28 * S, -L.length * 0.5 - 0.008 * S);
    chassisPivot.add(rearLip, chmsl, rearPlateMesh);
    mountSurfaceDecal('rear_plate_decal', rearPlateMesh, matPlateDecal, [0.39 * S, 0.105 * S], { face: '-z', surfaceOffset: 0.0045, parent: chassisPivot });

    const exhaustGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.042 * S, 0.018 * S], [0.042 * S, 0.15 * S], [0.030 * S, 0.15 * S], [0, 0.12 * S]], 10);
    exhaustGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        for (const [idx, xOff] of [0.54, 0.65].entries()) {
            const pipe = makeMesh(`exhaust_tip_${sideTag}_${idx + 1}`, exhaustGeo, matChrome);
            pipe.position.set(sgn * xOff * S, L.groundClearance + 0.068 * S, -L.length * 0.5 - 0.055 * S);
            chassisPivot.add(pipe);
        }
    }
    exhaustGeo.dispose();

    // Side rocker skirts, side fender air-intake vents (using upAxis '+x'/'-x'), headlights & taillights
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const skirt = makeMesh(`side_skirt_${tag}`, makeRoundedBox(0.075 * S, 0.085 * S, (L.frontAxleZ - L.rearAxleZ) - L.rWheel * 2.18, 0.014 * S, 2, 2.5), matTrim);
        skirt.position.set(sgn * (L.width * 0.5 - 0.01 * S), L.groundClearance + 0.035 * S, (L.frontAxleZ + L.rearAxleZ) * 0.5);
        const sideVent = makeMesh(`side_fender_vent_${tag}`, makeRecessedPanel(0.055 * S, 0.16 * S, 0.26 * S, 0.018 * S, 0.030 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        sideVent.position.set(sgn * (L.width * 0.5 - 0.012 * S), L.groundClearance + 0.34 * S, L.doorFrontZ + 0.18 * S);

        const hlY = L.beltlineY - 0.20 * S;
        const hlBezel = makeMesh(`headlight_bezel_${tag}`, makeRecessedPanel(0.36 * S, 0.145 * S, 0.08 * S, 0.022 * S, 0.038 * S, 0.008 * S), matTrim);
        hlBezel.position.set(sgn * 0.64 * S, hlY, L.length * 0.5 - 0.010 * S);
        const hlLens = makeMesh(`headlight_lens_${tag}`, makeRoundedBox(0.28 * S, 0.078 * S, 0.028 * S, 0.010 * S, 1, 2.8), matLight, false);
        hlLens.position.set(sgn * 0.64 * S, hlY, L.length * 0.5 + 0.018 * S);

        const tlBezel = makeMesh(`taillight_bezel_${tag}`, makeRecessedPanel(0.38 * S, 0.125 * S, 0.07 * S, 0.020 * S, 0.032 * S, 0.006 * S), matTrim);
        tlBezel.rotation.y = Math.PI;
        tlBezel.position.set(sgn * 0.62 * S, L.beltlineY - 0.16 * S, -L.length * 0.5 + 0.010 * S);
        const tlLens = makeMesh(`taillight_lens_${tag}`, makeRoundedBox(0.30 * S, 0.068 * S, 0.024 * S, 0.008 * S, 1, 2.8), matTailLight, false);
        tlLens.position.set(sgn * 0.62 * S, L.beltlineY - 0.16 * S, -L.length * 0.5 - 0.016 * S);

        const waistChrome = makeMesh(`beltline_trim_${tag}`, makeRoundedBox(0.022 * S, 0.024 * S, L.trunkLen * 0.78, 0.006 * S, 1, 2.4), matChrome);
        waistChrome.position.set(sgn * (L.width * 0.5 - 0.004 * S), L.beltlineY - 0.02 * S, L.cockpitRearZ - L.trunkLen * 0.42);

        chassisPivot.add(skirt, sideVent, hlBezel, hlLens, tlBezel, tlLens, waistChrome);
    }

    // Hero Asymmetry: Chrome fuel cap on left (+X) rear quarter & angled chrome radio antenna on right (-X) rear quarter
    const fuelCapGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.018 * S], [0.056 * S, 0.024 * S], [0, 0.024 * S]], 12);
    const fuelCap = makeMesh('fuel_filler_cap_l', fuelCapGeo, matChrome);
    fuelCap.rotation.z = -Math.PI * 0.5;
    fuelCap.position.set(L.width * 0.5 - 0.006 * S, L.beltlineY - 0.14 * S, L.rearAxleZ - 0.08 * S);
    chassisPivot.add(fuelCap);
    fuelCapGeo.dispose();

    const antBase = makeMesh('radio_antenna_base_r', makeRoundedBox(0.044 * S, 0.036 * S, 0.052 * S, 0.010 * S, 1, 2.4), matTrim);
    antBase.position.set(-L.width * 0.42, L.beltlineY - 0.015 * S, L.rearAxleZ - 0.24 * S);
    chassisPivot.add(antBase);
    makeStrutBetween('radio_antenna_mast_r', [-L.width * 0.42, L.beltlineY, L.rearAxleZ - 0.24 * S], [-L.width * 0.44, L.beltlineY + 0.52 * S, L.rearAxleZ - 0.40 * S], [0.009 * S, 0.004 * S], matChrome, { parent: chassisPivot, embed: 0.015 * S });

    // Top Configuration: Soft-Top Up (Full Greenhouse) vs Open Roadster (Raked Windshield + Roll Hoops + Stowed Boot)
    let gh = null;
    if (isSoftTopUp) {
        gh = buildVehicleGreenhouse('convertible_soft_top_gh', chassisPivot, {
            scale: S,
            beltlineY: L.beltlineY,
            roofY: L.roofY,
            cabinHalfW: L.width * 0.44,
            roofHalfW: L.width * 0.36,
            frontBotZ: L.doorFrontZ,
            frontTopZ: 0.18 * S,
            rearBotZ: L.cockpitRearZ - 0.26 * S,
            rearTopZ: -0.68 * S,
            openableFrontDoors: true,
            doorFrontZ: L.doorFrontZ,
            doorRearZ: L.doorRearZ
        }, { body: matSoftTop, trim: matTrim, glass: matGlass });

        for (const zBow of [-0.08, -0.36, -0.60]) {
            const bow = makeMesh(`soft_top_rib_${Math.round(Math.abs(zBow) * 100)}`, makeRoundedBox(L.width * 0.70, 0.018 * S, 0.032 * S, 0.006 * S, 1, 2.4), matTrim);
            bow.position.set(0, L.roofY + 0.008 * S, zBow * S);
            chassisPivot.add(bow);
        }
    } else {
        const wsBotX = L.width * 0.44;
        const wsTopX = L.width * 0.38;
        const wsBotZ = L.doorFrontZ + 0.02 * S;
        const wsTopZ = 0.14 * S;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(
                `windshield_apillar_${tag}`,
                [sgn * wsBotX, L.beltlineY - 0.03 * S, wsBotZ],
                [sgn * wsTopX, L.windshieldTopY, wsTopZ],
                [0.036 * S, 0.030 * S],
                matChrome,
                { parent: chassisPivot, embed: 0.02 * S }
            );
        }
        const wsHeader = makeMesh('windshield_top_header', makeRoundedBox(wsTopX * 2.04, 0.048 * S, 0.056 * S, 0.016 * S, 2, 2.4), matChrome);
        wsHeader.position.set(0, L.windshieldTopY, wsTopZ);
        const wsCowl = makeMesh('windshield_lower_cowl', makeRoundedBox(wsBotX * 2.02, 0.046 * S, 0.10 * S, 0.014 * S, 2, 2.5), matTrim);
        wsCowl.position.set(0, L.beltlineY + 0.004 * S, wsBotZ + 0.02 * S);

        const wsDy = L.windshieldTopY - L.beltlineY;
        const wsDz = wsBotZ - wsTopZ;
        const wsLen = Math.hypot(wsDy, wsDz);
        const wsAngle = Math.atan2(wsDz, wsDy);
        const wsGlass = makeMesh('roadster_windshield_glass', makeRoundedBox(wsTopX * 1.96, wsLen, 0.016 * S, 0.004 * S, 1, 2.4), matGlass, false);
        wsGlass.position.set(0, (L.beltlineY + L.windshieldTopY) * 0.5, (wsBotZ + wsTopZ) * 0.5);
        wsGlass.rotation.x = -wsAngle;

        const innerMirror = makeMesh('interior_rearview_mirror', makeRoundedBox(0.20 * S, 0.052 * S, 0.034 * S, 0.010 * S, 1, 2.4), matTrim);
        innerMirror.position.set(0, L.windshieldTopY - 0.08 * S, wsTopZ - 0.04 * S);
        makeStrutBetween('inner_mirror_stalk', [0, L.windshieldTopY - 0.01 * S, wsTopZ - 0.01 * S], [0, L.windshieldTopY - 0.07 * S, wsTopZ - 0.04 * S], 0.010 * S, matTrim, { parent: chassisPivot });
        chassisPivot.add(wsHeader, wsCowl, wsGlass, innerMirror);

        // Twin brushed-chrome roll hoops & clear wind deflector behind seats
        const rHoop = 0.20 * S;
        const hoopGeo = new THREE.TorusGeometry(rHoop, 0.028 * S, 8, 16, Math.PI);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const hoop = makeMesh(`safety_roll_hoop_${tag}`, hoopGeo, matChrome);
            hoop.position.set(sgn * 0.40 * S, L.beltlineY + 0.02 * S, L.cockpitRearZ + 0.04 * S);
            const fairing = makeMesh(`speedster_fairing_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.14 * S, 0.46 * S, 0.048 * S, 2, 2.3, 0.78)), matBody);
            fairing.position.set(sgn * 0.40 * S, L.beltlineY + 0.02 * S, L.cockpitRearZ - 0.18 * S);
            chassisPivot.add(hoop, fairing);
        }
        hoopGeo.dispose();

        const windBlocker = makeMesh('cabin_wind_deflector', makeRoundedBox(0.68 * S, 0.17 * S, 0.016 * S, 0.006 * S, 1, 2.4), matGlass, false);
        windBlocker.position.set(0, L.beltlineY + 0.10 * S, L.cockpitRearZ + 0.04 * S);
        const stowedTopBoot = makeMesh('stowed_soft_top_boot', bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.80, 0.12 * S, 0.30 * S, 0.042 * S, 2, 2.4)), matSoftTop);
        stowedTopBoot.position.set(0, L.beltlineY + 0.03 * S, L.cockpitRearZ - 0.06 * S);
        const tonneauTrim = makeMesh('tonneau_chrome_collar', makeRoundedBox(L.width * 0.84, 0.028 * S, 0.040 * S, 0.008 * S, 1, 2.4), matChrome);
        tonneauTrim.position.set(0, L.beltlineY + 0.016 * S, L.cockpitRearZ - 0.22 * S);
        chassisPivot.add(windBlocker, stowedTopBoot, tonneauTrim);
    }

    // Articulated L/R Doors + Side Mirrors
    for (const side of ['l', 'r']) {
        const doorSpec = isSoftTopUp
            ? { scale: S, greenhouse: gh, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ, doorBotY: L.doorBotY, beltlineY: L.beltlineY, bodyHalfW: L.width * 0.5, recessDepth: 0.16 * S, openAmount }
            : { scale: S, doorFrontZ: L.doorFrontZ, doorRearZ: L.doorRearZ, doorBotY: L.doorBotY, beltlineY: L.beltlineY, bodyHalfW: L.width * 0.5, recessDepth: 0.16 * S, ghSlantH: 0.0, openAmount };
        const doorMats = isSoftTopUp
            ? { body: matBody, trim: matTrim, interior: matLeather, glass: matGlass }
            : { body: matBody, trim: matTrim, interior: matLeather };
        const door = buildArticulatedVehicleDoor(side, chassisPivot, doorSpec, doorMats);
        buildVehicleSideMirror(side, door, { body: matBody, trim: matTrim, glass: matGlass }, { scale: S });
    }

    // Full LHD Roadster Interior + Center Console & Chrome Shifter
    const interior = buildVehicleInterior(chassisPivot, {
        scale: S,
        width: L.width,
        groundClearance: L.groundClearance,
        beltlineY: L.beltlineY,
        doorFrontZ: L.doorFrontZ,
        seatOffsetX: 0.39 * S,
        seatZ: -0.14 * S,
        hudColor: lightHex
    }, { trim: matTrim, interior: matLeather, body: matBody, hardware: matChrome });

    const centerTunnel = makeMesh('center_console_tunnel', makeRoundedBox(0.24 * S, 0.24 * S, 0.96 * S, 0.036 * S, 2, 2.4), matLeather);
    centerTunnel.position.set(0, L.floorY + 0.12 * S, 0.02 * S);
    const shifterGate = makeMesh('shifter_chrome_gate', makeRoundedBox(0.11 * S, 0.020 * S, 0.13 * S, 0.006 * S, 1, 2.4), matChrome);
    shifterGate.position.set(0, L.floorY + 0.245 * S, 0.16 * S);
    const shifterKnobGeo = makeLatheProfile([[0, 0], [0.010 * S, 0], [0.010 * S, 0.095 * S], [0.026 * S, 0.115 * S], [0.026 * S, 0.145 * S], [0, 0.155 * S]], 10);
    const shifterKnob = makeMesh('shifter_knob', shifterKnobGeo, matChrome);
    shifterKnob.position.set(0, L.floorY + 0.24 * S, 0.16 * S);
    shifterKnob.rotation.x = 0.14;
    chassisPivot.add(centerTunnel, shifterGate, shifterKnob);
    shifterKnobGeo.dispose();

    // Axles, Fender Flares & 4 Articulated Wheels (Radial AO)
    const flareGeo = new THREE.TorusGeometry(L.rWheel + 0.052 * S, 0.036 * S, 6, 14, Math.PI);
    flareGeo.rotateY(Math.PI * 0.5);
    for (const [axleTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        makeStrutBetween(`axle_shaft_${axleTag}`, [-L.trackHalfW, L.rWheel, zPos], [L.trackHalfW, L.rWheel, zPos], 0.044 * S, matTrim, { parent: chassisPivot });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const flare = makeMesh(`fender_flare_${axleTag}${side}`, flareGeo, matTrim);
            flare.position.set(sgn * (L.width * 0.5 + 0.010 * S), L.rWheel, zPos);
            chassisPivot.add(flare);

            const host = canSteer
                ? mountPivotAtLocal(`steer_${axleTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-32, 32] } })
                : chassisPivot;
            const wPivot = mountPivotAtLocal(`wheel_${axleTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.rWheel, zPos], { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } });
            buildVehicleWheel(`wheel_${axleTag}${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 5 }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });
        }
    }
    flareGeo.dispose();

    const driverPos = interior?.driverSeatPos || [0.39 * S, L.groundClearance + 0.36 * S, -0.14 * S];
    addSocket('driver_seat', chassisPivot, driverPos, [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('passenger_seat_1', chassisPivot, [-driverPos[0], driverPos[1], driverPos[2]], [0, 0, 0], { accepts: ['character_driver', 'character_rider'] });
    addAutoCollider(chassisPivot, { name: 'col_convertible_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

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