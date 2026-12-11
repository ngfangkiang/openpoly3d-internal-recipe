// Asset: rts_scout_chopper | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle (fuselage_pivot + rotors + canopy + chin gimbal)

export const meta = {
    id: 'rts_scout_chopper',
    name: 'RTS Scout Chopper',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flyable_aircraft', 'recon_scout', 'openable_canopy', 'articulated_turret'],
    sceneTags: ['helicopter', 'chopper', 'scout', 'military', 'rts', 'aircraft', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_recon', options: ['olive_recon', 'desert_sand', 'night_stealth'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rotorSpan: { type: 'number', group: 'proportion', default: 4.8, min: 4.2, max: 5.6, step: 0.2 },
        reconLoadout: { type: 'select', group: 'structure', default: 'full_recon', options: ['full_recon', 'mast_radar_only', 'light_scout'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tactical Scout', values: { colorway: 'olive_recon', accentColor: '', rotorSpan: 4.8, reconLoadout: 'full_recon', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Ultralight Recon', values: { colorway: 'desert_sand', accentColor: '', rotorSpan: 4.2, reconLoadout: 'light_scout', openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Recon Open', values: { colorway: 'olive_recon', accentColor: '', rotorSpan: 5.6, reconLoadout: 'full_recon', openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Spec-Ops', values: { colorway: 'night_stealth', accentColor: '#00E5FF', rotorSpan: 5.0, reconLoadout: 'mast_radar_only', openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Overwatch', values: { colorway: 'desert_sand', accentColor: '#FF9E2C', rotorSpan: 4.6, reconLoadout: 'mast_radar_only', openAmount: 0.4, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_radar_truck', 'military_helipad_deck', 'armored_recon_buggy', 'portable_sam_turret'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeStrutBetween, makeFuselageCockpitSection,
        buildAircraftCockpit, buildVehicleCanopy, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_recon', 'desert_sand', 'night_stealth'], 'olive_recon');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rotorSpan = clamp(options.rotorSpan, 4.2, 5.6, 4.8);
    const reconLoadout = pick(options.reconLoadout, ['full_recon', 'mast_radar_only', 'light_scout'], 'full_recon');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, rotorSpan, reconLoadout, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16A_wheeled_aircraft', rigClass: 'wheeled_vehicle',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_recon: {
            body: '#4B5B44', trim: '#2A302B', armor: '#3B4737', metal: '#9AA4AE',
            accent: '#E0A42B', light: '#00E5FF', decalBg: '#3A4635'
        },
        desert_sand: {
            body: '#C6AE82', trim: '#3D352B', armor: '#A68E64', metal: '#A8A399',
            accent: '#D95D2B', light: '#FF9E2C', decalBg: '#9B845B'
        },
        night_stealth: {
            body: '#2C333E', trim: '#191D24', armor: '#212730', metal: '#7D8794',
            accent: '#00E5FF', light: '#00E5FF', decalBg: '#1E232B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_recon;
    const glowHex = resolveHex(accentColor, pal.light);
    const hasMastRadar = reconLoadout === 'full_recon' || reconLoadout === 'mast_radar_only';
    const hasReconPods = reconLoadout === 'full_recon';

    const rRotorRaw = rotorSpan * 0.5;
    const tailEndRaw = Math.min(-3.45, -0.58 - rRotorRaw - 0.34);

    const L = strictLayout({
        S,
        rotorSpan: rotorSpan * S,
        rRotor: rRotorRaw * S,
        rTailRotor: 0.42 * S,
        rSkid: 0.042 * S,
        skidHalfW: 0.78 * S,
        bellyY: 0.46 * S,
        beltlineY: 1.06 * S,
        cockpitFloorY: 0.62 * S,
        tubDepth: 0.44 * S,
        cockpitFrontZ: 1.12 * S,
        cockpitRearZ: -0.24 * S,
        cockpitW: 0.88 * S,
        rotorHubY: 2.04 * S,
        rotorHubZ: -0.58 * S,
        tailEndZ: tailEndRaw * S,
        tailBoomY: 1.08 * S,
        tailRotorY: 1.56 * S,
        chinTurretY: 0.44 * S,
        chinTurretZ: 1.48 * S,
        chinBarrelLen: 0.42 * S,
        rMast: 0.072 * S,
        rRadar: 0.34 * S,
        rPod: 0.145 * S,
        hasMastRadar,
        hasReconPods
    });

    const rl = roleProfile.roughnessLadder;
    const matBody = makeMat('mat_chopper_body', 'primary_surface', {
        color: pal.body, roughness: Math.max(0.46, rl.armorOrPaint), metalness: 0.14,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matArmor = makeMat('mat_chopper_armor', 'secondary_trim', {
        color: pal.armor, roughness: 0.54, metalness: 0.18, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_chopper_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.76, metalness: 0.08, microKind: 'carbon_weave'
    });
    const matRubber = makeMat('mat_chopper_rubber', 'secondary_trim', {
        color: '#1D2128', roughness: rl.rubberTire, metalness: 0.02, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_chopper_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matChrome = makeMat('mat_chopper_chrome', 'metal_hardware', {
        color: '#D4DEE8', roughness: rl.chromePiston, metalness: 0.58, hdrMetalness: 0.92
    });
    const matAccent = makeMat('mat_chopper_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.42, metalness: 0.12
    });
    const matGlass = makeMat('mat_chopper_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: rl.glassCanopy, metalness: 0.18,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matOptic = makeMat('mat_chopper_optic', 'glass_clear', {
        color: '#193545', roughness: 0.08, metalness: 0.42
    });
    const matGlow = makeMat('mat_chopper_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matNavRed = makeMat('mat_chopper_nav_red', 'emissive_core', {
        color: '#FF3344', roughness: 0.14, metalness: 0.04,
        emissive: '#FF3344', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF3344', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF3344', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matNavGreen = makeMat('mat_chopper_nav_green', 'emissive_core', {
        color: '#2EE66B', roughness: 0.14, metalness: 0.04,
        emissive: '#2EE66B', emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#2EE66B', dayEmissiveIntensity: 0.25,
        nightEmissive: '#2EE66B', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const decalSideMat = makeCanvasDecal('decal_chopper_side', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.accent;
        ctx.fillRect(24, h * 0.66, w - 48, 22);
        ctx.fillStyle = '#1B2026';
        for (let i = 0; i < 6; i++) {
            ctx.fillRect(36 + i * 76, h * 0.66, 32, 22);
        }
        ctx.beginPath();
        ctx.arc(108, h * 0.38, 56, 0, Math.PI * 2);
        ctx.fillStyle = '#EEF5FB';
        ctx.fill();
        ctx.beginPath();
        ctx.arc(108, h * 0.38, 40, 0, Math.PI * 2);
        ctx.fillStyle = pal.decalBg;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(108, h * 0.38, 18, 0, Math.PI * 2);
        ctx.fillStyle = pal.accent;
        ctx.fill();
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 84px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('SC-04', 186, h * 0.38, 290);
    }, { width: 512, height: 256, roughness: 0.52, metalness: 0.06, transparent: true });

    const decalBoomMat = makeCanvasDecal('decal_chopper_boom', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#E0A42B';
        ctx.fillRect(16, 20, w - 32, h - 40);
        ctx.fillStyle = '#1B1F24';
        ctx.fillRect(28, 32, w - 56, h - 64);
        ctx.fillStyle = '#E0A42B';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('DANGER ROTOR', w * 0.5, h * 0.5, w - 80);
    }, { width: 512, height: 128, roughness: 0.55, metalness: 0.05, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_recon;
        const gx = rHex(applied.accentColor, p.light);
        if (matByName.mat_chopper_body) matByName.mat_chopper_body.color.set(p.body);
        if (matByName.mat_chopper_armor) matByName.mat_chopper_armor.color.set(p.armor);
        if (matByName.mat_chopper_trim) matByName.mat_chopper_trim.color.set(p.trim);
        if (matByName.mat_chopper_metal) matByName.mat_chopper_metal.color.set(p.metal);
        if (matByName.mat_chopper_accent) matByName.mat_chopper_accent.color.set(p.accent);
        if (matByName.mat_chopper_glow) {
            matByName.mat_chopper_glow.color.set(gx);
            setDayEmissive(matByName.mat_chopper_glow, gx, 0.28);
            setNightEmissive(matByName.mat_chopper_glow, gx, 1.55);
        }
    });

    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-14, 14], z: [-16, 16] }
    }));

    const fusePts = [
        [0, 0, -1.55 * S], [0, 0, -1.05 * S], [0, 0, L.cockpitRearZ - 0.08 * S],
        [0, 0, L.cockpitRearZ], [0, 0, 0.44 * S], [0, 0, L.cockpitFrontZ],
        [0, 0, L.cockpitFrontZ + 0.08 * S], [0, 0, 1.72 * S], [0, 0, 2.02 * S]
    ];
    const fuseStations = [
        { t: 0.00, profile: makeFuselageCockpitSection(0.32 * S, 1.28 * S, null, 0.72 * S, 0.20 * S, { closed: true, crownY: 1.42 * S, chineY: 0.96 * S }) },
        { t: 0.14, profile: makeFuselageCockpitSection(0.62 * S, 1.22 * S, null, 0.50 * S, 0.44 * S, { closed: true, crownY: 1.48 * S, chineY: 0.84 * S }) },
        { t: 0.34, profile: makeFuselageCockpitSection(0.64 * S, L.beltlineY, null, L.bellyY, L.cockpitW * 0.5, { closed: true, crownY: 1.46 * S, chineY: 0.78 * S }) },
        { t: 0.37, profile: makeFuselageCockpitSection(0.64 * S, L.beltlineY, L.cockpitFloorY, L.bellyY, L.cockpitW * 0.5, { chineY: 0.78 * S }) },
        { t: 0.56, profile: makeFuselageCockpitSection(0.62 * S, L.beltlineY, L.cockpitFloorY, L.bellyY, L.cockpitW * 0.5, { chineY: 0.76 * S }) },
        { t: 0.75, profile: makeFuselageCockpitSection(0.54 * S, L.beltlineY, L.cockpitFloorY, L.bellyY + 0.04 * S, L.cockpitW * 0.46, { chineY: 0.78 * S }) },
        { t: 0.77, profile: makeFuselageCockpitSection(0.52 * S, L.beltlineY, null, L.bellyY + 0.05 * S, L.cockpitW * 0.44, { closed: true, crownY: 1.12 * S, chineY: 0.78 * S }) },
        { t: 0.92, profile: makeFuselageCockpitSection(0.32 * S, 0.92 * S, null, 0.56 * S, 0.22 * S, { closed: true, crownY: 0.96 * S, chineY: 0.74 * S }) },
        { t: 1.00, profile: makeFuselageCockpitSection(0.11 * S, 0.80 * S, null, 0.66 * S, 0.08 * S, { closed: true, crownY: 0.82 * S, chineY: 0.73 * S }) }
    ];
    const fuseGeo = makeLoftSurface(fusePts, fuseStations, {
        tubularSeg: 26, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const fuseMesh = markNamedPart(makeMesh('chopper_fuselage', fuseGeo, matBody));
    fuselagePivot.add(fuseMesh);
    fuseGeo.dispose();

    const cowlPts = [
        [0, 1.38 * S, -1.48 * S], [0, 1.44 * S, -1.02 * S],
        [0, 1.46 * S, -0.58 * S], [0, 1.42 * S, -0.32 * S]
    ];
    const cowlGeo = makeLoftSurface(cowlPts, [
        { t: 0.0, profile: 'd_trim', scaleX: 0.14 * S, scaleY: 0.26 * S },
        { t: 0.4, profile: 'd_trim', scaleX: 0.24 * S, scaleY: 0.42 * S },
        { t: 0.8, profile: 'd_trim', scaleX: 0.26 * S, scaleY: 0.44 * S },
        { t: 1.0, profile: 'd_trim', scaleX: 0.18 * S, scaleY: 0.34 * S }
    ], { tubularSeg: 14, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [1, 0, 0], smoothCapNormals: true });
    const cowlMesh = markNamedPart(makeMesh('turbine_cowling', cowlGeo, matArmor));
    fuselagePivot.add(cowlMesh);
    cowlGeo.dispose();

    const intakeGeo = makeRecessedPanel(0.22 * S, 0.20 * S, 0.38 * S, 0.026 * S, 0.08 * S, 0.01 * S, { upAxis: '+z' });
    const exhaustGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.115 * S, 0.06 * S], [0.105 * S, 0.26 * S], [0.082 * S, 0.28 * S], [0, 0.26 * S]
    ], 12);
    exhaustGeo.rotateX(-Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const intake = makeMesh(`turbine_intake_${tag}`, intakeGeo, matTrim);
        intake.position.set(sgn * 0.40 * S, 1.38 * S, -0.46 * S);
        const exhaust = makeMesh(`turbine_exhaust_${tag}`, exhaustGeo, matMetal);
        exhaust.position.set(sgn * 0.28 * S, 1.38 * S, -1.32 * S);
        exhaust.rotation.y = sgn * 0.16;
        const sideArmor = makeMesh(`cheek_armor_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.26 * S, 0.96 * S, 0.018 * S, 2, 2.4)), matArmor);
        sideArmor.position.set(sgn * 0.62 * S, 0.80 * S, -0.68 * S);
        fuselagePivot.add(intake, exhaust, sideArmor);
    }
    intakeGeo.dispose();
    exhaustGeo.dispose();

    const cockpit = buildAircraftCockpit('scout', fuselagePivot, {
        scale: S, beltlineY: L.beltlineY, cockpitFrontZ: L.cockpitFrontZ,
        cockpitRearZ: L.cockpitRearZ, cockpitW: L.cockpitW, tubDepth: L.tubDepth, hudColor: glowHex
    }, { trim: matTrim, interior: matTrim, seat: matRubber, dark: matTrim, accent: matAccent, glass: matGlass, body: matBody });

    const canopy = buildVehicleCanopy('scout_canopy', fuselagePivot, {
        scale: S, beltlineY: L.beltlineY, cockpitFrontZ: L.cockpitFrontZ,
        cockpitRearZ: L.cockpitRearZ, cockpitW: L.cockpitW,
        driverSeatY: cockpit.driverSeatPos[1], seatHeadrestTopY: cockpit.seatHeadrestTopY,
        openAmount, hasRollArch: false, style: 'framed'
    }, { glass: matGlass, trim: matTrim, frame: matTrim, body: matBody });

    buildTelescopingPiston(
        'canopy_actuator', fuselagePivot,
        [canopy.pistonAnchorLocal[0], L.beltlineY - 0.14 * S, L.cockpitRearZ + 0.18 * S],
        canopy.canopyHost, canopy.pistonAnchorLocal,
        [0.018 * S, 0.011 * S], { cylinder: matTrim, rod: matChrome }, { maxStrokeRatio: 2.2 }
    );

    const noseCutterUpper = makeMesh('wire_cutter_upper', makeRoundedBox(0.028 * S, 0.16 * S, 0.18 * S, 0.006 * S, 1, 2.4), matMetal);
    noseCutterUpper.position.set(0, 1.56 * S, -0.34 * S);
    noseCutterUpper.rotation.x = -0.35;
    const noseCutterLower = makeMesh('wire_cutter_lower', makeRoundedBox(0.026 * S, 0.14 * S, 0.16 * S, 0.006 * S, 1, 2.4), matMetal);
    noseCutterLower.position.set(0, L.bellyY - 0.02 * S, 1.12 * S);
    noseCutterLower.rotation.x = 0.42;
    const noseSearchlight = makeMesh('nose_searchlight', makeLatheProfile([[0, 0], [0.065 * S, 0], [0.072 * S, 0.07 * S], [0, 0.075 * S]], 12), matGlow, false);
    noseSearchlight.rotation.x = Math.PI * 0.5;
    noseSearchlight.position.set(0, 0.72 * S, 2.00 * S);
    fuselagePivot.add(noseCutterUpper, noseCutterLower, noseSearchlight);

    const skidShoeGeo = makeRoundedBox(0.12 * S, 0.036 * S, 0.24 * S, 0.008 * S, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * L.skidHalfW;
        const skidPts = [
            [sx, L.rSkid, -1.02 * S], [sx, L.rSkid, -0.25 * S],
            [sx, L.rSkid, 0.65 * S], [sx, L.rSkid, 1.32 * S],
            [sx, 0.14 * S, 1.54 * S], [sx, 0.28 * S, 1.66 * S]
        ];
        const skidGeo = makeTaperedTube(skidPts, L.rSkid, 18, 10, { capEnds: true });
        fuselagePivot.add(markNamedPart(makeMesh(`landing_skid_${tag}`, skidGeo, matTrim)));
        skidGeo.dispose();

        makeStrutBetween(`skid_strut_f_${tag}`, [sx, L.rSkid, 0.72 * S], [sgn * 0.40 * S, L.bellyY + 0.08 * S, 0.72 * S], 0.032 * S, matTrim, { embed: 0.024 * S, parent: fuselagePivot });
        makeStrutBetween(`skid_strut_r_${tag}`, [sx, L.rSkid, -0.54 * S], [sgn * 0.42 * S, L.bellyY + 0.08 * S, -0.54 * S], 0.032 * S, matTrim, { embed: 0.024 * S, parent: fuselagePivot });

        for (const [idx, zShoe] of [0.72 * S, -0.54 * S].entries()) {
            const shoe = makeMesh(`skid_shoe_${tag}_${idx}`, skidShoeGeo, matRubber);
            shoe.position.set(sx, L.rSkid * 0.55, zShoe);
            fuselagePivot.add(shoe);
        }
        const stepBar = makeMesh(`boarding_step_${tag}`, makeRoundedBox(0.12 * S, 0.028 * S, 0.48 * S, 0.006 * S, 1, 2.4), matMetal);
        stepBar.position.set(sgn * 0.62 * S, 0.28 * S, 0.18 * S);
        fuselagePivot.add(stepBar);
    }
    skidShoeGeo.dispose();

    const boomPts = [
        [0, 1.06 * S, -1.35 * S], [0, 1.08 * S, (L.tailEndZ - 1.35 * S) * 0.5], [0, 1.12 * S, L.tailEndZ]
    ];
    const boomGeo = makeLoftSurface(boomPts, [
        { t: 0.0, profile: 'rect', scaleX: 0.26 * S, scaleY: 0.28 * S },
        { t: 0.5, profile: 'rect', scaleX: 0.16 * S, scaleY: 0.19 * S },
        { t: 1.0, profile: 'rect', scaleX: 0.10 * S, scaleY: 0.13 * S }
    ], { tubularSeg: 14, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true });
    const boomMesh = markNamedPart(makeMesh('tail_boom', boomGeo, matBody));
    fuselagePivot.add(boomMesh);
    boomGeo.dispose();

    const finPts = [
        [0, 0.78 * S, L.tailEndZ + 0.10 * S],
        [0, 1.14 * S, L.tailEndZ + 0.02 * S],
        [0, 1.64 * S, L.tailEndZ - 0.14 * S],
        [0, 1.98 * S, L.tailEndZ - 0.26 * S]
    ];
    const finGeo = makeLoftSurface(finPts, [
        { t: 0.00, profile: 'airfoil', thickness: 0.07 * S, chord: 0.34 * S },
        { t: 0.30, profile: 'airfoil', thickness: 0.11 * S, chord: 0.56 * S },
        { t: 0.75, profile: 'airfoil', thickness: 0.09 * S, chord: 0.44 * S },
        { t: 1.00, profile: 'airfoil', thickness: 0.06 * S, chord: 0.28 * S }
    ], { tubularSeg: 12, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true });
    fuselagePivot.add(markNamedPart(makeMesh('tail_vertical_fin', finGeo, matArmor)));
    finGeo.dispose();

    const tailBeacon = makeMesh('tail_strobe_beacon', makeLatheProfile([[0, 0], [0.036 * S, 0], [0.032 * S, 0.065 * S], [0, 0.075 * S]], 10), matNavRed, false);
    tailBeacon.position.set(0, 1.96 * S, L.tailEndZ - 0.26 * S);
    fuselagePivot.add(tailBeacon);

    const hStabZ = L.tailEndZ + 0.64 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stabPts = [
            [sgn * 0.06 * S, L.tailBoomY + 0.02 * S, hStabZ],
            [sgn * 0.68 * S, L.tailBoomY + 0.02 * S, hStabZ - 0.06 * S]
        ];
        const stabGeo = makeLoftSurface(stabPts, [
            { t: 0.0, profile: 'airfoil', thickness: 0.055 * S, chord: 0.36 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.038 * S, chord: 0.24 * S }
        ], { tubularSeg: 6, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true });
        const endplate = makeMesh(`tail_endplate_${tag}`, makeRoundedBox(0.032 * S, 0.24 * S, 0.28 * S, 0.008 * S, 1, 2.4), matAccent);
        endplate.position.set(sgn * 0.68 * S, L.tailBoomY + 0.04 * S, hStabZ - 0.06 * S);
        fuselagePivot.add(makeMesh(`tail_hstab_${tag}`, stabGeo, matArmor), endplate);
        stabGeo.dispose();
    }

    const tailGearbox = makeMesh('tail_rotor_gearbox', makeLatheProfile([
        [0, 0], [0.085 * S, 0], [0.095 * S, 0.06 * S], [0.072 * S, 0.18 * S], [0, 0.19 * S]
    ], 12), matTrim);
    tailGearbox.rotation.z = -Math.PI * 0.5;
    tailGearbox.position.set(0.04 * S, L.tailRotorY, L.tailEndZ - 0.08 * S);
    fuselagePivot.add(tailGearbox);

    const rotorTailPivot = markNamedPart(mountPivotAtLocal('rotor_tail_pivot', fuselagePivot, [0.22 * S, L.tailRotorY, L.tailEndZ - 0.08 * S], {
        role: 'rotor_spin', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 720, spinAxis: 'x' }
    }));
    const tailHub = makeMesh('tail_rotor_hub', makeLatheProfile([[0, -0.04 * S], [0.055 * S, -0.04 * S], [0.055 * S, 0.05 * S], [0, 0.06 * S]], 10), matMetal);
    tailHub.rotation.z = -Math.PI * 0.5;
    rotorTailPivot.add(tailHub);

    const tailBladeGeo = makeLoftSurface([[0, 0.04 * S, 0], [0, L.rTailRotor, 0]], [
        { t: 0.0, profile: 'airfoil', thickness: 0.016 * S, chord: 0.075 * S },
        { t: 1.0, profile: 'airfoil', thickness: 0.012 * S, chord: 0.062 * S }
    ], { tubularSeg: 4, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true });
    for (let i = 0; i < 4; i++) {
        const bWrap = makeGroup(`tail_blade_wrap_${i}`);
        bWrap.rotation.x = i * Math.PI * 0.5;
        bWrap.add(makeMesh(`tail_blade_${i}`, tailBladeGeo, i % 2 === 0 ? matTrim : matAccent));
        rotorTailPivot.add(bWrap);
    }
    tailBladeGeo.dispose();

    const mastGeo = makeLatheProfile([
        [0, 0], [L.rMast * 1.65, 0], [L.rMast * 1.45, 0.14 * S],
        [L.rMast, 0.22 * S], [L.rMast, 0.46 * S], [0, 0.48 * S]
    ], 14);
    const mastMesh = markNamedPart(makeMesh('main_rotor_mast', mastGeo, matMetal));
    mastMesh.position.set(0, 1.56 * S, L.rotorHubZ);
    const swashplate = makeMesh('rotor_swashplate', makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.18 * S, 0.04 * S], [0.15 * S, 0.08 * S], [0, 0.08 * S]
    ], 14), matTrim);
    swashplate.position.set(0, 1.84 * S, L.rotorHubZ);
    fuselagePivot.add(mastMesh, swashplate);
    mastGeo.dispose();

    const rotorMainPivot = markNamedPart(mountPivotAtLocal('rotor_main_pivot', fuselagePivot, [0, L.rotorHubY, L.rotorHubZ], {
        role: 'rotor_spin', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 360, spinAxis: 'y' }
    }));
    const mainHub = makeMesh('main_rotor_hub', makeLatheProfile([
        [0, -0.05 * S], [0.16 * S, -0.05 * S], [0.19 * S, 0.02 * S], [0.14 * S, 0.09 * S], [0, 0.11 * S]
    ], 14), matTrim);
    rotorMainPivot.add(mainHub);

    const bladeGeo = makeLoftSurface([[0.16 * S, 0, 0], [L.rRotor * 0.86, 0, 0]], [
        { t: 0.0, profile: 'airfoil', thickness: 0.026 * S, chord: 0.18 * S },
        { t: 1.0, profile: 'airfoil', thickness: 0.022 * S, chord: 0.16 * S }
    ], { tubularSeg: 8, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true });
    const bladeTipGeo = makeLoftSurface([[L.rRotor * 0.85, 0, 0], [L.rRotor, 0, 0]], [
        { t: 0.0, profile: 'airfoil', thickness: 0.022 * S, chord: 0.16 * S },
        { t: 1.0, profile: 'airfoil', thickness: 0.016 * S, chord: 0.12 * S }
    ], { tubularSeg: 4, radialSeg: 8, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true });
    const gripGeo = makeRoundedBox(0.18 * S, 0.058 * S, 0.088 * S, 0.012 * S, 1, 2.4);

    for (let i = 0; i < 4; i++) {
        const bGroup = makeGroup(`main_blade_arm_${i}`);
        bGroup.rotation.y = i * Math.PI * 0.5 + Math.PI * 0.25;
        const grip = makeMesh(`blade_grip_${i}`, gripGeo, matMetal);
        grip.position.set(0.15 * S, 0.01 * S, 0);
        const blade = makeMesh(`main_rotor_blade_${i}`, bladeGeo, matTrim);
        const tip = makeMesh(`main_rotor_tip_${i}`, bladeTipGeo, matAccent);
        bGroup.add(grip, blade, tip);
        rotorMainPivot.add(bGroup);
    }
    bladeGeo.dispose();
    bladeTipGeo.dispose();
    gripGeo.dispose();

    if (L.hasMastRadar) {
        const radarStem = makeMesh('radar_mast_stem', makeLatheProfile([[0, 0], [0.052 * S, 0], [0.052 * S, 0.24 * S], [0, 0.25 * S]], 10), matMetal);
        radarStem.position.set(0, L.rotorHubY + 0.05 * S, L.rotorHubZ);
        fuselagePivot.add(radarStem);

        const radarPivot = markNamedPart(mountPivotAtLocal('radar_dome_pivot', fuselagePivot, [0, L.rotorHubY + 0.26 * S, L.rotorHubZ], {
            role: 'radar_spin', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 16, spinAxis: 'y' }
        }));
        const domeGeo = makeLatheProfile([
            [0, -0.02 * S], [L.rRadar * 0.72, -0.02 * S], [L.rRadar, 0.05 * S],
            [L.rRadar, 0.14 * S], [L.rRadar * 0.78, 0.22 * S], [0, 0.25 * S]
        ], 10);
        const domeMesh = makeMesh('mast_radar_dome', domeGeo, matArmor);
        const radarBand = makeMesh('mast_radar_band', makeLatheProfile([
            [0, 0.06 * S], [L.rRadar * 1.02, 0.06 * S], [L.rRadar * 1.02, 0.13 * S], [0, 0.13 * S]
        ], 10), matTrim);
        const radarBeacon = makeMesh('mast_radar_beacon', makeLatheProfile([[0, 0], [0.035 * S, 0], [0.028 * S, 0.05 * S], [0, 0.055 * S]], 8), matGlow, false);
        radarBeacon.position.set(0, 0.24 * S, 0);
        radarPivot.add(domeMesh, radarBand, radarBeacon);
        domeGeo.dispose();
    }

    if (L.hasReconPods) {
        const podGeo = makeLatheProfile([
            [0, -0.52 * S], [L.rPod * 0.65, -0.48 * S], [L.rPod, -0.34 * S],
            [L.rPod, 0.36 * S], [L.rPod * 0.88, 0.48 * S], [0, 0.50 * S]
        ], 14);
        podGeo.rotateX(Math.PI * 0.5);
        const podFaceGeo = makeRecessedPanel(L.rPod * 1.5, L.rPod * 1.5, 0.06 * S, 0.022 * S, 0.032 * S, 0.006 * S, { upAxis: '+z' });

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const wingPts = [
                [sgn * 0.54 * S, 0.94 * S, -0.46 * S],
                [sgn * 1.46 * S, 0.86 * S, -0.56 * S]
            ];
            const wingGeo = makeLoftSurface(wingPts, [
                { t: 0.0, profile: 'airfoil', thickness: 0.12 * S, chord: 0.68 * S },
                { t: 1.0, profile: 'airfoil', thickness: 0.075 * S, chord: 0.42 * S }
            ], { tubularSeg: 8, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true });
            fuselagePivot.add(markNamedPart(makeMesh(`stub_wing_${tag}`, wingGeo, matArmor)));
            wingGeo.dispose();

            makeStrutBetween(`pod_pylon_${tag}`, [sgn * 1.18 * S, 0.87 * S, -0.52 * S], [sgn * 1.18 * S, 0.64 * S, -0.52 * S], 0.036 * S, matTrim, { embed: 0.025 * S, parent: fuselagePivot });
            const pod = markNamedPart(makeMesh(`recon_pod_${tag}`, podGeo, matTrim));
            pod.position.set(sgn * 1.18 * S, 0.62 * S, -0.50 * S);
            const podFace = makeMesh(`recon_pod_face_${tag}`, podFaceGeo, matMetal);
            podFace.position.set(sgn * 1.18 * S, 0.62 * S, -0.02 * S);
            const tipLight = makeMesh(`wingtip_nav_${tag}`, makeRoundedBox(0.055 * S, 0.048 * S, 0.12 * S, 0.012 * S, 1, 2.4), sgn > 0 ? matNavRed : matNavGreen, false);
            tipLight.position.set(sgn * 1.48 * S, 0.86 * S, -0.54 * S);
            fuselagePivot.add(pod, podFace, tipLight);
        }
        podGeo.dispose();
        podFaceGeo.dispose();
    }

    const winchHousing = makeMesh('side_rescue_winch_l', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.16 * S, 0.28 * S, 0.024 * S, 2, 2.4)), matAccent);
    winchHousing.position.set(0.68 * S, 1.24 * S, -0.34 * S);
    const winchDrum = makeMesh('winch_drum_l', makeLatheProfile([[0, -0.07 * S], [0.062 * S, -0.07 * S], [0.062 * S, 0.07 * S], [0, 0.07 * S]], 10), matMetal);
    winchDrum.rotation.z = -Math.PI * 0.5;
    winchDrum.position.set(0.76 * S, 1.22 * S, -0.34 * S);
    const pitotBoom = makeMesh('pitot_probe_r', makeTaperedTube([[-0.56 * S, 0.82 * S, 0.72 * S], [-0.66 * S, 0.82 * S, 1.38 * S]], [0.024 * S, 0.010 * S], 8, 8, { capEnds: true }), matChrome);
    const vhfWhip = makeMesh('ventral_vhf_antenna', makeTaperedTube([[0, 0.96 * S, -1.85 * S], [0, 0.64 * S, -2.18 * S]], [0.016 * S, 0.008 * S], 6, 8, { capEnds: true }), matTrim);
    fuselagePivot.add(winchHousing, winchDrum, pitotBoom, vhfWhip);

    const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', fuselagePivot, [0, L.chinTurretY, L.chinTurretZ], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-120, 120] }
    }));
    const gimbalBase = makeMesh('chin_gimbal_base', makeLatheProfile([[0, 0], [0.15 * S, 0], [0.16 * S, 0.08 * S], [0.12 * S, 0.14 * S], [0, 0.14 * S]], 12), matTrim);
    const gimbalYoke = makeMesh('chin_gimbal_yoke', makeRoundedBox(0.28 * S, 0.16 * S, 0.16 * S, 0.02 * S, 2, 2.4), matArmor);
    gimbalYoke.position.set(0, -0.08 * S, 0);
    turretPivot.add(gimbalBase, gimbalYoke);

    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretPivot, [0, -0.10 * S, 0.04 * S], {
        role: 'turret_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-12, 42] }
    }));
    const flirBall = makeMesh('chin_flir_housing', makeLatheProfile([
        [0, -0.11 * S], [0.09 * S, -0.09 * S], [0.12 * S, 0], [0.09 * S, 0.09 * S], [0, 0.11 * S]
    ], 12), matTrim);
    const flirLens = makeMesh('chin_flir_lens', makeLatheProfile([[0, 0], [0.056 * S, 0], [0.052 * S, 0.04 * S], [0, 0.045 * S]], 12), matOptic);
    flirLens.rotation.x = Math.PI * 0.5;
    flirLens.position.set(0.04 * S, 0, 0.095 * S);
    barrelPitchPivot.add(flirBall, flirLens);

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [-0.06 * S, -0.02 * S, 0.06 * S], {
        role: 'weapon_recoil', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-0.06 * S, 0] }
    }));
    const recoilOffset = makeOffsetGroup(recoilPivot, 'recoil_offset', { pos: [0, 0, 0] });
    const barrelMesh = makeMesh('chin_autocannon_barrel', makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.022 * S, L.chinBarrelLen * 0.84],
        [0.032 * S, L.chinBarrelLen * 0.88], [0.030 * S, L.chinBarrelLen], [0, L.chinBarrelLen]
    ], 10), matMetal);
    barrelMesh.rotation.x = Math.PI * 0.5;
    recoilOffset.add(barrelMesh);

    mountSurfaceDecal('livery_flank_l', fuseMesh, decalSideMat, [0.76 * S, 0.34 * S], {
        face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [-0.46 * S, 0.02 * S], parent: fuselagePivot
    });
    mountSurfaceDecal('livery_flank_r', fuseMesh, decalSideMat, [0.76 * S, 0.34 * S], {
        face: '-x', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0.46 * S, 0.02 * S], parent: fuselagePivot
    });
    mountSurfaceDecal('boom_stencil_l', boomMesh, decalBoomMat, [0.64 * S, 0.14 * S], {
        face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0], parent: fuselagePivot
    });
    mountSurfaceDecal('boom_stencil_r', boomMesh, decalBoomMat, [0.64 * S, 0.14 * S], {
        face: '-x', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0], parent: fuselagePivot
    });

    addSocket('driver_seat', fuselagePivot, cockpit.driverSeatPos, [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', recoilOffset, [0, 0, L.chinBarrelLen + 0.02 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('thruster_fx_1', fuselagePivot, [0.28 * S, 1.38 * S, -1.58 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', fuselagePivot, [-0.28 * S, 1.38 * S, -1.58 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addCollider({ name: 'col_chopper_fuselage', type: 'box', parentNode: fuselagePivot, center: [0, 1.02 * S, 0.24 * S], halfExtents: [0.72 * S, 0.58 * S, 1.78 * S], layer: 'vehicle' });
    addCollider({ name: 'col_chopper_tail_boom', type: 'box', parentNode: fuselagePivot, center: [0, 1.18 * S, (L.tailEndZ - 1.35 * S) * 0.5], halfExtents: [0.24 * S, 0.36 * S, Math.abs(L.tailEndZ + 1.35 * S) * 0.5], layer: 'vehicle' });
    addCollider({ name: 'col_chopper_skids', type: 'box', parentNode: fuselagePivot, center: [0, 0.24 * S, 0.26 * S], halfExtents: [0.84 * S, 0.24 * S, 1.36 * S], layer: 'vehicle' });
    addCollider({ name: 'col_chopper_rotor_disk', type: 'box', parentNode: fuselagePivot, center: [0, L.rotorHubY + 0.06 * S, L.rotorHubZ], halfExtents: [L.rRotor, 0.14 * S, L.rRotor], layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            wingSpan: Number(L.rotorSpan.toFixed(4)),
            wheelRadius: Number(L.rSkid.toFixed(4))
        }
    });
}