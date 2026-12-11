// Asset: giant_crab | Pack: underwater | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Giant Reef Crab with 8 articulated walking legs, asymmetric crusher/cutter pincers, eyestalks & tiered reef encrustation.

export const meta = {
    id: 'giant_crab',
    name: 'Giant Reef Crab',
    pack: 'underwater',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets'],
    sceneTags: ['crab', 'crustacean', 'underwater', 'boss', 'creature', 'reef'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'coral_crimson', options: ['coral_crimson', 'abyssal_cobalt', 'jade_reef'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        carapaceWidth: { type: 'number', group: 'proportion', default: 1.28, min: 1.06, max: 1.52, step: 0.06 },
        clawScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.28, step: 0.06 },
        shellDecorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Coral King Crab', values: { colorway: 'coral_crimson', accentColor: '', carapaceWidth: 1.28, clawScale: 1.0, shellDecorTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Smooth Shore Crab', values: { colorway: 'coral_crimson', accentColor: '', carapaceWidth: 1.06, clawScale: 0.78, shellDecorTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Reef Titan Crab', values: { colorway: 'jade_reef', accentColor: '', carapaceWidth: 1.52, clawScale: 1.28, shellDecorTier: 3, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Abyssal Glow Crab', values: { colorway: 'abyssal_cobalt', accentColor: '#00E5FF', carapaceWidth: 1.34, clawScale: 1.08, shellDecorTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Jade Snapper', values: { colorway: 'jade_reef', accentColor: '#FF9E2C', carapaceWidth: 1.40, clawScale: 1.18, shellDecorTier: 1, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['sunken_treasure_chest', 'coral_reef_arch', 'deep_sea_diver', 'barnacle_harpoon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeLatheProfile, makeRoundedBox, makeSmoothBlob, makeTaperedTube,
        buildStylizedEye, buildMechanicalLeg, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['coral_crimson', 'abyssal_cobalt', 'jade_reef'], 'coral_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const carapaceWidth = clamp(options.carapaceWidth, 1.06, 1.52, 1.28);
    const clawScale = clamp(options.clawScale, 0.78, 1.28, 1.0);
    const shellDecorTier = clampInt(options.shellDecorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, carapaceWidth, clawScale, shellDecorTier, nightMode, scale: S });

    const PALETTES = {
        coral_crimson: { shell: '#C93B3B', shellDark: '#781D22', belly: '#F2DEC0', barnacle: '#D8CFC2', coral: '#E86B58', tooth: '#EFE3C8', iris: '#FF9E2C', glow: '#FF9E2C' },
        abyssal_cobalt: { shell: '#28528C', shellDark: '#172C4F', belly: '#CBD9E6', barnacle: '#B8C4CC', coral: '#6A5ACD', tooth: '#DCE4EC', iris: '#00E5FF', glow: '#00E5FF' },
        jade_reef: { shell: '#2F7D5B', shellDark: '#1A4736', belly: '#E8E0C5', barnacle: '#D3CCB8', coral: '#FF7B54', tooth: '#EBE2CA', iris: '#FFCC33', glow: '#4DF2A6' }
    };
    const pal = PALETTES[colorway] || PALETTES.coral_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        carapaceW: carapaceWidth * S,
        carapaceRx: carapaceWidth * 0.5 * S,
        carapaceRz: carapaceWidth * 0.39 * S,
        carapaceH: carapaceWidth * 0.36 * S,
        hipY: 0.46 * S,
        headY: 0.04 * S,
        headZ: carapaceWidth * 0.35 * S,
        clawScale,
        shellDecorTier,
        rEye: 0.052 * S,
        rCoxa: 0.058 * S
    });

    const matShell = makeMat('mat_crab_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.42, metalness: 0.06,
        microKind: 'scales', aoMode: 'warm', weathering: 'subtle'
    });
    const matShellDark = makeMat('mat_crab_shell_dark', 'secondary_trim', {
        color: pal.shellDark, roughness: 0.34, metalness: 0.12,
        microKind: 'horn_bone', aoMode: 'warm'
    });
    const matBelly = makeMat('mat_crab_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.62, metalness: 0.02,
        microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matTooth = makeMat('mat_crab_tooth', 'metal_hardware', {
        color: pal.tooth, roughness: 0.28, metalness: 0.14,
        microKind: 'horn_bone'
    });
    const matBarnacle = makeMat('mat_crab_barnacle', 'stone_mineral', {
        color: pal.barnacle, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', weathering: 'subtle'
    });
    const matCoral = makeMat('mat_crab_coral', 'cloth_accent', {
        color: pal.coral, roughness: 0.72, metalness: 0.02,
        microKind: 'cork'
    });
    const matGlow = makeMat('mat_crab_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.4 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.4,
        nightUseAccent: true
    });

    const matCarapaceDecal = makeCanvasDecal('mat_crab_shell_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(255, 240, 215, 0.28)';
        const spots = [
            [0.50, 0.36, 0.10, 0.06], [0.32, 0.44, 0.07, 0.05], [0.68, 0.44, 0.07, 0.05],
            [0.24, 0.58, 0.05, 0.04], [0.76, 0.58, 0.05, 0.04], [0.42, 0.64, 0.06, 0.04],
            [0.58, 0.64, 0.06, 0.04], [0.50, 0.50, 0.05, 0.03]
        ];
        for (const [u, v, rx, ry] of spots) {
            ctx.beginPath();
            ctx.ellipse(u * w, v * h, rx * w, ry * h, 0, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.strokeStyle = 'rgba(45, 14, 14, 0.32)';
        ctx.lineWidth = Math.max(2, w * 0.016);
        ctx.beginPath();
        ctx.moveTo(w * 0.28, h * 0.48);
        ctx.quadraticCurveTo(w * 0.50, h * 0.60, w * 0.72, h * 0.48);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.36, h * 0.34);
        ctx.quadraticCurveTo(w * 0.50, h * 0.44, w * 0.64, h * 0.34);
        ctx.stroke();
    }, { width: 256, height: 256, roughness: 0.46, metalness: 0.04, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.coral_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_crab_shell) matByName.mat_crab_shell.color.set(p.shell);
        if (matByName.mat_crab_shell_dark) matByName.mat_crab_shell_dark.color.set(p.shellDark);
        if (matByName.mat_crab_belly) matByName.mat_crab_belly.color.set(p.belly);
        if (matByName.mat_crab_barnacle) matByName.mat_crab_barnacle.color.set(p.barnacle);
        if (matByName.mat_crab_coral) matByName.mat_crab_coral.color.set(p.coral);
        if (matByName.mat_crab_tooth) matByName.mat_crab_tooth.color.set(p.tooth);
        if (matByName.mat_crab_glow) {
            matByName.mat_crab_glow.color.set(g);
            setDayEmissive(matByName.mat_crab_glow, g, 0.22);
            setNightEmissive(matByName.mat_crab_glow, g, 1.4);
        }
    });

    // ---- 1. Root Body Pivot & Sculpted Carapace ----
    const bodyPivot = markNamedPart(mountPivotAtLocal('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-16, 16], y: [-28, 28], z: [-14, 14] }
    }));

    const dorsalGeo = makeLatheProfile([
        [0, 0.56], [0.34, 0.54], [0.66, 0.43], [0.88, 0.24],
        [1.00, 0.07], [0.97, -0.03], [0.85, -0.07], [0, -0.07]
    ], lodSeg(24, 14), [L.carapaceRx, L.carapaceH, L.carapaceRz]);
    const dorsalMesh = markNamedPart(makeMesh('crab_carapace_dorsal', dorsalGeo, matShell));
    bodyPivot.add(dorsalMesh);
    mountSurfaceDecal('crab_carapace_markings', dorsalMesh, matCarapaceDecal, [L.carapaceW * 0.58, L.carapaceRz * 1.15], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: bodyPivot
    });

    const plastronGeo = makeLatheProfile([
        [0, -0.02], [0.86, -0.02], [0.88, -0.14], [0.74, -0.28], [0.46, -0.35], [0, -0.36]
    ], lodSeg(20, 12), [L.carapaceRx, L.carapaceH, L.carapaceRz]);
    const plastronMesh = markNamedPart(makeMesh('crab_plastron_belly', plastronGeo, matBelly));
    bodyPivot.add(plastronMesh);

    // Rear tucked abdominal apron (back_34 detail)
    for (let i = 0; i < 4; i++) {
        const wSeg = L.carapaceRx * (0.64 - i * 0.09);
        const hSeg = 0.048 * S;
        const dSeg = 0.056 * S;
        const apronGeo = makeRoundedBox(wSeg, hSeg, dSeg, 0.014 * S, 2, 2.4);
        const apronSeg = makeMesh(`crab_abdomen_seg_${i + 1}`, apronGeo, i % 2 === 0 ? matShellDark : matBelly);
        const ang = -0.32 - i * 0.28;
        apronSeg.position.set(0, -L.carapaceH * (0.04 + i * 0.085), -L.carapaceRz * (0.86 - i * 0.06));
        apronSeg.rotation.set(ang, 0, 0);
        bodyPivot.add(apronSeg);
        apronGeo.dispose();
    }

    // ---- 2. Head Pivot, Eyestalks, Antennae & Mandible Jaw ----
    const headPivot = markNamedPart(mountPivotAtLocal('head_pivot', bodyPivot, [0, L.headY, L.headZ], {
        role: 'head_look', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 22], y: [-24, 24], z: [-12, 12] }
    }));

    const browGeo = makeRoundedBox(L.carapaceRx * 0.72, 0.085 * S, 0.14 * S, 0.024 * S, 2, 2.4, 0.88);
    const browMesh = markNamedPart(makeMesh('crab_rostrum_brow', browGeo, matShellDark));
    browMesh.position.set(0, 0.03 * S, 0.01 * S);
    headPivot.add(browMesh);
    browGeo.dispose();

    // Central rostrum prongs
    for (const sgn of [-1, 0, 1]) {
        const prongPts = [[sgn * 0.048 * S, 0.038 * S, 0.02 * S], [sgn * 0.056 * S, 0.046 * S, 0.095 * S]];
        const prongGeo = makeTaperedTube(prongPts, [0.020 * S, 0.006 * S], 5, 7);
        headPivot.add(makeMesh(`crab_rostrum_prong_${sgn + 2}`, prongGeo, matShellDark));
    }

    // Articulated Eyestalks + Stylized Eyes
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyePivot = markNamedPart(mountPivotAtLocal(`eyestalk_${side}_pivot`, headPivot, [sgn * L.carapaceRx * 0.24, 0.055 * S, 0.03 * S], {
            role: 'eyestalk_bob', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-25, 25], y: [-30, 30], z: [-20, 20] }
        }));
        const stalkPts = [[0, -0.02 * S, 0], [sgn * 0.025 * S, 0.065 * S, 0.028 * S], [sgn * 0.038 * S, 0.128 * S, 0.042 * S]];
        const stalkGeo = makeTaperedTube(stalkPts, [0.026 * S, 0.022 * S, 0.030 * S], 6, 8);
        eyePivot.add(makeMesh(`crab_eyestalk_${side}`, stalkGeo, matShell));

        const collarGeo = makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.0, scaleY: 0.72, scaleZ: 1.0, seed: 11 + sgn });
        const collar = makeMesh(`crab_eye_collar_${side}`, collarGeo, matShellDark);
        collar.position.set(sgn * 0.036 * S, 0.118 * S, 0.036 * S);
        eyePivot.add(collar);

        const eyeRes = buildStylizedEye(`crab_eye_${side}`, {
            radius: L.rEye, irisColor: pal.iris, scleraColor: '#141A24',
            pupilShape: 'round', highlightStyle: 'anime_dual', showLash: false, showEyelid: true,
            eyelidColor: pal.shellDark, skinMat: matShellDark
        });
        eyeRes.group.position.set(sgn * 0.038 * S, 0.132 * S, 0.052 * S);
        eyeRes.group.rotation.set(-0.08, sgn * 0.16, 0);
        eyePivot.add(eyeRes.group);

        // Swept sensory antennae
        const antPts = [
            [sgn * 0.075 * S, -0.015 * S, 0.02 * S],
            [sgn * 0.16 * S, 0.015 * S, 0.12 * S],
            [sgn * 0.25 * S, 0.045 * S, 0.20 * S]
        ];
        const antGeo = makeTaperedTube(antPts, [0.011 * S, 0.007 * S, 0.003 * S], 7, 6);
        headPivot.add(makeMesh(`crab_antenna_${side}`, antGeo, matShellDark));
    }

    // Articulated Mandible / Maxilliped Jaw
    const jawPivot = markNamedPart(mountPivotAtLocal('jaw_pivot', headPivot, [0, -0.045 * S, 0.015 * S], {
        role: 'jaw_open', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 34] }
    }));
    const mouthCavityGeo = makeRoundedBox(0.16 * S, 0.068 * S, 0.08 * S, 0.016 * S, 1, 2.3);
    const mouthCavity = makeMesh('crab_mouth_recess', mouthCavityGeo, matShellDark);
    mouthCavity.position.set(0, -0.015 * S, 0.01 * S);
    jawPivot.add(mouthCavity);
    mouthCavityGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const mandGeo = makeRoundedBox(0.065 * S, 0.072 * S, 0.048 * S, 0.014 * S, 1, 2.4, 0.82);
        const mand = makeMesh(`crab_mandible_${side}`, mandGeo, matBelly);
        mand.position.set(sgn * 0.056 * S, -0.022 * S, 0.046 * S);
        mand.rotation.set(0.16, -sgn * 0.22, sgn * 0.12);
        jawPivot.add(mand);
        mandGeo.dispose();
    }

    // ---- 3. Massive Asymmetric Articulated Cheliped Claws ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        // Right claw (-X) is larger crusher (1.12x); Left claw (+X) is sleeker cutter (0.94x)
        const cScale = L.clawScale * (side === 'r' ? 1.12 : 0.94);
        const armLen = 0.31 * S * cScale;
        const manusLen = 0.36 * S * cScale;
        const rManus = 0.125 * S * cScale;

        const clawPivot = markNamedPart(mountPivotAtLocal(`claw_${side}_pivot`, bodyPivot, [sgn * L.carapaceRx * 0.60, -L.carapaceH * 0.08, L.carapaceRz * 0.66], {
            role: 'claw_shoulder', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-35, 35], y: [-40, 40], z: [-25, 30] }
        }));
        const armOff = makeOffsetGroup(clawPivot, `claw_${side}_arm_offset`, {
            rot: [0.06, sgn * 0.38, -sgn * 0.08], pos: [0, 0, 0]
        });

        const shoulderBallGeo = makeSmoothBlob(0.075 * S * cScale, { wSeg: 10, hSeg: 8, amp: 0.06, seed: 21 + sgn });
        armOff.add(makeMesh(`crab_claw_coxa_${side}`, shoulderBallGeo, matBelly));

        const merusPts = [[0, 0, -0.03 * S], [sgn * 0.03 * S * cScale, 0.025 * S * cScale, armLen * 0.5], [0, 0.015 * S * cScale, armLen]];
        const merusGeo = makeTaperedTube(merusPts, [0.066 * S * cScale, 0.082 * S * cScale, 0.068 * S * cScale], 8, 10);
        armOff.add(makeMesh(`crab_claw_merus_${side}`, merusGeo, matShell));

        const elbowPivot = markNamedPart(mountPivotAtLocal(`claw_${side}_elbow_pivot`, armOff, [0, 0.015 * S * cScale, armLen], {
            role: 'claw_elbow', order: 'YXZ', axes: ['x', 'y'],
            limitsDeg: { x: [-30, 45], y: [-35, 35] }
        }));
        const handOff = makeOffsetGroup(elbowPivot, `claw_${side}_hand_offset`, {
            rot: [0.10, -sgn * 0.64, sgn * 0.16], pos: [0, 0, 0]
        });

        const carpusGeo = makeSmoothBlob(0.082 * S * cScale, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.0, scaleY: 0.92, scaleZ: 1.15, seed: 31 + sgn });
        handOff.add(makeMesh(`crab_claw_carpus_${side}`, carpusGeo, matShellDark));

        const manusGeo = makeLatheProfile([
            [0, 0], [0.58, 0.06], [0.94, 0.28], [1.0, 0.56], [0.84, 0.84], [0.46, 0.98], [0, 1.0]
        ], lodSeg(18, 12), [rManus * 0.86, manusLen, rManus * 1.12]);
        const manusMesh = markNamedPart(makeMesh(`crab_claw_manus_${side}`, manusGeo, matShell));
        manusMesh.rotation.set(Math.PI * 0.5, 0, 0);
        manusMesh.position.set(0, 0.01 * S * cScale, 0.02 * S * cScale);
        handOff.add(manusMesh);

        // Cream ventral palm contrast
        const palmBellyGeo = makeSmoothBlob(rManus * 0.78, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 0.82, scaleY: 0.55, scaleZ: 1.35, seed: 41 + sgn });
        const palmBelly = makeMesh(`crab_claw_palm_belly_${side}`, palmBellyGeo, matBelly);
        palmBelly.position.set(0, -rManus * 0.52, manusLen * 0.48);
        handOff.add(palmBelly);

        // Fixed lower finger (pollex)
        const pollexPts = [
            [0, -0.055 * S * cScale, manusLen * 0.68],
            [-sgn * 0.022 * S * cScale, -0.050 * S * cScale, manusLen * 1.12],
            [-sgn * 0.058 * S * cScale, -0.012 * S * cScale, manusLen * 1.46]
        ];
        const pollexGeo = makeTaperedTube(pollexPts, [0.062 * S * cScale, 0.044 * S * cScale, 0.014 * S * cScale], 8, 9);
        handOff.add(makeMesh(`crab_claw_pollex_${side}`, pollexGeo, matShellDark));

        // Molar teeth on lower finger
        for (let t = 0; t < 3; t++) {
            const frac = 0.26 + t * 0.24;
            const toothGeo = makeSmoothBlob(0.019 * S * cScale * (1.1 - t * 0.15), { wSeg: 6, hSeg: 6, amp: 0.08, seed: 50 + t });
            const tooth = makeMesh(`crab_pollex_tooth_${side}_${t + 1}`, toothGeo, matTooth);
            tooth.position.set(-sgn * (0.010 + t * 0.014) * S * cScale, -0.018 * S * cScale, manusLen * (0.76 + frac * 0.62));
            handOff.add(tooth);
        }

        // Articulated movable upper finger (dactylus)
        const pincerPivot = markNamedPart(mountPivotAtLocal(`pincer_${side}_pivot`, handOff, [0, 0.052 * S * cScale, manusLen * 0.72], {
            role: 'claw_pincer', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-44, 6] }
        }));
        const pincerOff = makeOffsetGroup(pincerPivot, `pincer_${side}_offset`, { rot: [-0.24, 0, 0], pos: [0, 0, 0] });
        const dactylPts = [
            [0, 0, -0.02 * S * cScale],
            [-sgn * 0.025 * S * cScale, 0.036 * S * cScale, manusLen * 0.36],
            [-sgn * 0.062 * S * cScale, -0.038 * S * cScale, manusLen * 0.72]
        ];
        const dactylGeo = makeTaperedTube(dactylPts, [0.058 * S * cScale, 0.046 * S * cScale, 0.013 * S * cScale], 8, 9);
        pincerOff.add(makeMesh(`crab_claw_dactyl_${side}`, dactylGeo, matShell));

        for (let t = 0; t < 3; t++) {
            const toothGeo = makeSmoothBlob(0.017 * S * cScale * (1.05 - t * 0.14), { wSeg: 6, hSeg: 6, amp: 0.08, seed: 60 + t });
            const tooth = makeMesh(`crab_dactyl_tooth_${side}_${t + 1}`, toothGeo, matTooth);
            tooth.position.set(-sgn * (0.012 + t * 0.015) * S * cScale, -0.008 * S * cScale, manusLen * (0.16 + t * 0.16));
            pincerOff.add(tooth);
        }

        if (L.shellDecorTier >= 3) {
            const spineGeo = makeTaperedTube([[0, rManus * 0.85, manusLen * 0.32], [sgn * 0.02 * S * cScale, rManus * 1.32, manusLen * 0.42]], [0.030 * S * cScale, 0.008 * S * cScale], 5, 7);
            handOff.add(makeMesh(`crab_claw_crest_${side}`, spineGeo, matShellDark));
        }
    }

    // ---- 4. Eight Articulated Walking Legs (4 Pairs via buildMechanicalLeg) ----
    const legZFracs = [0.38, 0.10, -0.18, -0.46];
    const legZFans = [0.28, 0.06, -0.18, -0.44];
    let frontLegLen = 0;
    let rearLegLen = 0;
    let frontLegZ = 0;
    let rearLegZ = 0;

    for (let idx = 0; idx < 4; idx++) {
        const zFrac = legZFracs[idx];
        const zCoxa = zFrac * L.carapaceRz;
        const xEllipse = Math.sqrt(Math.max(0.28, 1 - zFrac * zFrac));
        const coxaAbsX = L.carapaceRx * 0.78 * xEllipse;
        const coxaY = -L.carapaceH * 0.18;
        const zFan = legZFans[idx] * L.carapaceRz;
        const midBoost = (idx === 1 || idx === 2) ? 0.07 * S : 0;
        const outKnee = 0.34 * S + midBoost * 0.6;
        const outFoot = 0.62 * S + midBoost;
        const kneeLift = (0.16 + (idx === 1 || idx === 2 ? 0.03 : 0)) * S;

        if (idx === 0) frontLegZ = zCoxa + zFan;
        if (idx === 3) rearLegZ = zCoxa + zFan;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = buildMechanicalLeg(`leg_${side}${idx + 1}`, bodyPivot, {
                coxaPos: [sgn * coxaAbsX, coxaY, zCoxa],
                kneePos: [sgn * (coxaAbsX + outKnee), coxaY + kneeLift, zCoxa + zFan * 0.45],
                footPos: [sgn * (coxaAbsX + outFoot), -L.hipY + 0.018 * S, zCoxa + zFan],
                includeFemurPivot: true,
                includeAnklePivot: false,
                coxaAxes: ['y', 'z'],
                coxaLimitsDeg: { y: [-24, 24], z: [-18, 28] },
                femurLimitsDeg: { z: [-28, 32] },
                kneeLimitsDeg: { z: [-36, 36] }
            });
            if (idx === 0 && side === 'l') frontLegLen = leg.legLength;
            if (idx === 3 && side === 'l') rearLegLen = leg.legLength;

            const coxaGeo = makeSmoothBlob(L.rCoxa, { wSeg: 8, hSeg: 6, amp: 0.06, seed: 70 + idx });
            leg.coxaPivot.add(makeMesh(`crab_coxa_${side}${idx + 1}`, coxaGeo, matBelly));

            const fEnd = leg.femurEndLocal;
            const femPts = [[0, 0, 0], [fEnd[0] * 0.5, fEnd[1] * 0.5 + 0.032 * S, fEnd[2] * 0.5], fEnd];
            const femGeo = makeTaperedTube(femPts, [0.050 * S, 0.056 * S, 0.044 * S], 7, 8);
            leg.femurHost.add(makeMesh(`crab_femur_${side}${idx + 1}`, femGeo, matShell));

            const kneeCapGeo = makeSmoothBlob(0.048 * S, { wSeg: 8, hSeg: 6, amp: 0.07, seed: 80 + idx });
            leg.kneePivot.add(makeMesh(`crab_knee_${side}${idx + 1}`, kneeCapGeo, matShellDark));

            const tEnd = leg.footEndLocal;
            const tibPts = [[0, 0, 0], [tEnd[0] * 0.54, tEnd[1] * 0.46, tEnd[2] * 0.54], tEnd];
            const tibGeo = makeTaperedTube(tibPts, [0.044 * S, 0.034 * S, 0.012 * S], 7, 8);
            leg.kneePivot.add(makeMesh(`crab_tibia_${side}${idx + 1}`, tibGeo, matShellDark));
        }
    }

    // ---- 5. Structure-Tiered Carapace Teeth, Barnacles, Pearls & Staghorn Coral ----
    if (L.shellDecorTier >= 1) {
        // Anterolateral serrated marginal teeth
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            for (let i = 0; i < 4; i++) {
                const ang = (0.36 + i * 0.28);
                const px = sgn * Math.sin(ang) * L.carapaceRx * 0.94;
                const pz = Math.cos(ang) * L.carapaceRz * 0.94;
                const spGeo = makeTaperedTube([
                    [px, 0.05 * L.carapaceH, pz],
                    [px + sgn * Math.sin(ang) * 0.085 * S, 0.14 * L.carapaceH, pz + Math.cos(ang) * 0.075 * S]
                ], [0.026 * S, 0.007 * S], 4, 6);
                bodyPivot.add(makeMesh(`crab_rim_tooth_${side}_${i + 1}`, spGeo, matShellDark));
            }
        }
        // Sculpted lateral branchial ridge bosses (keeping center rider_seat clear)
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const ridgeGeo = makeSmoothBlob(0.095 * S, { wSeg: 10, hSeg: 7, amp: 0.12, scaleX: 1.35, scaleY: 0.45, scaleZ: 0.95, seed: 91 + sgn });
            const ridge = makeMesh(`crab_branchial_boss_${side}`, ridgeGeo, matShellDark);
            ridge.position.set(sgn * L.carapaceRx * 0.48, L.carapaceH * 0.41, -L.carapaceRz * 0.08);
            ridge.rotation.set(0.08, sgn * 0.24, -sgn * 0.28);
            bodyPivot.add(ridge);
        }
    }

    if (L.shellDecorTier >= 2) {
        // Asymmetric calcified barnacle clusters (heavier on rear-left carapace & right shoulder)
        const barnacleSpecs = [
            [L.carapaceRx * 0.42, L.carapaceH * 0.43, -L.carapaceRz * 0.36, 0.068 * S, 0.072 * S, 0.18, -0.26],
            [L.carapaceRx * 0.54, L.carapaceH * 0.36, -L.carapaceRz * 0.24, 0.048 * S, 0.054 * S, 0.12, -0.34],
            [L.carapaceRx * 0.30, L.carapaceH * 0.46, -L.carapaceRz * 0.48, 0.042 * S, 0.048 * S, 0.24, -0.18],
            [-L.carapaceRx * 0.52, L.carapaceH * 0.35, L.carapaceRz * 0.26, 0.052 * S, 0.056 * S, -0.18, 0.36],
            [-L.carapaceRx * 0.42, L.carapaceH * 0.40, L.carapaceRz * 0.34, 0.036 * S, 0.040 * S, -0.22, 0.28]
        ];
        for (let b = 0; b < barnacleSpecs.length; b++) {
            const [bx, by, bz, rB, hB, rx, rz] = barnacleSpecs[b];
            const bGeo = makeLatheProfile([
                [0, 0], [1.0, 0], [0.88, 0.42], [0.64, 0.92], [0.56, 1.0], [0.36, 0.94], [0.24, 0.56], [0, 0.52]
            ], 10, [rB, hB, rB]);
            const barnacle = makeMesh(`crab_barnacle_${b + 1}`, bGeo, matBarnacle);
            barnacle.position.set(bx, by, bz);
            barnacle.rotation.set(rx + (rand() - 0.5) * 0.06, rand() * Math.PI, rz + (rand() - 0.5) * 0.06);
            bodyPivot.add(barnacle);
        }

        // Bioluminescent reef pearls nestled along dorsal rim & barnacles (<= 10% accent)
        const pearlCoords = [
            [L.carapaceRx * 0.46, L.carapaceH * 0.46, -L.carapaceRz * 0.30, 0.028 * S],
            [L.carapaceRx * 0.36, L.carapaceH * 0.49, -L.carapaceRz * 0.42, 0.022 * S],
            [-L.carapaceRx * 0.46, L.carapaceH * 0.40, L.carapaceRz * 0.28, 0.024 * S],
            [0, L.carapaceH * 0.45, L.carapaceRz * 0.62, 0.026 * S]
        ];
        for (let p = 0; p < pearlCoords.length; p++) {
            const [px, py, pz, rP] = pearlCoords[p];
            const pGeo = makeSmoothBlob(rP, { wSeg: 8, hSeg: 6, amp: 0.04, seed: 120 + p });
            const pearl = makeMesh(`crab_glow_pearl_${p + 1}`, pGeo, matGlow);
            pearl.position.set(px, py, pz);
            bodyPivot.add(pearl);
        }
    }

    if (L.shellDecorTier >= 3) {
        // Asymmetric branching staghorn coral crown on rear-left carapace (well behind rider_seat)
        const coralBase = [L.carapaceRx * 0.34, L.carapaceH * 0.42, -L.carapaceRz * 0.44];
        const coralBranches = [
            [coralBase, [coralBase[0] + 0.06 * S, coralBase[1] + 0.18 * S, coralBase[2] - 0.06 * S], [coralBase[0] + 0.14 * S, coralBase[1] + 0.34 * S, coralBase[2] - 0.12 * S]],
            [[coralBase[0] + 0.05 * S, coralBase[1] + 0.14 * S, coralBase[2] - 0.05 * S], [coralBase[0] - 0.04 * S, coralBase[1] + 0.28 * S, coralBase[2] - 0.11 * S]],
            [[coralBase[0] + 0.08 * S, coralBase[1] + 0.20 * S, coralBase[2] - 0.07 * S], [coralBase[0] + 0.20 * S, coralBase[1] + 0.27 * S, coralBase[2] - 0.04 * S]],
            [[-L.carapaceRx * 0.44, L.carapaceH * 0.38, -L.carapaceRz * 0.38], [-L.carapaceRx * 0.52, L.carapaceH * 0.38 + 0.16 * S, -L.carapaceRz * 0.44], [-L.carapaceRx * 0.60, L.carapaceH * 0.38 + 0.24 * S, -L.carapaceRz * 0.48]]
        ];
        for (let c = 0; c < coralBranches.length; c++) {
            const cGeo = makeTaperedTube(coralBranches[c], [0.032 * S, 0.022 * S, 0.012 * S], 6, 7);
            bodyPivot.add(makeMesh(`crab_coral_branch_${c + 1}`, cGeo, matCoral));
        }
        const tipGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.06, seed: 140 });
        const tipGlow = makeMesh('crab_coral_glow_tip', tipGeo, matGlow);
        tipGlow.position.set(coralBase[0] + 0.14 * S, coralBase[1] + 0.35 * S, coralBase[2] - 0.12 * S);
        bodyPivot.add(tipGlow);
    }

    // ---- 6. Strongly-Bound Sockets & Analytical Colliders ----
    addSocket('rider_seat', bodyPivot, [0, L.carapaceH * 0.56, 0.02 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headPivot, [0, 0.14 * S, 0.02 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, -0.02 * S, 0.10 * S], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(dorsalMesh, { name: 'col_crab_carapace', type: 'capsule', parentNode: bodyPivot, axis: 'x', layer: 'creature', pad: 0.04 * S });
    addAutoCollider(animGroup, { name: 'col_crab_footprint', type: 'box', parentNode: animGroup, layer: 'creature', pad: 0.02 * S });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((frontLegLen + rearLegLen) * 0.5).toFixed(4)),
            frontLegLength: Number(frontLegLen.toFixed(4)),
            rearLegLength: Number(rearLegLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number(Math.abs(frontLegZ - rearLegZ).toFixed(4)),
            stridePhaseCount: 4
        }
    });
}