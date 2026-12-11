// Asset: acoustic_tuning_fork | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Blueprint: 440Hz acoustic tuning fork with U-bend tines, sliding brass weights,
// optional Helmholtz wooden resonator box + rubber mallet, and harmonic wave rings.

export const meta = {
    id: 'acoustic_tuning_fork',
    name: 'Acoustic Tuning Fork 440Hz',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'acoustic_instrument', 'science_demo'],
    sceneTags: ['science', 'acoustic', 'music', 'tuning_fork', 'lab', 'resonance', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'concert_chrome', options: ['concert_chrome', 'vintage_brass', 'lab_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        prongLength: { type: 'number', group: 'proportion', default: 0.54, min: 0.40, max: 0.70, step: 0.06 },
        hasResonatorBox: { type: 'boolean', group: 'structure', default: true },
        hasAcousticRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Concert 440Hz Resonator',
            values: { colorway: 'concert_chrome', accentColor: '', prongLength: 0.54, hasResonatorBox: true, hasAcousticRings: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Lab Stand',
            values: { colorway: 'lab_cobalt', accentColor: '', prongLength: 0.40, hasResonatorBox: false, hasAcousticRings: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Vintage Brass',
            values: { colorway: 'vintage_brass', accentColor: '', prongLength: 0.70, hasResonatorBox: true, hasAcousticRings: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Harmonic Pulse',
            values: { colorway: 'lab_cobalt', accentColor: '#00E5FF', prongLength: 0.60, hasResonatorBox: true, hasAcousticRings: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Pedestal Wave Display',
            values: { colorway: 'vintage_brass', accentColor: '#FF9E2C', prongLength: 0.46, hasResonatorBox: false, hasAcousticRings: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['acoustic_metronome_pro', 'helmholtz_brass_resonator', 'lab_oscilloscope_display', 'chladni_plate_kit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['concert_chrome', 'vintage_brass', 'lab_cobalt'], 'concert_chrome');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const prongLength = clamp(options.prongLength, 0.40, 0.70, 0.54);
    const hasResonatorBox = options.hasResonatorBox !== undefined ? Boolean(options.hasResonatorBox) : true;
    const hasAcousticRings = options.hasAcousticRings !== undefined ? Boolean(options.hasAcousticRings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, prongLength, hasResonatorBox, hasAcousticRings, nightMode, scale: S });

    const PALETTES = {
        concert_chrome: { fork: '#C2CDD8', trim: '#D4A24C', grip: '#3A414A', wood: '#9C6B3F', rubber: '#282D35', glow: '#00E5FF' },
        vintage_brass: { fork: '#D6AA56', trim: '#7A5428', grip: '#453528', wood: '#6E4726', rubber: '#2B2420', glow: '#FF9E2C' },
        lab_cobalt: { fork: '#8AAAD0', trim: '#D8E2EC', grip: '#2B3544', wood: '#525E70', rubber: '#222832', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.concert_chrome;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const baseH = (hasResonatorBox ? 0.24 : 0.14) * S;
    const footH = 0.026 * S;
    const baseTopY = footH * 0.6 + baseH;
    const stemLen = 0.26 * S;
    const prongLen = prongLength * S;
    const rBend = 0.115 * S;
    const shoulderY = baseTopY + stemLen;
    const prongTopY = shoulderY + rBend + prongLen;

    const L = strictLayout({
        S,
        footH,
        baseH,
        baseTopY,
        boxW: 0.76 * S,
        boxD: 0.42 * S,
        rPedestal: 0.28 * S,
        stemLen,
        stemMidY: baseTopY + stemLen * 0.50,
        rStem: 0.036 * S,
        rProng: 0.030 * S,
        rBend,
        prongHalfGap: rBend,
        prongLen,
        shoulderY,
        prongMidY: shoulderY + rBend + prongLen * 0.52,
        prongTopY,
        rRingInner: 0.26 * S,
        rRingOuter: 0.35 * S,
        rMallet: 0.044 * S
    });

    const matFork = makeMat('mat_fork_steel', 'metal_hardware', {
        color: pal.fork, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, microKind: 'metal'
    });
    const matTrim = makeMat('mat_brass_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGrip = makeMat('mat_knurled_grip', 'metal_hardware', {
        color: pal.grip, roughness: 0.52, metalness: 0.42, microKind: 'knurled_grip'
    });
    const matWood = makeMat('mat_wood_box', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.04, microKind: 'wood'
    });
    const matRubber = makeMat('mat_rubber_pad', 'primary_surface', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_acoustic_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.concert_chrome;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fork_steel) matByName.mat_fork_steel.color.set(p.fork);
        if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.trim);
        if (matByName.mat_knurled_grip) matByName.mat_knurled_grip.color.set(p.grip);
        if (matByName.mat_wood_box) matByName.mat_wood_box.color.set(p.wood);
        if (matByName.mat_rubber_pad) matByName.mat_rubber_pad.color.set(p.rubber);
        if (matByName.mat_acoustic_glow) {
            matByName.mat_acoustic_glow.color.set(g);
            setDayEmissive(matByName.mat_acoustic_glow, g, 0.35);
            setNightEmissive(matByName.mat_acoustic_glow, g, 1.50);
        }
    });

    const freqHz = Math.round(440 * (0.54 / prongLength));
    const matPlaque = makeCanvasDecal('mat_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 7;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#F4F8FC';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(`A4 · ${freqHz} Hz`, 34, h * 0.42, w * 0.58);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('RESONANCE LAB STD', 34, h * 0.74, w * 0.56);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        for (let i = 0; i <= 28; i++) {
            const u = i / 28;
            const px = w * 0.65 + u * (w * 0.28);
            const py = h * 0.50 + Math.sin(u * Math.PI * 4) * (h * 0.22) * Math.sin(u * Math.PI);
            if (i === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.stroke();
    }, {
        width: 512, height: 160,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const baseColliders = [];
    let plaqueHost = null;

    if (hasResonatorBox) {
        const resBox = markNamedPart(makeMesh(
            'resonator_box',
            makeRoundedBox(L.boxW, L.baseH, L.boxD, 0.024 * S, 3, roleProfile.smoothness),
            matWood
        ));
        resBox.position.set(0, L.footH * 0.6 + L.baseH * 0.5, 0);
        animGroup.add(resBox);
        baseColliders.push(resBox);
        plaqueHost = resBox;

        const helmholtzPort = markNamedPart(makeMesh(
            'resonator_helmholtz_port',
            makeRecessedPanel(0.055 * S, L.baseH * 0.66, L.boxD * 0.68, 0.026 * S, 0.042 * S, 0.007 * S, { upAxis: '+x' }),
            matRubber
        ));
        helmholtzPort.position.set(L.boxW * 0.5 - 0.014 * S, resBox.position.y, 0);
        animGroup.add(helmholtzPort);

        const rearVent = makeMesh(
            'resonator_rear_vent',
            makeRecessedPanel(L.boxW * 0.56, L.baseH * 0.50, 0.036 * S, 0.024 * S, 0.022 * S, 0.006 * S),
            matRubber
        );
        rearVent.rotation.y = Math.PI;
        rearVent.position.set(0, resBox.position.y, -L.boxD * 0.5 + 0.010 * S);
        animGroup.add(rearVent);

        const topDeckTrim = makeMesh(
            'resonator_top_trim',
            makeRoundedBox(L.boxW * 0.88, 0.018 * S, L.boxD * 0.84, 0.006 * S, 2, 2.5),
            matTrim
        );
        topDeckTrim.position.set(0, L.baseTopY + 0.004 * S, 0);
        animGroup.add(topDeckTrim);

        const footGeo = makeRoundedBox(0.088 * S, L.footH, 0.088 * S, 0.010 * S, 2, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`resonator_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
                foot.position.set(sx * (L.boxW * 0.39), L.footH * 0.5, sz * (L.boxD * 0.36));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
        for (const sx of [-1, 1]) {
            for (const sy of [-1, 1]) {
                const rivet = makeMesh(`resonator_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matTrim);
                rivet.position.set(sx * (L.boxW * 0.43), resBox.position.y + sy * (L.baseH * 0.34), L.boxD * 0.5 + 0.002 * S);
                animGroup.add(rivet);
            }
        }
        rivetGeo.dispose();

        const malletX = -L.boxW * 0.32;
        const malletY = L.baseTopY + 0.046 * S;
        const clipGeo = makeRoundedBox(0.042 * S, 0.056 * S, 0.026 * S, 0.008 * S, 2, 2.4);
        for (const [idx, cz] of [-0.095 * S, 0.075 * S].entries()) {
            const clip = makeMesh(`mallet_cradle_clip_${idx + 1}`, clipGeo, matTrim);
            clip.position.set(malletX, L.baseTopY + 0.024 * S, cz);
            animGroup.add(clip);
        }
        clipGeo.dispose();

        const malletHandleGeo = makeLatheProfile([
            [0, -0.16 * S],
            [0.010 * S, -0.158 * S],
            [0.012 * S, -0.11 * S],
            [0.010 * S, 0.06 * S],
            [0.015 * S, 0.13 * S],
            [0, 0.135 * S]
        ], lodSeg(14, 10));
        const malletHandle = markNamedPart(makeMesh('striker_mallet_handle', malletHandleGeo, matWood));
        malletHandle.rotation.x = Math.PI * 0.5;
        malletHandle.position.set(malletX, malletY, -0.015 * S);
        animGroup.add(malletHandle);

        const malletHeadGeo = makeLatheProfile([
            [0, -L.rMallet],
            [L.rMallet * 0.65, -L.rMallet * 0.78],
            [L.rMallet, 0],
            [L.rMallet * 0.65, L.rMallet * 0.78],
            [0, L.rMallet]
        ], lodSeg(18, 12));
        const malletHead = markNamedPart(makeMesh('striker_mallet_head', malletHeadGeo, matRubber));
        malletHead.position.set(malletX, malletY, 0.125 * S);
        animGroup.add(malletHead);
    } else {
        const pedGeo = makeLatheProfile([
            [0, 0],
            [L.rPedestal, 0],
            [L.rPedestal, L.baseH * 0.42],
            [L.rPedestal * 0.88, L.baseH * 0.52],
            [L.rPedestal * 0.84, L.baseH * 0.92],
            [L.rPedestal * 0.76, L.baseH],
            [0, L.baseH]
        ], lodSeg(28, 18));
        const pedBase = markNamedPart(makeMesh('pedestal_base', pedGeo, matRubber));
        pedBase.position.set(0, L.footH * 0.6, 0);
        animGroup.add(pedBase);
        baseColliders.push(pedBase);
        plaqueHost = pedBase;

        const trimRingGeo = new THREE.TorusGeometry(L.rPedestal * 0.86, 0.014 * S, 8, lodSeg(28, 18));
        const trimRing = makeMesh('pedestal_trim_ring', trimRingGeo, matTrim);
        trimRing.rotation.x = Math.PI * 0.5;
        trimRing.position.set(0, L.footH * 0.6 + L.baseH * 0.48, 0);
        animGroup.add(trimRing);
        trimRingGeo.dispose();

        const padGeo = makeRoundedBox(0.068 * S, L.footH, 0.068 * S, 0.010 * S, 2, 2.5);
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
            const pad = makeMesh(`pedestal_foot_${i + 1}`, padGeo, matTrim);
            pad.position.set(Math.cos(ang) * L.rPedestal * 0.74, L.footH * 0.5, Math.sin(ang) * L.rPedestal * 0.74);
            animGroup.add(pad);
        }
        padGeo.dispose();

        const rearPort = makeMesh(
            'pedestal_rear_port',
            makeRecessedPanel(0.16 * S, 0.075 * S, 0.032 * S, 0.016 * S, 0.016 * S, 0.005 * S),
            matGrip
        );
        rearPort.rotation.y = Math.PI;
        rearPort.position.set(0, L.footH * 0.6 + L.baseH * 0.52, -L.rPedestal * 0.84);
        animGroup.add(rearPort);
    }

    const plaqueBezel = markNamedPart(makeMesh(
        'frequency_plaque_bezel',
        makeRoundedBox(0.32 * S, 0.105 * S, 0.038 * S, 0.010 * S, 2, 2.6),
        matTrim
    ));
    mountOnBounds(plaqueBezel, plaqueHost, '+z', 0.012 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('frequency_plaque_face', plaqueBezel, matPlaque, [0.275 * S, 0.078 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const ferruleGeo = makeLatheProfile([
        [0, -0.015 * S],
        [0.088 * S, -0.015 * S],
        [0.088 * S, 0.020 * S],
        [0.068 * S, 0.036 * S],
        [0.056 * S, 0.062 * S],
        [0, 0.064 * S]
    ], lodSeg(24, 16));
    const ferrule = markNamedPart(makeMesh('fork_mounting_ferrule', ferruleGeo, matTrim));
    ferrule.position.set(0, L.baseTopY, 0);
    animGroup.add(ferrule);

    const stemGeo = makeLatheProfile([
        [0, 0.02 * S],
        [L.rStem * 1.12, 0.02 * S],
        [L.rStem * 0.96, L.stemLen * 0.22],
        [L.rStem * 0.88, L.stemLen * 0.58],
        [L.rStem * 1.04, L.stemLen * 0.86],
        [L.rStem * 1.32, L.stemLen + 0.015 * S],
        [0, L.stemLen + 0.018 * S]
    ], lodSeg(22, 14));
    const forkStem = markNamedPart(makeMesh('fork_stem', stemGeo, matFork));
    forkStem.position.set(0, L.baseTopY, 0);
    animGroup.add(forkStem);

    const knurlGeo = makeLatheProfile([
        [0, L.stemLen * 0.24],
        [L.rStem * 1.16, L.stemLen * 0.24],
        [L.rStem * 1.18, L.stemLen * 0.62],
        [0, L.stemLen * 0.62]
    ], lodSeg(20, 14));
    const knurledCollar = markNamedPart(makeMesh('fork_knurled_collar', knurlGeo, matGrip));
    knurledCollar.position.set(0, L.baseTopY, 0);
    animGroup.add(knurledCollar);

    const stemRingGeo = new THREE.TorusGeometry(L.rStem * 1.14, 0.010 * S, 8, lodSeg(20, 14));
    const stemRing = makeMesh('fork_stem_ring', stemRingGeo, matTrim);
    stemRing.rotation.x = Math.PI * 0.5;
    stemRing.position.set(0, L.baseTopY + L.stemLen * 0.72, 0);
    animGroup.add(stemRing);
    stemRingGeo.dispose();

    const shoulderGusset = markNamedPart(makeMesh(
        'fork_shoulder_gusset',
        makeRoundedBox(0.115 * S, 0.068 * S, 0.072 * S, 0.020 * S, 3, 2.6),
        matFork
    ));
    shoulderGusset.position.set(0, L.shoulderY - 0.008 * S, 0);
    animGroup.add(shoulderGusset);

    const shoulderBadge = makeMesh(
        'fork_shoulder_badge',
        makeRoundedBox(0.056 * S, 0.040 * S, 0.018 * S, 0.006 * S, 2, 2.5),
        matTrim
    );
    shoulderBadge.position.set(0, L.shoulderY - 0.008 * S, 0.034 * S);
    animGroup.add(shoulderBadge);

    const uPoints = [
        [-L.prongHalfGap, L.prongTopY, 0],
        [-L.prongHalfGap, L.shoulderY + L.rBend + L.prongLen * 0.55, 0],
        [-L.prongHalfGap, L.shoulderY + L.rBend * 1.05, 0],
        [-L.prongHalfGap * 0.86, L.shoulderY + L.rBend * 0.48, 0],
        [-L.prongHalfGap * 0.48, L.shoulderY + L.rBend * 0.12, 0],
        [0, L.shoulderY, 0],
        [L.prongHalfGap * 0.48, L.shoulderY + L.rBend * 0.12, 0],
        [L.prongHalfGap * 0.86, L.shoulderY + L.rBend * 0.48, 0],
        [L.prongHalfGap, L.shoulderY + L.rBend * 1.05, 0],
        [L.prongHalfGap, L.shoulderY + L.rBend + L.prongLen * 0.55, 0],
        [L.prongHalfGap, L.prongTopY, 0]
    ];
    const uRadii = [
        L.rProng * 0.94, L.rProng, L.rProng * 1.04, L.rProng * 1.08, L.rProng * 1.12,
        L.rProng * 1.18,
        L.rProng * 1.12, L.rProng * 1.08, L.rProng * 1.04, L.rProng, L.rProng * 0.94
    ];
    const forkProngsGeo = makeTaperedTube(uPoints, uRadii, lodSeg(48, 32), lodSeg(14, 10), {
        profile: 'rect',
        squareness: 0.55,
        aspect: 0.84,
        capEnds: true,
        widthHint: [0, 0, 1]
    });
    const forkProngs = markNamedPart(makeMesh('fork_u_prongs', forkProngsGeo, matFork));
    animGroup.add(forkProngs);

    const capGeo = makeRoundedBox(L.rProng * 1.92, 0.024 * S, L.rProng * 1.72, 0.008 * S, 2, 2.5);
    const weightGeo = makeRoundedBox(L.rProng * 2.55, 0.072 * S, L.rProng * 2.35, 0.012 * S, 2, 2.5);
    const bandGeo = makeRoundedBox(L.rProng * 2.15, 0.020 * S, L.rProng * 1.95, 0.006 * S, 2, 2.5);
    const screwGeo = makeLatheProfile([
        [0, 0],
        [0.010 * S, 0],
        [0.010 * S, 0.026 * S],
        [0.022 * S, 0.028 * S],
        [0.022 * S, 0.048 * S],
        [0, 0.050 * S]
    ], lodSeg(12, 8));

    const weightY = L.shoulderY + L.rBend + L.prongLen * 0.66;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const cap = makeMesh(`prong_cap_${tag}`, capGeo, matTrim);
        cap.position.set(sx * L.prongHalfGap, L.prongTopY + 0.004 * S, 0);
        animGroup.add(cap);

        const weight = markNamedPart(makeMesh(`tuning_weight_${tag}`, weightGeo, matTrim));
        weight.position.set(sx * L.prongHalfGap, weightY, 0);
        animGroup.add(weight);

        const band = makeMesh(`weight_band_${tag}`, bandGeo, matGrip);
        band.position.set(sx * L.prongHalfGap, weightY - 0.042 * S, 0);
        animGroup.add(band);

        const screw = makeMesh(`weight_screw_${tag}`, screwGeo, matGrip);
        screw.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        screw.position.set(sx * (L.prongHalfGap + L.rProng * 1.12), weightY, 0);
        animGroup.add(screw);
    }
    capGeo.dispose();
    weightGeo.dispose();
    bandGeo.dispose();
    screwGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.prongMidY, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 1.2 }
    }));
    const coreGem = makeMesh(
        'core_harmonic_node',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.048 * S, 0))),
        matGlow,
        false
    );
    coreGem.userData.allowFloat = true;
    corePivot.add(coreGem);

    if (hasAcousticRings) {
        const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.prongMidY, 0], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring1Geo = new THREE.TorusGeometry(L.rRingInner, 0.011 * S, 8, lodSeg(28, 18));
        const ring1Mesh = makeMesh('acoustic_wave_ring_1', ring1Geo, matGlow, false);
        ring1Mesh.rotation.set(0.38, 0, 0.24);
        ring1Mesh.userData.allowFloat = true;
        ring1Pivot.add(ring1Mesh);
        ring1Geo.dispose();

        const beadGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
        for (const [idx, sx] of [-1, 1].entries()) {
            const bead = makeMesh(`acoustic_phase_bead_${idx + 1}`, beadGeo, matTrim, false);
            bead.position.set(sx * L.rRingInner, 0, 0);
            bead.userData.allowFloat = true;
            ring1Mesh.add(bead);
        }
        beadGeo.dispose();

        const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.prongMidY + 0.055 * S, 0], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: -12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring2Geo = new THREE.TorusGeometry(L.rRingOuter, 0.009 * S, 8, lodSeg(30, 20));
        const ring2Mesh = makeMesh('acoustic_wave_ring_2', ring2Geo, matTrim, false);
        ring2Mesh.rotation.set(-0.34, 0, -0.28);
        ring2Mesh.userData.allowFloat = true;
        ring2Pivot.add(ring2Mesh);
        ring2Geo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.prongTopY + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('grip', animGroup, [0, L.stemMidY, 0], [0, 0, 0], { provides: 'tool' });

    addAutoCollider(baseColliders, { name: 'col_fork_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([forkStem, forkProngs], { name: 'col_fork_tines', type: 'box', parentNode: animGroup, layer: 'prop' });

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