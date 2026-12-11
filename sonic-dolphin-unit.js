// Asset: sonic_dolphin_unit | Pack: underwater | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (2C aquatic_flyer) | Rig: aquatic_flyer | Pivot: center (locked)
// Streamlined cyber-aquatic dolphin recon unit with melon sonar dome, dorsal harness, and horizontal hydrofoil flukes.

export const meta = {
    id: 'sonic_dolphin_unit',
    name: 'Sonic Dolphin Unit',
    pack: 'underwater',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'water', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['swimming_creature', 'sonar_emitter', 'autonomous_recon'],
    sceneTags: ['aquatic', 'dolphin', 'sonic', 'underwater', 'cybernetic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ocean_pulse', options: ['ocean_pulse', 'coral_rescue', 'abyssal_stealth'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.38, min: 1.18, max: 1.62, step: 0.11 },
        finSpan: { type: 'number', group: 'proportion', default: 0.48, min: 0.36, max: 0.62, step: 0.06 },
        sonarRig: { type: 'select', group: 'structure', default: 'pulse_array', options: ['pulse_array', 'hydro_thrusters', 'streamlined'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ocean Pulse Recon',
            values: { colorway: 'ocean_pulse', accentColor: '', bodyLength: 1.38, finSpan: 0.48, sonarRig: 'pulse_array', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Coastal Scout',
            values: { colorway: 'coral_rescue', accentColor: '', bodyLength: 1.18, finSpan: 0.36, sonarRig: 'streamlined', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Abyssal Heavy Unit',
            values: { colorway: 'abyssal_stealth', accentColor: '', bodyLength: 1.62, finSpan: 0.62, sonarRig: 'hydro_thrusters', nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Deep Sonar Active',
            values: { colorway: 'ocean_pulse', accentColor: '#00E5FF', bodyLength: 1.40, finSpan: 0.50, sonarRig: 'pulse_array', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Rescue Hydro-Jet',
            values: { colorway: 'coral_rescue', accentColor: '#FF9E2C', bodyLength: 1.50, finSpan: 0.56, sonarRig: 'hydro_thrusters', nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['abyssal_sonar_buoy', 'coral_reef_drone', 'deepsea_manta_glider', 'hydro_pulse_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeCurvedPatch, makeRecessedPanel, makeFaceted, makeStrutBetween,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeConformedHeadArmor,
        makeConformedSaddlePad, buildCreatureFacialFeatures, buildCreatureFin, buildCreatureTail,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ocean_pulse', 'coral_rescue', 'abyssal_stealth'], 'ocean_pulse');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.18, 1.62, 1.38);
    const finSpan = clamp(options.finSpan, 0.36, 0.62, 0.48);
    const sonarRig = pick(options.sonarRig, ['pulse_array', 'hydro_thrusters', 'streamlined'], 'pulse_array');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, finSpan, sonarRig, nightMode, scale: S });

    const PALETTES = {
        ocean_pulse: {
            skin: '#2B6CB0', belly: '#E6F4FA', armor: '#EEF5FB',
            trim: '#2A3441', metal: '#B8C4D0', glass: '#8FD3F4', glow: '#00E5FF'
        },
        coral_rescue: {
            skin: '#2F7D8C', belly: '#FFF6E5', armor: '#E86A33',
            trim: '#353C47', metal: '#D4A24C', glass: '#AEE8F8', glow: '#FF9E2C'
        },
        abyssal_stealth: {
            skin: '#263248', belly: '#6B7D96', armor: '#3A4659',
            trim: '#1C222D', metal: '#9AA8B8', glass: '#6CB8E6', glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ocean_pulse;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.23 * S,
        chestRy: 0.25 * S,
        headLen: 0.50 * S,
        finSpan: finSpan * S,
        tailLen: 0.70 * S,
        flukeHalfW: finSpan * 0.72 * S,
        rBadge: 0.044 * S,
        rNacelle: 0.056 * S,
        rDish: 0.072 * S
    });

    const matSkin = makeMat('mat_dolphin_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.42, metalness: 0.05, microKind: 'hide_wrinkle'
    });
    const matBelly = makeMat('mat_dolphin_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.50, metalness: 0.02
    });
    const matArmor = makeMat('mat_armor_shell', 'primary_surface', {
        color: pal.armor, roughness: 0.36, metalness: 0.12, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_dark_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.04, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_metal_hw', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_sonar_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.56, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_sonic_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.70 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.70, nightUseAccent: true
    });

    const matUnitDecal = makeCanvasDecal('mat_unit_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = Math.min(w, h) * 0.46;
        ctx.fillStyle = '#1C2532';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#EEF5FB';
        ctx.lineWidth = w * 0.022;
        for (let i = 1; i <= 2; i++) {
            ctx.beginPath();
            ctx.arc(cx, cy, r * (0.28 * i), -Math.PI * 0.75, Math.PI * 0.15);
            ctx.stroke();
        }
        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.12, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#EEF5FB';
        ctx.font = `bold ${Math.round(h * 0.16)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SDU-07', cx, cy + r * 0.50, r * 1.35);
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.06,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ocean_pulse;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dolphin_skin) matByName.mat_dolphin_skin.color.set(p.skin);
        if (matByName.mat_dolphin_belly) matByName.mat_dolphin_belly.color.set(p.belly);
        if (matByName.mat_armor_shell) matByName.mat_armor_shell.color.set(p.armor);
        if (matByName.mat_dark_trim) matByName.mat_dark_trim.color.set(p.trim);
        if (matByName.mat_metal_hw) matByName.mat_metal_hw.color.set(p.metal);
        if (matByName.mat_sonar_glass) matByName.mat_sonar_glass.color.set(p.glass);
        if (matByName.mat_sonic_glow) {
            matByName.mat_sonic_glow.color.set(g);
            setDayEmissive(matByName.mat_sonic_glow, g, 0.45);
            setNightEmissive(matByName.mat_sonic_glow, g, 1.70);
        }
        if (matByName.mat_unit_decal) {
            setDayEmissive(matByName.mat_unit_decal, g, 0.15);
            setNightEmissive(matByName.mat_unit_decal, g, 0.65);
        }
    });

    // 1. Root & Torso
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-25, 25] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.80, 0.56, 0.035 * S, {
        dorsalRidge: 0.08, sternalKeel: 0.12
    });
    const torsoMesh = markNamedPart(makeMesh('dolphin_torso', torsoSpec.makeTorsoGeo(), matSkin));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.48);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.52);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.26, L.len * 0.60, 0.010 * S, 1 / (sMid.rx * 1.08), 0, { oval: 0.88 });
    const bellyMesh = makeMesh('dolphin_belly', bellyGeo, matBelly);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bellyMesh.position.set(0, sMid.botY + 0.005 * S, 0.02 * S);
    bodyPivot.add(bellyMesh);
    bellyGeo.dispose();

    // 2. Conformed Dorsal Sonar Harness & Secondary Hardware
    const harnessGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.42, L.halfL * 0.46, {
        segZ: 14, segA: 16, spanAngleDeg: 132, thickness: 0.018 * S, clearance: 0.004 * S
    });
    const harnessMesh = markNamedPart(makeMesh('dolphin_harness_pad', harnessGeo, matArmor));
    bodyPivot.add(harnessMesh);
    harnessGeo.dispose();

    const collarPts = [];
    for (let i = 0; i <= 10; i++) {
        const ang = (-66 + i * 13.2) * (Math.PI / 180);
        collarPts.push(torsoSpec.evalSurfaceAt(L.halfL * 0.44, ang, 0.022 * S));
    }
    const collarGeo = makeTaperedTube(collarPts, 0.014 * S, 12, 6, { profile: 'd_trim', normalHint: [0, 1, 0] });
    bodyPivot.add(makeMesh('dolphin_harness_collar', collarGeo, matTrim));
    collarGeo.dispose();

    const rearVentGeo = makeRecessedPanel(0.14 * S, 0.064 * S, 0.05 * S, 0.014 * S, 0.022 * S, 0.006 * S, { upAxis: '-z' });
    const rearVentMesh = makeMesh('dolphin_harness_rear_vent', rearVentGeo, matTrim);
    rearVentMesh.position.set(0, sRear.topY + 0.012 * S, -L.halfL * 0.42);
    bodyPivot.add(rearVentMesh);
    rearVentGeo.dispose();

    // Flush lateral hydro-intake louvers, acoustic rails & harness fasteners
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const intakePt = torsoSpec.evalSurfaceAt(L.halfL * 0.56, sgn * (94 * Math.PI / 180), 0.004 * S);
        const intakeGeo = makeTaperedTube(
            [[0, 0.068 * S, 0.020 * S], [sgn * 0.010 * S, 0, 0], [0, -0.068 * S, 0.020 * S]],
            [0.010 * S, 0.016 * S, 0.010 * S], 8, 6, { profile: 'd_trim', normalHint: [sgn, 0, 0] }
        );
        const intake = makeMesh(`dolphin_intake_${sideTag}`, intakeGeo, matTrim);
        intake.position.set(intakePt[0], intakePt[1], intakePt[2]);
        bodyPivot.add(intake);
        intakeGeo.dispose();

        const railPts = [
            torsoSpec.evalSurfaceAt(L.halfL * 0.34, sgn * (74 * Math.PI / 180), 0.014 * S),
            torsoSpec.evalSurfaceAt(0, sgn * (74 * Math.PI / 180), 0.014 * S),
            torsoSpec.evalSurfaceAt(-L.halfL * 0.34, sgn * (74 * Math.PI / 180), 0.014 * S)
        ];
        const railGeo = makeTaperedTube(railPts, [0.008 * S, 0.011 * S, 0.007 * S], 10, 6);
        bodyPivot.add(makeMesh(`dolphin_flank_rail_${sideTag}`, railGeo, matMetal));
        railGeo.dispose();

        for (const [idx, zPos] of [L.halfL * 0.28, -L.halfL * 0.24].entries()) {
            const boltPt = torsoSpec.evalSurfaceAt(zPos, sgn * (54 * Math.PI / 180), 0.020 * S);
            const boltGeo = makeFaceted(new THREE.CylinderGeometry(0.013 * S, 0.015 * S, 0.012 * S, 6));
            const bolt = makeMesh(`dolphin_harness_rivet_${sideTag}_${idx + 1}`, boltGeo, matMetal);
            bolt.position.set(boltPt[0], boltPt[1], boltPt[2]);
            bolt.rotation.z = -sgn * 0.85;
            bodyPivot.add(bolt);
            boltGeo.dispose();
        }
    }

    // 3. Asymmetric Hero Accents (Port Telemetry Mast + Starboard Circular SDU-07 Badge)
    const mastBase = torsoSpec.evalSurfaceAt(L.halfL * 0.22, 36 * Math.PI / 180, 0.012 * S);
    const mastGeo = makeTaperedTube(
        [
            [mastBase[0], mastBase[1] - 0.012 * S, mastBase[2]],
            [mastBase[0] + 0.032 * S, mastBase[1] + 0.11 * S, mastBase[2] - 0.045 * S],
            [mastBase[0] + 0.044 * S, mastBase[1] + 0.20 * S, mastBase[2] - 0.11 * S]
        ],
        [0.013 * S, 0.009 * S, 0.006 * S], 10, 6
    );
    bodyPivot.add(markNamedPart(makeMesh('dolphin_telemetry_mast', mastGeo, matMetal)));
    mastGeo.dispose();

    const beaconGeo = makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0));
    const beaconMesh = makeMesh('dolphin_telemetry_beacon', beaconGeo, matGlow, false);
    beaconMesh.position.set(mastBase[0] + 0.044 * S, mastBase[1] + 0.208 * S, mastBase[2] - 0.115 * S);
    bodyPivot.add(beaconMesh);
    beaconGeo.dispose();

    const badgeFrame = torsoSpec.evalSurfaceFrameAt(L.halfL * 0.10, -56 * Math.PI / 180, 0.018 * S);
    const badgeDiscGeo = makeRoundedBox(0.022 * S, L.rBadge * 2.15, L.rBadge * 2.15, 0.008 * S, 2);
    const badgeDisc = markNamedPart(makeMesh('dolphin_badge_disc', badgeDiscGeo, matArmor));
    badgeDisc.position.set(badgeFrame.pos[0], badgeFrame.pos[1], badgeFrame.pos[2]);
    bodyPivot.add(badgeDisc);
    badgeDiscGeo.dispose();
    mountSurfaceDecal('dolphin_badge_decal', badgeDisc, matUnitDecal, [L.rBadge * 1.82, L.rBadge * 1.82], {
        face: '-x', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: bodyPivot
    });

    // 4. Cranium, Melon Sonar Dome & Facial Features
    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, 0.022 * S, L.halfL - 0.04 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 20], y: [-35, 35], z: [-15, 15] }
    }));
    const headSpec = {
        headProfile: 'abyssal_predator', headLen: L.headLen,
        craniumW: 0.28 * S, craniumH: 0.25 * S, snoutW: 0.15 * S, snoutH: 0.12 * S, snoutDrop: 0.035 * S
    };
    const headMesh = markNamedPart(makeMesh('dolphin_head', makeCreatureHeadLoft(headSpec), matSkin));
    headPivot.add(headMesh);

    const face = buildCreatureFacialFeatures(
        headSpec, headMesh, headPivot,
        { skin: matSkin, trim: matArmor, trimDark: matTrim },
        { archetypeRole: 'abyssal_predator', irisColor: glowHex, pupilShape: 'round', fangPairs: 0, jawOpenRatio: 0.08 }
    );

    const headArmorGeo = makeConformedHeadArmor(headSpec, {
        tStart: 0.12, tEnd: 0.58, segZ: 10, segA: 12, spanAngleDeg: 118, thickness: 0.012 * S, clearance: 0.004 * S
    });
    headPivot.add(makeMesh('dolphin_head_armor', headArmorGeo, matArmor));
    headArmorGeo.dispose();

    // Forehead melon acoustic transducer core + translucent sonar lens
    const melonCoreGeo = makeLatheProfile([
        [0, 0], [0.056 * S, 0], [0.058 * S, 0.012 * S], [0.042 * S, 0.032 * S], [0, 0.038 * S]
    ], lodSeg(14, 8));
    const melonCore = makeMesh('dolphin_melon_core', melonCoreGeo, matGlow, false);
    melonCore.position.set(0, 0.088 * S, L.headLen * 0.34);
    melonCore.rotation.x = 0.56;
    headPivot.add(melonCore);
    melonCoreGeo.dispose();

    const melonDomeGeo = makeLatheProfile([
        [0, 0], [0.072 * S, 0], [0.074 * S, 0.018 * S], [0.056 * S, 0.046 * S], [0.024 * S, 0.060 * S], [0, 0.064 * S]
    ], lodSeg(16, 10));
    const melonDome = markNamedPart(makeMesh('dolphin_melon_dome', melonDomeGeo, matGlass, false));
    melonDome.position.set(0, 0.084 * S, L.headLen * 0.335);
    melonDome.rotation.x = 0.56;
    headPivot.add(melonDome);
    melonDomeGeo.dispose();

    const blowholeGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.036 * S, 0.014 * S], [0.022 * S, 0.018 * S], [0, 0.012 * S]
    ], 12);
    const blowhole = makeMesh('dolphin_blowhole_ring', blowholeGeo, matTrim);
    blowhole.position.set(0, 0.122 * S, L.headLen * 0.10);
    headPivot.add(blowhole);
    blowholeGeo.dispose();

    const jawHost = face?.jawHost || headPivot;
    const chinPodGeo = makeRoundedBox(0.064 * S, 0.034 * S, 0.10 * S, 0.012 * S, 2);
    const chinPod = makeMesh('dolphin_chin_sensor', chinPodGeo, matArmor);
    chinPod.position.set(0, -0.056 * S, L.headLen * 0.32);
    jawHost.add(chinPod);
    chinPodGeo.dispose();

    // 5. Dorsal Fin & Core Energy Node (Structure Knob Variants)
    buildCreatureFin('dolphin_dorsal_fin', torsoSpec, matArmor, {
        scale: S, placement: 'dorsal', zStart: 0.20 * S, zEnd: -0.26 * S,
        finSpan: L.finSpan * 0.66, sweepBack: 0.24 * S, thickness: 0.030 * S,
        rayCount: 2, rayMat: matGlow, parent: bodyPivot
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', bodyPivot, [0, sFront.topY + 0.032 * S, L.halfL * 0.26], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.0, bobHz: 0 }
    }));

    if (sonarRig === 'pulse_array') {
        const dishGeo = makeLatheProfile([
            [0, 0], [L.rDish * 0.52, 0], [L.rDish * 0.96, 0.036 * S], [L.rDish, 0.044 * S],
            [L.rDish * 0.84, 0.048 * S], [L.rDish * 0.24, 0.020 * S], [0, 0.022 * S]
        ], lodSeg(16, 10));
        const dish = markNamedPart(makeMesh('dolphin_sonar_dish', dishGeo, matArmor));
        dish.rotation.x = 0.34;
        corePivot.add(dish);
        dishGeo.dispose();

        const emitterGeo = makeFaceted(new THREE.OctahedronGeometry(0.030 * S, 0));
        const emitter = makeMesh('dolphin_sonar_core', emitterGeo, matGlow, false);
        emitter.position.set(0, 0.042 * S, 0.016 * S);
        corePivot.add(emitter);
        emitterGeo.dispose();

        for (const [idx, zOff] of [0.06 * S, -0.06 * S].entries()) {
            const ringGeo = makeTaperedTube(
                [[-0.062 * S, 0.012 * S, zOff], [0, 0.056 * S, zOff], [0.062 * S, 0.012 * S, zOff]],
                [0.008 * S, 0.012 * S, 0.008 * S], 10, 6
            );
            corePivot.add(makeMesh(`dolphin_pulse_arc_${idx + 1}`, ringGeo, matMetal));
            ringGeo.dispose();
        }
    } else if (sonarRig === 'hydro_thrusters') {
        const hubCapGeo = makeRoundedBox(0.092 * S, 0.036 * S, 0.12 * S, 0.012 * S, 2);
        corePivot.add(makeMesh('dolphin_thruster_core_cap', hubCapGeo, matTrim));
        hubCapGeo.dispose();

        const coreStripGeo = makeRoundedBox(0.044 * S, 0.016 * S, 0.088 * S, 0.005 * S, 2);
        const coreStrip = makeMesh('dolphin_thruster_core_glow', coreStripGeo, matGlow, false);
        coreStrip.position.set(0, 0.018 * S, 0);
        corePivot.add(coreStrip);
        coreStripGeo.dispose();

        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const rootPt = torsoSpec.evalSurfaceAt(-L.halfL * 0.16, sgn * (76 * Math.PI / 180), -0.015 * S);
            const podPos = [rootPt[0] + sgn * 0.115 * S, rootPt[1] + 0.010 * S, rootPt[2]];
            makeStrutBetween(`dolphin_thruster_pylon_${sideTag}`, rootPt, podPos, [0.020 * S, 0.016 * S], matMetal, {
                embed: 0.02 * S, radialSeg: 8, parent: bodyPivot
            });

            const podPivot = markNamedPart(mountPivotAtLocal(`thruster_${sideTag}_pivot`, bodyPivot, podPos, {
                role: 'thruster_gimbal', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-20, 20] }
            }));
            const podGeo = makeLatheProfile([
                [0, -0.14 * S], [L.rNacelle * 0.72, -0.14 * S], [L.rNacelle, -0.06 * S],
                [L.rNacelle, 0.09 * S], [L.rNacelle * 0.65, 0.14 * S], [0, 0.14 * S]
            ], lodSeg(14, 8));
            const podMesh = makeMesh(`dolphin_thruster_pod_${sideTag}`, podGeo, matArmor);
            podMesh.rotation.x = Math.PI * 0.5;
            podPivot.add(podMesh);
            podGeo.dispose();

            const nozGeo = makeLatheProfile([
                [0, -0.025 * S], [L.rNacelle * 0.56, -0.025 * S], [L.rNacelle * 0.64, 0.012 * S], [0, 0.012 * S]
            ], 12);
            const nozMesh = makeMesh(`dolphin_thruster_nozzle_${sideTag}`, nozGeo, matGlow, false);
            nozMesh.rotation.x = Math.PI * 0.5;
            nozMesh.position.set(0, 0, -0.142 * S);
            podPivot.add(nozMesh);
            nozGeo.dispose();

            addSocket(`thruster_fx_${sideTag}`, podPivot, [0, 0, -0.165 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
        }
    } else {
        const spineNodeGeo = makeRoundedBox(0.062 * S, 0.028 * S, 0.14 * S, 0.010 * S, 2);
        corePivot.add(makeMesh('dolphin_streamlined_sensor', spineNodeGeo, matArmor));
        spineNodeGeo.dispose();

        const lensGeo = makeRoundedBox(0.032 * S, 0.014 * S, 0.096 * S, 0.005 * S, 2);
        const lens = makeMesh('dolphin_streamlined_glow', lensGeo, matGlow, false);
        lens.position.set(0, 0.014 * S, 0);
        corePivot.add(lens);
        lensGeo.dispose();
    }

    // 6. Articulated Pectoral Flippers
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pPt = torsoSpec.evalSurfaceAt(L.halfL * 0.34, sgn * (112 * Math.PI / 180), -0.018 * S);
        const finPivot = markNamedPart(mountPivotAtLocal(`fin_${side}_pivot`, bodyPivot, pPt, {
            role: 'pectoral_fin', order: 'XYZ', axes: ['y', 'z'], limitsDeg: { y: [-32, 32], z: [-28, 28] }
        }));
        const cuffGeo = makeRoundedBox(0.044 * S, 0.056 * S, 0.14 * S, 0.014 * S, 2);
        finPivot.add(makeMesh(`dolphin_pectoral_collar_${side}`, cuffGeo, matTrim));
        cuffGeo.dispose();

        buildCreatureFin(`dolphin_pectoral_${side}`, null, matArmor, {
            scale: S, placement: `pectoral_${side}`, zStart: 0.12 * S, zEnd: -0.14 * S,
            finSpan: L.finSpan, sweepBack: 0.22 * S, thickness: 0.026 * S,
            rayCount: 2, rayMat: matSkin, parent: finPivot
        });
    }

    // 7. Skinned Propulsion Tail & Horizontal Dolphin Flukes
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matSkin, {
        scale: S, style: 'aquatic_propulsion', name: 'dolphin_tail',
        length: L.tailLen, rMid: 0.082 * S, rTip: 0.036 * S, boneCount: 3, bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, {
            role: 'tail_swim', kind: 'skinned_bone', order: 'XYZ',
            axes: ['x', 'y'], limitsDeg: { x: [-35, 35], y: [-24, 24] }
        });
    }

    for (const [idx, rRing] of [0.098 * S, 0.068 * S].entries()) {
        const ringGeo = makeLatheProfile([
            [0, -0.022 * S], [rRing, -0.022 * S], [rRing * 1.04, 0], [rRing, 0.022 * S], [0, 0.022 * S]
        ], 12);
        const ringMesh = makeMesh(`dolphin_tail_ring_${idx + 1}`, ringGeo, matArmor);
        ringMesh.rotation.x = Math.PI * 0.5;
        ringMesh.position.set(0, 0, -0.08 * S);
        tailRes.bones[idx].add(ringMesh);
        ringGeo.dispose();
    }

    const flukeHubGeo = makeRoundedBox(0.096 * S, 0.056 * S, 0.11 * S, 0.018 * S, 2);
    const flukeHub = makeMesh('dolphin_fluke_hub', flukeHubGeo, matTrim);
    flukeHub.position.set(0, 0, -0.015 * S);
    tailRes.tipBone.add(flukeHub);
    flukeHubGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const flukeGeo = makeLoftSurface(
            [
                [sgn * 0.015 * S, 0, 0.030 * S],
                [sgn * L.flukeHalfW * 0.48, 0.004 * S, -0.055 * S],
                [sgn * L.flukeHalfW, -0.006 * S, -0.215 * S]
            ],
            [
                { t: 0, profile: 'airfoil', thickness: 0.034 * S, chord: 0.15 * S },
                { t: 0.52, profile: 'airfoil', thickness: 0.024 * S, chord: 0.125 * S },
                { t: 1.0, profile: 'airfoil', thickness: 0.010 * S, chord: 0.042 * S }
            ],
            { tubularSeg: 10, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
        );
        tailRes.tipBone.add(markNamedPart(makeMesh(`dolphin_fluke_${side}`, flukeGeo, matArmor)));
        flukeGeo.dispose();

        const edgeGeo = makeTaperedTube(
            [
                [sgn * 0.04 * S, 0, -0.045 * S],
                [sgn * L.flukeHalfW * 0.52, 0.002 * S, -0.112 * S],
                [sgn * L.flukeHalfW * 0.88, -0.004 * S, -0.195 * S]
            ],
            [0.007 * S, 0.008 * S, 0.004 * S], 8, 6
        );
        tailRes.tipBone.add(makeMesh(`dolphin_fluke_glow_${side}`, edgeGeo, matGlow, false));
        edgeGeo.dispose();
    }

    // 8. Sockets & Colliders
    addSocket('head_top', headPivot, [0, 0.15 * S, 0.08 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.035 * S, L.headLen * 0.78], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(bodyPivot, { name: 'col_dolphin_body', type: 'capsule', axis: 'z', parentNode: bodyPivot, layer: 'creature' });
    addAutoCollider(headPivot, { name: 'col_dolphin_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {
            tailLength: Number(L.tailLen.toFixed(4)),
            finSpan: Number((L.finSpan * 2).toFixed(4))
        }
    });
}