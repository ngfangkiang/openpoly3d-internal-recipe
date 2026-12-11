// Asset: brass_piston_trumpet | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Sculpted concert Bb brass piston trumpet with 3 prismatic valves, tuning slide, water key, optional straight mute & walnut stage stand.
export const meta = {
    id: 'brass_piston_trumpet',
    name: 'Brass Piston Trumpet',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['musical_instrument', 'articulated_valves', 'stage_display'],
    sceneTags: ['trumpet', 'brass', 'music', 'instrument', 'stage', 'jazz', 'orchestra', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'golden_brass', options: ['golden_brass', 'silver_concert', 'vintage_copper'] },
        bellFlare: { type: 'number', group: 'proportion', default: 0.082, min: 0.068, max: 0.096, step: 0.004 },
        hasDisplayStand: { type: 'boolean', group: 'structure', default: true },
        hasMute: { type: 'boolean', group: 'structure', default: false },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Golden Concert Trumpet', values: { colorway: 'golden_brass', bellFlare: 0.082, hasDisplayStand: true, hasMute: false, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Silver Handheld Horn', values: { colorway: 'silver_concert', bellFlare: 0.068, hasDisplayStand: false, hasMute: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Muted Soloist', values: { colorway: 'golden_brass', bellFlare: 0.096, hasDisplayStand: true, hasMute: true, openAmount: 0.8, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Midnight Jazz Stage', values: { colorway: 'vintage_copper', bellFlare: 0.084, hasDisplayStand: true, hasMute: true, openAmount: 0.6, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Silver Jazz Muted', values: { colorway: 'silver_concert', bellFlare: 0.090, hasDisplayStand: false, hasMute: true, openAmount: 0.4, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['stage_music_stand', 'concert_brass_tuba', 'vintage_condenser_mic', 'velvet_trumpet_case'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['golden_brass', 'silver_concert', 'vintage_copper'], 'golden_brass');
    const bellFlare = clamp(options.bellFlare, 0.068, 0.096, 0.082);
    const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
    const hasMute = options.hasMute !== undefined ? Boolean(options.hasMute) : false;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, bellFlare, hasDisplayStand, hasMute, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        golden_brass: {
            brass: '#E2B34B', silver: '#CDD6E0', copper: '#C77A4E',
            wood: '#5C3A21', velvet: '#7E1F2E', pearl: '#FFF6E6', glow: '#FF9E2C'
        },
        silver_concert: {
            brass: '#D2DBE4', silver: '#EEF3F8', copper: '#D4A24C',
            wood: '#3A3E46', velvet: '#243B6B', pearl: '#FFF8EC', glow: '#7AD7FF'
        },
        vintage_copper: {
            brass: '#C98350', silver: '#BFC7CE', copper: '#8E4E31',
            wood: '#4B2E1A', velvet: '#2B5242', pearl: '#F7EBD5', glow: '#FFAE42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.golden_brass;

    const L = strictLayout({
        S,
        cy: (hasDisplayStand ? 0.285 : 0.140) * S,
        tubeGapHalf: 0.044 * S,
        upperY: (hasDisplayStand ? 0.285 : 0.140) * S + 0.044 * S,
        lowerY: (hasDisplayStand ? 0.285 : 0.140) * S - 0.044 * S,
        rTube: 0.0115 * S,
        rCasing: 0.0175 * S,
        casingHalfH: 0.066 * S,
        valveStepZ: 0.046 * S,
        valveStroke: 0.022 * S,
        slideStroke: 0.032 * S,
        rBell: bellFlare * S,
        bellStartZ: 0.072 * S,
        bellLen: 0.232 * S,
        rPlinth: 0.165 * S,
        plinthH: 0.044 * S,
        hasDisplayStand,
        hasMute
    });

    const matBrass = makeMat('mat_trumpet_brass', 'primary_surface', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
        clearcoat: 0.35, clearcoatRoughness: 0.16, weathering: roleProfile.weatheringPreset
    });
    const matSilver = makeMat('mat_trumpet_silver', 'metal_hardware', {
        color: pal.silver, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.94,
        clearcoat: 0.25, clearcoatRoughness: 0.14
    });
    const matCopper = makeMat('mat_trumpet_copper', 'secondary_trim', {
        color: pal.copper, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matPearl = makeMat('mat_trumpet_pearl', 'glass_clear', {
        color: pal.pearl, roughness: 0.12, metalness: 0.14, clearcoat: 0.5, clearcoatRoughness: 0.10
    });
    const matCork = makeMat('mat_trumpet_cork', 'wood_natural', {
        color: '#B88B5A', roughness: 0.88, metalness: 0.02, microKind: 'cork'
    });
    const matWood = makeMat('mat_stand_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02
    });
    const matVelvet = makeMat('mat_stand_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matStageGlow = makeMat('mat_stage_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.05,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const plaqueDecalMat = makeCanvasDecal('mat_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2B2218';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E2B34B';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = '#B88930';
        ctx.lineWidth = 3;
        ctx.strokeRect(26, 26, w - 52, h - 52);
        ctx.fillStyle = '#F7E4B2';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 56px Georgia, serif';
        ctx.fillText('Bb CONCERT TRUMPET', w * 0.5, h * 0.40, w - 76);
        ctx.fillStyle = '#D4A24C';
        ctx.font = '600 32px Georgia, serif';
        ctx.fillText('CUSTOM PISTON SERIES', w * 0.5, h * 0.70, w - 88);
    }, { width: 512, height: 192, roughness: 0.34, metalness: 0.45, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.golden_brass;
        if (matByName.mat_trumpet_brass) matByName.mat_trumpet_brass.color.set(p.brass);
        if (matByName.mat_trumpet_silver) matByName.mat_trumpet_silver.color.set(p.silver);
        if (matByName.mat_trumpet_copper) matByName.mat_trumpet_copper.color.set(p.copper);
        if (matByName.mat_trumpet_pearl) matByName.mat_trumpet_pearl.color.set(p.pearl);
        if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
        if (matByName.mat_stand_velvet) matByName.mat_stand_velvet.color.set(p.velvet);
        if (matByName.mat_stage_glow) {
            matByName.mat_stage_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_stage_glow, p.glow, 0.18);
            setNightEmissive(matByName.mat_stage_glow, p.glow, 1.45);
        }
    });

    // ---- 1. Primary Brass Bell (Hollow Watertight Lathe with Rolled Rim) ----
    const bellGeo = makeLatheProfile([
        [0, 0],
        [0.0125 * S, 0],
        [0.0145 * S, L.bellLen * 0.24],
        [0.0190 * S, L.bellLen * 0.48],
        [0.0295 * S, L.bellLen * 0.70],
        [0.0470 * S, L.bellLen * 0.85],
        [L.rBell * 0.82, L.bellLen * 0.935],
        [L.rBell * 0.99, L.bellLen * 0.985],
        [L.rBell * 1.035, L.bellLen],
        [L.rBell * 0.975, L.bellLen],
        [L.rBell * 0.91, L.bellLen * 0.96],
        [0.0410 * S, L.bellLen * 0.84],
        [0.0235 * S, L.bellLen * 0.68],
        [0.0125 * S, L.bellLen * 0.44],
        [0, L.bellLen * 0.41]
    ], 24);
    const bellMesh = markNamedPart(makeMesh('trumpet_bell', bellGeo, matBrass));
    bellMesh.rotation.x = Math.PI * 0.5;
    bellMesh.position.set(0, L.upperY, L.bellStartZ);
    animGroup.add(bellMesh);

    const bellCollarGeo = makeLatheProfile([
        [0, 0], [0.0165 * S, 0], [0.0185 * S, 0.008 * S], [0.0185 * S, 0.020 * S], [0.0165 * S, 0.028 * S], [0, 0.028 * S]
    ], 14);
    const bellCollar = makeMesh('trumpet_bell_ferrule', bellCollarGeo, matCopper);
    bellCollar.rotation.x = Math.PI * 0.5;
    bellCollar.position.set(0, L.upperY, L.bellStartZ - 0.012 * S);
    animGroup.add(bellCollar);
    bellCollarGeo.dispose();

    // ---- 2. Leadpipe, Mouthpiece Receiver, Sculpted Mouthpiece & Rear Bell Bow ----
    const leadpipeGeo = makeTaperedTube([
        [0, L.lowerY, -0.235 * S],
        [0, L.lowerY, -0.080 * S],
        [0, L.lowerY, 0.108 * S]
    ], [0.0095 * S, 0.0110 * S, L.rTube], 16, 12, { capEnds: true });
    const leadpipe = markNamedPart(makeMesh('trumpet_leadpipe', leadpipeGeo, matCopper));
    animGroup.add(leadpipe);

    const receiverGeo = makeLatheProfile([
        [0, 0], [0.0135 * S, 0], [0.0155 * S, 0.006 * S], [0.0142 * S, 0.030 * S], [0.0125 * S, 0.036 * S], [0, 0.036 * S]
    ], 14);
    const receiverMesh = markNamedPart(makeMesh('mouthpiece_receiver', receiverGeo, matSilver));
    receiverMesh.rotation.x = Math.PI * 0.5;
    receiverMesh.position.set(0, L.lowerY, -0.252 * S);
    animGroup.add(receiverMesh);
    receiverGeo.dispose();

    const mouthpieceGeo = makeLatheProfile([
        [0, 0.018 * S],
        [0.011 * S, 0.012 * S],
        [0.0165 * S, 0.002 * S],
        [0.0205 * S, 0],
        [0.0218 * S, 0.005 * S],
        [0.0180 * S, 0.016 * S],
        [0.0092 * S, 0.032 * S],
        [0.0125 * S, 0.044 * S],
        [0.0092 * S, 0.056 * S],
        [0.0080 * S, 0.082 * S],
        [0, 0.082 * S]
    ], 18);
    const mouthpiece = markNamedPart(makeMesh('trumpet_mouthpiece', mouthpieceGeo, matSilver));
    mouthpiece.rotation.x = Math.PI * 0.5;
    mouthpiece.position.set(0, L.lowerY, -0.316 * S);
    animGroup.add(mouthpiece);

    const rearBowGeo = makeTaperedTube([
        [0, L.cy - 0.012 * S, -0.055 * S],
        [0, L.cy - 0.012 * S, -0.145 * S],
        [0, L.cy + 0.002 * S, -0.184 * S],
        [0, L.cy + 0.024 * S, -0.194 * S],
        [0, L.upperY, -0.172 * S],
        [0, L.upperY, -0.080 * S],
        [0, L.upperY, L.bellStartZ + 0.015 * S]
    ], [L.rTube, L.rTube, L.rTube * 1.04, L.rTube * 1.06, L.rTube * 1.08, L.rTube * 1.12, 0.0128 * S], 24, 12, { capEnds: true });
    const rearBow = markNamedPart(makeMesh('trumpet_bell_bow', rearBowGeo, matBrass));
    animGroup.add(rearBow);

    // Pinky Finger Hook on Upper Branch
    const pinkyHookGeo = makeTaperedTube([
        [0, L.upperY + 0.008 * S, -0.082 * S],
        [0, L.upperY + 0.026 * S, -0.092 * S],
        [0, L.upperY + 0.036 * S, -0.114 * S],
        [0, L.upperY + 0.026 * S, -0.132 * S],
        [0, L.upperY + 0.015 * S, -0.128 * S]
    ], [0.0055 * S, 0.0046 * S, 0.0042 * S, 0.0042 * S, 0.0062 * S], 16, 8, { capEnds: true });
    const pinkyHook = markNamedPart(makeMesh('trumpet_pinky_hook', pinkyHookGeo, matBrass));
    animGroup.add(pinkyHook);

    // Structural Hourglass Tube Braces
    makeStrutBetween('trumpet_brace_rear', [0, L.lowerY, -0.115 * S], [0, L.upperY, -0.115 * S], [0.0065 * S, 0.0065 * S], matBrass, { parent: animGroup, embed: 0.008 * S });
    makeStrutBetween('trumpet_brace_front', [0, L.lowerY, 0.088 * S], [0, L.upperY, 0.088 * S], [0.0068 * S, 0.0068 * S], matBrass, { parent: animGroup, embed: 0.008 * S });

    // Stationary Outer Ferrules for Main Tuning Slide
    const outerFerruleGeo = makeLatheProfile([
        [0, 0], [0.0148 * S, 0], [0.0158 * S, 0.006 * S], [0.0158 * S, 0.028 * S], [0.0148 * S, 0.034 * S], [0, 0.034 * S]
    ], 14);
    for (const [idx, ty] of [L.upperY, L.lowerY].entries()) {
        const fer = makeMesh(`tuning_outer_ferrule_${idx + 1}`, outerFerruleGeo, matSilver);
        fer.rotation.x = Math.PI * 0.5;
        fer.position.set(0, ty, 0.082 * S);
        animGroup.add(fer);
    }
    outerFerruleGeo.dispose();

    // ---- 3. 3-Piston Valve Cluster & Articulated Prismatic Valves ----
    const casingGeo = makeLatheProfile([
        [0, -L.casingHalfH - 0.012 * S],
        [L.rCasing * 0.92, -L.casingHalfH - 0.012 * S],
        [L.rCasing * 1.12, -L.casingHalfH - 0.004 * S],
        [L.rCasing * 1.12, -L.casingHalfH + 0.008 * S],
        [L.rCasing, -L.casingHalfH + 0.010 * S],
        [L.rCasing, L.casingHalfH - 0.010 * S],
        [L.rCasing * 1.14, L.casingHalfH - 0.008 * S],
        [L.rCasing * 1.14, L.casingHalfH + 0.006 * S],
        [L.rCasing * 0.85, L.casingHalfH + 0.012 * S],
        [0, L.casingHalfH + 0.012 * S]
    ], 16);
    const capRingGeo = makeLatheProfile([
        [0, 0], [L.rCasing * 1.16, 0], [L.rCasing * 1.16, 0.012 * S], [0, 0.012 * S]
    ], 14);
    const stemGeo = makeLatheProfile([
        [0, -0.026 * S],
        [0.0062 * S, -0.026 * S],
        [0.0062 * S, 0.026 * S],
        [0.0135 * S, 0.030 * S],
        [0.0155 * S, 0.034 * S],
        [0.0155 * S, 0.040 * S],
        [0.0130 * S, 0.041 * S],
        [0, 0.041 * S]
    ], 14);
    const pearlCapGeo = makeLatheProfile([
        [0, 0.039 * S], [0.0122 * S, 0.039 * S], [0.0115 * S, 0.043 * S], [0.006 * S, 0.045 * S], [0, 0.0455 * S]
    ], 14);

    // Horizontal monoblock webs joining the 3 valve casings
    const valveWeb = makeMesh('valve_block_web', makeRoundedBox(0.022 * S, L.casingHalfH * 1.32, L.valveStepZ * 2.15, 0.005 * S, 2, 2.4), matBrass);
    valveWeb.position.set(0, L.cy, 0);
    animGroup.add(valveWeb);

    const valvePressWeights = [1.0, 0.35, 0.85];
    for (let i = 0; i < 3; i++) {
        const vz = (i - 1) * L.valveStepZ;
        const idx = i + 1;
        const casing = markNamedPart(makeMesh(`valve_casing_${idx}`, casingGeo, matBrass));
        casing.position.set(0, L.cy, vz);
        const topCap = makeMesh(`valve_top_cap_${idx}`, capRingGeo, matSilver);
        topCap.position.set(0, L.cy + L.casingHalfH - 0.006 * S, vz);
        const botCap = makeMesh(`valve_bot_cap_${idx}`, capRingGeo, matSilver);
        botCap.position.set(0, L.cy - L.casingHalfH - 0.010 * S, vz);
        animGroup.add(casing, topCap, botCap);

        const pressRatio = openAmount * valvePressWeights[i];
        const vPivot = markNamedPart(mountPivotAtLocal(`valve_${idx}_pivot`, animGroup, [0, L.cy + L.casingHalfH + 0.008 * S, vz], {
            role: 'valve_piston', kind: 'prismatic_slide', axes: ['y'],
            limitsMeters: { y: [-L.valveStroke, 0] }, defaultOpenRatio: pressRatio
        }));
        const vOff = makeOffsetGroup(vPivot, `valve_${idx}_offset`, { pos: [0, -pressRatio * L.valveStroke, 0] });
        const stem = makeMesh(`valve_piston_${idx}`, stemGeo, matSilver);
        const pearl = makeMesh(`valve_pearl_${idx}`, pearlCapGeo, matPearl);
        vOff.add(stem, pearl);
    }
    casingGeo.dispose(); capRingGeo.dispose(); stemGeo.dispose(); pearlCapGeo.dispose();

    // ---- 4. Asymmetric 1st, 2nd & 3rd Valve Slides + Finger Rings ----
    // 1st Valve Slide (Right side -X, angled upward with thumb saddle)
    const slide1Geo = makeTaperedTube([
        [-0.012 * S, L.cy + 0.022 * S, -L.valveStepZ],
        [-0.030 * S, L.cy + 0.022 * S, -L.valveStepZ],
        [-0.036 * S, L.cy + 0.010 * S, -L.valveStepZ - 0.048 * S],
        [-0.036 * S, L.cy - 0.016 * S, -L.valveStepZ - 0.056 * S],
        [-0.030 * S, L.cy - 0.024 * S, -L.valveStepZ],
        [-0.012 * S, L.cy - 0.024 * S, -L.valveStepZ]
    ], 0.0088 * S, 18, 10, { capEnds: true });
    const slide1 = markNamedPart(makeMesh('valve_slide_1', slide1Geo, matBrass));
    animGroup.add(slide1);

    const thumbRingPts = [];
    for (let k = 0; k < 14; k++) {
        const a = (k / 14) * Math.PI * 2;
        thumbRingPts.push([-0.036 * S, L.cy + 0.030 * S + Math.sin(a) * 0.016 * S, -L.valveStepZ - 0.026 * S + Math.cos(a) * 0.016 * S]);
    }
    const thumbSaddle = makeMesh('valve_1_thumb_ring', makeTaperedTube(thumbRingPts, 0.0036 * S, 16, 8, { closed: true }), matSilver);
    animGroup.add(thumbSaddle);

    // 2nd Valve Slide (Left side +X, iconic compact stubby loop + pull nib)
    const slide2Geo = makeTaperedTube([
        [0.012 * S, L.cy + 0.016 * S, 0],
        [0.042 * S, L.cy + 0.016 * S, 0],
        [0.052 * S, L.cy, 0],
        [0.042 * S, L.cy - 0.016 * S, 0],
        [0.012 * S, L.cy - 0.016 * S, 0]
    ], 0.0085 * S, 14, 10, { capEnds: true });
    const slide2 = markNamedPart(makeMesh('valve_slide_2', slide2Geo, matBrass));
    const slide2Nib = makeMesh('valve_slide_2_nib', new THREE.SphereGeometry(0.0068 * S, 8, 6), matSilver);
    slide2Nib.position.set(0.058 * S, L.cy, 0);
    animGroup.add(slide2, slide2Nib);

    // 3rd Valve Slide (Left side +X, long forward tuning bow + finger ring + stop rod)
    const slide3Geo = makeTaperedTube([
        [0.012 * S, L.cy + 0.014 * S, L.valveStepZ],
        [0.032 * S, L.cy + 0.012 * S, L.valveStepZ + 0.008 * S],
        [0.032 * S, L.cy + 0.006 * S, L.valveStepZ + 0.088 * S],
        [0.032 * S, L.cy - 0.012 * S, L.valveStepZ + 0.104 * S],
        [0.032 * S, L.cy - 0.024 * S, L.valveStepZ + 0.082 * S],
        [0.032 * S, L.cy - 0.024 * S, L.valveStepZ + 0.008 * S],
        [0.012 * S, L.cy - 0.024 * S, L.valveStepZ]
    ], 0.0088 * S, 20, 10, { capEnds: true });
    const slide3 = markNamedPart(makeMesh('valve_slide_3', slide3Geo, matBrass));
    animGroup.add(slide3);

    const ring3Pts = [];
    for (let k = 0; k < 14; k++) {
        const a = (k / 14) * Math.PI * 2;
        ring3Pts.push([0.032 * S, L.cy - 0.044 * S + Math.sin(a) * 0.015 * S, L.valveStepZ + 0.052 * S + Math.cos(a) * 0.015 * S]);
    }
    const fingerRing3 = markNamedPart(makeMesh('valve_3_finger_ring', makeTaperedTube(ring3Pts, 0.0036 * S, 16, 8, { closed: true }), matSilver));
    animGroup.add(fingerRing3);
    makeStrutBetween('valve_3_stop_rod', [0.026 * S, L.cy - 0.024 * S, L.valveStepZ + 0.010 * S], [0.026 * S, L.cy - 0.024 * S, L.valveStepZ + 0.086 * S], 0.0028 * S, matSilver, { parent: animGroup });

    // ---- 5. Articulated Main Tuning Slide + Hinged Water Key (`lever_pivot`) ----
    const slideShift = openAmount * L.slideStroke * 0.65;
    const tuningSlidePivot = markNamedPart(mountPivotAtLocal('tuning_slide_pivot', animGroup, [0, L.cy, 0.105 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.slideStroke] }, defaultOpenRatio: openAmount * 0.65
    }));
    const tuningSlideOff = makeOffsetGroup(tuningSlidePivot, 'tuning_slide_offset', { pos: [0, 0, slideShift] });

    // Twin inner nickel-silver slide legs staying embedded inside outer ferrules across full stroke
    const innerLegGeo = makeLatheProfile([[0, -0.046 * S], [0.0098 * S, -0.046 * S], [0.0098 * S, 0.018 * S], [0, 0.018 * S]], 12);
    for (const [idx, dy] of [L.tubeGapHalf, -L.tubeGapHalf].entries()) {
        const leg = makeMesh(`tuning_inner_leg_${idx + 1}`, innerLegGeo, matSilver);
        leg.rotation.x = Math.PI * 0.5;
        leg.position.set(0, dy, 0);
        tuningSlideOff.add(leg);
    }
    innerLegGeo.dispose();

    const tuningBowGeo = makeTaperedTube([
        [0, -L.tubeGapHalf, 0.012 * S],
        [0, -L.tubeGapHalf, 0.062 * S],
        [0, -0.026 * S, 0.088 * S],
        [0, 0, 0.096 * S],
        [0, 0.026 * S, 0.088 * S],
        [0, L.tubeGapHalf, 0.062 * S],
        [0, L.tubeGapHalf, 0.012 * S]
    ], L.rTube, 20, 12, { capEnds: true });
    const tuningBow = markNamedPart(makeMesh('tuning_slide_bow', tuningBowGeo, matBrass));
    tuningSlideOff.add(tuningBow);
    makeStrutBetween('tuning_slide_brace', [0, -L.tubeGapHalf, 0.044 * S], [0, L.tubeGapHalf, 0.044 * S], 0.0055 * S, matBrass, { parent: tuningSlideOff, embed: 0.006 * S });

    // Water Key / Spit Valve Hinged Lever (`lever_pivot` baseline contract)
    const waterKeyAngle = -openAmount * 0.34;
    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', tuningSlideOff, [0, -L.tubeGapHalf - 0.012 * S, 0.046 * S], {
        role: 'water_key_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-24, 0] }, defaultOpenRatio: openAmount
    }));
    const leverOff = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [waterKeyAngle, 0, 0] });
    const leverSaddle = makeMesh('water_key_saddle', makeRoundedBox(0.012 * S, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.4), matBrass);
    leverSaddle.position.set(0, 0.004 * S, 0);
    tuningSlideOff.add(leverSaddle);
    leverSaddle.position.set(0, -L.tubeGapHalf - 0.010 * S, 0.046 * S);

    const leverArmPts = [[-0.024 * S, -0.003 * S], [0.020 * S, -0.003 * S], [0.026 * S, -0.009 * S], [0.024 * S, -0.014 * S], [0.016 * S, -0.008 * S], [-0.024 * S, -0.007 * S]];
    const leverArm = markNamedPart(makeMesh('water_key_arm', bakeConvexEdgeHighlight(makeBeveledExtrude(leverArmPts, 0.006 * S, 0.0015 * S, { axis: 'x', bevelSegments: 2 })), matSilver));
    const corkPad = makeMesh('water_key_cork', makeLatheProfile([[0, 0], [0.0052 * S, 0], [0.0052 * S, 0.006 * S], [0, 0.006 * S]], 10), matCork);
    corkPad.position.set(0, -0.003 * S, 0.018 * S);
    leverOff.add(leverArm, corkPad);

    // ---- 6. Optional Spun Aluminum & Copper Straight Mute (`hasMute`) ----
    if (L.hasMute) {
        const muteBodyGeo = makeLatheProfile([
            [0, 0],
            [0.013 * S, 0.004 * S],
            [0.023 * S, 0.036 * S],
            [0.043 * S, 0.096 * S],
            [0.049 * S, 0.130 * S],
            [0.046 * S, 0.140 * S],
            [0, 0.140 * S]
        ], 18);
        const muteBody = markNamedPart(makeMesh('trumpet_straight_mute', muteBodyGeo, matSilver));
        muteBody.rotation.x = Math.PI * 0.5;
        muteBody.position.set(0, L.upperY, L.bellStartZ + L.bellLen * 0.54);
        animGroup.add(muteBody);

        const muteCapGeo = makeLatheProfile([
            [0, 0.136 * S], [0.048 * S, 0.136 * S], [0.045 * S, 0.148 * S], [0.024 * S, 0.153 * S], [0, 0.154 * S]
        ], 18);
        const muteCap = makeMesh('trumpet_mute_copper_cap', muteCapGeo, matCopper);
        muteCap.rotation.x = Math.PI * 0.5;
        muteCap.position.set(0, L.upperY, L.bellStartZ + L.bellLen * 0.54);
        animGroup.add(muteCap);

        for (let m = 0; m < 3; m++) {
            const ang = (m / 3) * Math.PI * 2 + Math.PI / 6;
            const corkStrip = makeMesh(`mute_cork_strip_${m + 1}`, makeRoundedBox(0.008 * S, 0.007 * S, 0.032 * S, 0.002 * S, 1, 2.4), matCork);
            const rStrip = 0.023 * S;
            corkStrip.position.set(Math.cos(ang) * rStrip, L.upperY + Math.sin(ang) * rStrip, L.bellStartZ + L.bellLen * 0.68);
            corkStrip.rotation.z = ang;
            animGroup.add(corkStrip);
        }
    }

    // ---- 7. Optional Walnut & Velvet Concert Display Stand (`hasDisplayStand`) ----
    if (L.hasDisplayStand) {
        const plinthGeo = makeLatheProfile([
            [0, 0],
            [L.rPlinth, 0],
            [L.rPlinth, 0.012 * S],
            [L.rPlinth * 0.94, 0.018 * S],
            [L.rPlinth * 0.90, L.plinthH - 0.006 * S],
            [L.rPlinth * 0.86, L.plinthH],
            [0, L.plinthH]
        ], 24);
        const plinthMesh = markNamedPart(makeMesh('stand_walnut_plinth', plinthGeo, matWood));
        animGroup.add(plinthMesh);

        const velvetPadGeo = makeLatheProfile([
            [0, L.plinthH - 0.002 * S],
            [L.rPlinth * 0.82, L.plinthH - 0.002 * S],
            [L.rPlinth * 0.80, L.plinthH + 0.006 * S],
            [0, L.plinthH + 0.006 * S]
        ], 22);
        const velvetPad = makeMesh('stand_velvet_pad', velvetPadGeo, matVelvet);
        animGroup.add(velvetPad);

        const trimRingGeo = makeLatheProfile([
            [0, 0.013 * S], [L.rPlinth * 0.965, 0.013 * S], [L.rPlinth * 0.965, 0.019 * S], [0, 0.019 * S]
        ], 24);
        const trimRing = makeMesh('stand_brass_trim', trimRingGeo, matBrass);
        animGroup.add(trimRing);

        const glowRingGeo = makeLatheProfile([
            [0, 0.004 * S], [L.rPlinth * 1.005, 0.004 * S], [L.rPlinth * 1.005, 0.010 * S], [0, 0.010 * S]
        ], 24);
        const glowRing = makeMesh('stand_stage_led_ring', glowRingGeo, matStageGlow, false);
        animGroup.add(glowRing);

        // Twin Concert Support Columns + Velvet-Lined Cradle Forks
        const standColZs = [-0.098 * S, 0.072 * S];
        const cradleY = L.lowerY - 0.014 * S;
        const cradleCollarGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.014 * S, 0.018 * S], [0, 0.018 * S]], 12);
        for (const [ci, cz] of standColZs.entries()) {
            const tag = ci === 0 ? 'rear' : 'front';
            const baseCollar = makeMesh(`stand_col_base_${tag}`, cradleCollarGeo, matBrass);
            baseCollar.position.set(0, L.plinthH, cz);
            animGroup.add(baseCollar);
            makeStrutBetween(`stand_column_${tag}`, [0, L.plinthH + 0.004 * S, cz], [0, cradleY, cz], [0.0095 * S, 0.0072 * S], matBrass, { parent: animGroup, embed: 0.010 * S });

            const forkGeo = makeTaperedTube([
                [-0.022 * S, L.lowerY + 0.008 * S, cz],
                [-0.015 * S, cradleY, cz],
                [0, cradleY - 0.004 * S, cz],
                [0.015 * S, cradleY, cz],
                [0.022 * S, L.lowerY + 0.008 * S, cz]
            ], 0.0062 * S, 12, 8, { capEnds: true });
            const fork = markNamedPart(makeMesh(`stand_cradle_${tag}`, forkGeo, matVelvet));
            animGroup.add(fork);
        }
        cradleCollarGeo.dispose();

        // Front Engraved Brass Spec Plaque mounted cleanly via mountOnBounds + mountSurfaceDecal
        const plaqueFrame = markNamedPart(makeMesh('stand_spec_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.036 * S, 0.014 * S, 0.003 * S, 2, 2.5)), matBrass));
        mountOnBounds(plaqueFrame, plinthMesh, '+z', 0.008 * S, [0, 0.001 * S, 0], animGroup);
        mountSurfaceDecal('stand_plaque_text', plaqueFrame, plaqueDecalMat, [0.104 * S, 0.028 * S], { face: '+z', surfaceOffset: 0.0045 });
    }

    // ---- 8. Sockets & Analytical Colliders ----
    addSocket('slot_1', animGroup, [0, L.upperY, L.bellStartZ + L.bellLen], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_muzzle', 'vfx_status']
    });
    addSocket('slot_2', animGroup, [0, L.lowerY, -0.316 * S], [0, Math.PI, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addSocket('top_stack', animGroup, [0, L.cy + L.casingHalfH + 0.052 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addAutoCollider(animGroup, { name: 'col_trumpet_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}