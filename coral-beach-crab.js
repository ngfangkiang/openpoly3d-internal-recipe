// Asset: coral_beach_crab | Pack: underwater | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'coral_beach_crab',
    name: 'Coral Beach Crab',
    pack: 'underwater',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'articulated_claws', 'multiped_walk'],
    sceneTags: ['crab', 'crustacean', 'underwater', 'beach', 'reef', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'coral_red', options: ['coral_red', 'blue_swimmer', 'golden_sand'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        clawScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.05 },
        hasBarnacles: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Coral Reef Crab', values: { colorway: 'coral_red', accentColor: '', clawScale: 1.0, hasBarnacles: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Baby Sand Crab', values: { colorway: 'golden_sand', accentColor: '', clawScale: 0.85, hasBarnacles: false, nightMode: false, scale: 0.75 } },
        grand_max: { label: 'King Crusher Crab', values: { colorway: 'coral_red', accentColor: '#FF9E2C', clawScale: 1.3, hasBarnacles: true, nightMode: false, scale: 1.35 } },
        night_or_state: { label: 'Bioluminescent Reef Crab', values: { colorway: 'blue_swimmer', accentColor: '#00E5FF', clawScale: 1.05, hasBarnacles: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Smooth Blue Swimmer', values: { colorway: 'blue_swimmer', accentColor: '#FF3B6B', clawScale: 1.2, hasBarnacles: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['reef_coral_cluster', 'giant_clam_pearl', 'sea_star_vinyl', 'sunken_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeLatheProfile, makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
        makeSmoothBlob, makeCanvasDecal, mountSurfaceDecal, buildMechanicalLeg,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['coral_red', 'blue_swimmer', 'golden_sand'], 'coral_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const clawScale = clamp(options.clawScale, 0.8, 1.3, 1.0);
    const hasBarnacles = options.hasBarnacles !== undefined ? Boolean(options.hasBarnacles) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.75, 1.35, 1.0);

    setAppliedOptions({ colorway, accentColor, clawScale, hasBarnacles, nightMode, scale: S });

    const PALETTES = {
        coral_red: { shell: '#E24A3B', belly: '#FFF2DC', tip: '#9A2622', spot: '#F48A5A', barnacle: '#DDD6C8', glow: '#00E5FF' },
        blue_swimmer: { shell: '#2E74B5', belly: '#EEF6FA', tip: '#1B3F6B', spot: '#66B8E6', barnacle: '#D8D4C9', glow: '#00E5FF' },
        golden_sand: { shell: '#E09B42', belly: '#FFF6E5', tip: '#9C521D', spot: '#F4C675', barnacle: '#E2DACB', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.coral_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        clawScale,
        hipY: 0.135 * S,
        shellR: 0.165 * S,
        shellScaleX: 1.28,
        shellScaleZ: 0.94,
        shellTopY: 0.088 * S,
        shellBotY: -0.042 * S,
        frontZ: 0.055 * S,
        midZ: -0.015 * S,
        rearZ: -0.085 * S,
        rEye: 0.028 * S,
        rStalk: 0.012 * S,
        rFemur: 0.018 * S,
        rKnee: 0.015 * S,
        rFootTip: 0.008 * S
    });

    const matShell = makeMat('mat_crab_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.36, metalness: 0.04, clearcoat: 0.32, clearcoatRoughness: 0.28,
        aoMode: 'warm', microTexture: true, microKind: 'scales', normalScale: 0.35
    });
    const matBelly = makeMat('mat_crab_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.54, metalness: 0.02, aoMode: 'warm'
    });
    const matTip = makeMat('mat_crab_tip', 'secondary_trim', {
        color: pal.tip, roughness: 0.42, metalness: 0.06, aoMode: 'warm', microTexture: true, microKind: 'horn_bone', normalScale: 0.3
    });
    const matBarnacle = makeMat('mat_crab_barnacle', 'stone_mineral', {
        color: pal.barnacle, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone', normalScale: 0.45
    });
    const matEye = makeMat('mat_crab_eye', 'glass_clear', {
        color: '#171A21', roughness: 0.08, metalness: 0.12
    });
    const matCatchlight = makeMat('mat_crab_catchlight', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.7
    });
    const matGlow = makeMat('mat_crab_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalShellMat = makeCanvasDecal('mat_crab_shell_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = pal.spot;
        ctx.globalAlpha = 0.72;
        const dots = [
            [-0.24, -0.14, 0.065], [0.24, -0.14, 0.065],
            [-0.14, -0.26, 0.048], [0.14, -0.26, 0.048],
            [-0.28, 0.08, 0.052], [0.28, 0.08, 0.052],
            [-0.16, 0.22, 0.042], [0.16, 0.22, 0.042],
            [0.0, -0.18, 0.055], [0.0, 0.14, 0.045]
        ];
        for (const [dx, dy, dr] of dots) {
            ctx.beginPath();
            ctx.arc(cx + dx * w, cy + dy * h, dr * w, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.strokeStyle = pal.tip;
        ctx.globalAlpha = 0.45;
        ctx.lineWidth = w * 0.022;
        ctx.beginPath();
        ctx.arc(cx, cy - h * 0.02, w * 0.18, Math.PI * 0.18, Math.PI * 0.82);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.38, metalness: 0.03 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.coral_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_crab_shell) matByName.mat_crab_shell.color.set(p.shell);
        if (matByName.mat_crab_belly) matByName.mat_crab_belly.color.set(p.belly);
        if (matByName.mat_crab_tip) matByName.mat_crab_tip.color.set(p.tip);
        if (matByName.mat_crab_barnacle) matByName.mat_crab_barnacle.color.set(p.barnacle);
        if (matByName.mat_crab_glow) {
            matByName.mat_crab_glow.color.set(g);
            setDayEmissive(matByName.mat_crab_glow, g, 0.16);
            setNightEmissive(matByName.mat_crab_glow, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(mountPivotAtLocal('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-16, 16], y: [-28, 28], z: [-14, 14] }
    }));

    const carapaceGeo = makeLatheProfile([
        [0, L.shellBotY + 0.012 * S],
        [L.shellR * 0.72, L.shellBotY + 0.018 * S],
        [L.shellR * 0.96, -0.008 * S],
        [L.shellR * 1.0, 0.014 * S],
        [L.shellR * 0.92, 0.048 * S],
        [L.shellR * 0.68, 0.074 * S],
        [L.shellR * 0.34, L.shellTopY - 0.004 * S],
        [0, L.shellTopY]
    ], 22, [L.shellScaleX, 1.0, L.shellScaleZ]);
    const carapaceMesh = markNamedPart(makeMesh('crab_carapace', carapaceGeo, matShell));
    bodyPivot.add(carapaceMesh);
    carapaceGeo.dispose();

    mountSurfaceDecal('crab_carapace_decal', carapaceMesh, decalShellMat, [L.shellR * 1.55, L.shellR * 1.25], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: bodyPivot
    });

    const plastronGeo = makeLatheProfile([
        [0, L.shellBotY - 0.006 * S],
        [L.shellR * 0.62, L.shellBotY - 0.003 * S],
        [L.shellR * 0.88, L.shellBotY + 0.014 * S],
        [L.shellR * 0.78, 0.008 * S],
        [0, 0.012 * S]
    ], 18, [L.shellScaleX * 0.92, 1.0, L.shellScaleZ * 0.90]);
    bodyPivot.add(markNamedPart(makeMesh('crab_plastron', plastronGeo, matBelly)));
    plastronGeo.dispose();

    const apronGeo = makeBeveledExtrude([
        [-0.055 * S, 0], [0.055 * S, 0], [0.032 * S, 0.068 * S], [-0.032 * S, 0.068 * S]
    ], 0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.008 * S });
    const apronMesh = makeMesh('crab_apron_rear', apronGeo, matBelly);
    apronMesh.position.set(0, -0.026 * S, -L.shellR * L.shellScaleZ * 0.88);
    apronMesh.rotation.x = 0.42;
    bodyPivot.add(apronMesh);
    apronGeo.dispose();

    const dorsalShieldGeo = makeRoundedBox(0.155 * S, 0.024 * S, 0.115 * S, 0.011 * S, 2, 2.35);
    const dorsalShield = makeMesh('crab_dorsal_shield', dorsalShieldGeo, matShell);
    dorsalShield.position.set(0, L.shellTopY - 0.014 * S, -0.012 * S);
    bodyPivot.add(dorsalShield);
    dorsalShieldGeo.dispose();

    const rearRidgeGeo = makeRoundedBox(0.135 * S, 0.020 * S, 0.038 * S, 0.009 * S, 2, 2.3);
    const rearRidge = makeMesh('crab_dorsal_ridge_rear', rearRidgeGeo, matTip);
    rearRidge.position.set(0, 0.048 * S, -L.shellR * L.shellScaleZ * 0.76);
    rearRidge.rotation.x = -0.35;
    bodyPivot.add(rearRidge);
    rearRidgeGeo.dispose();

    const toothGeo = makeBeveledExtrude([
        [-0.016 * S, 0], [0.016 * S, 0], [0, 0.026 * S]
    ], 0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S });
    const toothSpecs = [
        [0.42, 0.12], [0.72, 0.10], [1.02, 0.08]
    ];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        for (const [idx, [ang, yTilt]] of toothSpecs.entries()) {
            const tx = Math.sin(ang) * L.shellR * L.shellScaleX * 0.94 * sgn;
            const tz = Math.cos(ang) * L.shellR * L.shellScaleZ * 0.94;
            const tooth = makeMesh(`crab_rim_tooth_${side}${idx + 1}`, toothGeo, matTip);
            tooth.position.set(tx, 0.010 * S, tz);
            tooth.rotation.set(Math.PI * 0.5 - yTilt, 0, -sgn * ang);
            bodyPivot.add(tooth);
        }
    }
    toothGeo.dispose();

    const glowSpotGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    glowSpotGeo.scale(1.2, 0.55, 1.2);
    const glowSpots = [
        [-0.12 * S, 0.058 * S, -0.065 * S],
        [0.12 * S, 0.058 * S, -0.065 * S],
        [-0.145 * S, 0.044 * S, 0.025 * S],
        [0.145 * S, 0.044 * S, 0.025 * S]
    ];
    for (const [idx, [gx, gy, gz]] of glowSpots.entries()) {
        const gSpot = makeMesh(`crab_glow_spot_${idx + 1}`, glowSpotGeo, matGlow, false);
        gSpot.position.set(gx, gy, gz);
        bodyPivot.add(gSpot);
    }
    glowSpotGeo.dispose();

    const mouthGeo = makeRoundedBox(0.032 * S, 0.022 * S, 0.024 * S, 0.007 * S, 2, 2.2);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const mp = makeMesh(`crab_mouth_${side}`, mouthGeo, matBelly);
        mp.position.set(sgn * 0.020 * S, -0.012 * S, L.shellR * L.shellScaleZ * 0.90);
        mp.rotation.y = sgn * 0.16;
        bodyPivot.add(mp);
    }
    mouthGeo.dispose();

    const rostrumGeo = makeRoundedBox(0.056 * S, 0.016 * S, 0.024 * S, 0.006 * S, 2, 2.2);
    const rostrum = makeMesh('crab_rostrum_ridge', rostrumGeo, matTip);
    rostrum.position.set(0, 0.024 * S, L.shellR * L.shellScaleZ * 0.93);
    bodyPivot.add(rostrum);
    rostrumGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const antGeo = makeTaperedTube([
            [sgn * 0.026 * S, 0.010 * S, L.shellR * L.shellScaleZ * 0.88],
            [sgn * 0.052 * S, 0.018 * S, L.shellR * L.shellScaleZ * 1.08],
            [sgn * 0.072 * S, 0.008 * S, L.shellR * L.shellScaleZ * 1.18]
        ], [0.0055 * S, 0.004 * S, 0.002 * S], 8, 6);
        bodyPivot.add(makeMesh(`crab_antenna_${side}`, antGeo, matTip));
        antGeo.dispose();
    }

    const orbitGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.024 * S, 0.014 * S], [0.016 * S, 0.020 * S], [0, 0.020 * S]
    ], 12);
    const stalkGeo = makeLatheProfile([
        [0, -0.010 * S], [L.rStalk * 1.15, -0.008 * S], [L.rStalk * 0.95, 0.048 * S], [L.rStalk * 1.25, 0.068 * S], [0, 0.072 * S]
    ], 12);
    const eyeGlobeGeo = new THREE.SphereGeometry(L.rEye, 14, 10);
    eyeGlobeGeo.scale(1.0, 1.04, 0.92);
    const clBigGeo = new THREE.SphereGeometry(L.rEye * 0.28, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(L.rEye * 0.14, 6, 6);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeBasePos = [sgn * 0.066 * S, 0.052 * S, L.shellR * L.shellScaleZ * 0.74];
        const orbit = makeMesh(`crab_orbit_${side}`, orbitGeo, matTip);
        orbit.position.set(eyeBasePos[0], eyeBasePos[1] - 0.012 * S, eyeBasePos[2]);
        orbit.rotation.set(0.28, 0, -sgn * 0.16);
        bodyPivot.add(orbit);

        const stalkPivot = markNamedPart(mountPivotAtLocal(`eyestalk_${side}_pivot`, bodyPivot, eyeBasePos, {
            role: 'eyestalk_look', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-35, 25], y: [-35, 35], z: [-25, 25] }
        }));
        const stalkOff = makeOffsetGroup(stalkPivot, `eyestalk_${side}_off`, { rot: [0.22, sgn * 0.10, -sgn * 0.16] });
        stalkOff.add(makeMesh(`crab_eyestalk_${side}`, stalkGeo, matShell));

        const eyeM = makeMesh(`crab_eye_${side}`, eyeGlobeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        eyeM.position.set(0, 0.078 * S, 0.004 * S);
        const cl1 = makeMesh(`crab_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        cl1.position.set(-L.rEye * 0.28, L.rEye * 0.30, L.rEye * 0.72);
        const cl2 = makeMesh(`crab_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        cl2.position.set(L.rEye * 0.26, -L.rEye * 0.18, L.rEye * 0.76);
        eyeM.add(cl1, cl2);
        stalkOff.add(eyeM);
    }
    orbitGeo.dispose(); stalkGeo.dispose(); eyeGlobeGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose();

    const collarGeo = new THREE.SphereGeometry(0.028 * S, 10, 8);
    const knuckleGlowGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cS = L.clawScale * (side === 'r' ? 1.10 : 0.96);
        const shoulderPos = [sgn * 0.135 * S, -0.008 * S, 0.105 * S];
        const clawPivot = markNamedPart(mountPivotAtLocal(`claw_${side}_pivot`, bodyPivot, shoulderPos, {
            role: 'cheliped_arm', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-35, 35], y: [-40, 40], z: [-25, 25] }
        }));
        const clawOff = makeOffsetGroup(clawPivot, `claw_${side}_off`, {
            rot: [0.05, sgn * 0.14, -sgn * 0.04]
        });

        clawOff.add(makeMesh(`crab_claw_collar_${side}`, collarGeo, matBelly));
        const wristPt = [sgn * 0.068 * S * cS, 0.008 * S, 0.082 * S * cS];
        makeStrutBetween(`crab_claw_merus_${side}`, [0, 0, 0], wristPt, [0.024 * S * cS, 0.022 * S * cS], matShell, {
            embed: 0.010 * S, radialSeg: 10, parent: clawOff
        });

        const carpusGeo = makeSmoothBlob(0.030 * S * cS, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.05, scaleY: 0.95, scaleZ: 1.15, seed: side === 'l' ? 11 : 23 });
        const carpus = makeMesh(`crab_claw_carpus_${side}`, carpusGeo, matShell);
        carpus.position.set(wristPt[0], wristPt[1], wristPt[2]);
        clawOff.add(carpus);
        carpusGeo.dispose();

        const kGlow = makeMesh(`crab_claw_glow_${side}`, knuckleGlowGeo, matGlow, false);
        kGlow.position.set(wristPt[0] + sgn * 0.018 * S * cS, wristPt[1] + 0.022 * S * cS, wristPt[2] + 0.008 * S * cS);
        clawOff.add(kGlow);

        const palmCenter = [sgn * 0.050 * S * cS, 0.022 * S, 0.148 * S * cS];
        const palmGeo = makeSmoothBlob(0.048 * S * cS, { wSeg: 12, hSeg: 10, amp: 0.03, scaleX: 0.92, scaleY: 0.82, scaleZ: 1.28, seed: side === 'l' ? 31 : 47 });
        const palm = markNamedPart(makeMesh(`crab_claw_palm_${side}`, palmGeo, matShell));
        palm.position.set(palmCenter[0], palmCenter[1], palmCenter[2]);
        palm.rotation.y = -sgn * 0.34;
        clawOff.add(palm);
        palmGeo.dispose();

        const fixedGeo = makeTaperedTube([
            [palmCenter[0] - sgn * 0.008 * S * cS, palmCenter[1] - 0.014 * S * cS, palmCenter[2] + 0.020 * S * cS],
            [palmCenter[0] - sgn * 0.036 * S * cS, palmCenter[1] - 0.018 * S * cS, palmCenter[2] + 0.072 * S * cS],
            [palmCenter[0] - sgn * 0.068 * S * cS, palmCenter[1] - 0.006 * S * cS, palmCenter[2] + 0.098 * S * cS]
        ], [0.022 * S * cS, 0.016 * S * cS, 0.007 * S * cS], 10, 8);
        clawOff.add(makeMesh(`crab_claw_fixed_${side}`, fixedGeo, matTip));
        fixedGeo.dispose();

        const pincerPivot = markNamedPart(mountPivotAtLocal(`pincer_${side}_pivot`, clawOff, [
            palmCenter[0] - sgn * 0.004 * S * cS,
            palmCenter[1] + 0.016 * S * cS,
            palmCenter[2] + 0.024 * S * cS
        ], {
            role: 'claw_pincer', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-42, 8] }
        }));
        const pincerOff = makeOffsetGroup(pincerPivot, `pincer_${side}_off`, { rot: [-0.24, 0, 0] });
        const dactylGeo = makeTaperedTube([
            [0, 0, -0.008 * S * cS],
            [-sgn * 0.028 * S * cS, 0.018 * S * cS, 0.044 * S * cS],
            [-sgn * 0.062 * S * cS, -0.002 * S * cS, 0.074 * S * cS]
        ], [0.020 * S * cS, 0.015 * S * cS, 0.006 * S * cS], 10, 8);
        pincerOff.add(makeMesh(`crab_pincer_dactyl_${side}`, dactylGeo, matTip));
        dactylGeo.dispose();

        const gripToothGeo = new THREE.SphereGeometry(0.0065 * S * cS, 6, 6);
        const gripTooth = makeMesh(`crab_pincer_tooth_${side}`, gripToothGeo, matBelly);
        gripTooth.position.set(-sgn * 0.026 * S * cS, 0.003 * S * cS, 0.036 * S * cS);
        pincerOff.add(gripTooth);
        gripToothGeo.dispose();
    }
    collarGeo.dispose(); knuckleGlowGeo.dispose();

    const coxaCapGeo = new THREE.SphereGeometry(L.rFemur * 1.08, 8, 6);
    const kneeCapGeo = new THREE.SphereGeometry(L.rKnee * 1.12, 8, 6);
    const tipCapGeo = new THREE.SphereGeometry(L.rFootTip, 8, 6);
    const legSpecs = [
        { idx: 1, z: L.frontZ, zKnee: 0.025 * S, zFoot: 0.055 * S, reachX: 0.295 * S },
        { idx: 2, z: L.midZ, zKnee: 0.000 * S, zFoot: -0.005 * S, reachX: 0.315 * S },
        { idx: 3, z: L.rearZ, zKnee: -0.030 * S, zFoot: -0.065 * S, reachX: 0.285 * S }
    ];
    let frontLegLen = 0.16 * S;
    let rearLegLen = 0.16 * S;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        for (const ls of legSpecs) {
            const leg = buildMechanicalLeg(`leg_${side}${ls.idx}`, bodyPivot, {
                coxaPos: [sgn * 0.145 * S, -0.016 * S, ls.z],
                kneePos: [sgn * (ls.reachX * 0.78), 0.024 * S, ls.z + ls.zKnee],
                footPos: [sgn * ls.reachX, -L.hipY + L.rFootTip, ls.z + ls.zFoot],
                includeFemurPivot: true,
                coxaLimitsDeg: { y: [-24, 24] },
                femurLimitsDeg: { x: [-30, 30] },
                kneeLimitsDeg: { x: [-35, 35] }
            });
            if (ls.idx === 1) frontLegLen = leg.legLength;
            if (ls.idx === 3) rearLegLen = leg.legLength;

            leg.femurHost.add(makeMesh(`crab_coxa_${side}${ls.idx}`, coxaCapGeo, matBelly));
            makeStrutBetween(`crab_femur_${side}${ls.idx}`, [0, 0, 0], leg.femurEndLocal, [L.rFemur, L.rKnee], matShell, {
                embed: 0.008 * S, radialSeg: 8, parent: leg.femurHost
            });
            leg.kneePivot.add(makeMesh(`crab_knee_${side}${ls.idx}`, kneeCapGeo, matShell));
            makeStrutBetween(`crab_tibia_${side}${ls.idx}`, [0, 0, 0], leg.footEndLocal, [L.rKnee * 0.92, L.rFootTip], matTip, {
                embed: 0.008 * S, radialSeg: 8, parent: leg.kneePivot
            });
            const tipM = makeMesh(`crab_foot_tip_${side}${ls.idx}`, tipCapGeo, matTip);
            tipM.position.set(leg.footEndLocal[0], leg.footEndLocal[1], leg.footEndLocal[2]);
            leg.kneePivot.add(tipM);
        }
    }
    coxaCapGeo.dispose(); kneeCapGeo.dispose(); tipCapGeo.dispose();

    if (hasBarnacles) {
        const barnGeo = makeLatheProfile([
            [0, -0.006 * S], [0.022 * S, -0.005 * S], [0.018 * S, 0.012 * S],
            [0.012 * S, 0.024 * S], [0.007 * S, 0.024 * S], [0.005 * S, 0.014 * S], [0, 0.014 * S]
        ], 10);
        const barnCluster = [
            [0.088 * S, 0.068 * S, -0.048 * S, 1.0, 0.14, -0.22],
            [0.118 * S, 0.060 * S, -0.032 * S, 0.72, 0.08, -0.34],
            [0.072 * S, 0.074 * S, -0.072 * S, 0.62, -0.18, -0.16]
        ];
        for (const [idx, [bx, by, bz, bs, rx, rz]] of barnCluster.entries()) {
            const bm = makeMesh(`crab_barnacle_${idx + 1}`, barnGeo, matBarnacle);
            bm.position.set(bx, by, bz);
            bm.scale.set(bs, bs, bs);
            bm.rotation.set(rx + (rand() - 0.5) * 0.08, rand() * Math.PI * 2, rz);
            bodyPivot.add(bm);
        }
        barnGeo.dispose();

        const spiralGeo = makeTaperedTube([
            [-0.088 * S, 0.074 * S, -0.062 * S],
            [-0.104 * S, 0.082 * S, -0.078 * S],
            [-0.118 * S, 0.086 * S, -0.095 * S]
        ], [0.015 * S, 0.010 * S, 0.003 * S], 8, 8);
        bodyPivot.add(makeMesh('crab_hitchhiker_shell', spiralGeo, matBelly));
        spiralGeo.dispose();
    }

    addSocket('head_top', bodyPivot, [0, L.shellTopY + 0.004 * S, 0.010 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', bodyPivot, [0, -0.010 * S, L.shellR * L.shellScaleZ * 1.04], [0, 0, 0], { accepts: ['vfx_breath'] });
    addAutoCollider(animGroup, { name: 'col_crab_body', type: 'box', parentNode: animGroup, layer: 'creature' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((frontLegLen + rearLegLen) * 0.5).toFixed(4)),
            frontLegLength: Number(frontLegLen.toFixed(4)),
            rearLegLength: Number(rearLegLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4))
        }
    });
}