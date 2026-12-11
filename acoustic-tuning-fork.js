// Asset: acoustic_tuning_fork | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Acoustic lab tuning fork mounted on a Helmholtz spruce resonance box with striker mallet & harmonic wave rings.
// Knobs: colorway, accentColor, tineLength, hasMallet, hasWaveRings, nightMode, scale

export const meta = {
    id: 'acoustic_tuning_fork',
    name: 'Acoustic Tuning Fork',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'acoustic_instrument', 'science_demo'],
    sceneTags: ['science', 'physics', 'acoustics', 'tuning_fork', 'lab', 'education', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'lab_steel', options: ['lab_steel', 'vintage_brass', 'cobalt_anodized'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tineLength: { type: 'number', group: 'proportion', default: 0.54, min: 0.42, max: 0.68, step: 0.04 },
        hasMallet: { type: 'boolean', group: 'structure', default: true },
        hasWaveRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'A440 Lab Standard', values: { colorway: 'lab_steel', accentColor: '', tineLength: 0.54, hasMallet: true, hasWaveRings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact High-Pitch C5', values: { colorway: 'cobalt_anodized', accentColor: '', tineLength: 0.42, hasMallet: false, hasWaveRings: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Concert Bass Fork', values: { colorway: 'vintage_brass', accentColor: '', tineLength: 0.68, hasMallet: true, hasWaveRings: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Harmonic Telemetry', values: { colorway: 'cobalt_anodized', accentColor: '#00E5FF', tineLength: 0.58, hasMallet: false, hasWaveRings: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Classic Orchestra Brass', values: { colorway: 'vintage_brass', accentColor: '#FF9E2C', tineLength: 0.50, hasMallet: true, hasWaveRings: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['helmholtz_resonator_sphere', 'laboratory_oscilloscope', 'brass_metronome_pendulum', 'prism_optics_bench'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['lab_steel', 'vintage_brass', 'cobalt_anodized'], 'lab_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tineLength = clamp(options.tineLength, 0.42, 0.68, 0.54);
    const hasMallet = options.hasMallet !== undefined ? Boolean(options.hasMallet) : true;
    const hasWaveRings = options.hasWaveRings !== undefined ? Boolean(options.hasWaveRings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, tineLength, hasMallet, hasWaveRings, nightMode, scale: S });

    const PALETTES = {
        lab_steel: { fork: '#C4D0DC', brass: '#D4A24C', wood: '#9C6B3F', plinth: '#2A303A', rubber: '#333942', felt: '#1E242D', glow: '#00E5FF' },
        vintage_brass: { fork: '#DDB05C', brass: '#B68436', wood: '#7D4F2A', plinth: '#2B2420', rubber: '#3D2F28', felt: '#231A16', glow: '#FF9E2C' },
        cobalt_anodized: { fork: '#4B82D8', brass: '#C8D2DE', wood: '#8B6544', plinth: '#222834', rubber: '#2B323E', felt: '#181E28', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.lab_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({ id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway });
    const freqHz = Math.round(440 * (0.54 / tineLength));
    const noteLabel = tineLength <= 0.45 ? 'C5' : (tineLength >= 0.63 ? 'F4' : 'A4');

    const footH = 0.032 * S;
    const plinthH = 0.11 * S;
    const boxW = 0.66 * S;
    const boxH = 0.25 * S;
    const boxD = 0.46 * S;
    const plinthY = footH + plinthH * 0.5 - 0.008 * S;
    const plinthTopY = plinthY + plinthH * 0.5;
    const boxY = plinthTopY + boxH * 0.5 - 0.010 * S;
    const boxTopY = boxY + boxH * 0.5;
    const bossTopY = boxTopY + 0.068 * S;
    const stemH = 0.145 * S;
    const shoulderY = bossTopY + stemH;
    const tineLen = tineLength * S;
    const tineSpanHalf = 0.125 * S;
    const tineTopY = shoulderY + 0.11 * S + tineLen;
    const tineMidY = shoulderY + 0.11 * S + tineLen * 0.52;

    const L = strictLayout({
        S,
        footH,
        plinthW: 0.80 * S,
        plinthH,
        plinthD: 0.58 * S,
        plinthY,
        plinthTopY,
        boxW,
        boxH,
        boxD,
        boxY,
        boxTopY,
        bossTopY,
        stemH,
        shoulderY,
        tineLen,
        tineSpanHalf,
        tineTopY,
        tineMidY,
        rStem: 0.032 * S,
        rTine: 0.026 * S,
        rMalletHead: 0.062 * S
    });

    const matFork = makeMat('mat_fork_metal', 'metal_hardware', { color: pal.fork, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matBrass = makeMat('mat_fork_brass', 'secondary_trim', { color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matWood = makeMat('mat_fork_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood' });
    const matPlinth = makeMat('mat_fork_plinth', 'primary_surface', { color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber' });
    const matRubber = makeMat('mat_fork_rubber', 'cloth_accent', { color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matFelt = makeMat('mat_fork_felt', 'stone_mineral', { color: pal.felt, roughness: 0.90, metalness: 0.01, microKind: 'cloth_fold' });
    const matGlow = makeMat('mat_fork_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.lab_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fork_metal) matByName.mat_fork_metal.color.set(p.fork);
        if (matByName.mat_fork_brass) matByName.mat_fork_brass.color.set(p.brass);
        if (matByName.mat_fork_wood) matByName.mat_fork_wood.color.set(p.wood);
        if (matByName.mat_fork_plinth) matByName.mat_fork_plinth.color.set(p.plinth);
        if (matByName.mat_fork_rubber) matByName.mat_fork_rubber.color.set(p.rubber);
        if (matByName.mat_fork_felt) matByName.mat_fork_felt.color.set(p.felt);
        if (matByName.mat_fork_glow) {
            matByName.mat_fork_glow.color.set(g);
            setDayEmissive(matByName.mat_fork_glow, g, 0.35);
            setNightEmissive(matByName.mat_fork_glow, g, 1.45);
        }
    });

    const plinthBase = markNamedPart(makeMesh('fork_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.026 * S, 3, roleProfile.smoothness), matPlinth));
    plinthBase.position.set(0, L.plinthY, 0);
    animGroup.add(plinthBase);

    const footGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.056 * S, L.footH * 0.45], [0.048 * S, L.footH], [0, L.footH]
    ], 14);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
            foot.position.set(sx * (L.plinthW * 0.40), 0, sz * (L.plinthD * 0.38));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plaqueHousing = markNamedPart(makeMesh('fork_plaque_bezel', makeRoundedBox(0.36 * S, 0.076 * S, 0.036 * S, 0.010 * S, 2, 2.55), matBrass));
    mountOnBounds(plaqueHousing, plinthBase, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_fork_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121821';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(`${noteLabel} · ${freqHz} Hz`, w * 0.5, h * 0.44, w - 56);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('ACOUSTIC STANDARD', w * 0.5, h * 0.78, w - 64);
    }, {
        width: 512, height: 144, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('fork_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.056 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

    const resBox = markNamedPart(makeMesh('resonance_box', makeRoundedBox(L.boxW, L.boxH, L.boxD, 0.024 * S, 3, 2.45), matWood));
    resBox.position.set(0, L.boxY, 0);
    animGroup.add(resBox);

    const soundPort = markNamedPart(makeMesh('sound_port_cavity', makeRecessedPanel(L.boxW * 0.68, L.boxH * 0.62, 0.052 * S, 0.032 * S, 0.038 * S, 0.007 * S, { upAxis: '+z' }), matFelt));
    soundPort.position.set(0, L.boxY, L.boxD * 0.5 - 0.012 * S);
    animGroup.add(soundPort);

    const portTrim = makeMesh('sound_port_trim', makeRecessedPanel(L.boxW * 0.72, L.boxH * 0.68, 0.022 * S, 0.022 * S, 0.014 * S, 0.005 * S, { upAxis: '+z' }), matBrass);
    portTrim.position.set(0, L.boxY, L.boxD * 0.5 + 0.004 * S);
    animGroup.add(portTrim);

    const rearBay = makeMesh('rear_inspection_bay', makeRecessedPanel(L.boxW * 0.56, L.boxH * 0.54, 0.044 * S, 0.028 * S, 0.030 * S, 0.006 * S, { upAxis: '+z' }), matPlinth);
    rearBay.rotation.y = Math.PI;
    rearBay.position.set(0, L.boxY, -L.boxD * 0.5 + 0.010 * S);
    animGroup.add(rearBay);

    const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.boxH * 0.86, 0.056 * S, 0.010 * S, 2, 2.5));
    const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const guard = makeMesh(`box_corner_guard_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matBrass);
            guard.position.set(sx * (L.boxW * 0.5 - 0.014 * S), L.boxY, sz * (L.boxD * 0.5 - 0.014 * S));
            animGroup.add(guard);

            const rivet = makeMesh(`box_top_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            rivet.position.set(sx * (L.boxW * 0.42), L.boxTopY + 0.003 * S, sz * (L.boxD * 0.40));
            animGroup.add(rivet);
        }
    }
    cornerGeo.dispose();
    rivetGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.105 * S, 0], [0.105 * S, 0.016 * S], [0.088 * S, 0.026 * S],
        [0.068 * S, 0.034 * S], [0.068 * S, 0.060 * S], [0.052 * S, 0.068 * S], [0, 0.068 * S]
    ], 20);
    const mountFlange = markNamedPart(makeMesh('fork_mount_flange', flangeGeo, matBrass));
    mountFlange.position.set(0, L.boxTopY - 0.008 * S, 0);
    animGroup.add(mountFlange);

    const grommetGeo = makeLatheProfile([
        [0, 0], [0.076 * S, 0], [0.078 * S, 0.014 * S], [0.066 * S, 0.024 * S], [0, 0.024 * S]
    ], 18);
    const mountGrommet = makeMesh('fork_mount_grommet', grommetGeo, matRubber);
    mountGrommet.position.set(0, L.boxTopY + 0.026 * S, 0);
    animGroup.add(mountGrommet);

    const lockNut = makeMesh('fork_mount_locknut', bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.060 * S, 0.060 * S, 0.026 * S, 6))), matFork);
    lockNut.position.set(0, L.bossTopY - 0.012 * S, 0);
    animGroup.add(lockNut);

    const forkPivot = markNamedPart(mountPivotAtLocal('fork_pivot', animGroup, [0, L.bossTopY, 0], {
        role: 'acoustic_resonator', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-4, 4] }
    }));

    const stemGeo = makeLatheProfile([
        [0, -0.018 * S], [L.rStem * 1.12, -0.018 * S], [L.rStem * 1.18, 0.016 * S],
        [L.rStem * 0.92, 0.032 * S], [L.rStem * 0.88, L.stemH - 0.024 * S],
        [L.rStem * 1.25, L.stemH + 0.014 * S], [0, L.stemH + 0.022 * S]
    ], 18);
    const forkStem = markNamedPart(makeMesh('fork_stem', stemGeo, matFork));
    forkPivot.add(forkStem);

    const stemCollar = makeMesh('fork_stem_collar', makeLatheProfile([
        [0, 0], [L.rStem * 1.38, 0], [L.rStem * 1.44, 0.016 * S], [L.rStem * 1.32, 0.030 * S], [0, 0.030 * S]
    ], 16), matBrass);
    stemCollar.position.set(0, L.stemH * 0.44, 0);
    forkPivot.add(stemCollar);

    const uBaseY = L.stemH + 0.010 * S;
    const uCurveTopY = L.stemH + 0.115 * S;
    const uTipY = uCurveTopY + L.tineLen;
    const uPoints = [
        [-L.tineSpanHalf, uTipY, 0],
        [-L.tineSpanHalf, uCurveTopY + L.tineLen * 0.50, 0],
        [-L.tineSpanHalf, uCurveTopY, 0],
        [-L.tineSpanHalf * 0.84, uBaseY + 0.032 * S, 0],
        [-L.tineSpanHalf * 0.44, uBaseY + 0.004 * S, 0],
        [0, uBaseY, 0],
        [L.tineSpanHalf * 0.44, uBaseY + 0.004 * S, 0],
        [L.tineSpanHalf * 0.84, uBaseY + 0.032 * S, 0],
        [L.tineSpanHalf, uCurveTopY, 0],
        [L.tineSpanHalf, uCurveTopY + L.tineLen * 0.50, 0],
        [L.tineSpanHalf, uTipY, 0]
    ];
    const uRadii = [
        L.rTine * 0.96, L.rTine, L.rTine * 1.04, L.rTine * 1.12, L.rTine * 1.18,
        L.rTine * 1.24,
        L.rTine * 1.18, L.rTine * 1.12, L.rTine * 1.04, L.rTine, L.rTine * 0.96
    ];
    const forkBodyGeo = makeTaperedTube(uPoints, uRadii, 42, 12, {
        profile: 'rect', aspect: 1.22, squareness: 0.72, widthHint: [0, 0, 1], capEnds: true
    });
    const forkBody = markNamedPart(makeMesh('fork_u_body', forkBodyGeo, matFork));
    forkPivot.add(forkBody);

    const capGeo = makeRoundedBox(L.rTine * 1.92, 0.026 * S, L.rTine * 2.38, 0.008 * S, 2, 2.5);
    const clampGeo = makeRoundedBox(L.rTine * 2.55, 0.052 * S, L.rTine * 2.85, 0.010 * S, 2, 2.45);
    const knobGeo = makeLatheProfile([
        [0, 0], [0.014 * S, 0], [0.014 * S, 0.022 * S], [0.024 * S, 0.026 * S], [0.024 * S, 0.042 * S], [0, 0.042 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        const side = sx > 0 ? 'l' : 'r';
        const cap = makeMesh(`fork_tine_cap_${side}`, capGeo, matBrass);
        cap.position.set(sx * L.tineSpanHalf, uTipY + 0.004 * S, 0);
        forkPivot.add(cap);

        const clampY = uCurveTopY + L.tineLen * 0.24;
        const collar = makeMesh(`fork_tuning_clamp_${side}`, clampGeo, matBrass);
        collar.position.set(sx * L.tineSpanHalf, clampY, 0);
        forkPivot.add(collar);

        const knob = makeMesh(`fork_tuning_knob_${side}`, knobGeo, matFork);
        knob.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        knob.position.set(sx * (L.tineSpanHalf + L.rTine * 1.18), clampY, 0);
        forkPivot.add(knob);
    }
    capGeo.dispose();
    clampGeo.dispose();
    knobGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.tineMidY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 1.1 }
    }));
    const coreGem = makeMesh('acoustic_standing_node', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0))), matGlow, false);
    coreGem.userData.allowFloat = true;
    corePivot.add(coreGem);

    if (hasWaveRings) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.tineMidY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const rInner = L.tineSpanHalf + 0.095 * S;
        const rOuter = L.tineSpanHalf + 0.165 * S;
        const ringInnerGeo = new THREE.TorusGeometry(rInner, 0.011 * S, 8, 28);
        const ringInner = makeMesh('acoustic_wave_ring_inner', ringInnerGeo, matGlow, false);
        ringInner.rotation.set(0.32, 0, 0.18);
        ringInner.userData.allowFloat = true;
        ringPivot.add(ringInner);
        ringInnerGeo.dispose();

        const ringOuterGeo = new THREE.TorusGeometry(rOuter, 0.0085 * S, 8, 32);
        const ringOuter = makeMesh('acoustic_wave_ring_outer', ringOuterGeo, matGlow, false);
        ringOuter.rotation.set(-0.28, 0.4, -0.22);
        ringOuter.userData.allowFloat = true;
        ringPivot.add(ringOuter);
        ringOuterGeo.dispose();

        const pipGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
        for (const sx of [-1, 1]) {
            const pip = makeMesh(`acoustic_wave_pip_${sx > 0 ? 'l' : 'r'}`, pipGeo, matGlow, false);
            pip.position.set(sx * rOuter, 0.02 * S, 0);
            pip.userData.allowFloat = true;
            ringPivot.add(pip);
        }
        pipGeo.dispose();
    }

    if (hasMallet) {
        const malletX = L.boxW * 0.5 + 0.068 * S;
        const malletY = L.boxY + 0.018 * S;
        const hookGeo = makeRoundedBox(0.044 * S, 0.022 * S, 0.032 * S, 0.006 * S, 2, 2.4);
        for (const sz of [-1, 1]) {
            const zPos = sz * 0.115 * S;
            makeStrutBetween(
                `mallet_cradle_strut_${sz > 0 ? 'f' : 'b'}`,
                [L.boxW * 0.5 - 0.018 * S, malletY - 0.026 * S, zPos],
                [malletX, malletY - 0.016 * S, zPos],
                [0.012 * S, 0.010 * S],
                matBrass,
                { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
            );
            const hook = makeMesh(`mallet_cradle_hook_${sz > 0 ? 'f' : 'b'}`, hookGeo, matBrass);
            hook.position.set(malletX, malletY - 0.022 * S, zPos);
            animGroup.add(hook);
        }
        hookGeo.dispose();

        const malletGroup = markNamedPart(mountPivotAtLocal('mallet_rest_pivot', animGroup, [malletX, malletY, 0], {
            role: 'striker_tool', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-25, 25] }
        }));
        const handleLen = 0.38 * S;
        const handleGeo = makeLatheProfile([
            [0, -handleLen * 0.5], [0.018 * S, -handleLen * 0.5], [0.021 * S, -handleLen * 0.40],
            [0.015 * S, 0], [0.013 * S, handleLen * 0.46], [0, handleLen * 0.46]
        ], 14);
        const malletHandle = makeMesh('striker_mallet_handle', handleGeo, matWood);
        malletHandle.rotation.x = Math.PI * 0.5;
        malletGroup.add(malletHandle);

        const ferrule = makeMesh('striker_mallet_ferrule', makeLatheProfile([
            [0, 0], [0.019 * S, 0], [0.020 * S, 0.028 * S], [0, 0.028 * S]
        ], 12), matBrass);
        ferrule.rotation.x = Math.PI * 0.5;
        ferrule.position.set(0, 0, handleLen * 0.42);
        malletGroup.add(ferrule);

        const malletHead = makeMesh('striker_mallet_head', makeLatheProfile([
            [0, -L.rMalletHead], [L.rMalletHead * 0.65, -L.rMalletHead * 0.78],
            [L.rMalletHead, -L.rMalletHead * 0.22], [L.rMalletHead, L.rMalletHead * 0.22],
            [L.rMalletHead * 0.65, L.rMalletHead * 0.78], [0, L.rMalletHead]
        ], 16), matRubber);
        malletHead.rotation.x = Math.PI * 0.5;
        malletHead.position.set(0, 0, handleLen * 0.46 + L.rMalletHead * 0.78);
        malletGroup.add(malletHead);

        const pommel = makeMesh('striker_mallet_pommel', new THREE.SphereGeometry(0.022 * S, 10, 8), matBrass);
        pommel.position.set(0, 0, -handleLen * 0.5);
        malletGroup.add(pommel);
    }

    addSocket('label_anchor', animGroup, [0, L.tineTopY + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('vfx_origin', animGroup, [0, L.tineMidY, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });

    addAutoCollider([plinthBase, resBox], { name: 'col_resonance_box', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([forkStem, forkBody], { name: 'col_tuning_fork_tines', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}