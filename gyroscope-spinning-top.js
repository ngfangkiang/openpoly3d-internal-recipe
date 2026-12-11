// Asset: gyroscope_spinning_top | Pack: science_edu | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'gyroscope_spinning_top',
    name: 'Precision Gyroscope Spinning Top',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'rotary_instrument', 'desktop_kinetic'],
    sceneTags: ['science', 'physics', 'gyroscope', 'spinning_top', 'brass', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'brass_observatory', options: ['brass_observatory', 'cobalt_lab', 'titanium_stealth'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rotorRadius: { type: 'number', group: 'proportion', default: 0.34, min: 0.28, max: 0.42, step: 0.02 },
        gimbalCount: { type: 'integer', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Observatory Brass Gyro',
            values: { colorway: 'brass_observatory', accentColor: '', rotorRadius: 0.34, gimbalCount: 2, hasPedestal: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Lab Spinner',
            values: { colorway: 'cobalt_lab', accentColor: '', rotorRadius: 0.28, gimbalCount: 1, hasPedestal: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Triple-Gimbal Master',
            values: { colorway: 'brass_observatory', accentColor: '#FF9E2C', rotorRadius: 0.42, gimbalCount: 3, hasPedestal: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Telemetry Gyro',
            values: { colorway: 'cobalt_lab', accentColor: '#00E5FF', rotorRadius: 0.36, gimbalCount: 2, hasPedestal: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Stealth Orbital Top',
            values: { colorway: 'titanium_stealth', accentColor: '#FF3B6B', rotorRadius: 0.32, gimbalCount: 3, hasPedestal: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['orbital_armillary_sphere', 'newton_cradle_balance', 'brass_barometer_dial', 'magnetic_levitation_globe'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['brass_observatory', 'cobalt_lab', 'titanium_stealth'], 'brass_observatory');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rotorRadius = clamp(options.rotorRadius, 0.28, 0.42, 0.34);
    const gimbalCount = clampInt(options.gimbalCount, 1, 3, 2);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, rotorRadius, gimbalCount, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        brass_observatory: { brass: '#D4A24C', steel: '#B8C4D0', enamel: '#2E435A', plinth: '#262422', glow: '#FF9E2C' },
        cobalt_lab: { brass: '#2F6FD6', steel: '#DCE4EC', enamel: '#EEF3F8', plinth: '#222832', glow: '#00E5FF' },
        titanium_stealth: { brass: '#6E7886', steel: '#3A414A', enamel: '#2A3038', plinth: '#1C2026', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.brass_observatory;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const rRotorVal = rotorRadius * S;
    const ringGap = 0.056 * S;
    const rInnerVal = rRotorVal + 0.068 * S;
    const rMidVal = gimbalCount >= 2 ? rInnerVal + ringGap : rInnerVal;
    const rOuterVal = gimbalCount >= 3 ? rMidVal + ringGap : rMidVal;
    const tipHVal = 0.15 * S;
    const plinthHVal = hasPedestal ? 0.16 * S : 0;
    const cupTopYVal = hasPedestal ? plinthHVal + 0.072 * S : 0;
    const gyroCenterYVal = cupTopYVal + tipHVal + rOuterVal - (hasPedestal ? 0.012 * S : 0);

    const L = strictLayout({
        S,
        gimbalCount,
        hasPedestal: hasPedestal ? 1 : 0,
        rRotor: rRotorVal,
        rInner: rInnerVal,
        rMid: rMidVal,
        rOuter: rOuterVal,
        rTubeOuter: 0.024 * S,
        rTubeMid: 0.019 * S,
        rTubeInner: 0.016 * S,
        rAxle: 0.016 * S,
        tipH: tipHVal,
        finialH: 0.16 * S,
        plinthW: Math.max(0.66 * S, rOuterVal * 1.48),
        plinthH: plinthHVal,
        plinthD: Math.max(0.58 * S, rOuterVal * 1.32),
        cupTopY: cupTopYVal,
        gyroCenterY: gyroCenterYVal,
        rimH: 0.092 * S,
        webH: 0.036 * S
    });

    const matBrass = makeMat('mat_gyro_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matSteel = makeMat('mat_gyro_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, microKind: 'metal'
    });
    const matEnamel = makeMat('mat_gyro_enamel', 'primary_surface', {
        color: pal.enamel, roughness: 0.44, metalness: 0.12, hdrClearcoat: 0.55
    });
    const matPlinth = makeMat('mat_gyro_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_gyro_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_gyro_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matDialDecal = makeCanvasDecal('mat_gyro_dial_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx2d.fillStyle = '#181D26';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad - 8, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let i = 0; i < 24; i++) {
            const ang = (i / 24) * Math.PI * 2;
            const major = i % 6 === 0;
            const r0 = rad - (major ? 34 : 20);
            const r1 = rad - 12;
            ctx2d.strokeStyle = major ? glowHex : '#B8C4D0';
            ctx2d.lineWidth = major ? 6 : 3;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
            ctx2d.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('RPM x1K', cx, cy + 54, w * 0.55);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_gyro_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141923';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 38px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('GYRO-09 PRECISION', 34, 68, w - 68);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('12,000 RPM · 3-AXIS BALANCE', 34, 118, w - 68);
    }, {
        width: 512, height: 160,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.brass_observatory;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gyro_brass) matByName.mat_gyro_brass.color.set(p.brass);
        if (matByName.mat_gyro_steel) matByName.mat_gyro_steel.color.set(p.steel);
        if (matByName.mat_gyro_enamel) matByName.mat_gyro_enamel.color.set(p.enamel);
        if (matByName.mat_gyro_plinth) matByName.mat_gyro_plinth.color.set(p.plinth);
        if (matByName.mat_gyro_glow) {
            matByName.mat_gyro_glow.color.set(g);
            setDayEmissive(matByName.mat_gyro_glow, g, 0.35);
            setNightEmissive(matByName.mat_gyro_glow, g, 1.55);
        }
        if (matByName.mat_gyro_dial_decal) {
            setDayEmissive(matByName.mat_gyro_dial_decal, g, 0.20);
            setNightEmissive(matByName.mat_gyro_dial_decal, g, 1.15);
        }
        if (matByName.mat_gyro_plaque_decal) {
            setDayEmissive(matByName.mat_gyro_plaque_decal, g, 0.25);
            setNightEmissive(matByName.mat_gyro_plaque_decal, g, 1.35);
        }
    });

    const latheSeg = lodSeg(28, 16);
    const torusRadSeg = lodSeg(12, 8);
    const torusTubSeg = lodSeg(32, 20);
    const pedestalMeshes = [];

    if (hasPedestal) {
        const footH = 0.026 * S;
        const plinth = markNamedPart(makeMesh(
            'gyro_pedestal_plinth',
            makeRoundedBox(L.plinthW, L.plinthH - footH * 0.5, L.plinthD, 0.036 * S, 3, roleProfile.smoothness),
            matPlinth
        ));
        plinth.position.set(0, footH * 0.5 + (L.plinthH - footH * 0.5) * 0.5, 0);
        animGroup.add(plinth);
        pedestalMeshes.push(plinth);

        const footGeo = makeLatheProfile([
            [0, 0], [0.052 * S, 0], [0.056 * S, 0.010 * S],
            [0.044 * S, footH], [0, footH]
        ], lodSeg(16, 10));
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`gyro_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
                foot.position.set(sx * (L.plinthW * 0.39), 0, sz * (L.plinthD * 0.37));
                animGroup.add(foot);
                pedestalMeshes.push(foot);
            }
        }
        footGeo.dispose();

        const deckPlateGeo = makeLatheProfile([
            [0, 0], [L.plinthD * 0.42, 0], [L.plinthD * 0.40, 0.016 * S],
            [L.plinthD * 0.34, 0.024 * S], [0, 0.024 * S]
        ], latheSeg);
        const deckPlate = markNamedPart(makeMesh('gyro_pedestal_deck_plate', deckPlateGeo, matEnamel));
        deckPlate.position.set(0, L.plinthH - 0.004 * S, 0);
        animGroup.add(deckPlate);
        pedestalMeshes.push(deckPlate);
        deckPlateGeo.dispose();

        const cupGeo = makeLatheProfile([
            [0, 0], [0.088 * S, 0], [0.072 * S, 0.022 * S], [0.048 * S, 0.042 * S],
            [0.058 * S, 0.076 * S], [0.042 * S, 0.076 * S], [0.024 * S, 0.056 * S], [0, 0.052 * S]
        ], latheSeg);
        const bearingCup = markNamedPart(makeMesh('gyro_bearing_cup', cupGeo, matBrass));
        bearingCup.position.set(0, L.plinthH, 0);
        animGroup.add(bearingCup);
        pedestalMeshes.push(bearingCup);
        cupGeo.dispose();

        const cupRing = makeMesh('gyro_cup_glow_ring', new THREE.TorusGeometry(0.058 * S, 0.006 * S, 8, lodSeg(24, 14)), matGlow, false);
        cupRing.rotation.x = Math.PI * 0.5;
        cupRing.position.set(0, L.plinthH + 0.068 * S, 0);
        animGroup.add(cupRing);

        const studGeo = makeLatheProfile([
            [0, 0], [0.024 * S, 0], [0.026 * S, 0.016 * S], [0.018 * S, 0.022 * S], [0, 0.022 * S]
        ], 12);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const stud = makeMesh(`gyro_deck_stud_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, studGeo, matSteel);
                stud.position.set(sx * (L.plinthW * 0.38), L.plinthH - 0.004 * S, sz * (L.plinthD * 0.36));
                animGroup.add(stud);
            }
        }
        studGeo.dispose();

        const plaqueBezel = markNamedPart(makeMesh(
            'gyro_plaque_bezel',
            makeRoundedBox(0.36 * S, 0.105 * S, 0.040 * S, 0.012 * S, 2, roleProfile.smoothness),
            matBrass
        ));
        mountOnBounds(plaqueBezel, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
        mountSurfaceDecal('gyro_plaque_face', plaqueBezel, matPlaqueDecal, [0.31 * S, 0.078 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const rearPort = makeMesh(
            'gyro_rear_calibration_bay',
            makeRecessedPanel(L.plinthW * 0.48, L.plinthH * 0.56, 0.036 * S, 0.022 * S, 0.020 * S, 0.006 * S),
            matSteel
        );
        rearPort.rotation.y = Math.PI;
        rearPort.position.set(0, L.plinthH * 0.52, -L.plinthD * 0.5 + 0.008 * S);
        animGroup.add(rearPort);

        const rearCap = makeMesh(
            'gyro_rear_serial_plate',
            makeRoundedBox(0.14 * S, 0.044 * S, 0.016 * S, 0.005 * S, 2, 2.4),
            matBrass
        );
        rearCap.position.set(0, L.plinthH * 0.52, -L.plinthD * 0.5 - 0.004 * S);
        animGroup.add(rearCap);
    }

    const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.gyroCenterY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const outerRingMesh = markNamedPart(makeMesh(
        'gyro_outer_gimbal_ring',
        new THREE.TorusGeometry(L.rOuter, L.rTubeOuter, torusRadSeg, torusTubSeg),
        matBrass
    ));
    ring1Pivot.add(outerRingMesh);

    const tipGeo = makeLatheProfile([
        [0, 0], [0.012 * S, 0.016 * S], [0.028 * S, 0.056 * S],
        [0.046 * S, 0.086 * S], [0.034 * S, 0.118 * S],
        [0.048 * S, L.tipH + 0.014 * S], [0, L.tipH + 0.014 * S]
    ], latheSeg);
    const bottomTip = markNamedPart(makeMesh('gyro_pivot_needle', tipGeo, matSteel));
    bottomTip.position.set(0, -(L.rOuter + L.tipH), 0);
    ring1Pivot.add(bottomTip);
    tipGeo.dispose();

    const tipCollarGeo = makeLatheProfile([
        [0, 0], [0.054 * S, 0], [0.058 * S, 0.020 * S], [0.048 * S, 0.038 * S], [0, 0.038 * S]
    ], lodSeg(20, 12));
    const bottomCollar = makeMesh('gyro_bottom_collar', tipCollarGeo, matEnamel);
    bottomCollar.position.set(0, -L.rOuter - 0.032 * S, 0);
    ring1Pivot.add(bottomCollar);
    tipCollarGeo.dispose();

    const finialGeo = makeLatheProfile([
        [0, 0], [0.048 * S, 0], [0.034 * S, 0.034 * S], [0.058 * S, 0.068 * S],
        [0.064 * S, 0.098 * S], [0.042 * S, 0.128 * S], [0.024 * S, L.finialH], [0, L.finialH]
    ], latheSeg);
    const topFinial = markNamedPart(makeMesh('gyro_top_finial', finialGeo, matBrass));
    topFinial.position.set(0, L.rOuter - 0.014 * S, 0);
    ring1Pivot.add(topFinial);
    finialGeo.dispose();

    const finialJewel = makeMesh(
        'gyro_finial_jewel',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.030 * S, 0))),
        matGlow,
        false
    );
    finialJewel.position.set(0, L.rOuter + L.finialH + 0.010 * S, 0);
    ring1Pivot.add(finialJewel);

    const finialLoop = makeMesh(
        'gyro_pull_eyelet',
        new THREE.TorusGeometry(0.034 * S, 0.008 * S, 8, 18),
        matSteel
    );
    finialLoop.position.set(0, L.rOuter + 0.095 * S, 0.048 * S);
    finialLoop.rotation.y = Math.PI * 0.5;
    ring1Pivot.add(finialLoop);

    const clampGeo = makeRoundedBox(0.062 * S, 0.062 * S, 0.062 * S, 0.014 * S, 2, roleProfile.smoothness);
    for (const angDeg of [0, 90, 180, 270]) {
        const rad = (angDeg * Math.PI) / 180;
        const clampMesh = makeMesh(`gyro_outer_clamp_${angDeg}`, clampGeo, matEnamel);
        clampMesh.position.set(Math.cos(rad) * L.rOuter, Math.sin(rad) * L.rOuter, 0);
        ring1Pivot.add(clampMesh);
    }
    clampGeo.dispose();

    const boltGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.072 * S, 8);
    for (const angDeg of [45, 135, 225, 315]) {
        const rad = (angDeg * Math.PI) / 180;
        const stud = makeMesh(`gyro_outer_stud_${angDeg}`, boltGeo, matSteel);
        stud.position.set(Math.cos(rad) * L.rOuter, Math.sin(rad) * L.rOuter, 0);
        stud.rotation.x = Math.PI * 0.5;
        ring1Pivot.add(stud);
    }
    boltGeo.dispose();

    let rotorHost = ring1Pivot;
    let rRotorParentRing = L.rOuter;

    if (gimbalCount >= 2) {
        const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', ring1Pivot, [0, 0, 0], {
            role: 'gimbal_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-180, 180] },
            idleMotion: { spinRpm: 18, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring2Offset = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [0.34, 0, 0] });

        const midRingMesh = markNamedPart(makeMesh(
            'gyro_mid_gimbal_ring',
            new THREE.TorusGeometry(L.rMid, L.rTubeMid, torusRadSeg, torusTubSeg),
            matSteel
        ));
        ring2Offset.add(midRingMesh);

        const capGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.018 * S, 10);
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            makeStrutBetween(
                `gyro_trunnion_mid_${tag}`,
                [sx * L.rOuter, 0, 0],
                [sx * L.rMid, 0, 0],
                0.013 * S,
                matBrass,
                { embed: 0.014 * S, radialSeg: 10, parent: ring1Pivot }
            );
            const cap = makeMesh(`gyro_trunnion_mid_cap_${tag}`, capGeo, matBrass);
            cap.rotation.z = Math.PI * 0.5;
            cap.position.set(sx * (L.rOuter + 0.026 * S), 0, 0);
            ring1Pivot.add(cap);
        }
        capGeo.dispose();

        rotorHost = ring2Offset;
        rRotorParentRing = L.rMid;
    }

    if (gimbalCount >= 3) {
        const ring3Pivot = markNamedPart(mountPivotAtLocal('ring_3_pivot', rotorHost, [0, 0, 0], {
            role: 'gimbal_roll', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] },
            idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring3Offset = makeOffsetGroup(ring3Pivot, 'ring_3_offset', { rot: [0, 0, -0.26] });

        const innerRingMesh = markNamedPart(makeMesh(
            'gyro_inner_gimbal_ring',
            new THREE.TorusGeometry(L.rInner, L.rTubeInner, torusRadSeg, torusTubSeg),
            matBrass
        ));
        innerRingMesh.rotation.y = Math.PI * 0.5;
        ring3Offset.add(innerRingMesh);

        const capGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.016 * S, 10);
        for (const sy of [-1, 1]) {
            const tag = sy > 0 ? 't' : 'b';
            makeStrutBetween(
                `gyro_trunnion_inner_${tag}`,
                [0, sy * L.rMid, 0],
                [0, sy * L.rInner, 0],
                0.011 * S,
                matSteel,
                { embed: 0.012 * S, radialSeg: 10, parent: rotorHost }
            );
            const cap = makeMesh(`gyro_trunnion_inner_cap_${tag}`, capGeo, matEnamel);
            cap.position.set(0, sy * (L.rMid + 0.020 * S), 0);
            rotorHost.add(cap);
        }
        capGeo.dispose();

        rotorHost = ring3Offset;
        rRotorParentRing = L.rInner;
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', rotorHost, [0, 0, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 120, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const axleHalfLen = rRotorParentRing + 0.008 * S;
    const axleGeo = makeLatheProfile([
        [0, -axleHalfLen], [L.rAxle * 0.72, -axleHalfLen], [L.rAxle, -axleHalfLen + 0.022 * S],
        [L.rAxle, -0.070 * S], [L.rAxle * 1.65, -0.056 * S], [L.rAxle * 1.65, 0.056 * S],
        [L.rAxle, 0.070 * S], [L.rAxle, axleHalfLen - 0.022 * S],
        [L.rAxle * 0.72, axleHalfLen], [0, axleHalfLen]
    ], lodSeg(18, 12));
    const spindleShaft = markNamedPart(makeMesh('gyro_spindle_axle', axleGeo, matSteel));
    corePivot.add(spindleShaft);
    axleGeo.dispose();

    const nutGeo = new THREE.CylinderGeometry(0.026 * S, 0.026 * S, 0.024 * S, 6);
    for (const sy of [-1, 1]) {
        const nut = makeMesh(`gyro_pole_bearing_nut_${sy > 0 ? 't' : 'b'}`, nutGeo, matBrass);
        nut.position.set(0, sy * (rRotorParentRing - 0.008 * S), 0);
        rotorHost.add(nut);
    }
    nutGeo.dispose();

    const rimHalfH = L.rimH * 0.5;
    const rimInnerR = L.rRotor * 0.70;
    const rimGeo = makeLatheProfile([
        [0, -L.webH * 0.5], [rimInnerR, -L.webH * 0.5],
        [rimInnerR + 0.012 * S, -rimHalfH], [L.rRotor - 0.016 * S, -rimHalfH],
        [L.rRotor, -rimHalfH + 0.018 * S], [L.rRotor, rimHalfH - 0.018 * S],
        [L.rRotor - 0.016 * S, rimHalfH], [rimInnerR + 0.012 * S, rimHalfH],
        [rimInnerR, L.webH * 0.5], [0, L.webH * 0.5]
    ], latheSeg);
    const flywheelRim = markNamedPart(makeMesh('gyro_flywheel_rim', rimGeo, matBrass));
    corePivot.add(flywheelRim);
    rimGeo.dispose();

    const webHubGeo = makeLatheProfile([
        [0, -0.032 * S], [L.rRotor * 0.34, -0.032 * S], [L.rRotor * 0.38, -0.018 * S],
        [L.rRotor * 0.38, 0.018 * S], [L.rRotor * 0.34, 0.032 * S], [0, 0.032 * S]
    ], latheSeg);
    const flywheelHub = markNamedPart(makeMesh('gyro_flywheel_hub', webHubGeo, matEnamel));
    corePivot.add(flywheelHub);
    webHubGeo.dispose();

    const spokeLen = L.rRotor * 0.44;
    const spokeGeo = makeRoundedBox(spokeLen, 0.028 * S, 0.044 * S, 0.008 * S, 2, roleProfile.smoothness);
    const weightGeo = makeRoundedBox(0.038 * S, L.rimH * 0.72, 0.056 * S, 0.010 * S, 2, 2.4);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const spoke = makeMesh(`gyro_rotor_spoke_${i + 1}`, spokeGeo, matSteel);
        spoke.position.set(Math.cos(ang) * (L.rRotor * 0.52), 0, Math.sin(ang) * (L.rRotor * 0.52));
        spoke.rotation.y = -ang;
        corePivot.add(spoke);

        const weight = makeMesh(`gyro_balance_weight_${i + 1}`, weightGeo, matEnamel);
        weight.position.set(Math.cos(ang) * (L.rRotor - 0.006 * S), 0, Math.sin(ang) * (L.rRotor - 0.006 * S));
        weight.rotation.y = -ang;
        corePivot.add(weight);
    }
    spokeGeo.dispose();
    weightGeo.dispose();

    const rpmRingTop = makeMesh(
        'gyro_rpm_glow_ring_top',
        new THREE.TorusGeometry(L.rRotor * 0.86, 0.008 * S, 8, torusTubSeg),
        matGlow,
        false
    );
    rpmRingTop.rotation.x = Math.PI * 0.5;
    rpmRingTop.position.set(0, rimHalfH + 0.003 * S, 0);
    corePivot.add(rpmRingTop);

    const rpmRingBot = makeMesh(
        'gyro_rpm_glow_ring_bot',
        new THREE.TorusGeometry(L.rRotor * 0.86, 0.008 * S, 8, torusTubSeg),
        matGlow,
        false
    );
    rpmRingBot.rotation.x = Math.PI * 0.5;
    rpmRingBot.position.set(0, -rimHalfH - 0.003 * S, 0);
    corePivot.add(rpmRingBot);

    const rDialCap = L.rRotor * 0.30;
    const dialCap = makeMesh(
        'gyro_tach_dial_cap',
        new THREE.CylinderGeometry(rDialCap, rDialCap, 0.016 * S, lodSeg(24, 14)),
        matSteel
    );
    dialCap.position.set(0, 0.030 * S, 0);
    corePivot.add(dialCap);

    const dialSize = rDialCap * 1.76;
    mountSurfaceDecal('gyro_tach_dial_face', dialCap, matDialDecal, [dialSize, dialSize], {
        face: '+y', shape: 'circle', surfaceOffset: 0.004 * S, parent: corePivot
    });

    const coreGem = markNamedPart(makeMesh(
        'gyro_balance_core_gem',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0))),
        matGlow,
        false
    ));
    coreGem.position.set(0, 0.068 * S, 0);
    corePivot.add(coreGem);

    const coreGlassDome = makeMesh(
        'gyro_core_glass_dome',
        new THREE.SphereGeometry(0.064 * S, lodSeg(18, 12), lodSeg(12, 8)),
        matGlass,
        false
    );
    coreGlassDome.position.set(0, 0.068 * S, 0);
    corePivot.add(coreGlassDome);

    const topAnchorY = L.gyroCenterY + L.rOuter + L.finialH + 0.14 * S;
    addSocket('label_anchor', animGroup, [0, topAnchorY, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    if (hasPedestal && pedestalMeshes.length > 0) {
        addAutoCollider(pedestalMeshes, { name: 'col_gyro_pedestal', type: 'box', parentNode: animGroup, layer: 'prop' });
    }
    addAutoCollider(ring1Pivot, { name: 'col_gyro_assembly', type: 'sphere', parentNode: animGroup, layer: 'prop' });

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