// Asset: abyssal_creature_tail_fin | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (#5) | Rig: aquatic_flyer | Pivot: attach-point (locked)
// Articulated aquatic creature tail fin with back-mount clasp, 4-bone skinned tail, lateral stabilizers, and lunate caudal lobes.

export const meta = {
    id: 'abyssal_creature_tail_fin',
    name: 'Abyssal Creature Tail Fin',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'aquatic_flyer',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'articulated_tail_fin'],
    sceneTags: ['creature', 'tail', 'fin', 'aquatic', 'wearable', 'back_mount', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'coral_leviathan', options: ['coral_leviathan', 'abyssal_biolum', 'jade_serpent'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.2, step: 0.05 },
        spanRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.1 },
        foldAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasDorsalSpines: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Coral Leviathan', values: { colorway: 'coral_leviathan', fitClearance: 1.0, spanRatio: 1.0, foldAmount: 0.0, hasDorsalSpines: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Tucked Streamline', values: { colorway: 'coral_leviathan', fitClearance: 0.95, spanRatio: 0.8, foldAmount: 0.8, hasDorsalSpines: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Jade Serpent', values: { colorway: 'jade_serpent', fitClearance: 1.15, spanRatio: 1.3, foldAmount: 0.0, hasDorsalSpines: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Abyssal Biolum', values: { colorway: 'abyssal_biolum', fitClearance: 1.05, spanRatio: 1.1, foldAmount: 0.2, hasDorsalSpines: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Sleek Abyssal Fin', values: { colorway: 'abyssal_biolum', fitClearance: 1.0, spanRatio: 1.2, foldAmount: 0.4, hasDorsalSpines: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['coral_trident_staff', 'abyssal_diver_helm', 'reef_tide_cloak', 'deep_sea_mantis_mount'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, registerJoint,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeFaceted, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal, makeSkinnedTube,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['coral_leviathan', 'abyssal_biolum', 'jade_serpent'], 'coral_leviathan');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.2, 1.0);
    const spanRatio = clamp(options.spanRatio, 0.8, 1.3, 1.0);
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
    const hasDorsalSpines = options.hasDorsalSpines !== undefined ? Boolean(options.hasDorsalSpines) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, spanRatio, foldAmount, hasDorsalSpines, nightMode, scale: S });

    const PALETTES = {
        coral_leviathan: { scales: '#2E8B9E', belly: '#F2E4CE', fin: '#E85D4A', hardware: '#D4A24C', leather: '#5A3A22', core: '#FF9E2C' },
        abyssal_biolum: { scales: '#23335A', belly: '#8AA6C8', fin: '#3B6FE8', hardware: '#B8C4D0', leather: '#2B303A', core: '#00E5FF' },
        jade_serpent: { scales: '#2D7D5F', belly: '#E6E2C5', fin: '#D94B43', hardware: '#D4A24C', leather: '#4A3423', core: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.coral_leviathan;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('cape_gear', { fitClearance, buildWidth: roleProfile.hostBuildWidth, pauldronsTier: roleProfile.recommendedPauldronsTier });

    const L = strictLayout({
        S,
        hubZ: Math.max(0.046 * S, (clr.backClearZ || 0.046) * S * fitClearance),
        hubW: 0.21 * S,
        hubH: 0.19 * S,
        hubD: 0.052 * S,
        tailLen: 0.82 * S * spanRatio,
        rTailBase: 0.072 * S,
        rTailMid: 0.052 * S,
        rTailTip: 0.028 * S,
        latFinLen: 0.23 * S * spanRatio,
        latFinChord: 0.12 * S,
        caudalLen: 0.42 * S * spanRatio,
        caudalH: 0.34 * S * spanRatio
    });

    const matScales = makeMat('mat_tail_scales', 'primary_surface', {
        color: pal.scales, roughness: 0.44, metalness: 0.06, microKind: 'scales', aoMode: 'cool'
    });
    const matBelly = makeMat('mat_tail_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.56, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matFin = makeMat('mat_fin_membrane', 'cloth_accent', {
        color: pal.fin, roughness: 0.48, metalness: 0.04, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matHardware = makeMat('mat_harness_brass', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLeather = makeMat('mat_harness_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.78, metalness: 0.03, microKind: 'leather'
    });
    const matCore = makeMat('mat_biolum_core', 'emissive_core', {
        color: pal.core, roughness: 0.12, metalness: 0.10,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.28, nightEmissive: pal.core, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_crest_emblem', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.fillStyle = '#1E2A38';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E8C574';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#7CE0F4';
        ctx.lineWidth = w * 0.035;
        for (let i = -1; i <= 1; i++) {
            ctx.beginPath();
            ctx.arc(cx + i * w * 0.12, cy + w * 0.04, w * 0.14, Math.PI * 1.15, Math.PI * 1.85);
            ctx.stroke();
        }
        ctx.fillStyle = '#E8C574';
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.52);
        ctx.lineTo(cx + rad * 0.14, cy - rad * 0.14);
        ctx.lineTo(cx, cy + rad * 0.06);
        ctx.lineTo(cx - rad * 0.14, cy - rad * 0.14);
        ctx.closePath();
        ctx.fill();
    }, { width: 256, height: 256, clipCircle: true, transparent: true, roughness: 0.34, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.coral_leviathan;
        if (matByName.mat_tail_scales) matByName.mat_tail_scales.color.set(p.scales);
        if (matByName.mat_tail_belly) matByName.mat_tail_belly.color.set(p.belly);
        if (matByName.mat_fin_membrane) matByName.mat_fin_membrane.color.set(p.fin);
        if (matByName.mat_harness_brass) matByName.mat_harness_brass.color.set(p.hardware);
        if (matByName.mat_harness_leather) matByName.mat_harness_leather.color.set(p.leather);
        if (matByName.mat_biolum_core) {
            matByName.mat_biolum_core.color.set(p.core);
            setDayEmissive(matByName.mat_biolum_core, p.core, 0.28);
            setNightEmissive(matByName.mat_biolum_core, p.core, 1.45);
        }
    });

    // 1. Back/Waist Harness Hub (mounting face at z = 0 facing -Z; tail extends +Z)
    const hubPivot = markNamedPart(mountPivotAtLocal('harness_hub_pivot', animGroup, [0, 0, L.hubZ], {
        role: 'tail_hub', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 12], z: [-10, 10] }
    }));

    const mountPad = makeMesh('harness_mount_pad', makeRoundedBox(L.hubW * 0.94, L.hubH * 0.94, 0.028 * S, 0.008 * S, 2, 2.4), matLeather);
    mountPad.position.set(0, 0, -0.028 * S);
    const hubPlate = markNamedPart(makeMesh('harness_hub_plate', makeRoundedBox(L.hubW, L.hubH, L.hubD, 0.016 * S, 2, 2.5), matHardware));
    hubPivot.add(mountPad, hubPlate);

    const collarProfile = [
        [L.rTailBase * 0.88, 0],
        [L.rTailBase * 1.24, 0],
        [L.rTailBase * 1.32, 0.018 * S],
        [L.rTailBase * 1.18, 0.044 * S],
        [L.rTailBase * 0.88, 0.044 * S],
        [L.rTailBase * 0.88, 0]
    ];
    const hubCollar = makeMesh('harness_collar_ring', makeLatheProfile(collarProfile, 16), matHardware);
    hubCollar.rotation.x = Math.PI * 0.5;
    hubCollar.position.set(0, -0.014 * S, 0.014 * S);
    hubPivot.add(hubCollar);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = sgn < 0 ? 'l' : 'r';
        const strap = makeMesh(`harness_strap_${tag}`, makeRoundedBox(0.068 * S, 0.056 * S, 0.022 * S, 0.007 * S, 2, 2.3), matLeather);
        strap.position.set(sgn * (L.hubW * 0.52), 0.01 * S, -0.022 * S);
        strap.rotation.y = sgn * -0.42;
        hubPivot.add(strap);

        for (const [rIdx, ySgn] of [-1, 1].entries()) {
            const rivet = makeMesh(`harness_rivet_${idx * 2 + rIdx + 1}`, new THREE.SphereGeometry(0.011 * S, 8, 6), matHardware);
            rivet.position.set(sgn * (L.hubW * 0.38), ySgn * (L.hubH * 0.36), L.hubD * 0.48);
            hubPivot.add(rivet);
        }
    }

    // Asymmetric hero accent: hanging tide-pearl charm on anatomical Left (-X)
    const charmCord = makeMesh('harness_charm_cord', makeTaperedTube([
        [-L.hubW * 0.42, -L.hubH * 0.28, 0.008 * S],
        [-L.hubW * 0.48, -L.hubH * 0.62, 0.022 * S],
        [-L.hubW * 0.44, -L.hubH * 0.92, 0.028 * S]
    ], [0.006 * S, 0.005 * S], 8, 6), matLeather);
    const charmPearl = makeMesh('harness_tide_charm', makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)), matCore, false);
    charmPearl.position.set(-L.hubW * 0.44, -L.hubH * 0.95, 0.028 * S);
    hubPivot.add(charmCord, charmPearl);

    mountSurfaceDecal('harness_crest_decal', hubPlate, matCrestDecal, [0.072 * S, 0.072 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [0, 0.044 * S], conformToSurface: 'auto', parent: hubPivot
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', hubPivot, [0, L.hubH * 0.52, 0.022 * S], {
        role: 'energy_core', kind: 'rigid_pivot', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreBezel = makeMesh('harness_core_bezel', makeRoundedBox(0.062 * S, 0.052 * S, 0.032 * S, 0.012 * S, 2, 2.4), matHardware);
    coreBezel.position.set(0, -0.006 * S, -0.006 * S);
    const corePearl = makeMesh('harness_core_pearl', makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)), matCore, false);
    corePearl.position.set(0, 0.004 * S, 0.012 * S);
    corePivot.add(coreBezel, corePearl);

    // 2. Articulated 4-Bone Skinned Aquatic Tail Shaft (extends +Z with S-curve)
    const tailPivot = markNamedPart(mountPivotAtLocal('tail_pivot', hubPivot, [0, -0.014 * S, 0.024 * S], {
        role: 'tail_root', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 28], y: [-40, 40], z: [-15, 15] }
    }));

    const tailPts = [
        [0, 0, -0.02 * S],
        [0, -0.035 * S, L.tailLen * 0.22],
        [0, -0.085 * S, L.tailLen * 0.50],
        [0, -0.055 * S, L.tailLen * 0.78],
        [0, 0.025 * S, L.tailLen]
    ];
    const tailRadii = [
        L.rTailBase * 0.96,
        L.rTailBase * 0.92,
        L.rTailMid * 1.05,
        L.rTailMid * 0.76,
        L.rTailTip
    ];

    const tailRig = makeSkinnedTube('tail_shaft', tailPts, tailRadii, matScales, {
        boneCount: 4, bonePrefix: 'tail', parent: tailPivot, pinRoot: true,
        tubularSeg: 28, radialSeg: 14, profile: 'd_trim', aspect: 1.15, normalHint: [0, 1, 0]
    });
    for (let i = 0; i < tailRig.bones.length; i++) {
        markNamedPart(tailRig.bones[i]);
        registerJoint(tailRig.bones[i], {
            role: 'tail_chain', kind: 'skinned_bone', order: 'YXZ',
            axes: ['x', 'y', 'z'], limitsDeg: { x: [-16, 22], y: [-35, 35], z: [-12, 12] }
        });
    }

    // Sculpted overlapping ventral belly scutes & decorative brass tail bands
    const scuteRadii = [L.rTailBase * 0.88, L.rTailMid * 1.02, L.rTailMid * 0.82, L.rTailTip * 1.15];
    for (let i = 0; i < tailRig.bones.length; i++) {
        const bone = tailRig.bones[i];
        const rLocal = scuteRadii[i];
        const scute = makeMesh(`tail_belly_plate_${i + 1}`, makeRoundedBox(rLocal * 1.48, rLocal * 0.56, L.tailLen * 0.21, rLocal * 0.16, 2, 2.4, 0.86), matBelly);
        scute.position.set(0, -rLocal * 0.76, L.tailLen * 0.09);
        bone.add(scute);

        if (i === 0 || i === 2) {
            const bandProfile = [
                [rLocal * 0.96, -0.014 * S],
                [rLocal * 1.18, -0.014 * S],
                [rLocal * 1.22, 0],
                [rLocal * 1.18, 0.014 * S],
                [rLocal * 0.96, 0.014 * S],
                [rLocal * 0.96, -0.014 * S]
            ];
            const band = makeMesh(`tail_ring_band_${i === 0 ? 1 : 2}`, makeLatheProfile(bandProfile, 14), matHardware);
            band.rotation.x = Math.PI * 0.5;
            band.position.set(0, 0, L.tailLen * 0.11);
            bone.add(band);
        }
    }

    // 3. Lateral Stabilizer Fins (Back-Mount Handedness: local -X = Left, local +X = Right)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? -1 : 1;
        const finPivot = markNamedPart(mountPivotAtLocal(`fin_${side}_pivot`, tailRig.bones[0], [sgn * (L.rTailBase * 0.78), -0.012 * S, L.tailLen * 0.10], {
            role: 'stabilizer_fin', kind: 'rigid_pivot', order: 'YXZ', axes: ['y', 'z'],
            limitsDeg: side === 'l' ? { y: [-15, 55], z: [-25, 35] } : { y: [-55, 15], z: [-35, 25] }
        }));

        const foldYaw = sgn * (0.28 + foldAmount * 0.62);
        const foldRoll = sgn * (-0.18 - foldAmount * 0.18);
        const finOffset = makeOffsetGroup(finPivot, `fin_${side}_offset`, { rot: [0, foldYaw, foldRoll] });

        const finCollar = makeMesh(`fin_collar_${side}`, makeRoundedBox(0.044 * S, 0.036 * S, 0.068 * S, 0.010 * S, 2, 2.4), matHardware);
        finCollar.position.set(sgn * 0.006 * S, 0, 0.01 * S);
        finOffset.add(finCollar);

        const latShape = [
            [0, -0.016 * S],
            [sgn * L.latFinLen * 0.42, -0.034 * S],
            [sgn * L.latFinLen * 0.92, -0.022 * S],
            [sgn * L.latFinLen, 0.018 * S],
            [sgn * L.latFinLen * 0.62, L.latFinChord * 0.82],
            [sgn * L.latFinLen * 0.18, L.latFinChord * 0.96],
            [0, L.latFinChord * 0.56]
        ];
        const finBlade = makeMesh(`fin_blade_${side}`, makeBeveledExtrude(latShape, 0.012 * S, 0.004 * S, { axis: 'y', bevelSegments: 2, cornerRadius: 0.010 * S }), matFin);
        finBlade.position.set(0, 0, 0);
        finOffset.add(finBlade);

        const ray1 = makeMesh(`fin_ray_1_${side}`, makeTaperedTube([
            [0, 0, 0],
            [sgn * L.latFinLen * 0.52, 0.004 * S, 0.012 * S],
            [sgn * L.latFinLen * 0.96, 0, 0.018 * S]
        ], [0.009 * S, 0.004 * S], 8, 6), matScales);
        const ray2 = makeMesh(`fin_ray_2_${side}`, makeTaperedTube([
            [0, 0, 0.022 * S],
            [sgn * L.latFinLen * 0.38, 0.002 * S, L.latFinChord * 0.48],
            [sgn * L.latFinLen * 0.68, 0, L.latFinChord * 0.78]
        ], [0.007 * S, 0.003 * S], 8, 6), matScales);
        finOffset.add(ray1, ray2);
    }

    // 4. Optional Dorsal Crest Spines, Scalloped Webbing & Bioluminescent Pearls (Structure Knob)
    if (hasDorsalSpines) {
        const spineHeights = [0.11 * S, 0.135 * S, 0.105 * S, 0.08 * S];
        for (let i = 0; i < tailRig.bones.length; i++) {
            const bone = tailRig.bones[i];
            const rLocal = scuteRadii[i];
            const spH = spineHeights[i] * spanRatio;
            const tiltZ = (rand() - 0.5) * 0.06;

            const spine = makeMesh(`dorsal_spine_${i + 1}`, makeTaperedTube([
                [0, rLocal * 0.72, L.tailLen * 0.06],
                [0, rLocal * 0.72 + spH * 0.58, L.tailLen * 0.11],
                [0, rLocal * 0.72 + spH, L.tailLen * 0.18]
            ], [0.012 * S, 0.0035 * S], 8, 6), matScales);
            spine.rotation.z = tiltZ;
            bone.add(spine);

            if (i < 3) {
                const webPts = [
                    [L.tailLen * 0.06, rLocal * 0.68],
                    [L.tailLen * 0.16, rLocal * 0.68 + spH * 0.86],
                    [L.tailLen * 0.22, rLocal * 0.68 + spH * 0.54],
                    [L.tailLen * 0.25, rLocal * 0.62]
                ];
                const web = makeMesh(`dorsal_web_${i + 1}`, makeBeveledExtrude(webPts, 0.008 * S, 0.002 * S, { axis: 'x', bevelSegments: 2 }), matFin);
                bone.add(web);
            }

            if (i === 1 || i === 3) {
                const orb = makeMesh(`dorsal_orb_${i === 1 ? 1 : 2}`, new THREE.SphereGeometry(0.013 * S, 8, 6), matCore, false);
                orb.position.set(0, rLocal * 0.92, L.tailLen * 0.06);
                bone.add(orb);
            }
        }
    }

    // 5. Sweeping Lunate Caudal Tail Fin at Tail Tip
    const caudalPivot = markNamedPart(mountPivotAtLocal('caudal_fin_pivot', tailRig.tipBone, tailRig.tipLocalPos, {
        role: 'caudal_fin', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-45, 45], z: [-18, 18] }
    }));

    const caudalHub = makeMesh('caudal_peduncle_hub', makeSmoothBlob(L.rTailTip * 1.35, { scaleX: 0.72, scaleY: 1.25, scaleZ: 1.45, amp: 0.04 }), matScales);
    caudalHub.position.set(0, 0, 0.01 * S);
    caudalPivot.add(caudalHub);

    const lobeFoldRad = foldAmount * 0.42;

    // Upper Caudal Lobe (slightly longer for dramatic aquatic asymmetry)
    const upperOffset = makeOffsetGroup(caudalPivot, 'caudal_upper_offset', { rot: [lobeFoldRad, 0, 0] });
    const upperShape = [
        [-0.01 * S, 0.005 * S],
        [L.caudalLen * 0.36, L.caudalH * 0.68],
        [L.caudalLen * 0.88, L.caudalH * 1.12],
        [L.caudalLen * 1.04, L.caudalH * 1.02],
        [L.caudalLen * 0.68, L.caudalH * 0.46],
        [L.caudalLen * 0.34, L.caudalH * 0.14],
        [0.01 * S, -0.005 * S]
    ];
    const upperBlade = makeMesh('caudal_upper_blade', makeBeveledExtrude(upperShape, 0.012 * S, 0.004 * S, { axis: 'x', bevelSegments: 2, cornerRadius: 0.012 * S }), matFin);
    const upperSpar1 = makeMesh('caudal_upper_spar_1', makeTaperedTube([
        [0, 0.01 * S, 0],
        [0, L.caudalH * 0.62, L.caudalLen * 0.42],
        [0, L.caudalH * 1.04, L.caudalLen * 0.94]
    ], [0.012 * S, 0.004 * S], 10, 6), matScales);
    const upperSpar2 = makeMesh('caudal_upper_spar_2', makeTaperedTube([
        [0, 0.005 * S, 0.01 * S],
        [0, L.caudalH * 0.36, L.caudalLen * 0.38],
        [0, L.caudalH * 0.52, L.caudalLen * 0.66]
    ], [0.009 * S, 0.0035 * S], 8, 6), matScales);
    const upperGlow = makeMesh('caudal_upper_glow_pip', new THREE.SphereGeometry(0.015 * S, 8, 6), matCore, false);
    upperGlow.position.set(0, L.caudalH * 0.88, L.caudalLen * 0.78);
    upperOffset.add(upperBlade, upperSpar1, upperSpar2, upperGlow);

    // Lower Caudal Lobe
    const lowerOffset = makeOffsetGroup(caudalPivot, 'caudal_lower_offset', { rot: [-lobeFoldRad, 0, 0] });
    const lowerShape = [
        [-0.01 * S, -0.005 * S],
        [L.caudalLen * 0.32, -L.caudalH * 0.56],
        [L.caudalLen * 0.76, -L.caudalH * 0.92],
        [L.caudalLen * 0.88, -L.caudalH * 0.82],
        [L.caudalLen * 0.56, -L.caudalH * 0.38],
        [L.caudalLen * 0.28, -L.caudalH * 0.12],
        [0.01 * S, 0.005 * S]
    ];
    const lowerBlade = makeMesh('caudal_lower_blade', makeBeveledExtrude(lowerShape, 0.012 * S, 0.004 * S, { axis: 'x', bevelSegments: 2, cornerRadius: 0.012 * S }), matFin);
    const lowerSpar1 = makeMesh('caudal_lower_spar_1', makeTaperedTube([
        [0, -0.01 * S, 0],
        [0, -L.caudalH * 0.50, L.caudalLen * 0.36],
        [0, -L.caudalH * 0.84, L.caudalLen * 0.80]
    ], [0.011 * S, 0.004 * S], 10, 6), matScales);
    const lowerSpar2 = makeMesh('caudal_lower_spar_2', makeTaperedTube([
        [0, -0.005 * S, 0.01 * S],
        [0, -L.caudalH * 0.28, L.caudalLen * 0.32],
        [0, -L.caudalH * 0.42, L.caudalLen * 0.54]
    ], [0.008 * S, 0.003 * S], 8, 6), matScales);
    lowerOffset.add(lowerBlade, lowerSpar1, lowerSpar2);

    // Center Caudal Fork Webbing
    const centerShape = [
        [0, -L.caudalH * 0.14],
        [L.caudalLen * 0.36, -L.caudalH * 0.18],
        [L.caudalLen * 0.24, 0],
        [L.caudalLen * 0.40, L.caudalH * 0.20],
        [0, L.caudalH * 0.16]
    ];
    const centerFin = makeMesh('caudal_center_fin', makeBeveledExtrude(centerShape, 0.010 * S, 0.003 * S, { axis: 'x', bevelSegments: 2 }), matFin);
    caudalPivot.add(centerFin);

    // Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'cape_gear' });

    addCollider({
        name: 'col_tail_hub', type: 'box', parentNode: hubPivot,
        center: [0, 0, 0], halfExtents: [L.hubW * 0.58, L.hubH * 0.58, 0.055 * S], layer: 'equipment'
    });
    addCollider({
        name: 'col_tail_mid', type: 'capsule', parentNode: tailRig.bones[1],
        center: [0, 0, L.tailLen * 0.14], radius: L.rTailMid * 1.4, height: L.tailLen * 0.48, axis: 'z', layer: 'equipment'
    });
    addCollider({
        name: 'col_caudal_fin', type: 'box', parentNode: caudalPivot,
        center: [0, L.caudalH * 0.06, L.caudalLen * 0.48], halfExtents: [0.06 * S, L.caudalH * 0.92, L.caudalLen * 0.52], layer: 'equipment'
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
            tailLength: Number(L.tailLen.toFixed(4)),
            finSpan: Number((L.caudalH * 2).toFixed(4))
        }
    });
}