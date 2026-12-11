// Asset: stethoscope | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase (#9) | Rig: handheld_showcase | Style: vinyl_chibi clinical_lab_pro
// Continuous binaural headset, asymmetric acoustic loop, dual-head / digital ECG chestpiece & optional clinical stand.

export const meta = {
    id: 'stethoscope',
    name: 'Clinical Diagnostic Stethoscope',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'clinical_diagnostic', 'acoustic_instrument'],
    sceneTags: ['medical', 'clinical', 'stethoscope', 'diagnostic', 'science', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_teal', options: ['clinical_teal', 'cardiology_navy', 'crimson_ems', 'obsidian_pro'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tubeSpan: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 },
        chestpieceStyle: { type: 'select', group: 'structure', default: 'dual_head', options: ['dual_head', 'digital_ecg'] },
        hasDisplayStand: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Clinical Teal Acoustic',
            values: { colorway: 'clinical_teal', accentColor: '', tubeSpan: 1.0, chestpieceStyle: 'dual_head', hasDisplayStand: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Navy Desk Lay',
            values: { colorway: 'cardiology_navy', accentColor: '', tubeSpan: 0.85, chestpieceStyle: 'dual_head', hasDisplayStand: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Obsidian Digital Pro',
            values: { colorway: 'obsidian_pro', accentColor: '#D4A24C', tubeSpan: 1.15, chestpieceStyle: 'digital_ecg', hasDisplayStand: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Telemetry ECG',
            values: { colorway: 'clinical_teal', accentColor: '#00E5FF', tubeSpan: 1.05, chestpieceStyle: 'digital_ecg', hasDisplayStand: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Crimson EMS Free-Stand',
            values: { colorway: 'crimson_ems', accentColor: '#FF3B6B', tubeSpan: 1.1, chestpieceStyle: 'digital_ecg', hasDisplayStand: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['clinical_otoscope', 'digital_thermometer', 'blood_pressure_monitor', 'medical_first_aid_kit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, mountOnBounds, makeGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_teal', 'cardiology_navy', 'crimson_ems', 'obsidian_pro'], 'clinical_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tubeSpan = clamp(options.tubeSpan, 0.85, 1.18, 1.0);
    const chestpieceStyle = pick(options.chestpieceStyle, ['dual_head', 'digital_ecg'], 'dual_head');
    const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, tubeSpan, chestpieceStyle, hasDisplayStand, nightMode, scale: S });

    const PALETTES = {
        clinical_teal: { tube: '#1F8A8C', metal: '#C6D2DC', enamel: '#EEF4F8', rubber: '#262D36', glow: '#00E5FF' },
        cardiology_navy: { tube: '#26497A', metal: '#BCC8D4', enamel: '#F2F5F8', rubber: '#1F252E', glow: '#38BDF8' },
        crimson_ems: { tube: '#C93B4B', metal: '#CFD8E0', enamel: '#F7F4F0', rubber: '#2A262A', glow: '#FF3B6B' },
        obsidian_pro: { tube: '#2E343D', metal: '#D4A24C', enamel: '#E4E8EE', rubber: '#1C2026', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_teal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const baseY = hasDisplayStand ? 0.14 * S : 0;
    const coilBotY = baseY + (hasDisplayStand ? 0.055 * S : 0.026 * S);
    const yokeY = coilBotY + 0.56 * S;
    const yokeZ = -0.055 * S;
    const eartipY = yokeY + 0.42 * S;
    const chestX = 0.17 * S * tubeSpan;
    const chestY = coilBotY + 0.145 * S;
    const chestZ = 0.135 * S;

    const L = strictLayout({
        S,
        tubeSpan,
        plinthW: 0.76 * S,
        plinthH: 0.14 * S,
        plinthD: 0.54 * S,
        baseY,
        coilBotY,
        yokeY,
        yokeZ,
        eartipY,
        headsetHalfW: 0.21 * S * tubeSpan,
        rTube: 0.025 * S,
        rBinaural: 0.0155 * S,
        rDrum: 0.108 * S,
        drumThick: 0.044 * S,
        rBell: 0.072 * S,
        chestX,
        chestY,
        chestZ
    });

    const matTube = makeMat('mat_steth_tube', 'primary_surface', {
        color: pal.tube, roughness: 0.44, metalness: 0.04, microKind: 'rubber', hdrClearcoat: 0.28
    });
    const matMetal = makeMat('mat_steth_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matEnamel = makeMat('mat_steth_enamel', 'cloth_accent', {
        color: pal.enamel, roughness: 0.36, metalness: 0.06, hdrClearcoat: 0.55
    });
    const matRubber = makeMat('mat_steth_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_steth_glass', 'glass_clear', {
        color: '#CFEBF8', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.38, depthWrite: false
    });
    const matGlow = makeMat('mat_steth_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_teal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_steth_tube) matByName.mat_steth_tube.color.set(p.tube);
        if (matByName.mat_steth_metal) matByName.mat_steth_metal.color.set(p.metal);
        if (matByName.mat_steth_enamel) matByName.mat_steth_enamel.color.set(p.enamel);
        if (matByName.mat_steth_rubber) matByName.mat_steth_rubber.color.set(p.rubber);
        if (matByName.mat_steth_glow) {
            matByName.mat_steth_glow.color.set(g);
            setDayEmissive(matByName.mat_steth_glow, g, 0.35);
            setNightEmissive(matByName.mat_steth_glow, g, 1.45);
        }
    });

    // 1. Optional Clinical Display Stand & Spec Plaque
    if (hasDisplayStand) {
        const plinth = markNamedPart(makeMesh(
            'steth_stand_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness),
            matRubber
        ));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const deck = makeMesh(
            'steth_stand_deck',
            makeRoundedBox(L.plinthW - 0.044 * S, 0.022 * S, L.plinthD - 0.044 * S, 0.010 * S, 2, roleProfile.smoothness),
            matEnamel
        );
        deck.position.set(0, L.plinthH + 0.004 * S, 0);
        animGroup.add(deck);

        const footGeo = makeRoundedBox(0.095 * S, 0.024 * S, 0.095 * S, 0.008 * S, 2, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`steth_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.40), 0.012 * S, sz * (L.plinthD * 0.37));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'steth_plaque_bezel',
            makeRoundedBox(0.30 * S, 0.088 * S, 0.036 * S, 0.010 * S, 2, 2.55),
            matMetal
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_steth_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#121822';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 5;
            ctx2d.beginPath();
            ctx2d.moveTo(28, h * 0.62);
            ctx2d.lineTo(105, h * 0.62);
            ctx2d.lineTo(124, h * 0.26);
            ctx2d.lineTo(142, h * 0.80);
            ctx2d.lineTo(160, h * 0.62);
            ctx2d.lineTo(220, h * 0.62);
            ctx2d.stroke();
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 28px sans-serif';
            ctx2d.fillText('CLINICAL ACOUSTIC', 240, h * 0.48, w - 266);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = '600 20px sans-serif';
            ctx2d.fillText('SERIES PRO-II // 45MM', 240, h * 0.74, w - 266);
        }, {
            width: 512, height: 160, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('steth_plaque_face', plaqueHousing, matPlaque, [0.255 * S, 0.064 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const spinePts = [
            [0, L.plinthH - 0.015 * S, -0.155 * S],
            [0, L.plinthH + 0.22 * S, -0.165 * S],
            [0, L.yokeY - 0.14 * S, -0.145 * S],
            [0, L.yokeY - 0.005 * S, L.yokeZ - 0.022 * S]
        ];
        const standSpine = markNamedPart(makeMesh(
            'steth_stand_spine',
            makeTaperedTube(spinePts, [0.028 * S, 0.024 * S, 0.020 * S, 0.018 * S], 22, 12),
            matMetal
        ));
        animGroup.add(standSpine);

        const spineCollar = makeMesh(
            'steth_stand_base_collar',
            makeLatheProfile([
                [0, 0], [0.064 * S, 0], [0.058 * S, 0.024 * S], [0.036 * S, 0.044 * S], [0, 0.044 * S]
            ], 20),
            matMetal
        );
        spineCollar.position.set(0, L.plinthH + 0.004 * S, -0.155 * S);
        animGroup.add(spineCollar);

        const rearServicePlate = makeMesh(
            'steth_stand_rear_plate',
            makeRecessedPanel(0.28 * S, 0.072 * S, 0.028 * S, 0.018 * S, 0.014 * S, 0.005 * S),
            matMetal
        );
        rearServicePlate.rotation.y = Math.PI;
        rearServicePlate.position.set(0, L.plinthH * 0.5, -L.plinthD * 0.5 + 0.004 * S);
        animGroup.add(rearServicePlate);

        const yokeCradle = makeMesh(
            'steth_stand_yoke_cradle',
            makeRoundedBox(0.088 * S, 0.046 * S, 0.056 * S, 0.012 * S, 2, 2.4),
            matRubber
        );
        yokeCradle.position.set(0, L.yokeY - 0.005 * S, L.yokeZ - 0.018 * S);
        animGroup.add(yokeCradle);

        const dockPedestal = makeStrutBetween(
            'steth_chestpiece_dock_post',
            [L.chestX, L.plinthH + 0.002 * S, L.chestZ - 0.015 * S],
            [L.chestX, L.chestY - L.rDrum * 0.62, L.chestZ - 0.012 * S],
            [0.032 * S, 0.024 * S],
            matMetal,
            { embed: 0.014 * S, radialSeg: 14, parent: animGroup }
        );
        const dockCup = makeMesh(
            'steth_chestpiece_dock_cup',
            makeRoundedBox(0.115 * S, 0.032 * S, 0.076 * S, 0.012 * S, 2, 2.3),
            matRubber
        );
        dockCup.position.set(L.chestX, L.chestY - L.rDrum * 0.72, L.chestZ - 0.010 * S);
        animGroup.add(dockCup);
        void dockPedestal;
    }

    // 2. Binaural Yoke Hub, Leaf Tension Spring & Ear Tubes
    const yokeHub = markNamedPart(makeMesh(
        'steth_yoke_hub',
        makeRoundedBox(0.074 * S, 0.082 * S, 0.056 * S, 0.018 * S, 3, 2.4),
        matEnamel
    ));
    yokeHub.position.set(0, L.yokeY, L.yokeZ);
    animGroup.add(yokeHub);

    const yokeCollarTop = makeMesh(
        'steth_yoke_collar_top',
        makeRoundedBox(0.082 * S, 0.022 * S, 0.062 * S, 0.008 * S, 2, 2.5),
        matMetal
    );
    yokeCollarTop.position.set(0, L.yokeY + 0.034 * S, L.yokeZ);
    animGroup.add(yokeCollarTop);

    const strainBoot = makeMesh(
        'steth_strain_boot',
        makeLatheProfile([
            [0, -0.055 * S], [0.028 * S, -0.055 * S], [0.032 * S, -0.036 * S],
            [0.029 * S, -0.020 * S], [0.035 * S, 0], [0, 0]
        ], 18),
        matRubber
    );
    strainBoot.position.set(0, L.yokeY - 0.028 * S, L.yokeZ);
    animGroup.add(strainBoot);

    const springPts = [
        [-L.headsetHalfW * 0.56, L.yokeY + 0.14 * S, L.yokeZ - 0.006 * S],
        [-L.headsetHalfW * 0.30, L.yokeY + 0.075 * S, L.yokeZ - 0.010 * S],
        [0, L.yokeY + 0.056 * S, L.yokeZ - 0.012 * S],
        [L.headsetHalfW * 0.30, L.yokeY + 0.075 * S, L.yokeZ - 0.010 * S],
        [L.headsetHalfW * 0.56, L.yokeY + 0.14 * S, L.yokeZ - 0.006 * S]
    ];
    const tensionSpring = markNamedPart(makeMesh(
        'steth_tension_spring',
        makeTaperedTube(springPts, 0.0085 * S, 20, 8, { profile: 'strap', aspect: 1.85, widthHint: [0, 0, 1] }),
        matMetal
    ));
    animGroup.add(tensionSpring);

    const springRivet = makeMesh('steth_spring_rivet', new THREE.SphereGeometry(0.012 * S, 10, 8), matMetal);
    springRivet.position.set(0, L.yokeY + 0.056 * S, L.yokeZ - 0.002 * S);
    animGroup.add(springRivet);

    const eartipGeo = makeLatheProfile([
        [0, -0.028 * S], [0.016 * S, -0.028 * S], [0.031 * S, -0.010 * S],
        [0.033 * S, 0.008 * S], [0.024 * S, 0.024 * S], [0.012 * S, 0.030 * S], [0, 0.030 * S]
    ], 18);
    const earCollarGeo = makeLatheProfile([
        [0, -0.016 * S], [0.021 * S, -0.016 * S], [0.023 * S, 0.004 * S],
        [0.019 * S, 0.018 * S], [0, 0.018 * S]
    ], 16);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tipX = sgn * (L.headsetHalfW * 0.52);
        const tipY = L.eartipY;
        const tipZ = L.yokeZ + 0.052 * S;
        const tubePts = [
            [sgn * 0.018 * S, L.yokeY + 0.015 * S, L.yokeZ],
            [sgn * (L.headsetHalfW * 0.54), L.yokeY + 0.13 * S, L.yokeZ - 0.004 * S],
            [sgn * (L.headsetHalfW * 0.96), L.yokeY + 0.27 * S, L.yokeZ + 0.006 * S],
            [sgn * (L.headsetHalfW * 0.86), L.yokeY + 0.39 * S, L.yokeZ + 0.028 * S],
            [tipX, tipY, tipZ]
        ];
        const binauralTube = markNamedPart(makeMesh(
            `steth_binaural_${tag}`,
            makeTaperedTube(tubePts, [L.rBinaural * 1.15, L.rBinaural, L.rBinaural, L.rBinaural * 0.94, L.rBinaural * 0.88], 26, 12),
            matMetal
        ));
        animGroup.add(binauralTube);

        const sleeve = makeMesh(
            `steth_binaural_sleeve_${tag}`,
            makeTaperedTube([tubePts[0], tubePts[1]], [L.rBinaural * 1.52, L.rBinaural * 1.38], 10, 12),
            matTube
        );
        animGroup.add(sleeve);

        const prevPt = tubePts[3];
        const dir = new THREE.Vector3(tipX - prevPt[0], tipY - prevPt[1], tipZ - prevPt[2]).normalize();
        const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);

        const earCollar = makeMesh(`steth_ear_collar_${tag}`, earCollarGeo, matMetal);
        earCollar.position.set(tipX - dir.x * 0.014 * S, tipY - dir.y * 0.014 * S, tipZ - dir.z * 0.014 * S);
        earCollar.quaternion.copy(quat);
        animGroup.add(earCollar);

        const eartip = markNamedPart(makeMesh(`steth_eartip_${tag}`, eartipGeo, matRubber));
        eartip.position.set(tipX + dir.x * 0.014 * S, tipY + dir.y * 0.014 * S, tipZ + dir.z * 0.014 * S);
        eartip.quaternion.copy(quat);
        animGroup.add(eartip);
    }
    eartipGeo.dispose();
    earCollarGeo.dispose();

    // 3. Asymmetric Sweeping Acoustic Tubing Loop & Clip-On Clinical ID Tag
    const tubeEndPt = [L.chestX - 0.072 * S, L.chestY + 0.056 * S, L.chestZ - 0.018 * S];
    const acousticPts = [
        [0, L.yokeY - 0.045 * S, L.yokeZ],
        [-0.08 * S * tubeSpan, L.yokeY - 0.19 * S, L.yokeZ + 0.012 * S],
        [-0.25 * S * tubeSpan, L.coilBotY + 0.24 * S, 0.010 * S],
        [-0.22 * S * tubeSpan, L.coilBotY + 0.032 * S, 0.058 * S],
        [-0.04 * S * tubeSpan, L.coilBotY + L.rTube, 0.095 * S],
        [0.10 * S * tubeSpan, L.coilBotY + 0.055 * S, 0.118 * S],
        tubeEndPt
    ];
    const acousticTube = markNamedPart(makeMesh(
        'steth_acoustic_tube',
        makeTaperedTube(acousticPts, L.rTube, 44, 14),
        matTube
    ));
    animGroup.add(acousticTube);

    const ringUpper = makeMesh(
        'steth_tube_ring_upper',
        makeLatheProfile([
            [0, -0.012 * S], [L.rTube * 1.28, -0.012 * S], [L.rTube * 1.32, 0], [L.rTube * 1.28, 0.012 * S], [0, 0.012 * S]
        ], 16),
        matMetal
    );
    ringUpper.position.set(-0.028 * S * tubeSpan, L.yokeY - 0.095 * S, L.yokeZ + 0.004 * S);
    ringUpper.rotation.z = -0.34;
    animGroup.add(ringUpper);

    const ringLower = makeMesh(
        'steth_tube_ring_lower',
        makeLatheProfile([
            [0, -0.012 * S], [L.rTube * 1.26, -0.012 * S], [L.rTube * 1.30, 0], [L.rTube * 1.26, 0.012 * S], [0, 0.012 * S]
        ], 16),
        matMetal
    );
    ringLower.position.set(tubeEndPt[0] - 0.020 * S, tubeEndPt[1] - 0.018 * S, tubeEndPt[2] + 0.004 * S);
    ringLower.rotation.set(0.18, 0, -0.68);
    animGroup.add(ringLower);

    // Asymmetric focal accent: Clip-on clinical ID tag on left descending acoustic tube
    const idTagGroup = makeGroup('steth_id_tag_group');
    idTagGroup.position.set(-0.242 * S * tubeSpan, L.coilBotY + 0.255 * S, 0.010 * S);
    idTagGroup.rotation.set(0.06, 0.22, -0.14);
    animGroup.add(idTagGroup);

    const idClasp = makeMesh(
        'steth_id_tag_clasp',
        makeRoundedBox(0.066 * S, 0.056 * S, 0.062 * S, 0.012 * S, 2, 2.4),
        matRubber
    );
    const idBody = markNamedPart(makeMesh(
        'steth_id_tag_body',
        makeRoundedBox(0.105 * S, 0.068 * S, 0.022 * S, 0.010 * S, 2, 2.5),
        matEnamel
    ));
    idBody.position.set(-0.048 * S, 0, 0.020 * S);
    idTagGroup.add(idClasp, idBody);

    const matIdDecal = makeCanvasDecal('mat_steth_id_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.tube;
        ctx2d.fillRect(0, 0, w, 34);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.fillRect(26, 12, 28, 10);
        ctx2d.fillRect(35, 3, 10, 28);
        ctx2d.fillStyle = '#1E293B';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('DR. CLINICAL', 24, 86, w - 48);
        ctx2d.fillStyle = '#64748B';
        ctx2d.font = '600 20px sans-serif';
        ctx2d.fillText('CARDIOLOGY · 04', 24, 122, w - 48);
    }, { width: 256, height: 160, transparent: false });
    mountSurfaceDecal('steth_id_tag_decal', idBody, matIdDecal, [0.088 * S, 0.054 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: idTagGroup
    });

    // 4. Hero Chestpiece Assembly (Bridged via Stem, Dual-Head Bell vs Digital ECG)
    makeStrutBetween(
        'steth_chest_stem',
        tubeEndPt,
        [L.chestX, L.chestY, L.chestZ],
        [0.021 * S, 0.018 * S],
        matMetal,
        { embed: 0.018 * S, radialSeg: 14, parent: animGroup }
    );

    const chestGroup = markNamedPart(makeGroup('steth_chestpiece_group'));
    chestGroup.position.set(L.chestX, L.chestY, L.chestZ);
    chestGroup.rotation.set(-0.34, -0.24, 0);
    animGroup.add(chestGroup);

    const valveCollar = makeMesh(
        'steth_valve_collar',
        makeLatheProfile([
            [0, -0.020 * S], [0.028 * S, -0.020 * S], [0.032 * S, 0], [0.026 * S, 0.020 * S], [0, 0.020 * S]
        ], 16),
        matMetal
    );
    valveCollar.position.set(-0.078 * S, 0.052 * S, 0);
    valveCollar.rotation.z = 0.62;
    chestGroup.add(valveCollar);

    const valveDot = makeMesh('steth_valve_dot', new THREE.SphereGeometry(0.010 * S, 10, 8), matGlow, false);
    valveDot.position.set(-0.072 * S, 0.062 * S, 0.020 * S);
    chestGroup.add(valveDot);

    const chestDrum = markNamedPart(makeMesh(
        'steth_chest_drum',
        bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -L.drumThick * 0.5],
            [L.rDrum * 0.84, -L.drumThick * 0.5],
            [L.rDrum * 0.98, -L.drumThick * 0.25],
            [L.rDrum, 0.004 * S],
            [L.rDrum * 0.96, L.drumThick * 0.45],
            [L.rDrum * 0.88, L.drumThick * 0.5],
            [0, L.drumThick * 0.5]
        ], 28)),
        matMetal
    ));
    chestDrum.rotation.x = Math.PI * 0.5;
    chestGroup.add(chestDrum);

    const chillRim = makeMesh(
        'steth_chill_rim',
        new THREE.TorusGeometry(L.rDrum * 0.97, 0.0155 * S, 10, 30),
        matRubber
    );
    chillRim.position.set(0, 0, L.drumThick * 0.46);
    chestGroup.add(chillRim);

    const diaphragmDisc = makeMesh(
        'steth_diaphragm_disc',
        makeLatheProfile([
            [0, -0.004 * S], [L.rDrum * 0.88, -0.004 * S], [L.rDrum * 0.88, 0.004 * S], [0, 0.004 * S]
        ], 26),
        matEnamel
    );
    diaphragmDisc.rotation.x = Math.PI * 0.5;
    diaphragmDisc.position.set(0, 0, L.drumThick * 0.5 + 0.002 * S);
    chestGroup.add(diaphragmDisc);

    const diaphragmLens = makeMesh(
        'steth_diaphragm_lens',
        makeLatheProfile([
            [0, 0], [L.rDrum * 0.84, 0], [L.rDrum * 0.80, 0.008 * S], [0, 0.010 * S]
        ], 24),
        matGlass,
        false
    );
    diaphragmLens.rotation.x = Math.PI * 0.5;
    diaphragmLens.position.set(0, 0, L.drumThick * 0.5 + 0.007 * S);
    chestGroup.add(diaphragmLens);

    const matDiaphragmDecal = makeCanvasDecal('mat_steth_diaphragm_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#F4F8FB';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#94A3B8';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = pal.tube;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.34, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = pal.tube;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.20, cy);
        ctx2d.lineTo(w * 0.36, cy);
        ctx2d.lineTo(w * 0.43, cy - w * 0.16);
        ctx2d.lineTo(w * 0.52, cy + w * 0.18);
        ctx2d.lineTo(w * 0.59, cy - w * 0.05);
        ctx2d.lineTo(w * 0.66, cy);
        ctx2d.lineTo(w * 0.80, cy);
        ctx2d.stroke();
        ctx2d.fillStyle = '#334155';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('TUNABLE · 45MM', cx, h * 0.78, w * 0.56);
    }, { width: 512, height: 512, clipCircle: true });
    mountSurfaceDecal('steth_diaphragm_decal', diaphragmDisc, matDiaphragmDecal, [L.rDrum * 1.56, L.rDrum * 1.56], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: chestGroup
    });

    // Core pivot on chestpiece front perimeter for acoustic pulse signifier
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', chestGroup, [0, 0, L.drumThick * 0.5 + 0.005 * S], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['z'],
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const pulseArcGeo = new THREE.TorusGeometry(L.rDrum * 0.89, 0.0055 * S, 8, 28, Math.PI * 1.35);
    const pulseArc = makeMesh('steth_core_pulse_ring', pulseArcGeo, matGlow, false);
    corePivot.add(pulseArc);
    pulseArcGeo.dispose();

    // Structural Chestpiece Back: Dual-Head Acoustic Bell vs Digital ECG Telemetry Module
    if (chestpieceStyle === 'dual_head') {
        const rearBell = markNamedPart(makeMesh(
            'steth_rear_bell',
            bakeConvexEdgeHighlight(makeLatheProfile([
                [0, 0],
                [L.rDrum * 0.42, 0],
                [L.rDrum * 0.36, -0.018 * S],
                [L.rBell * 0.94, -0.046 * S],
                [L.rBell, -0.056 * S],
                [0, -0.056 * S]
            ], 24)),
            matMetal
        ));
        rearBell.rotation.x = Math.PI * 0.5;
        rearBell.position.set(0, 0, -L.drumThick * 0.45);
        chestGroup.add(rearBell);

        const rearBellRim = makeMesh(
            'steth_rear_bell_rim',
            new THREE.TorusGeometry(L.rBell * 0.96, 0.0115 * S, 8, 24),
            matRubber
        );
        rearBellRim.position.set(0, 0, -L.drumThick * 0.45 - 0.054 * S);
        chestGroup.add(rearBellRim);

        const bellBore = makeMesh(
            'steth_bell_bore',
            makeLatheProfile([
                [0, 0], [L.rBell * 0.72, 0], [L.rBell * 0.72, 0.008 * S], [0, 0.008 * S]
            ], 20),
            matRubber
        );
        bellBore.rotation.x = Math.PI * 0.5;
        bellBore.position.set(0, 0, -L.drumThick * 0.45 - 0.052 * S);
        chestGroup.add(bellBore);
    } else {
        const ecgHousing = markNamedPart(makeMesh(
            'steth_ecg_housing',
            makeRoundedBox(L.rDrum * 1.62, L.rDrum * 1.46, 0.056 * S, 0.022 * S, 3, 2.55),
            matEnamel
        ));
        ecgHousing.position.set(0, 0, -L.drumThick * 0.46 - 0.020 * S);
        chestGroup.add(ecgHousing);

        const ecgRecess = makeMesh(
            'steth_ecg_recess',
            makeRecessedPanel(L.rDrum * 1.32, L.rDrum * 0.94, 0.022 * S, 0.016 * S, 0.012 * S, 0.004 * S),
            matRubber
        );
        ecgRecess.rotation.y = Math.PI;
        ecgRecess.position.set(0, 0.008 * S, -L.drumThick * 0.46 - 0.044 * S);
        chestGroup.add(ecgRecess);

        const matEcgDecal = makeCanvasDecal('mat_steth_ecg_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0B131E';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = 'rgba(0,229,255,0.22)';
            ctx2d.lineWidth = 2;
            for (let gx = 32; gx < w; gx += 48) {
                ctx2d.beginPath(); ctx2d.moveTo(gx, 0); ctx2d.lineTo(gx, h); ctx2d.stroke();
            }
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 9;
            ctx2d.beginPath();
            ctx2d.moveTo(16, h * 0.62);
            ctx2d.lineTo(118, h * 0.62);
            ctx2d.lineTo(152, h * 0.18);
            ctx2d.lineTo(186, h * 0.84);
            ctx2d.lineTo(220, h * 0.62);
            ctx2d.lineTo(356, h * 0.62);
            ctx2d.lineTo(384, h * 0.24);
            ctx2d.lineTo(412, h * 0.78);
            ctx2d.lineTo(442, h * 0.62);
            ctx2d.lineTo(w - 16, h * 0.62);
            ctx2d.stroke();
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 48px sans-serif';
            ctx2d.fillText('72 BPM', 24, 62, w * 0.52);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = '600 26px sans-serif';
            ctx2d.fillText('SINUS · 99%', w * 0.56, 56, w * 0.40);
        }, {
            width: 512, height: 320, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
        });
        mountSurfaceDecal('steth_ecg_screen', ecgHousing, matEcgDecal, [L.rDrum * 1.12, L.rDrum * 0.76], {
            face: '-z', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.008 * S], parent: chestGroup
        });

        const btnGeo = makeRoundedBox(0.026 * S, 0.016 * S, 0.014 * S, 0.004 * S, 2, 2.4);
        for (const sx of [-1, 1]) {
            const btn = makeMesh(`steth_ecg_btn_${sx > 0 ? 'l' : 'r'}`, btnGeo, matMetal);
            btn.position.set(sx * 0.036 * S, -L.rDrum * 0.56, -L.drumThick * 0.46 - 0.048 * S);
            chestGroup.add(btn);
        }
        btnGeo.dispose();

        const ecgLed = makeMesh('steth_ecg_status_led', new THREE.SphereGeometry(0.009 * S, 10, 8), matGlow, false);
        ecgLed.position.set(0, -L.rDrum * 0.56, -L.drumThick * 0.46 - 0.050 * S);
        chestGroup.add(ecgLed);
    }

    // 5. Sockets & Analytical Physics Collider
    addSocket('label_anchor', animGroup, [0, L.eartipY + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('pickup_center', animGroup, [0, L.yokeY, L.yokeZ], [0, 0, 0], { provides: 'tool' });
    addAutoCollider(animGroup, { name: 'col_stethoscope_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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