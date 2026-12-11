// Asset: submarine_periscope_mast | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Telescoping naval periscope mast with 360-deg azimuth turntable, pitching optics & ESM radar pod.

export const meta = {
    id: 'submarine_periscope_mast',
    name: 'Submarine Periscope Mast',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'optical_periscope', 'telescoping_mast', 'pipe_ports'],
    sceneTags: ['submarine', 'periscope', 'mast', 'naval', 'optical', 'radar', 'military', 'rotary'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'naval_slate', options: ['naval_slate', 'stealth_black', 'brass_nautilus'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        mastExtension: { type: 'number', group: 'proportion', default: 0.65, min: 0.15, max: 1.0, step: 0.05 },
        hasRadarPod: { type: 'boolean', group: 'structure', default: true },
        hasHandgrips: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Naval Patrol Periscope',
            values: { colorway: 'naval_slate', accentColor: '', mastExtension: 0.65, hasRadarPod: true, hasHandgrips: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Stowed Stealth Mast',
            values: { colorway: 'stealth_black', accentColor: '', mastExtension: 0.2, hasRadarPod: false, hasHandgrips: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Full-Extension Nautilus',
            values: { colorway: 'brass_nautilus', accentColor: '', mastExtension: 1.0, hasRadarPod: true, hasHandgrips: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Sonar Watch',
            values: { colorway: 'naval_slate', accentColor: '#00E5FF', mastExtension: 0.8, hasRadarPod: true, hasHandgrips: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Clean Attack Optics',
            values: { colorway: 'stealth_black', accentColor: '#FF9E2C', mastExtension: 0.5, hasRadarPod: false, hasHandgrips: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['submarine_conning_tower', 'torpedo_loading_crane', 'naval_sonar_console', 'depth_charge_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['naval_slate', 'stealth_black', 'brass_nautilus'], 'naval_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const mastExtension = clamp(options.mastExtension, 0.15, 1.0, 0.65);
    const hasRadarPod = options.hasRadarPod !== undefined ? Boolean(options.hasRadarPod) : true;
    const hasHandgrips = options.hasHandgrips !== undefined ? Boolean(options.hasHandgrips) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, mastExtension, hasRadarPod, hasHandgrips, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        naval_slate: {
            hull: '#3E4A56',
            sleeve: '#52606E',
            chrome: '#C4D0DC',
            brass: '#D4A24C',
            rubber: '#23272E',
            glass: '#6CC7EC',
            glow: '#00E5FF'
        },
        stealth_black: {
            hull: '#282E36',
            sleeve: '#38404A',
            chrome: '#98A6B4',
            brass: '#8A94A0',
            rubber: '#1A1E24',
            glass: '#58B4D8',
            glow: '#FF9E2C'
        },
        brass_nautilus: {
            hull: '#344644',
            sleeve: '#564738',
            chrome: '#D6B16A',
            brass: '#E2B45A',
            rubber: '#2B221C',
            glass: '#7CE0D0',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.naval_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const maxStroke = 0.72 * S;
    const currentSlideY = mastExtension * maxStroke;

    const L = strictLayout({
        S,
        rPlinth: 0.56 * S,
        plinthH: 0.24 * S,
        rGland: 0.34 * S,
        glandH: 0.22 * S,
        turretBaseY: 0.44 * S,
        rSleeveBot: 0.23 * S,
        rSleeveTop: 0.175 * S,
        sleeveH: 0.88 * S,
        slideBaseY: 0.78 * S,
        maxStroke,
        currentSlideY,
        rMast: 0.115 * S,
        mastTubeH: 1.05 * S,
        headW: 0.36 * S,
        headH: 0.34 * S,
        headD: 0.44 * S,
        headCenterY: 1.16 * S,
        rLens: 0.095 * S,
        lensFrontZ: 0.235 * S,
        portX: 0.58 * S,
        portY: 0.13 * S,
        rGauge: 0.095 * S,
        rBeacon: 0.042 * S,
        headTopY: 1.35 * S
    });

    const weatherMode = roleProfile.weatheringPreset || 'subtle';

    const matHull = makeMat('mat_peri_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.78,
        microKind: 'panel_lines', weathering: weatherMode
    });
    const matSleeve = makeMat('mat_peri_sleeve', 'secondary_trim', {
        color: pal.sleeve, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84,
        aoAxis: 'radial_y', microKind: 'metal', weathering: weatherMode
    });
    const matChrome = makeMat('mat_peri_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_peri_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88,
        aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_peri_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.03, microKind: 'rubber'
    });
    const matGrip = makeMat('mat_peri_grip', 'secondary_trim', {
        color: pal.rubber, roughness: 0.82, metalness: 0.04, microKind: 'knurled_grip'
    });
    const matGlass = makeMat('mat_peri_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.09, metalness: 0.14,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_peri_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.naval_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_peri_hull) matByName.mat_peri_hull.color.set(p.hull);
        if (matByName.mat_peri_sleeve) matByName.mat_peri_sleeve.color.set(p.sleeve);
        if (matByName.mat_peri_chrome) matByName.mat_peri_chrome.color.set(p.chrome);
        if (matByName.mat_peri_brass) matByName.mat_peri_brass.color.set(p.brass);
        if (matByName.mat_peri_rubber) matByName.mat_peri_rubber.color.set(p.rubber);
        if (matByName.mat_peri_grip) matByName.mat_peri_grip.color.set(p.rubber);
        if (matByName.mat_peri_glass) matByName.mat_peri_glass.color.set(p.glass);
        if (matByName.mat_peri_glow) {
            matByName.mat_peri_glow.color.set(g);
            setDayEmissive(matByName.mat_peri_glow, g, 0.32);
            setNightEmissive(matByName.mat_peri_glow, g, 1.55);
        }
    });

    // --- 1. Static Deck Penetration Plinth & Watertight Packing Gland ---
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth, 0.06 * S],
        [L.rPlinth * 0.92, 0.09 * S],
        [L.rPlinth * 0.82, L.plinthH - 0.03 * S],
        [L.rPlinth * 0.74, L.plinthH],
        [0, L.plinthH]
    ], 16));
    const deckPlinth = markNamedPart(makeMesh('peri_deck_plinth', plinthGeo, matHull));
    animGroup.add(deckPlinth);
    plinthGeo.dispose();

    const sealGeo = makeLatheProfile([
        [0, L.plinthH - 0.01 * S],
        [L.rGland + 0.04 * S, L.plinthH - 0.01 * S],
        [L.rGland + 0.04 * S, L.plinthH + 0.045 * S],
        [L.rGland, L.plinthH + 0.055 * S],
        [0, L.plinthH + 0.055 * S]
    ], 16);
    const deckSeal = makeMesh('peri_deck_seal', sealGeo, matRubber);
    animGroup.add(deckSeal);
    sealGeo.dispose();

    const glandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthH + 0.03 * S],
        [L.rGland, L.plinthH + 0.03 * S],
        [L.rGland, L.plinthH + 0.14 * S],
        [L.rGland * 0.86, L.plinthH + L.glandH],
        [0, L.plinthH + L.glandH]
    ], 16));
    const packingGland = markNamedPart(makeMesh('peri_packing_gland', glandGeo, matHull));
    animGroup.add(packingGland);
    glandGeo.dispose();

    // 8 chunky hex deck bolts
    const boltGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.036 * S, 0.028 * S], [0.024 * S, 0.038 * S], [0, 0.038 * S]
    ], 6);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const bolt = makeMesh(`peri_deck_bolt_${i + 1}`, boltGeo, matBrass);
        bolt.position.set(Math.cos(ang) * (L.rPlinth * 0.87), 0.072 * S, Math.sin(ang) * (L.rPlinth * 0.87));
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    // Side hydraulic/air supply pipe flanges (port_a, port_b)
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.105 * S, 0], [0.105 * S, 0.035 * S],
        [0.075 * S, 0.035 * S], [0.075 * S, 0.14 * S],
        [0.095 * S, 0.14 * S], [0.095 * S, 0.175 * S], [0, 0.175 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const portMesh = makeMesh(`peri_supply_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matHull);
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * (L.rPlinth * 0.72), L.portY, 0);
        animGroup.add(portMesh);
    }
    flangeGeo.dispose();

    // Rear asymmetric hydraulic junction box + curved feed conduit (outside yaw sweep)
    const junctionBox = markNamedPart(makeMesh(
        'peri_hydraulic_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.22 * S, 0.18 * S, 0.022 * S, 2, 2.5)),
        matHull
    ));
    junctionBox.position.set(-0.22 * S, 0.15 * S, -0.44 * S);
    animGroup.add(junctionBox);

    const conduitGeo = makeTaperedTube([
        [-0.22 * S, 0.24 * S, -0.42 * S],
        [-0.20 * S, 0.36 * S, -0.40 * S],
        [-0.14 * S, 0.38 * S, -0.32 * S],
        [-0.10 * S, 0.34 * S, -0.26 * S]
    ], [0.026 * S, 0.024 * S, 0.024 * S, 0.026 * S], 12, 8);
    const conduit = makeMesh('peri_hydraulic_conduit', conduitGeo, matBrass);
    animGroup.add(conduit);
    conduitGeo.dispose();

    // Front pressure gauge housing + circular dial decal
    const gaugePodGeo = makeLatheProfile([
        [0, 0], [L.rGauge * 1.12, 0], [L.rGauge * 1.12, 0.08 * S],
        [L.rGauge * 1.02, 0.095 * S], [0, 0.095 * S]
    ], 16);
    gaugePodGeo.rotateX(Math.PI * 0.5);
    const gaugePod = makeMesh('peri_gauge_pod', gaugePodGeo, matHull);
    gaugePod.position.set(0.20 * S, 0.31 * S, 0.29 * S);
    animGroup.add(gaugePod);
    gaugePodGeo.dispose();

    const gaugeRimGeo = new THREE.TorusGeometry(L.rGauge * 1.02, 0.013 * S, 8, 18);
    const gaugeRim = makeMesh('peri_gauge_bezel', gaugeRimGeo, matBrass);
    gaugeRim.position.set(0.20 * S, 0.31 * S, 0.382 * S);
    animGroup.add(gaugeRim);
    gaugeRimGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_peri_gauge_dial', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#141B22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE6F0';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let t = 0; t < 12; t++) {
            const a = (t / 12) * Math.PI * 2 - Math.PI * 0.5;
            ctx2d.strokeStyle = t >= 9 ? '#FF5252' : '#B8C8D8';
            ctx2d.lineWidth = t % 3 === 0 ? 7 : 4;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * w * 0.30, cy + Math.sin(a) * h * 0.30);
            ctx2d.lineTo(cx + Math.cos(a) * w * 0.39, cy + Math.sin(a) * h * 0.39);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#DCE6F0';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', cx, cy + 56, w * 0.45);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + w * 0.25, cy - h * 0.22);
        ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25
    });
    mountSurfaceDecal('peri_gauge_dial', gaugePod, matGaugeDecal, [L.rGauge * 1.82, L.rGauge * 1.82], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // --- 2. Rotating Azimuth Turntable & Outer Fairing Sleeve (turret_yaw_pivot) ---
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.turretBaseY, 0], {
        role: 'turret_yaw',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    // Brass azimuth bearing ring
    const azRingGeo = makeLatheProfile([
        [0, -0.02 * S], [L.rSleeveBot + 0.045 * S, -0.02 * S],
        [L.rSleeveBot + 0.045 * S, 0.07 * S], [L.rSleeveBot + 0.02 * S, 0.095 * S],
        [0, 0.095 * S]
    ], 18);
    const azimuthRing = markNamedPart(makeMesh('peri_azimuth_ring', azRingGeo, matBrass));
    turretYaw.add(azimuthRing);
    azRingGeo.dispose();

    // Hydrodynamic tapered outer fairing sleeve
    const sleeveGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.06 * S],
        [L.rSleeveBot, 0.06 * S],
        [L.rSleeveBot * 0.96, 0.24 * S],
        [L.rSleeveTop * 1.08, L.sleeveH * 0.72],
        [L.rSleeveTop, L.sleeveH],
        [0, L.sleeveH]
    ], 18));
    const fairingSleeve = markNamedPart(makeMesh('peri_fairing_sleeve', sleeveGeo, matSleeve));
    turretYaw.add(fairingSleeve);
    sleeveGeo.dispose();

    // Stepped clamp collars & top rubber wiper seal
    const collarGeo = makeLatheProfile([
        [0, 0], [L.rSleeveTop + 0.036 * S, 0], [L.rSleeveTop + 0.036 * S, 0.055 * S],
        [L.rSleeveTop + 0.02 * S, 0.068 * S], [0, 0.068 * S]
    ], 16);
    for (const [idx, cy] of [0.36 * S, 0.68 * S].entries()) {
        const collar = makeMesh(`peri_sleeve_collar_${idx + 1}`, collarGeo, matHull);
        collar.position.y = cy;
        turretYaw.add(collar);
    }
    collarGeo.dispose();

    const wiperGeo = makeLatheProfile([
        [0, L.sleeveH - 0.01 * S],
        [L.rSleeveTop + 0.012 * S, L.sleeveH - 0.01 * S],
        [L.rSleeveTop + 0.012 * S, L.sleeveH + 0.045 * S],
        [L.rMast + 0.018 * S, L.sleeveH + 0.06 * S],
        [0, L.sleeveH + 0.06 * S]
    ], 16);
    const wiperSeal = makeMesh('peri_wiper_seal', wiperGeo, matRubber);
    turretYaw.add(wiperSeal);
    wiperGeo.dispose();

    // 4 vertical anti-vibration ribs around the outer sleeve
    const ribGeo = makeRoundedBox(0.036 * S, L.sleeveH * 0.68, 0.055 * S, 0.008 * S, 1, 2.5);
    for (let r = 0; r < 4; r++) {
        const ang = (r / 4) * Math.PI * 2 + Math.PI * 0.25;
        const rib = makeMesh(`peri_sleeve_rib_${r + 1}`, ribGeo, matHull);
        const rad = (L.rSleeveBot + L.rSleeveTop) * 0.49;
        rib.position.set(Math.cos(ang) * rad, L.sleeveH * 0.50, Math.sin(ang) * rad);
        rib.rotation.y = -ang + Math.PI * 0.5;
        turretYaw.add(rib);
    }
    ribGeo.dispose();

    // Optional operator training handgrips on lower rotating collar
    if (hasHandgrips) {
        const armGeo = makeRoundedBox(0.16 * S, 0.048 * S, 0.052 * S, 0.012 * S, 1, 2.5);
        const gripGeo = makeLatheProfile([
            [0, -0.095 * S], [0.026 * S, -0.095 * S], [0.032 * S, -0.06 * S],
            [0.032 * S, 0.06 * S], [0.026 * S, 0.095 * S], [0, 0.095 * S]
        ], 10);
        const capGeo = makeLatheProfile([
            [0, 0], [0.036 * S, 0], [0.036 * S, 0.024 * S], [0, 0.024 * S]
        ], 10);
        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            const arm = makeMesh(`peri_grip_bracket_${side}`, armGeo, matBrass);
            arm.position.set(sgn * (L.rSleeveBot + 0.055 * S), 0.22 * S, 0.02 * S);
            turretYaw.add(arm);

            const handle = markNamedPart(makeMesh(`peri_handgrip_${side}`, gripGeo, matGrip));
            handle.position.set(sgn * (L.rSleeveBot + 0.135 * S), 0.16 * S, 0.02 * S);
            turretYaw.add(handle);

            const pommel = makeMesh(`peri_grip_cap_${side}`, capGeo, matChrome);
            pommel.position.set(sgn * (L.rSleeveBot + 0.135 * S), 0.245 * S, 0.02 * S);
            turretYaw.add(pommel);
        }
        armGeo.dispose();
        gripGeo.dispose();
        capGeo.dispose();
    }

    // --- 3. Telescoping Inner Hydraulic Mast (mast_slide_pivot -> mast_slide_offset) ---
    const mastSlidePivot = markNamedPart(mountPivotAtLocal('mast_slide_pivot', turretYaw, [0, L.slideBaseY, 0], {
        role: 'mast_extension',
        kind: 'prismatic_slide',
        order: 'XYZ',
        axes: ['y'],
        slideAxis: [0, 1, 0],
        limitsMeters: { y: [0, L.maxStroke] },
        defaultOpenRatio: mastExtension
    }));
    const mastSlideOffset = makeOffsetGroup(mastSlidePivot, 'mast_slide_offset', { rot: [0, 0, 0], pos: [0, L.currentSlideY, 0] });

    // Chrome inner mast column (extends deep into sleeve even at full extension)
    const mastGeo = makeLatheProfile([
        [0, -0.76 * S],
        [L.rMast, -0.76 * S],
        [L.rMast, L.mastTubeH],
        [0, L.mastTubeH]
    ], 16);
    const innerMast = markNamedPart(makeMesh('peri_inner_mast', mastGeo, matChrome));
    mastSlideOffset.add(innerMast);
    mastGeo.dispose();

    // Depth-gauge anodized indicator bands
    const bandGeo = makeLatheProfile([
        [0, 0], [L.rMast + 0.014 * S, 0], [L.rMast + 0.014 * S, 0.042 * S], [0, 0.042 * S]
    ], 16);
    for (const [idx, by] of [0.24 * S, 0.56 * S].entries()) {
        const band = makeMesh(`peri_depth_band_${idx + 1}`, bandGeo, matBrass);
        band.position.y = by;
        mastSlideOffset.add(band);
    }
    bandGeo.dispose();

    // Tapered optical head neck collar
    const neckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.mastTubeH - 0.10 * S],
        [L.rMast + 0.032 * S, L.mastTubeH - 0.10 * S],
        [L.rMast + 0.048 * S, L.mastTubeH + 0.02 * S],
        [0, L.mastTubeH + 0.02 * S]
    ], 16));
    const headNeck = makeMesh('peri_head_neck', neckGeo, matHull);
    mastSlideOffset.add(headNeck);
    neckGeo.dispose();

    // --- 4. Armored Optical Periscope Head & Pitching Objective Prism ---
    const headMainGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW, L.headH, L.headD, 0.045 * S, 2, 2.5));
    const headHousing = markNamedPart(makeMesh('peri_head_housing', headMainGeo, matHull));
    headHousing.position.set(0, L.headCenterY, 0.02 * S);
    mastSlideOffset.add(headHousing);
    headMainGeo.dispose();

    // Overhanging front armored glare visor hood
    const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW + 0.03 * S, 0.068 * S, 0.18 * S, 0.018 * S, 2, 2.5));
    const browHood = makeMesh('peri_optical_brow', browGeo, matSleeve);
    browHood.position.set(0, L.headCenterY + L.headH * 0.44, 0.19 * S);
    browHood.rotation.x = 0.12;
    mastSlideOffset.add(browHood);
    browGeo.dispose();

    // Front recessed optical bay frame (proud of front head face)
    const bayGeo = makeRecessedPanel(0.26 * S, 0.22 * S, 0.055 * S, 0.032 * S, 0.032 * S, 0.008 * S, { face: '+z' });
    const opticBay = makeMesh('peri_optic_bay', bayGeo, matRubber);
    opticBay.position.set(0, L.headCenterY - 0.01 * S, 0.228 * S);
    mastSlideOffset.add(opticBay);
    bayGeo.dispose();

    // Pitching optical objective prism assembly (barrel_pitch_pivot)
    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', mastSlideOffset, [0, L.headCenterY - 0.01 * S, 0.17 * S], {
        role: 'optical_prism_pitch',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-25, 35] }
    }));

    const lensBarrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.02 * S],
        [L.rLens * 1.08, -0.02 * S],
        [L.rLens * 1.08, 0.065 * S],
        [L.rLens * 0.96, 0.095 * S],
        [0, 0.095 * S]
    ], 18));
    lensBarrelGeo.rotateX(Math.PI * 0.5);
    const lensBarrel = markNamedPart(makeMesh('peri_objective_barrel', lensBarrelGeo, matChrome));
    barrelPitch.add(lensBarrel);
    lensBarrelGeo.dispose();

    const coreGeo = makeLatheProfile([
        [0, 0.055 * S], [L.rLens * 0.68, 0.055 * S], [L.rLens * 0.68, 0.088 * S], [0, 0.088 * S]
    ], 16);
    coreGeo.rotateX(Math.PI * 0.5);
    const opticCore = makeMesh('peri_optic_reticle_core', coreGeo, matGlow, false);
    barrelPitch.add(opticCore);
    coreGeo.dispose();

    const glassGeo = new THREE.SphereGeometry(L.rLens * 0.84, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.48);
    glassGeo.rotateX(Math.PI * 0.5);
    const opticGlass = markNamedPart(makeMesh('peri_objective_glass', glassGeo, matGlass, false));
    opticGlass.position.set(0, 0, 0.065 * S);
    barrelPitch.add(opticGlass);
    glassGeo.dispose();

    // Top-down detail: armored GPS/navigation dome, 4 cover bolts & status beacon
    const gpsDomeGeo = makeLatheProfile([
        [0, 0], [0.105 * S, 0], [0.105 * S, 0.032 * S], [0.082 * S, 0.064 * S], [0.04 * S, 0.082 * S], [0, 0.086 * S]
    ], 14);
    const gpsDome = markNamedPart(makeMesh('peri_top_gps_dome', gpsDomeGeo, matSleeve));
    gpsDome.position.set(0, L.headCenterY + L.headH * 0.48, 0.02 * S);
    mastSlideOffset.add(gpsDome);
    gpsDomeGeo.dispose();

    const topBoltGeo = makeRoundedBox(0.034 * S, 0.024 * S, 0.034 * S, 0.006 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tb = makeMesh(`peri_head_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, topBoltGeo, matBrass);
            tb.position.set(sx * 0.125 * S, L.headCenterY + L.headH * 0.50, 0.02 * S + sz * 0.145 * S);
            mastSlideOffset.add(tb);
        }
    }
    topBoltGeo.dispose();

    const beaconBaseGeo = makeLatheProfile([
        [0, 0], [L.rBeacon * 1.25, 0], [L.rBeacon * 1.25, 0.032 * S], [L.rBeacon * 0.9, 0.048 * S], [0, 0.048 * S]
    ], 10);
    const beaconBase = makeMesh('peri_beacon_base', beaconBaseGeo, matHull);
    beaconBase.position.set(-0.11 * S, L.headCenterY + L.headH * 0.49, -0.11 * S);
    const beaconLens = makeMesh('peri_nav_beacon', new THREE.SphereGeometry(L.rBeacon, 10, 8), matGlow, false);
    beaconLens.position.set(-0.11 * S, L.headCenterY + L.headH * 0.49 + 0.064 * S, -0.11 * S);
    mastSlideOffset.add(beaconBase, beaconLens);
    beaconBaseGeo.dispose();

    // Rear back_34 detail: bolted maintenance hatch + hull stencil decal
    const hatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.22 * S, 0.038 * S, 0.012 * S, 1, 2.5));
    const rearHatch = makeMesh('peri_rear_hatch', hatchGeo, matSleeve);
    rearHatch.position.set(0, L.headCenterY, -0.195 * S);
    mastSlideOffset.add(rearHatch);
    hatchGeo.dispose();

    const matStencil = makeCanvasDecal('mat_peri_hull_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = 'rgba(20, 26, 32, 0.72)';
        ctx2d.fillRect(16, 48, w - 32, h - 96);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(22, 54, w - 44, h - 108);
        ctx2d.fillStyle = '#E8F0F8';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('MK-IV', w * 0.5, h * 0.46, w - 64);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('OPTIC MAST', w * 0.5, h * 0.68, w - 64);
    }, { width: 256, height: 256, roughness: 0.55, metalness: 0.1 });
    mountSurfaceDecal('peri_rear_stencil', rearHatch, matStencil, [0.20 * S, 0.18 * S], {
        face: '-z', surfaceOffset: 0.005 * S, parent: mastSlideOffset
    });

    // Optional asymmetric side-mounted ESM / Radar Sensor Pod + Whip Antenna
    if (hasRadarPod) {
        const podMount = makeMesh(
            'peri_radar_bracket',
            makeRoundedBox(0.11 * S, 0.10 * S, 0.14 * S, 0.015 * S, 1, 2.5),
            matBrass
        );
        podMount.position.set(L.headW * 0.52, L.headCenterY + 0.02 * S, -0.02 * S);
        mastSlideOffset.add(podMount);

        const podBody = markNamedPart(makeMesh(
            'peri_radar_pod',
            bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.24 * S, 0.24 * S, 0.028 * S, 2, 2.5)),
            matSleeve
        ));
        podBody.position.set(L.headW * 0.52 + 0.095 * S, L.headCenterY + 0.03 * S, -0.02 * S);
        mastSlideOffset.add(podBody);

        const radomeFace = makeMesh(
            'peri_radar_radome',
            makeRoundedBox(0.10 * S, 0.16 * S, 0.04 * S, 0.014 * S, 1, 2.4),
            matRubber
        );
        radomeFace.position.set(L.headW * 0.52 + 0.095 * S, L.headCenterY + 0.03 * S, 0.098 * S);
        mastSlideOffset.add(radomeFace);

        const whipGeo = makeTaperedTube([
            [L.headW * 0.52 + 0.095 * S, L.headCenterY + 0.13 * S, -0.06 * S],
            [L.headW * 0.52 + 0.105 * S, L.headCenterY + 0.34 * S, -0.075 * S],
            [L.headW * 0.52 + 0.125 * S, L.headCenterY + 0.54 * S, -0.10 * S]
        ], [0.014 * S, 0.009 * S, 0.005 * S], 10, 6);
        const whipAntenna = markNamedPart(makeMesh('peri_esm_antenna', whipGeo, matChrome));
        mastSlideOffset.add(whipAntenna);
        whipGeo.dispose();
    }

    // --- 5. Standard Sockets & Analytical Colliders ---
    addSocket('turret_muzzle', barrelPitch, [0, 0, 0.115 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('optic_rail', mastSlideOffset, [0, L.headTopY + 0.06 * S, 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([deckPlinth, packingGland, fairingSleeve], {
        name: 'col_periscope_base', type: 'capsule', parentNode: animGroup, layer: 'mechanism'
    });
    addAutoCollider(innerMast, {
        name: 'col_periscope_mast', type: 'capsule', parentNode: mastSlideOffset, layer: 'mechanism'
    });
    addAutoCollider([headHousing, browHood], {
        name: 'col_periscope_head', type: 'box', parentNode: mastSlideOffset, layer: 'mechanism'
    });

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