// Asset: ui_music_note_3d | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Sculpted 3D Beamed Eighth-Note Showcase Icon with Acoustic Plinth, Orbiting Ring & Sound Waves

export const meta = {
    id: 'ui_music_note_3d',
    name: '3D Music Note Showcase Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'audio_signifier'],
    sceneTags: ['ui', 'icon', 'music', 'note', 'audio', 'showcase', 'saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'studio_coral', options: ['studio_coral', 'saas_cobalt', 'royal_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extrudeDepth: { type: 'number', group: 'proportion', default: 0.18, min: 0.14, max: 0.26, step: 0.04 },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        hasSoundWaves: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Studio Coral Note', values: { colorway: 'studio_coral', accentColor: '', extrudeDepth: 0.18, hasOrbitRing: true, hasSoundWaves: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minimal Cobalt Icon', values: { colorway: 'saas_cobalt', accentColor: '', extrudeDepth: 0.14, hasOrbitRing: false, hasSoundWaves: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Gold Award Note', values: { colorway: 'royal_gold', accentColor: '', extrudeDepth: 0.26, hasOrbitRing: true, hasSoundWaves: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Neon Synth Night Mode', values: { colorway: 'studio_coral', accentColor: '#00E5FF', extrudeDepth: 0.20, hasOrbitRing: true, hasSoundWaves: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Acoustic Wave Plaque', values: { colorway: 'royal_gold', accentColor: '#FF9E2C', extrudeDepth: 0.22, hasOrbitRing: false, hasSoundWaves: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['ui_headphones_3d', 'ui_vinyl_record_3d', 'ui_equalizer_bars_3d', 'ui_microphone_podcast_3d'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['studio_coral', 'saas_cobalt', 'royal_gold'], 'studio_coral');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extrudeDepth = clamp(options.extrudeDepth, 0.14, 0.26, 0.18);
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const hasSoundWaves = options.hasSoundWaves !== undefined ? Boolean(options.hasSoundWaves) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, extrudeDepth, hasOrbitRing, hasSoundWaves, nightMode, scale: S });

    const PALETTES = {
        studio_coral: { primary: '#F25C6E', metal: '#DCE4EC', trim: '#FFF6E5', plinth: '#252A34', glow: '#FF3B6B' },
        saas_cobalt: { primary: '#2F6FD6', metal: '#B8C4D0', trim: '#EEF5FB', plinth: '#222834', glow: '#00E5FF' },
        royal_gold: { primary: '#D4A24C', metal: '#F2E8DC', trim: '#FFF6E5', plinth: '#2B2420', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.studio_coral;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.74 * S,
        plinthH: 0.15 * S,
        plinthD: 0.54 * S,
        noteD: extrudeDepth * S,
        xHeadL: -0.21 * S,
        yHeadL: 0.39 * S,
        xHeadR: 0.19 * S,
        yHeadR: 0.47 * S,
        rHeadX: 0.155 * S,
        rHeadY: 0.118 * S,
        stemW: 0.072 * S,
        xStemL: -0.098 * S,
        xStemR: 0.302 * S,
        yBeamL: 0.96 * S,
        yBeamR: 1.08 * S,
        beamH: 0.115 * S,
        beamTopY: 1.16 * S,
        rCore: 0.068 * S,
        rOrbit: 0.49 * S,
        rJack: 0.022 * S,
        rStud: 0.018 * S
    });

    const matPrimary = makeMat('mat_note_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.30, metalness: 0.08, hdrClearcoat: 0.72, hdrClearcoatRoughness: 0.14
    });
    const matMetal = makeMat('mat_note_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTrim = makeMat('mat_note_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.42, metalness: 0.04
    });
    const matPlinth = makeMat('mat_note_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_note_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.40, depthWrite: false
    });
    const matGlow = makeMat('mat_note_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.studio_coral;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_note_primary) matByName.mat_note_primary.color.set(p.primary);
        if (matByName.mat_note_metal) matByName.mat_note_metal.color.set(p.metal);
        if (matByName.mat_note_trim) matByName.mat_note_trim.color.set(p.trim);
        if (matByName.mat_note_plinth) matByName.mat_note_plinth.color.set(p.plinth);
        if (matByName.mat_note_glow) {
            matByName.mat_note_glow.color.set(g);
            setDayEmissive(matByName.mat_note_glow, g, 0.35);
            setNightEmissive(matByName.mat_note_glow, g, 1.50);
        }
    });

    // 1. Studio Acoustic Plinth & Rear Audio I/O Bay
    const plinth = markNamedPart(makeMesh('showcase_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, 2.6), matPlinth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthTopTrim = makeMesh('showcase_plinth_trim', makeRoundedBox(L.plinthW * 0.88, 0.022 * S, L.plinthD * 0.84, 0.012 * S, 2, roleProfile.smoothness), matMetal);
    plinthTopTrim.position.set(0, L.plinthH + 0.004 * S, 0);
    const plinthTopPad = makeMesh('showcase_plinth_top_pad', makeRoundedBox(L.plinthW * 0.80, 0.020 * S, L.plinthD * 0.76, 0.010 * S, 2, roleProfile.smoothness), matPlinth);
    plinthTopPad.position.set(0, L.plinthH + 0.014 * S, 0);
    animGroup.add(plinthTopTrim, plinthTopPad);

    const footGeo = makeRoundedBox(0.11 * S, 0.028 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`showcase_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * (L.plinthW * 0.39), 0.014 * S, sz * (L.plinthD * 0.37));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plaqueHousing = markNamedPart(makeMesh('showcase_plaque_bezel', makeRoundedBox(0.34 * S, 0.095 * S, 0.044 * S, 0.012 * S, 2, 2.6), matMetal));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
    const matPlaque = makeCanvasDecal('mat_note_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121620';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        const bars = [0.35, 0.72, 0.95, 0.56, 0.84, 0.42, 0.68, 0.30];
        for (let i = 0; i < bars.length; i++) {
            const bh = h * 0.54 * bars[i];
            ctx2d.fillStyle = i % 2 === 0 ? glowHex : '#FFFFFF';
            ctx2d.fillRect(36 + i * 24, h * 0.78 - bh, 14, bh);
        }
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('HI-FI 96kHz', 252, h * 0.52, 224);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 22px sans-serif';
        ctx2d.fillText('STUDIO AUDIO', 252, h * 0.78, 224);
    }, { width: 512, height: 160, dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true });
    mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.29 * S, 0.070 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

    const rearBay = makeMesh('showcase_plinth_rear_bay', makeRecessedPanel(0.32 * S, 0.082 * S, 0.036 * S, 0.018 * S, 0.018 * S, 0.006 * S), matPlinth);
    rearBay.rotation.y = Math.PI;
    rearBay.position.set(0, L.plinthH * 0.5, -L.plinthD * 0.5 + 0.012 * S);
    animGroup.add(rearBay);

    const jackGeo = makeLatheProfile([[0, 0], [L.rJack, 0], [L.rJack, 0.022 * S], [L.rJack * 0.58, 0.024 * S], [0, 0.024 * S]], 12);
    for (const [idx, sx] of [-1, 1].entries()) {
        const jack = makeMesh(`showcase_rear_jack_${idx === 0 ? 'l' : 'r'}`, jackGeo, matMetal);
        jack.rotation.x = -Math.PI * 0.5;
        jack.position.set(sx * 0.075 * S, L.plinthH * 0.5, -L.plinthD * 0.5 - 0.002 * S);
        animGroup.add(jack);
    }
    jackGeo.dispose();

    // 2. Sculpted Support Riser & Dual Cradle Struts
    const stemCol = makeMesh('showcase_stem_col', makeRoundedBox(0.14 * S, 0.13 * S, 0.14 * S, 0.026 * S, 2, 2.5), matMetal);
    stemCol.position.set(0, L.plinthH + 0.065 * S, 0);
    const collarGeo = makeRoundedBox(0.21 * S, 0.032 * S, 0.21 * S, 0.012 * S, 2, roleProfile.smoothness);
    const collarBot = makeMesh('showcase_stem_collar_bot', collarGeo, matTrim);
    collarBot.position.set(0, L.plinthH + 0.028 * S, 0);
    const collarTop = makeMesh('showcase_stem_collar_top', collarGeo, matTrim);
    collarTop.position.set(0, L.plinthH + 0.115 * S, 0);
    animGroup.add(stemCol, collarBot, collarTop);
    collarGeo.dispose();

    makeStrutBetween('showcase_support_strut_l', [-0.03 * S, L.plinthH + 0.10 * S, 0], [L.xHeadL + 0.02 * S, L.yHeadL - 0.04 * S, 0], [0.026 * S, 0.022 * S], matMetal, { embed: 0.024 * S, parent: animGroup });
    makeStrutBetween('showcase_support_strut_r', [0.03 * S, L.plinthH + 0.10 * S, 0], [L.xHeadR - 0.02 * S, L.yHeadR - 0.04 * S, 0], [0.026 * S, 0.022 * S], matMetal, { embed: 0.024 * S, parent: animGroup });

    // 3. Hero 3D Beamed Eighth Note (Noteheads + Stems + Double Beam + Medallions)
    const noteHeadPts = [];
    const latSteps = 12;
    for (let i = 0; i <= latSteps; i++) {
        const a = -Math.PI * 0.5 + (Math.PI * i) / latSteps;
        const r = Math.max(0, Math.cos(a));
        noteHeadPts.push([r, Math.sin(a)]);
    }
    noteHeadPts[0][0] = 0;
    noteHeadPts[latSteps][0] = 0;
    const headGeo = makeLatheProfile(noteHeadPts, 20, [L.rHeadX, L.rHeadY, L.noteD * 0.58]);
    const rimGeo = new THREE.TorusGeometry(0.072 * S, 0.013 * S, 8, 20);
    const domeGeo = makeLatheProfile([[0, 0], [0.064 * S, 0], [0.060 * S, 0.014 * S], [0.036 * S, 0.024 * S], [0, 0.028 * S]], 16);
    const coreDotGeo = makeLatheProfile([[0, 0], [0.038 * S, 0], [0.034 * S, 0.012 * S], [0, 0.016 * S]], 12);

    const headSpecs = [
        { tag: 'l', x: L.xHeadL, y: L.yHeadL },
        { tag: 'r', x: L.xHeadR, y: L.yHeadR }
    ];
    for (const hs of headSpecs) {
        const headMesh = markNamedPart(makeMesh(`note_head_${hs.tag}`, headGeo, matPrimary));
        headMesh.position.set(hs.x, hs.y, 0);
        headMesh.rotation.z = 0.30;
        animGroup.add(headMesh);

        const zFace = L.noteD * 0.56;
        const rimF = makeMesh(`note_head_rim_f_${hs.tag}`, rimGeo, matMetal);
        rimF.position.set(hs.x, hs.y, zFace - 0.006 * S);
        const rimB = makeMesh(`note_head_rim_b_${hs.tag}`, rimGeo, matMetal);
        rimB.position.set(hs.x, hs.y, -zFace + 0.006 * S);
        const coreDot = makeMesh(`note_head_core_${hs.tag}`, coreDotGeo, matGlow, false);
        coreDot.rotation.x = Math.PI * 0.5;
        coreDot.position.set(hs.x, hs.y, zFace - 0.004 * S);
        const domeF = makeMesh(`note_head_dome_${hs.tag}`, domeGeo, matGlass, false);
        domeF.rotation.x = Math.PI * 0.5;
        domeF.position.set(hs.x, hs.y, zFace - 0.002 * S);
        const portB = makeMesh(`note_head_port_b_${hs.tag}`, coreDotGeo, matPlinth);
        portB.rotation.x = -Math.PI * 0.5;
        portB.position.set(hs.x, hs.y, -zFace + 0.002 * S);
        animGroup.add(rimF, rimB, coreDot, domeF, portB);
    }
    headGeo.dispose();
    rimGeo.dispose();
    domeGeo.dispose();
    coreDotGeo.dispose();

    const stemSpecs = [
        { tag: 'l', x: L.xStemL, yBot: L.yHeadL + 0.01 * S, yTop: L.yBeamL + 0.03 * S },
        { tag: 'r', x: L.xStemR, yBot: L.yHeadR + 0.01 * S, yTop: L.yBeamR + 0.03 * S }
    ];
    const ferruleGeo = makeRoundedBox(L.stemW + 0.022 * S, 0.034 * S, L.noteD * 0.86, 0.010 * S, 2, roleProfile.smoothness);
    for (const st of stemSpecs) {
        const stemLen = st.yTop - st.yBot;
        const stemMesh = markNamedPart(makeMesh(`note_stem_${st.tag}`, makeRoundedBox(L.stemW, stemLen, L.noteD * 0.78, 0.022 * S, 3, 2.6), matPrimary));
        stemMesh.position.set(st.x, st.yBot + stemLen * 0.5, 0);
        const ferBot = makeMesh(`note_stem_ferrule_bot_${st.tag}`, ferruleGeo, matMetal);
        ferBot.position.set(st.x, st.yBot + 0.065 * S, 0);
        const ferTop = makeMesh(`note_stem_ferrule_top_${st.tag}`, ferruleGeo, matMetal);
        ferTop.position.set(st.x, st.yTop - 0.095 * S, 0);
        animGroup.add(stemMesh, ferBot, ferTop);
    }
    ferruleGeo.dispose();

    const beamX0 = L.xStemL - L.stemW * 0.54;
    const beamX1 = L.xStemR + L.stemW * 0.54;
    const beamPts = [
        [beamX0, L.yBeamL - L.beamH * 0.32],
        [beamX1, L.yBeamR - L.beamH * 0.32],
        [beamX1, L.yBeamR + L.beamH * 0.68],
        [beamX0, L.yBeamL + L.beamH * 0.68]
    ];
    const beamMain = markNamedPart(makeMesh('note_beam_main', makeBeveledExtrude(beamPts, L.noteD * 0.92, 0.016 * S, {
        bevelSegments: 3, cornerRadius: 0.018 * S, bevelHighlight: 0.14
    }), matPrimary));
    animGroup.add(beamMain);

    const subOffset = 0.135 * S;
    const subBeamPts = [
        [L.xStemL - 0.015 * S, L.yBeamL - subOffset - 0.028 * S],
        [L.xStemR + 0.015 * S, L.yBeamR - subOffset - 0.028 * S],
        [L.xStemR + 0.015 * S, L.yBeamR - subOffset + 0.028 * S],
        [L.xStemL - 0.015 * S, L.yBeamL - subOffset + 0.028 * S]
    ];
    const beamSub = markNamedPart(makeMesh('note_beam_sub', makeBeveledExtrude(subBeamPts, L.noteD * 0.72, 0.010 * S, {
        bevelSegments: 2, cornerRadius: 0.010 * S, bevelHighlight: 0.12
    }), matMetal));
    animGroup.add(beamSub);

    const beamSlopeAngle = Math.atan2(L.yBeamR - L.yBeamL, beamX1 - beamX0);
    const beamSpan = Math.hypot(beamX1 - beamX0, L.yBeamR - L.yBeamL);
    const beamMidX = (beamX0 + beamX1) * 0.5;
    const beamMidY = (L.yBeamL + L.yBeamR) * 0.5 + L.beamH * 0.18;
    const glowStripGeo = makeRoundedBox(beamSpan * 0.74, 0.026 * S, 0.018 * S, 0.006 * S, 2, 2.4);
    for (const [idx, sz] of [1, -1].entries()) {
        const strip = makeMesh(`note_beam_glow_${idx === 0 ? 'f' : 'b'}`, glowStripGeo, matGlow, false);
        strip.position.set(beamMidX, beamMidY, sz * (L.noteD * 0.46 + 0.004 * S));
        strip.rotation.z = beamSlopeAngle;
        animGroup.add(strip);
    }
    glowStripGeo.dispose();

    const studGeo = new THREE.SphereGeometry(L.rStud, 8, 6);
    for (let i = 0; i < 4; i++) {
        const u = 0.16 + (i / 3) * 0.68;
        const sx = beamX0 + (beamX1 - beamX0) * u;
        const sy = L.yBeamL + (L.yBeamR - L.yBeamL) * u + L.beamH * 0.70;
        const stud = makeMesh(`note_beam_stud_${i}`, studGeo, matMetal);
        stud.position.set(sx, sy, 0);
        animGroup.add(stud);
    }
    studGeo.dispose();

    // 4. Floating Harmonic Energy Core
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [(L.xStemL + L.xStemR) * 0.5, 0.67 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'], idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.016 * S, bobHz: 0.85 }
    }));
    const coreGem = makeMesh('note_core_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0))), matGlow, false);
    coreGem.userData.allowFloat = true;
    const coreRing = makeMesh('note_core_ring', new THREE.TorusGeometry(L.rCore * 1.28, 0.010 * S, 8, 20), matMetal);
    coreRing.rotation.x = Math.PI * 0.35;
    coreRing.userData.allowFloat = true;
    corePivot.add(coreGem, coreRing);

    // 5. Optional Sculpted 3D Sound Wave Arcs
    if (hasSoundWaves) {
        const waveConfigs = [
            { tag: 'l_1', sgn: -1, rad: 0.16 * S, xOff: -0.34 * S, yMid: 0.72 * S, thick: 0.018 * S },
            { tag: 'l_2', sgn: -1, rad: 0.25 * S, xOff: -0.41 * S, yMid: 0.72 * S, thick: 0.015 * S },
            { tag: 'r_1', sgn: 1, rad: 0.16 * S, xOff: 0.44 * S, yMid: 0.78 * S, thick: 0.018 * S },
            { tag: 'r_2', sgn: 1, rad: 0.25 * S, xOff: 0.51 * S, yMid: 0.78 * S, thick: 0.015 * S }
        ];
        for (const wc of waveConfigs) {
            const pts = [];
            const radii = [];
            for (let i = 0; i <= 6; i++) {
                const t = i / 6;
                const ang = (-0.78 + t * 1.56);
                pts.push([wc.xOff + wc.sgn * Math.cos(ang) * wc.rad * 0.45, wc.yMid + Math.sin(ang) * wc.rad, 0]);
                radii.push(wc.thick * (0.45 + 0.55 * Math.sin(t * Math.PI)));
            }
            const waveGeo = makeTaperedTube(pts, radii, 16, 10, { profile: 'strap', aspect: 1.8, widthHint: [0, 0, 1] });
            const waveMesh = makeMesh(`note_sound_wave_${wc.tag}`, waveGeo, wc.tag.endsWith('1') ? matGlow : matTrim, false);
            waveMesh.userData.allowFloat = true;
            animGroup.add(waveMesh);
        }
    }

    // 6. Optional Orbiting Equalizer Ring
    if (hasOrbitRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0.05 * S, 0.69 * S, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'], idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringGeo = new THREE.TorusGeometry(L.rOrbit, 0.017 * S, 10, 32);
        const ringMesh = makeMesh('showcase_orbit_ring', ringGeo, matMetal);
        ringMesh.rotation.set(0.46, 0, -0.24);
        ringMesh.userData.allowFloat = true;
        ringPivot.add(ringMesh);
        ringGeo.dispose();

        const beadGeo = new THREE.SphereGeometry(0.028 * S, 10, 8);
        for (let i = 0; i < 3; i++) {
            const a = (i / 3) * Math.PI * 2 + 0.4;
            const bead = makeMesh(`showcase_orbit_bead_${i}`, beadGeo, i === 0 ? matGlow : matPrimary, false);
            bead.position.set(Math.cos(a) * L.rOrbit, Math.sin(a) * L.rOrbit, 0);
            bead.userData.allowFloat = true;
            ringMesh.add(bead);
        }
        beadGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0.05 * S, L.beamTopY + 0.16 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(plinth, { name: 'col_showcase_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([beamMain, beamSub], { name: 'col_music_note_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}