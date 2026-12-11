// Asset: venomous_stinger_tail | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Articulated segmented chitinous scorpion-style stinger tail with twin venom sacs & coiled strike kinematics.
// Mounts at z=0 (-Z back-mount face, +Z outward) via socket_back_mount with zero host-torso clipping.

export const meta = {
    id: 'venomous_stinger_tail',
    name: 'Venomous Stinger Tail',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'aquatic_flyer',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.65,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['equippable_back', 'articulated_tail', 'venom_strike'],
    sceneTags: ['tail', 'stinger', 'venom', 'wearable', 'back_mount', 'arachnid', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'emerald_arachnid',
            options: ['emerald_arachnid', 'obsidian_crimson', 'cyber_toxin']
        },
        pauldronsTier: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        segmentCount: { type: 'number', group: 'structure', default: 5, min: 4, max: 6, step: 1 },
        hasVenomSacs: { type: 'boolean', group: 'structure', default: true },
        foldAmount: { type: 'number', group: 'state', default: 0.4, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Emerald Strike Poise',
            values: { colorway: 'emerald_arachnid', pauldronsTier: 2, segmentCount: 5, hasVenomSacs: true, foldAmount: 0.4, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Coiled Scout Tail',
            values: { colorway: 'emerald_arachnid', pauldronsTier: 1, segmentCount: 4, hasVenomSacs: false, foldAmount: 0.8, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Apex Sovereign Tail',
            values: { colorway: 'obsidian_crimson', pauldronsTier: 3, segmentCount: 6, hasVenomSacs: true, foldAmount: 0.2, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Bioluminescent Toxin',
            values: { colorway: 'cyber_toxin', pauldronsTier: 2, segmentCount: 6, hasVenomSacs: true, foldAmount: 0.6, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Extended Whip Guard',
            values: { colorway: 'cyber_toxin', pauldronsTier: 1, segmentCount: 5, hasVenomSacs: false, foldAmount: 0.0, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['arachnid_assassin_hood', 'venom_fang_daggers', 'chitin_pauldron_mantle', 'toxic_miasma_aura'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_arachnid', 'obsidian_crimson', 'cyber_toxin'], 'emerald_arachnid');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const segmentCount = clampInt(options.segmentCount, 4, 6, 5);
    const hasVenomSacs = options.hasVenomSacs !== undefined ? Boolean(options.hasVenomSacs) : true;
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.4);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, pauldronsTier, segmentCount, hasVenomSacs, foldAmount, nightMode, scale: S });

    const PALETTES = {
        emerald_arachnid: {
            primary: '#2B5B44',
            trim: '#1D2923',
            membrane: '#3A3138',
            hardware: '#D4A24C',
            glass: '#A4F5C8',
            venom: '#4BFF3B'
        },
        obsidian_crimson: {
            primary: '#2E2534',
            trim: '#5E2232',
            membrane: '#2A1F24',
            hardware: '#B8C4D0',
            glass: '#FF9EB5',
            venom: '#FF3B6B'
        },
        cyber_toxin: {
            primary: '#2A3A4A',
            trim: '#1B2530',
            membrane: '#2F3944',
            hardware: '#8FA6BA',
            glass: '#8FD3F4',
            venom: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_arachnid;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('cape_gear', {
        pauldronsTier,
        buildWidth: roleProfile.hostBuildWidth,
        fitClearance: 1.0
    });

    const L = strictLayout({
        S,
        segmentCount,
        hubZ: Math.max(0.050 * S, (clr.backClearZ || 0.05) * S),
        hubW: (0.20 + pauldronsTier * 0.014) * S,
        hubH: 0.21 * S,
        hubD: 0.058 * S,
        segBaseLen: 0.135 * S,
        segTipLen: 0.105 * S,
        rSegBase: 0.056 * S,
        rSegTip: 0.030 * S,
        telsonLen: 0.145 * S,
        rTelson: 0.052 * S,
        stingerLen: 0.185 * S,
        basePitch: -(0.18 + foldAmount * 0.20),
        stepPitch: -(0.18 + foldAmount * 0.14),
        stingerPitch: -(0.24 + foldAmount * 0.18)
    });

    const matPrimary = makeMat('mat_chitin_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.44, metalness: 0.14, microKind: 'scales'
    });
    const matTrim = makeMat('mat_chitin_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.68, metalness: 0.08, microKind: 'horn_bone'
    });
    const matMembrane = makeMat('mat_joint_membrane', 'organic_skin', {
        color: pal.membrane, roughness: 0.84, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matHardware = makeMat('mat_hardware_brass', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_venom_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false
    });
    const matVenom = makeMat('mat_venom_core', 'emissive_core', {
        color: pal.venom, roughness: 0.14, metalness: 0.08,
        emissive: pal.venom, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: pal.venom, dayEmissiveIntensity: 0.30,
        nightEmissive: pal.venom, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matGaugeDecal = makeCanvasDecal('mat_toxin_gauge', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#182026';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.hardware;
        ctx.lineWidth = w * 0.055;
        ctx.stroke();
        ctx.strokeStyle = pal.venom;
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.72, Math.PI * 0.85, Math.PI * 1.95);
        ctx.stroke();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.52, cy - r * 0.36);
        ctx.stroke();
        ctx.fillStyle = pal.venom;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.16, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.22, metalness: 0.10,
        dayEmissive: pal.venom, dayEmissiveIntensity: 0.12,
        nightEmissive: pal.venom, nightEmissiveIntensity: 0.75, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_arachnid;
        if (matByName.mat_chitin_primary) matByName.mat_chitin_primary.color.set(p.primary);
        if (matByName.mat_chitin_trim) matByName.mat_chitin_trim.color.set(p.trim);
        if (matByName.mat_joint_membrane) matByName.mat_joint_membrane.color.set(p.membrane);
        if (matByName.mat_hardware_brass) matByName.mat_hardware_brass.color.set(p.hardware);
        if (matByName.mat_venom_glass) matByName.mat_venom_glass.color.set(p.glass);
        if (matByName.mat_venom_core) {
            matByName.mat_venom_core.color.set(p.venom);
            setDayEmissive(matByName.mat_venom_core, p.venom, 0.30);
            setNightEmissive(matByName.mat_venom_core, p.venom, 1.45);
        }
        if (matByName.mat_toxin_gauge) {
            setDayEmissive(matByName.mat_toxin_gauge, p.venom, 0.12);
            setNightEmissive(matByName.mat_toxin_gauge, p.venom, 0.75);
        }
    });

    // --- 1. Sculpted Dorsal Spine Harness Hub (z=0 back-mount face, +Z outward) ---
    const hubPivot = markNamedPart(mountPivotAtLocal('harness_hub_pivot', animGroup, [0, 0, L.hubZ], {
        role: 'tail_hub', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-6, 10] }
    }));

    const mountPad = makeMesh('harness_mount_pad', makeRoundedBox(L.hubW * 0.82, L.hubH * 0.86, 0.032 * S, 0.010 * S, 2, 2.4), matMembrane);
    mountPad.position.set(0, 0, -L.hubZ + 0.016 * S);
    const hubPlate = markNamedPart(makeMesh('harness_hub_plate', makeRoundedBox(L.hubW, L.hubH, L.hubD, 0.018 * S, 2, 2.5, 0.90), matPrimary));
    const hubBacking = makeMesh('harness_hub_trim', makeRoundedBox(L.hubW * 1.06, L.hubH * 0.62, L.hubD * 0.68, 0.014 * S, 2, 2.4), matTrim);
    hubBacking.position.set(0, 0.012 * S, -0.008 * S);

    const crestPts = [
        [-0.042 * S, -0.06 * S], [0.042 * S, -0.06 * S],
        [0.058 * S, 0.02 * S], [0.024 * S, 0.105 * S],
        [-0.024 * S, 0.105 * S], [-0.058 * S, 0.02 * S]
    ];
    const hubCrest = makeMesh('harness_dorsal_crest', makeBeveledExtrude(crestPts, 0.028 * S, 0.006 * S, { axis: 'z', bevelSegments: 2 }), matTrim);
    hubCrest.position.set(0, 0.055 * S, 0.018 * S);
    hubPivot.add(mountPad, hubPlate, hubBacking, hubCrest);

    // Anatomical Left (-X) & Right (+X) strap clasps & chunky brass rivets
    for (const [side, sgn] of [['l', -1], ['r', 1]]) {
        const clasp = makeMesh(`harness_clasp_${side}`, makeRoundedBox(0.042 * S, 0.056 * S, 0.036 * S, 0.010 * S, 2, 2.4), matHardware);
        clasp.position.set(sgn * (L.hubW * 0.50), 0.038 * S, -0.008 * S);
        const lowerAnchor = makeMesh(`harness_strap_lug_${side}`, makeRoundedBox(0.036 * S, 0.042 * S, 0.032 * S, 0.009 * S, 2, 2.4), matHardware);
        lowerAnchor.position.set(sgn * (L.hubW * 0.44), -0.064 * S, -0.006 * S);
        hubPivot.add(clasp, lowerAnchor);

        for (const ry of [0.072 * S, -0.072 * S]) {
            const rivet = makeMesh(`harness_rivet_${side}_${ry > 0 ? 'top' : 'bot'}`, new THREE.CylinderGeometry(0.009 * S, 0.010 * S, 0.014 * S, 8), matHardware);
            rivet.rotation.x = Math.PI * 0.5;
            rivet.position.set(sgn * (L.hubW * 0.32), ry, L.hubD * 0.50);
            hubPivot.add(rivet);
        }
    }

    // Asymmetric Narrative Focal Accent (Anatomical Right +X: strapped reserve venom ampoule + pressure dial)
    const vialHousing = makeMesh('reserve_vial_housing_r', makeRoundedBox(0.052 * S, 0.118 * S, 0.050 * S, 0.014 * S, 2, 2.4), matTrim);
    vialHousing.position.set(L.hubW * 0.54, -0.006 * S, 0.012 * S);
    vialHousing.rotation.z = -0.14;
    const vialCore = makeMesh('reserve_vial_core_r', new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.074 * S, 10), matVenom, false);
    vialCore.position.set(0, 0, 0.010 * S);
    const vialGlass = makeMesh('reserve_vial_glass_r', new THREE.CylinderGeometry(0.019 * S, 0.019 * S, 0.082 * S, 12), matGlass, false);
    vialGlass.position.set(0, 0, 0.010 * S);
    const vialCapTop = makeMesh('reserve_vial_cap_top_r', new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.018 * S, 10), matHardware);
    vialCapTop.position.set(0, 0.046 * S, 0.010 * S);
    const vialCapBot = makeMesh('reserve_vial_cap_bot_r', new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.018 * S, 10), matHardware);
    vialCapBot.position.set(0, -0.046 * S, 0.010 * S);
    vialHousing.add(vialCore, vialGlass, vialCapTop, vialCapBot);
    hubPivot.add(vialHousing);

    const gaugeBezel = makeMesh('toxin_gauge_bezel', makeRoundedBox(0.048 * S, 0.048 * S, 0.020 * S, 0.012 * S, 2, 2.4), matHardware);
    gaugeBezel.position.set(-L.hubW * 0.24, 0.068 * S, L.hubD * 0.52);
    hubPivot.add(gaugeBezel);
    mountSurfaceDecal('toxin_gauge_face', gaugeBezel, matGaugeDecal, [0.038 * S, 0.038 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: hubPivot
    });

    if (hasVenomSacs) {
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', hubPivot, [0, 0.056 * S, L.hubD * 0.62], {
            role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const rCore = 0.030 * S;
        const coreBezel = makeMesh('hub_core_bezel', makeLatheProfile([
            [0, -0.008 * S], [rCore * 1.18, -0.008 * S], [rCore * 1.24, 0.004 * S],
            [rCore * 0.96, 0.010 * S], [0, 0.010 * S]
        ], 12), matHardware);
        coreBezel.rotation.x = Math.PI * 0.5;
        coreBezel.position.set(0, 0, -0.006 * S);
        const coreGem = makeMesh('hub_core_crystal', makeFaceted(new THREE.OctahedronGeometry(rCore, 0)), matVenom, false);
        coreGem.scale.set(1.0, 1.15, 0.72);
        corePivot.add(coreBezel, coreGem);
    }

    // --- 2. Articulated Segmented Chitin Tail Chain (Zeroed Rest Pose + Offset Curl) ---
    const tailPivot = markNamedPart(mountPivotAtLocal('tail_pivot', hubPivot, [0, -0.022 * S, L.hubD * 0.42], {
        role: 'tail_root', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'y'],
        limitsDeg: { x: [-28, 12], y: [-35, 35] }
    }));
    const tailRootOffset = makeOffsetGroup(tailPivot, 'tail_root_offset', { rot: [L.basePitch, 0, 0] });

    const rootCollar = makeMesh('tail_root_collar', makeLatheProfile([
        [0, -0.020 * S], [L.rSegBase * 1.18, -0.020 * S], [L.rSegBase * 1.24, 0.012 * S],
        [L.rSegBase * 1.02, 0.032 * S], [0, 0.032 * S]
    ], 14), matHardware);
    rootCollar.rotation.x = Math.PI * 0.5;
    tailRootOffset.add(rootCollar);

    let prevHost = tailRootOffset;
    let prevLen = 0.018 * S;
    let totalTailLen = 0;
    let midSegPivot = tailPivot;
    const midIdx = Math.floor(L.segmentCount * 0.5);

    for (let i = 0; i < L.segmentCount; i++) {
        const u = L.segmentCount > 1 ? i / (L.segmentCount - 1) : 0;
        const segLen = L.segBaseLen * (1 - u) + L.segTipLen * u;
        const rSeg = L.rSegBase * (1 - u) + L.rSegTip * u;
        totalTailLen += segLen;

        const segPivot = mountPivotAtLocal(`tail_seg_${i + 1}_pivot`, prevHost, [0, 0, prevLen], {
            role: 'tail_segment', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'y'],
            limitsDeg: { x: [-34, 24], y: [-24, 24] }
        });
        if (i === 0 || i === midIdx || i === L.segmentCount - 1) markNamedPart(segPivot);
        if (i === midIdx) midSegPivot = segPivot;

        const segOffset = makeOffsetGroup(segPivot, `tail_seg_${i + 1}_offset`, { rot: [L.stepPitch, 0, 0] });

        // Watertight ball-joint tendon membrane embedded into both adjacent segments
        const jointBall = makeMesh(`tail_joint_${i + 1}`, makeLatheProfile([
            [0, -rSeg * 0.72], [rSeg * 0.86, -rSeg * 0.42], [rSeg * 0.94, 0],
            [rSeg * 0.86, rSeg * 0.42], [0, rSeg * 0.72]
        ], 12, [1.0, 0.88, 1.0]), matMembrane);
        jointBall.rotation.x = Math.PI * 0.5;
        segOffset.add(jointBall);

        // Sculpted overlapping dorsal chitin tergite carapace
        const tergite = makeMesh(`tail_tergite_${i + 1}`, makeRoundedBox(
            rSeg * 2.28, rSeg * 1.48, segLen * 1.16, rSeg * 0.42, 2, 2.5, 0.88
        ), matPrimary);
        tergite.position.set(0, rSeg * 0.22, segLen * 0.48);
        segOffset.add(tergite);

        // Ventral sternite underplate (back/bottom-view polish)
        const sternite = makeMesh(`tail_sternite_${i + 1}`, makeRoundedBox(
            rSeg * 1.72, rSeg * 0.78, segLen * 0.94, rSeg * 0.26, 2, 2.4
        ), matTrim);
        sternite.position.set(0, -rSeg * 0.42, segLen * 0.46);
        segOffset.add(sternite);

        // Dorsal serrated ridge crest
        const dorsalSpine = makeMesh(`tail_dorsal_spine_${i + 1}`, makeTaperedTube([
            [0, rSeg * 0.72, segLen * 0.16],
            [0, rSeg * 1.38, segLen * 0.62],
            [0, rSeg * 1.56, segLen * 0.92]
        ], [rSeg * 0.34, rSeg * 0.18, rSeg * 0.06], 8, 6, { profile: 'blade_lock', aspect: 1.3 }), matTrim);
        segOffset.add(dorsalSpine);

        // Paired lateral chitin spurs (-X anatomical left, +X anatomical right)
        for (const [side, sgn] of [['l', -1], ['r', 1]]) {
            const spur = makeMesh(`tail_spur_${i + 1}_${side}`, makeTaperedTube([
                [sgn * rSeg * 0.84, rSeg * 0.08, segLen * 0.24],
                [sgn * rSeg * 1.44, rSeg * 0.22, segLen * 0.58],
                [sgn * rSeg * 1.68, rSeg * 0.16, segLen * 0.86]
            ], [rSeg * 0.24, rSeg * 0.14, rSeg * 0.05], 8, 6), matTrim);
            segOffset.add(spur);
        }

        // Subtle glowing venom seam strip on alternating segments when venom sacs are active
        if (hasVenomSacs && i % 2 === 1) {
            const vein = makeMesh(`tail_venom_vein_${i + 1}`, makeRoundedBox(
                rSeg * 0.42, rSeg * 0.24, segLen * 0.62, rSeg * 0.08, 2, 2.3
            ), matVenom, false);
            vein.position.set(0, rSeg * 0.84, segLen * 0.44);
            segOffset.add(vein);
        }

        prevHost = segOffset;
        prevLen = segLen;
    }

    // --- 3. Telson Venom Bulb & Curved Barbed Aculeus Stinger ---
    const stingerPivot = markNamedPart(mountPivotAtLocal('stinger_pivot', prevHost, [0, 0, prevLen], {
        role: 'stinger_strike', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'y'],
        limitsDeg: { x: [-48, 28], y: [-25, 25] }
    }));
    const stingerHost = makeOffsetGroup(stingerPivot, 'stinger_offset', { rot: [L.stingerPitch, 0, 0] });

    const rTelson = L.rTelson;
    const telsonBulb = markNamedPart(makeMesh('telson_venom_bulb', makeLatheProfile([
        [0, -0.015 * S],
        [rTelson * 0.66, 0.004 * S],
        [rTelson * 1.06, L.telsonLen * 0.36],
        [rTelson * 0.96, L.telsonLen * 0.74],
        [rTelson * 0.44, L.telsonLen * 0.98],
        [0, L.telsonLen * 1.04]
    ], 14, [1.0, 1.0, 0.94]), matPrimary));
    telsonBulb.rotation.x = Math.PI * 0.5;
    stingerHost.add(telsonBulb);

    const telsonCap = makeMesh('telson_armor_cap', makeRoundedBox(
        rTelson * 1.78, rTelson * 0.92, L.telsonLen * 0.78, rTelson * 0.32, 2, 2.5, 0.82
    ), matTrim);
    telsonCap.position.set(0, rTelson * 0.48, L.telsonLen * 0.42);
    const telsonKeel = makeMesh('telson_ventral_keel', makeRoundedBox(
        rTelson * 1.10, rTelson * 0.56, L.telsonLen * 0.68, rTelson * 0.20, 2, 2.4
    ), matHardware);
    telsonKeel.position.set(0, -rTelson * 0.58, L.telsonLen * 0.44);
    stingerHost.add(telsonCap, telsonKeel);

    if (hasVenomSacs) {
        for (const [side, sgn] of [['l', -1], ['r', 1]]) {
            const sacCore = makeMesh(`telson_venom_sac_${side}`, makeLatheProfile([
                [0, -0.028 * S], [0.018 * S, -0.016 * S], [0.022 * S, 0.008 * S],
                [0.014 * S, 0.030 * S], [0, 0.036 * S]
            ], 10), matVenom, false);
            sacCore.rotation.x = Math.PI * 0.5;
            sacCore.position.set(sgn * (rTelson * 0.88), 0.006 * S, L.telsonLen * 0.46);

            const sacGlass = makeMesh(`telson_venom_glass_${side}`, makeLatheProfile([
                [0, -0.034 * S], [0.024 * S, -0.018 * S], [0.028 * S, 0.008 * S],
                [0.018 * S, 0.034 * S], [0, 0.042 * S]
            ], 12), matGlass, false);
            sacGlass.rotation.x = Math.PI * 0.5;
            sacGlass.position.set(sgn * (rTelson * 0.88), 0.006 * S, L.telsonLen * 0.46);

            const conduit = makeMesh(`telson_conduit_${side}`, makeTaperedTube([
                [sgn * (rTelson * 0.82), 0.008 * S, L.telsonLen * 0.66],
                [sgn * (rTelson * 0.54), 0.014 * S, L.telsonLen * 0.88],
                [sgn * (rTelson * 0.16), 0.006 * S, L.telsonLen * 1.02]
            ], [0.009 * S, 0.007 * S, 0.005 * S], 8, 6), matHardware);
            stingerHost.add(sacCore, sacGlass, conduit);
        }

        const finPts = [
            [0, 0], [0.088 * S, 0.006 * S], [0.118 * S, 0.056 * S],
            [0.054 * S, 0.072 * S], [-0.012 * S, 0.032 * S]
        ];
        const telsonFin = makeMesh('telson_dorsal_fin', makeBeveledExtrude(finPts, 0.012 * S, 0.003 * S, { axis: 'x', bevelSegments: 2 }), matTrim);
        telsonFin.position.set(0, rTelson * 0.76, L.telsonLen * 0.24);
        stingerHost.add(telsonFin);
    }

    // Wickedly curved barbed aculeus stinger blade
    const stingerPts = [
        [0, 0.004 * S, L.telsonLen * 0.90],
        [0, 0.034 * S, L.telsonLen + L.stingerLen * 0.34],
        [0, 0.082 * S, L.telsonLen + L.stingerLen * 0.68],
        [0, 0.132 * S, L.telsonLen + L.stingerLen * 0.86],
        [0, 0.166 * S, L.telsonLen + L.stingerLen * 0.92]
    ];
    const stingerBlade = markNamedPart(makeMesh('stinger_aculeus_blade', makeTaperedTube(
        stingerPts,
        [0.024 * S, 0.019 * S, 0.014 * S, 0.008 * S, 0.0025 * S],
        14, 8, { profile: 'blade_lock', aspect: 1.35 }
    ), matTrim));

    const venomGroove = makeMesh('stinger_venom_channel', makeTaperedTube([
        [0, 0.018 * S, L.telsonLen * 0.96],
        [0, 0.048 * S, L.telsonLen + L.stingerLen * 0.36],
        [0, 0.094 * S, L.telsonLen + L.stingerLen * 0.68],
        [0, 0.140 * S, L.telsonLen + L.stingerLen * 0.85]
    ], [0.009 * S, 0.0075 * S, 0.0055 * S, 0.003 * S], 10, 6), matVenom, false);

    const tipPos = stingerPts[stingerPts.length - 1];
    const venomDrop = makeMesh('stinger_venom_drop', makeLatheProfile([
        [0, -0.012 * S], [0.009 * S, -0.006 * S], [0.007 * S, 0.005 * S], [0, 0.015 * S]
    ], 10), matVenom, false);
    venomDrop.position.set(tipPos[0], tipPos[1] + 0.006 * S, tipPos[2] + 0.004 * S);
    stingerHost.add(stingerBlade, venomGroove, venomDrop);

    for (const [side, sgn] of [['l', -1], ['r', 1]]) {
        const barb = makeMesh(`stinger_barb_${side}`, makeTaperedTube([
            [sgn * 0.008 * S, 0.118 * S, L.telsonLen + L.stingerLen * 0.80],
            [sgn * 0.026 * S, 0.104 * S, L.telsonLen + L.stingerLen * 0.68]
        ], [0.0065 * S, 0.002 * S], 6, 6), matHardware);
        stingerHost.add(barb);
    }

    // --- 4. Sockets & Analytical Colliders ---
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'cape_gear' });
    addSocket('vfx_stinger_tip', stingerHost, tipPos, [0, 0, 0], { accepts: ['vfx_trail', 'vfx_status'] });

    addCollider({
        name: 'col_tail_hub', type: 'box', parentNode: hubPivot,
        center: [0, 0, 0], halfExtents: [L.hubW * 0.58, L.hubH * 0.56, L.hubD * 0.62], layer: 'equipment'
    });
    addCollider({
        name: 'col_tail_mid', type: 'box', parentNode: midSegPivot,
        center: [0, 0.02 * S, L.segBaseLen * 0.5], halfExtents: [L.rSegBase * 1.4, L.rSegBase * 1.2, L.segBaseLen * 1.6], layer: 'equipment'
    });
    addCollider({
        name: 'col_tail_stinger', type: 'capsule', parentNode: stingerPivot,
        center: [0, 0.06 * S, L.telsonLen * 0.72], radius: L.rTelson * 1.15, height: (L.telsonLen + L.stingerLen) * 0.75,
        axis: 'z', layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {
            tailLength: Number((totalTailLen + L.telsonLen + L.stingerLen).toFixed(4)),
            segmentCount: L.segmentCount,
            stingerLength: Number(L.stingerLen.toFixed(4))
        }
    });
}