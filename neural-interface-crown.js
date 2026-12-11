// Asset: neural_interface_crown | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (hat) | Rig: hinge_mechanism | Pivot: attach-point (locked)
// Sculpted neural circlet, 5 beveled synapse spires, rotating brow core, flip-up AR visor & optional halo arc

export const meta = {
    id: 'neural_interface_crown',
    name: 'Neural Interface Crown',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.28,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y',
        hairOcclusion: 'none'
    },
    affordances: ['equippable_head', 'flip_visor', 'neural_link'],
    sceneTags: ['crown', 'neural', 'cyberpunk', 'scifi', 'wearable', 'hat'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cyber_platinum', options: ['cyber_platinum', 'obsidian_crimson', 'royal_aether'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.15, step: 0.05 },
        spireHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        hasHaloArc: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Cyber Platinum Active',
            values: { colorway: 'cyber_platinum', fitClearance: 1.0, spireHeight: 1.0, openAmount: 0.0, hasHaloArc: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Field Circlet',
            values: { colorway: 'cyber_platinum', fitClearance: 0.9, spireHeight: 0.75, openAmount: 0.75, hasHaloArc: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Sovereign Aether Crown',
            values: { colorway: 'royal_aether', fitClearance: 1.15, spireHeight: 1.35, openAmount: 0.0, hasHaloArc: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Obsidian Overdrive Night',
            values: { colorway: 'obsidian_crimson', fitClearance: 1.05, spireHeight: 1.15, openAmount: 0.25, hasHaloArc: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Visor-Up Recon Tiara',
            values: { colorway: 'obsidian_crimson', fitClearance: 1.0, spireHeight: 0.9, openAmount: 1.0, hasHaloArc: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['cyber_valkyrie_wings', 'tactical_neural_visor', 'data_link_backpack', 'holo_halo_vfx'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, lodSeg,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeCurvedPatch, makeFaceted, bakeConvexEdgeHighlight,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cyber_platinum', 'obsidian_crimson', 'royal_aether'], 'cyber_platinum');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.15, 1.0);
    const spireHeight = clamp(options.spireHeight, 0.75, 1.35, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasHaloArc = options.hasHaloArc !== undefined ? Boolean(options.hasHaloArc) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, spireHeight, openAmount, hasHaloArc, nightMode, scale: S });

    const PALETTES = {
        cyber_platinum: {
            shell: '#DCE4EE',
            frame: '#3A414A',
            metal: '#D4A24C',
            cushion: '#525964',
            glass: '#8FD3F4',
            core: '#00E5FF'
        },
        obsidian_crimson: {
            shell: '#2E333B',
            frame: '#525964',
            metal: '#C93B4B',
            cushion: '#3A414A',
            glass: '#FF8A80',
            core: '#FF3B6B'
        },
        royal_aether: {
            shell: '#2F6FD6',
            frame: '#EEF5FB',
            metal: '#D4A24C',
            cushion: '#3A414A',
            glass: '#8FD3F4',
            core: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cyber_platinum;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('hat', {
        headH: 0.42,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        hairVolume: 1.0
    });

    const innerRxRaw = Math.max(0.185, clr.innerRx || 0.205);
    const innerRzRaw = Math.max(0.195, clr.innerRz || 0.215);
    const L = strictLayout({
        S,
        innerRx: innerRxRaw * S,
        innerRz: innerRzRaw * S,
        bandRx: (innerRxRaw + 0.017) * S,
        bandRz: (innerRzRaw + 0.017) * S,
        outerRx: (innerRxRaw + 0.032) * S,
        outerRz: (innerRzRaw + 0.032) * S,
        bandY: 0.028 * S,
        bandH: 0.056 * S,
        browPeakY: 0.022 * S,
        spireBaseH: 0.135 * S * spireHeight,
        visorPivotY: 0.026 * S,
        visorPivotZ: 0.028 * S,
        visorZOff: (innerRzRaw + 0.064) * S - 0.028 * S,
        visorW: (innerRxRaw * 1.92) * S,
        visorH: 0.088 * S,
        haloRadius: (innerRxRaw + 0.095) * S,
        haloCenterY: (0.145 + 0.045 * spireHeight) * S,
        haloZ: -(innerRzRaw * 0.42) * S,
        rRim: 0.0085 * S,
        rCore: 0.024 * S,
        rDial: 0.022 * S,
        hasHaloArc: hasHaloArc ? 1 : 0
    });

    const matShell = makeMat('mat_crown_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.38, metalness: 0.18, hdrMetalness: 0.32,
        microKind: 'panel_lines', aoMode: 'cool'
    });
    const matFrame = makeMat('mat_crown_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.56, metalness: 0.14, hdrMetalness: 0.28,
        microKind: 'carbon_weave'
    });
    const matMetal = makeMat('mat_crown_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCushion = makeMat('mat_crown_cushion', 'cloth_accent', {
        color: pal.cushion, roughness: 0.84, metalness: 0.02,
        microKind: 'leather'
    });
    const matGlass = makeMat('mat_crown_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide,
        emissive: pal.core, emissiveIntensity: nightMode ? 0.55 : 0.12,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.12,
        nightEmissive: pal.core, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });
    const matCore = makeMat('mat_crown_core', 'emissive_core', {
        color: pal.core, roughness: 0.12, metalness: 0.10,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.28,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 0.85, pulseAmpRange: [0.82, 1.18] });

    const matOccipitalDecal = makeCanvasDecal('mat_neural_badge_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.fillStyle = '#1E242C';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.core;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.82, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.024;
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * rad * 0.34, cy + Math.sin(a) * rad * 0.34);
            ctx.lineTo(cx + Math.cos(a) * rad * 0.72, cy + Math.sin(a) * rad * 0.72);
            ctx.stroke();
        }
        ctx.fillStyle = pal.core;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.22, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#EEF5FB';
        ctx.font = `bold ${Math.round(w * 0.13)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('NI-09', cx, cy + rad * 0.54, w * 0.52);
    }, {
        size: 256, clipCircle: true, roughness: 0.28, metalness: 0.18,
        emissive: pal.core, emissiveIntensity: nightMode ? 0.75 : 0.18,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.core, nightEmissiveIntensity: 0.75, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cyber_platinum;
        if (matByName.mat_crown_shell) matByName.mat_crown_shell.color.set(p.shell);
        if (matByName.mat_crown_frame) matByName.mat_crown_frame.color.set(p.frame);
        if (matByName.mat_crown_metal) matByName.mat_crown_metal.color.set(p.metal);
        if (matByName.mat_crown_cushion) matByName.mat_crown_cushion.color.set(p.cushion);
        if (matByName.mat_crown_glass) {
            matByName.mat_crown_glass.color.set(p.glass);
            setDayEmissive(matByName.mat_crown_glass, p.core, 0.12);
            setNightEmissive(matByName.mat_crown_glass, p.core, 0.55);
        }
        if (matByName.mat_crown_core) {
            matByName.mat_crown_core.color.set(p.core);
            setDayEmissive(matByName.mat_crown_core, p.core, 0.28);
            setNightEmissive(matByName.mat_crown_core, p.core, 1.45);
        }
        if (matByName.mat_neural_badge_decal) {
            setDayEmissive(matByName.mat_neural_badge_decal, p.core, 0.18);
            setNightEmissive(matByName.mat_neural_badge_decal, p.core, 0.75);
        }
    });

    const evalBandPoint = (angRad, rx, rz, yBase, browLift) => {
        const x = Math.sin(angRad) * rx;
        const z = Math.cos(angRad) * rz;
        const frontFactor = Math.max(0, Math.cos(angRad));
        const y = yBase + browLift * Math.pow(frontFactor, 2.2);
        return [x, y, z];
    };

    const ringSegs = lodSeg(32, 20);
    const cushionPts = [];
    const bandPts = [];
    const upperRimPts = [];
    const lowerRimPts = [];
    for (let i = 0; i < ringSegs; i++) {
        const ang = (i / ringSegs) * Math.PI * 2;
        cushionPts.push(evalBandPoint(ang, L.innerRx + 0.006 * S, L.innerRz + 0.006 * S, L.bandY - 0.002 * S, L.browPeakY * 0.55));
        bandPts.push(evalBandPoint(ang, L.bandRx, L.bandRz, L.bandY, L.browPeakY));
        upperRimPts.push(evalBandPoint(ang, L.bandRx + 0.008 * S, L.bandRz + 0.008 * S, L.bandY + L.bandH * 0.46, L.browPeakY * 1.05));
        lowerRimPts.push(evalBandPoint(ang, L.bandRx + 0.008 * S, L.bandRz + 0.008 * S, L.bandY - L.bandH * 0.44, L.browPeakY * 0.78));
    }

    animGroup.add(markNamedPart(makeMesh(
        'crown_inner_cushion',
        makeTaperedTube(cushionPts, 0.014 * S, ringSegs, 8, { closed: true, profile: 'round', aspect: 1.35, normalHint: [0, 1, 0] }),
        matCushion
    )));
    animGroup.add(markNamedPart(makeMesh(
        'crown_main_band',
        makeTaperedTube(bandPts, 0.020 * S, ringSegs, 10, { closed: true, profile: 'rect', aspect: 1.48, squareness: 0.65, normalHint: [0, 1, 0] }),
        matShell
    )));
    animGroup.add(makeMesh(
        'crown_rim_upper',
        makeTaperedTube(upperRimPts, L.rRim, ringSegs, 8, { closed: true, profile: 'round', normalHint: [0, 1, 0] }),
        matMetal
    ));
    animGroup.add(makeMesh(
        'crown_rim_lower',
        makeTaperedTube(lowerRimPts, L.rRim * 0.92, ringSegs, 8, { closed: true, profile: 'round', normalHint: [0, 1, 0] }),
        matFrame
    ));

    const spireSpecs = [
        { key: 'center', deg: 0, hMul: 1.0, wMul: 1.15, tiltOut: 0.16 },
        { key: 'fl', deg: 32, hMul: 0.78, wMul: 0.88, tiltOut: 0.22 },
        { key: 'fr', deg: -32, hMul: 0.78, wMul: 0.88, tiltOut: 0.22 },
        { key: 'sl', deg: 64, hMul: 0.56, wMul: 0.76, tiltOut: 0.26 },
        { key: 'sr', deg: -64, hMul: 0.56, wMul: 0.76, tiltOut: 0.26 }
    ];
    for (const sp of spireSpecs) {
        const ang = (sp.deg * Math.PI) / 180;
        const basePt = evalBandPoint(ang, L.bandRx + 0.004 * S, L.bandRz + 0.004 * S, L.bandY + L.bandH * 0.28, L.browPeakY);
        const hSp = L.spireBaseH * sp.hMul;
        const wHalf = 0.024 * S * sp.wMul;
        const spirePts = [
            [-wHalf, -0.012 * S],
            [wHalf, -0.012 * S],
            [wHalf * 0.72, hSp * 0.45],
            [wHalf * 0.22, hSp * 0.88],
            [0, hSp],
            [-wHalf * 0.22, hSp * 0.88],
            [-wHalf * 0.72, hSp * 0.45]
        ];
        const spireGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spirePts, 0.018 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 }), 0.10, 0.5);
        const spireGroup = new THREE.Group();
        spireGroup.name = `crown_spire_grp_${sp.key}`;
        spireGroup.position.set(basePt[0], basePt[1], basePt[2]);
        spireGroup.rotation.set(sp.tiltOut, ang, 0);

        spireGroup.add(markNamedPart(makeMesh(`crown_spire_${sp.key}`, spireGeo, sp.key === 'center' ? matShell : matFrame)));
        const mountCollar = makeMesh(`crown_spire_mount_${sp.key}`, makeRoundedBox(wHalf * 2.35, 0.026 * S, 0.032 * S, 0.006 * S, 2, 2.4), matMetal);
        mountCollar.position.set(0, 0.004 * S, 0);
        const nodeGeo = makeFaceted(new THREE.OctahedronGeometry(0.011 * S * sp.wMul, 0));
        const synapseNode = makeMesh(`crown_spire_node_${sp.key}`, nodeGeo, matCore, false);
        synapseNode.position.set(0, hSp * 0.56, 0.011 * S);
        synapseNode.scale.set(0.85, 1.55, 0.65);
        spireGroup.add(mountCollar, synapseNode);
        animGroup.add(spireGroup);
    }

    const browCrest = markNamedPart(makeMesh(
        'crown_brow_crest',
        makeRecessedPanel(0.092 * S, 0.072 * S, 0.034 * S, 0.014 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' }),
        matFrame
    ));
    browCrest.position.set(0, L.bandY + L.browPeakY + 0.008 * S, L.bandRz + 0.014 * S);
    animGroup.add(browCrest);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bandY + L.browPeakY + 0.008 * S, L.bandRz + 0.024 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreRingPts = [[0, -0.008 * S], [L.rCore * 1.18, -0.008 * S], [L.rCore * 1.24, 0], [L.rCore * 1.18, 0.008 * S], [0, 0.008 * S]];
    const coreRing = makeMesh('neural_core_ring', makeLatheProfile(coreRingPts, lodSeg(18, 12)), matMetal);
    coreRing.rotation.x = Math.PI * 0.5;
    const coreGem = makeMesh('neural_core_gem', makeFaceted(new THREE.OctahedronGeometry(L.rCore * 0.88, 0)), matCore, false);
    coreGem.scale.set(1.0, 1.0, 0.55);
    coreGem.position.set(0, 0, 0.006 * S);
    corePivot.add(coreRing, coreGem);

    const dialLathePts = [
        [0, 0],
        [L.rDial, 0],
        [L.rDial * 1.04, 0.008 * S],
        [L.rDial * 0.86, 0.016 * S],
        [L.rDial * 0.45, 0.020 * S],
        [0, 0.020 * S]
    ];
    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const podX = sgn * (L.bandRx + 0.014 * S);
        const pod = markNamedPart(makeMesh(
            `temple_pod_${tag}`,
            makeRoundedBox(0.036 * S, 0.068 * S, 0.088 * S, 0.010 * S, 2, 2.4),
            matShell
        ));
        pod.position.set(podX, L.visorPivotY, L.visorPivotZ - 0.010 * S);
        animGroup.add(pod);

        const dial = makeMesh(`temple_dial_${tag}`, makeLatheProfile(dialLathePts, lodSeg(16, 10)), matMetal);
        dial.position.set(podX + sgn * 0.014 * S, L.visorPivotY, L.visorPivotZ);
        dial.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(dial);

        const led = makeMesh(`temple_led_${tag}`, makeRoundedBox(0.010 * S, 0.012 * S, 0.036 * S, 0.003 * S, 2, 2.2), matCore, false);
        led.position.set(podX + sgn * 0.016 * S, L.visorPivotY + 0.020 * S, L.visorPivotZ - 0.022 * S);
        animGroup.add(led);
    }

    const antennaPivot = markNamedPart(mountPivotAtLocal('antenna_l_pivot', animGroup, [L.bandRx + 0.028 * S, L.visorPivotY + 0.024 * S, L.visorPivotZ - 0.024 * S], {
        role: 'telemetry_antenna', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-45, 35] }
    }));
    const antennaArm = makeMesh('antenna_arm_l', makeTaperedTube([
        [0, -0.008 * S, 0],
        [0.014 * S, 0.048 * S, -0.026 * S],
        [0.018 * S, 0.115 * S, -0.056 * S]
    ], [0.008 * S, 0.0055 * S, 0.0035 * S], 10, 6), matMetal);
    const antennaTip = makeMesh('antenna_tip_l', makeFaceted(new THREE.OctahedronGeometry(0.009 * S, 0)), matCore, false);
    antennaTip.position.set(0.018 * S, 0.118 * S, -0.058 * S);
    antennaPivot.add(antennaArm, antennaTip);

    const visorPivot = markNamedPart(mountPivotAtLocal('visor_pivot', animGroup, [0, L.visorPivotY, L.visorPivotZ], {
        role: 'ar_visor_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-85, 0] }, defaultOpenRatio: openAmount
    }));
    const visorOffset = makeOffsetGroup(visorPivot, 'visor_open_offset', {
        rot: [-openAmount * ((80 * Math.PI) / 180), 0, 0],
        pos: [0, 0, 0]
    });

    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const armPts = [
            [sgn * (L.bandRx + 0.020 * S), 0, 0],
            [sgn * (L.bandRx + 0.026 * S), -0.018 * S, L.visorZOff * 0.56],
            [sgn * (L.visorW * 0.47), -0.036 * S, L.visorZOff - 0.022 * S]
        ];
        visorOffset.add(makeMesh(`visor_arm_${tag}`, makeTaperedTube(armPts, [0.010 * S, 0.0085 * S, 0.0075 * S], 10, 6, { profile: 'rect', aspect: 1.4 }), matMetal));
    }

    const browBridgePts = [];
    const bridgeSegs = lodSeg(16, 10);
    for (let i = 0; i <= bridgeSegs; i++) {
        const u = (i / bridgeSegs) * 2 - 1;
        const bx = u * (L.visorW * 0.48);
        const bz = L.visorZOff - (u * u) * (0.048 * S);
        const by = -0.008 * S - Math.abs(u) * 0.016 * S;
        browBridgePts.push([bx, by, bz]);
    }
    visorOffset.add(markNamedPart(makeMesh(
        'visor_brow_frame',
        makeTaperedTube(browBridgePts, 0.009 * S, bridgeSegs, 6, { profile: 'rect', aspect: 1.35, normalHint: [0, 1, 0] }),
        matFrame
    )));

    const visorGlass = markNamedPart(makeMesh(
        'visor_hud_glass',
        makeCurvedPatch(L.visorW, L.visorH, 0.007 * S, 2.55 / S, 0.22 / S, { segX: lodSeg(16, 10), segY: 6, oval: 0.18 }),
        matGlass,
        false
    ));
    visorGlass.position.set(0, -0.048 * S, L.visorZOff);
    visorOffset.add(visorGlass);

    const noseBridge = makeMesh('visor_nose_bridge', makeRoundedBox(0.030 * S, 0.018 * S, 0.014 * S, 0.004 * S, 2, 2.2), matMetal);
    noseBridge.position.set(0, -0.014 * S, L.visorZOff - 0.002 * S);
    visorOffset.add(noseBridge);

    const occipitalDock = markNamedPart(makeMesh(
        'occipital_dock',
        makeRecessedPanel(0.118 * S, 0.078 * S, 0.038 * S, 0.014 * S, 0.014 * S, 0.006 * S, { upAxis: '-z' }),
        matFrame
    ));
    occipitalDock.position.set(0, L.bandY - 0.004 * S, -(L.bandRz + 0.012 * S));
    animGroup.add(occipitalDock);

    const portPts = [[0, 0], [0.012 * S, 0], [0.012 * S, 0.016 * S], [0.008 * S, 0.020 * S], [0, 0.020 * S]];
    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const portMesh = makeMesh(`occipital_port_${tag}`, makeLatheProfile(portPts, 10), matMetal);
        portMesh.position.set(sgn * 0.042 * S, L.bandY - 0.020 * S, -(L.bandRz + 0.024 * S));
        portMesh.rotation.x = -Math.PI * 0.5;
        animGroup.add(portMesh);
    }
    for (let i = -1; i <= 1; i++) {
        const fin = makeMesh(`occipital_fin_${i + 2}`, makeRoundedBox(0.012 * S, 0.042 * S, 0.018 * S, 0.003 * S, 2, 2.2), matShell);
        fin.position.set(i * 0.024 * S, L.bandY + 0.034 * S, -(L.bandRz + 0.016 * S));
        animGroup.add(fin);
    }
    mountSurfaceDecal('occipital_badge_decal', occipitalDock, matOccipitalDecal, [0.044 * S, 0.044 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, insideRecess: true, recessDepth: 0.012 * S, parent: animGroup
    });

    if (hasHaloArc) {
        const haloPts = [];
        const haloConduitPts = [];
        const haloSegs = lodSeg(24, 14);
        const startRad = -Math.PI * 0.42;
        const endRad = Math.PI * 0.42;
        for (let i = 0; i <= haloSegs; i++) {
            const t = i / haloSegs;
            const a = startRad + (endRad - startRad) * t;
            const hx = Math.sin(a) * L.haloRadius;
            const hy = L.haloCenterY + Math.cos(a) * L.haloRadius * 0.62;
            const hz = L.haloZ - Math.cos(a) * 0.028 * S;
            haloPts.push([hx, hy, hz]);
            haloConduitPts.push([hx * 0.94, hy - 0.010 * S, hz + 0.004 * S]);
        }
        animGroup.add(markNamedPart(makeMesh(
            'halo_arc_frame',
            makeTaperedTube(haloPts, 0.012 * S, haloSegs, 8, { profile: 'rect', aspect: 1.5, normalHint: [0, 0, 1] }),
            matMetal
        )));
        animGroup.add(makeMesh(
            'halo_arc_conduit',
            makeTaperedTube(haloConduitPts, 0.0055 * S, haloSegs, 6, { profile: 'round', normalHint: [0, 0, 1] }),
            matCore,
            false
        ));

        for (const [idx, sgn] of [1, -1].entries()) {
            const tag = idx === 0 ? 'l' : 'r';
            const rootAng = sgn * ((128 * Math.PI) / 180);
            const rootPt = evalBandPoint(rootAng, L.bandRx, L.bandRz, L.bandY + 0.010 * S, L.browPeakY);
            const endA = sgn * Math.PI * 0.40;
            const tipPt = [
                Math.sin(endA) * L.haloRadius,
                L.haloCenterY + Math.cos(endA) * L.haloRadius * 0.62,
                L.haloZ - Math.cos(endA) * 0.028 * S
            ];
            const midPt = [
                (rootPt[0] + tipPt[0]) * 0.5 + sgn * 0.024 * S,
                (rootPt[1] + tipPt[1]) * 0.5,
                (rootPt[2] + tipPt[2]) * 0.5 - 0.014 * S
            ];
            animGroup.add(makeMesh(`halo_strut_${tag}`, makeTaperedTube([rootPt, midPt, tipPt], [0.011 * S, 0.009 * S, 0.008 * S], 10, 6), matFrame));
        }

        const nodeAngles = [-0.26 * Math.PI, 0, 0.26 * Math.PI];
        for (const [idx, a] of nodeAngles.entries()) {
            const nx = Math.sin(a) * L.haloRadius;
            const ny = L.haloCenterY + Math.cos(a) * L.haloRadius * 0.62;
            const nz = L.haloZ - Math.cos(a) * 0.028 * S;
            const nodeHousing = makeMesh(`halo_relay_${idx + 1}`, makeRoundedBox(0.024 * S, 0.024 * S, 0.022 * S, 0.006 * S, 2, 2.4), matShell);
            nodeHousing.position.set(nx, ny, nz);
            nodeHousing.rotation.z = -a;
            animGroup.add(nodeHousing);
        }
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'hat', hairOcclusion: 'none' });
    addSocket('crest_fx', corePivot, [0, 0, 0.020 * S], [0, 0, 0], { accepts: ['vfx_status'] });

    addCollider({
        name: 'col_crown_band',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.bandY + L.spireBaseH * 0.42, 0],
        halfExtents: [L.outerRx + 0.02 * S, L.bandH * 0.6 + L.spireBaseH * 0.5, L.outerRz + 0.02 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_visor_shield',
        type: 'box',
        parentNode: visorPivot,
        center: [0, -0.044 * S, L.visorZOff],
        halfExtents: [L.visorW * 0.5, L.visorH * 0.55, 0.028 * S],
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