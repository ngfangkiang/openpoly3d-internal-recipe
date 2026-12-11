// Asset: mahogany_thumb_kalimba | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Sculpted hollow mahogany thumb kalimba on a gallery wood cradle plinth with tuned spring-steel tines,
// dual rear vibrato ports, carved rosette inlay, brass tuning hammer, and skinned wrist lanyard.

export const meta = {
    id: 'mahogany_thumb_kalimba',
    name: 'Mahogany Thumb Kalimba',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'musical_instrument', 'plucked_tines'],
    sceneTags: ['kalimba', 'instrument', 'mahogany', 'wood', 'music', 'acoustic', 'product', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_mahogany', options: ['royal_mahogany', 'honey_acacia', 'ebony_rosewood'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyDepth: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.30, step: 0.03 },
        tineCount: { type: 'select', group: 'structure', default: '17', options: ['11', '17', '21'] },
        hasAccessoryKit: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: '17-Key Royal Mahogany', values: { colorway: 'royal_mahogany', accentColor: '', bodyDepth: 0.24, tineCount: '17', hasAccessoryKit: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: '11-Key Travel Acacia', values: { colorway: 'honey_acacia', accentColor: '', bodyDepth: 0.18, tineCount: '11', hasAccessoryKit: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: '21-Key Concert Rosewood', values: { colorway: 'ebony_rosewood', accentColor: '', bodyDepth: 0.30, tineCount: '21', hasAccessoryKit: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Warm Acoustic Glow', values: { colorway: 'royal_mahogany', accentColor: '#FF9E2C', bodyDepth: 0.24, tineCount: '17', hasAccessoryKit: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: '21-Key Studio Acacia', values: { colorway: 'honey_acacia', accentColor: '#00E5FF', bodyDepth: 0.21, tineCount: '21', hasAccessoryKit: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['acoustic_ukulele_showcase', 'wooden_metronome_classic', 'studio_condenser_mic', 'brass_tuning_fork_set'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeSkinnedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_mahogany', 'honey_acacia', 'ebony_rosewood'], 'royal_mahogany');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyDepth = clamp(options.bodyDepth, 0.18, 0.30, 0.24);
    const tineCount = pick(String(options.tineCount ?? '17'), ['11', '17', '21'], '17');
    const hasAccessoryKit = options.hasAccessoryKit !== undefined ? Boolean(options.hasAccessoryKit) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyDepth, tineCount, hasAccessoryKit, nightMode, scale: S });

    const PALETTES = {
        royal_mahogany: { wood: '#7E3924', trim: '#4A1F14', velvet: '#6E2232', plinth: '#262120', brass: '#D4A24C', steel: '#C9D5E0', cord: '#C28A4B', glow: '#FF9E2C' },
        honey_acacia: { wood: '#B6773B', trim: '#6B401B', velvet: '#274E42', plinth: '#2B2622', brass: '#DCAD52', steel: '#CFD9E3', cord: '#8E532B', glow: '#FFB84D' },
        ebony_rosewood: { wood: '#472822', trim: '#281512', velvet: '#2A385C', plinth: '#1E2128', brass: '#CFA049', steel: '#DCE4EC', cord: '#A67844', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_mahogany;
    const glowHex = resolveHex(accentColor, pal.glow);
    const numTines = Number(tineCount);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        numTines,
        plinthW: 0.84 * S,
        plinthH: 0.12 * S,
        plinthD: 0.56 * S,
        bodyWTop: 0.54 * S,
        bodyWBot: 0.66 * S,
        bodyH: 0.88 * S,
        bodyD: bodyDepth * S,
        bodyBaseY: 0.165 * S,
        bodyTiltX: -0.14,
        rSoundhole: 0.105 * S,
        rVibrato: 0.052 * S,
        rRod: 0.011 * S,
        rScrew: 0.013 * S,
        rTassel: 0.012 * S
    });

    const matWood = makeMat('mat_kalimba_mahogany', 'wood_natural', {
        color: pal.wood, roughness: 0.44, metalness: 0.03,
        hdrClearcoat: 0.52, hdrClearcoatRoughness: 0.24, microKind: 'wood'
    });
    const matTrim = makeMat('mat_kalimba_trim', 'wood_natural', {
        color: pal.trim, roughness: 0.68, metalness: 0.02, microKind: 'wood'
    });
    const matTine = makeMat('mat_kalimba_tine', 'metal_hardware', {
        color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_kalimba_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_kalimba_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.03, microKind: 'rubber'
    });
    const matVelvet = makeMat('mat_kalimba_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matCavity = makeMat('mat_kalimba_cavity', 'secondary_trim', {
        color: '#190E0A', roughness: 0.92, metalness: 0.0
    });
    const matCord = makeMat('mat_kalimba_cord', 'cloth_accent', {
        color: pal.cord, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_kalimba_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_mahogany;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_kalimba_mahogany) matByName.mat_kalimba_mahogany.color.set(p.wood);
        if (matByName.mat_kalimba_trim) matByName.mat_kalimba_trim.color.set(p.trim);
        if (matByName.mat_kalimba_velvet) matByName.mat_kalimba_velvet.color.set(p.velvet);
        if (matByName.mat_kalimba_plinth) matByName.mat_kalimba_plinth.color.set(p.plinth);
        if (matByName.mat_kalimba_brass) matByName.mat_kalimba_brass.color.set(p.brass);
        if (matByName.mat_kalimba_tine) matByName.mat_kalimba_tine.color.set(p.steel);
        if (matByName.mat_kalimba_cord) matByName.mat_kalimba_cord.color.set(p.cord);
        if (matByName.mat_kalimba_glow) {
            matByName.mat_kalimba_glow.color.set(g);
            setDayEmissive(matByName.mat_kalimba_glow, g, 0.18);
            setNightEmissive(matByName.mat_kalimba_glow, g, 1.45);
        }
    });

    // ---- 1. Showcase Plinth & Velvet Display Cradle ----
    const plinth = markNamedPart(makeMesh(
        'kalimba_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, 3, roleProfile.smoothness),
        matPlinth
    ));
    plinth.position.set(0, L.plinthH * 0.5 + 0.018 * S, 0);
    animGroup.add(plinth);

    const footGeo = makeRoundedBox(0.095 * S, 0.026 * S, 0.095 * S, 0.008 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`kalimba_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
            foot.position.set(sx * (L.plinthW * 0.41), 0.013 * S, sz * (L.plinthD * 0.39));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const velvetPad = markNamedPart(makeMesh(
        'kalimba_velvet_pad',
        makeRoundedBox(L.plinthW * 0.86, 0.020 * S, L.plinthD * 0.82, 0.008 * S, 2, 2.3),
        matVelvet
    ));
    velvetPad.position.set(0, L.plinthH + 0.022 * S, 0);
    animGroup.add(velvetPad);

    const plaqueBezel = markNamedPart(makeMesh(
        'kalimba_plaque_bezel',
        makeRoundedBox(0.34 * S, 0.082 * S, 0.036 * S, 0.009 * S, 2, 2.5),
        matBrass
    ));
    mountOnBounds(plaqueBezel, plinth, '+z', 0.010 * S, [0, -0.004 * S, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_kalimba_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C1412';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#FFF3DC';
        ctx2d.font = 'bold 40px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MAHOGANY KALIMBA', w * 0.5, h * 0.38, w - 56);
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = '600 24px sans-serif';
        ctx2d.fillText(`${numTines}-KEY ACOUSTIC · C MAJOR`, w * 0.5, h * 0.72, w - 64);
    }, {
        width: 512, height: 160, roughness: 0.30, metalness: 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });
    mountSurfaceDecal('kalimba_plaque_face', plaqueBezel, matPlaque, [0.29 * S, 0.058 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Twin curved cradle arms supporting the kalimba body
    const cradlePts = [
        [-0.14 * S, 0.0],
        [0.14 * S, 0.0],
        [0.15 * S, 0.06 * S],
        [0.11 * S, 0.14 * S],
        [0.06 * S, 0.08 * S],
        [-0.08 * S, 0.09 * S],
        [-0.13 * S, 0.36 * S],
        [-0.18 * S, 0.35 * S],
        [-0.16 * S, 0.06 * S]
    ];
    const cradleGeo = makeBeveledExtrude(cradlePts, 0.036 * S, 0.007 * S, {
        axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
    });
    const cradleX = L.bodyWBot * 0.28;
    for (const sgn of [-1, 1]) {
        const arm = markNamedPart(makeMesh(`kalimba_cradle_arm_${sgn > 0 ? 'l' : 'r'}`, cradleGeo, matTrim));
        arm.position.set(sgn * cradleX, L.plinthH + 0.022 * S, -0.02 * S);
        animGroup.add(arm);
    }
    cradleGeo.dispose();

    makeStrutBetween(
        'kalimba_cradle_crossbar',
        [-cradleX, L.plinthH + 0.26 * S, -0.17 * S],
        [cradleX, L.plinthH + 0.26 * S, -0.17 * S],
        0.014 * S, matBrass, { parent: animGroup, embed: 0.016 * S }
    );

    // ---- 2. Kalimba Soundbox Body (Zeroed Pivot + Reclined Gallery Offset) ----
    const bodyPivot = markNamedPart(mountPivotAtLocal('kalimba_body_pivot', animGroup, [0, L.bodyBaseY, -0.01 * S], {
        role: 'instrument_body', order: 'YXZ', axes: ['x', 'y'],
        limitsDeg: { x: [-15, 15], y: [-30, 30] }
    }));
    const bodyOff = makeOffsetGroup(bodyPivot, 'kalimba_body_offset', { rot: [L.bodyTiltX, 0, 0] });

    const hwT = L.bodyWTop * 0.5;
    const hwB = L.bodyWBot * 0.5;
    const hwW = (hwT + hwB) * 0.485;
    const bodyPts = [
        [-hwB * 0.88, 0.0],
        [hwB * 0.88, 0.0],
        [hwB, L.bodyH * 0.16],
        [hwW, L.bodyH * 0.54],
        [hwT, L.bodyH * 0.86],
        [hwT * 0.86, L.bodyH],
        [-hwT * 0.86, L.bodyH],
        [-hwT, L.bodyH * 0.86],
        [-hwW, L.bodyH * 0.54],
        [-hwB, L.bodyH * 0.16]
    ];
    const bodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bodyPts, L.bodyD, 0.024 * S, {
        axis: 'z', cornerRadius: 0.055 * S, bevelSegments: 3
    }));
    const bodyMesh = markNamedPart(makeMesh('kalimba_soundbox', bodyGeo, matWood));
    bodyOff.add(bodyMesh);

    const frontZ = L.bodyD * 0.5;
    const backZ = -L.bodyD * 0.5;

    // Ergonomic side thumb-grip wood inlays
    const gripGeo = makeRoundedBox(0.022 * S, L.bodyH * 0.34, L.bodyD * 0.62, 0.008 * S, 2, 2.4);
    for (const sgn of [-1, 1]) {
        const grip = makeMesh(`kalimba_side_inlay_${sgn > 0 ? 'l' : 'r'}`, gripGeo, matTrim);
        grip.position.set(sgn * (hwW + 0.002 * S), L.bodyH * 0.44, 0);
        grip.rotation.z = sgn * 0.07;
        bodyOff.add(grip);
    }
    gripGeo.dispose();

    // ---- 3. Central Soundhole, Carved Rosette & Acoustic Core ----
    const soundY = L.bodyH * 0.40;
    const bezelProfile = [
        [L.rSoundhole * 0.94, 0],
        [L.rSoundhole * 1.18, 0],
        [L.rSoundhole * 1.14, 0.016 * S],
        [L.rSoundhole * 0.96, 0.016 * S],
        [L.rSoundhole * 0.94, 0]
    ];
    const bezelGeo = makeLatheProfile(bezelProfile, 24);
    const soundholeBezel = markNamedPart(makeMesh('kalimba_soundhole_bezel', bezelGeo, matTrim));
    soundholeBezel.rotation.x = Math.PI * 0.5;
    soundholeBezel.position.set(0, soundY, frontZ - 0.004 * S);
    bodyOff.add(soundholeBezel);
    bezelGeo.dispose();

    const cavityGeo = new THREE.CylinderGeometry(L.rSoundhole * 0.96, L.rSoundhole * 0.96, 0.024 * S, 24);
    const soundholeCavity = makeMesh('kalimba_soundhole_cavity', cavityGeo, matCavity);
    soundholeCavity.rotation.x = Math.PI * 0.5;
    soundholeCavity.position.set(0, soundY, frontZ - 0.008 * S);
    bodyOff.add(soundholeCavity);
    cavityGeo.dispose();

    // Rosette decorative inlay ring decal around the soundhole
    const matRosette = makeCanvasDecal('mat_kalimba_rosette_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#F5DEC0';
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        const petals = 16;
        for (let i = 0; i < petals; i++) {
            const ang = (i / petals) * Math.PI * 2;
            const rx = cx + Math.cos(ang) * w * 0.435;
            const ry = cy + Math.sin(ang) * h * 0.435;
            ctx2d.fillStyle = i % 2 === 0 ? pal.brass : '#FFF1D6';
            ctx2d.beginPath();
            ctx2d.arc(rx, ry, 7, 0, Math.PI * 2);
            ctx2d.fill();
        }
        // Cut out inner soundhole transparency
        ctx2d.globalCompositeOperation = 'destination-out';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.35, 0, Math.PI * 2);
        ctx2d.fill();
    }, { size: 512, clipCircle: true, roughness: 0.42, metalness: 0.20, alphaTest: 0.25 });
    mountSurfaceDecal('kalimba_rosette_inlay', bodyMesh, matRosette, [L.rSoundhole * 2.95, L.rSoundhole * 2.95], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S,
        offsetUV: [0, soundY - L.bodyH * 0.5], parent: bodyOff
    });

    // Subtle glowing acoustic resonance emblem seated inside the soundhole
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', bodyOff, [0, soundY, frontZ + 0.006 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 8, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const waveRingGeo = new THREE.TorusGeometry(L.rSoundhole * 0.52, 0.008 * S, 8, 20);
    const waveRing = makeMesh('kalimba_acoustic_core_ring', waveRingGeo, matGlow, false);
    corePivot.add(waveRing);
    waveRingGeo.dispose();

    // ---- 4. Bridge Assembly: Bolster, Z-Bracket, Tension Screws & Saddle Rod ----
    const bridgeW = L.bodyWTop * 0.86;
    const bolsterY = L.bodyH * 0.855;
    const zBarY = L.bodyH * 0.810;
    const saddleY = L.bodyH * 0.742;

    const bolster = markNamedPart(makeMesh(
        'kalimba_rear_bolster',
        bakeConvexEdgeHighlight(makeRoundedBox(bridgeW, 0.030 * S, 0.026 * S, 0.006 * S, 2, 2.4)),
        matTrim
    ));
    bolster.position.set(0, bolsterY, frontZ + 0.009 * S);
    bodyOff.add(bolster);

    const zBracket = markNamedPart(makeMesh(
        'kalimba_z_bracket',
        bakeConvexEdgeHighlight(makeRoundedBox(bridgeW + 0.012 * S, 0.036 * S, 0.034 * S, 0.006 * S, 2, 2.5)),
        matBrass
    ));
    zBracket.position.set(0, zBarY, frontZ + 0.022 * S);
    bodyOff.add(zBracket);

    const screwGeo = makeLatheProfile([
        [0, 0], [L.rScrew * 0.65, 0], [L.rScrew * 0.65, 0.010 * S],
        [L.rScrew, 0.012 * S], [L.rScrew * 0.92, 0.022 * S], [0, 0.025 * S]
    ], 10);
    for (let i = 0; i < 5; i++) {
        const t = i / 4;
        const sx = (t - 0.5) * (bridgeW * 0.86);
        const screw = makeMesh(`kalimba_bridge_screw_${i + 1}`, screwGeo, matTine);
        screw.rotation.x = Math.PI * 0.5;
        screw.position.set(sx, zBarY, frontZ + 0.032 * S);
        bodyOff.add(screw);
    }
    screwGeo.dispose();

    const frontSaddleBase = markNamedPart(makeMesh(
        'kalimba_front_saddle_wood',
        makeRoundedBox(bridgeW, 0.032 * S, 0.024 * S, 0.005 * S, 2, 2.4),
        matTrim
    ));
    frontSaddleBase.position.set(0, saddleY, frontZ + 0.008 * S);
    bodyOff.add(frontSaddleBase);

    const saddleRodGeo = new THREE.CylinderGeometry(L.rRod, L.rRod, bridgeW + 0.018 * S, 10);
    const saddleRod = markNamedPart(makeMesh('kalimba_saddle_rod', saddleRodGeo, matBrass));
    saddleRod.rotation.z = Math.PI * 0.5;
    saddleRod.position.set(0, saddleY, frontZ + 0.022 * S);
    bodyOff.add(saddleRod);
    saddleRodGeo.dispose();

    // ---- 5. Tuned Spring-Steel Tines (11 / 17 / 21 V-Progression) ----
    const halfN = Math.floor(numTines / 2);
    const tineSpanW = bridgeW * 0.88;
    const tineStepX = tineSpanW / (numTines - 1);
    const tineRadius = Math.min(tineStepX * 0.36, 0.014 * S);

    for (let idx = 0; idx < numTines; idx++) {
        const offsetIdx = idx - halfN;
        const absRatio = Math.abs(offsetIdx) / Math.max(1, halfN);
        const tx = offsetIdx * tineStepX;
        const tineLen = (0.43 - absRatio * 0.21) * S;
        const tipY = saddleY - tineLen;

        const pts = [
            [tx, bolsterY + 0.014 * S, frontZ + 0.020 * S],
            [tx, zBarY, frontZ + 0.020 * S],
            [tx, saddleY, frontZ + 0.035 * S],
            [tx, saddleY - tineLen * 0.65, frontZ + 0.036 * S],
            [tx, tipY + 0.022 * S, frontZ + 0.039 * S],
            [tx, tipY, frontZ + 0.056 * S]
        ];
        const tineGeo = makeTaperedTube(pts, tineRadius, 12, 6, {
            profile: 'rect', aspect: 0.24, widthHint: [1, 0, 0], capEnds: true
        });
        const tineMesh = makeMesh(`kalimba_tine_${idx + 1}`, tineGeo, matTine);
        bodyOff.add(tineMesh);
        tineGeo.dispose();
    }

    // ---- 6. Back-3/4 Polish: Recessed Acoustic Seam & Dual Vibrato Ports ----
    const rearPanel = markNamedPart(makeMesh(
        'kalimba_rear_panel',
        makeRecessedPanel(L.bodyWTop * 0.78, L.bodyH * 0.66, 0.026 * S, 0.028 * S, 0.012 * S, 0.005 * S),
        matTrim
    ));
    rearPanel.rotation.y = Math.PI;
    rearPanel.position.set(0, L.bodyH * 0.48, backZ + 0.008 * S);
    bodyOff.add(rearPanel);

    const vibBezelGeo = makeLatheProfile([
        [L.rVibrato * 0.90, 0],
        [L.rVibrato * 1.18, 0],
        [L.rVibrato * 1.12, 0.012 * S],
        [L.rVibrato * 0.92, 0.012 * S],
        [L.rVibrato * 0.90, 0]
    ], 16);
    const vibCavGeo = new THREE.CylinderGeometry(L.rVibrato * 0.92, L.rVibrato * 0.92, 0.018 * S, 16);
    for (const sgn of [-1, 1]) {
        const vx = sgn * (L.bodyWTop * 0.23);
        const vy = L.bodyH * 0.56;
        const vibBezel = makeMesh(`kalimba_vibrato_bezel_${sgn > 0 ? 'l' : 'r'}`, vibBezelGeo, matBrass);
        vibBezel.rotation.x = -Math.PI * 0.5;
        vibBezel.position.set(vx, vy, backZ + 0.004 * S);
        const vibCav = makeMesh(`kalimba_vibrato_cavity_${sgn > 0 ? 'l' : 'r'}`, vibCavGeo, matCavity);
        vibCav.rotation.x = Math.PI * 0.5;
        vibCav.position.set(vx, vy, backZ + 0.008 * S);
        bodyOff.add(vibBezel, vibCav);
    }
    vibBezelGeo.dispose();
    vibCavGeo.dispose();

    // ---- 7. Optional Accessory Kit: Tuning Hammer & Skinned Wrist Lanyard ----
    if (hasAccessoryKit) {
        const hx = L.plinthW * 0.29;
        const hz = L.plinthD * 0.22;
        const hy = L.plinthH + 0.048 * S;

        // Twin tiny cradle pegs on plinth for tuning hammer (zero floating)
        const pegGeo = makeRoundedBox(0.020 * S, 0.026 * S, 0.028 * S, 0.005 * S, 1, 2.4);
        for (const ox of [-0.07 * S, 0.05 * S]) {
            const peg = makeMesh(`kalimba_hammer_peg_${ox < 0 ? 'a' : 'b'}`, pegGeo, matTrim);
            peg.position.set(hx + ox, L.plinthH + 0.032 * S, hz);
            animGroup.add(peg);
        }
        pegGeo.dispose();

        const handleGeo = makeLatheProfile([
            [0, 0], [0.014 * S, 0.006 * S], [0.018 * S, 0.05 * S],
            [0.013 * S, 0.16 * S], [0.011 * S, 0.23 * S], [0, 0.235 * S]
        ], 10);
        const hammerHandle = markNamedPart(makeMesh('kalimba_tuning_hammer_handle', handleGeo, matWood));
        hammerHandle.rotation.set(0, 0.18, -Math.PI * 0.5);
        hammerHandle.position.set(hx - 0.12 * S, hy, hz + 0.016 * S);
        animGroup.add(hammerHandle);
        handleGeo.dispose();

        const hammerHead = markNamedPart(makeMesh(
            'kalimba_tuning_hammer_head',
            bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.034 * S, 0.135 * S, 0.008 * S, 2, 2.5)),
            matBrass
        ));
        hammerHead.position.set(hx + 0.095 * S, hy, hz - 0.018 * S);
        hammerHead.rotation.y = 0.18;
        animGroup.add(hammerHead);

        // Brass side eyelet + skinned woven wrist lanyard tassel on right flank
        const eyeletX = -(hwW + 0.006 * S);
        const eyeletY = L.bodyH * 0.22;
        const eyeletGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 8, 14);
        const eyelet = makeMesh('kalimba_lanyard_eyelet', eyeletGeo, matBrass);
        eyelet.rotation.y = Math.PI * 0.5;
        eyelet.position.set(eyeletX, eyeletY, 0);
        bodyOff.add(eyelet);
        eyeletGeo.dispose();

        const tasselPts = [
            [eyeletX - 0.008 * S, eyeletY - 0.012 * S, 0],
            [eyeletX - 0.048 * S, eyeletY - 0.095 * S, 0.012 * S],
            [eyeletX - 0.068 * S, eyeletY - 0.195 * S, 0.024 * S],
            [eyeletX - 0.078 * S, eyeletY - 0.285 * S, 0.030 * S]
        ];
        const tasselRig = makeSkinnedTube(
            'kalimba_lanyard_tassel',
            tasselPts,
            [L.rTassel * 0.65, L.rTassel * 0.72, L.rTassel * 1.15, L.rTassel * 1.45],
            matCord,
            { boneCount: 3, bonePrefix: 'tassel', parent: bodyOff, pinRoot: true, tubularSeg: 12, radialSeg: 8 }
        );
        const beadGeo = new THREE.SphereGeometry(L.rTassel * 1.35, 10, 8);
        const tasselBead = makeMesh('kalimba_tassel_bead', beadGeo, matBrass);
        tasselBead.position.set(0, -0.025 * S, 0);
        tasselRig.bones[1].add(tasselBead);
        beadGeo.dispose();
    }

    // ---- 8. Sockets, Colliders & Finalization ----
    addSocket('label_anchor', animGroup, [0, L.bodyBaseY + L.bodyH + 0.16 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status']
    });
    addAutoCollider(animGroup, { name: 'col_kalimba_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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