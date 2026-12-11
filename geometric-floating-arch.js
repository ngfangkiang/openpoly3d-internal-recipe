// Asset: geometric_floating_arch | Pack: abstract_hero | OpenPoly3D V1.0 Recipe
// Sculptural levitating geometric arch over a stepped magnetic plinth with orbiting satellites.
// Rig: handheld_showcase | Archetype: web3d_showcase | Pivot: bottom-center (auto-bottom)

export const meta = {
    id: 'geometric_floating_arch',
    name: 'Geometric Floating Arch',
    pack: 'abstract_hero',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_sculpture', 'levitating_portal'],
    sceneTags: ['abstract', 'geometric', 'arch', 'floating', 'minimalist', 'sculpture', 'hero', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'alabaster_brass', options: ['alabaster_brass', 'obsidian_cobalt', 'terracotta_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extrudeDepth: { type: 'number', group: 'proportion', default: 0.24, min: 0.16, max: 0.34, step: 0.03 },
        orbitCount: { type: 'integer', group: 'structure', default: 3, min: 0, max: 5, step: 1 },
        hasSideMonoliths: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Alabaster Gallery Arch',
            values: { colorway: 'alabaster_brass', accentColor: '', extrudeDepth: 0.24, orbitCount: 3, hasSideMonoliths: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Minimal Floating Portal',
            values: { colorway: 'obsidian_cobalt', accentColor: '', extrudeDepth: 0.16, orbitCount: 0, hasSideMonoliths: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Monumental Arch',
            values: { colorway: 'terracotta_jade', accentColor: '', extrudeDepth: 0.34, orbitCount: 5, hasSideMonoliths: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Luminescent Portal',
            values: { colorway: 'obsidian_cobalt', accentColor: '#00E5FF', extrudeDepth: 0.24, orbitCount: 4, hasSideMonoliths: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Sculptural Solo Arch',
            values: { colorway: 'alabaster_brass', accentColor: '#FF9E2C', extrudeDepth: 0.28, orbitCount: 2, hasSideMonoliths: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['levitating_torus_monolith', 'kinetic_prism_obelisk', 'orbital_sphere_plinth', 'faceted_ribbon_sculpture'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['alabaster_brass', 'obsidian_cobalt', 'terracotta_jade'], 'alabaster_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extrudeDepth = clamp(options.extrudeDepth, 0.16, 0.34, 0.24);
    const orbitCount = clampInt(options.orbitCount, 0, 5, 3);
    const hasSideMonoliths = options.hasSideMonoliths !== undefined ? Boolean(options.hasSideMonoliths) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, extrudeDepth, orbitCount, hasSideMonoliths, nightMode, scale: S });

    const PALETTES = {
        alabaster_brass: { primary: '#F1ECE2', metal: '#D4A24C', plinth: '#343840', darkTrim: '#4B525E', glass: '#9CE3F8', glow: '#FF9E2C' },
        obsidian_cobalt: { primary: '#2D3442', metal: '#88A6C8', plinth: '#1E232B', darkTrim: '#3C4658', glass: '#7CC6FE', glow: '#00E5FF' },
        terracotta_jade: { primary: '#C96D53', metal: '#D6AE68', plinth: '#2F3633', darkTrim: '#42524C', glass: '#89E3C6', glow: '#38F2B0' }
    };
    const pal = PALETTES[colorway] || PALETTES.alabaster_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: (hasSideMonoliths ? 1.18 : 0.96) * S,
        plinthD: 0.62 * S,
        plinthBotH: 0.11 * S,
        plinthTopH: 0.065 * S,
        plinthH: 0.175 * S,
        hoverGap: 0.15 * S,
        rOuter: 0.42 * S,
        rInner: 0.245 * S,
        legH: 0.40 * S,
        archD: extrudeDepth * S,
        portalCenterY: 0.175 * S + 0.15 * S + 0.38 * S,
        archBaseY: 0.175 * S + 0.15 * S,
        archApexY: 0.175 * S + 0.15 * S + 0.40 * S + 0.42 * S,
        rOrbit: 0.515 * S,
        rCore: 0.115 * S,
        rEmitter: 0.14 * S
    });

    const matPrimary = makeMat('mat_arch_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.36, metalness: 0.06, hdrClearcoat: 0.45
    });
    const matMetal = makeMat('mat_arch_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_arch_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.86, metalness: 0.03, microKind: 'stone'
    });
    const matDarkTrim = makeMat('mat_arch_dark_trim', 'secondary_trim', {
        color: pal.darkTrim, roughness: 0.54, metalness: 0.18, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_arch_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_arch_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.34,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.34,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.alabaster_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_arch_primary) matByName.mat_arch_primary.color.set(p.primary);
        if (matByName.mat_arch_metal) matByName.mat_arch_metal.color.set(p.metal);
        if (matByName.mat_arch_plinth) matByName.mat_arch_plinth.color.set(p.plinth);
        if (matByName.mat_arch_dark_trim) matByName.mat_arch_dark_trim.color.set(p.darkTrim);
        if (matByName.mat_arch_glass) matByName.mat_arch_glass.color.set(p.glass);
        if (matByName.mat_arch_glow) {
            matByName.mat_arch_glow.color.set(g);
            setDayEmissive(matByName.mat_arch_glow, g, 0.34);
            setNightEmissive(matByName.mat_arch_glow, g, 1.55);
        }
    });

    // 1. Grounded Stepped Architectural Plinth
    const plinthBot = markNamedPart(makeMesh(
        'arch_plinth_tier_bot',
        makeRoundedBox(L.plinthW, L.plinthBotH, L.plinthD, 0.024 * S, 3, roleProfile.smoothness),
        matPlinth
    ));
    plinthBot.position.set(0, L.plinthBotH * 0.5 + 0.014 * S, 0);
    animGroup.add(plinthBot);

    const plinthTop = markNamedPart(makeMesh(
        'arch_plinth_tier_top',
        makeRoundedBox(L.plinthW - 0.08 * S, L.plinthTopH, L.plinthD - 0.08 * S, 0.018 * S, 3, roleProfile.smoothness),
        matDarkTrim
    ));
    plinthTop.position.set(0, L.plinthBotH + 0.014 * S + L.plinthTopH * 0.5 - 0.010 * S, 0);
    animGroup.add(plinthTop);

    const plinthTopSurfaceY = L.plinthBotH + 0.014 * S + L.plinthTopH - 0.010 * S;

    const footGeo = makeRoundedBox(0.11 * S, 0.024 * S, 0.11 * S, 0.008 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`arch_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * (L.plinthW * 0.42), 0.012 * S, sz * (L.plinthD * 0.38));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    // Top recessed magnetic levitation bay (recess floor strictly proud of plinthTopSurfaceY)
    const wellGeo = makeRecessedPanel(0.68 * S, 0.036 * S, 0.34 * S, 0.034 * S, 0.018 * S, 0.006 * S, { upAxis: '+y' });
    const plinthWell = markNamedPart(makeMesh('arch_plinth_well', wellGeo, matPlinth));
    plinthWell.position.set(0, plinthTopSurfaceY + 0.008 * S, 0);
    animGroup.add(plinthWell);

    const emitterRingGeo = makeLatheProfile([
        [0, 0], [L.rEmitter, 0], [L.rEmitter, 0.012 * S],
        [L.rEmitter * 0.84, 0.018 * S], [L.rEmitter * 0.72, 0.014 * S], [0, 0.014 * S]
    ], lodSeg(24, 14));
    const emitterRing = makeMesh('arch_plinth_emitter_ring', emitterRingGeo, matMetal);
    emitterRing.position.set(0, plinthTopSurfaceY + 0.006 * S, 0);
    animGroup.add(emitterRing);

    const emitterCoreGeo = makeLatheProfile([
        [0, 0], [L.rEmitter * 0.62, 0], [L.rEmitter * 0.56, 0.014 * S], [0, 0.016 * S]
    ], lodSeg(20, 12));
    const emitterCore = makeMesh('arch_plinth_emitter_core', emitterCoreGeo, matGlow, false);
    emitterCore.position.set(0, plinthTopSurfaceY + 0.014 * S, 0);
    animGroup.add(emitterCore);

    // Front curator spec plaque (mounted via mountOnBounds + mountSurfaceDecal)
    const plaqueHousing = markNamedPart(makeMesh(
        'arch_plaque_bezel',
        makeRoundedBox(0.30 * S, 0.082 * S, 0.036 * S, 0.010 * S, 2, 2.55),
        matMetal
    ));
    mountOnBounds(plaqueHousing, plinthBot, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_arch_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#F2EFE9';
        ctx2d.font = '700 34px sans-serif';
        ctx2d.fillText('ARCH · 01', 34, 68, w - 68);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = '600 22px monospace';
        ctx2d.fillText('MAG-LEV SCULPTURE', 34, 114, w - 68);
        ctx2d.fillRect(w - 110, 44, 72, 10);
        ctx2d.fillRect(w - 86, 66, 48, 8);
    }, {
        width: 512, height: 152,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('arch_plaque_face', plaqueHousing, matPlaque, [0.255 * S, 0.058 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Rear plinth calibration vent + bolts (for back_34 polish)
    const rearVentGeo = makeRecessedPanel(0.30 * S, 0.072 * S, 0.034 * S, 0.018 * S, 0.015 * S, 0.005 * S, { upAxis: '-z' });
    const rearVent = makeMesh('arch_plinth_rear_vent', rearVentGeo, matDarkTrim);
    rearVent.position.set(0, L.plinthBotH * 0.5 + 0.014 * S, -L.plinthD * 0.5 - 0.006 * S);
    animGroup.add(rearVent);

    const boltGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.016 * S, 6);
    boltGeo.rotateX(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const bolt = makeMesh(`arch_plinth_rear_bolt_${sx > 0 ? 'l' : 'r'}`, boltGeo, matMetal);
        bolt.position.set(sx * 0.22 * S, L.plinthBotH * 0.5 + 0.014 * S, -L.plinthD * 0.5 - 0.004 * S);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    // Helper for building clean 2D arch contour (CCW, non-self-intersecting)
    const makeArchPoints = (rOut, rIn, legHeight, arcSegs) => {
        const pts = [[rOut, 0]];
        for (let i = 0; i <= arcSegs; i++) {
            const a = (i / arcSegs) * Math.PI;
            pts.push([Math.cos(a) * rOut, legHeight + Math.sin(a) * rOut]);
        }
        pts.push([-rOut, 0], [-rIn, 0]);
        for (let i = arcSegs; i >= 0; i--) {
            const a = (i / arcSegs) * Math.PI;
            pts.push([Math.cos(a) * rIn, legHeight + Math.sin(a) * rIn]);
        }
        pts.push([rIn, 0]);
        return pts;
    };

    const markFloat = (m) => {
        m.userData.allowFloat = true;
        return m;
    };

    // 2. Levitating Hero Geometric Arch Assembly
    const archPivot = markNamedPart(mountPivotAtLocal('arch_float_pivot', animGroup, [0, L.archBaseY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.024 * S, bobHz: 0.55 }
    }));

    const arcSegs = lodSeg(22, 14);
    const outerArchGeo = makeBeveledExtrude(makeArchPoints(L.rOuter, L.rInner, L.legH, arcSegs), L.archD, 0.018 * S, {
        axis: 'z', cornerRadius: 0.012 * S, cornerSegments: 2, bevelSegments: 3, smoothBevel: true
    });
    const archOuter = markFloat(markNamedPart(makeMesh('arch_outer_shell', outerArchGeo, matPrimary)));
    archPivot.add(archOuter);

    // Inner proud metallic liner sandwich (protrudes cleanly +/-12 mm on Z, inset radially)
    const linerGeo = makeBeveledExtrude(
        makeArchPoints(L.rInner + 0.036 * S, L.rInner - 0.012 * S, L.legH, arcSegs),
        L.archD + 0.024 * S, 0.008 * S,
        { axis: 'z', cornerRadius: 0.006 * S, cornerSegments: 2, bevelSegments: 2, smoothBevel: true }
    );
    const archLiner = markFloat(markNamedPart(makeMesh('arch_inner_liner', linerGeo, matMetal)));
    archPivot.add(archLiner);

    // Subtle localized soffit light tube tucked inside arch crown (<= 10% emissive rule)
    const soffitPts = [];
    for (let i = 0; i <= 12; i++) {
        const a = 0.22 * Math.PI + (i / 12) * (0.56 * Math.PI);
        soffitPts.push([Math.cos(a) * (L.rInner - 0.018 * S), L.legH + Math.sin(a) * (L.rInner - 0.018 * S), 0]);
    }
    const soffitGlowGeo = makeTaperedTube(soffitPts, 0.011 * S, lodSeg(16, 10), 8, {
        profile: 'round', capEnds: true, widthHint: [0, 0, 1]
    });
    const soffitGlow = markFloat(makeMesh('arch_soffit_glow_arc', soffitGlowGeo, matGlow, false));
    archPivot.add(soffitGlow);

    // Sculpted pier end-caps, metallic collars, downward mag-lev pucks & rear counterbalance fins
    const pierCenterX = (L.rOuter + L.rInner) * 0.5;
    const pierW = (L.rOuter - L.rInner);
    const shoeGeo = makeRoundedBox(pierW + 0.028 * S, 0.048 * S, L.archD + 0.032 * S, 0.010 * S, 2, 2.5);
    const collarGeo = makeRoundedBox(pierW + 0.040 * S, 0.026 * S, L.archD + 0.042 * S, 0.008 * S, 2, 2.5);
    const puckGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.048 * S, 0.016 * S], [0.032 * S, 0.022 * S], [0, 0.022 * S]
    ], lodSeg(14, 10));
    const rearFinGeo = makeRoundedBox(0.038 * S, L.legH * 0.72, 0.044 * S, 0.009 * S, 2, 2.4);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const shoe = markFloat(makeMesh(`arch_pier_shoe_${tag}`, shoeGeo, matDarkTrim));
        shoe.position.set(sx * pierCenterX, 0.004 * S, 0);
        const collar = markFloat(makeMesh(`arch_pier_collar_${tag}`, collarGeo, matMetal));
        collar.position.set(sx * pierCenterX, 0.048 * S, 0);
        const puck = markFloat(makeMesh(`arch_pier_emitter_${tag}`, puckGeo, matGlow, false));
        puck.rotation.x = Math.PI;
        puck.position.set(sx * pierCenterX, -0.016 * S, 0);
        const rearFin = markFloat(makeMesh(`arch_rear_fin_${tag}`, rearFinGeo, matMetal));
        rearFin.position.set(sx * pierCenterX, L.legH * 0.54, -L.archD * 0.5 - 0.014 * S);
        archPivot.add(shoe, collar, puck, rearFin);
    }
    shoeGeo.dispose();
    collarGeo.dispose();
    puckGeo.dispose();
    rearFinGeo.dispose();

    // Crown keystone bracket & faceted finial (top_down & front_34 focal anchor)
    const crownLocalY = L.legH + L.rOuter;
    const crownBracket = markFloat(makeMesh(
        'arch_crown_bracket',
        makeRoundedBox(0.14 * S, 0.052 * S, L.archD + 0.036 * S, 0.012 * S, 2, 2.5),
        matMetal
    ));
    crownBracket.position.set(0, crownLocalY + 0.004 * S, 0);
    const crownKeystone = markFloat(markNamedPart(makeMesh(
        'arch_crown_keystone',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 0))),
        matPrimary
    )));
    crownKeystone.scale.set(1.0, 1.35, 0.85);
    crownKeystone.position.set(0, crownLocalY + 0.075 * S, 0);
    archPivot.add(crownBracket, crownKeystone);

    // 3. Central Levitating Geometric Core
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.portalCenterY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 15, spinAxis: 'y', bobAmpMeters: 0.018 * S, bobHz: 0.85 }
    }));

    const coreCrystal = markFloat(makeMesh(
        'arch_core_crystal',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore * 0.68, 0))),
        matGlow, false
    ));
    const coreGlass = markFloat(makeMesh(
        'arch_core_glass_shell',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rCore * 1.12, 0))),
        matGlass, false
    ));
    const finialGeo = makeLatheProfile([
        [0, 0], [0.034 * S, 0.014 * S], [0.022 * S, 0.036 * S], [0, 0.088 * S]
    ], lodSeg(12, 8));
    const finialTop = markFloat(makeMesh('arch_core_finial_top', finialGeo, matMetal));
    finialTop.position.set(0, L.rCore * 1.02, 0);
    const finialBot = markFloat(makeMesh('arch_core_finial_bot', finialGeo, matMetal));
    finialBot.rotation.x = Math.PI;
    finialBot.position.set(0, -L.rCore * 1.02, 0);
    finialGeo.dispose();

    corePivot.add(coreCrystal, coreGlass, finialTop, finialBot);

    // 4. Gyroscopic Orbiting Ring & Geometric Satellites (structure knob)
    if (orbitCount > 0) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.portalCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        const orbitGroup = new THREE.Group();
        orbitGroup.name = 'arch_orbit_plane';
        orbitGroup.rotation.set(0.38, 0, 0.22);
        ringPivot.add(orbitGroup);

        const ringGeo = new THREE.TorusGeometry(L.rOrbit, 0.015 * S, 8, lodSeg(32, 20));
        ringGeo.rotateX(Math.PI * 0.5);
        const orbitRing = markFloat(makeMesh('arch_orbit_ring', ringGeo, matMetal));
        orbitGroup.add(orbitRing);
        ringGeo.dispose();

        const satOctaGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.046 * S, 0)));
        const satCubeGeo = makeRoundedBox(0.068 * S, 0.068 * S, 0.068 * S, 0.012 * S, 2, 2.5);
        const satSphereGeo = new THREE.SphereGeometry(0.042 * S, 12, 10);

        for (let i = 0; i < orbitCount; i++) {
            const ang = (i / orbitCount) * Math.PI * 2 + 0.35;
            const kind = i % 3;
            const geo = kind === 0 ? satOctaGeo : (kind === 1 ? satCubeGeo : satSphereGeo);
            const mat = kind === 0 ? matPrimary : (kind === 1 ? matMetal : matDarkTrim);
            const sat = markFloat(makeMesh(`arch_orbit_sat_${i + 1}`, geo, mat));
            sat.position.set(Math.cos(ang) * L.rOrbit, 0, Math.sin(ang) * L.rOrbit);
            sat.rotation.set(0.3 * i, ang, 0.2 * i);
            orbitGroup.add(sat);
        }
        satOctaGeo.dispose();
        satCubeGeo.dispose();
        satSphereGeo.dispose();
    }

    // 5. Flanking Asymmetric Floating Geometric Monoliths (structure knob)
    if (hasSideMonoliths) {
        const padGeo = makeLatheProfile([
            [0, 0], [0.064 * S, 0], [0.058 * S, 0.016 * S], [0.042 * S, 0.022 * S], [0, 0.022 * S]
        ], lodSeg(14, 10));

        const padL = makeMesh('arch_monolith_pad_l', padGeo, matMetal);
        padL.position.set(0.47 * S, plinthTopSurfaceY - 0.004 * S, 0.04 * S);
        const padR = makeMesh('arch_monolith_pad_r', padGeo, matMetal);
        padR.position.set(-0.47 * S, plinthTopSurfaceY - 0.004 * S, -0.04 * S);
        animGroup.add(padL, padR);
        padGeo.dispose();

        // Left (-X viewer-right) tall tapered prism monolith
        const monoL = markFloat(makeMesh(
            'arch_monolith_pillar_l',
            makeRoundedBox(0.092 * S, 0.34 * S, 0.092 * S, 0.014 * S, { segments: 2, smoothness: 2.5, taper: 0.72 }),
            matPrimary
        ));
        monoL.position.set(0.47 * S, L.archBaseY + 0.20 * S, 0.04 * S);
        const monoLCap = markFloat(makeMesh(
            'arch_monolith_cap_l',
            bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.046 * S, 0))),
            matMetal
        ));
        monoLCap.position.set(0.47 * S, L.archBaseY + 0.43 * S, 0.04 * S);

        // Right (-X) stepped twin-block monolith with glowing core spacer
        const monoRBot = markFloat(makeMesh(
            'arch_monolith_block_r_bot',
            makeRoundedBox(0.096 * S, 0.16 * S, 0.096 * S, 0.014 * S, 2, 2.5),
            matDarkTrim
        ));
        monoRBot.position.set(-0.47 * S, L.archBaseY + 0.10 * S, -0.04 * S);
        const monoRTop = markFloat(makeMesh(
            'arch_monolith_block_r_top',
            makeRoundedBox(0.078 * S, 0.11 * S, 0.078 * S, 0.012 * S, 2, 2.5),
            matPrimary
        ));
        monoRTop.position.set(-0.47 * S, L.archBaseY + 0.275 * S, -0.04 * S);
        const monoRCore = markFloat(makeMesh(
            'arch_monolith_spacer_r',
            bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.030 * S, 0))),
            matGlow, false
        ));
        monoRCore.position.set(-0.47 * S, L.archBaseY + 0.20 * S, -0.04 * S);

        animGroup.add(monoL, monoLCap, monoRBot, monoRTop, monoRCore);
    }

    // 6. Standard Socket & Analytical Colliders
    addSocket('label_anchor', animGroup, [0, L.archApexY + 0.22 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider([plinthBot, plinthTop], { name: 'col_arch_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([archPivot, corePivot], { name: 'col_arch_sculpture', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}