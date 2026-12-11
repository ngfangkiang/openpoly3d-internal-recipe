// Asset: braindance_wreath_visor | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (helmet / neural visor wreath) | Rig: hinge_mechanism
// Features: Open-crown neural wreath, conformal flip-up combat_goggle visor, occipital core, BD data-shard slide

export const meta = {
    id: 'braindance_wreath_visor',
    name: 'Braindance Wreath Visor',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.34,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y',
        hairOcclusion: 'none'
    },
    affordances: ['equippable_head', 'flip_visor', 'neural_interface'],
    sceneTags: ['cyberpunk', 'braindance', 'visor', 'wreath', 'headgear', 'wearable', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'militech_carbon', options: ['militech_carbon', 'arasaka_crimson', 'netrunner_chrome'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.95, max: 1.18, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasCrownArch: { type: 'boolean', group: 'structure', default: true },
        hasDataShard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Militech Carbon Active',
            values: { colorway: 'militech_carbon', fitClearance: 1.0, openAmount: 0.0, hasCrownArch: true, hasDataShard: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Minimal Street Wreath',
            values: { colorway: 'militech_carbon', fitClearance: 0.95, openAmount: 0.0, hasCrownArch: false, hasDataShard: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Netrunner Heavy Rig',
            values: { colorway: 'netrunner_chrome', fitClearance: 1.15, openAmount: 0.0, hasCrownArch: true, hasDataShard: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Arasaka Night Flip-Up',
            values: { colorway: 'arasaka_crimson', fitClearance: 1.05, openAmount: 0.6, hasCrownArch: true, hasDataShard: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open-Crown Chrome',
            values: { colorway: 'netrunner_chrome', fitClearance: 1.0, openAmount: 0.4, hasCrownArch: false, hasDataShard: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['cyber_netrunner_jacket', 'mono_katana_blade', 'holo_data_terminal', 'neural_jack_backpack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, lodSeg, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeHelmetVisor, makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['militech_carbon', 'arasaka_crimson', 'netrunner_chrome'], 'militech_carbon');
    const fitClearance = clamp(options.fitClearance, 0.95, 1.18, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasCrownArch = options.hasCrownArch !== undefined ? Boolean(options.hasCrownArch) : true;
    const hasDataShard = options.hasDataShard !== undefined ? Boolean(options.hasDataShard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, openAmount, hasCrownArch, hasDataShard, nightMode, scale: S });

    const PALETTES = {
        militech_carbon: {
            chassis: '#343B44',
            trim: '#525C68',
            metal: '#D4A24C',
            pad: '#2A2D34',
            visor: '#223A4E',
            core: '#00E5FF'
        },
        arasaka_crimson: {
            chassis: '#2B2D34',
            trim: '#B8323F',
            metal: '#C2CCD6',
            pad: '#3B282B',
            visor: '#3D1E26',
            core: '#FF3B6B'
        },
        netrunner_chrome: {
            chassis: '#B8C4D0',
            trim: '#3D4856',
            metal: '#E2B45A',
            pad: '#323842',
            visor: '#1E3C5C',
            core: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.militech_carbon;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const headH = 0.42 * S;
    const clr = evalWearableClearance('helmet', {
        headH,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        hairVolume: 1.0
    });

    const innerRx = Math.max(clr.innerRx || 0.215 * S, 0.205 * S * fitClearance);
    const innerRz = Math.max(clr.innerRz || 0.225 * S, 0.215 * S * fitClearance);
    const crownClearY = Math.max(clr.crownClearY || 0.045 * S, 0.040 * S);
    const headCenterY = -headH * 0.48;
    const bandY = headCenterY + headH * 0.22;
    const visorPivotY = headCenterY + headH * 0.05;
    const visorPivotZ = -0.020 * S;
    const templeX = innerRx + 0.022 * S;
    const occiputY = headCenterY + headH * 0.10;
    const occiputZ = innerRz + 0.032 * S;
    const browY = bandY + 0.010 * S;
    const browZ = innerRz + 0.030 * S;
    const visorFrontZ = innerRz + 0.046 * S;

    const L = strictLayout({
        S,
        headH,
        innerRx,
        innerRz,
        crownClearY,
        headCenterY,
        bandY,
        bandRx: innerRx + 0.018 * S,
        bandRz: innerRz + 0.018 * S,
        visorPivotY,
        visorPivotZ,
        templeX,
        occiputY,
        occiputZ,
        browY,
        browZ,
        visorFrontZ,
        rDrum: 0.034 * S,
        rOptic: 0.022 * S,
        rCoil: 0.015 * S,
        hasCrownArch,
        hasDataShard
    });

    const matChassis = makeMat('mat_bd_chassis', 'primary_surface', {
        color: pal.chassis,
        roughness: 0.62,
        metalness: 0.08,
        microKind: 'carbon_weave',
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_bd_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.36,
        metalness: 0.44,
        hdrMetalness: 0.82,
        microKind: 'panel_lines'
    });
    const matMetal = makeMat('mat_bd_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matPad = makeMat('mat_bd_pad', 'cloth_accent', {
        color: pal.pad,
        roughness: 0.78,
        metalness: 0.02,
        microKind: 'leather'
    });
    const matVisor = makeMat('mat_bd_visor', 'glass_clear', {
        color: pal.visor,
        roughness: 0.10,
        metalness: 0.34,
        transparent: true,
        opacity: 0.76,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matLens = makeMat('mat_bd_lens', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.08,
        metalness: 0.42,
        transparent: true,
        opacity: 0.84,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matCore = makeMat('mat_bd_core', 'emissive_core', {
        color: pal.core,
        roughness: 0.14,
        metalness: 0.12,
        emissive: pal.core,
        emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: pal.core,
        dayEmissiveIntensity: 0.32,
        nightEmissive: pal.core,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matBrowDecal = makeCanvasDecal('mat_bd_brow_decal', (ctx, w, h) => {
        ctx.fillStyle = '#141920';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.core;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.beginPath();
        for (let i = 0; i <= 24; i++) {
            const px = 26 + (i / 24) * (w - 52);
            const py = h * 0.38 + Math.sin(i * 1.1) * (i % 3 === 0 ? 28 : 10);
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.stroke();
        ctx.fillStyle = '#E6F7FF';
        ctx.font = 'bold 42px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('BD-OS v4.2 // SYNC', w * 0.5, h * 0.80, w - 36);
    }, {
        width: 512,
        height: 192,
        transparent: false,
        roughness: 0.22,
        dayEmissive: pal.core,
        dayEmissiveIntensity: 0.28,
        nightEmissive: pal.core,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    const matRearDecal = makeCanvasDecal('mat_bd_rear_decal', (ctx, w, h) => {
        ctx.fillStyle = '#181D24';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = 8;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = pal.core;
        ctx.fillRect(28, 32, w - 56, 18);
        ctx.fillStyle = '#D8E4EE';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('NEURAL LINK // 09', w * 0.5, h * 0.62, w - 44);
        ctx.font = '24px monospace';
        ctx.fillStyle = '#8FA3B5';
        ctx.fillText('CAUTION: HIGH FLUX', w * 0.5, h * 0.84, w - 44);
    }, {
        width: 384,
        height: 256,
        transparent: false,
        roughness: 0.28,
        dayEmissive: pal.core,
        dayEmissiveIntensity: 0.18,
        nightEmissive: pal.core,
        nightEmissiveIntensity: 0.85,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.militech_carbon;
        if (matByName.mat_bd_chassis) matByName.mat_bd_chassis.color.set(p.chassis);
        if (matByName.mat_bd_trim) matByName.mat_bd_trim.color.set(p.trim);
        if (matByName.mat_bd_metal) matByName.mat_bd_metal.color.set(p.metal);
        if (matByName.mat_bd_pad) matByName.mat_bd_pad.color.set(p.pad);
        if (matByName.mat_bd_visor) matByName.mat_bd_visor.color.set(p.visor);
        if (matByName.mat_bd_core) {
            matByName.mat_bd_core.color.set(p.core);
            setDayEmissive(matByName.mat_bd_core, p.core, 0.32);
            setNightEmissive(matByName.mat_bd_core, p.core, 1.45);
        }
        if (matByName.mat_bd_brow_decal) {
            setDayEmissive(matByName.mat_bd_brow_decal, p.core, 0.28);
            setNightEmissive(matByName.mat_bd_brow_decal, p.core, 1.15);
        }
        if (matByName.mat_bd_rear_decal) {
            setDayEmissive(matByName.mat_bd_rear_decal, p.core, 0.18);
            setNightEmissive(matByName.mat_bd_rear_decal, p.core, 0.85);
        }
    });

    // 1. Primary Open-Crown Neural Wreath Halo (360° Ergonomic Loop)
    const ringCount = lodSeg(24, 16);
    const mainLoopPts = [];
    const upperRailPts = [];
    for (let i = 0; i < ringCount; i++) {
        const theta = (i / ringCount) * Math.PI * 2;
        const sinT = Math.sin(theta);
        const cosT = Math.cos(theta);
        const yDip = cosT < 0 ? cosT * 0.042 * S : cosT * 0.012 * S;
        mainLoopPts.push([sinT * L.bandRx, L.bandY + yDip, cosT * L.bandRz]);
        upperRailPts.push([sinT * (L.bandRx + 0.008 * S), L.bandY + yDip + 0.036 * S, cosT * (L.bandRz + 0.006 * S)]);
    }

    const wreathBand = markNamedPart(makeMesh(
        'wreath_primary_band',
        makeTaperedTube(mainLoopPts, 0.018 * S, lodSeg(40, 24), lodSeg(10, 6), {
            profile: 'rect',
            aspect: 1.45,
            closed: true,
            normalHint: [0, 1, 0]
        }),
        matChassis
    ));
    const upperRail = markNamedPart(makeMesh(
        'wreath_upper_rail',
        makeTaperedTube(upperRailPts, 0.0085 * S, lodSeg(36, 20), lodSeg(8, 6), {
            profile: 'd_trim',
            aspect: 1.15,
            closed: true,
            normalHint: [0, 1, 0]
        }),
        matTrim
    ));
    animGroup.add(wreathBand, upperRail);

    // 4 Standoff Struts linking primary wreath band to upper neural rail
    const strutAngles = [0.62, -0.62, 2.42, -2.42];
    for (const [idx, ang] of strutAngles.entries()) {
        const sinA = Math.sin(ang);
        const cosA = Math.cos(ang);
        const yDip = cosA < 0 ? cosA * 0.042 * S : cosA * 0.012 * S;
        const pBot = [sinA * L.bandRx, L.bandY + yDip, cosA * L.bandRz];
        const pTop = [sinA * (L.bandRx + 0.008 * S), L.bandY + yDip + 0.036 * S, cosA * (L.bandRz + 0.006 * S)];
        makeStrutBetween(`wreath_rail_strut_${idx + 1}`, pBot, pTop, [0.009 * S, 0.007 * S], matMetal, {
            embed: 0.010 * S,
            radialSeg: lodSeg(8, 6),
            parent: animGroup
        });
    }

    // 4 Inner Memory-Foam Cushion Pads (guaranteed >= innerRx/innerRz clearance)
    const padSpecs = [
        { name: 'liner_pad_front', pos: [0, L.bandY + 0.010 * S, L.innerRz + 0.006 * S], size: [0.11 * S, 0.034 * S, 0.014 * S], rotY: 0 },
        { name: 'liner_pad_rear', pos: [0, L.bandY - 0.038 * S, -(L.innerRz + 0.006 * S)], size: [0.12 * S, 0.040 * S, 0.014 * S], rotY: 0 },
        { name: 'liner_pad_l', pos: [L.innerRx + 0.006 * S, L.bandY - 0.004 * S, 0], size: [0.014 * S, 0.034 * S, 0.11 * S], rotY: 0 },
        { name: 'liner_pad_r', pos: [-(L.innerRx + 0.006 * S), L.bandY - 0.004 * S, 0], size: [0.014 * S, 0.034 * S, 0.11 * S], rotY: 0 }
    ];
    for (const ps of padSpecs) {
        const padMesh = makeMesh(ps.name, makeRoundedBox(ps.size[0], ps.size[1], ps.size[2], 0.006 * S, 2, 2.4), matPad);
        padMesh.position.set(ps.pos[0], ps.pos[1], ps.pos[2]);
        padMesh.rotation.y = ps.rotY;
        animGroup.add(padMesh);
    }

    // Forehead Neural Bridge Module + Telemetry Decal
    const browBridge = markNamedPart(makeMesh(
        'forehead_bridge_housing',
        makeRoundedBox(0.145 * S, 0.056 * S, 0.046 * S, 0.012 * S, 2, 2.35),
        matChassis
    ));
    browBridge.position.set(0, L.browY + 0.016 * S, L.browZ);
    animGroup.add(browBridge);

    const browCapTrim = makeMesh('forehead_bridge_trim', makeRoundedBox(0.125 * S, 0.014 * S, 0.052 * S, 0.005 * S, 2, 2.3), matMetal);
    browCapTrim.position.set(0, L.browY + 0.044 * S, L.browZ + 0.002 * S);
    animGroup.add(browCapTrim);

    const browLed = makeMesh('forehead_status_strip', makeRoundedBox(0.088 * S, 0.008 * S, 0.008 * S, 0.003 * S, 2, 2.2), matCore, false);
    browLed.position.set(0, L.browY + 0.036 * S, L.browZ + 0.025 * S);
    animGroup.add(browLed);

    mountSurfaceDecal('decal_brow_telemetry', browBridge, matBrowDecal, [0.105 * S, 0.036 * S], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        offsetUV: [0, -0.004 * S]
    });

    // 2. Temple Trunnion Drums (Left +X & Right -X) + Neural Cables
    const drumProfile = [
        [0, -0.016 * S],
        [L.rDrum * 0.85, -0.016 * S],
        [L.rDrum, -0.010 * S],
        [L.rDrum, 0.008 * S],
        [L.rDrum * 0.78, 0.016 * S],
        [L.rDrum * 0.56, 0.018 * S],
        [L.rDrum * 0.56, 0.024 * S],
        [0, 0.024 * S]
    ];
    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const drumGeo = makeLatheProfile(drumProfile, lodSeg(18, 12));
        const drumMesh = markNamedPart(makeMesh(`temple_trunnion_drum_${tag}`, drumGeo, matTrim));
        drumMesh.position.set(sgn * L.templeX, L.visorPivotY, L.visorPivotZ);
        drumMesh.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(drumMesh);

        const ringCap = makeMesh(`temple_tension_ring_${tag}`, makeLatheProfile([
            [0, 0],
            [L.rDrum * 0.62, 0],
            [L.rDrum * 0.62, 0.008 * S],
            [L.rDrum * 0.44, 0.012 * S],
            [0, 0.012 * S]
        ], lodSeg(14, 10)), matMetal);
        ringCap.position.set(sgn * (L.templeX + 0.018 * S), L.visorPivotY, L.visorPivotZ);
        ringCap.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(ringCap);

        makeStrutBetween(
            `temple_band_riser_${tag}`,
            [sgn * L.bandRx, L.bandY - 0.004 * S, L.visorPivotZ],
            [sgn * L.templeX, L.visorPivotY, L.visorPivotZ],
            [0.016 * S, 0.014 * S],
            matChassis,
            { embed: 0.014 * S, radialSeg: lodSeg(8, 6), parent: animGroup }
        );

        const conduitPts = [
            [sgn * (L.templeX - 0.004 * S), L.visorPivotY - 0.010 * S, L.visorPivotZ - 0.012 * S],
            [sgn * (L.bandRx + 0.018 * S), L.occiputY - 0.012 * S, -L.bandRz * 0.55],
            [sgn * 0.068 * S, L.occiputY - 0.008 * S, -L.occiputZ + 0.014 * S]
        ];
        animGroup.add(makeMesh(`neural_conduit_${tag}`, makeTaperedTube(conduitPts, [0.008 * S, 0.007 * S, 0.008 * S], lodSeg(14, 10), lodSeg(8, 6)), matPad));
    }

    // 3. Occipital Neural Processor Unit (Back-3/4 Focal Point + Spinning Core)
    const occiputBox = markNamedPart(makeMesh(
        'occiput_processor_housing',
        makeRoundedBox(0.165 * S, 0.095 * S, 0.056 * S, 0.014 * S, 2, 2.35),
        matChassis
    ));
    occiputBox.position.set(0, L.occiputY, -L.occiputZ);
    animGroup.add(occiputBox);

    const occiputVent = makeMesh(
        'occiput_heatsink_bay',
        makeRecessedPanel(0.115 * S, 0.044 * S, 0.016 * S, 0.012 * S, 0.009 * S, 0.003 * S, { upAxis: '-z' }),
        matTrim
    );
    occiputVent.position.set(0, L.occiputY - 0.018 * S, -(L.occiputZ + 0.024 * S));
    animGroup.add(occiputVent);

    mountSurfaceDecal('decal_occiput_diag', occiputBox, matRearDecal, [0.118 * S, 0.042 * S], {
        face: '-z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        offsetUV: [0, 0.022 * S]
    });

    const coilProfile = [
        [0, 0],
        [L.rCoil, 0],
        [L.rCoil, 0.010 * S],
        [L.rCoil * 0.72, 0.014 * S],
        [L.rCoil * 0.96, 0.022 * S],
        [L.rCoil * 0.62, 0.030 * S],
        [0, 0.030 * S]
    ];
    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const coilMesh = makeMesh(`occiput_induction_coil_${tag}`, makeLatheProfile(coilProfile, lodSeg(14, 10)), matMetal);
        coilMesh.position.set(sgn * 0.068 * S, L.occiputY + 0.040 * S, -L.occiputZ + 0.004 * S);
        coilMesh.rotation.z = -sgn * 0.22;
        animGroup.add(coilMesh);
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.occiputY - 0.018 * S, -(L.occiputZ + 0.032 * S)], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 18, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    corePivot.add(makeMesh('occiput_neural_core', makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)), matCore, false));

    // 4. Optional Sagittal Neural EEG Crown Arch (Structure Knob: hasCrownArch)
    if (L.hasCrownArch) {
        const archPts = [
            [0, L.browY + 0.032 * S, L.browZ - 0.008 * S],
            [0, L.crownClearY + 0.028 * S, L.innerRz * 0.42],
            [0, L.crownClearY + 0.042 * S, 0],
            [0, L.crownClearY + 0.024 * S, -L.innerRz * 0.48],
            [0, L.occiputY + 0.038 * S, -L.occiputZ + 0.008 * S]
        ];
        const crownArch = markNamedPart(makeMesh(
            'crown_eeg_arch',
            makeTaperedTube(archPts, [0.012 * S, 0.014 * S, 0.015 * S, 0.014 * S, 0.012 * S], lodSeg(22, 14), lodSeg(8, 6), {
                profile: 'rect',
                aspect: 0.65,
                normalHint: [1, 0, 0]
            }),
            matTrim
        ));
        animGroup.add(crownArch);

        const nodePositions = [
            [0, L.crownClearY + 0.038 * S, L.innerRz * 0.36],
            [0, L.crownClearY + 0.052 * S, 0],
            [0, L.crownClearY + 0.034 * S, -L.innerRz * 0.42]
        ];
        const eegProfile = [
            [0, -0.010 * S],
            [0.016 * S, -0.010 * S],
            [0.018 * S, 0.004 * S],
            [0.012 * S, 0.012 * S],
            [0, 0.012 * S]
        ];
        for (const [idx, np] of nodePositions.entries()) {
            const nodeMesh = makeMesh(`crown_eeg_sensor_${idx + 1}`, makeLatheProfile(eegProfile, lodSeg(12, 8)), matMetal);
            nodeMesh.position.set(np[0], np[1], np[2]);
            animGroup.add(nodeMesh);

            const beacon = makeMesh(`crown_eeg_beacon_${idx + 1}`, makeRoundedBox(0.010 * S, 0.005 * S, 0.010 * S, 0.002 * S, 2, 2.2), matCore, false);
            beacon.position.set(np[0], np[1] + 0.011 * S, np[2]);
            animGroup.add(beacon);
        }
    }

    // 5. Optional Asymmetric Temple Gear (Structure Knob: hasDataShard)
    if (L.hasDataShard) {
        // Left Temple (+X): Prismatic BD Data-Shard Cartridge Slot
        const shardSlotHousing = markNamedPart(makeMesh(
            'left_shard_slot_housing',
            makeRoundedBox(0.026 * S, 0.044 * S, 0.072 * S, 0.007 * S, 2, 2.3),
            matChassis
        ));
        shardSlotHousing.position.set(L.templeX + 0.020 * S, L.visorPivotY + 0.014 * S, L.visorPivotZ - 0.016 * S);
        animGroup.add(shardSlotHousing);

        const shardPivot = markNamedPart(mountPivotAtLocal(
            'shard_slide_pivot',
            animGroup,
            [L.templeX + 0.024 * S, L.visorPivotY + 0.014 * S, L.visorPivotZ - 0.034 * S],
            {
                role: 'data_shard_slide',
                kind: 'prismatic_slide',
                order: 'XYZ',
                axes: ['z'],
                limitsMeters: { z: [-0.032 * S, 0] },
                defaultOpenRatio: openAmount
            }
        ));
        const shardOffset = makeOffsetGroup(shardPivot, 'shard_slide_offset', {
            rot: [0, 0, 0],
            pos: [0, 0, -openAmount * 0.022 * S]
        });
        const shardChip = makeMesh('bd_data_shard_cartridge', makeRoundedBox(0.012 * S, 0.028 * S, 0.048 * S, 0.003 * S, 2, 2.2), matMetal);
        const shardEdge = makeMesh('bd_data_shard_glow', makeRoundedBox(0.014 * S, 0.020 * S, 0.008 * S, 0.002 * S, 2, 2.2), matCore, false);
        shardEdge.position.set(0, 0, -0.022 * S);
        shardOffset.add(shardChip, shardEdge);

        // Right Temple (-X): Articulated Micro-Transceiver Antenna Boom + Side Louver
        const rightPod = markNamedPart(makeMesh(
            'right_transceiver_pod',
            makeRecessedPanel(0.026 * S, 0.048 * S, 0.068 * S, 0.008 * S, 0.008 * S, 0.003 * S, { upAxis: '-x' }),
            matChassis
        ));
        rightPod.position.set(-(L.templeX + 0.020 * S), L.visorPivotY + 0.012 * S, L.visorPivotZ - 0.014 * S);
        animGroup.add(rightPod);

        const antennaPivot = markNamedPart(mountPivotAtLocal(
            'antenna_pivot',
            animGroup,
            [-(L.templeX + 0.026 * S), L.visorPivotY + 0.024 * S, L.visorPivotZ - 0.028 * S],
            {
                role: 'transceiver_boom',
                kind: 'rigid_pivot',
                order: 'XYZ',
                axes: ['x'],
                limitsDeg: { x: [-45, 45] }
            }
        ));
        const antennaOffset = makeOffsetGroup(antennaPivot, 'antenna_pose_offset', { rot: [-0.28, 0, 0] });
        const antennaStem = makeMesh('transceiver_antenna_stem', makeTaperedTube([[0, 0, 0], [0, 0.095 * S, -0.018 * S]], [0.0055 * S, 0.0025 * S], 10, 6), matMetal);
        const antennaTip = makeMesh('transceiver_antenna_tip', makeRoundedBox(0.009 * S, 0.014 * S, 0.009 * S, 0.003 * S, 2, 2.2), matCore, false);
        antennaTip.position.set(0, 0.098 * S, -0.019 * S);
        antennaOffset.add(antennaStem, antennaTip);
    }

    // 6. Articulated Flip-Up Conformal Optic Visor (visor_pivot -> visor_open_offset)
    const openRad = openAmount * (72 * Math.PI / 180);
    const visorPivot = markNamedPart(mountPivotAtLocal('visor_pivot', animGroup, [0, L.visorPivotY, L.visorPivotZ], {
        role: 'visor_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-85, 0] },
        defaultOpenRatio: openAmount
    }));
    const visorOffset = makeOffsetGroup(visorPivot, 'visor_open_offset', { rot: [-openRad, 0, 0] });

    const visorCfg = {
        visorStyle: 'combat_goggle',
        expand: 1.075 * fitClearance,
        sideExpand: 1.085 * fitClearance,
        visorThick: 0.014 * S,
        domeBulge: 0.020 * S,
        keelRidge: 0.012 * S,
        noseNotch: 0.018 * S,
        faceOpenHalfWDeg: 60,
        faceTopElevDeg: 24,
        faceBotElevDeg: -14,
        pivotOrigin: [0, L.visorPivotY - L.headCenterY, L.visorPivotZ]
    };

    const visorShield = markNamedPart(makeMesh('visor_optic_shield', makeHelmetVisor(L.headH, visorCfg), matVisor, false));
    visorOffset.add(visorShield);

    // Upper Visor Armored Brow Frame + Lower Rim Trim + Side Hinge Arms (in visorOffset local space)
    const vRelY = L.headCenterY - L.visorPivotY;
    const vRelZ = -L.visorPivotZ;
    const visorArcTop = [];
    const visorArcBot = [];
    const arcSamples = 11;
    for (let i = 0; i < arcSamples; i++) {
        const u = i / (arcSamples - 1);
        const az = (-62 + u * 124) * (Math.PI / 180);
        const sinA = Math.sin(az);
        const cosA = Math.cos(az);
        const rxV = L.innerRx * 1.08 + 0.012 * S;
        const rzV = L.innerRz * 1.08 + 0.024 * S;
        visorArcTop.push([sinA * rxV, vRelY + L.headH * 0.145, vRelZ + cosA * rzV]);
        visorArcBot.push([sinA * rxV, vRelY - L.headH * 0.092, vRelZ + cosA * (rzV - 0.008 * S)]);
    }

    const visorTopFrame = markNamedPart(makeMesh(
        'visor_upper_frame',
        makeTaperedTube(visorArcTop, 0.011 * S, lodSeg(20, 12), lodSeg(8, 6), { profile: 'rect', aspect: 1.35, normalHint: [0, 1, 0] }),
        matChassis
    ));
    const visorBotTrim = makeMesh(
        'visor_lower_rim',
        makeTaperedTube(visorArcBot, 0.007 * S, lodSeg(18, 12), lodSeg(8, 6), { profile: 'd_trim', aspect: 1.1, normalHint: [0, 1, 0] }),
        matTrim
    );
    visorOffset.add(visorTopFrame, visorBotTrim);

    // Twin Visor Hinge Arms connecting visor cheek frame directly into temple trunnion drums
    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const cheekPt = [sgn * (L.innerRx * 1.06), vRelY + L.headH * 0.03, vRelZ + L.innerRz * 0.56];
        const trunnionPt = [sgn * L.templeX, 0, 0];
        makeStrutBetween(`visor_hinge_arm_${tag}`, trunnionPt, cheekPt, [0.013 * S, 0.011 * S], matTrim, {
            embed: 0.015 * S,
            radialSeg: lodSeg(8, 6),
            parent: visorOffset
        });

        const accentDot = makeMesh(`visor_cheek_led_${tag}`, makeRoundedBox(0.008 * S, 0.022 * S, 0.016 * S, 0.002 * S, 2, 2.2), matCore, false);
        accentDot.position.set(sgn * (L.innerRx * 1.07 + 0.006 * S), vRelY + L.headH * 0.03, vRelZ + L.innerRz * 0.62);
        visorOffset.add(accentDot);
    }

    // Asymmetric Coaxial Cyber-Optic Cluster mounted on Right Eye (-X) of Visor
    const opticBaseZ = vRelZ + L.innerRz * 1.08 + 0.026 * S;
    const opticBaseY = vRelY + L.headH * 0.022;
    const opticBarrelProfile = [
        [0, -0.014 * S],
        [L.rOptic * 1.15, -0.014 * S],
        [L.rOptic * 1.15, 0.004 * S],
        [L.rOptic * 0.92, 0.010 * S],
        [L.rOptic * 0.92, 0.022 * S],
        [L.rOptic * 0.72, 0.024 * S],
        [0, 0.024 * S]
    ];
    const mainOpticBarrel = markNamedPart(makeMesh('visor_coaxial_optic_barrel', makeLatheProfile(opticBarrelProfile, lodSeg(16, 10)), matMetal));
    mainOpticBarrel.position.set(-0.072 * S, opticBaseY, opticBaseZ);
    mainOpticBarrel.rotation.x = Math.PI * 0.5;
    mainOpticBarrel.rotation.z = 0.24;
    visorOffset.add(mainOpticBarrel);

    const mainOpticGlass = makeMesh('visor_coaxial_optic_glass', makeLatheProfile([
        [0, 0],
        [L.rOptic * 0.68, 0],
        [L.rOptic * 0.62, 0.007 * S],
        [0, 0.010 * S]
    ], lodSeg(14, 10)), matLens, false);
    mainOpticGlass.position.set(-0.077 * S, opticBaseY, opticBaseZ + 0.021 * S);
    mainOpticGlass.rotation.x = Math.PI * 0.5;
    mainOpticGlass.rotation.z = 0.24;
    visorOffset.add(mainOpticGlass);

    const microOpticSub = makeMesh('visor_micro_sensor_pod', makeLatheProfile([
        [0, -0.010 * S],
        [L.rOptic * 0.56, -0.010 * S],
        [L.rOptic * 0.56, 0.014 * S],
        [L.rOptic * 0.42, 0.018 * S],
        [0, 0.018 * S]
    ], lodSeg(12, 8)), matTrim);
    microOpticSub.position.set(-0.106 * S, opticBaseY + 0.024 * S, opticBaseZ - 0.008 * S);
    microOpticSub.rotation.x = Math.PI * 0.5;
    microOpticSub.rotation.z = 0.36;
    visorOffset.add(microOpticSub);

    const opticReticleRing = makeMesh('visor_optic_reticle_glow', makeRoundedBox(0.018 * S, 0.005 * S, 0.005 * S, 0.002 * S, 2, 2.2), matCore, false);
    opticReticleRing.position.set(0.068 * S, opticBaseY + 0.014 * S, opticBaseZ + 0.004 * S);
    opticReticleRing.rotation.y = 0.24;
    visorOffset.add(opticReticleRing);

    // 7. Standard Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'helmet',
        hairOcclusion: 'none'
    });
    addSocket('optic_rail', visorOffset, [0, vRelY + L.headH * 0.16, opticBaseZ + 0.010 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addCollider({
        name: 'col_wreath_band',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.bandY, 0],
        halfExtents: [L.bandRx + 0.025 * S, 0.055 * S, L.bandRz + 0.030 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_visor_shield',
        type: 'box',
        parentNode: visorOffset,
        center: [0, vRelY + L.headH * 0.03, vRelZ + L.innerRz * 0.85],
        halfExtents: [L.innerRx * 1.05, L.headH * 0.14, 0.085 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_occiput_core',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.occiputY, -L.occiputZ],
        halfExtents: [0.090 * S, 0.055 * S, 0.040 * S],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}