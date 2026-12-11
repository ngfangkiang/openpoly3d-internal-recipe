// Asset: mech_ice_worm | Pack: mecha_kaiju | OpenPoly3D V1.0 Recipe
// Cryo-Borer Mechanical Ice Worm: segmented armored torso, rotary ice-drill maw,
// articulated pectoral stabilizer fins, asymmetric cryo-tank & sonar mast, and skinned 4-bone tail.

export const meta = {
    id: 'mech_ice_worm',
    name: 'Cryo-Borer Mechanical Ice Worm',
    pack: 'mecha_kaiju',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'ground', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['burrowing_creature', 'cryo_drill_maw', 'articulated_segments'],
    sceneTags: ['mecha', 'kaiju', 'ice', 'worm', 'cryo', 'arctic', 'mechanical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'glacier_steel', options: ['glacier_steel', 'arctic_cobalt', 'obsidian_frost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.40, min: 1.15, max: 1.65, step: 0.10 },
        finSpan: { type: 'number', group: 'proportion', default: 0.42, min: 0.30, max: 0.56, step: 0.06 },
        dorsalCryoSpines: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Glacier Cryo-Borer', values: { colorway: 'glacier_steel', accentColor: '', bodyLength: 1.40, finSpan: 0.42, dorsalCryoSpines: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Frost-Grub', values: { colorway: 'arctic_cobalt', accentColor: '', bodyLength: 1.15, finSpan: 0.30, dorsalCryoSpines: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Apex Permafrost Wyrm', values: { colorway: 'obsidian_frost', accentColor: '', bodyLength: 1.65, finSpan: 0.56, dorsalCryoSpines: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Sub-Zero Overdrive', values: { colorway: 'glacier_steel', accentColor: '#00E5FF', bodyLength: 1.40, finSpan: 0.44, dorsalCryoSpines: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Smooth Bore-Drone', values: { colorway: 'arctic_cobalt', accentColor: '#38BDF8', bodyLength: 1.50, finSpan: 0.50, dorsalCryoSpines: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cryo_drill_mech', 'arctic_kaiju_beetle', 'glacier_bore_rig', 'frost_sentinel_drone'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeConformedHeadArmor,
        buildCreatureFacialFeatures, buildCreatureFin, buildCreatureTail,
        makeTaperedTube, makeCurvedPatch, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['glacier_steel', 'arctic_cobalt', 'obsidian_frost'], 'glacier_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.15, 1.65, 1.40);
    const finSpan = clamp(options.finSpan, 0.30, 0.56, 0.42);
    const dorsalCryoSpines = options.dorsalCryoSpines !== undefined ? Boolean(options.dorsalCryoSpines) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, finSpan, dorsalCryoSpines, nightMode, scale: S });

    const PALETTES = {
        glacier_steel: { armor: '#C8D8E4', frame: '#3B4552', hardware: '#B4C2CE', ice: '#8FD3F4', glow: '#00E5FF', stripe: '#2F6FD6' },
        arctic_cobalt: { armor: '#35699E', frame: '#293340', hardware: '#D4A24C', ice: '#A6E3FF', glow: '#38BDF8', stripe: '#EEF5FB' },
        obsidian_frost: { armor: '#3A424E', frame: '#232830', hardware: '#9FB1C2', ice: '#7CC6FE', glow: '#FF3B6B', stripe: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.glacier_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.23 * S,
        chestRy: 0.24 * S,
        headLen: 0.44 * S,
        finSpan: finSpan * S,
        tailLen: 0.84 * S,
        rDrill: 0.095 * S,
        drillLen: 0.22 * S,
        rTank: 0.056 * S,
        tankLen: 0.24 * S
    });

    const matArmor = makeMat('mat_worm_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.38, metalness: 0.42, hdrMetalness: 0.72,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matFrame = makeMat('mat_worm_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.56, metalness: 0.44, hdrMetalness: 0.65,
        microKind: 'rubber', weathering: 'subtle'
    });
    const matHardware = makeMat('mat_worm_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88,
        microKind: 'metal'
    });
    const matIce = makeMat('mat_worm_ice', 'glass_clear', {
        color: pal.ice, roughness: 0.12, metalness: 0.14,
        transparent: true, opacity: 0.82, depthWrite: false, side: THREE.FrontSide
    });
    const matCore = makeMat('mat_worm_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.48,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.48,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_worm_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.frame;
        ctx.fillRect(16, 20, w - 32, h - 40);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 8;
        ctx.strokeRect(24, 28, w - 48, h - 56);
        ctx.fillStyle = pal.stripe;
        for (let i = 0; i < 4; i++) {
            const x0 = 40 + i * 30;
            ctx.beginPath();
            ctx.moveTo(x0, 44);
            ctx.lineTo(x0 + 16, 44);
            ctx.lineTo(x0 + 4, h - 44);
            ctx.lineTo(x0 - 12, h - 44);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('CRYO-09', 180, h * 0.48, w - 210);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.12 });

    const matGauge = makeCanvasDecal('mat_worm_gauge', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#1B2430';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.78, Math.PI * 0.75, Math.PI * 2.05);
        ctx.stroke();
        ctx.strokeStyle = '#FF3B6B';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.78, Math.PI * 2.05, Math.PI * 2.35);
        ctx.stroke();
        ctx.strokeStyle = '#EEF5FB';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.56, cy - r * 0.36);
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, 12, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.16, metalness: 0.10 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.glacier_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_worm_armor) matByName.mat_worm_armor.color.set(p.armor);
        if (matByName.mat_worm_frame) matByName.mat_worm_frame.color.set(p.frame);
        if (matByName.mat_worm_hardware) matByName.mat_worm_hardware.color.set(p.hardware);
        if (matByName.mat_worm_ice) matByName.mat_worm_ice.color.set(p.ice);
        if (matByName.mat_worm_core) {
            matByName.mat_worm_core.color.set(g);
            setDayEmissive(matByName.mat_worm_core, g, 0.48);
            setNightEmissive(matByName.mat_worm_core, g, 1.65);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-25, 25] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.86, 0.74, 0.035 * S, {
        dorsalRidge: 0.08, sternalKeel: 0.10, bellyFlat: 0.12
    });
    const torsoMesh = markNamedPart(makeMesh('worm_inner_chassis', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 14 }), matFrame));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.34);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.36);

    const segCount = 5;
    let leadPlateMesh = null;
    for (let i = 0; i < segCount; i++) {
        const u = segCount > 1 ? i / (segCount - 1) : 0.5;
        const zSeg = L.halfL * (0.48 - u * 0.96);
        const sl = torsoSpec.evalAtZ(zSeg);
        const plateW = sl.rx * 2.18;
        const plateLen = (L.len / segCount) * 0.78;
        const plateGeo = makeCurvedPatch(plateW, plateLen, 0.018 * S, 1 / (sl.rx * 0.94), 0.15 / S, { segX: 10, segY: 4, oval: 0.15 });
        const plate = makeMesh(`worm_carapace_seg_${i + 1}`, plateGeo, matArmor);
        plate.rotation.x = -Math.PI * 0.5;
        plate.position.set(0, sl.topY + 0.012 * S, zSeg);
        bodyPivot.add(plate);
        plateGeo.dispose();
        if (i === 1) leadPlateMesh = plate;

        const ribGeo = makeRoundedBox(sl.rx * 1.65, 0.024 * S, 0.022 * S, 0.007 * S, 2);
        const rib = makeMesh(`worm_carapace_rib_${i + 1}`, ribGeo, matHardware);
        rib.position.set(0, sl.topY + 0.018 * S, zSeg - plateLen * 0.36);
        bodyPivot.add(rib);
        ribGeo.dispose();

        for (const sgn of [-1, 1]) {
            const boltPt = torsoSpec.evalSurfaceAt(zSeg, sgn * (78 * Math.PI / 180), 0.008 * S);
            const boltGeo = makeLatheProfile([[0, -0.010 * S], [0.016 * S, -0.010 * S], [0.018 * S, 0.006 * S], [0.012 * S, 0.012 * S], [0, 0.012 * S]], 8);
            const bolt = makeMesh(`worm_hinge_bolt_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, boltGeo, matHardware);
            bolt.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            bolt.position.set(boltPt[0], boltPt[1], boltPt[2]);
            bodyPivot.add(bolt);
            boltGeo.dispose();
        }

        if (dorsalCryoSpines) {
            const sockGeo = makeRoundedBox(0.056 * S, 0.036 * S, 0.068 * S, 0.008 * S, 2);
            const sock = makeMesh(`worm_spine_socket_${i + 1}`, sockGeo, matHardware);
            sock.position.set(0, sl.topY + 0.014 * S, zSeg);
            bodyPivot.add(sock);
            sockGeo.dispose();

            const shardH = (0.115 - u * 0.035) * S;
            const shardRaw = new THREE.OctahedronGeometry(0.042 * S, 0);
            shardRaw.scale(0.62, shardH / (0.042 * S), 1.05);
            const shardGeo = bakeConvexEdgeHighlight(makeFaceted(shardRaw), 0.14);
            const shard = makeMesh(`worm_cryo_shard_${i + 1}`, shardGeo, matIce);
            shard.rotation.x = -0.34;
            shard.position.set(0, sl.topY + 0.022 * S + shardH * 0.42, zSeg - 0.015 * S);
            bodyPivot.add(shard);
            shardGeo.dispose();

            const ventGeo = makeRoundedBox(0.022 * S, 0.014 * S, 0.034 * S, 0.004 * S, 2);
            const vent = makeMesh(`worm_spine_vent_${i + 1}`, ventGeo, matCore, false);
            vent.position.set(0, sl.topY + 0.028 * S, zSeg + 0.016 * S);
            bodyPivot.add(vent);
            ventGeo.dispose();
        }
    }

    if (leadPlateMesh) {
        mountSurfaceDecal('worm_stencil_decal', leadPlateMesh, matStencil, [0.18 * S, 0.09 * S], {
            face: '+y', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: bodyPivot
        });
    }

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.38, L.len * 0.68, 0.012 * S, 1 / (sMid.rx * 1.02), 0, { segX: 8, segY: 4, oval: 0.45 });
    const bellyMesh = makeMesh('worm_ventral_skid', bellyGeo, matArmor);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bellyMesh.position.set(0, sMid.botY + 0.004 * S, 0);
    bodyPivot.add(bellyMesh);
    bellyGeo.dispose();

    for (const sgn of [-1, 1]) {
        const railGeo = makeTaperedTube([
            [sgn * sFront.rx * 0.48, sFront.botY + 0.002 * S, L.halfL * 0.42],
            [sgn * sMid.rx * 0.52, sMid.botY - 0.006 * S, 0],
            [sgn * sRear.rx * 0.46, sRear.botY + 0.002 * S, -L.halfL * 0.42]
        ], [0.012 * S, 0.015 * S, 0.011 * S], 10, 6);
        bodyPivot.add(makeMesh(`worm_ice_runner_${sgn > 0 ? 'l' : 'r'}`, railGeo, matHardware));
        railGeo.dispose();

        const intakePt = torsoSpec.evalSurfaceAt(L.halfL * 0.16, sgn * (94 * Math.PI / 180), 0.006 * S);
        const intakeGeo = makeRecessedPanel(0.036 * S, 0.11 * S, 0.22 * S, 0.014 * S, 0.016 * S, 0.005 * S, { upAxis: sgn > 0 ? '+x' : '-x' });
        const intake = makeMesh(`worm_cryo_intake_${sgn > 0 ? 'l' : 'r'}`, intakeGeo, matFrame);
        intake.position.set(intakePt[0], intakePt[1], intakePt[2]);
        bodyPivot.add(intake);
        intakeGeo.dispose();

        const stripGeo = makeRoundedBox(0.012 * S, 0.032 * S, 0.15 * S, 0.004 * S, 2);
        const strip = makeMesh(`worm_intake_glow_${sgn > 0 ? 'l' : 'r'}`, stripGeo, matCore, false);
        strip.position.set(intakePt[0] + sgn * 0.008 * S, intakePt[1], intakePt[2]);
        bodyPivot.add(strip);
        stripGeo.dispose();
    }

    const tankPt = torsoSpec.evalSurfaceAt(-L.halfL * 0.08, 62 * Math.PI / 180, 0.036 * S);
    const tankGeo = makeLatheProfile([
        [0, -L.tankLen * 0.5],
        [L.rTank * 0.72, -L.tankLen * 0.5],
        [L.rTank, -L.tankLen * 0.36],
        [L.rTank, L.tankLen * 0.36],
        [L.rTank * 0.72, L.tankLen * 0.5],
        [0, L.tankLen * 0.5]
    ], 12);
    const tankMesh = markNamedPart(makeMesh('worm_cryo_tank_l', tankGeo, matArmor));
    tankMesh.rotation.x = Math.PI * 0.5;
    tankMesh.position.set(tankPt[0], tankPt[1], tankPt[2]);
    bodyPivot.add(tankMesh);
    tankGeo.dispose();

    const tankClampGeo = makeRoundedBox(L.rTank * 2.15, L.rTank * 1.45, 0.032 * S, 0.006 * S, 2);
    const tankClamp = makeMesh('worm_cryo_tank_clamp', tankClampGeo, matHardware);
    tankClamp.position.set(tankPt[0] - 0.018 * S, tankPt[1] - 0.010 * S, tankPt[2]);
    bodyPivot.add(tankClamp);
    tankClampGeo.dispose();

    const gaugeCapGeo = makeLatheProfile([[0, -0.008 * S], [0.034 * S, -0.008 * S], [0.034 * S, 0.008 * S], [0, 0.008 * S]], 12);
    const gaugeCap = makeMesh('worm_tank_gauge_cap', gaugeCapGeo, matHardware);
    gaugeCap.rotation.x = Math.PI * 0.5;
    gaugeCap.position.set(tankPt[0], tankPt[1], tankPt[2] + L.tankLen * 0.5 + 0.002 * S);
    bodyPivot.add(gaugeCap);
    gaugeCapGeo.dispose();
    mountSurfaceDecal('worm_tank_gauge_face', gaugeCap, matGauge, [0.056 * S, 0.056 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, parent: bodyPivot
    });

    const hoseStart = torsoSpec.evalSurfaceAt(L.halfL * 0.14, 72 * Math.PI / 180, -0.01 * S);
    const hoseGeo = makeTaperedTube([
        hoseStart,
        [tankPt[0] + 0.02 * S, tankPt[1] + 0.03 * S, tankPt[2] + L.tankLen * 0.35],
        [tankPt[0], tankPt[1], tankPt[2] + L.tankLen * 0.25]
    ], [0.014 * S, 0.013 * S, 0.014 * S], 10, 6);
    bodyPivot.add(makeMesh('worm_cryo_hose_l', hoseGeo, matCore, false));
    hoseGeo.dispose();

    const mastBase = torsoSpec.evalSurfaceAt(L.halfL * 0.28, -46 * Math.PI / 180, -0.012 * S);
    const mastGeo = makeTaperedTube([
        mastBase,
        [mastBase[0] - 0.045 * S, mastBase[1] + 0.13 * S, mastBase[2] - 0.03 * S],
        [mastBase[0] - 0.068 * S, mastBase[1] + 0.23 * S, mastBase[2] - 0.07 * S]
    ], [0.015 * S, 0.010 * S, 0.006 * S], 8, 6);
    bodyPivot.add(makeMesh('worm_sonar_mast_r', mastGeo, matHardware));
    mastGeo.dispose();

    const beaconGeo = makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0));
    const beacon = makeMesh('worm_sonar_beacon_r', beaconGeo, matCore, false);
    beacon.position.set(mastBase[0] - 0.068 * S, mastBase[1] + 0.23 * S, mastBase[2] - 0.07 * S);
    bodyPivot.add(beacon);
    beaconGeo.dispose();

    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, 0.02 * S, L.halfL - 0.04 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-18, 18] }
    }));
    const headSpec = {
        headProfile: 'abyssal_predator', headLen: L.headLen,
        craniumW: 0.30 * S, craniumH: 0.25 * S,
        snoutW: 0.23 * S, snoutH: 0.17 * S, snoutDrop: 0.02 * S
    };
    const headMesh = markNamedPart(makeMesh('worm_head_shell', makeCreatureHeadLoft(headSpec), matArmor));
    headPivot.add(headMesh);

    const browArmorGeo = makeConformedHeadArmor(headSpec, {
        tStart: 0.12, tEnd: 0.72, segZ: 8, segA: 10, spanAngleDeg: 135,
        thickness: 0.018 * S, clearance: 0.008 * S, crestHeight: 0.024 * S
    });
    headPivot.add(makeMesh('worm_head_brow_armor', browArmorGeo, matHardware));
    browArmorGeo.dispose();

    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matArmor, trim: matFrame, teeth: matHardware, gum: matFrame
    }, { archetypeRole: 'abyssal_predator', irisColor: glowHex, fangPairs: 3 });

    for (const sgn of [-1, 1]) {
        const feelerGeo = makeTaperedTube([
            [sgn * 0.095 * S, -0.025 * S, L.headLen * 0.24],
            [sgn * 0.165 * S, -0.035 * S, L.headLen * 0.56],
            [sgn * 0.125 * S, -0.015 * S, L.headLen * 0.84]
        ], [0.018 * S, 0.013 * S, 0.007 * S], 10, 6);
        headPivot.add(makeMesh(`worm_mandible_sensor_${sgn > 0 ? 'l' : 'r'}`, feelerGeo, matHardware));
        feelerGeo.dispose();
    }

    const drillPivot = markNamedPart(mountPivotAtLocal('drill_pivot', headPivot, [0, 0.008 * S, L.headLen * 0.68], {
        role: 'cryo_drill_spin', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 45, spinAxis: 'z' }
    }));
    const drillConeGeo = makeLatheProfile([
        [0, -0.03 * S],
        [L.rDrill, -0.03 * S],
        [L.rDrill * 0.88, L.drillLen * 0.25],
        [L.rDrill * 0.52, L.drillLen * 0.68],
        [0.016 * S, L.drillLen],
        [0, L.drillLen]
    ], 12);
    const drillCone = makeMesh('worm_drill_cone', drillConeGeo, matHardware);
    drillCone.rotation.x = Math.PI * 0.5;
    drillPivot.add(drillCone);
    drillConeGeo.dispose();

    for (let b = 0; b < 3; b++) {
        const baseAng = (b * Math.PI * 2) / 3;
        const pts = [];
        for (let k = 0; k <= 6; k++) {
            const t = k / 6;
            const ang = baseAng + t * Math.PI * 1.15;
            const r = L.rDrill * (1.04 - t * 0.78);
            pts.push([Math.cos(ang) * r, Math.sin(ang) * r, -0.01 * S + t * (L.drillLen * 0.94)]);
        }
        const augerGeo = makeTaperedTube(pts, [0.018 * S, 0.015 * S, 0.010 * S, 0.006 * S], 10, 5, { profile: 'd_trim' });
        drillPivot.add(makeMesh(`worm_drill_auger_${b + 1}`, augerGeo, matIce));
        augerGeo.dispose();
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', drillPivot, [0, 0, L.drillLen * 0.92], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
    }));
    const coreTipGeo = makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0));
    corePivot.add(makeMesh('worm_cryo_emitter_core', coreTipGeo, matCore, false));
    coreTipGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pPt = torsoSpec.evalSurfaceAt(L.halfL * 0.32, sgn * (106 * Math.PI / 180), -0.02 * S);
        const finPivot = markNamedPart(mountPivotAtLocal(`fin_${side}_pivot`, bodyPivot, pPt, {
            role: 'pectoral_fin', order: 'XYZ', axes: ['y', 'z'], limitsDeg: { y: [-28, 28], z: [-24, 24] }
        }));
        buildCreatureFin(`worm_stabilizer_fin_${side}`, null, matArmor, {
            scale: S, placement: `pectoral_${side}`,
            zStart: 0.13 * S, zEnd: -0.13 * S, finSpan: L.finSpan, sweepBack: 0.18 * S,
            rayMat: matIce, parent: finPivot
        });
        const hubGeo = makeRoundedBox(0.056 * S, 0.048 * S, 0.14 * S, 0.010 * S, 2);
        const hub = makeMesh(`worm_fin_hub_${side}`, hubGeo, matHardware);
        hub.position.set(sgn * 0.018 * S, 0, 0);
        finPivot.add(hub);
        hubGeo.dispose();
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matFrame, {
        scale: S, style: 'aquatic_propulsion', name: 'worm_tail_bellows',
        length: L.tailLen, rMid: 0.105 * S, rTip: 0.044 * S,
        boneCount: 4, bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);
    for (let i = 0; i < tailRes.bones.length; i++) {
        const b = tailRes.bones[i];
        registerJoint(b, { role: 'tail_swim', kind: 'skinned_bone', order: 'XYZ', axes: ['y', 'x'], limitsDeg: { y: [-35, 35], x: [-18, 18] } });
        if (i < tailRes.bones.length - 1) {
            const frac = i / Math.max(1, tailRes.bones.length - 1);
            const rRing = (0.125 - frac * 0.045) * S;
            const ringGeo = makeLatheProfile([
                [0, -0.042 * S],
                [rRing * 0.85, -0.042 * S],
                [rRing, -0.022 * S],
                [rRing, 0.022 * S],
                [rRing * 0.85, 0.042 * S],
                [0, 0.042 * S]
            ], 12);
            const ringMesh = makeMesh(`worm_tail_armor_${i + 1}`, ringGeo, matArmor);
            ringMesh.rotation.x = Math.PI * 0.5;
            b.add(ringMesh);
            ringGeo.dispose();

            if (dorsalCryoSpines) {
                const tShardH = (0.075 - frac * 0.022) * S;
                const tShardRaw = new THREE.OctahedronGeometry(0.028 * S, 0);
                tShardRaw.scale(0.58, tShardH / (0.028 * S), 0.95);
                const tShardGeo = makeFaceted(tShardRaw);
                const tShard = makeMesh(`worm_tail_shard_${i + 1}`, tShardGeo, matIce);
                tShard.rotation.x = -0.38;
                tShard.position.set(0, rRing + tShardH * 0.34, 0);
                b.add(tShard);
                tShardGeo.dispose();
            }
        }
    }

    buildCreatureFin('worm_caudal_blade', null, matArmor, {
        scale: S, placement: 'caudal', zStart: 0.10 * S, zEnd: -0.10 * S,
        finSpan: L.finSpan * 0.66, sweepBack: 0.24 * S, embed: 0.025 * S,
        rayMat: matIce, parent: tailRes.tipBone
    });
    const nozzleGeo = makeLatheProfile([
        [0, -0.045 * S], [0.052 * S, -0.045 * S], [0.062 * S, 0.018 * S], [0.046 * S, 0.036 * S], [0, 0.036 * S]
    ], 12);
    const nozzle = makeMesh('worm_tail_thruster_nozzle', nozzleGeo, matHardware);
    nozzle.rotation.x = Math.PI * 0.5;
    nozzle.position.set(0, 0, -0.012 * S);
    tailRes.tipBone.add(nozzle);
    nozzleGeo.dispose();

    const exhaustGeo = makeLatheProfile([[0, -0.012 * S], [0.034 * S, -0.012 * S], [0.034 * S, 0.012 * S], [0, 0.012 * S]], 10);
    const exhaust = makeMesh('worm_tail_thruster_core', exhaustGeo, matCore, false);
    exhaust.rotation.x = Math.PI * 0.5;
    exhaust.position.set(0, 0, -0.052 * S);
    tailRes.tipBone.add(exhaust);
    exhaustGeo.dispose();

    addSocket('head_top', headPivot, [0, 0.16 * S, 0.08 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.03 * S, L.headLen * 0.78], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('thruster_fx', tailRes.tipBone, [0, 0, -0.068 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(bodyPivot, { name: 'col_ice_worm_body', type: 'capsule', axis: 'z', parentNode: bodyPivot, layer: 'creature' });
    addAutoCollider(headPivot, { name: 'col_ice_worm_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });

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