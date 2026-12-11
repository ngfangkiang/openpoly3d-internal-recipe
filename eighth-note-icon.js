// Asset: eighth_note_icon | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Sculpted 3D Eighth Note Showcase Icon with acoustic core, rear dial detail, optional studio dock & beat orbits.
// Archetype: web3d_showcase | RigClass: handheld_showcase | Spec: v1.0

export const meta = {
    id: 'eighth_note_icon',
    name: 'Eighth Note 3D Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'audio_signifier'],
    sceneTags: ['ui', 'icon', 'music', 'eighth_note', 'audio', 'showcase', 'saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'neon_pulse', options: ['neon_pulse', 'studio_gold', 'mint_wave'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extrudeDepth: { type: 'number', group: 'proportion', default: 0.18, min: 0.14, max: 0.26, step: 0.04 },
        barOrOrbitCount: { type: 'number', group: 'structure', default: 3, min: 0, max: 5, step: 1 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Neon Pulse Studio', values: { colorway: 'neon_pulse', accentColor: '', extrudeDepth: 0.18, barOrOrbitCount: 3, hasPedestal: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Floating Minimal Note', values: { colorway: 'mint_wave', accentColor: '', extrudeDepth: 0.14, barOrOrbitCount: 0, hasPedestal: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Gold Symphony', values: { colorway: 'studio_gold', accentColor: '', extrudeDepth: 0.26, barOrOrbitCount: 5, hasPedestal: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Equalizer Glow', values: { colorway: 'neon_pulse', accentColor: '#00E5FF', extrudeDepth: 0.18, barOrOrbitCount: 4, hasPedestal: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Gold Floating Emblem', values: { colorway: 'studio_gold', accentColor: '#FF9E2C', extrudeDepth: 0.22, barOrOrbitCount: 2, hasPedestal: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['treble_clef_icon', 'play_button_icon', 'equalizer_wave_icon', 'headphones_badge_icon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeGroup,
        makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['neon_pulse', 'studio_gold', 'mint_wave'], 'neon_pulse');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extrudeDepth = clamp(options.extrudeDepth, 0.14, 0.26, 0.18);
    const barOrOrbitCount = clampInt(options.barOrOrbitCount, 0, 5, 3);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, extrudeDepth, barOrOrbitCount, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        neon_pulse: { body: '#2F6FD6', metal: '#DCE4EC', plinth: '#222732', glass: '#8FD3F4', glow: '#00E5FF' },
        studio_gold: { body: '#D4A24C', metal: '#F5EAD6', plinth: '#29221D', glass: '#FFE3A8', glow: '#FF9E2C' },
        mint_wave: { body: '#3B8C5A', metal: '#E4F3EE', plinth: '#232F33', glass: '#A7F3D0', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.neon_pulse;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const noteD = extrudeDepth * S;
    const plinthH = 0.15 * S;
    const riserH = 0.15 * S;
    const noteBaseY = hasPedestal ? (plinthH + riserH) : (-0.34 * S);
    const headX = -0.12 * S;
    const headY = noteBaseY + 0.17 * S;
    const rHeadX = 0.23 * S;
    const rHeadY = 0.175 * S;
    const rHeadZ = noteD * 0.56;
    const stemX = headX + rHeadX * 0.72;
    const stemBotY = headY + 0.01 * S;
    const stemH = 0.78 * S;
    const stemTopY = stemBotY + stemH;

    const L = strictLayout({
        S,
        noteD,
        plinthW: 0.76 * S,
        plinthH,
        plinthD: 0.54 * S,
        riserH,
        noteBaseY,
        headX,
        headY,
        headTiltZ: 0.36,
        rHeadX,
        rHeadY,
        rHeadZ,
        stemX,
        stemW: 0.105 * S,
        stemH,
        stemD: noteD * 0.76,
        stemBotY,
        stemMidY: stemBotY + stemH * 0.5,
        stemTopY,
        flagD: noteD * 0.62,
        rOrbit: 0.54 * S,
        rWave: 0.64 * S,
        orbitCenterY: noteBaseY + 0.52 * S,
        labelY: stemTopY + 0.20 * S
    });

    const matBody = makeMat('mat_note_body', 'primary_surface', {
        color: pal.body, roughness: 0.34, metalness: 0.10, hdrClearcoat: 0.75, hdrClearcoatRoughness: 0.12
    });
    const matMetal = makeMat('mat_note_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_note_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_note_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_note_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.neon_pulse;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_note_body) matByName.mat_note_body.color.set(p.body);
        if (matByName.mat_note_metal) matByName.mat_note_metal.color.set(p.metal);
        if (matByName.mat_note_plinth) matByName.mat_note_plinth.color.set(p.plinth);
        if (matByName.mat_note_glass) matByName.mat_note_glass.color.set(p.glass);
        if (matByName.mat_note_glow) {
            matByName.mat_note_glow.color.set(g);
            setDayEmissive(matByName.mat_note_glow, g, 0.35);
            setNightEmissive(matByName.mat_note_glow, g, 1.50);
        }
    });

    const noteRoot = markNamedPart(makeGroup('eighth_note_assembly'));
    animGroup.add(noteRoot);

    // 1. Sculpted Notehead (tilted G2 pillowy vinyl oval + front/rear acoustic hardware)
    const headGroup = makeGroup('note_head_group');
    headGroup.position.set(L.headX, L.headY, 0);
    headGroup.rotation.z = L.headTiltZ;
    noteRoot.add(headGroup);

    const headProfile = [
        [0, -1.0], [0.42, -0.96], [0.78, -0.80], [0.96, -0.45],
        [1.0, 0.0], [0.96, 0.45], [0.78, 0.80], [0.42, 0.96], [0, 1.0]
    ];
    const headGeo = makeLatheProfile(headProfile, 24, [L.rHeadX, L.rHeadY, L.rHeadZ]);
    const noteHeadMain = markNamedPart(makeMesh('note_head_main', headGeo, matBody));
    headGroup.add(noteHeadMain);

    const rimBandGeo = new THREE.TorusGeometry(1.0, 0.075, 10, 28);
    rimBandGeo.scale(L.rHeadX * 0.99, L.rHeadY * 0.99, L.rHeadZ * 0.42);
    const headRimBand = makeMesh('note_head_rim_band', rimBandGeo, matMetal);
    headGroup.add(headRimBand);
    rimBandGeo.dispose();

    const bezelRingGeo = new THREE.TorusGeometry(0.115 * S, 0.018 * S, 10, 24);
    bezelRingGeo.scale(1.16, 0.92, 0.85);
    const frontBezel = markNamedPart(makeMesh('note_head_bezel_front', bezelRingGeo, matMetal));
    frontBezel.position.set(0, 0, L.rHeadZ * 0.86);
    const rearBezel = markNamedPart(makeMesh('note_head_bezel_rear', bezelRingGeo, matMetal));
    rearBezel.position.set(0, 0, -L.rHeadZ * 0.86);
    headGroup.add(frontBezel, rearBezel);
    bezelRingGeo.dispose();

    const rearCapProfile = [
        [0, -0.024 * S], [0.105 * S, -0.024 * S], [0.112 * S, -0.008 * S], [0.098 * S, 0.018 * S], [0, 0.018 * S]
    ];
    const rearCapGeo = makeLatheProfile(rearCapProfile, 20, [1.14, 1.0, 0.90]);
    rearCapGeo.rotateX(-Math.PI * 0.5);
    const rearCap = markNamedPart(makeMesh('note_head_rear_cap', rearCapGeo, matPlinth));
    rearCap.position.set(0, 0, -L.rHeadZ * 0.84);
    headGroup.add(rearCap);

    const matRearDial = makeCanvasDecal('mat_note_rear_dial', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#141923';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 5;
        for (let i = 0; i < 12; i++) {
            const ang = (i / 12) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * w * 0.24, cy + Math.sin(ang) * h * 0.24);
            ctx2d.lineTo(cx + Math.cos(ang) * w * 0.34, cy + Math.sin(ang) * h * 0.34);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.12, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true });
    mountSurfaceDecal('note_head_rear_dial_decal', rearCap, matRearDial, [0.16 * S, 0.16 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: headGroup
    });

    const frontPip = makeMesh('note_head_specular_pip', makeRoundedBox(0.068 * S, 0.030 * S, 0.024 * S, 0.011 * S, 2, 2.6), matGlass, false);
    frontPip.position.set(-0.085 * S, 0.068 * S, L.rHeadZ * 0.72);
    frontPip.rotation.z = 0.42;
    headGroup.add(frontPip);

    // Core Pivot: Acoustic glowing crystal/resonator inside front notehead aperture
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', headGroup, [0, 0, L.rHeadZ * 0.88], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0.008 * S, bobHz: 1.2 }
    }));
    const coreGem = makeMesh('note_core_resonator', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.072 * S, 0))), matGlow, false);
    coreGem.scale.set(1.12, 0.90, 0.55);
    const coreLens = makeMesh('note_core_glass_lens', makeLatheProfile([
        [0, 0], [0.095 * S, 0.004 * S], [0.088 * S, 0.022 * S], [0.048 * S, 0.036 * S], [0, 0.040 * S]
    ], 18, [1.14, 1.0, 0.90]), matGlass, false);
    coreLens.rotation.x = Math.PI * 0.5;
    coreLens.position.set(0, 0, 0.006 * S);
    corePivot.add(coreGem, coreLens);

    // 2. Sculpted Vertical Stem (front & rear recessed LED level channels + 3 collars + rivets)
    const stemMain = markNamedPart(makeMesh('note_stem_main', makeRoundedBox(L.stemW, L.stemH, L.stemD, L.stemW * 0.36, 3, roleProfile.smoothness), matBody));
    stemMain.position.set(L.stemX, L.stemMidY, 0);
    noteRoot.add(stemMain);

    const collarGeo = makeRoundedBox(L.stemW + 0.026 * S, 0.044 * S, L.stemD + 0.024 * S, 0.014 * S, 2, roleProfile.smoothness);
    const collarYs = [L.stemBotY + 0.14 * S, L.stemMidY, L.stemTopY - 0.12 * S];
    const collarNames = ['note_stem_collar_bot', 'note_stem_collar_mid', 'note_stem_collar_top'];
    for (let i = 0; i < collarYs.length; i++) {
        const col = makeMesh(collarNames[i], collarGeo, matMetal);
        col.position.set(L.stemX, collarYs[i], 0);
        noteRoot.add(col);
    }
    collarGeo.dispose();

    const stemRecessH = L.stemH * 0.56;
    const stemRecessFront = makeMesh('note_stem_recess_front', makeRecessedPanel(L.stemW * 0.58, stemRecessH, 0.024 * S, 0.014 * S, 0.014 * S, 0.004 * S), matPlinth);
    stemRecessFront.position.set(L.stemX, L.stemMidY + 0.01 * S, L.stemD * 0.5 - 0.004 * S);
    const stemRecessRear = makeMesh('note_stem_recess_rear', makeRecessedPanel(L.stemW * 0.58, stemRecessH, 0.024 * S, 0.014 * S, 0.014 * S, 0.004 * S), matPlinth);
    stemRecessRear.rotation.y = Math.PI;
    stemRecessRear.position.set(L.stemX, L.stemMidY + 0.01 * S, -L.stemD * 0.5 + 0.004 * S);
    noteRoot.add(stemRecessFront, stemRecessRear);

    const glowStripGeo = makeRoundedBox(L.stemW * 0.24, stemRecessH * 0.80, 0.014 * S, 0.005 * S, 2, 2.4);
    const stemGlowFront = makeMesh('note_stem_glow_front', glowStripGeo, matGlow, false);
    stemGlowFront.position.set(L.stemX, L.stemMidY + 0.01 * S, L.stemD * 0.5 + 0.002 * S);
    const stemGlowRear = makeMesh('note_stem_glow_rear', glowStripGeo, matGlow, false);
    stemGlowRear.position.set(L.stemX, L.stemMidY + 0.01 * S, -L.stemD * 0.5 - 0.002 * S);
    noteRoot.add(stemGlowFront, stemGlowRear);
    glowStripGeo.dispose();

    const stemCap = makeMesh('note_stem_cap_top', makeRoundedBox(L.stemW * 1.12, 0.056 * S, L.stemD * 1.08, 0.024 * S, 3, 2.6), matMetal);
    stemCap.position.set(L.stemX, L.stemTopY + 0.014 * S, 0);
    noteRoot.add(stemCap);

    const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
    for (const [zi, sz] of [-1, 1].entries()) {
        for (const [yi, ry] of [L.stemBotY + 0.14 * S, L.stemTopY - 0.12 * S].entries()) {
            const rivet = makeMesh(`note_stem_rivet_${zi}_${yi}`, rivetGeo, matPlinth);
            rivet.position.set(L.stemX, ry, sz * (L.stemD * 0.5 + 0.014 * S));
            noteRoot.add(rivet);
        }
    }
    rivetGeo.dispose();

    // 3. Sculpted Sweeping Eighth-Note Flag (beveled 2D profile + metallic spine + clasp + droplet finial)
    const fx = L.stemX;
    const fy = L.stemTopY;
    const flagPoints = [
        [fx - 0.02 * S, fy + 0.01 * S],
        [fx + 0.11 * S, fy - 0.02 * S],
        [fx + 0.24 * S, fy - 0.10 * S],
        [fx + 0.34 * S, fy - 0.23 * S],
        [fx + 0.36 * S, fy - 0.37 * S],
        [fx + 0.28 * S, fy - 0.49 * S],
        [fx + 0.20 * S, fy - 0.47 * S],
        [fx + 0.25 * S, fy - 0.36 * S],
        [fx + 0.22 * S, fy - 0.24 * S],
        [fx + 0.13 * S, fy - 0.16 * S],
        [fx - 0.02 * S, fy - 0.14 * S]
    ];
    const flagGeo = makeBeveledExtrude(flagPoints, L.flagD, 0.018 * S, {
        axis: 'z', cornerRadius: 0.020 * S, cornerSegments: 3, bevelSegments: 3, smoothBevel: true, bevelHighlight: 0.12
    });
    const noteFlagMain = markNamedPart(makeMesh('note_flag_main', flagGeo, matBody));
    noteRoot.add(noteFlagMain);

    const spinePts = [
        [fx + 0.02 * S, fy + 0.005 * S, 0],
        [fx + 0.16 * S, fy - 0.045 * S, 0],
        [fx + 0.29 * S, fy - 0.155 * S, 0],
        [fx + 0.365 * S, fy - 0.31 * S, 0],
        [fx + 0.28 * S, fy - 0.47 * S, 0]
    ];
    const spineGeo = makeTaperedTube(spinePts, [0.022 * S, 0.024 * S, 0.022 * S, 0.018 * S, 0.012 * S], 20, 10, {
        profile: 'round', capEnds: true
    });
    const flagSpineTrim = makeMesh('note_flag_spine_trim', spineGeo, matMetal);
    noteRoot.add(flagSpineTrim);

    const flagClasp = makeMesh('note_flag_joint_clasp', makeRoundedBox(0.064 * S, 0.165 * S, L.flagD + 0.026 * S, 0.018 * S, 2, 2.5), matMetal);
    flagClasp.position.set(fx + 0.042 * S, fy - 0.068 * S, 0);
    flagClasp.rotation.z = -0.18;
    noteRoot.add(flagClasp);

    const tipBead = makeMesh('note_flag_tip_bead', makeRoundedBox(0.068 * S, 0.068 * S, L.flagD * 0.92, 0.028 * S, 3, 2.6), matGlow, false);
    tipBead.position.set(fx + 0.245 * S, fy - 0.475 * S, 0);
    noteRoot.add(tipBead);

    const flagStudGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
    for (const [si, sz] of [-1, 1].entries()) {
        const fStud = makeMesh(`note_flag_accent_stud_${si}`, flagStudGeo, matMetal);
        fStud.position.set(fx + 0.24 * S, fy - 0.17 * S, sz * (L.flagD * 0.5 + 0.010 * S));
        noteRoot.add(fStud);
    }
    flagStudGeo.dispose();

    // 4. Optional Acoustic Studio Pedestal (hasPedestal)
    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh('showcase_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, 2.6), matPlinth));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const deckPlate = makeMesh('showcase_plinth_deck', makeRoundedBox(L.plinthW - 0.08 * S, 0.024 * S, L.plinthD - 0.08 * S, 0.012 * S, 2, 2.6), matMetal);
        deckPlate.position.set(0, L.plinthH + 0.008 * S, 0);
        animGroup.add(deckPlate);

        const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`showcase_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.39), 0.013 * S, sz * (L.plinthD * 0.37));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh('showcase_plaque_bezel', makeRoundedBox(0.34 * S, 0.092 * S, 0.042 * S, 0.012 * S, 2, 2.6), matMetal));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_note_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#10151F';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 7;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            const bars = [0.32, 0.65, 0.92, 0.54, 0.78, 0.42];
            ctx2d.fillStyle = glowHex;
            for (let i = 0; i < bars.length; i++) {
                const bh = h * 0.48 * bars[i];
                ctx2d.fillRect(34 + i * 20, (h - bh) * 0.5, 12, bh);
            }
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('8TH NOTE', 178, h * 0.38, w - 200);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 24px monospace';
            ctx2d.fillText('128 BPM · HI-FI', 178, h * 0.70, w - 200);
        }, { width: 512, height: 160, dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true });
        mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.29 * S, 0.068 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const rearIoBezel = makeMesh('showcase_rear_io_bezel', makeRoundedBox(0.24 * S, 0.068 * S, 0.030 * S, 0.008 * S, 2, 2.5), matMetal);
        mountOnBounds(rearIoBezel, plinth, '-z', 0.010 * S, [0, 0, 0], animGroup);
        const jackGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.018 * S, 10);
        jackGeo.rotateX(Math.PI * 0.5);
        for (const [ji, sx] of [-1, 1].entries()) {
            const jack = makeMesh(`showcase_rear_jack_${ji}`, jackGeo, matPlinth);
            jack.position.set(sx * 0.055 * S, L.plinthH * 0.5, -L.plinthD * 0.5 - 0.014 * S);
            animGroup.add(jack);
        }
        jackGeo.dispose();

        const riserCollarBot = makeMesh('showcase_riser_collar_bot', makeRoundedBox(0.20 * S, 0.036 * S, 0.20 * S, 0.014 * S, 2, 2.6), matBody);
        riserCollarBot.position.set(L.headX, L.plinthH + 0.024 * S, 0);
        const riserStem = makeMesh('showcase_riser_stem', makeRoundedBox(0.11 * S, L.riserH + 0.08 * S, 0.11 * S, 0.024 * S, 2, 2.5), matMetal);
        riserStem.position.set(L.headX, L.plinthH + L.riserH * 0.5 + 0.02 * S, 0);
        const riserCollarTop = makeMesh('showcase_riser_collar_top', makeRoundedBox(0.16 * S, 0.032 * S, 0.16 * S, 0.012 * S, 2, 2.6), matMetal);
        riserCollarTop.position.set(L.headX, L.plinthH + L.riserH - 0.01 * S, 0);
        animGroup.add(riserCollarBot, riserStem, riserCollarTop);
    }

    // 5. Optional Orbital Rhythm Ring & Beat Equalizer Pips (barOrOrbitCount: 0..5)
    if (barOrOrbitCount > 0) {
        const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.orbitCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 0.8 }
        }));
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', [0.38, 0, -0.24]);
        const ring1Geo = new THREE.TorusGeometry(L.rOrbit, 0.018 * S, 8, 28);
        const ring1Mesh = makeMesh('showcase_orbit_ring_1', ring1Geo, matMetal);
        ring1Mesh.userData.allowFloat = true;
        ring1Offset.add(ring1Mesh);
        ring1Geo.dispose();

        const pipGeo = makeRoundedBox(0.036 * S, 0.072 * S, 0.036 * S, 0.014 * S, 2, 2.6);
        for (let i = 0; i < barOrOrbitCount; i++) {
            const ang = (i / barOrOrbitCount) * Math.PI * 2;
            const pip = makeMesh(`orbit_beat_pip_${i + 1}`, pipGeo, matGlow, false);
            pip.position.set(Math.cos(ang) * L.rOrbit, Math.sin(ang) * L.rOrbit, 0);
            pip.rotation.z = ang + Math.PI * 0.5;
            pip.userData.allowFloat = true;
            ring1Offset.add(pip);
        }
        pipGeo.dispose();
    }

    if (barOrOrbitCount >= 3) {
        const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.orbitCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: -10, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.6 }
        }));
        const ring2Offset = makeOffsetGroup(ring2Pivot, 'ring_2_offset', [-0.46, 0, 0.30]);
        const ring2Geo = new THREE.TorusGeometry(L.rWave, 0.012 * S, 8, 28);
        const ring2Mesh = makeMesh('showcase_wave_ring_2', ring2Geo, matGlass, false);
        ring2Mesh.userData.allowFloat = true;
        ring2Offset.add(ring2Mesh);
        ring2Geo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.labelY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_eighth_note_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: hasPedestal ? 'bottom-center' : 'center',
        shading: meta.shading,
        alignMode: hasPedestal ? 'auto-bottom' : 'locked',
        rigMetrics: {}
    });
}