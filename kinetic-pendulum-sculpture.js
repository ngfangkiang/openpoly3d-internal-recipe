// Asset: kinetic_pendulum_sculpture | Pack: abstract_hero | OpenPoly3D V1.0 Recipe
// Blueprint: Gallery-grade harmonic pendulum sculpture with twin swept gantry arches, stepped induction plinth, and articulated wave pendulums.
// Rig: handheld_showcase (core_pivot, ring_1_pivot, pendulum_1..N_pivot with zeroed rest pose).

export const meta = {
    id: 'kinetic_pendulum_sculpture',
    name: 'Kinetic Pendulum Sculpture',
    pack: 'abstract_hero',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'kinetic_sculpture', 'orbital_icon'],
    sceneTags: ['abstract', 'kinetic', 'pendulum', 'sculpture', 'gallery', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_brass', options: ['obsidian_brass', 'alabaster_cobalt', 'walnut_copper'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 0.92, min: 0.78, max: 1.08, step: 0.06 },
        pendulumCount: { type: 'integer', group: 'structure', default: 3, min: 1, max: 5, step: 2 },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Brass Triad', values: { colorway: 'obsidian_brass', accentColor: '', archHeight: 0.92, pendulumCount: 3, hasOrbitRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Alabaster Monolith', values: { colorway: 'alabaster_cobalt', accentColor: '', archHeight: 0.78, pendulumCount: 1, hasOrbitRing: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Harmonic Five', values: { colorway: 'walnut_copper', accentColor: '', archHeight: 1.08, pendulumCount: 5, hasOrbitRing: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Phase Telemetry', values: { colorway: 'obsidian_brass', accentColor: '#00E5FF', archHeight: 0.98, pendulumCount: 3, hasOrbitRing: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Cobalt Wave Array', values: { colorway: 'alabaster_cobalt', accentColor: '#FF9E2C', archHeight: 0.84, pendulumCount: 5, hasOrbitRing: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gyroscopic_orrery_stand', 'floating_mobius_monolith', 'magnetic_levitation_globe', 'prismatic_wave_totem'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeRecessedPanel, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_brass', 'alabaster_cobalt', 'walnut_copper'], 'obsidian_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 0.78, 1.08, 0.92);
    const rawCount = clampInt(options.pendulumCount, 1, 5, 3);
    const pendulumCount = rawCount % 2 === 0 ? rawCount + 1 : rawCount;
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, archHeight, pendulumCount, hasOrbitRing, nightMode, scale: S });

    const PALETTES = {
        obsidian_brass: { plinth: '#232830', frame: '#3A414A', metal: '#D4A24C', darkMetal: '#2E343E', glass: '#8FD3F4', glow: '#FF9E2C' },
        alabaster_cobalt: { plinth: '#333A46', frame: '#EEF2F7', metal: '#2F6FD6', darkMetal: '#485260', glass: '#B5E6FF', glow: '#00E5FF' },
        walnut_copper: { plinth: '#5A3A22', frame: '#8A5E3B', metal: '#C97B4B', darkMetal: '#3B2F2A', glass: '#FFE3B8', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const footH = 0.028 * S;
    const plinthH = 0.145 * S;
    const deckH = 0.042 * S;
    const deckTopY = footH + plinthH + deckH - 0.016 * S;
    const fulcrumY = deckTopY + archHeight * S;
    const archSpanX = (0.34 + (pendulumCount - 1) * 0.032) * S;
    const axleHalfW = archSpanX * 0.86;
    const bobRadius = (pendulumCount >= 5 ? 0.056 : 0.068) * S;

    const L = strictLayout({
        S,
        footH,
        plinthW: Math.max(0.84 * S, archSpanX * 2 + 0.24 * S),
        plinthH,
        plinthD: 0.56 * S,
        deckH,
        deckTopY,
        fulcrumY,
        archSpanX,
        axleHalfW,
        crownCoreY: fulcrumY + 0.19 * S,
        rBob: bobRadius,
        rAxle: 0.022 * S,
        rCore: 0.072 * S,
        rOrbit: Math.max(archSpanX + 0.16 * S, archHeight * 0.52 * S),
        ringCenterY: deckTopY + archHeight * 0.52 * S,
        maxRodLen: archHeight * S - 0.19 * S
    });

    const matPlinth = makeMat('mat_sculpture_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: colorway === 'walnut_copper' ? 'wood' : 'stone'
    });
    const matFrame = makeMat('mat_sculpture_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.36, metalness: 0.14, hdrClearcoat: 0.55
    });
    const matMetal = makeMat('mat_sculpture_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matDarkMetal = makeMat('mat_sculpture_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.82
    });
    const matGlass = makeMat('mat_sculpture_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_sculpture_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sculpture_plinth) matByName.mat_sculpture_plinth.color.set(p.plinth);
        if (matByName.mat_sculpture_frame) matByName.mat_sculpture_frame.color.set(p.frame);
        if (matByName.mat_sculpture_metal) matByName.mat_sculpture_metal.color.set(p.metal);
        if (matByName.mat_sculpture_dark_metal) matByName.mat_sculpture_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_sculpture_glass) matByName.mat_sculpture_glass.color.set(p.glass);
        if (matByName.mat_sculpture_glow) {
            matByName.mat_sculpture_glow.color.set(g);
            setDayEmissive(matByName.mat_sculpture_glow, g, 0.32);
            setNightEmissive(matByName.mat_sculpture_glow, g, 1.45);
        }
    });

    // 1. Stepped Gallery Plinth & Isolation Feet
    const footGeo = makeRoundedBox(0.11 * S, L.footH, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * (L.plinthW * 0.41), L.footH * 0.5, sz * (L.plinthD * 0.38));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plinthBase = markNamedPart(makeMesh('sculpture_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, 3, 2.55), matPlinth));
    plinthBase.position.set(0, L.footH - 0.006 * S + L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthDeck = markNamedPart(makeMesh('sculpture_plinth_deck', makeRoundedBox(L.plinthW - 0.085 * S, L.deckH, L.plinthD - 0.085 * S, 0.014 * S, 3, 2.55), matFrame));
    plinthDeck.position.set(0, L.deckTopY - L.deckH * 0.5, 0);
    animGroup.add(plinthDeck);

    // Front Spec Plaque (zero burial, mounted via mountOnBounds + mountSurfaceDecal)
    const plaqueBezel = markNamedPart(makeMesh('sculpture_plaque_bezel', makeRoundedBox(0.34 * S, 0.088 * S, 0.036 * S, 0.010 * S, 2, 2.6), matMetal));
    mountOnBounds(plaqueBezel, plinthBase, '+z', 0.010 * S, [0, 0, 0], animGroup);
    const matPlaque = makeCanvasDecal('mat_sculpture_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#12161E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        for (let i = 0; i <= 40; i++) {
            const x = 36 + (i / 40) * (w - 72);
            const y = h * 0.68 + Math.sin((i / 40) * Math.PI * 4) * 18;
            if (i === 0) ctx2d.moveTo(x, y);
            else ctx2d.lineTo(x, y);
        }
        ctx2d.stroke();
        ctx2d.fillStyle = '#F2F5FA';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('HARMONIC PHASE', w * 0.5, 58, w - 56);
    }, { width: 512, height: 160, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true });
    mountSurfaceDecal('sculpture_plaque_face', plaqueBezel, matPlaque, [0.29 * S, 0.064 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

    // Rear Inspection Bay & Calibration Dial (back_34 detail)
    const rearBay = markNamedPart(makeMesh('sculpture_rear_bay', makeRecessedPanel(L.plinthW * 0.44, L.plinthH * 0.62, 0.036 * S, 0.026 * S, 0.020 * S, 0.006 * S), matDarkMetal));
    rearBay.rotation.y = Math.PI;
    rearBay.position.set(0, plinthBase.position.y, -L.plinthD * 0.5 + 0.012 * S);
    animGroup.add(rearBay);

    const dialGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, 0.022 * S], [0.018 * S, 0.028 * S], [0, 0.028 * S]], 16);
    const rearDial = makeMesh('sculpture_rear_dial', dialGeo, matMetal);
    rearDial.rotation.x = -Math.PI * 0.5;
    rearDial.position.set(L.plinthW * 0.12, plinthBase.position.y, -L.plinthD * 0.5 - 0.002 * S);
    animGroup.add(rearDial);
    dialGeo.dispose();

    // Base Magnetic Induction Dish (top_down focal detail)
    const dishGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.23 * S, 0.016 * S], [0.19 * S, 0.032 * S],
        [0.14 * S, 0.020 * S], [0.05 * S, 0.026 * S], [0, 0.026 * S]
    ], 28);
    const inductionDish = markNamedPart(makeMesh('sculpture_induction_dish', dishGeo, matDarkMetal));
    inductionDish.position.set(0, L.deckTopY - 0.006 * S, 0);
    animGroup.add(inductionDish);
    dishGeo.dispose();

    const coilRingGeo = new THREE.TorusGeometry(0.165 * S, 0.010 * S, 8, 32);
    const coilRing = makeMesh('sculpture_induction_coil', coilRingGeo, matGlow, false);
    coilRing.rotation.x = Math.PI * 0.5;
    coilRing.position.set(0, L.deckTopY + 0.022 * S, 0);
    animGroup.add(coilRing);
    coilRingGeo.dispose();

    const boltGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const bolt = makeMesh(`induction_bolt_${i + 1}`, boltGeo, matMetal);
        bolt.position.set(Math.cos(ang) * 0.21 * S, L.deckTopY + 0.012 * S, Math.sin(ang) * 0.21 * S);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    // 2. Twin Swept Gantry Arches, Rear Buttresses & Fulcrum Bridge
    const collarBaseGeo = makeLatheProfile([[0, 0], [0.072 * S, 0], [0.068 * S, 0.028 * S], [0.052 * S, 0.052 * S], [0, 0.052 * S]], 20);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const baseCollar = makeMesh(`gantry_collar_${tag}`, collarBaseGeo, matMetal);
        baseCollar.position.set(sx * L.archSpanX, L.deckTopY - 0.008 * S, 0);
        animGroup.add(baseCollar);

        const archPts = [
            [sx * L.archSpanX, L.deckTopY - 0.010 * S, 0],
            [sx * (L.archSpanX + 0.045 * S), L.deckTopY + archHeight * 0.34 * S, 0],
            [sx * (L.archSpanX + 0.018 * S), L.deckTopY + archHeight * 0.72 * S, 0],
            [sx * L.axleHalfW, L.fulcrumY, 0]
        ];
        const archGeo = makeTaperedTube(archPts, [0.036 * S, 0.032 * S, 0.028 * S, 0.026 * S], 20, 10, {
            profile: 'strap', aspect: 1.85, widthHint: [0, 0, 1]
        });
        const archMesh = markNamedPart(makeMesh(`gantry_arch_${tag}`, archGeo, matFrame));
        animGroup.add(archMesh);

        // Rear diagonal buttress for 3D structural depth
        makeStrutBetween(
            `gantry_buttress_${tag}`,
            [sx * (L.archSpanX - 0.02 * S), L.deckTopY + 0.01 * S, -L.plinthD * 0.34],
            [sx * (L.archSpanX + 0.025 * S), L.deckTopY + archHeight * 0.56 * S, -0.01 * S],
            [0.020 * S, 0.016 * S],
            matDarkMetal,
            { embed: 0.018 * S, parent: animGroup }
        );

        // Upper bearing pillow-block
        const bearingBlock = markNamedPart(makeMesh(`fulcrum_bearing_${tag}`, makeRoundedBox(0.072 * S, 0.095 * S, 0.095 * S, 0.016 * S, 2, 2.5), matMetal));
        bearingBlock.position.set(sx * L.axleHalfW, L.fulcrumY, 0);
        animGroup.add(bearingBlock);
    }
    collarBaseGeo.dispose();

    // Horizontal Fulcrum Axle Shaft
    const axleLen = L.axleHalfW * 2 + 0.10 * S;
    const axleGeo = makeLatheProfile([
        [0, -axleLen * 0.5], [L.rAxle * 1.25, -axleLen * 0.5], [L.rAxle * 1.25, -axleLen * 0.44],
        [L.rAxle, -axleLen * 0.43], [L.rAxle, axleLen * 0.43],
        [L.rAxle * 1.25, axleLen * 0.44], [L.rAxle * 1.25, axleLen * 0.5], [0, axleLen * 0.5]
    ], 16);
    const axleMesh = markNamedPart(makeMesh('fulcrum_axle_shaft', axleGeo, matDarkMetal));
    axleMesh.rotation.z = -Math.PI * 0.5;
    axleMesh.position.set(0, L.fulcrumY, 0);
    animGroup.add(axleMesh);
    axleGeo.dispose();

    // Upper Crown Arch & Energy Core (core_pivot)
    const crownPts = [
        [-L.axleHalfW, L.fulcrumY + 0.02 * S, 0],
        [-L.axleHalfW * 0.55, L.fulcrumY + 0.16 * S, 0],
        [0, L.crownCoreY + 0.085 * S, 0],
        [L.axleHalfW * 0.55, L.fulcrumY + 0.16 * S, 0],
        [L.axleHalfW, L.fulcrumY + 0.02 * S, 0]
    ];
    const crownArchGeo = makeTaperedTube(crownPts, [0.022 * S, 0.026 * S, 0.030 * S, 0.026 * S, 0.022 * S], 22, 10, {
        profile: 'strap', aspect: 1.6, widthHint: [0, 0, 1]
    });
    animGroup.add(markNamedPart(makeMesh('sculpture_crown_arch', crownArchGeo, matMetal)));

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.crownCoreY - 0.015 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.8 }
    }));
    corePivot.add(makeMesh('sculpture_core_crystal', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0))), matGlow, false));
    const coreHaloGeo = new THREE.TorusGeometry(L.rCore * 1.38, 0.008 * S, 8, 24);
    const coreHalo = makeMesh('sculpture_core_bezel', coreHaloGeo, matMetal);
    coreHalo.rotation.x = Math.PI * 0.35;
    corePivot.add(coreHalo);
    coreHaloGeo.dispose();

    // 3. Articulated Kinetic Pendulum Array (1, 3, or 5 Harmonic Arms)
    const bobGeo = makeLatheProfile([
        [0, -L.rBob * 0.92], [L.rBob * 0.32, -L.rBob * 0.85], [L.rBob * 0.88, -L.rBob * 0.42],
        [L.rBob, 0], [L.rBob * 0.88, L.rBob * 0.42], [L.rBob * 0.36, L.rBob * 0.82], [0, L.rBob * 0.92]
    ], 20);
    const collarGeo = makeLatheProfile([
        [0, -0.024 * S], [L.rAxle * 1.85, -0.024 * S], [L.rAxle * 1.85, 0.024 * S], [0, 0.024 * S]
    ], 14);
    const lensGeo = new THREE.SphereGeometry(L.rBob * 0.42, 12, 10);
    const bandGeo = new THREE.TorusGeometry(L.rBob * 1.02, 0.009 * S, 8, 24);

    const midIdx = (pendulumCount - 1) * 0.5;
    const xStep = pendulumCount > 1 ? (L.axleHalfW * 1.48) / (pendulumCount - 1) : 0;

    for (let i = 0; i < pendulumCount; i++) {
        const rel = i - midIdx;
        const px = rel * xStep;
        const distNorm = midIdx > 0 ? Math.abs(rel) / midIdx : 0;
        const rodLen = L.maxRodLen * (1.0 - distNorm * 0.16);
        const phaseRad = pendulumCount === 1 ? 0.24 : (rel / Math.max(1, midIdx)) * 0.38;

        const pPivot = markNamedPart(mountPivotAtLocal(`pendulum_${i + 1}_pivot`, animGroup, [px, L.fulcrumY, 0], {
            role: 'pendulum_swing', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-48, 48] },
            idleMotion: { swayAmpDeg: Math.round(28 - distNorm * 8), swayHz: Number((0.65 + i * 0.11).toFixed(2)) }
        }));
        const pOffset = makeOffsetGroup(pPivot, `pendulum_${i + 1}_offset`, { rot: [phaseRad, 0, 0] });

        const hubCollar = makeMesh(`pendulum_${i + 1}_hub`, collarGeo, matMetal);
        hubCollar.rotation.z = -Math.PI * 0.5;
        pOffset.add(hubCollar);

        // Twin V-braced suspension rods down to bob
        makeStrutBetween(`pendulum_${i + 1}_rod_a`, [0, -0.010 * S, 0.016 * S], [0, -rodLen, 0], 0.0085 * S, matDarkMetal, { embed: 0.014 * S, parent: pOffset });
        makeStrutBetween(`pendulum_${i + 1}_rod_b`, [0, -0.010 * S, -0.016 * S], [0, -rodLen, 0], 0.0085 * S, matDarkMetal, { embed: 0.014 * S, parent: pOffset });

        const bobMesh = makeMesh(`pendulum_${i + 1}_bob`, bobGeo, i % 2 === 0 ? matMetal : matFrame);
        bobMesh.position.set(0, -rodLen, 0);
        pOffset.add(bobMesh);

        const bobBand = makeMesh(`pendulum_${i + 1}_band`, bandGeo, matDarkMetal);
        bobBand.position.set(0, -rodLen, 0);
        pOffset.add(bobBand);

        const bobCore = makeMesh(`pendulum_${i + 1}_core`, lensGeo, matGlow, false);
        bobCore.scale.set(0.65, 0.65, 1.32);
        bobCore.position.set(0, -rodLen, 0);
        pOffset.add(bobCore);

        const bobGlass = makeMesh(`pendulum_${i + 1}_glass`, lensGeo, matGlass, false);
        bobGlass.scale.set(0.86, 0.86, 1.48);
        bobGlass.position.set(0, -rodLen, 0);
        pOffset.add(bobGlass);
    }
    bobGeo.dispose();
    collarGeo.dispose();
    lensGeo.dispose();
    bandGeo.dispose();

    // 4. Optional Outer Orbital Gimbal Ring (ring_1_pivot)
    if (hasOrbitRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.ringCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringOffset = makeOffsetGroup(ringPivot, 'ring_1_offset', { rot: [0.32, 0, 0.22] });

        const orbitGeo = new THREE.TorusGeometry(L.rOrbit, 0.018 * S, 10, 36);
        ringOffset.add(makeMesh('sculpture_orbit_ring', orbitGeo, matMetal));
        orbitGeo.dispose();

        const nodeGeo = makeRoundedBox(0.056 * S, 0.056 * S, 0.056 * S, 0.012 * S, 2, 2.5);
        const pipGeo = new THREE.OctahedronGeometry(0.024 * S, 0);
        for (let k = 0; k < 4; k++) {
            const ang = (k * Math.PI) * 0.5;
            const nx = Math.cos(ang) * L.rOrbit;
            const ny = Math.sin(ang) * L.rOrbit;
            const marker = makeMesh(`orbit_node_${k + 1}`, nodeGeo, k % 2 === 0 ? matFrame : matDarkMetal);
            marker.position.set(nx, ny, 0);
            marker.rotation.z = ang;
            ringOffset.add(marker);
            if (k % 2 === 0) {
                const pip = makeMesh(`orbit_pip_${k + 1}`, bakeConvexEdgeHighlight(makeFaceted(pipGeo.clone())), matGlow, false);
                pip.position.set(nx, ny, 0.032 * S);
                ringOffset.add(pip);
            }
        }
        nodeGeo.dispose();
        pipGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.crownCoreY + 0.18 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_kinetic_sculpture_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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