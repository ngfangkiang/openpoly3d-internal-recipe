// Asset: glass_prism | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Optical Glass Prism & Dispersion Showcase with rotary goniometer stage, collimated emitter, and refracted spectrum fan.
export const meta = {
    id: 'glass_prism',
    name: 'Optical Glass Prism',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'optical_dispersion', 'science_demo'],
    sceneTags: ['science', 'optics', 'prism', 'glass', 'spectrum', 'education', 'lab', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_lab', options: ['clinical_lab', 'vintage_brass', 'obsidian_optics'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        prismHeight: { type: 'number', group: 'proportion', default: 0.62, min: 0.48, max: 0.78, step: 0.06 },
        spectrumBands: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        hasEmitterRig: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Clinical Optics Bench', values: { colorway: 'clinical_lab', accentColor: '', prismHeight: 0.62, spectrumBands: 5, hasEmitterRig: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Desk Prism Solo', values: { colorway: 'clinical_lab', accentColor: '', prismHeight: 0.48, spectrumBands: 3, hasEmitterRig: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Brass Spectrometer', values: { colorway: 'vintage_brass', accentColor: '', prismHeight: 0.78, spectrumBands: 7, hasEmitterRig: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Darkroom Dispersion Lab', values: { colorway: 'obsidian_optics', accentColor: '#00E5FF', prismHeight: 0.62, spectrumBands: 6, hasEmitterRig: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Curator Brass Prism', values: { colorway: 'vintage_brass', accentColor: '#FF9E2C', prismHeight: 0.68, spectrumBands: 5, hasEmitterRig: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['optical_microscope', 'newton_cradle', 'dna_helix_model', 'armillary_sphere'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_lab', 'vintage_brass', 'obsidian_optics'], 'clinical_lab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const prismHeight = clamp(options.prismHeight, 0.48, 0.78, 0.62);
    const spectrumBands = clampInt(options.spectrumBands, 3, 7, 5);
    const hasEmitterRig = options.hasEmitterRig !== undefined ? Boolean(options.hasEmitterRig) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, prismHeight, spectrumBands, hasEmitterRig, nightMode, scale: S });

    const PALETTES = {
        clinical_lab: { primary: '#E8EEF4', metal: '#B8C4D0', plinth: '#2A313D', glass: '#D4F1FF', glow: '#00E5FF' },
        vintage_brass: { primary: '#5A3A22', metal: '#D4A24C', plinth: '#26201C', glass: '#E2F6FF', glow: '#FF9E2C' },
        obsidian_optics: { primary: '#323A46', metal: '#8C9BA8', plinth: '#1E222A', glass: '#C6EBFF', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_lab;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: (hasEmitterRig ? 1.18 : 0.76) * S,
        plinthH: 0.14 * S,
        plinthD: 0.66 * S,
        trackH: 0.026 * S,
        stageBaseH: 0.075 * S,
        platterH: 0.042 * S,
        rStageBase: 0.24 * S,
        rPlatter: 0.215 * S,
        rPrism: 0.185 * S,
        prismH: prismHeight * S,
        emitterX: 0.45 * S,
        sensorX: 0.46 * S,
        rRing: 0.275 * S,
        spectrumBands,
        hasEmitterRig
    });

    const stageBaseY = L.plinthH + 0.008 * S;
    const platterBaseY = stageBaseY + L.stageBaseH - 0.008 * S;
    const prismBaseY = platterBaseY + L.platterH - 0.006 * S;
    const prismCenterY = prismBaseY + L.prismH * 0.5;
    const beamY = prismBaseY + L.prismH * 0.48;

    const matPrimary = makeMat('mat_optics_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.36, metalness: 0.08, hdrClearcoat: 0.55
    });
    const matMetal = makeMat('mat_optics_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_optics_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_prism_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.46, depthWrite: false, transparentLayer: 'outer',
        hdrClearcoat: 1.0, hdrClearcoatRoughness: 0.04
    });
    const matCore = makeMat('mat_prism_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matWhiteBeam = makeMat('mat_beam_white', 'emissive_core', {
        color: '#FFFDF5', roughness: 0.12, metalness: 0.05,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.45, nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.55
    });

    const SPECTRUM_HEX = ['#FF3B4E', '#FF8C24', '#FFD43B', '#3FD668', '#00E5FF', '#3B7BFF', '#A855F7'];
    const spectrumMats = [];
    for (let i = 0; i < L.spectrumBands; i++) {
        const idx = L.spectrumBands === 1 ? 3 : Math.round((i / (L.spectrumBands - 1)) * (SPECTRUM_HEX.length - 1));
        const hex = SPECTRUM_HEX[idx];
        spectrumMats.push(makeMat(`mat_spectrum_band_${i}`, 'emissive_core', {
            color: hex, roughness: 0.12, metalness: 0.06,
            emissive: hex, emissiveIntensity: nightMode ? 1.50 : 0.42,
            dayEmissive: hex, dayEmissiveIntensity: 0.42, nightEmissive: hex, nightEmissiveIntensity: 1.50
        }));
    }

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_lab;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_optics_primary) matByName.mat_optics_primary.color.set(p.primary);
        if (matByName.mat_optics_metal) matByName.mat_optics_metal.color.set(p.metal);
        if (matByName.mat_optics_plinth) matByName.mat_optics_plinth.color.set(p.plinth);
        if (matByName.mat_prism_glass) matByName.mat_prism_glass.color.set(p.glass);
        if (matByName.mat_prism_core) {
            matByName.mat_prism_core.color.set(g);
            setDayEmissive(matByName.mat_prism_core, g, 0.38);
            setNightEmissive(matByName.mat_prism_core, g, 1.45);
        }
    });

    // 1. Optical Bench Plinth, Leveling Feet, Top Rail Bay & Rear Detail
    const plinth = markNamedPart(makeMesh('optics_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.030 * S, 3, roleProfile.smoothness), matPlinth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const footGeo = makeRoundedBox(0.10 * S, 0.028 * S, 0.10 * S, 0.010 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * (L.plinthW * 0.41), 0.014 * S, sz * (L.plinthD * 0.38));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const trackRecess = markNamedPart(makeMesh(
        'optics_track_bay',
        makeRecessedPanel(L.plinthW * 0.88, L.trackH, L.plinthD * 0.72, 0.032 * S, 0.014 * S, 0.005 * S, { upAxis: '+y' }),
        matPrimary
    ));
    trackRecess.position.set(0, L.plinthH + 0.007 * S, 0);
    animGroup.add(trackRecess);

    const railGeo = makeRoundedBox(L.plinthW * 0.78, 0.018 * S, 0.024 * S, 0.005 * S, 2, 2.4);
    for (const sz of [-1, 1]) {
        const rail = makeMesh(`optics_rail_${sz > 0 ? 'front' : 'rear'}`, railGeo, matMetal);
        rail.position.set(0, L.plinthH + 0.012 * S, sz * (L.plinthD * 0.24));
        animGroup.add(rail);
    }
    railGeo.dispose();

    const plaqueBezel = markNamedPart(makeMesh('optics_plaque_bezel', makeRoundedBox(0.40 * S, 0.092 * S, 0.040 * S, 0.012 * S, 2, 2.55), matMetal));
    mountOnBounds(plaqueBezel, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_optics_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#101620';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#F0F6FC';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('OPTICAL PRISM  n=1.52', 28, 62, w - 56);
        const barX = 28;
        const barW = w - 56;
        const grad = ctx2d.createLinearGradient(barX, 0, barX + barW, 0);
        grad.addColorStop(0, '#A855F7');
        grad.addColorStop(0.25, '#00E5FF');
        grad.addColorStop(0.5, '#3FD668');
        grad.addColorStop(0.75, '#FFD43B');
        grad.addColorStop(1, '#FF3B4E');
        ctx2d.fillStyle = grad;
        ctx2d.fillRect(barX, 88, barW, 24);
        ctx2d.fillStyle = '#9FB0C4';
        ctx2d.font = 'bold 20px monospace';
        ctx2d.fillText('400nm', barX, 138, 120);
        ctx2d.fillText('550nm', w * 0.43, 138, 120);
        ctx2d.fillText('700nm', w - 102, 138, 84);
    }, { width: 512, height: 160, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true });
    mountSurfaceDecal('optics_plaque_face', plaqueBezel, matPlaque, [0.35 * S, 0.068 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

    const rearVent = markNamedPart(makeMesh(
        'optics_rear_vent',
        makeRecessedPanel(L.plinthW * 0.48, 0.072 * S, 0.028 * S, 0.016 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' }),
        matPrimary
    ));
    rearVent.position.set(0, L.plinthH * 0.5, -L.plinthD * 0.5 - 0.006 * S);
    animGroup.add(rearVent);

    const knobGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.024 * S, 0.016 * S], [0.018 * S, 0.026 * S], [0, 0.026 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        const rearKnob = makeMesh(`optics_rear_terminal_${sx > 0 ? 'l' : 'r'}`, knobGeo, matMetal);
        rearKnob.rotation.x = -Math.PI * 0.5;
        rearKnob.position.set(sx * (L.plinthW * 0.34), L.plinthH * 0.5, -L.plinthD * 0.5 + 0.006 * S);
        animGroup.add(rearKnob);
    }
    knobGeo.dispose();

    // 2. Central Goniometer Rotary Stage & Degree Dial
    const stageBaseGeo = makeLatheProfile([
        [0, 0], [L.rStageBase * 1.06, 0], [L.rStageBase * 1.06, 0.020 * S],
        [L.rStageBase, 0.044 * S], [L.rStageBase * 0.96, L.stageBaseH], [0, L.stageBaseH]
    ], 24);
    const stageBase = markNamedPart(makeMesh('goniometer_base', stageBaseGeo, matPrimary));
    stageBase.position.set(0, stageBaseY, 0);
    animGroup.add(stageBase);

    const matDial = makeCanvasDecal('mat_goniometer_dial_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#1B222C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 4;
        for (let deg = 0; deg < 360; deg += 15) {
            const rad = (deg * Math.PI) / 180;
            const rOut = w * 0.47;
            const rIn = deg % 45 === 0 ? w * 0.38 : w * 0.42;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(rad) * rIn, cy + Math.sin(rad) * rIn);
            ctx2d.lineTo(cx + Math.cos(rad) * rOut, cy + Math.sin(rad) * rOut);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.35, 0, Math.PI * 2);
        ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.15, nightEmissive: glowHex, nightEmissiveIntensity: 0.90, nightUseAccent: true });
    const dialDiam = L.rStageBase * 1.76;
    mountSurfaceDecal('goniometer_dial_face', stageBase, matDial, [dialDiam, dialDiam], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 3. Rotating Prism Core Pivot (Platter, Clamps, Glass Prism & Inner Caustic Core)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, platterBaseY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const platterGeo = makeLatheProfile([
        [0, 0], [L.rPlatter, 0], [L.rPlatter, L.platterH * 0.70],
        [L.rPlatter * 0.90, L.platterH], [0, L.platterH]
    ], 24);
    const platter = markNamedPart(makeMesh('goniometer_platter', platterGeo, matMetal));
    corePivot.add(platter);

    const triPts = [
        [0, L.rPrism],
        [-L.rPrism * 0.866, -L.rPrism * 0.5],
        [L.rPrism * 0.866, -L.rPrism * 0.5]
    ];
    const prismGeo = makeBeveledExtrude(triPts, L.prismH, 0.015 * S, {
        axis: 'y', cornerRadius: 0.022 * S, cornerSegments: 3, bevelSegments: 3, smoothBevel: true, bevelHighlight: 0.14
    });
    const prismMesh = markNamedPart(makeMesh('prism_glass_body', prismGeo, matGlass, false));
    prismMesh.position.set(0, L.platterH - 0.006 * S + L.prismH * 0.5, 0);
    corePivot.add(prismMesh);

    const innerTriPts = triPts.map(([u, v]) => [u * 0.44, v * 0.44]);
    const innerGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(innerTriPts, L.prismH * 0.72, 0.008 * S, {
        axis: 'y', cornerRadius: 0.010 * S, cornerSegments: 2, bevelSegments: 2
    })));
    const innerCore = markNamedPart(makeMesh('prism_inner_caustic', innerGeo, matCore, false));
    innerCore.position.set(0, L.platterH - 0.006 * S + L.prismH * 0.5, 0);
    corePivot.add(innerCore);

    const apexCapPts = triPts.map(([u, v]) => [u * 0.86, v * 0.86]);
    const apexCapGeo = makeBeveledExtrude(apexCapPts, 0.024 * S, 0.006 * S, {
        axis: 'y', cornerRadius: 0.016 * S, cornerSegments: 2, bevelSegments: 2
    });
    const apexCap = markNamedPart(makeMesh('prism_apex_cap', apexCapGeo, matMetal));
    apexCap.position.set(0, L.platterH - 0.006 * S + L.prismH + 0.004 * S, 0);
    corePivot.add(apexCap);

    const clampGeo = makeRoundedBox(0.044 * S, 0.056 * S, 0.044 * S, 0.010 * S, 2, 2.5);
    for (let i = 0; i < 3; i++) {
        const ang = (Math.PI * 0.5) + (i * Math.PI * 2) / 3;
        const clampMesh = makeMesh(`prism_cradle_clamp_${i}`, clampGeo, matPrimary);
        clampMesh.position.set(Math.cos(ang) * (L.rPrism * 0.90), L.platterH + 0.016 * S, Math.sin(ang) * (L.rPrism * 0.90));
        clampMesh.rotation.y = -ang;
        corePivot.add(clampMesh);
    }
    clampGeo.dispose();

    // 4. Orbital Calibrated Goniometer Ring
    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, prismCenterY + L.prismH * 0.14, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.65 }
    }));
    const ringGeo = new THREE.TorusGeometry(L.rRing, 0.014 * S, 8, 32);
    const ringMesh = markNamedPart(makeMesh('optics_orbit_ring', ringGeo, matMetal));
    ringMesh.rotation.set(0.38, 0, -0.22);
    ringPivot.add(ringMesh);
    ringGeo.dispose();

    const beadGeo = new THREE.SphereGeometry(0.024 * S, 10, 8);
    for (const side of [-1, 1]) {
        const bead = makeMesh(`optics_orbit_marker_${side > 0 ? 'l' : 'r'}`, beadGeo, matCore, false);
        const bx = side * L.rRing;
        bead.position.set(bx * Math.cos(-0.22), bx * Math.sin(-0.22), 0);
        bead.userData.allowFloat = true;
        ringPivot.add(bead);
    }
    beadGeo.dispose();

    // 5. Optional Collimator Light Emitter (-X) & Spectrum Analyzer Screen (+X)
    if (L.hasEmitterRig) {
        const emitterPost = markNamedPart(makeMesh('emitter_stand_post', makeRoundedBox(0.085 * S, beamY - L.plinthH, 0.095 * S, 0.016 * S, 2, 2.5), matMetal));
        emitterPost.position.set(-L.emitterX, L.plinthH + (beamY - L.plinthH) * 0.5, 0);
        animGroup.add(emitterPost);

        const emitterFoot = makeMesh('emitter_rail_clamp', makeRoundedBox(0.14 * S, 0.036 * S, 0.16 * S, 0.010 * S, 2, 2.5), matPrimary);
        emitterFoot.position.set(-L.emitterX, L.plinthH + 0.020 * S, 0);
        animGroup.add(emitterFoot);

        const emitterBody = markNamedPart(makeMesh('emitter_housing', makeRoundedBox(0.19 * S, 0.14 * S, 0.14 * S, 0.024 * S, 3, 2.55), matPrimary));
        emitterBody.position.set(-L.emitterX, beamY, 0);
        animGroup.add(emitterBody);

        const barrelGeo = makeLatheProfile([
            [0, 0], [0.052 * S, 0], [0.052 * S, 0.045 * S],
            [0.042 * S, 0.055 * S], [0.042 * S, 0.088 * S], [0, 0.088 * S]
        ], 16);
        const barrel = markNamedPart(makeMesh('emitter_lens_barrel', barrelGeo, matMetal));
        barrel.rotation.z = -Math.PI * 0.5;
        barrel.position.set(-L.emitterX + 0.082 * S, beamY, 0);
        animGroup.add(barrel);

        const lensCapGeo = new THREE.CylinderGeometry(0.034 * S, 0.034 * S, 0.016 * S, 16);
        const lensCap = makeMesh('emitter_aperture_lens', lensCapGeo, matWhiteBeam, false);
        lensCap.rotation.z = -Math.PI * 0.5;
        lensCap.position.set(-L.emitterX + 0.168 * S, beamY, 0);
        animGroup.add(lensCap);
        lensCapGeo.dispose();

        const focusKnobGeo = new THREE.CylinderGeometry(0.026 * S, 0.026 * S, 0.034 * S, 12);
        const focusKnob = makeMesh('emitter_focus_knob', focusKnobGeo, matMetal);
        focusKnob.rotation.x = Math.PI * 0.5;
        focusKnob.position.set(-L.emitterX, beamY, -0.078 * S);
        animGroup.add(focusKnob);
        focusKnobGeo.dispose();

        const conduitGeo = makeTaperedTube([
            [-L.emitterX - 0.085 * S, beamY - 0.01 * S, -0.02 * S],
            [-L.emitterX - 0.135 * S, beamY * 0.68, -0.05 * S],
            [-L.emitterX - 0.10 * S, L.plinthH + 0.04 * S, -0.08 * S],
            [-L.emitterX - 0.05 * S, L.plinthH - 0.008 * S, -0.08 * S]
        ], 0.014 * S, 14, 8);
        animGroup.add(makeMesh('emitter_power_conduit', conduitGeo, matPlinth));

        const incidentGeo = makeTaperedTube([
            [-L.emitterX + 0.16 * S, beamY, 0],
            [-L.rPrism * 0.35, beamY, 0]
        ], [0.016 * S, 0.013 * S], 8, 10);
        animGroup.add(markNamedPart(makeMesh('beam_incident_white', incidentGeo, matWhiteBeam, false)));

        // Right-side Spectrum Analyzer Sensor Screen (+X)
        const sensorPost = markNamedPart(makeMesh('sensor_stand_post', makeRoundedBox(0.076 * S, beamY - L.plinthH, 0.088 * S, 0.014 * S, 2, 2.5), matMetal));
        sensorPost.position.set(L.sensorX, L.plinthH + (beamY - L.plinthH) * 0.5, 0);
        animGroup.add(sensorPost);

        const sensorFoot = makeMesh('sensor_rail_clamp', makeRoundedBox(0.13 * S, 0.036 * S, 0.16 * S, 0.010 * S, 2, 2.5), matPrimary);
        sensorFoot.position.set(L.sensorX, L.plinthH + 0.020 * S, 0);
        animGroup.add(sensorFoot);

        const sensorFrame = markNamedPart(makeMesh('sensor_screen_housing', makeRoundedBox(0.056 * S, 0.34 * S, 0.22 * S, 0.014 * S, 2, 2.55), matPrimary));
        sensorFrame.position.set(L.sensorX, beamY, 0);
        animGroup.add(sensorFrame);

        const sensorBrace = makeStrutBetween('sensor_rear_brace', [L.sensorX + 0.02 * S, beamY - 0.06 * S, 0], [L.sensorX + 0.06 * S, L.plinthH + 0.02 * S, 0], 0.014 * S, matMetal, { embed: 0.015 * S, parent: animGroup });
        sensorBrace.castShadow = true;

        const matSensor = makeCanvasDecal('mat_sensor_spectrum_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0D131C';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#4B5B6E';
            ctx2d.lineWidth = 4;
            ctx2d.strokeRect(8, 8, w - 16, h - 16);
            const bandColors = ['#FF3B4E', '#FF8C24', '#FFD43B', '#3FD668', '#00E5FF', '#3B7BFF', '#A855F7'];
            const bandH = (h - 44) / bandColors.length;
            for (let b = 0; b < bandColors.length; b++) {
                ctx2d.fillStyle = bandColors[b];
                ctx2d.fillRect(24, 22 + b * bandH + 4, w - 48, bandH - 8);
            }
        }, { width: 256, height: 384, dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.25, nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.05 });
        mountSurfaceDecal('sensor_spectrum_face', sensorFrame, matSensor, [0.17 * S, 0.28 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });
    }

    // 6. Dispersed Rainbow Spectrum Rays (3..7 bands fanning from prism right face)
    const nodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.019 * S, 0)));
    const rayEndX = L.hasEmitterRig ? (L.sensorX - 0.022 * S) : (L.rPrism + 0.23 * S);
    for (let i = 0; i < L.spectrumBands; i++) {
        const t = L.spectrumBands === 1 ? 0.5 : i / (L.spectrumBands - 1);
        const ySpread = (0.5 - t) * 0.22 * S;
        const zSpread = (t - 0.5) * 0.06 * S;
        const startPt = [L.rPrism * 0.28, beamY + ySpread * 0.14, zSpread * 0.25];
        const endPt = [rayEndX, beamY + ySpread, zSpread];
        const rayGeo = makeTaperedTube([startPt, endPt], [0.009 * S, 0.012 * S], 8, 8);
        const rayMesh = makeMesh(`spectrum_ray_${i}`, rayGeo, spectrumMats[i], false);
        animGroup.add(rayMesh);

        if (!L.hasEmitterRig) {
            const tipNode = makeMesh(`spectrum_photon_node_${i}`, nodeGeo, spectrumMats[i], false);
            tipNode.position.set(endPt[0], endPt[1], endPt[2]);
            animGroup.add(tipNode);
        }
    }
    nodeGeo.dispose();

    // 7. Sockets & Colliders
    addSocket('label_anchor', animGroup, [0, prismBaseY + L.prismH + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(plinth, { name: 'col_optics_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([stageBase, prismMesh], { name: 'col_prism_assembly', type: 'capsule', parentNode: animGroup, layer: 'prop' });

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