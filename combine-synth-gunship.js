// Asset: combine_synth_gunship | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Biomechanical airborne assault gunship with articulated wing-fins, chin pulse turret, rear ducted turbine, and tricycle landing gear.
export const meta = {
    id: 'combine_synth_gunship',
    name: 'Combine Synth Gunship',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'flying_aircraft', 'turret_weapon'],
    sceneTags: ['gunship', 'synth', 'aircraft', 'scifi', 'military', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'synth_slate', options: ['synth_slate', 'citadel_obsidian', 'outland_ochre'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpanScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        hasWingPods: { type: 'boolean', group: 'structure', default: true },
        wingSweep: { type: 'number', group: 'state', default: 0.2, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Patrol Synth', values: { colorway: 'synth_slate', accentColor: '', wingSpanScale: 1.0, hasWingPods: true, wingSweep: 0.2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Recon Scout', values: { colorway: 'outland_ochre', accentColor: '', wingSpanScale: 0.8, hasWingPods: false, wingSweep: 0.4, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Assault', values: { colorway: 'synth_slate', accentColor: '#FF9E2C', wingSpanScale: 1.25, hasWingPods: true, wingSweep: 0.0, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Hunter', values: { colorway: 'citadel_obsidian', accentColor: '#00E5FF', wingSpanScale: 1.05, hasWingPods: true, wingSweep: 0.2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'High-Speed Dive', values: { colorway: 'citadel_obsidian', accentColor: '#FF3B6B', wingSpanScale: 1.15, hasWingPods: false, wingSweep: 0.8, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['combine_synth_dropship', 'combine_strider_walker', 'combine_pulse_turret', 'combine_landing_pad'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        makeFuselageCockpitSection, makeTaperedTube, makeStrutBetween,
        buildVehicleWheel, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['synth_slate', 'citadel_obsidian', 'outland_ochre'], 'synth_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpanScale = clamp(options.wingSpanScale, 0.8, 1.25, 1.0);
    const hasWingPods = options.hasWingPods !== undefined ? Boolean(options.hasWingPods) : true;
    const wingSweep = clamp(options.wingSweep, 0.0, 1.0, 0.2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpanScale, hasWingPods, wingSweep, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        synth_slate: {
            carapace: '#55616D', subSkin: '#3A3E44', trim: '#292F36',
            metal: '#3E4650', membrane: '#7EA8BE', glow: '#00E5FF', warn: '#FF9E2C'
        },
        citadel_obsidian: {
            carapace: '#2D343E', subSkin: '#22262C', trim: '#191D24',
            metal: '#454F5C', membrane: '#5A7F9A', glow: '#00E5FF', warn: '#FF3B6B'
        },
        outland_ochre: {
            carapace: '#7E725E', subSkin: '#4E4438', trim: '#2E2B27',
            metal: '#4B4A46', membrane: '#9FB59B', glow: '#FF9E2C', warn: '#FF4B3E'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.synth_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wingHalfLen = 1.92 * S * wingSpanScale;
    const wingRootX = 0.62 * S;
    const L = strictLayout({
        S,
        wingSpanScale,
        hasWingPods,
        wingSweep,
        fuselageLen: 5.36 * S,
        halfW: 0.76 * S,
        bellyY: 0.94 * S,
        deckY: 1.72 * S,
        tailY: 1.38 * S,
        rearRotorZ: -2.46 * S,
        rShroud: 0.44 * S,
        wingRootX,
        wingY: 1.48 * S,
        wingRootZ: 0.34 * S,
        wingHalfLen,
        wingSpan: (wingRootX + wingHalfLen) * 2,
        turretZ: 1.94 * S,
        turretBaseY: 0.96 * S,
        rWheel: 0.19 * S,
        tireW: 0.13 * S,
        gearFrontZ: 1.06 * S,
        gearRearZ: -0.58 * S,
        gearRearX: 0.86 * S
    });

    const matCarapace = makeMat('mat_synth_carapace', 'primary_surface', {
        color: pal.carapace, roughness: 0.42, metalness: 0.24, hdrMetalness: 0.52,
        hdrClearcoat: 0.58, microKind: 'panel_lines'
    });
    const matSubSkin = makeMat('mat_synth_subskin', 'organic_skin', {
        color: pal.subSkin, roughness: 0.64, metalness: 0.08, microKind: 'hide_wrinkle'
    });
    const matTrim = makeMat('mat_synth_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.08, microKind: 'carbon_weave'
    });
    const matMetal = makeMat('mat_synth_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matChrome = makeMat('mat_synth_chrome', 'metal_hardware', {
        color: '#C2CDD8', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matTire = makeMat('mat_synth_tire', 'secondary_trim', {
        color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_synth_rim', 'metal_hardware', {
        color: '#8894A2', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_synth_rotor', 'metal_hardware', {
        color: '#5C6570', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_synth_caliper', 'primary_surface', {
        color: pal.warn, roughness: 0.30, metalness: 0.22, aoAxis: 'radial_x'
    });
    const matMembrane = makeMat('mat_synth_membrane', 'glass_clear', {
        color: pal.membrane, roughness: 0.18, metalness: 0.18,
        transparent: true, opacity: 0.64, side: THREE.FrontSide, depthWrite: false
    });
    const matOpticGlass = makeMat('mat_synth_optic_glass', 'glass_clear', {
        color: '#9AD8F5', roughness: 0.08, metalness: 0.18,
        transparent: true, opacity: 0.56, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_synth_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matWarn = makeMat('mat_synth_warn', 'emissive_core', {
        color: pal.warn, roughness: 0.14, metalness: 0.05,
        emissive: pal.warn, emissiveIntensity: nightMode ? 1.40 : 0.25,
        dayEmissive: pal.warn, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.warn, nightEmissiveIntensity: 1.40, nightUseAccent: false
    });

    const matHullDecal = makeCanvasDecal('mat_synth_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#DCE6F0';
        ctx.fillStyle = '#DCE6F0';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(w * 0.18, h * 0.22);
        ctx.lineTo(w * 0.82, h * 0.22);
        ctx.lineTo(w * 0.68, h * 0.78);
        ctx.lineTo(w * 0.32, h * 0.78);
        ctx.closePath();
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.48, w * 0.13, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#1E242C';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.48, w * 0.055, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FF9E2C';
        ctx.fillRect(w * 0.16, h * 0.84, w * 0.68, h * 0.07);
        ctx.fillStyle = '#DCE6F0';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('SYNTH-07', w * 0.5, h * 0.16, w * 0.82);
    }, { width: 512, height: 512, roughness: 0.45, metalness: 0.15, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.synth_slate;
        const gx = rHex(applied.accentColor, p.glow);
        if (matByName.mat_synth_carapace) matByName.mat_synth_carapace.color.set(p.carapace);
        if (matByName.mat_synth_subskin) matByName.mat_synth_subskin.color.set(p.subSkin);
        if (matByName.mat_synth_trim) matByName.mat_synth_trim.color.set(p.trim);
        if (matByName.mat_synth_metal) matByName.mat_synth_metal.color.set(p.metal);
        if (matByName.mat_synth_membrane) matByName.mat_synth_membrane.color.set(p.membrane);
        if (matByName.mat_synth_caliper) matByName.mat_synth_caliper.color.set(p.warn);
        if (matByName.mat_synth_glow) {
            matByName.mat_synth_glow.color.set(gx);
            setDayEmissive(matByName.mat_synth_glow, gx, 0.35);
            setNightEmissive(matByName.mat_synth_glow, gx, 1.55);
        }
        if (matByName.mat_synth_warn) {
            matByName.mat_synth_warn.color.set(p.warn);
            setDayEmissive(matByName.mat_synth_warn, p.warn, 0.25);
            setNightEmissive(matByName.mat_synth_warn, p.warn, 1.40);
        }
    });

    // ---- 1. Single-Root Fuselage Pivot ----
    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'aircraft_fuselage', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 12], z: [-18, 18] }
    }));

    // Main biomechanical lofted fuselage along +Z (tail -> thorax -> brow -> nose)
    const hullPath = [
        [0, L.tailY, -2.56 * S],
        [0, L.tailY, -1.80 * S],
        [0, 1.36 * S, -0.92 * S],
        [0, 1.36 * S, 0.05 * S],
        [0, 1.38 * S, 1.05 * S],
        [0, 1.34 * S, 1.98 * S],
        [0, 1.24 * S, 2.52 * S]
    ];
    const hullStations = [
        { t: 0.00, profile: makeFuselageCockpitSection(0.20 * S, 0.18 * S, 0.18 * S, -0.18 * S, 0.08 * S, { closed: true, crownY: 0.22 * S, chineY: 0.0, bellyWidthRatio: 0.55 }) },
        { t: 0.16, profile: makeFuselageCockpitSection(0.28 * S, 0.24 * S, 0.24 * S, -0.22 * S, 0.10 * S, { closed: true, crownY: 0.29 * S, chineY: 0.02 * S, bellyWidthRatio: 0.58 }) },
        { t: 0.34, profile: makeFuselageCockpitSection(0.54 * S, 0.36 * S, 0.36 * S, -0.34 * S, 0.20 * S, { closed: true, crownY: 0.44 * S, chineY: 0.04 * S, bellyWidthRatio: 0.62 }) },
        { t: 0.54, profile: makeFuselageCockpitSection(0.76 * S, 0.44 * S, 0.44 * S, -0.42 * S, 0.28 * S, { closed: true, crownY: 0.56 * S, chineY: 0.06 * S, bellyWidthRatio: 0.64 }) },
        { t: 0.74, profile: makeFuselageCockpitSection(0.70 * S, 0.40 * S, 0.40 * S, -0.40 * S, 0.26 * S, { closed: true, crownY: 0.50 * S, chineY: 0.04 * S, bellyWidthRatio: 0.60 }) },
        { t: 0.90, profile: makeFuselageCockpitSection(0.46 * S, 0.28 * S, 0.28 * S, -0.30 * S, 0.16 * S, { closed: true, crownY: 0.36 * S, chineY: 0.0, bellyWidthRatio: 0.54 }) },
        { t: 1.00, profile: makeFuselageCockpitSection(0.22 * S, 0.14 * S, 0.14 * S, -0.16 * S, 0.08 * S, { closed: true, crownY: 0.19 * S, chineY: -0.02 * S, bellyWidthRatio: 0.48 }) }
    ];
    const fuselageMesh = markNamedPart(makeMesh('synth_fuselage_hull', bakeConvexEdgeHighlight(makeLoftSurface(hullPath, hullStations, {
        tubularSeg: lodSeg(22, 14), radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    })), matSubSkin));
    fuselagePivot.add(fuselageMesh);

    // Dorsal armored carapace spine (upward d_trim: normalHint [0,1,0], binormalHint [1,0,0] -> scaleX = +Y height, scaleY = +X half-width)
    const spineMesh = markNamedPart(makeMesh('dorsal_carapace_spine', bakeConvexEdgeHighlight(makeLoftSurface(
        [[0, 1.56 * S, -1.78 * S], [0, 1.76 * S, -0.65 * S], [0, 1.88 * S, 0.45 * S], [0, 1.78 * S, 1.52 * S], [0, 1.48 * S, 2.38 * S]],
        [
            { t: 0.00, profile: 'd_trim', scaleX: 0.12 * S, scaleY: 0.22 * S },
            { t: 0.30, profile: 'd_trim', scaleX: 0.20 * S, scaleY: 0.46 * S },
            { t: 0.58, profile: 'd_trim', scaleX: 0.24 * S, scaleY: 0.56 * S },
            { t: 0.82, profile: 'd_trim', scaleX: 0.19 * S, scaleY: 0.44 * S },
            { t: 1.00, profile: 'd_trim', scaleX: 0.11 * S, scaleY: 0.20 * S }
        ],
        { tubularSeg: lodSeg(18, 12), radialSeg: lodSeg(10, 8), normalHint: [0, 1, 0], binormalHint: [1, 0, 0] }
    )), matCarapace));
    fuselagePivot.add(spineMesh);

    // Overlapping segmented chitin armor plates along the dorsal thorax & abdomen
    const plateSpecs = [
        { z: 1.24 * S, y: 1.86 * S, w: 0.94 * S, h: 0.14 * S, d: 0.58 * S, rx: 0.14 },
        { z: 0.58 * S, y: 1.96 * S, w: 1.12 * S, h: 0.15 * S, d: 0.64 * S, rx: 0.05 },
        { z: -0.10 * S, y: 1.94 * S, w: 1.04 * S, h: 0.14 * S, d: 0.62 * S, rx: -0.06 },
        { z: -0.76 * S, y: 1.84 * S, w: 0.84 * S, h: 0.13 * S, d: 0.58 * S, rx: -0.12 },
        { z: -1.36 * S, y: 1.72 * S, w: 0.60 * S, h: 0.11 * S, d: 0.50 * S, rx: -0.10 }
    ];
    plateSpecs.forEach((ps, idx) => {
        const plate = makeMesh(`dorsal_plate_${idx + 1}`, bakeConvexEdgeHighlight(
            makeRoundedBox(ps.w, ps.h, ps.d, 0.032 * S, 2, 2.5, 0.86)
        ), matCarapace);
        plate.position.set(0, ps.y, ps.z);
        plate.rotation.x = ps.rx;
        fuselagePivot.add(plate);
    });

    // Dorsal hull stencil decal on main thorax plate
    const dorsalDecalHost = makeMesh('dorsal_livery_pad', makeRoundedBox(0.74 * S, 0.03 * S, 0.54 * S, 0.012 * S, 1, 2.5), matTrim);
    dorsalDecalHost.position.set(0, 2.025 * S, 0.56 * S);
    dorsalDecalHost.rotation.x = 0.05;
    fuselagePivot.add(dorsalDecalHost);
    mountSurfaceDecal('decal_dorsal_synth', dorsalDecalHost, matHullDecal, [0.50 * S, 0.42 * S], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: fuselagePivot
    });

    // Dorsal status light strip (localized accent)
    const dorsalStrip = makeMesh('dorsal_status_strip', makeRoundedBox(0.10 * S, 0.04 * S, 0.72 * S, 0.012 * S, 1, 2.4), matGlow, false);
    dorsalStrip.position.set(0, 1.98 * S, -0.34 * S);
    dorsalStrip.rotation.x = -0.10;
    fuselagePivot.add(dorsalStrip);

    // Ventral armored keel & biomechanical flank rib cages
    const bellyKeel = makeMesh('ventral_armored_keel', bakeConvexEdgeHighlight(
        makeRoundedBox(0.68 * S, 0.18 * S, 2.42 * S, 0.04 * S, 2, 2.4, 0.82)
    ), matTrim);
    bellyKeel.position.set(0, L.bellyY + 0.06 * S, 0.24 * S);
    fuselagePivot.add(bellyKeel);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        // Recessed lateral air intake gills using upAxis '+x'/'-x' (depthX, heightY, lengthZ)
        const gill = makeMesh(`side_intake_gill_${tag}`, makeRecessedPanel(
            0.14 * S, 0.34 * S, 0.92 * S, 0.035 * S, 0.075 * S, 0.012 * S,
            { upAxis: sgn > 0 ? '+x' : '-x' }
        ), matTrim);
        gill.position.set(sgn * 0.68 * S, 1.38 * S, 0.82 * S);
        fuselagePivot.add(gill);

        // Armored cheek mandible fairings flanking the forward brow
        const mandible = makeMesh(`nose_mandible_${tag}`, bakeConvexEdgeHighlight(
            makeRoundedBox(0.20 * S, 0.24 * S, 0.74 * S, 0.036 * S, 2, 2.4, 0.78)
        ), matCarapace);
        mandible.position.set(sgn * 0.38 * S, 1.24 * S, 2.12 * S);
        mandible.rotation.set(0.12, -sgn * 0.22, 0);
        fuselagePivot.add(mandible);

        // Structural rib struts connecting ventral keel to upper flank
        for (const zRib of [-0.42 * S, 0.42 * S]) {
            makeStrutBetween(
                `flank_rib_${tag}_${zRib > 0 ? 'f' : 'r'}`,
                [sgn * 0.30 * S, 0.98 * S, zRib],
                [sgn * 0.68 * S, 1.44 * S, zRib + 0.10 * S],
                [0.036 * S, 0.028 * S], matMetal, { embed: 0.03 * S, parent: fuselagePivot }
            );
        }
    }

    // ---- 2. Compound Optical Sensor Array (Iconic Synth Eyes) ----
    const rMainEye = 0.13 * S;
    const eyeSphereGeo = new THREE.SphereGeometry(rMainEye * 0.74, lodSeg(12, 8), lodSeg(10, 8));
    const eyeDomeGeo = new THREE.SphereGeometry(rMainEye, lodSeg(14, 10), lodSeg(10, 8));
    const eyeBezelGeo = makeLatheProfile([
        [0, 0], [rMainEye * 1.18, 0], [rMainEye * 1.22, 0.05 * S],
        [rMainEye * 1.04, 0.09 * S], [0, 0.09 * S]
    ], lodSeg(14, 10));
    eyeBezelGeo.rotateX(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyeX = sgn * 0.24 * S;
        const eyeY = 1.40 * S;
        const eyeZ = 2.24 * S;
        const bezel = makeMesh(`optic_bezel_${tag}`, eyeBezelGeo, matMetal);
        bezel.position.set(eyeX, eyeY, eyeZ - 0.04 * S);
        bezel.rotation.y = sgn * 0.28;
        const core = makeMesh(`optic_core_${tag}`, eyeSphereGeo, matGlow, false);
        core.position.set(eyeX + sgn * 0.015 * S, eyeY, eyeZ + 0.03 * S);
        const dome = makeMesh(`optic_dome_${tag}`, eyeDomeGeo, matOpticGlass, false);
        dome.position.set(eyeX + sgn * 0.018 * S, eyeY, eyeZ + 0.035 * S);
        fuselagePivot.add(bezel, core, dome);

        // Secondary cheek optical sensor
        const subEye = makeMesh(`optic_sub_${tag}`, eyeSphereGeo, matWarn, false);
        subEye.scale.setScalar(0.52);
        subEye.position.set(sgn * 0.44 * S, 1.32 * S, 1.96 * S);
        fuselagePivot.add(subEye);
    }
    const browLens = makeMesh('optic_center_scanner', makeRoundedBox(0.20 * S, 0.08 * S, 0.12 * S, 0.02 * S, 1, 2.4), matGlow, false);
    browLens.position.set(0, 1.50 * S, 2.34 * S);
    fuselagePivot.add(browLens);
    eyeSphereGeo.dispose();
    eyeDomeGeo.dispose();
    eyeBezelGeo.dispose();

    // ---- 3. Hero Asymmetry: Port Targeter Pod & Antennas / Starboard Bio-Coolant Conduit ----
    const podHousing = makeMesh('port_targeter_pod', bakeConvexEdgeHighlight(
        makeRoundedBox(0.18 * S, 0.20 * S, 0.56 * S, 0.03 * S, 2, 2.5)
    ), matMetal);
    podHousing.position.set(0.66 * S, 1.70 * S, 1.32 * S);
    const podLens = makeMesh('port_targeter_lens', makeRoundedBox(0.10 * S, 0.10 * S, 0.04 * S, 0.015 * S, 1, 2.4), matWarn, false);
    podLens.position.set(0.66 * S, 1.70 * S, 1.61 * S);
    const whipA = makeMesh('port_comms_whip_a', makeTaperedTube(
        [[0.58 * S, 1.74 * S, -0.44 * S], [0.64 * S, 2.16 * S, -0.68 * S], [0.68 * S, 2.48 * S, -0.96 * S]],
        [0.022 * S, 0.012 * S, 0.005 * S], 8, 6
    ), matMetal);
    const whipB = makeMesh('port_comms_whip_b', makeTaperedTube(
        [[0.48 * S, 1.78 * S, -0.62 * S], [0.52 * S, 2.08 * S, -0.84 * S]],
        [0.018 * S, 0.006 * S], 6, 6
    ), matChrome);
    fuselagePivot.add(podHousing, podLens, whipA, whipB);

    const conduit = makeMesh('stbd_coolant_conduit', makeTaperedTube(
        [[-0.56 * S, 1.62 * S, 1.18 * S], [-0.74 * S, 1.56 * S, 0.42 * S], [-0.66 * S, 1.52 * S, -0.52 * S], [-0.38 * S, 1.48 * S, -1.48 * S]],
        [0.038 * S, 0.044 * S, 0.040 * S, 0.030 * S], 12, 8
    ), matChrome);
    const hatchPanel = makeMesh('stbd_service_hatch', makeRecessedPanel(
        0.08 * S, 0.24 * S, 0.42 * S, 0.024 * S, 0.032 * S, 0.008 * S, { upAxis: '-x' }
    ), matMetal);
    hatchPanel.position.set(-0.66 * S, 1.54 * S, -0.22 * S);
    fuselagePivot.add(conduit, hatchPanel);

    // ---- 4. Tail Boom Collars, Ducted Rear Turbine & Articulated Rudder ----
    const tailCollarGeo = makeLatheProfile([
        [0, 0], [0.29 * S, 0], [0.33 * S, 0.05 * S], [0.31 * S, 0.14 * S], [0, 0.14 * S]
    ], lodSeg(14, 10));
    tailCollarGeo.rotateX(Math.PI * 0.5);
    for (const [idx, zCol, sc] of [[1, -1.58 * S, 1.18], [2, -1.92 * S, 0.96], [3, -2.20 * S, 0.84]]) {
        const collar = makeMesh(`tail_carapace_ring_${idx}`, tailCollarGeo, matCarapace);
        collar.position.set(0, L.tailY, zCol);
        collar.scale.set(sc, sc * 0.94, 1);
        fuselagePivot.add(collar);
    }
    tailCollarGeo.dispose();

    // Ducted rear turbine shroud (hollow ring built via open-inner closed-wall lathe profile)
    const rShroudIn = L.rShroud * 0.78;
    const shroudGeo = makeLatheProfile([
        [rShroudIn, -0.24 * S], [L.rShroud * 0.94, -0.24 * S], [L.rShroud, -0.10 * S],
        [L.rShroud * 0.98, 0.14 * S], [L.rShroud * 0.88, 0.24 * S], [rShroudIn, 0.20 * S],
        [rShroudIn, -0.24 * S]
    ], lodSeg(18, 12));
    shroudGeo.rotateX(Math.PI * 0.5);
    const rearShroud = markNamedPart(makeMesh('rear_turbine_shroud', bakeConvexEdgeHighlight(shroudGeo), matCarapace));
    rearShroud.position.set(0, L.tailY, L.rearRotorZ);
    fuselagePivot.add(rearShroud);

    // Glowing inner exhaust ring
    const thrustRingGeo = new THREE.TorusGeometry(rShroudIn * 0.95, 0.026 * S, 6, lodSeg(16, 10));
    const thrustRing = makeMesh('rear_thruster_glow_ring', thrustRingGeo, matGlow, false);
    thrustRing.position.set(0, L.tailY, L.rearRotorZ - 0.20 * S);
    fuselagePivot.add(thrustRing);

    // 4 radial stator struts bridging tail hub to shroud
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        makeStrutBetween(
            `shroud_stator_${i + 1}`,
            [Math.cos(ang) * 0.10 * S, L.tailY + Math.sin(ang) * 0.10 * S, L.rearRotorZ + 0.06 * S],
            [Math.cos(ang) * L.rShroud * 0.90, L.tailY + Math.sin(ang) * L.rShroud * 0.90, L.rearRotorZ + 0.04 * S],
            0.024 * S, matMetal, { embed: 0.02 * S, parent: fuselagePivot }
        );
    }

    // Centered rotary rear turbine rotor (all blades centered at local [0,0,0])
    const rotorRearPivot = markNamedPart(mountPivotAtLocal('rotor_rear_pivot', fuselagePivot, [0, L.tailY, L.rearRotorZ], {
        role: 'rotor_spin', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 420, spinAxis: 'z' }
    }));
    const spinnerGeo = makeLatheProfile([
        [0, -0.18 * S], [0.06 * S, -0.12 * S], [0.11 * S, 0.0], [0.10 * S, 0.14 * S], [0, 0.16 * S]
    ], lodSeg(12, 8));
    spinnerGeo.rotateX(Math.PI * 0.5);
    rotorRearPivot.add(makeMesh('rear_rotor_spinner', spinnerGeo, matChrome));
    spinnerGeo.dispose();

    const bladeGeo = makeRoundedBox(0.08 * S, rShroudIn * 0.88, 0.024 * S, 0.008 * S, 1, 2.4, 0.78);
    bladeGeo.translate(0, rShroudIn * 0.46, 0);
    for (let i = 0; i < 6; i++) {
        const bGroup = new THREE.Group();
        bGroup.rotation.z = (i * Math.PI * 2) / 6;
        const blade = makeMesh(`rear_rotor_blade_${i + 1}`, bladeGeo, matRotor);
        blade.rotation.y = 0.42;
        bGroup.add(blade);
        rotorRearPivot.add(bGroup);
    }
    bladeGeo.dispose();

    // Swept vertical tail fin + articulated rudder
    const vFinGeo = makeLoftSurface(
        [[0, L.tailY + L.rShroud * 0.82, L.rearRotorZ + 0.06 * S], [0, L.tailY + L.rShroud + 0.58 * S, L.rearRotorZ - 0.34 * S]],
        [
            { t: 0, profile: 'airfoil', thickness: 0.08 * S, chord: 0.52 * S },
            { t: 1, profile: 'airfoil', thickness: 0.045 * S, chord: 0.26 * S }
        ],
        { tubularSeg: 6, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    );
    fuselagePivot.add(makeMesh('tail_vertical_fin', bakeConvexEdgeHighlight(vFinGeo), matCarapace));

    // Ventral tail keel fin
    const vFinBotGeo = makeLoftSurface(
        [[0, L.tailY - L.rShroud * 0.82, L.rearRotorZ + 0.04 * S], [0, L.tailY - L.rShroud - 0.30 * S, L.rearRotorZ - 0.24 * S]],
        [
            { t: 0, profile: 'airfoil', thickness: 0.07 * S, chord: 0.42 * S },
            { t: 1, profile: 'airfoil', thickness: 0.04 * S, chord: 0.22 * S }
        ],
        { tubularSeg: 5, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    );
    fuselagePivot.add(makeMesh('tail_ventral_fin', bakeConvexEdgeHighlight(vFinBotGeo), matTrim));

    // Articulated rudder pivot aft of shroud
    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', fuselagePivot, [0, L.tailY + L.rShroud + 0.14 * S, L.rearRotorZ - 0.22 * S], {
        role: 'rudder_yaw', axes: ['y'], limitsDeg: { y: [-28, 28] }
    }));
    const rudderOffset = makeOffsetGroup(rudderPivot, 'rudder_offset', { rot: [0, (wingSweep - 0.2) * 0.18, 0] });
    const rudderGeo = makeLoftSurface(
        [[0, -0.18 * S, 0.0], [0, 0.42 * S, -0.22 * S]],
        [
            { t: 0, profile: 'airfoil', thickness: 0.042 * S, chord: 0.24 * S },
            { t: 1, profile: 'airfoil', thickness: 0.026 * S, chord: 0.15 * S }
        ],
        { tubularSeg: 5, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    );
    rudderOffset.add(makeMesh('tail_rudder_blade', bakeConvexEdgeHighlight(rudderGeo), matMetal));

    // Horizontal aft stabilizer fins on shroud flanks
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hStabGeo = makeLoftSurface(
            [[sgn * (L.rShroud * 0.84), L.tailY, L.rearRotorZ + 0.04 * S], [sgn * (L.rShroud + 0.62 * S), L.tailY + 0.06 * S, L.rearRotorZ - 0.26 * S]],
            [
                { t: 0, profile: 'airfoil', thickness: 0.065 * S, chord: 0.40 * S },
                { t: 1, profile: 'airfoil', thickness: 0.032 * S, chord: 0.20 * S }
            ],
            { tubularSeg: 6, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], mirrorSide: side }
        );
        fuselagePivot.add(makeMesh(`tail_horiz_stab_${side}`, bakeConvexEdgeHighlight(hStabGeo), matCarapace));
    }

    // ---- 5. Primary Articulated Biomechanical Wing-Fins & Optional Underwing Pods ----
    const wingHosts = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        // Armored shoulder pylon embedded cleanly into fuselage
        const pylon = makeMesh(`wing_shoulder_pylon_${side}`, bakeConvexEdgeHighlight(
            makeRoundedBox(0.32 * S, 0.34 * S, 0.84 * S, 0.045 * S, 2, 2.4)
        ), matMetal);
        pylon.position.set(sgn * (L.wingRootX - 0.04 * S), L.wingY, L.wingRootZ);
        fuselagePivot.add(pylon);

        const wPivot = markNamedPart(mountPivotAtLocal(`wing_${side}_pivot`, fuselagePivot, [sgn * L.wingRootX, L.wingY, L.wingRootZ], {
            role: 'wing_articulate', order: 'YXZ', axes: ['y', 'z'],
            limitsDeg: { y: [-24, 24], z: [-22, 28] }
        }));
        const sweepYaw = -sgn * wingSweep * 0.24;
        const dihedralRoll = sgn * (0.08 - wingSweep * 0.14);
        const wHost = makeOffsetGroup(wPivot, `wing_${side}_offset`, { rot: [0, sweepYaw, dihedralRoll] });
        wingHosts[side] = wHost;

        // Leading armored airfoil wing spar
        const sparGeo = makeLoftSurface(
            [[-sgn * 0.08 * S, 0, 0.08 * S], [sgn * L.wingHalfLen * 0.54, 0.10 * S, -0.06 * S], [sgn * L.wingHalfLen, -0.02 * S, -0.44 * S]],
            [
                { t: 0.0, profile: 'airfoil', thickness: 0.16 * S, chord: 0.72 * S },
                { t: 0.55, profile: 'airfoil', thickness: 0.11 * S, chord: 0.56 * S },
                { t: 1.0, profile: 'airfoil', thickness: 0.055 * S, chord: 0.28 * S }
            ],
            { tubularSeg: lodSeg(12, 8), radialSeg: lodSeg(12, 8), normalHint: [0, 1, 0], binormalHint: [0, 0, 1], mirrorSide: side }
        );
        const wingSpar = markNamedPart(makeMesh(`wing_main_spar_${side}`, bakeConvexEdgeHighlight(sparGeo), matCarapace));
        wHost.add(wingSpar);

        // Translucent bio-mechanical trailing membrane fin
        const memGeo = makeLoftSurface(
            [[sgn * 0.06 * S, -0.01 * S, -0.26 * S], [sgn * L.wingHalfLen * 0.56, 0.07 * S, -0.34 * S], [sgn * L.wingHalfLen * 0.94, -0.03 * S, -0.56 * S]],
            [
                { t: 0.0, profile: 'airfoil', thickness: 0.042 * S, chord: 0.48 * S },
                { t: 0.55, profile: 'airfoil', thickness: 0.032 * S, chord: 0.42 * S },
                { t: 1.0, profile: 'airfoil', thickness: 0.020 * S, chord: 0.22 * S }
            ],
            { tubularSeg: lodSeg(10, 6), radialSeg: 8, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], mirrorSide: side }
        );
        const memMesh = makeMesh(`wing_membrane_${side}`, memGeo, matMembrane, false);
        wHost.add(memMesh);

        // Structural wing ribs spanning spar into membrane
        for (const [rIdx, frac] of [[1, 0.30], [2, 0.66]]) {
            const rx = sgn * L.wingHalfLen * frac;
            makeStrutBetween(
                `wing_rib_${side}_${rIdx}`,
                [rx, 0.04 * S, 0.04 * S - frac * 0.16 * S],
                [rx + sgn * 0.06 * S, 0.01 * S, -0.44 * S - frac * 0.14 * S],
                [0.026 * S, 0.016 * S], matMetal, { embed: 0.02 * S, parent: wHost }
            );
        }

        // Wingtip thruster stabilizer pod + nav strobe
        const tipPod = makeMesh(`wingtip_pod_${side}`, bakeConvexEdgeHighlight(
            makeRoundedBox(0.14 * S, 0.14 * S, 0.58 * S, 0.03 * S, 2, 2.5)
        ), matTrim);
        tipPod.position.set(sgn * (L.wingHalfLen + 0.02 * S), -0.02 * S, -0.42 * S);
        const tipStrobe = makeMesh(`wingtip_strobe_${side}`, makeRoundedBox(0.06 * S, 0.06 * S, 0.14 * S, 0.015 * S, 1, 2.4), side === 'l' ? matGlow : matWarn, false);
        tipStrobe.position.set(sgn * (L.wingHalfLen + 0.08 * S), -0.02 * S, -0.24 * S);
        wHost.add(tipPod, tipStrobe);

        // Tactical wing emblem decal
        const decalPad = makeMesh(`wing_decal_pad_${side}`, makeRoundedBox(0.46 * S, 0.024 * S, 0.34 * S, 0.008 * S, 1, 2.4), matTrim);
        decalPad.position.set(sgn * L.wingHalfLen * 0.44, 0.145 * S, -0.06 * S);
        wHost.add(decalPad);
        mountSurfaceDecal(`decal_wing_${side}`, decalPad, matHullDecal, [0.34 * S, 0.28 * S], {
            face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: wHost
        });

        // Optional Underwing Heavy Ordnance Pods (structure knob: hasWingPods)
        if (hasWingPods) {
            const podX = sgn * L.wingHalfLen * 0.42;
            const podY = -0.22 * S;
            const podZ = -0.06 * S;
            makeStrutBetween(
                `wing_pod_pylon_${side}`,
                [podX, 0.02 * S, podZ],
                [podX, podY + 0.10 * S, podZ],
                [0.042 * S, 0.036 * S], matMetal, { embed: 0.03 * S, parent: wHost }
            );
            const podGeo = makeLatheProfile([
                [0, -0.44 * S], [0.09 * S, -0.42 * S], [0.125 * S, -0.26 * S],
                [0.13 * S, 0.24 * S], [0.095 * S, 0.40 * S], [0, 0.46 * S]
            ], lodSeg(14, 10));
            podGeo.rotateX(Math.PI * 0.5);
            const podMesh = makeMesh(`underwing_pod_${side}`, bakeConvexEdgeHighlight(podGeo), matCarapace);
            podMesh.position.set(podX, podY, podZ);
            const podRing = makeMesh(`underwing_pod_ring_${side}`, makeRoundedBox(0.28 * S, 0.05 * S, 0.08 * S, 0.012 * S, 1, 2.4), matWarn, false);
            podRing.position.set(podX, podY, podZ + 0.22 * S);
            wHost.add(podMesh, podRing);
            podGeo.dispose();
        }
    }

    // ---- 6. Ventral Chin Pulse Cannon Turret (turret_pivot -> barrel_pitch_pivot -> recoil_pivot) ----
    const turretRingGeo = makeLatheProfile([
        [0, 0], [0.24 * S, 0], [0.26 * S, 0.06 * S], [0.22 * S, 0.12 * S], [0, 0.12 * S]
    ], lodSeg(14, 10));
    const turretCollar = makeMesh('chin_turret_collar', turretRingGeo, matTrim);
    turretCollar.position.set(0, L.turretBaseY - 0.02 * S, L.turretZ);
    fuselagePivot.add(turretCollar);
    turretRingGeo.dispose();

    const turretPivot = markNamedPart(mountPivotAtLocal('turret_pivot', fuselagePivot, [0, L.turretBaseY, L.turretZ], {
        role: 'turret_yaw', axes: ['y'], limitsDeg: { y: [-110, 110] }
    }));
    const yokeBase = makeMesh('turret_yoke_base', bakeConvexEdgeHighlight(
        makeRoundedBox(0.32 * S, 0.08 * S, 0.28 * S, 0.02 * S, 2, 2.4)
    ), matMetal);
    yokeBase.position.set(0, -0.05 * S, 0);
    turretPivot.add(yokeBase);

    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`turret_trunnion_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(
            makeRoundedBox(0.055 * S, 0.22 * S, 0.16 * S, 0.014 * S, 2, 2.4)
        ), matMetal);
        cheek.position.set(sgn * 0.145 * S, -0.16 * S, 0.02 * S);
        turretPivot.add(cheek);
    }

    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretPivot, [0, -0.24 * S, 0.02 * S], {
        role: 'barrel_pitch', axes: ['x'], limitsDeg: { x: [-12, 42] }
    }));
    const breech = makeMesh('pulse_cannon_breech', bakeConvexEdgeHighlight(
        makeRoundedBox(0.22 * S, 0.20 * S, 0.36 * S, 0.03 * S, 2, 2.4)
    ), matCarapace);
    breech.position.set(0, 0, -0.04 * S);
    const ammoCell = makeMesh('pulse_cannon_capacitor', bakeConvexEdgeHighlight(
        makeRoundedBox(0.14 * S, 0.11 * S, 0.28 * S, 0.02 * S, 1, 2.4)
    ), matTrim);
    ammoCell.position.set(0, -0.12 * S, 0.02 * S);
    barrelPitchPivot.add(breech, ammoCell);

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0, 0.14 * S], {
        role: 'gun_recoil', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-0.14 * S, 0] }
    }));
    const barrelGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.068 * S, 0.56 * S], [0.052 * S, 0.62 * S],
        [0.072 * S, 0.68 * S], [0.066 * S, 0.80 * S], [0, 0.80 * S]
    ], lodSeg(14, 10));
    barrelGeo.rotateX(Math.PI * 0.5);
    const barrelMesh = markNamedPart(makeMesh('pulse_cannon_barrel', barrelGeo, matMetal));
    const barrelShroud = makeMesh('pulse_cannon_shroud', bakeConvexEdgeHighlight(
        makeRoundedBox(0.16 * S, 0.13 * S, 0.42 * S, 0.022 * S, 2, 2.4)
    ), matTrim);
    barrelShroud.position.set(0, 0.02 * S, 0.22 * S);
    const coilA = makeMesh('pulse_coil_a', makeRoundedBox(0.17 * S, 0.04 * S, 0.06 * S, 0.01 * S, 1, 2.4), matGlow, false);
    coilA.position.set(0, 0.02 * S, 0.34 * S);
    const coilB = makeMesh('pulse_coil_b', makeRoundedBox(0.15 * S, 0.04 * S, 0.06 * S, 0.01 * S, 1, 2.4), matGlow, false);
    coilB.position.set(0, 0.02 * S, 0.48 * S);
    recoilPivot.add(barrelMesh, barrelShroud, coilA, coilB);
    barrelGeo.dispose();

    // ---- 7. Tricycle Retractable Landing Gear & Hydraulic Actuators ----
    // Front nose gear (clear behind chin turret)
    const gearFrontPivot = markNamedPart(mountPivotAtLocal('gear_front_pivot', fuselagePivot, [0, L.bellyY + 0.04 * S, L.gearFrontZ], {
        role: 'gear_retract', axes: ['x'], limitsDeg: { x: [0, 82] }
    }));
    const frontDropY = L.rWheel - (L.bellyY + 0.04 * S);
    makeStrutBetween('gear_front_oleo', [0, 0.04 * S, 0], [0, frontDropY + 0.04 * S, 0], [0.042 * S, 0.032 * S], matMetal, { embed: 0.02 * S, parent: gearFrontPivot });
    makeStrutBetween('gear_front_fork_l', [0, frontDropY + 0.08 * S, 0], [L.tireW * 0.66, frontDropY, 0], 0.022 * S, matChrome, { embed: 0.015 * S, parent: gearFrontPivot });
    makeStrutBetween('gear_front_fork_r', [0, frontDropY + 0.08 * S, 0], [-L.tireW * 0.66, frontDropY, 0], 0.022 * S, matChrome, { embed: 0.015 * S, parent: gearFrontPivot });
    const wheelFrontPivot = markNamedPart(mountPivotAtLocal('wheel_front_pivot', gearFrontPivot, [0, frontDropY, 0], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_front', wheelFrontPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side: 'l', spokeCount: 5 }, {
        tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper
    });
    buildTelescopingPiston(
        'gear_front_actuator',
        fuselagePivot, [0, L.bellyY + 0.06 * S, L.gearFrontZ - 0.36 * S],
        gearFrontPivot, [0, frontDropY * 0.52, -0.02 * S],
        [0.024 * S, 0.015 * S], { cylinder: matMetal, rod: matChrome }
    );

    // Main rear landing gear (L & R)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const mountX = sgn * 0.56 * S;
        const mountY = L.bellyY + 0.08 * S;
        const gearPivot = markNamedPart(mountPivotAtLocal(`gear_${side}_pivot`, fuselagePivot, [mountX, mountY, L.gearRearZ], {
            role: 'gear_retract', axes: ['x'], limitsDeg: { x: [-82, 0] }
        }));
        const dx = sgn * L.gearRearX - mountX;
        const dy = L.rWheel - mountY;
        const sponson = makeMesh(`gear_sponson_${side}`, bakeConvexEdgeHighlight(
            makeRoundedBox(0.22 * S, 0.22 * S, 0.44 * S, 0.03 * S, 2, 2.4)
        ), matTrim);
        sponson.position.set(mountX, mountY + 0.04 * S, L.gearRearZ);
        fuselagePivot.add(sponson);

        makeStrutBetween(`gear_strut_${side}`, [0, 0.04 * S, 0], [dx - sgn * L.tireW * 0.62, dy + 0.02 * S, 0], [0.044 * S, 0.034 * S], matMetal, { embed: 0.02 * S, parent: gearPivot });
        makeStrutBetween(`gear_axle_${side}`, [dx - sgn * L.tireW * 0.66, dy, 0], [dx, dy, 0], 0.028 * S, matChrome, { embed: 0.015 * S, parent: gearPivot });
        const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${side}_pivot`, gearPivot, [dx, dy, 0], {
            role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        buildVehicleWheel(`wheel_${side}`, wPivot, { scale: S, wheelR: L.rWheel, tireW: L.tireW, side, spokeCount: 5 }, {
            tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper
        });
        buildTelescopingPiston(
            `gear_actuator_${side}`,
            fuselagePivot, [sgn * 0.34 * S, L.bellyY + 0.04 * S, L.gearRearZ + 0.26 * S],
            gearPivot, [dx * 0.55, dy * 0.55, 0.02 * S],
            [0.024 * S, 0.015 * S], { cylinder: matMetal, rod: matChrome }
        );
    }

    // ---- 8. Standard Hardware Sockets & Analytical Colliders ----
    addSocket('driver_seat', fuselagePivot, [0, 1.38 * S, 0.72 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('turret_muzzle', recoilPivot, [0, 0, 0.82 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('thruster_fx', fuselagePivot, [0, L.tailY, L.rearRotorZ - 0.28 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(fuselageMesh, { name: 'col_synth_fuselage', type: 'box', parentNode: fuselagePivot, layer: 'vehicle' });
    addCollider({
        name: 'col_synth_wing_l', type: 'box', parentNode: wingHosts.l,
        center: [L.wingHalfLen * 0.5, 0.04 * S, -0.18 * S],
        halfExtents: [L.wingHalfLen * 0.52, 0.14 * S, 0.42 * S], layer: 'vehicle'
    });
    addCollider({
        name: 'col_synth_wing_r', type: 'box', parentNode: wingHosts.r,
        center: [-L.wingHalfLen * 0.5, 0.04 * S, -0.18 * S],
        halfExtents: [L.wingHalfLen * 0.52, 0.14 * S, 0.42 * S], layer: 'vehicle'
    });
    addCollider({
        name: 'col_synth_tail_shroud', type: 'box', parentNode: fuselagePivot,
        center: [0, L.tailY, L.rearRotorZ],
        halfExtents: [L.rShroud * 1.05, L.rShroud * 1.05, 0.30 * S], layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom',
        rigMetrics: { wingSpan: Number(L.wingSpan.toFixed(4)), wheelRadius: Number(L.rWheel.toFixed(4)) }
    });
}