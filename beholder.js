// Asset: beholder | Pack: mecha_kaiju | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (aquatic_flyer) | Floating Arcane Eye Tyrant

export const meta = {
    id: 'beholder',
    name: 'Arcane Eye Tyrant Beholder',
    pack: 'mecha_kaiju',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['floating_creature', 'eyestalk_beam_caster', 'antimagic_gaze'],
    sceneTags: ['beholder', 'aberration', 'monster', 'floating', 'eyestalks', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_violet', options: ['abyssal_violet', 'crimson_tyrant', 'jade_eldritch'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        eyestalkCount: { type: 'number', group: 'structure', default: 8, min: 6, max: 10, step: 2 },
        hasCrownHorns: { type: 'boolean', group: 'structure', default: true },
        jawOpen: { type: 'number', group: 'proportion', default: 0.35, min: 0.05, max: 0.75, step: 0.10 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Abyssal Eye Tyrant', values: { colorway: 'abyssal_violet', accentColor: '', eyestalkCount: 8, hasCrownHorns: true, jawOpen: 0.35, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Gazer Hatchling', values: { colorway: 'jade_eldritch', accentColor: '', eyestalkCount: 6, hasCrownHorns: false, jawOpen: 0.15, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Dread Tyrant', values: { colorway: 'crimson_tyrant', accentColor: '', eyestalkCount: 10, hasCrownHorns: true, jawOpen: 0.55, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Antimagic Surge', values: { colorway: 'abyssal_violet', accentColor: '#00E5FF', eyestalkCount: 8, hasCrownHorns: true, jawOpen: 0.65, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Overseer', values: { colorway: 'crimson_tyrant', accentColor: '#FF9E2C', eyestalkCount: 10, hasCrownHorns: false, jawOpen: 0.25, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['mimic_treasure_chest', 'gelatinous_cube', 'dungeon_stone_arch', 'arcane_spell_tome'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        makeSmoothBlob, makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeRoundedBox,
        makeSkinnedTube, buildStylizedEye, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_violet', 'crimson_tyrant', 'jade_eldritch'], 'abyssal_violet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const eyestalkCount = clampInt(options.eyestalkCount, 6, 10, 8);
    const hasCrownHorns = options.hasCrownHorns !== undefined ? Boolean(options.hasCrownHorns) : true;
    const jawOpen = clamp(options.jawOpen, 0.05, 0.75, 0.35);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, eyestalkCount, hasCrownHorns, jawOpen, nightMode, scale: S });

    const PALETTES = {
        abyssal_violet: { body: '#5A3678', chitin: '#38214F', trim: '#7D4EA3', oral: '#2A0E1B', tongue: '#B83A5E', glow: '#FF3B6B' },
        crimson_tyrant: { body: '#8C2D38', chitin: '#4F1820', trim: '#B8474F', oral: '#260B12', tongue: '#D95D6F', glow: '#FF9E2C' },
        jade_eldritch: { body: '#2B6E5C', chitin: '#19453B', trim: '#47947D', oral: '#1D1224', tongue: '#C74A68', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_violet;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rBody: 0.44 * S,
        rCentralEye: 0.165 * S,
        eyeY: 0.105 * S,
        eyeZ: 0.365 * S,
        jawY: -0.175 * S,
        jawZ: 0.135 * S,
        jawOpenRad: jawOpen * 0.72,
        rStalkEye: 0.052 * S,
        stalkLen: 0.56 * S,
        tailLen: 0.52 * S,
        eyestalkCount,
        hasCrownHorns
    });

    const matBody = makeMat('mat_beholder_body', 'organic_skin', { color: pal.body, roughness: 0.46, metalness: 0.04, microKind: 'hide_wrinkle' });
    const matChitin = makeMat('mat_beholder_chitin', 'secondary_trim', { color: pal.chitin, roughness: 0.62, metalness: 0.06, microKind: 'scales' });
    const matTrim = makeMat('mat_beholder_trim', 'organic_skin', { color: pal.trim, roughness: 0.48, metalness: 0.03 });
    const matOral = makeMat('mat_beholder_oral', 'organic_skin', { color: pal.oral, roughness: 0.88, metalness: 0.01 });
    const matTongue = makeMat('mat_beholder_tongue', 'organic_skin', { color: pal.tongue, roughness: 0.42, metalness: 0.02 });
    const matBone = makeMat('mat_beholder_bone', 'stone_mineral', { color: '#F0E4CC', roughness: 0.72, metalness: 0.03, microKind: 'horn_bone' });
    const matBrass = makeMat('mat_beholder_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.86 });
    const matSclera = makeMat('mat_beholder_sclera', 'glass_clear', { color: '#FFF6E5', roughness: 0.12, metalness: 0.08 });
    const matPupil = makeMat('mat_beholder_pupil', 'glass_clear', { color: '#140C1C', roughness: 0.08, metalness: 0.14 });
    const matGlow = makeMat('mat_beholder_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const decalRuneMat = makeCanvasDecal('mat_beholder_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.42;
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.025;
        ctx.beginPath();
        ctx.ellipse(cx, cy, rad * 0.68, rad * 0.36, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.ellipse(cx, cy, rad * 0.14, rad * 0.32, 0, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.22, metalness: 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_violet;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_beholder_body) matByName.mat_beholder_body.color.set(p.body);
        if (matByName.mat_beholder_chitin) matByName.mat_beholder_chitin.color.set(p.chitin);
        if (matByName.mat_beholder_trim) matByName.mat_beholder_trim.color.set(p.trim);
        if (matByName.mat_beholder_oral) matByName.mat_beholder_oral.color.set(p.oral);
        if (matByName.mat_beholder_tongue) matByName.mat_beholder_tongue.color.set(p.tongue);
        if (matByName.mat_beholder_glow) {
            matByName.mat_beholder_glow.color.set(g);
            setDayEmissive(matByName.mat_beholder_glow, g, 0.42);
            setNightEmissive(matByName.mat_beholder_glow, g, 1.65);
        }
        if (matByName.mat_beholder_rune_decal) {
            setDayEmissive(matByName.mat_beholder_rune_decal, g, 0.28);
            setNightEmissive(matByName.mat_beholder_rune_decal, g, 1.25);
        }
    });

    // 1. Root Bone Pivot & Sculpted Armored Orb Body
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-22, 22] }
    }));

    const bodyGeo = makeSmoothBlob(L.rBody, { wSeg: 24, hSeg: 18, amp: 0.028, freq: 2.8, scaleX: 1.04, scaleY: 0.98, scaleZ: 1.02, seed: 42 });
    const bodyMesh = markNamedPart(makeMesh('beholder_orb_body', bodyGeo, matBody));
    bodyPivot.add(bodyMesh);
    bodyGeo.dispose();

    // Overlapping dorsal & posterior carapace armor plates
    const carapaceConfigs = [
        { name: 'carapace_crown', w: 0.36 * S, h: 0.24 * S, y: 0.36 * S, z: -0.04 * S, rx: -Math.PI * 0.46, curvX: 2.1 / S, curvY: 1.5 / S },
        { name: 'carapace_occipital', w: 0.42 * S, h: 0.28 * S, y: 0.20 * S, z: -0.34 * S, rx: -Math.PI * 0.16, curvX: 2.0 / S, curvY: 1.4 / S },
        { name: 'carapace_rear_mid', w: 0.44 * S, h: 0.26 * S, y: -0.02 * S, z: -0.41 * S, rx: 0.06, curvX: 1.9 / S, curvY: 1.3 / S },
        { name: 'carapace_rear_low', w: 0.34 * S, h: 0.22 * S, y: -0.24 * S, z: -0.32 * S, rx: 0.42, curvX: 2.1 / S, curvY: 1.4 / S }
    ];
    let rearHostMesh = bodyMesh;
    for (const cfg of carapaceConfigs) {
        const pGeo = makeCurvedPatch(cfg.w, cfg.h, 0.028 * S, cfg.curvX, cfg.curvY, { segX: 8, segY: 6, oval: 0.72 });
        const pMesh = makeMesh(cfg.name, pGeo, matChitin);
        pMesh.position.set(0, cfg.y, cfg.z);
        pMesh.rotation.set(cfg.rx, Math.PI, 0);
        bodyPivot.add(pMesh);
        if (cfg.name === 'carapace_rear_mid') rearHostMesh = pMesh;
        pGeo.dispose();
    }

    // Rear arcane sigil medallion & glowing dorsal spine crests (back_34 polish)
    const medGeo = makeLatheProfile([
        [0, 0], [0.105 * S, 0], [0.112 * S, 0.014 * S], [0.095 * S, 0.028 * S], [0, 0.028 * S]
    ], 14);
    const medMesh = markNamedPart(makeMesh('beholder_rear_medallion', medGeo, matBrass));
    medMesh.rotation.x = -Math.PI * 0.5;
    medMesh.position.set(0, -0.01 * S, -L.rBody * 0.99);
    bodyPivot.add(medMesh);
    medGeo.dispose();
    mountSurfaceDecal('beholder_rear_sigil', medMesh, decalRuneMat, [0.165 * S, 0.165 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: bodyPivot
    });

    for (let i = 0; i < 4; i++) {
        const ang = 0.25 + i * 0.42;
        const sy = Math.cos(ang) * L.rBody * 0.94;
        const sz = -Math.sin(ang) * L.rBody * 0.94;
        const spineGeo = makeLatheProfile([
            [0, 0], [0.036 * S, 0.008 * S], [0.026 * S, 0.055 * S], [0.010 * S, 0.105 * S], [0, 0.12 * S]
        ], 7);
        const spine = makeMesh(`dorsal_spine_${i + 1}`, spineGeo, i % 2 === 0 ? matBone : matChitin);
        spine.position.set(0, sy, sz);
        spine.rotation.x = -ang - 0.12;
        bodyPivot.add(spine);
        spineGeo.dispose();
    }

    // 2. Hero Central Cyclopean Eye & Orbital Socket
    const socketGeo = makeLatheProfile([
        [0.145 * S, -0.045 * S], [0.228 * S, -0.045 * S], [0.242 * S, 0.012 * S],
        [0.215 * S, 0.052 * S], [0.172 * S, 0.044 * S], [0.145 * S, 0.008 * S], [0.145 * S, -0.045 * S]
    ], 20);
    const socketMesh = markNamedPart(makeMesh('central_eye_socket', socketGeo, matTrim));
    socketMesh.rotation.x = Math.PI * 0.5;
    socketMesh.position.set(0, L.eyeY, L.eyeZ - 0.012 * S);
    bodyPivot.add(socketMesh);
    socketGeo.dispose();

    const centralEyePivot = markNamedPart(mountPivotAtLocal('central_eye_pivot', bodyPivot, [0, L.eyeY, L.eyeZ], {
        role: 'eye_look', order: 'YXZ', axes: ['x', 'y'],
        limitsDeg: { x: [-22, 22], y: [-28, 28] }
    }));

    const mainEye = buildStylizedEye('beholder_central_eye', {
        radius: L.rCentralEye,
        irisColor: glowHex,
        scleraColor: '#FFF6E5',
        pupilShape: 'slit',
        highlightStyle: 'anime_dual',
        depthScale: 0.92,
        showLash: false,
        showEyelid: true,
        eyelidColor: pal.chitin,
        skinMat: matChitin
    });
    centralEyePivot.add(mainEye.group);

    // Subtle localized glowing antimagic iris ring
    const irisHaloGeo = new THREE.TorusGeometry(L.rCentralEye * 0.54, 0.011 * S, 8, 20);
    const irisHalo = makeMesh('central_eye_arcane_ring', irisHaloGeo, matGlow, false);
    irisHalo.position.set(0, 0, L.rCentralEye * 0.80);
    centralEyePivot.add(irisHalo);
    irisHaloGeo.dispose();

    // Heavy furrowed brow arch + asymmetric brass riveted brow plate (Hero Asymmetry)
    const browGeo = makeTaperedTube([
        [-0.25 * S, L.eyeY + 0.08 * S, L.eyeZ - 0.03 * S],
        [-0.14 * S, L.eyeY + 0.21 * S, L.eyeZ + 0.05 * S],
        [0, L.eyeY + 0.175 * S, L.eyeZ + 0.08 * S],
        [0.14 * S, L.eyeY + 0.21 * S, L.eyeZ + 0.05 * S],
        [0.25 * S, L.eyeY + 0.08 * S, L.eyeZ - 0.03 * S]
    ], [0.028 * S, 0.048 * S, 0.044 * S, 0.048 * S, 0.028 * S], 14, 8, { profile: 'd_trim', normalHint: [0, 0, 1] });
    bodyPivot.add(markNamedPart(makeMesh('beholder_brow_ridge', browGeo, matChitin)));
    browGeo.dispose();

    // Asymmetric left (+X) brass battle-scarred brow clasp with rivets
    const scarPlateGeo = makeCurvedPatch(0.11 * S, 0.065 * S, 0.014 * S, 2.2 / S, 0.8 / S, { segX: 6, segY: 4, oval: 0.35 });
    const scarPlate = makeMesh('brow_brass_clasp_l', scarPlateGeo, matBrass);
    scarPlate.position.set(0.165 * S, L.eyeY + 0.215 * S, L.eyeZ + 0.055 * S);
    scarPlate.rotation.set(-0.28, 0.38, -0.22);
    bodyPivot.add(scarPlate);
    scarPlateGeo.dispose();

    for (const rxOff of [-0.032 * S, 0.032 * S]) {
        const revGeo = new THREE.SphereGeometry(0.010 * S, 6, 6);
        const rev = makeMesh(`brow_rivet_${rxOff > 0 ? 'a' : 'b'}`, revGeo, matBrass);
        rev.position.set(rxOff, 0, 0.010 * S);
        scarPlate.add(rev);
        revGeo.dispose();
    }

    // Asymmetric right (-X) pierced cheek talisman ring
    const cheekRingGeo = new THREE.TorusGeometry(0.052 * S, 0.012 * S, 8, 16);
    const cheekRing = makeMesh('cheek_talisman_ring_r', cheekRingGeo, matBrass);
    cheekRing.position.set(-0.34 * S, -0.06 * S, 0.28 * S);
    cheekRing.rotation.set(0.25, -0.68, 0.15);
    bodyPivot.add(cheekRing);
    cheekRingGeo.dispose();

    // Optional Crown & Brow Horns (structure knob)
    if (L.hasCrownHorns) {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const hornGeo = makeTaperedTube([
                [sgn * 0.19 * S, L.eyeY + 0.18 * S, L.eyeZ - 0.04 * S],
                [sgn * 0.30 * S, L.eyeY + 0.29 * S, L.eyeZ + 0.05 * S],
                [sgn * 0.34 * S, L.eyeY + 0.39 * S, L.eyeZ - 0.01 * S]
            ], [0.042 * S, 0.026 * S, 0.005 * S], 10, 8);
            bodyPivot.add(markNamedPart(makeMesh(`brow_horn_${tag}`, hornGeo, matBone)));
            hornGeo.dispose();

            const cheekSpikeGeo = makeTaperedTube([
                [sgn * 0.34 * S, -0.02 * S, 0.16 * S],
                [sgn * 0.46 * S, -0.06 * S, 0.21 * S],
                [sgn * 0.52 * S, -0.03 * S, 0.25 * S]
            ], [0.032 * S, 0.018 * S, 0.004 * S], 8, 6);
            bodyPivot.add(makeMesh(`cheek_horn_${tag}`, cheekSpikeGeo, matBone));
            cheekSpikeGeo.dispose();
        }
    }

    // 3. Gaping Fanged Maw & Articulated Lower Jaw
    const oralGeo = makeRoundedBox(0.42 * S, 0.20 * S, 0.24 * S, 0.07 * S, 2, 2.2);
    const oralMesh = makeMesh('beholder_oral_cavity', oralGeo, matOral);
    oralMesh.position.set(0, L.jawY + 0.03 * S, L.jawZ + 0.12 * S);
    bodyPivot.add(oralMesh);
    oralGeo.dispose();

    const upperLipGeo = makeTaperedTube([
        [-0.25 * S, L.jawY + 0.02 * S, L.jawZ + 0.12 * S],
        [-0.14 * S, L.jawY + 0.095 * S, L.jawZ + 0.24 * S],
        [0, L.jawY + 0.115 * S, L.jawZ + 0.275 * S],
        [0.14 * S, L.jawY + 0.095 * S, L.jawZ + 0.24 * S],
        [0.25 * S, L.jawY + 0.02 * S, L.jawZ + 0.12 * S]
    ], [0.028 * S, 0.036 * S, 0.038 * S, 0.036 * S, 0.028 * S], 12, 8);
    bodyPivot.add(markNamedPart(makeMesh('beholder_upper_lip', upperLipGeo, matTrim)));
    upperLipGeo.dispose();

    // Upper fangs (6 chunky curved teeth)
    const upperFangAngles = [-0.62, -0.38, -0.14, 0.14, 0.38, 0.62];
    for (let i = 0; i < upperFangAngles.length; i++) {
        const a = upperFangAngles[i];
        const isCanine = i === 1 || i === 4;
        const fLen = (isCanine ? 0.105 : 0.076) * S;
        const rFang = (isCanine ? 0.022 : 0.017) * S;
        const fGeo = makeLatheProfile([
            [0, 0], [rFang, 0.008 * S], [rFang * 0.68, fLen * 0.55], [rFang * 0.22, fLen * 0.88], [0, fLen]
        ], 7);
        const fang = makeMesh(`upper_fang_${i + 1}`, fGeo, matBone);
        fang.position.set(Math.sin(a) * 0.22 * S, L.jawY + 0.095 * S - Math.abs(a) * 0.05 * S, L.jawZ + 0.11 * S + Math.cos(a) * 0.155 * S);
        fang.rotation.set(Math.PI + 0.14, 0, a * 0.18 + (rand() - 0.5) * 0.08);
        bodyPivot.add(fang);
        fGeo.dispose();
    }

    // Articulated Jaw Pivot (Zeroed Rest Pose; preview angle sunk into jaw_offset)
    const jawPivot = markNamedPart(mountPivotAtLocal('jaw_pivot', bodyPivot, [0, L.jawY, L.jawZ], {
        role: 'jaw_open', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 48] }
    }));
    const jawOffset = makeOffsetGroup(jawPivot, 'jaw_offset', [L.jawOpenRad, 0, 0], [0, 0, 0]);

    const mandibleGeo = makeTaperedTube([
        [-0.24 * S, 0.01 * S, 0.08 * S],
        [-0.15 * S, -0.055 * S, 0.22 * S],
        [0, -0.075 * S, 0.265 * S],
        [0.15 * S, -0.055 * S, 0.22 * S],
        [0.24 * S, 0.01 * S, 0.08 * S]
    ], [0.036 * S, 0.048 * S, 0.056 * S, 0.048 * S, 0.036 * S], 12, 8);
    jawOffset.add(markNamedPart(makeMesh('beholder_lower_jaw', mandibleGeo, matBody)));
    mandibleGeo.dispose();

    const chinPlateGeo = makeRoundedBox(0.22 * S, 0.09 * S, 0.16 * S, 0.032 * S, 2, 2.3, 0.85);
    const chinPlate = makeMesh('beholder_chin_chitin', chinPlateGeo, matChitin);
    chinPlate.position.set(0, -0.082 * S, 0.18 * S);
    jawOffset.add(chinPlate);
    chinPlateGeo.dispose();

    const tongueGeo = makeTaperedTube([
        [0, -0.025 * S, 0.05 * S],
        [0, -0.008 * S, 0.16 * S],
        [0.012 * S, -0.022 * S, 0.245 * S]
    ], [0.048 * S, 0.042 * S, 0.020 * S], 8, 8, { profile: 'ribbon', aspect: 0.45, normalHint: [0, 1, 0] });
    jawOffset.add(makeMesh('beholder_tongue', tongueGeo, matTongue));
    tongueGeo.dispose();

    // Lower fangs (5 teeth alternating with upper fangs)
    const lowerFangAngles = [-0.50, -0.25, 0, 0.25, 0.50];
    for (let i = 0; i < lowerFangAngles.length; i++) {
        const a = lowerFangAngles[i];
        const isCenter = i === 0 || i === 4;
        const fLen = (isCenter ? 0.088 : 0.068) * S;
        const rFang = (isCenter ? 0.020 : 0.016) * S;
        const fGeo = makeLatheProfile([
            [0, 0], [rFang, 0.008 * S], [rFang * 0.65, fLen * 0.58], [rFang * 0.20, fLen * 0.90], [0, fLen]
        ], 7);
        const fang = makeMesh(`lower_fang_${i + 1}`, fGeo, matBone);
        fang.position.set(Math.sin(a) * 0.20 * S, -0.045 * S + Math.abs(a) * 0.04 * S, 0.09 * S + Math.cos(a) * 0.155 * S);
        fang.rotation.set(-0.18, 0, -a * 0.15 + (rand() - 0.5) * 0.08);
        jawOffset.add(fang);
        fGeo.dispose();
    }

    // 4. Lateral Cheek Tendril-Fins (fin_l_pivot / fin_r_pivot for aquatic_flyer contract)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const finPivot = markNamedPart(mountPivotAtLocal(`fin_${side}_pivot`, bodyPivot, [sgn * L.rBody * 0.88, -0.08 * S, -0.04 * S], {
            role: 'pectoral_fin', order: 'XYZ', axes: ['y', 'z'], limitsDeg: { y: [-28, 28], z: [-24, 24] }
        }));
        const finGeo = makeTaperedTube([
            [-sgn * 0.03 * S, 0, 0],
            [sgn * 0.14 * S, -0.03 * S, -0.08 * S],
            [sgn * 0.26 * S, -0.10 * S, -0.18 * S],
            [sgn * 0.22 * S, -0.18 * S, -0.24 * S]
        ], [0.046 * S, 0.036 * S, 0.024 * S, 0.008 * S], 10, 7, { profile: 'ribbon', aspect: 1.35, normalHint: [0, 1, 0] });
        finPivot.add(makeMesh(`cheek_tendril_fin_${side}`, finGeo, matChitin));
        finGeo.dispose();
    }

    // 5. Trailing Dorsal-Rear Eldritch Tail Tendril (tail_pivot -> tail_1..3_bone)
    const tailPivot = markNamedPart(makeBonePivot('tail_pivot', bodyPivot, [0, -0.26 * S, -L.rBody * 0.78], {
        role: 'tail_swim', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 25], y: [-35, 35] }
    }));
    const tailRig = makeSkinnedTube('beholder_rear_tendril', [
        [0, 0.02 * S, 0.05 * S],
        [0, -0.06 * S, -L.tailLen * 0.35],
        [0.03 * S, -0.16 * S, -L.tailLen * 0.72],
        [-0.02 * S, -0.12 * S, -L.tailLen]
    ], [0.052 * S, 0.038 * S, 0.024 * S, 0.012 * S], matChitin, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, tubularSeg: 12, radialSeg: 7
    });
    for (const b of tailRig.bones) {
        registerJoint(b, { role: 'tail_swim', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 25], y: [-35, 35] } });
    }
    const tailTipGeo = makeLatheProfile([[0, -0.02 * S], [0.024 * S, 0.01 * S], [0.012 * S, 0.055 * S], [0, 0.075 * S]], 7);
    const tailTip = makeMesh('beholder_tail_barb', tailTipGeo, matGlow, false);
    tailTip.position.set(tailRig.tipLocalPos[0], tailRig.tipLocalPos[1], tailRig.tipLocalPos[2]);
    tailTip.rotation.x = -Math.PI * 0.5;
    tailRig.tipBone.add(tailTip);
    tailTipGeo.dispose();

    // 6. Crown of Articulated Skinned Eyestalks (eyestalkCount: 6, 8, or 10)
    const upVec = new THREE.Vector3(0, 1, 0);
    const stalkQuat = new THREE.Quaternion();
    const tanVec = new THREE.Vector3();

    for (let i = 0; i < L.eyestalkCount; i++) {
        const u = (i + 0.5) / L.eyestalkCount;
        // Fan azimuth around upper crown & sides, keeping central front eye clear
        const az = -Math.PI * 0.86 + u * (Math.PI * 1.72);
        const isOuter = i % 2 === 0;
        const elev = (isOuter ? 0.62 : 0.92) + Math.cos(az) * 0.10;
        const sinAz = Math.sin(az);
        const cosAz = Math.cos(az);
        const cosEl = Math.cos(elev);
        const sinEl = Math.sin(elev);

        const baseX = sinAz * cosEl * L.rBody * 0.86;
        const baseY = sinEl * L.rBody * 0.86;
        const baseZ = cosAz * cosEl * L.rBody * 0.84 - 0.04 * S;

        // Embedded fleshy collar socket at stalk root
        const colGeo = makeLatheProfile([
            [0, -0.02 * S], [0.068 * S, -0.02 * S], [0.058 * S, 0.024 * S], [0.044 * S, 0.044 * S], [0, 0.044 * S]
        ], 10);
        const colMesh = makeMesh(`eyestalk_collar_${i + 1}`, colGeo, matTrim);
        colMesh.position.set(baseX, baseY, baseZ);
        tanVec.set(baseX, baseY, baseZ).normalize();
        stalkQuat.setFromUnitVectors(upVec, tanVec);
        colMesh.quaternion.copy(stalkQuat);
        bodyPivot.add(colMesh);
        colGeo.dispose();

        // Sinuous organic 4-point curve curving outward then aiming forward (+Z)
        const lenScale = isOuter ? 1.04 : 0.88;
        const sl = L.stalkLen * lenScale;
        const curlSide = (isOuter ? 1 : -1) * 0.06 * S;
        const p0 = [baseX * 0.90, baseY * 0.90, baseZ * 0.90];
        const p1 = [baseX + sinAz * sl * 0.34 + curlSide, baseY + sl * 0.38, baseZ + cosAz * sl * 0.22];
        const p2 = [baseX + sinAz * sl * 0.68 - curlSide * 0.5, baseY + sl * 0.56, baseZ + cosAz * sl * 0.28 + 0.12 * S];
        const p3 = [baseX + sinAz * sl * 0.72, baseY + sl * 0.48, baseZ + cosAz * sl * 0.26 + 0.28 * S];

        const stalkRes = makeSkinnedTube(`eyestalk_${i + 1}`, [p0, p1, p2, p3], [0.046 * S, 0.036 * S, 0.028 * S, 0.024 * S], matBody, {
            boneCount: 3, bonePrefix: `stalk_${i + 1}`, parent: bodyPivot, tubularSeg: 10, radialSeg: 7
        });
        if (i < 2) markNamedPart(stalkRes.bones[0]);
        registerJoint(stalkRes.bones[0], {
            role: 'eyestalk_sway', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-30, 30], y: [-30, 30], z: [-25, 25] }
        });

        // Calyx cup + miniature glowing eyeball mounted on stalk tipBone
        const cupGroup = new THREE.Group();
        cupGroup.name = `eyestalk_head_${i + 1}`;
        cupGroup.position.set(stalkRes.tipLocalPos[0], stalkRes.tipLocalPos[1], stalkRes.tipLocalPos[2]);
        tanVec.set(stalkRes.tipTangent[0], stalkRes.tipTangent[1], stalkRes.tipTangent[2]).normalize();
        stalkQuat.setFromUnitVectors(upVec, tanVec);
        cupGroup.quaternion.copy(stalkQuat);
        stalkRes.tipBone.add(cupGroup);

        const cupGeo = makeLatheProfile([
            [0, -0.026 * S], [0.028 * S, -0.022 * S], [0.056 * S, 0.012 * S],
            [0.062 * S, 0.046 * S], [0.050 * S, 0.054 * S], [0.034 * S, 0.020 * S], [0, 0.012 * S]
        ], 10);
        cupGroup.add(makeMesh(`eyestalk_cup_${i + 1}`, cupGeo, matTrim));
        cupGeo.dispose();

        const miniEyeGeo = new THREE.SphereGeometry(L.rStalkEye, 10, 8);
        const miniEye = makeMesh(`eyestalk_eye_${i + 1}`, miniEyeGeo, matSclera);
        miniEye.position.set(0, 0.048 * S, 0);
        cupGroup.add(miniEye);
        miniEyeGeo.dispose();

        const miniIrisGeo = new THREE.SphereGeometry(L.rStalkEye * 0.62, 8, 6);
        const miniIris = makeMesh(`eyestalk_iris_${i + 1}`, miniIrisGeo, matGlow, false);
        miniIris.position.set(0, 0.048 * S + L.rStalkEye * 0.56, 0);
        miniIris.scale.set(1, 0.45, 1);
        cupGroup.add(miniIris);
        miniIrisGeo.dispose();

        const miniPupilGeo = new THREE.SphereGeometry(L.rStalkEye * 0.28, 6, 6);
        const miniPupil = makeMesh(`eyestalk_pupil_${i + 1}`, miniPupilGeo, matPupil, false);
        miniPupil.position.set(0, 0.048 * S + L.rStalkEye * 0.78, 0);
        miniPupil.scale.set(0.65, 0.35, 1.15);
        cupGroup.add(miniPupil);
        miniPupilGeo.dispose();
    }

    // 7. Tucked Ventral Sensory Tendrils (underbelly silhouette & zero-floating embed)
    for (const side of [-1, 1]) {
        for (const tier of [0, 1]) {
            const tx = side * (0.12 + tier * 0.12) * S;
            const tz = (-0.06 - tier * 0.14) * S;
            const vGeo = makeTaperedTube([
                [tx, -L.rBody * 0.80, tz],
                [tx * 1.18, -L.rBody * 1.06, tz - 0.06 * S],
                [tx * 0.95, -L.rBody * 1.18, tz - 0.14 * S]
            ], [0.028 * S, 0.018 * S, 0.006 * S], 8, 6);
            bodyPivot.add(makeMesh(`ventral_tendril_${side > 0 ? 'l' : 'r'}_${tier + 1}`, vGeo, matChitin));
            vGeo.dispose();
        }
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('head_top', bodyPivot, [0, L.rBody * 1.02, 0.04 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawOffset, [0, 0.01 * S, 0.26 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('custom_gaze_fx', centralEyePivot, [0, 0, L.rCentralEye * 1.05], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_breath'] });

    addAutoCollider(bodyMesh, { name: 'col_beholder_orb', type: 'sphere', parentNode: bodyPivot, layer: 'creature' });
    addAutoCollider(animGroup, { name: 'col_beholder_bounds', type: 'box', parentNode: animGroup, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: { tailLength: Number(L.tailLen.toFixed(4)) }
    });
}