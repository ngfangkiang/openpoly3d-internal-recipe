// Asset: medical_stethoscope | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Stylized medical stethoscope pickup with dual-head/cardiology/digital-halo chestpiece & inline ECG telemetry pod.
// Zeroed rest pose, grounded acoustic tubing loop, 512px diaphragm & OLED decals, glTF 2.0 & WebGPU safe.

export const meta = {
    id: 'medical_stethoscope',
    name: 'Medical Stethoscope',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'medical_diagnostic_tool'],
    sceneTags: ['stethoscope', 'medical', 'doctor', 'clinic', 'health', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinic_teal', options: ['clinic_teal', 'crimson_ems', 'royal_navy', 'obsidian_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tubeCoilSpan: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 },
        chestpieceStyle: { type: 'select', group: 'structure', default: 'dual_head', options: ['dual_head', 'cardiology', 'digital_halo'] },
        hasDigitalPod: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Clinical Pro Stethoscope',
            values: { colorway: 'clinic_teal', accentColor: '', tubeCoilSpan: 1.0, chestpieceStyle: 'dual_head', hasDigitalPod: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Classic Analog Field',
            values: { colorway: 'royal_navy', accentColor: '', tubeCoilSpan: 0.85, chestpieceStyle: 'dual_head', hasDigitalPod: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Master Cardiology Edition',
            values: { colorway: 'obsidian_gold', accentColor: '', tubeCoilSpan: 1.15, chestpieceStyle: 'cardiology', hasDigitalPod: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Night Shift Bio-Sensor',
            values: { colorway: 'crimson_ems', accentColor: '#00E5FF', tubeCoilSpan: 1.05, chestpieceStyle: 'digital_halo', hasDigitalPod: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Pure Cardiology Acoustic',
            values: { colorway: 'crimson_ems', accentColor: '#FF9E2C', tubeCoilSpan: 0.95, chestpieceStyle: 'cardiology', hasDigitalPod: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['first_aid_medkit', 'clinical_syringe_vial', 'digital_pulse_oximeter', 'hospital_supply_cart'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal,
        makeLatheProfile, makeTaperedTube, makeRoundedBox, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinic_teal', 'crimson_ems', 'royal_navy', 'obsidian_gold'], 'clinic_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tubeCoilSpan = clamp(options.tubeCoilSpan, 0.85, 1.18, 1.0);
    const chestpieceStyle = pick(options.chestpieceStyle, ['dual_head', 'cardiology', 'digital_halo'], 'dual_head');
    const hasDigitalPod = options.hasDigitalPod !== undefined ? Boolean(options.hasDigitalPod) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, tubeCoilSpan, chestpieceStyle, hasDigitalPod, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags,
        rarity: chestpieceStyle === 'digital_halo' ? 'epic' : 'rare'
    });

    const PALETTES = {
        clinic_teal: { tube: '#268C8E', silicone: '#E6EFF2', metal: '#C4D0DC', knurl: '#465260', pod: '#F2F6FA', glow: '#00E5FF' },
        crimson_ems: { tube: '#C93B4B', silicone: '#2B313B', metal: '#C8D2DC', knurl: '#3B424D', pod: '#EFF4F8', glow: '#FF5E7E' },
        royal_navy: { tube: '#2C5C9E', silicone: '#DDE7F0', metal: '#BCC8D4', knurl: '#3A4656', pod: '#EAF0F6', glow: '#40C4FF' },
        obsidian_gold: { tube: '#2C323C', silicone: '#3C434F', metal: '#D4A24C', knurl: '#4A4338', pod: '#252A33', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinic_teal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const span = tubeCoilSpan * S;
    const L = strictLayout({
        S,
        span,
        rTube: 0.0145 * S,
        rBranchTube: 0.0112 * S,
        rEarTube: 0.0072 * S,
        rEarTip: 0.0155 * S,
        rDiaphragm: 0.056 * S,
        rBell: 0.032 * S,
        cpH: 0.044 * S,
        cpX: -0.052 * span,
        cpZ: 0.125 * span,
        yJuncX: 0,
        yJuncY: 0.044 * S,
        yJuncZ: 0.016 * span,
        podX: 0.118 * span,
        podY: 0.022 * S,
        podZ: -0.095 * span,
        podW: 0.088 * S,
        podH: 0.034 * S,
        podD: 0.052 * S
    });

    const matTube = makeMat('mat_steth_tube', 'primary_surface', {
        color: pal.tube, roughness: 0.72, metalness: 0.02, microKind: 'rubber'
    });
    const matSilicone = makeMat('mat_steth_silicone', 'secondary_trim', {
        color: pal.silicone, roughness: 0.84, metalness: 0.0, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_steth_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matKnurl = makeMat('mat_steth_knurl', 'metal_hardware', {
        color: pal.knurl, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86, microKind: 'knurled_grip'
    });
    const matPod = makeMat('mat_steth_pod', 'primary_surface', {
        color: pal.pod, roughness: 0.44, metalness: 0.04
    });
    const matGlass = makeMat('mat_steth_glass', 'glass_clear', {
        color: '#D8F4FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_steth_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const diaphragmDecalMat = makeCanvasDecal('mat_diaphragm_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.48;
        ctx.fillStyle = '#EAF1F5';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#9DB0BF';
        ctx.lineWidth = w * 0.018;
        for (const frac of [0.88, 0.68, 0.46]) {
            ctx.beginPath();
            ctx.arc(cx, cy, r * frac, 0, Math.PI * 2);
            ctx.stroke();
        }

        ctx.fillStyle = pal.tube;
        const armW = w * 0.095, armL = w * 0.26;
        ctx.fillRect(cx - armW * 0.5, cy - armL * 0.5, armW, armL);
        ctx.fillRect(cx - armL * 0.5, cy - armW * 0.5, armL, armW);

        ctx.strokeStyle = '#4A5D6E';
        ctx.lineWidth = w * 0.012;
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.74, cy + Math.sin(a) * r * 0.74);
            ctx.lineTo(cx + Math.cos(a) * r * 0.84, cy + Math.sin(a) * r * 0.84);
            ctx.stroke();
        }
    }, { size: 512, clipCircle: true, roughness: 0.36, metalness: 0.08 });

    const ecgScreenMat = makeCanvasDecal('mat_ecg_screen', (ctx, w, h) => {
        ctx.fillStyle = '#0D1720';
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = '#183040';
        ctx.lineWidth = 2;
        for (let x = 32; x < w; x += 48) {
            ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
        }
        for (let y = 32; y < h; y += 48) {
            ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
        }

        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 8;
        ctx.lineJoin = 'round';
        ctx.beginPath();
        const midY = h * 0.58;
        const pts = [
            [0.05, 0], [0.22, 0], [0.28, -0.09], [0.33, 0], [0.38, 0.08],
            [0.44, -0.34], [0.50, 0.22], [0.56, 0], [0.64, -0.11], [0.72, 0], [0.95, 0]
        ];
        for (let i = 0; i < pts.length; i++) {
            const px = pts[i][0] * w;
            const py = midY + pts[i][1] * h;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.stroke();

        ctx.fillStyle = '#E6F7FF';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('72 BPM', 24, 68, w * 0.55);

        ctx.fillStyle = glowHex;
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText('SINUS', w - 24, 62, w * 0.36);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.20 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinic_teal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_steth_tube) matByName.mat_steth_tube.color.set(p.tube);
        if (matByName.mat_steth_silicone) matByName.mat_steth_silicone.color.set(p.silicone);
        if (matByName.mat_steth_metal) matByName.mat_steth_metal.color.set(p.metal);
        if (matByName.mat_steth_knurl) matByName.mat_steth_knurl.color.set(p.knurl);
        if (matByName.mat_steth_pod) matByName.mat_steth_pod.color.set(p.pod);
        if (matByName.mat_steth_glow) {
            matByName.mat_steth_glow.color.set(g);
            setDayEmissive(matByName.mat_steth_glow, g, 0.28);
            setNightEmissive(matByName.mat_steth_glow, g, 1.45);
        }
        if (matByName.mat_ecg_screen) {
            setDayEmissive(matByName.mat_ecg_screen, g, 0.25);
            setNightEmissive(matByName.mat_ecg_screen, g, 1.20);
        }
    });

    // ---- 1. Chestpiece Assembly ----
    const cpGroup = makeGroup('chestpiece_assembly');
    cpGroup.position.set(L.cpX, 0, L.cpZ);
    animGroup.add(cpGroup);

    const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rDiaphragm * 1.02, 0],
        [L.rDiaphragm * 1.09, 0.008 * S],
        [L.rDiaphragm * 1.08, 0.019 * S],
        [L.rDiaphragm * 0.96, 0.024 * S],
        [0, 0.024 * S]
    ], 20));
    cpGroup.add(markNamedPart(makeMesh('chestpiece_nonchill_rim', rimGeo, matSilicone)));
    rimGeo.dispose();

    const drumGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.012 * S],
        [L.rDiaphragm * 0.98, 0.012 * S],
        [L.rDiaphragm * 1.02, 0.024 * S],
        [L.rDiaphragm * 0.94, L.cpH - 0.004 * S],
        [L.rDiaphragm * 0.88, L.cpH],
        [0, L.cpH]
    ], 20));
    const cpDrumMesh = markNamedPart(makeMesh('chestpiece_main_drum', drumGeo, matMetal));
    cpGroup.add(cpDrumMesh);
    drumGeo.dispose();

    const diagPlateGeo = makeLatheProfile([
        [0, L.cpH - 0.002 * S],
        [L.rDiaphragm * 0.84, L.cpH - 0.002 * S],
        [L.rDiaphragm * 0.84, L.cpH + 0.003 * S],
        [0, L.cpH + 0.003 * S]
    ], 20);
    const diagPlateMesh = markNamedPart(makeMesh('chestpiece_diaphragm_plate', diagPlateGeo, matPod));
    cpGroup.add(diagPlateMesh);
    diagPlateGeo.dispose();

    const decalDiam = L.rDiaphragm * 1.52;
    mountSurfaceDecal('chestpiece_diaphragm_decal', diagPlateMesh, diaphragmDecalMat, [decalDiam, decalDiam], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: cpGroup
    });

    const stemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.0155 * S, 0],
        [0.0165 * S, 0.012 * S],
        [0.0125 * S, 0.036 * S],
        [0.0145 * S, 0.044 * S],
        [0, 0.044 * S]
    ], 12));
    const cpStem = markNamedPart(makeMesh('chestpiece_stem_valve', stemGeo, matKnurl));
    cpStem.position.set(-L.rDiaphragm * 0.72, 0.022 * S, -0.012 * S);
    cpStem.rotation.set(0, -0.42, Math.PI * 0.5);
    cpGroup.add(cpStem);
    stemGeo.dispose();

    const indexDot = makeMesh('chestpiece_index_dot', new THREE.SphereGeometry(0.0048 * S, 8, 6), matGlow, false);
    indexDot.position.set(-L.rDiaphragm * 0.96, 0.036 * S, -0.020 * S);
    cpGroup.add(indexDot);

    if (chestpieceStyle === 'dual_head') {
        const bellTurret = makeGroup('chestpiece_pediatric_turret');
        bellTurret.position.set(L.rDiaphragm * 0.76, 0.028 * S, -L.rDiaphragm * 0.42);
        bellTurret.rotation.set(-0.28, 0.52, -0.58);
        cpGroup.add(bellTurret);

        const neckBridge = makeMesh('chestpiece_bell_neck', makeRoundedBox(0.024 * S, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.5), matKnurl);
        neckBridge.position.set(0, 0.002 * S, 0);
        bellTurret.add(neckBridge);

        const bellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0.008 * S],
            [L.rBell * 0.52, 0.008 * S],
            [L.rBell * 0.94, 0.028 * S],
            [L.rBell * 0.96, 0.036 * S],
            [0, 0.036 * S]
        ], 16));
        bellTurret.add(markNamedPart(makeMesh('chestpiece_pediatric_bell', bellGeo, matMetal)));
        bellGeo.dispose();

        const bellRimGeo = makeLatheProfile([
            [0, 0.031 * S],
            [L.rBell * 1.05, 0.031 * S],
            [L.rBell * 1.06, 0.041 * S],
            [L.rBell * 0.78, 0.042 * S],
            [0, 0.036 * S]
        ], 16);
        bellTurret.add(makeMesh('chestpiece_bell_rim', bellRimGeo, matSilicone));
        bellRimGeo.dispose();
    } else if (chestpieceStyle === 'cardiology') {
        const knurlRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0.018 * S],
            [L.rDiaphragm * 1.07, 0.018 * S],
            [L.rDiaphragm * 1.09, 0.026 * S],
            [L.rDiaphragm * 1.07, 0.035 * S],
            [0, 0.035 * S]
        ], 20));
        cpGroup.add(markNamedPart(makeMesh('chestpiece_knurl_ring', knurlRingGeo, matKnurl)));
        knurlRingGeo.dispose();

        const flangeGeo = makeLatheProfile([
            [0, 0.006 * S],
            [L.rDiaphragm * 1.14, 0.006 * S],
            [L.rDiaphragm * 1.12, 0.014 * S],
            [0, 0.014 * S]
        ], 20);
        cpGroup.add(makeMesh('chestpiece_acoustic_flange', flangeGeo, matMetal));
        flangeGeo.dispose();

        const yokeCollar = makeMesh('chestpiece_cardiology_yoke', makeRoundedBox(0.034 * S, 0.028 * S, 0.036 * S, 0.008 * S, 2, 2.5), matMetal);
        yokeCollar.position.set(-L.rDiaphragm * 0.92, 0.024 * S, -0.018 * S);
        yokeCollar.rotation.y = -0.42;
        cpGroup.add(yokeCollar);
    } else {
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', cpGroup, [0, L.cpH * 0.58, 0], {
            role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] }
        }));
        const haloPts = [];
        for (let i = 0; i <= 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            haloPts.push([Math.cos(a) * L.rDiaphragm * 1.06, 0, Math.sin(a) * L.rDiaphragm * 1.06]);
        }
        const haloGeo = makeTaperedTube(haloPts, 0.0052 * S, 24, 8, { closed: true });
        corePivot.add(markNamedPart(makeMesh('chestpiece_bio_halo', haloGeo, matGlow, false)));
        haloGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const a = (i * 0.5 + 0.25) * Math.PI;
            const lug = makeMesh(`chestpiece_sensor_lug_${i + 1}`, makeRoundedBox(0.016 * S, 0.026 * S, 0.016 * S, 0.004 * S, 1, 2.5), matKnurl);
            lug.position.set(Math.cos(a) * L.rDiaphragm * 0.98, 0.024 * S, Math.sin(a) * L.rDiaphragm * 0.98);
            lug.rotation.y = -a;
            cpGroup.add(lug);
        }
    }

    // ---- 2. Grounded Acoustic Tubing Loop ----
    const tubePts = [
        [L.cpX - L.rDiaphragm * 0.98, 0.022 * S, L.cpZ - 0.022 * span],
        [-0.168 * span, 0.018 * S, 0.068 * span],
        [-0.176 * span, 0.016 * S, -0.064 * span],
        [-0.048 * span, 0.016 * S, -0.156 * span],
        [0.055 * span, 0.017 * S, -0.145 * span],
        [L.podX, 0.019 * S, L.podZ],
        [0.162 * span, 0.022 * S, 0.006 * span],
        [0.105 * span, 0.032 * S, 0.068 * span],
        [0.032 * span, 0.040 * S, 0.042 * span],
        [L.yJuncX, L.yJuncY, L.yJuncZ]
    ];
    const mainTubeGeo = makeTaperedTube(tubePts, L.rTube, 44, 12, { capEnds: true });
    animGroup.add(markNamedPart(makeMesh('stethoscope_main_tubing', mainTubeGeo, matTube)));
    mainTubeGeo.dispose();

    // Rear cable-keeper clip for back-3/4 detail
    const rearClip = makeMesh('tube_rear_keeper_clip', bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.036 * S, 0.034 * S, 0.009 * S, 2, 2.5)), matKnurl);
    rearClip.position.set(-0.048 * span, 0.018 * S, -0.156 * span);
    rearClip.rotation.y = 0.16;
    const rearPin = makeMesh('tube_rear_emblem_pin', new THREE.SphereGeometry(0.0065 * S, 8, 6), matMetal);
    rearPin.position.set(-0.048 * span, 0.036 * S, -0.156 * span);
    animGroup.add(rearClip, rearPin);

    // ---- 3. Inline Digital ECG Telemetry Pod (or Clinic ID Tag) ----
    if (hasDigitalPod) {
        const podGroup = makeGroup('digital_ecg_pod');
        podGroup.position.set(L.podX, L.podY, L.podZ);
        podGroup.rotation.y = 0.62;
        animGroup.add(podGroup);

        const podFoot = makeMesh('pod_grip_base', makeRoundedBox(L.podW * 0.92, 0.010 * S, L.podD * 0.92, 0.004 * S, 1, 2.5), matSilicone);
        podFoot.position.set(0, -L.podY + 0.005 * S, 0);
        podGroup.add(podFoot);

        const podBody = markNamedPart(makeMesh('pod_housing_body', bakeConvexEdgeHighlight(makeRoundedBox(L.podW, L.podH, L.podD, 0.010 * S, 2, 2.5)), matPod));
        podBody.position.set(0, 0.002 * S, 0);
        podGroup.add(podBody);

        const bezelMesh = makeMesh('pod_screen_bezel', makeRecessedPanel(L.podW * 0.68, 0.009 * S, L.podD * 0.68, 0.006 * S, 0.005 * S, 0.0025 * S, { upAxis: '+y' }), matKnurl);
        bezelMesh.position.set(-0.006 * S, L.podH * 0.5 + 0.004 * S, 0);
        podGroup.add(bezelMesh);

        mountSurfaceDecal('pod_ecg_oled_decal', bezelMesh, ecgScreenMat, [L.podW * 0.54, L.podD * 0.50], {
            face: '+y', shape: 'rect', surfaceOffset: 0.0022 * S, insideRecess: true, recessDepth: 0.003 * S, parent: podGroup
        });

        const lensMesh = makeMesh('pod_screen_glass', makeRoundedBox(L.podW * 0.56, 0.003 * S, L.podD * 0.52, 0.001 * S, 1, 2.4), matGlass, false);
        lensMesh.position.set(-0.006 * S, L.podH * 0.5 + 0.0075 * S, 0);
        podGroup.add(lensMesh);

        for (const [bIdx, bz] of [[1, -0.010 * S], [2, 0.010 * S]]) {
            const btn = makeMesh(`pod_tactile_btn_${bIdx}`, makeRoundedBox(0.011 * S, 0.007 * S, 0.011 * S, 0.003 * S, 1, 2.5), matSilicone);
            btn.position.set(L.podW * 0.34, L.podH * 0.5 + 0.003 * S, bz);
            podGroup.add(btn);
        }

        const ledMesh = makeMesh('pod_status_led', new THREE.SphereGeometry(0.0042 * S, 8, 6), matGlow, false);
        ledMesh.position.set(L.podW * 0.34, L.podH * 0.5 + 0.004 * S, 0);
        podGroup.add(ledMesh);

        const ferruleGeo = makeLatheProfile([
            [0, 0], [L.rTube * 1.24, 0], [L.rTube * 1.18, 0.016 * S], [0, 0.016 * S]
        ], 12);
        for (const sgn of [-1, 1]) {
            const fer = makeMesh(`pod_tube_ferrule_${sgn > 0 ? 'out' : 'in'}`, ferruleGeo, matMetal);
            fer.position.set(sgn * (L.podW * 0.48), -0.002 * S, 0);
            fer.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            podGroup.add(fer);
        }
        ferruleGeo.dispose();
    } else {
        const tagGroup = makeGroup('clinic_id_tag_clip');
        tagGroup.position.set(L.podX, 0.020 * S, L.podZ);
        tagGroup.rotation.y = 0.62;
        animGroup.add(tagGroup);

        const clipBand = markNamedPart(makeMesh('clinic_id_band', bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.036 * S, 0.036 * S, 0.009 * S, 2, 2.5)), matMetal));
        const clipPlate = makeMesh('clinic_id_plate', makeRoundedBox(0.036 * S, 0.008 * S, 0.024 * S, 0.003 * S, 1, 2.5), matPod);
        clipPlate.position.set(0, 0.019 * S, 0);
        tagGroup.add(clipBand, clipPlate);
    }

    // ---- 4. Grounded Y-Junction Bifurcation ----
    const yjGroup = makeGroup('y_junction_assembly');
    yjGroup.position.set(L.yJuncX, L.yJuncY, L.yJuncZ);
    animGroup.add(yjGroup);

    const yjFoot = makeMesh('y_junction_rest_boot', makeRoundedBox(0.042 * S, L.yJuncY + 0.006 * S, 0.036 * S, 0.012 * S, 2, 2.4), matSilicone);
    yjFoot.position.set(0, -L.yJuncY * 0.5, 0);
    yjGroup.add(yjFoot);

    const yjBody = markNamedPart(makeMesh('y_junction_body', bakeConvexEdgeHighlight(makeRoundedBox(0.050 * S, 0.038 * S, 0.040 * S, 0.013 * S, 2, 2.4)), matMetal));
    yjBody.position.set(0, 0.004 * S, 0);
    yjGroup.add(yjBody);

    const yjCap = makeMesh('y_junction_badge', makeRoundedBox(0.026 * S, 0.010 * S, 0.022 * S, 0.004 * S, 1, 2.5), matKnurl);
    yjCap.position.set(0, 0.022 * S, 0);
    yjGroup.add(yjCap);

    // ---- 5. Binaural Headset, Tension Spring, Chrome Ear Tubes & Silicone Ear Tips ----
    const springPts = [
        [0.068 * span, 0.112 * S, -0.026 * span],
        [0.038 * span, 0.072 * S, 0.002 * span],
        [0, 0.056 * S, 0.014 * span],
        [-0.038 * span, 0.072 * S, 0.002 * span],
        [-0.068 * span, 0.112 * S, -0.026 * span]
    ];
    const springGeo = makeTaperedTube(springPts, 0.0068 * S, 18, 6, { profile: 'strap', aspect: 0.45, normalHint: [0, 0, 1] });
    animGroup.add(markNamedPart(makeMesh('binaural_tension_spring', springGeo, matMetal)));
    springGeo.dispose();

    const earTipGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rEarTube * 1.18, 0],
        [L.rEarTip, 0.009 * S],
        [L.rEarTip * 0.94, 0.020 * S],
        [L.rEarTip * 0.56, 0.028 * S],
        [0, 0.030 * S]
    ], 14));
    const earFerruleGeo = makeLatheProfile([
        [0, 0], [L.rEarTube * 1.38, 0], [L.rEarTube * 1.38, 0.012 * S], [0, 0.012 * S]
    ], 12);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';

        const sleevePts = [
            [sgn * 0.014 * span, L.yJuncY + 0.004 * S, L.yJuncZ - 0.004 * span],
            [sgn * 0.048 * span, 0.084 * S, -0.010 * span],
            [sgn * 0.084 * span, 0.122 * S, -0.034 * span]
        ];
        const sleeveGeo = makeTaperedTube(sleevePts, L.rBranchTube, 14, 10, { capEnds: true });
        animGroup.add(markNamedPart(makeMesh(`binaural_sleeve_${tag}`, sleeveGeo, matTube)));
        sleeveGeo.dispose();

        const collarRing = makeMesh(`binaural_collar_${tag}`, makeRoundedBox(0.024 * S, 0.024 * S, 0.024 * S, 0.008 * S, 1, 2.5), matKnurl);
        collarRing.position.set(sgn * 0.084 * span, 0.122 * S, -0.034 * span);
        collarRing.rotation.set(-0.55, 0, -sgn * 0.62);
        animGroup.add(collarRing);

        const earPts = [
            [sgn * 0.080 * span, 0.118 * S, -0.032 * span],
            [sgn * 0.118 * span, 0.178 * S, -0.064 * span],
            [sgn * 0.106 * span, 0.238 * S, -0.078 * span],
            [sgn * 0.068 * span, 0.264 * S, -0.062 * span],
            [sgn * 0.042 * span, 0.262 * S, -0.044 * span]
        ];
        const earTubeGeo = makeTaperedTube(earPts, L.rEarTube, 22, 10, { capEnds: true });
        animGroup.add(markNamedPart(makeMesh(`ear_tube_${tag}`, earTubeGeo, matMetal)));
        earTubeGeo.dispose();

        const tipGroup = makeGroup(`ear_tip_assembly_${tag}`);
        tipGroup.position.set(sgn * 0.044 * span, 0.262 * S, -0.045 * span);
        tipGroup.rotation.set(0.32, sgn * 0.35, sgn * Math.PI * 0.5);
        animGroup.add(tipGroup);

        const ferMesh = makeMesh(`ear_ferrule_${tag}`, earFerruleGeo, matKnurl);
        ferMesh.position.set(0, -0.008 * S, 0);
        const tipMesh = markNamedPart(makeMesh(`ear_tip_${tag}`, earTipGeo, matSilicone));
        tipMesh.position.set(0, 0.002 * S, 0);
        tipGroup.add(ferMesh, tipMesh);
    }
    earTipGeo.dispose();
    earFerruleGeo.dispose();

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('pickup_center', animGroup, [0, 0.09 * S, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('chestpiece_sensor', animGroup, [L.cpX, L.cpH + 0.008 * S, L.cpZ], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_stethoscope_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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