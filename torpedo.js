// Asset: torpedo | Pack: projectile_ammo_pack | OpenPoly3D V1.0 Recipe
// Archetype: projectile_ammo | RigClass: projectile_flight | Pivot: center (+Z flight)

export const meta = {
    id: 'torpedo',
    name: 'Heavy Naval Torpedo',
    pack: 'projectile_ammo_pack',
    archetype: 'projectile_ammo',
    rigClass: 'projectile_flight',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_projectile', 'spin_stabilized', 'energy_core'],
    sceneTags: ['projectile', 'torpedo', 'naval', 'missile', 'ordnance', 'military', 'underwater', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 50, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'naval_olive', options: ['naval_olive', 'deep_stealth', 'arctic_rescue'] },
        warheadStyle: { type: 'select', group: 'structure', default: 'sonar_homing', options: ['sonar_homing', 'magnetic_heavy', 'supercavitating'] },
        hullLength: { type: 'number', group: 'proportion', default: 0.90, min: 0.74, max: 1.06, step: 0.04 },
        finCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 6, step: 1 },
        hasPropShroud: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'MK-48 Sonar Homing', values: { colorway: 'naval_olive', warheadStyle: 'sonar_homing', hullLength: 0.90, finCount: 4, hasPropShroud: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Supercavitating Dart', values: { colorway: 'arctic_rescue', warheadStyle: 'supercavitating', hullLength: 0.74, finCount: 3, hasPropShroud: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Deep-Sea Striker', values: { colorway: 'deep_stealth', warheadStyle: 'magnetic_heavy', hullLength: 1.06, finCount: 6, hasPropShroud: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Active Sonar Ping', values: { colorway: 'deep_stealth', warheadStyle: 'sonar_homing', hullLength: 0.94, finCount: 4, hasPropShroud: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Prop Magnetic', values: { colorway: 'arctic_rescue', warheadStyle: 'magnetic_heavy', hullLength: 0.82, finCount: 4, hasPropShroud: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['depth_charge_canister', 'naval_sea_mine', 'mini_recon_submarine', 'torpedo_launch_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, inferPropVfxRoleProfile,
        makeLatheProfile, makeBeveledExtrude, makeRecessedPanel, makeTaperedTube,
        makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['naval_olive', 'deep_stealth', 'arctic_rescue'], 'naval_olive');
    const warheadStyle = pick(options.warheadStyle, ['sonar_homing', 'magnetic_heavy', 'supercavitating'], 'sonar_homing');
    const hullLength = clamp(options.hullLength, 0.74, 1.06, 0.90);
    const finCount = clampInt(options.finCount, 3, 6, 4);
    const hasPropShroud = options.hasPropShroud !== undefined ? Boolean(options.hasPropShroud) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.18, 1.0);

    setAppliedOptions({ colorway, warheadStyle, hullLength, finCount, hasPropShroud, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: 'epic', hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        naval_olive: { hull: '#3E5548', warhead: '#C93B4B', darkTrim: '#2D343B', brass: '#D4A24C', steel: '#525C68', glass: '#8FD3F4', glow: '#00E5FF', stripe: '#F2C94C' },
        deep_stealth: { hull: '#2E3642', warhead: '#D97724', darkTrim: '#1F242B', brass: '#C89B4B', steel: '#4A5564', glass: '#7CE0FF', glow: '#00E5FF', stripe: '#FF9E2C' },
        arctic_rescue: { hull: '#DCE5EE', warhead: '#E0483E', darkTrim: '#343D48', brass: '#D8A648', steel: '#637080', glass: '#9CE5FF', glow: '#FF9E2C', stripe: '#2F6FD6' }
    };
    const pal = PALETTES[colorway] || PALETTES.naval_olive;

    const L = strictLayout({
        S,
        totalLen: hullLength * S,
        halfL: hullLength * 0.5 * S,
        rHull: 0.082 * S,
        rCollar: 0.088 * S,
        rTailEnd: 0.032 * S,
        rPropTip: 0.068 * S,
        rShroudIn: 0.074 * S,
        rShroudOut: 0.086 * S,
        warheadLen: 0.21 * S,
        collarLen: 0.072 * S,
        tailTaperLen: 0.20 * S,
        finSpan: 0.078 * S,
        finChord: 0.135 * S,
        shroudLen: 0.078 * S
    });

    const matHull = makeMat('mat_torp_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.24, hdrMetalness: 0.45,
        microKind: 'panel_lines', aoAxis: 'radial_y', weathering: 'subtle'
    });
    const matWarhead = makeMat('mat_torp_warhead', 'secondary_trim', {
        color: pal.warhead, roughness: 0.38, metalness: 0.14, hdrMetalness: 0.32,
        aoAxis: 'radial_y', weathering: 'subtle'
    });
    const matDarkTrim = makeMat('mat_torp_baffle', 'secondary_trim', {
        color: pal.darkTrim, roughness: 0.76, metalness: 0.04,
        microKind: 'rubber', aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_torp_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matSteel = makeMat('mat_torp_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86,
        aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_torp_sonar_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.62, depthWrite: false
    });
    const matGlow = makeMat('mat_torp_core', 'emissive_core', {
        color: pal.glow, roughness: 0.12, metalness: 0.10,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.35,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.naval_olive;
        if (matByName.mat_torp_hull) matByName.mat_torp_hull.color.set(p.hull);
        if (matByName.mat_torp_warhead) matByName.mat_torp_warhead.color.set(p.warhead);
        if (matByName.mat_torp_baffle) matByName.mat_torp_baffle.color.set(p.darkTrim);
        if (matByName.mat_torp_brass) matByName.mat_torp_brass.color.set(p.brass);
        if (matByName.mat_torp_steel) matByName.mat_torp_steel.color.set(p.steel);
        if (matByName.mat_torp_sonar_glass) matByName.mat_torp_sonar_glass.color.set(p.glass);
        if (matByName.mat_torp_core) {
            matByName.mat_torp_core.color.set(p.glow);
            setDayEmissive(matByName.mat_torp_core, p.glow, 0.35);
            setNightEmissive(matByName.mat_torp_core, p.glow, 1.50);
        }
    });

    const zNoseTip = L.halfL;
    const zWarheadBase = zNoseTip - L.warheadLen;
    const zCollarMid = zWarheadBase - L.collarLen * 0.5;
    const zHullFront = zWarheadBase - L.collarLen * 0.85;
    const zTailStart = -L.halfL + L.tailTaperLen + 0.05 * S;
    const zTailEnd = -L.halfL + 0.055 * S;
    const zPropHub = -L.halfL + 0.036 * S;

    // ---- Stage 3: Main Pressure Hull & Tapered Afterbody ----
    const hullGeo = makeLatheProfile([
        [0, zTailEnd],
        [L.rTailEnd, zTailEnd],
        [L.rTailEnd * 1.48, zTailEnd + L.tailTaperLen * 0.36],
        [L.rHull * 0.88, zTailStart - 0.025 * S],
        [L.rHull, zTailStart + 0.03 * S],
        [L.rHull * 1.03, (zTailStart + zHullFront) * 0.5],
        [L.rHull, zHullFront],
        [0, zHullFront]
    ], 20);
    hullGeo.rotateX(Math.PI * 0.5);
    const mainHull = markNamedPart(makeMesh('torp_pressure_hull', hullGeo, matHull));
    animGroup.add(mainHull);
    hullGeo.dispose();

    // Structural girth clamp bands along hull
    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rHull * 0.96, 0], [L.rHull * 1.075, 0.004 * S],
        [L.rHull * 1.075, 0.024 * S], [L.rHull * 0.96, 0.028 * S]
    ], 18));
    bandGeo.rotateX(Math.PI * 0.5);
    const zMid = (zTailStart + zHullFront) * 0.5;
    for (const [idx, bz] of [[1, zTailStart + 0.02 * S], [2, zMid - 0.014 * S], [3, zHullFront - 0.04 * S]]) {
        const band = makeMesh(`torp_hull_band_${idx}`, bandGeo, matSteel);
        band.position.set(0, 0, bz);
        animGroup.add(band);
    }
    bandGeo.dispose();

    // Dorsal gyro-trim inspection hatch + asymmetric cable conduit + launch guide shoes
    const hatchGeo = makeRecessedPanel(0.056 * S, 0.018 * S, 0.095 * S, 0.007 * S, 0.007 * S, 0.003 * S, { upAxis: '+y' });
    const hatch = markNamedPart(makeMesh('torp_dorsal_hatch', hatchGeo, matSteel));
    hatch.position.set(0, L.rHull * 0.96, zMid);
    animGroup.add(hatch);
    hatchGeo.dispose();

    const conduitGeo = makeTaperedTube([
        [L.rHull * 0.72, L.rHull * 0.68, zHullFront - 0.01 * S],
        [L.rHull * 0.75, L.rHull * 0.71, zMid],
        [L.rHull * 0.66, L.rHull * 0.62, zTailStart + 0.01 * S]
    ], 0.0075 * S, 12, 8, { profile: 'd_trim' });
    animGroup.add(markNamedPart(makeMesh('torp_side_conduit', conduitGeo, matBrass)));
    conduitGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.024 * S, 0.064 * S, 0.004 * S, 2, 2.4));
    for (const [idx, lz] of [[1, zMid + 0.09 * S], [2, zMid - 0.09 * S]]) {
        const lugTop = makeMesh(`torp_launch_lug_${idx}`, lugGeo, matBrass);
        lugTop.position.set(0, L.rHull * 1.02, lz);
        animGroup.add(lugTop);
    }
    const ventralKeel = makeMesh('torp_ventral_guide_shoe', lugGeo, matDarkTrim);
    ventralKeel.position.set(0, -L.rHull * 1.01, zMid);
    animGroup.add(ventralKeel);
    lugGeo.dispose();

    // ---- Stage 2: Bolted Warhead Collar, Cooling Vents & Core Pivot ----
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rHull * 0.98, 0], [L.rCollar, 0.012 * S],
        [L.rCollar * 1.03, L.collarLen * 0.5], [L.rCollar, L.collarLen - 0.010 * S],
        [L.rHull * 0.96, L.collarLen], [0, L.collarLen]
    ], 18));
    collarGeo.rotateX(Math.PI * 0.5);
    const collarMesh = markNamedPart(makeMesh('torp_warhead_collar', collarGeo, matDarkTrim));
    collarMesh.position.set(0, 0, zWarheadBase - L.collarLen);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const rivetGeo = makeFaceted(new THREE.CylinderGeometry(0.0065 * S, 0.0075 * S, 0.010 * S, 6));
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const bolt = makeMesh(`torp_collar_bolt_${i + 1}`, rivetGeo, matBrass);
        bolt.position.set(Math.cos(ang) * L.rCollar * 1.01, Math.sin(ang) * L.rCollar * 1.01, zCollarMid + 0.016 * S);
        bolt.rotation.z = ang - Math.PI * 0.5;
        animGroup.add(bolt);
    }
    rivetGeo.dispose();

    const ventGeo = makeRecessedPanel(0.026 * S, 0.014 * S, 0.036 * S, 0.004 * S, 0.006 * S, 0.002 * S, { upAxis: '+y' });
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5;
        const vent = makeMesh(`torp_intake_vent_${i + 1}`, ventGeo, matSteel);
        vent.position.set(Math.cos(ang) * L.rCollar * 0.97, Math.sin(ang) * L.rCollar * 0.97, zCollarMid - 0.012 * S);
        vent.rotation.z = ang - Math.PI * 0.5;
        animGroup.add(vent);
    }
    ventGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, zCollarMid], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: -24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreRingGeo = new THREE.TorusGeometry(L.rCollar * 1.025, 0.0055 * S, 8, 24);
    corePivot.add(markNamedPart(makeMesh('torp_sonar_core_ring', coreRingGeo, matGlow, false)));
    coreRingGeo.dispose();

    // ---- Stage 1: Sculpted Multi-Part Warhead (Zero Plain Cone) ----
    if (warheadStyle === 'supercavitating') {
        const scNoseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, zWarheadBase - 0.012 * S],
            [L.rHull * 0.98, zWarheadBase - 0.012 * S],
            [L.rHull * 0.90, zWarheadBase + L.warheadLen * 0.30],
            [L.rHull * 0.56, zWarheadBase + L.warheadLen * 0.72],
            [L.rHull * 0.28, zNoseTip - 0.018 * S],
            [L.rHull * 0.36, zNoseTip - 0.004 * S],
            [L.rHull * 0.34, zNoseTip],
            [0, zNoseTip]
        ], 18));
        scNoseGeo.rotateX(Math.PI * 0.5);
        animGroup.add(markNamedPart(makeMesh('torp_warhead_nose', scNoseGeo, matWarhead)));
        scNoseGeo.dispose();

        const cavDiscGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rHull * 0.38, 0], [L.rHull * 0.42, 0.012 * S], [L.rHull * 0.34, 0.018 * S], [0, 0.018 * S]
        ], 16));
        cavDiscGeo.rotateX(Math.PI * 0.5);
        const cavDisc = markNamedPart(makeMesh('torp_cavitator_disc', cavDiscGeo, matBrass));
        cavDisc.position.set(0, 0, zNoseTip - 0.014 * S);
        animGroup.add(cavDisc);
        cavDiscGeo.dispose();

        const ventCoreGeo = new THREE.CylinderGeometry(L.rHull * 0.18, L.rHull * 0.18, 0.012 * S, 12);
        ventCoreGeo.rotateX(Math.PI * 0.5);
        const ventCore = makeMesh('torp_cavitator_glow', ventCoreGeo, matGlow, false);
        ventCore.position.set(0, 0, zNoseTip + 0.001 * S);
        animGroup.add(ventCore);
        ventCoreGeo.dispose();
    } else if (warheadStyle === 'magnetic_heavy') {
        const magNoseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, zWarheadBase - 0.012 * S],
            [L.rHull * 0.99, zWarheadBase - 0.012 * S],
            [L.rHull * 1.02, zWarheadBase + L.warheadLen * 0.34],
            [L.rHull * 0.88, zWarheadBase + L.warheadLen * 0.68],
            [L.rHull * 0.62, zNoseTip - 0.022 * S],
            [L.rHull * 0.48, zNoseTip - 0.008 * S],
            [0, zNoseTip - 0.008 * S]
        ], 18));
        magNoseGeo.rotateX(Math.PI * 0.5);
        animGroup.add(markNamedPart(makeMesh('torp_warhead_nose', magNoseGeo, matWarhead)));
        magNoseGeo.dispose();

        const bumperGeo = new THREE.TorusGeometry(L.rHull * 0.60, 0.011 * S, 8, 20);
        const bumper = markNamedPart(makeMesh('torp_magnetic_bumper', bumperGeo, matSteel));
        bumper.position.set(0, 0, zNoseTip - 0.024 * S);
        animGroup.add(bumper);
        bumperGeo.dispose();

        const fuseCapGeo = makeRecessedPanel(L.rHull * 0.72, L.rHull * 0.72, 0.022 * S, 0.009 * S, 0.010 * S, 0.003 * S, { upAxis: '+z' });
        const fuseCap = markNamedPart(makeMesh('torp_magnetic_fuse_cap', fuseCapGeo, matDarkTrim));
        fuseCap.position.set(0, 0, zNoseTip - 0.012 * S);
        animGroup.add(fuseCap);
        fuseCapGeo.dispose();

        const prongGeo = makeTaperedTube([[0, 0, 0], [0, 0, 0.032 * S]], [0.008 * S, 0.004 * S], 6, 6);
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
            const prong = makeMesh(`torp_fuse_prong_${i + 1}`, prongGeo, matBrass);
            prong.position.set(Math.cos(a) * L.rHull * 0.42, Math.sin(a) * L.rHull * 0.42, zNoseTip - 0.024 * S);
            animGroup.add(prong);
        }
        prongGeo.dispose();

        const coreDotGeo = new THREE.SphereGeometry(0.016 * S, 12, 8);
        const coreDot = makeMesh('torp_magnetic_indicator', coreDotGeo, matGlow, false);
        coreDot.position.set(0, 0, zNoseTip - 0.009 * S);
        animGroup.add(coreDot);
        coreDotGeo.dispose();
    } else {
        // sonar_homing (default hero): stepped acoustic radome + recessed glass seeker lens + glowing ping emitter
        const sonarNoseGeo = makeLatheProfile([
            [0, zWarheadBase - 0.012 * S],
            [L.rHull * 0.99, zWarheadBase - 0.012 * S],
            [L.rHull * 0.96, zWarheadBase + L.warheadLen * 0.34],
            [L.rHull * 0.78, zWarheadBase + L.warheadLen * 0.68],
            [L.rHull * 0.54, zNoseTip - 0.034 * S],
            [L.rHull * 0.42, zNoseTip - 0.026 * S],
            [0, zNoseTip - 0.026 * S]
        ], 20);
        sonarNoseGeo.rotateX(Math.PI * 0.5);
        animGroup.add(markNamedPart(makeMesh('torp_warhead_nose', sonarNoseGeo, matWarhead)));
        sonarNoseGeo.dispose();

        const bezelGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rHull * 0.48, 0.009 * S, 8, 20));
        const bezel = markNamedPart(makeMesh('torp_sonar_bezel', bezelGeo, matBrass));
        bezel.position.set(0, 0, zNoseTip - 0.030 * S);
        animGroup.add(bezel);
        bezelGeo.dispose();

        const emitterGeo = makeLatheProfile([
            [0, 0], [L.rHull * 0.28, 0], [L.rHull * 0.22, 0.014 * S], [0, 0.018 * S]
        ], 14);
        emitterGeo.rotateX(Math.PI * 0.5);
        const emitter = markNamedPart(makeMesh('torp_sonar_emitter', emitterGeo, matGlow, false));
        emitter.position.set(0, 0, zNoseTip - 0.028 * S);
        animGroup.add(emitter);
        emitterGeo.dispose();

        const domeGeo = new THREE.SphereGeometry(L.rHull * 0.45, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.55);
        domeGeo.rotateX(Math.PI * 0.5);
        const dome = markNamedPart(makeMesh('torp_sonar_dome', domeGeo, matGlass, false));
        dome.position.set(0, 0, zNoseTip - 0.032 * S);
        animGroup.add(dome);
        domeGeo.dispose();
    }

    // Forward hydroplane canard fins on ±X
    const canardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [0.072 * S, 0], [0.048 * S, 0.040 * S], [0.012 * S, 0.038 * S]
    ], 0.008 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.004 * S }));
    for (const sgn of [-1, 1]) {
        const canard = markNamedPart(makeMesh(`torp_canard_${sgn > 0 ? 'l' : 'r'}`, canardGeo, matSteel));
        canard.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        canard.position.set(sgn * L.rHull * 0.84, 0, zWarheadBase + 0.018 * S);
        animGroup.add(canard);
    }
    canardGeo.dispose();

    // Hull hazard chevron + MK-48 stencil decals on ±X flanks
    const matStencil = makeCanvasDecal('mat_torp_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.fillRect(0, 0, w * 0.18, h);
        ctx2d.fillStyle = '#1E242B';
        for (let i = 0; i < 4; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(0, i * (h * 0.28));
            ctx2d.lineTo(w * 0.18, i * (h * 0.28) + h * 0.10);
            ctx2d.lineTo(w * 0.18, i * (h * 0.28) + h * 0.20);
            ctx2d.lineTo(0, i * (h * 0.28) + h * 0.10);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#F8FAFC';
        ctx2d.font = 'bold 44px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MK-48 HV', w * 0.24, h * 0.38, w * 0.72);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.fillRect(w * 0.24, h * 0.68, w * 0.66, h * 0.12);
    }, { width: 256, height: 128, roughness: 0.36, metalness: 0.15 });
    mountSurfaceDecal('torp_flank_stencil_l', mainHull, matStencil, [0.16 * S, 0.064 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', offsetUV: [0.02 * S, 0], parent: animGroup
    });
    mountSurfaceDecal('torp_flank_stencil_r', mainHull, matStencil, [0.16 * S, 0.064 * S], {
        face: '-x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', offsetUV: [-0.02 * S, 0], parent: animGroup
    });

    // ---- Stage 4: Stabilizer Fins, Optional Kort Prop Shroud & Spinning Propeller ----
    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [L.finChord, 0], [L.finChord * 0.72, L.finSpan], [0.012 * S, L.finSpan]
    ], 0.009 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.004 * S }));
    const rudderGeo = makeRoundedBox(0.007 * S, L.finSpan * 0.68, 0.022 * S, 0.002 * S, 1, 2.4);
    for (let i = 0; i < finCount; i++) {
        const ang = (i / finCount) * Math.PI * 2;
        const fin = markNamedPart(makeMesh(`torp_stabilizer_fin_${i + 1}`, finGeo, matSteel));
        fin.rotation.order = 'ZYX';
        fin.rotation.set(0, 0, ang);
        fin.position.set(Math.cos(ang) * L.rTailEnd * 0.68, Math.sin(ang) * L.rTailEnd * 0.68, zTailEnd - 0.010 * S);
        animGroup.add(fin);

        const rMid = L.rTailEnd * 0.68 + L.finSpan * 0.50;
        const rudder = makeMesh(`torp_fin_trim_${i + 1}`, rudderGeo, matBrass);
        rudder.rotation.z = ang - Math.PI * 0.5;
        rudder.position.set(Math.cos(ang) * rMid, Math.sin(ang) * rMid, zTailEnd - 0.016 * S);
        animGroup.add(rudder);
    }
    finGeo.dispose();
    rudderGeo.dispose();

    if (hasPropShroud) {
        const shroudGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rShroudIn, 0],
            [L.rShroudOut, 0.006 * S],
            [L.rShroudOut * 1.02, L.shroudLen * 0.55],
            [L.rShroudOut * 0.96, L.shroudLen],
            [L.rShroudIn * 0.98, L.shroudLen],
            [L.rShroudIn * 0.95, L.shroudLen * 0.5],
            [L.rShroudIn, 0]
        ], 24));
        shroudGeo.rotateX(Math.PI * 0.5);
        const shroud = markNamedPart(makeMesh('torp_prop_shroud', shroudGeo, matDarkTrim));
        shroud.position.set(0, 0, zPropHub - 0.022 * S);
        animGroup.add(shroud);
        shroudGeo.dispose();

        for (let i = 0; i < finCount; i++) {
            const ang = (i / finCount) * Math.PI * 2;
            const pA = [Math.cos(ang) * L.rTailEnd * 0.85, Math.sin(ang) * L.rTailEnd * 0.85, zPropHub + 0.026 * S];
            const pB = [Math.cos(ang) * L.rShroudIn * 1.03, Math.sin(ang) * L.rShroudIn * 1.03, zPropHub + 0.026 * S];
            makeStrutBetween(`torp_shroud_strut_${i + 1}`, pA, pB, 0.0055 * S, matSteel, { embed: 0.008 * S, parent: animGroup });
        }
    }

    // Spinning rear propeller assembly on spin_pivot (local [0,0,0] centered)
    const spinPivot = markNamedPart(mountPivotAtLocal('spin_pivot', animGroup, [0, 0, zPropHub], {
        role: 'projectile_spin', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: Math.max(90, roleProfile.idleMotion.spinRpm || 140), spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const hubGeo = makeLatheProfile([
        [0, -0.024 * S], [L.rTailEnd * 0.42, -0.020 * S],
        [L.rTailEnd * 0.78, 0.006 * S], [L.rTailEnd * 0.92, 0.030 * S], [0, 0.030 * S]
    ], 14);
    hubGeo.rotateX(Math.PI * 0.5);
    spinPivot.add(markNamedPart(makeMesh('torp_prop_hub', hubGeo, matBrass)));
    hubGeo.dispose();

    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [0.018 * S, 0.006 * S], [0.024 * S, L.rPropTip * 0.78],
        [0.012 * S, L.rPropTip * 0.96], [-0.010 * S, L.rPropTip * 0.84], [-0.008 * S, 0.008 * S]
    ], 0.005 * S, 0.0015 * S, { axis: 'z', cornerRadius: 0.003 * S }));
    for (let i = 0; i < 5; i++) {
        const ang = (i / 5) * Math.PI * 2;
        const blade = markNamedPart(makeMesh(`torp_prop_blade_${i + 1}`, bladeGeo, matBrass));
        blade.rotation.order = 'ZYX';
        blade.rotation.set(0, 0.46, ang);
        blade.position.set(0, 0, 0.004 * S);
        spinPivot.add(blade);
    }
    bladeGeo.dispose();

    const exhaustCoreGeo = new THREE.CylinderGeometry(L.rTailEnd * 0.34, L.rTailEnd * 0.24, 0.010 * S, 12);
    exhaustCoreGeo.rotateX(Math.PI * 0.5);
    const exhaustCore = makeMesh('torp_exhaust_core', exhaustCoreGeo, matGlow, false);
    exhaustCore.position.set(0, 0, -0.022 * S);
    spinPivot.add(exhaustCore);
    exhaustCoreGeo.dispose();

    // Strongly-bound sockets & physics collider
    addSocket('nose_hit', animGroup, [0, 0, zNoseTip + 0.01 * S], [0, 0, 0], { accepts: ['vfx_impact'] });
    addSocket('tail_trail', animGroup, [0, 0, zPropHub - 0.030 * S], [0, Math.PI, 0], { accepts: ['vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_torpedo_main', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'projectile' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}