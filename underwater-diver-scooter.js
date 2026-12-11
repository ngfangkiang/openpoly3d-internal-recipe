// Asset: underwater_diver_scooter | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (Z-axis shrouded propulsor)
// Features: Hydrodynamic lofted hull, spinning pitched propeller, twin swept handlebars, dive computer HUD, optional dive planes & aux torch pod

export const meta = {
    id: 'underwater_diver_scooter',
    name: 'Underwater Diver Scooter',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'propulsion_vehicle', 'diver_gear'],
    sceneTags: ['underwater', 'scooter', 'dpv', 'diver', 'submersible', 'propeller', 'marine', 'vehicle'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rescue_yellow', options: ['rescue_yellow', 'deep_cobalt', 'tactical_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeCount: { type: 'number', group: 'proportion', default: 4, min: 3, max: 6, step: 1 },
        hasDiveFins: { type: 'boolean', group: 'structure', default: true },
        hasAuxLightPod: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Rescue Yellow DPV', values: { colorway: 'rescue_yellow', accentColor: '', bladeCount: 4, hasDiveFins: true, hasAuxLightPod: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 3-Blade Snorkel', values: { colorway: 'deep_cobalt', accentColor: '', bladeCount: 3, hasDiveFins: false, hasAuxLightPod: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 6-Blade Deep DPV', values: { colorway: 'tactical_slate', accentColor: '', bladeCount: 6, hasDiveFins: true, hasAuxLightPod: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Abyssal Dive', values: { colorway: 'deep_cobalt', accentColor: '#00E5FF', bladeCount: 5, hasDiveFins: true, hasAuxLightPod: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Streamlined Stealth DPV', values: { colorway: 'tactical_slate', accentColor: '#FF9E2C', bladeCount: 4, hasDiveFins: false, hasAuxLightPod: true, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['deep_sea_mini_sub', 'diver_oxygen_tank_rack', 'underwater_sonar_beacon', 'marine_salvage_rov'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rescue_yellow', 'deep_cobalt', 'tactical_slate'], 'rescue_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeCount = clampInt(options.bladeCount, 3, 6, 4);
    const hasDiveFins = options.hasDiveFins !== undefined ? Boolean(options.hasDiveFins) : true;
    const hasAuxLightPod = options.hasAuxLightPod !== undefined ? Boolean(options.hasAuxLightPod) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeCount, hasDiveFins, hasAuxLightPod, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        rescue_yellow: { hull: '#F2B705', trim: '#252B34', metal: '#B8C4D0', prop: '#D9532F', glow: '#00E5FF', stripe: '#1E232B' },
        deep_cobalt: { hull: '#2663C8', trim: '#202630', metal: '#C6D2DE', prop: '#F2A900', glow: '#00E5FF', stripe: '#F5F8FC' },
        tactical_slate: { hull: '#44505E', trim: '#1D222A', metal: '#9BA8B6', prop: '#FF8C24', glow: '#FF9E2C', stripe: '#D4A24C' }
    };
    const pal = PALETTES[colorway] || PALETTES.rescue_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        hullY: 0.255 * S,
        hullFrontZ: 0.56 * S,
        hullRearZ: -0.22 * S,
        rHullX: 0.175 * S,
        rHullY: 0.162 * S,
        shroudZ: -0.36 * S,
        shroudLen: 0.24 * S,
        rShroudIn: 0.132 * S,
        rShroudOut: 0.162 * S,
        rotorZ: -0.36 * S,
        rPropHub: 0.042 * S,
        rPropBlade: 0.118 * S,
        skidY: 0.022 * S,
        skidHalfX: 0.135 * S,
        handleZ: -0.18 * S,
        handleOutX: 0.305 * S,
        handleGripZ: -0.31 * S,
        consoleY: 0.435 * S,
        consoleZ: -0.02 * S,
        rCompass: 0.046 * S,
        rHeadlamp: 0.068 * S
    });

    // Materials (5-tier roughness ladder, >= 0.24 spread, radial_z on spinning propeller)
    const matHull = makeMat('mat_dpv_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.36, metalness: 0.08,
        clearcoat: 0.38, clearcoatRoughness: 0.22, microKind: 'panel_lines'
    });
    const matRubber = makeMat('mat_dpv_rubber', 'secondary_trim', {
        color: pal.trim, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matGrip = makeMat('mat_dpv_grip', 'secondary_trim', {
        color: '#2A303A', roughness: 0.88, metalness: 0.03, microKind: 'knurled_grip'
    });
    const matMetal = makeMat('mat_dpv_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88
    });
    const matProp = makeMat('mat_dpv_propeller', 'metal_hardware', {
        color: pal.prop, roughness: 0.28, metalness: 0.42, hdrMetalness: 0.72, aoAxis: 'radial_z'
    });
    const matGlass = makeMat('mat_dpv_glass', 'glass_clear', {
        color: '#9EE4FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_dpv_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matHeadlamp = makeMat('mat_dpv_headlamp', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.10, metalness: 0.06,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.85 : 0.42,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.42,
        nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.85
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rescue_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dpv_hull) matByName.mat_dpv_hull.color.set(p.hull);
        if (matByName.mat_dpv_rubber) matByName.mat_dpv_rubber.color.set(p.trim);
        if (matByName.mat_dpv_metal) matByName.mat_dpv_metal.color.set(p.metal);
        if (matByName.mat_dpv_propeller) matByName.mat_dpv_propeller.color.set(p.prop);
        if (matByName.mat_dpv_emissive) {
            matByName.mat_dpv_emissive.color.set(g);
            setDayEmissive(matByName.mat_dpv_emissive, g, 0.30);
            setNightEmissive(matByName.mat_dpv_emissive, g, 1.55);
        }
    });

    // 1. Primary Hydrodynamic Pressure Hull (Lofted along +Z)
    const hullPath = [
        [0, L.hullY, L.hullRearZ - 0.12 * S],
        [0, L.hullY, L.hullRearZ],
        [0, L.hullY, 0.04 * S],
        [0, L.hullY, 0.32 * S],
        [0, L.hullY, 0.48 * S],
        [0, L.hullY, L.hullFrontZ]
    ];
    const hullStations = [
        { t: 0.00, profile: 'circle', scaleX: 0.056 * S, scaleY: 0.056 * S },
        { t: 0.18, profile: 'circle', scaleX: 0.125 * S, scaleY: 0.118 * S },
        { t: 0.45, profile: 'circle', scaleX: L.rHullX, scaleY: L.rHullY },
        { t: 0.72, profile: 'circle', scaleX: L.rHullX * 0.96, scaleY: L.rHullY * 0.95 },
        { t: 0.90, profile: 'circle', scaleX: 0.122 * S, scaleY: 0.118 * S },
        { t: 1.00, profile: 'circle', scaleX: 0.068 * S, scaleY: 0.068 * S }
    ];
    const hullGeo = makeLoftSurface(hullPath, hullStations, {
        tubularSeg: 20, radialSeg: 20, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const hullMesh = markNamedPart(makeMesh('scooter_hull_main', hullGeo, matHull));
    animGroup.add(hullMesh);

    // Hull Identification & Marine Stripe Decals on Flanks (+X and -X)
    const matHullDecal = makeCanvasDecal('mat_dpv_flank_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.fillRect(16, h * 0.18, w - 32, h * 0.16);
        ctx2d.fillRect(16, h * 0.72, w - 32, h * 0.10);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('DPV-09', w * 0.5, h * 0.52, w - 48);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.05 });

    mountSurfaceDecal('scooter_flank_decal_l', hullMesh, matHullDecal, [0.24 * S, 0.10 * S], {
        face: '+x', offsetUV: [0.16 * S, 0.0], surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
    });
    mountSurfaceDecal('scooter_flank_decal_r', hullMesh, matHullDecal, [0.24 * S, 0.10 * S], {
        face: '-x', offsetUV: [-0.16 * S, 0.0], surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
    });

    // Rubberized Nose Bumper Collar & Recessed LED Headlamp
    const noseBumperGeo = makeLatheProfile([
        [0.068 * S, -0.055 * S], [0.145 * S, -0.055 * S], [0.152 * S, -0.025 * S],
        [0.132 * S, 0.020 * S], [0.092 * S, 0.042 * S], [0.064 * S, 0.042 * S], [0.064 * S, -0.055 * S]
    ], 18);
    noseBumperGeo.rotateX(Math.PI * 0.5);
    const noseBumper = markNamedPart(makeMesh('scooter_nose_bumper', noseBumperGeo, matRubber));
    noseBumper.position.set(0, L.hullY, L.hullFrontZ - 0.03 * S);
    animGroup.add(noseBumper);

    const lampBezelGeo = makeLatheProfile([
        [0.054 * S, -0.015 * S], [L.rHeadlamp + 0.012 * S, -0.015 * S],
        [L.rHeadlamp + 0.012 * S, 0.022 * S], [0.058 * S, 0.026 * S], [0.054 * S, -0.015 * S]
    ], 16);
    lampBezelGeo.rotateX(Math.PI * 0.5);
    const lampBezel = markNamedPart(makeMesh('scooter_headlamp_bezel', lampBezelGeo, matMetal));
    lampBezel.position.set(0, L.hullY, L.hullFrontZ + 0.004 * S);
    animGroup.add(lampBezel);

    const lampCoreGeo = makeLatheProfile([
        [0, 0], [0.056 * S, 0], [0.052 * S, 0.012 * S], [0, 0.018 * S]
    ], 14);
    lampCoreGeo.rotateX(Math.PI * 0.5);
    const lampCore = markNamedPart(makeMesh('scooter_headlamp_core', lampCoreGeo, matHeadlamp, false));
    lampCore.position.set(0, L.hullY, L.hullFrontZ + 0.006 * S);
    animGroup.add(lampCore);

    const lampLensGeo = makeLatheProfile([
        [0, 0.010 * S], [0.058 * S, 0.008 * S], [0.054 * S, 0.022 * S], [0.030 * S, 0.032 * S], [0, 0.035 * S]
    ], 14);
    lampLensGeo.rotateX(Math.PI * 0.5);
    const lampLens = markNamedPart(makeMesh('scooter_headlamp_lens', lampLensGeo, matGlass, false));
    lampLens.position.set(0, L.hullY, L.hullFrontZ + 0.012 * S);
    animGroup.add(lampLens);

    // Mid-Hull Locking Seam Band & Chunky Quick-Release Clasps (1.5x vinyl hardware)
    const seamBandGeo = makeLatheProfile([
        [L.rHullX - 0.012 * S, -0.024 * S], [L.rHullX + 0.008 * S, -0.020 * S],
        [L.rHullX + 0.008 * S, 0.020 * S], [L.rHullX - 0.012 * S, 0.024 * S], [L.rHullX - 0.012 * S, -0.024 * S]
    ], 20, [1.0, 1.0, L.rHullY / L.rHullX]);
    seamBandGeo.rotateX(Math.PI * 0.5);
    const seamBand = makeMesh('scooter_hull_seam_band', seamBandGeo, matRubber);
    seamBand.position.set(0, L.hullY, 0.25 * S);
    animGroup.add(seamBand);

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.058 * S, 0.092 * S, 0.008 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const clasp = makeMesh(`scooter_hull_clasp_${sgn > 0 ? 'l' : 'r'}`, claspGeo, matMetal);
        clasp.position.set(sgn * (L.rHullX + 0.004 * S), L.hullY + 0.015 * S, 0.25 * S);
        animGroup.add(clasp);
    }
    claspGeo.dispose();

    // 2. Rear Kort-Nozzle Propulsor Shroud, Stators & Protective Safety Grille
    const halfShroud = L.shroudLen * 0.5;
    const shroudGeo = makeLatheProfile([
        [L.rShroudIn, -halfShroud],
        [L.rShroudOut - 0.006 * S, -halfShroud],
        [L.rShroudOut, -halfShroud * 0.65],
        [L.rShroudOut, halfShroud * 0.65],
        [L.rShroudOut - 0.008 * S, halfShroud],
        [L.rShroudIn + 0.004 * S, halfShroud],
        [L.rShroudIn - 0.004 * S, 0],
        [L.rShroudIn, -halfShroud]
    ], 24);
    shroudGeo.rotateX(Math.PI * 0.5);
    const shroudMesh = markNamedPart(makeMesh('scooter_prop_shroud', shroudGeo, matHull));
    shroudMesh.position.set(0, L.hullY, L.shroudZ);
    animGroup.add(shroudMesh);

    const shroudLipGeo = makeLatheProfile([
        [L.rShroudIn - 0.002 * S, -0.018 * S], [L.rShroudOut + 0.005 * S, -0.018 * S],
        [L.rShroudOut + 0.005 * S, 0.018 * S], [L.rShroudIn - 0.002 * S, 0.018 * S], [L.rShroudIn - 0.002 * S, -0.018 * S]
    ], 22);
    shroudLipGeo.rotateX(Math.PI * 0.5);
    const shroudLipRear = makeMesh('scooter_shroud_lip_rear', shroudLipGeo, matRubber);
    shroudLipRear.position.set(0, L.hullY, L.shroudZ - halfShroud + 0.014 * S);
    animGroup.add(shroudLipRear);

    // 4 Stator Struts bridging rear motor housing to Kort-nozzle shroud
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const cx = Math.cos(ang);
        const cy = Math.sin(ang);
        makeStrutBetween(
            `scooter_stator_strut_${i + 1}`,
            [cx * 0.048 * S, L.hullY + cy * 0.048 * S, L.shroudZ + 0.075 * S],
            [cx * (L.rShroudIn + 0.012 * S), L.hullY + cy * (L.rShroudIn + 0.012 * S), L.shroudZ + 0.055 * S],
            [0.014 * S, 0.012 * S],
            matMetal,
            { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
        );
    }

    // Rear Diver Safety Grille (Crossbars + Concentric Guard Ring)
    const guardZ = L.shroudZ - halfShroud + 0.012 * S;
    const guardRingGeo = new THREE.TorusGeometry(L.rShroudIn * 0.56, 0.007 * S, 8, 18);
    const guardRing = makeMesh('scooter_safety_grille_ring', guardRingGeo, matRubber);
    guardRing.position.set(0, L.hullY, guardZ);
    animGroup.add(guardRing);
    guardRingGeo.dispose();

    const grilleBarGeo = makeRoundedBox(L.rShroudIn * 2.04, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.4);
    const grilleBarH = makeMesh('scooter_safety_grille_h', grilleBarGeo, matRubber);
    grilleBarH.position.set(0, L.hullY, guardZ);
    const grilleBarV = makeMesh('scooter_safety_grille_v', grilleBarGeo, matRubber);
    grilleBarV.position.set(0, L.hullY, guardZ);
    grilleBarV.rotation.z = Math.PI * 0.5;
    animGroup.add(grilleBarH, grilleBarV);
    grilleBarGeo.dispose();

    // 3. Spinning Multi-Blade Propeller (Zeroed rotor_pivot, radial_z AO, 0% eccentricity)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.hullY, L.rotorZ], {
        role: 'propeller_rotor', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 160, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const propHubGeo = makeLatheProfile([
        [0, -0.068 * S], [0.022 * S, -0.060 * S], [L.rPropHub, -0.028 * S],
        [L.rPropHub, 0.044 * S], [0.032 * S, 0.060 * S], [0, 0.060 * S]
    ], 14);
    propHubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('scooter_prop_hub', propHubGeo, matMetal)));

    const bladeProfile = [
        [0.00, 0.016 * S],
        [L.rPropBlade * 0.35, 0.032 * S],
        [L.rPropBlade * 0.78, 0.036 * S],
        [L.rPropBlade, 0.018 * S],
        [L.rPropBlade * 0.94, -0.016 * S],
        [L.rPropBlade * 0.52, -0.024 * S],
        [0.00, -0.014 * S]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladeProfile, 0.012 * S, 0.003 * S, {
        axis: 'z', bevelSegments: 1, cornerRadius: 0.006 * S
    }));
    for (let b = 0; b < bladeCount; b++) {
        const bAngle = (b / bladeCount) * Math.PI * 2;
        const bladeHolder = new THREE.Group();
        bladeHolder.name = `scooter_prop_blade_holder_${b + 1}`;
        bladeHolder.rotation.z = bAngle;
        const bladeMesh = makeMesh(`scooter_prop_blade_${b + 1}`, bladeGeo, matProp);
        bladeMesh.position.set(L.rPropHub * 0.62, 0, 0);
        bladeMesh.rotation.x = 0.44;
        bladeHolder.add(bladeMesh);
        rotorPivot.add(bladeHolder);
    }
    bladeGeo.dispose();

    // 4. Integrated Lower Deck Skid Cradle (Solid y = 0 Ground Contact)
    const skidGeo = makeRoundedBox(0.044 * S, 0.044 * S, 0.66 * S, 0.014 * S, 2, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const skid = markNamedPart(makeMesh(`scooter_deck_skid_${tag}`, skidGeo, matRubber));
        skid.position.set(sgn * L.skidHalfX, L.skidY, 0.05 * S);
        animGroup.add(skid);

        makeStrutBetween(
            `scooter_skid_strut_f_${tag}`,
            [sgn * L.skidHalfX, L.skidY + 0.012 * S, 0.28 * S],
            [sgn * (L.rHullX * 0.54), L.hullY - L.rHullY * 0.62, 0.24 * S],
            [0.015 * S, 0.014 * S],
            matMetal,
            { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
        );
        makeStrutBetween(
            `scooter_skid_strut_r_${tag}`,
            [sgn * L.skidHalfX, L.skidY + 0.012 * S, -0.18 * S],
            [sgn * (L.rHullX * 0.46), L.hullY - L.rHullY * 0.56, -0.14 * S],
            [0.015 * S, 0.014 * S],
            matMetal,
            { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
        );
    }
    skidGeo.dispose();

    // 5. Twin Swept Diver Handlebars, Ergonomic Knurled Grips, Triggers & Handguards
    const clampGeo = makeRoundedBox(0.060 * S, 0.064 * S, 0.095 * S, 0.012 * S, 2, 2.5);
    const gripGeo = makeLatheProfile([
        [0, -0.072 * S], [0.025 * S, -0.072 * S], [0.027 * S, -0.058 * S],
        [0.022 * S, 0], [0.027 * S, 0.058 * S], [0.025 * S, 0.072 * S], [0, 0.072 * S]
    ], 12);
    const triggerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.052 * S, 0.028 * S, 0.005 * S, 1, 2.4));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const clampBlock = makeMesh(`scooter_handle_clamp_${tag}`, clampGeo, matMetal);
        clampBlock.position.set(sgn * (L.rHullX * 0.80), L.hullY + 0.045 * S, L.handleZ + 0.08 * S);
        animGroup.add(clampBlock);

        const armPts = [
            [sgn * (L.rHullX * 0.72), L.hullY + 0.045 * S, L.handleZ + 0.08 * S],
            [sgn * (L.handleOutX * 0.82), L.hullY + 0.055 * S, L.handleZ - 0.03 * S],
            [sgn * L.handleOutX, L.hullY + 0.042 * S, L.handleGripZ]
        ];
        const armMesh = markNamedPart(makeMesh(
            `scooter_handle_arm_${tag}`,
            makeTaperedTube(armPts, [0.021 * S, 0.019 * S, 0.018 * S], 12, 10),
            matMetal
        ));
        animGroup.add(armMesh);

        const gripMesh = markNamedPart(makeMesh(`scooter_handle_grip_${tag}`, gripGeo, matGrip));
        gripMesh.position.set(sgn * L.handleOutX, L.hullY - 0.012 * S, L.handleGripZ);
        gripMesh.rotation.x = 0.14;
        animGroup.add(gripMesh);

        const trigger = makeMesh(`scooter_trigger_${tag}`, triggerGeo, matProp);
        trigger.position.set(sgn * (L.handleOutX - 0.008 * S), L.hullY - 0.006 * S, L.handleGripZ + 0.030 * S);
        trigger.rotation.x = -0.18;
        animGroup.add(trigger);

        const guardPts = [
            [sgn * L.handleOutX, L.hullY + 0.054 * S, L.handleGripZ],
            [sgn * (L.handleOutX + 0.012 * S), L.hullY + 0.045 * S, L.handleGripZ + 0.068 * S],
            [sgn * (L.handleOutX + 0.012 * S), L.hullY - 0.065 * S, L.handleGripZ + 0.062 * S],
            [sgn * L.handleOutX, L.hullY - 0.082 * S, L.handleGripZ - 0.004 * S]
        ];
        animGroup.add(makeMesh(`scooter_handguard_${tag}`, makeTaperedTube(guardPts, 0.009 * S, 12, 8), matRubber));
    }
    clampGeo.dispose();
    gripGeo.dispose();
    triggerGeo.dispose();

    // 6. Top Dorsal Console, Angled Dive Computer HUD, Analog Compass & Carry Handle
    const consoleMesh = markNamedPart(makeMesh(
        'scooter_dorsal_console',
        bakeConvexEdgeHighlight(makeRoundedBox(0.185 * S, 0.095 * S, 0.34 * S, 0.024 * S, 2, 2.5)),
        matRubber
    ));
    consoleMesh.position.set(0, L.consoleY, L.consoleZ);
    animGroup.add(consoleMesh);

    // Rear-Facing OLED Depth/Speed Telemetry Display (Full-bleed behind bezel)
    const matHudScreen = makeCanvasDecal('mat_dpv_hud_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0B1622';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 46px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('18.4m', 24, 70, w - 48);
        ctx2d.fillStyle = '#E8F4FA';
        ctx2d.font = 'bold 30px monospace';
        ctx2d.fillText('SPD 3.2 kt', 24, 126, w - 48);
        ctx2d.fillStyle = '#3FB950';
        ctx2d.fillRect(24, 160, 150, 26);
        ctx2d.strokeStyle = '#E8F4FA';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(24, 160, 204, 26);
        ctx2d.fillStyle = '#9BC2D8';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('BAT 82%', 24, 224, w - 48);
    }, {
        width: 256, height: 256, transparent: false, roughness: 0.14, metalness: 0.06,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('scooter_hud_display', consoleMesh, matHudScreen, [0.135 * S, 0.062 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Top Circular Analog Dive Compass (clipCircle + shape: 'circle')
    const compassBaseGeo = makeLatheProfile([
        [0, 0], [L.rCompass + 0.010 * S, 0], [L.rCompass + 0.006 * S, 0.022 * S],
        [L.rCompass, 0.026 * S], [0, 0.026 * S]
    ], 18);
    const compassBase = markNamedPart(makeMesh('scooter_compass_bezel', compassBaseGeo, matMetal));
    compassBase.position.set(0, L.consoleY + 0.044 * S, L.consoleZ + 0.055 * S);
    animGroup.add(compassBase);

    const matCompassDial = makeCanvasDecal('mat_dpv_compass_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121A24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE6F0';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.fillStyle = '#FF3B30';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.58, h * 0.50);
        ctx2d.lineTo(w * 0.42, h * 0.50);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#E8F2FA';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.84);
        ctx2d.lineTo(w * 0.58, h * 0.50);
        ctx2d.lineTo(w * 0.42, h * 0.50);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('N', w * 0.5, h * 0.14, 48);
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.14, metalness: 0.06,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('scooter_compass_dial', compassBase, matCompassDial, [L.rCompass * 1.78, L.rCompass * 1.78], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Forward Dorsal Carry Handle
    const carryPts = [
        [0, L.hullY + L.rHullY * 0.82, 0.18 * S],
        [0, L.hullY + L.rHullY + 0.068 * S, 0.21 * S],
        [0, L.hullY + L.rHullY + 0.068 * S, 0.36 * S],
        [0, L.hullY + L.rHullY * 0.76, 0.39 * S]
    ];
    animGroup.add(markNamedPart(makeMesh('scooter_carry_handle', makeTaperedTube(carryPts, 0.016 * S, 14, 10), matRubber)));

    // Compact Battery Charge LED Bar (Asymmetric Accent on Port Side of Console)
    const ledBar = makeMesh('scooter_battery_led_bar', makeRoundedBox(0.014 * S, 0.018 * S, 0.11 * S, 0.004 * S, 1, 2.4), matGlow, false);
    ledBar.position.set(0.094 * S, L.consoleY + 0.012 * S, L.consoleZ - 0.04 * S);
    animGroup.add(ledBar);

    // Port-Side Stainless Tether D-Ring & Ballast Trim Pod (Hero Asymmetry)
    const tetherBoss = makeMesh('scooter_tether_boss_l', makeRoundedBox(0.036 * S, 0.044 * S, 0.064 * S, 0.008 * S, 1, 2.4), matMetal);
    tetherBoss.position.set(L.rHullX * 0.86, L.hullY + 0.075 * S, 0.04 * S);
    const dRingGeo = new THREE.TorusGeometry(0.026 * S, 0.006 * S, 8, 14);
    const dRing = makeMesh('scooter_tether_dring_l', dRingGeo, matMetal);
    dRing.position.set(L.rHullX * 0.98, L.hullY + 0.075 * S, 0.04 * S);
    dRing.rotation.y = Math.PI * 0.5;
    animGroup.add(tetherBoss, dRing);
    dRingGeo.dispose();

    // 7. Structure Knob 1: Articulated Lateral Hydrofoil Dive Planes (`hasDiveFins`)
    if (hasDiveFins) {
        const wingletGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.068 * S, 0.105 * S, 0.005 * S, 1, 2.4));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const finPivot = markNamedPart(mountPivotAtLocal(`fin_${tag}_pivot`, animGroup, [sgn * (L.rHullX * 0.88), L.hullY - 0.015 * S, 0.06 * S], {
                role: 'dive_plane', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-28, 28] }
            }));
            const finPath = [
                [-sgn * 0.018 * S, 0, 0],
                [sgn * 0.085 * S, -0.008 * S, -0.025 * S],
                [sgn * 0.165 * S, -0.014 * S, -0.055 * S]
            ];
            const finStations = [
                { t: 0.0, profile: 'airfoil', chord: 0.155 * S, thickness: 0.024 * S },
                { t: 0.6, profile: 'airfoil', chord: 0.125 * S, thickness: 0.018 * S },
                { t: 1.0, profile: 'airfoil', chord: 0.092 * S, thickness: 0.013 * S }
            ];
            const finGeo = makeLoftSurface(finPath, finStations, {
                tubularSeg: 8, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], planarAirfoil: true
            });
            finPivot.add(markNamedPart(makeMesh(`scooter_dive_fin_${tag}`, finGeo, matHull)));

            const winglet = makeMesh(`scooter_fin_winglet_${tag}`, wingletGeo, matRubber);
            winglet.position.set(sgn * 0.168 * S, -0.002 * S, -0.055 * S);
            finPivot.add(winglet);
        }
        wingletGeo.dispose();
    }

    // 8. Structure Knob 2: Asymmetric Starboard Auxiliary Dive Torch / Action Cam Pod (`hasAuxLightPod`)
    if (hasAuxLightPod) {
        const railMount = makeMesh('scooter_aux_rail_r', makeRoundedBox(0.044 * S, 0.032 * S, 0.12 * S, 0.008 * S, 1, 2.4), matMetal);
        railMount.position.set(-L.rHullX * 0.90, L.hullY + 0.088 * S, 0.16 * S);
        animGroup.add(railMount);

        const podBodyGeo = makeLatheProfile([
            [0, -0.075 * S], [0.032 * S, -0.075 * S], [0.038 * S, -0.055 * S],
            [0.038 * S, 0.055 * S], [0.044 * S, 0.075 * S], [0, 0.075 * S]
        ], 14);
        podBodyGeo.rotateX(Math.PI * 0.5);
        const podBody = markNamedPart(makeMesh('scooter_aux_torch_pod', podBodyGeo, matRubber));
        podBody.position.set(-L.rHullX * 1.04, L.hullY + 0.118 * S, 0.18 * S);
        animGroup.add(podBody);

        const podGlowGeo = makeLatheProfile([[0, 0], [0.034 * S, 0], [0.030 * S, 0.010 * S], [0, 0.012 * S]], 12);
        podGlowGeo.rotateX(Math.PI * 0.5);
        const podGlow = makeMesh('scooter_aux_torch_lens', podGlowGeo, matGlow, false);
        podGlow.position.set(-L.rHullX * 1.04, L.hullY + 0.118 * S, 0.256 * S);
        animGroup.add(podGlow);
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('thruster_fx', animGroup, [0, L.hullY, L.shroudZ - halfShroud - 0.01 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('optic_rail', animGroup, [0, L.consoleY + 0.055 * S, L.consoleZ - 0.08 * S], [0, 0, 0], { accepts: ['tool', 'prop_small'] });
    addSocket('underbarrel_slot', animGroup, [0, L.hullY - L.rHullY - 0.01 * S, 0.34 * S], [0, 0, 0], { accepts: ['tool', 'prop_small'] });

    addAutoCollider(hullMesh, { name: 'col_scooter_hull', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(shroudMesh, { name: 'col_scooter_shroud', type: 'box', parentNode: animGroup, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}