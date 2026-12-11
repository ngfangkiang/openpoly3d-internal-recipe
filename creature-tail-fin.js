// Asset: creature_tail_fin | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: #5 wearable_accessory | Rig: aquatic_flyer | Pivot: attach-point (locked)
// Features: 4-bone skinned tail, crescent caudal fin + rays, flank fins, bioluminescent pearl core

export const meta = {
    id: 'creature_tail_fin',
    name: 'Abyssal Creature Tail Fin',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'aquatic_flyer',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'articulated_tail_fin'],
    sceneTags: ['tail_fin', 'creature', 'aquatic', 'wearable', 'back_mount', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_reef', options: ['abyssal_reef', 'crimson_leviathan', 'glacial_siren'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.2, step: 0.05 },
        tailLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.1 },
        foldAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        finRayCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 5, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Abyssal Reef Glide', values: { colorway: 'abyssal_reef', fitClearance: 1.0, tailLength: 1.0, foldAmount: 0.0, finRayCount: 4, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Tucked Juvenile', values: { colorway: 'abyssal_reef', fitClearance: 0.9, tailLength: 0.8, foldAmount: 0.8, finRayCount: 2, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Leviathan', values: { colorway: 'crimson_leviathan', fitClearance: 1.15, tailLength: 1.3, foldAmount: 0.0, finRayCount: 5, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Bioluminescent Siren', values: { colorway: 'glacial_siren', fitClearance: 1.0, tailLength: 1.1, foldAmount: 0.2, finRayCount: 4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Swept Coral Crest', values: { colorway: 'crimson_leviathan', fitClearance: 1.05, tailLength: 1.2, foldAmount: 0.4, finRayCount: 3, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['abyssal_coral_crown', 'reef_guardian_trident', 'tidecaller_shell_pack', 'siren_dorsal_wings'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, rand, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, registerJoint,
        makeRoundedBox, makeBeveledExtrude, makeTaperedTube, makeLatheProfile, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, makeSkinnedTube,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_reef', 'crimson_leviathan', 'glacial_siren'], 'abyssal_reef');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.2, 1.0);
    const tailLength = clamp(options.tailLength, 0.8, 1.3, 1.0);
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
    const finRayCount = clampInt(options.finRayCount, 2, 5, 4);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, tailLength, foldAmount, finRayCount, nightMode, scale: S });

    const PALETTES = {
        abyssal_reef: { scales: '#1D7B8A', fin: '#48C9B0', bone: '#E8DEC8', metal: '#D4A24C', leather: '#5A3A22', core: '#00E5FF' },
        crimson_leviathan: { scales: '#8E2938', fin: '#E05A47', bone: '#F2E5CF', metal: '#C9963B', leather: '#472B24', core: '#FF9E2C' },
        glacial_siren: { scales: '#2F6FD6', fin: '#7AC7F5', bone: '#EEF5FB', metal: '#B8C4D0', leather: '#3B4859', core: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_reef;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('cape_gear', {
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: roleProfile.recommendedPauldronsTier
    });

    const L = strictLayout({
        S,
        hubZ: Math.max(0.052 * S, (clr.backClearZ || 0.05) * S),
        hubW: 0.21 * S * fitClearance,
        hubH: 0.19 * S,
        hubD: 0.068 * S,
        tailLen: 0.72 * S * tailLength,
        rTailBase: 0.072 * S,
        rTailMid: 0.048 * S,
        rTailTip: 0.022 * S,
        caudalUpperH: 0.34 * S * (0.9 + 0.15 * tailLength),
        caudalLowerH: 0.26 * S * (0.9 + 0.15 * tailLength),
        caudalDepth: 0.30 * S * (0.9 + 0.15 * tailLength),
        sideFinSpan: 0.20 * S,
        sideFinChord: 0.16 * S,
        rCore: 0.036 * S,
        rRivet: 0.011 * S
    });

    const matScales = makeMat('mat_tail_scales', 'organic_skin', {
        color: pal.scales, roughness: 0.44, metalness: 0.06, microKind: 'scales'
    });
    const matFin = makeMat('mat_fin_webbing', 'cloth_accent', {
        color: pal.fin, roughness: 0.56, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matBone = makeMat('mat_fin_bone', 'secondary_trim', {
        color: pal.bone, roughness: 0.78, metalness: 0.02, microKind: 'horn_bone'
    });
    const matMetal = makeMat('mat_harness_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLeather = makeMat('mat_harness_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.03, microKind: 'leather'
    });
    const matCore = makeMat('mat_biolum_core', 'emissive_core', {
        color: pal.core, roughness: 0.12, metalness: 0.12,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_tail_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#18242E';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = pal.core;
        ctx.lineWidth = w * 0.04;
        for (let i = -1; i <= 1; i++) {
            ctx.beginPath();
            ctx.arc(cx, cy + i * w * 0.12, r * 0.42, Math.PI * 0.18, Math.PI * 0.82);
            ctx.stroke();
        }
        ctx.fillStyle = pal.bone;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.55);
        ctx.lineTo(cx + r * 0.18, cy - r * 0.18);
        ctx.lineTo(cx, cy - r * 0.02);
        ctx.lineTo(cx - r * 0.18, cy - r * 0.18);
        ctx.closePath();
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.34, metalness: 0.22,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.08,
        nightEmissive: pal.core, nightEmissiveIntensity: 0.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_reef;
        if (matByName.mat_tail_scales) matByName.mat_tail_scales.color.set(p.scales);
        if (matByName.mat_fin_webbing) matByName.mat_fin_webbing.color.set(p.fin);
        if (matByName.mat_fin_bone) matByName.mat_fin_bone.color.set(p.bone);
        if (matByName.mat_harness_metal) matByName.mat_harness_metal.color.set(p.metal);
        if (matByName.mat_harness_leather) matByName.mat_harness_leather.color.set(p.leather);
        if (matByName.mat_biolum_core) {
            matByName.mat_biolum_core.color.set(p.core);
            setDayEmissive(matByName.mat_biolum_core, p.core, 0.25);
            setNightEmissive(matByName.mat_biolum_core, p.core, 1.45);
        }
    });

    const harnessHub = markNamedPart(mountPivotAtLocal('harness_hub_pivot', animGroup, [0, 0, L.hubZ], {
        role: 'tail_harness_hub', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-6, 12] }
    }));

    const mountPad = markNamedPart(makeMesh(
        'harness_mount_pad',
        makeRoundedBox(L.hubW * 0.88, L.hubH * 0.90, 0.032 * S, 0.010 * S, 2, 2.4),
        matLeather
    ));
    mountPad.position.set(0, 0, -L.hubZ + 0.016 * S);
    harnessHub.add(mountPad);

    const hubPlate = markNamedPart(makeMesh(
        'harness_crest_plate',
        makeRoundedBox(L.hubW, L.hubH, L.hubD, 0.022 * S, 2, 2.5, 0.92),
        matMetal
    ));
    harnessHub.add(hubPlate);

    const hubCrownCap = makeMesh(
        'harness_crown_cap',
        makeRoundedBox(L.hubW * 0.62, 0.052 * S, L.hubD * 0.78, 0.014 * S, 2, 2.5),
        matScales
    );
    hubCrownCap.position.set(0, L.hubH * 0.50, 0.008 * S);
    harnessHub.add(hubCrownCap);

    const hubBezel = makeMesh(
        'harness_emblem_bezel',
        makeLatheProfile([
            [0, 0], [0.052 * S, 0], [0.056 * S, 0.012 * S], [0.044 * S, 0.022 * S], [0, 0.022 * S]
        ], 16),
        matMetal
    );
    hubBezel.rotation.x = -Math.PI * 0.5;
    hubBezel.position.set(0, L.hubH * 0.54, 0.012 * S);
    harnessHub.add(hubBezel);

    mountSurfaceDecal('harness_crest_decal', hubPlate, matCrestDecal, [0.088 * S, 0.088 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0]
    });

    for (const [idx, sx] of [-1, 1].entries()) {
        for (const [jdx, sy] of [-1, 1].entries()) {
            const rivet = makeMesh(
                `harness_rivet_${idx}_${jdx}`,
                makeLatheProfile([[0, 0], [L.rRivet, 0], [L.rRivet * 0.85, 0.010 * S], [0, 0.013 * S]], 8),
                matMetal
            );
            rivet.rotation.x = Math.PI * 0.5;
            rivet.position.set(sx * L.hubW * 0.36, sy * L.hubH * 0.32, L.hubD * 0.44);
            harnessHub.add(rivet);
        }

        const cinchTab = makeMesh(
            `harness_cinch_tab_${sx < 0 ? 'l' : 'r'}`,
            makeTaperedTube([
                [sx * L.hubW * 0.44, 0, -0.005 * S],
                [sx * (L.hubW * 0.58), -0.01 * S, -L.hubZ * 0.62],
                [sx * (L.hubW * 0.64), -0.02 * S, -L.hubZ * 0.96]
            ], [0.022 * S, 0.019 * S, 0.016 * S], 10, 8, { profile: 'strap', aspect: 0.45 }),
            matLeather
        );
        const cinchBuckle = makeMesh(
            `harness_buckle_${sx < 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.026 * S, 0.044 * S, 0.020 * S, 0.006 * S, 2, 2.4),
            matMetal
        );
        cinchBuckle.position.set(sx * L.hubW * 0.52, -0.006 * S, -L.hubZ * 0.42);
        harnessHub.add(cinchTab, cinchBuckle);
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', harnessHub, [0, 0.028 * S, L.hubD * 0.52], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGem = makeMesh('harness_core_pearl', makeFaceted(new THREE.OctahedronGeometry(L.rCore, 1)), matCore, false);
    corePivot.add(coreGem);

    const charmCord = makeMesh(
        'asymmetric_tide_cord',
        makeTaperedTube([
            [L.hubW * 0.38, -L.hubH * 0.24, 0.018 * S],
            [L.hubW * 0.46, -L.hubH * 0.56, 0.036 * S],
            [L.hubW * 0.41, -L.hubH * 0.86, 0.042 * S]
        ], [0.007 * S, 0.006 * S, 0.005 * S], 10, 6),
        matLeather
    );
    const tideBell = makeMesh(
        'asymmetric_tide_bell',
        makeLatheProfile([
            [0, -0.024 * S], [0.022 * S, -0.022 * S], [0.026 * S, -0.004 * S],
            [0.018 * S, 0.018 * S], [0.008 * S, 0.026 * S], [0, 0.028 * S]
        ], 12),
        matMetal
    );
    tideBell.position.set(L.hubW * 0.41, -L.hubH * 0.96, 0.042 * S);
    tideBell.rotation.z = (rand() - 0.5) * 0.14;
    const tideBead = makeMesh(
        'asymmetric_tide_bead',
        makeLatheProfile([[0, -0.012 * S], [0.013 * S, 0], [0, 0.012 * S]], 10),
        matCore,
        false
    );
    tideBead.position.set(L.hubW * 0.45, -L.hubH * 0.62, 0.038 * S);
    harnessHub.add(charmCord, tideBell, tideBead);

    const tailCollar = makeMesh(
        'tail_root_collar',
        makeLatheProfile([
            [0, 0], [L.rTailBase * 1.18, 0], [L.rTailBase * 1.24, 0.025 * S],
            [L.rTailBase * 1.06, 0.062 * S], [0, 0.062 * S]
        ], 16),
        matScales
    );
    tailCollar.rotation.x = Math.PI * 0.5;
    tailCollar.position.set(0, -0.018 * S, L.hubD * 0.25);
    harnessHub.add(tailCollar);

    const tailPivot = markNamedPart(mountPivotAtLocal('tail_pivot', harnessHub, [0, -0.018 * S, L.hubD * 0.36], {
        role: 'tail_root', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-8, 34], y: [-36, 36], z: [-22, 22] }
    }));

    const curlDrop = foldAmount * 0.14 * S;
    const tailPts = [
        [0, 0, -0.018 * S],
        [0, -0.038 * S - curlDrop * 0.2, L.tailLen * 0.25],
        [0, -0.056 * S - curlDrop * 0.5, L.tailLen * 0.54],
        [0, -0.026 * S - curlDrop * 0.8, L.tailLen * 0.80],
        [0, 0.022 * S - curlDrop, L.tailLen]
    ];
    const tailRadii = [
        L.rTailBase,
        L.rTailBase * 0.84,
        L.rTailMid,
        L.rTailMid * 0.68,
        L.rTailTip
    ];

    const tailRig = makeSkinnedTube('creature_tail_body', tailPts, tailRadii, matScales, {
        boneCount: 4, bonePrefix: 'tail', parent: tailPivot, pinRoot: true,
        tubularSeg: 24, radialSeg: 14, profile: 'round', normalHint: [0, 1, 0]
    });
    markNamedPart(tailRig.mesh);

    for (let i = 0; i < tailRig.bones.length; i++) {
        const b = tailRig.bones[i];
        registerJoint(b, {
            role: 'tail_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-12, 22], y: [-34, 34], z: [-18, 18] }
        });
    }

    const dorsalFinShape = [
        [-0.085 * S, -0.010 * S],
        [-0.055 * S, 0.088 * S],
        [0.015 * S, 0.118 * S],
        [0.085 * S, 0.072 * S],
        [0.095 * S, -0.008 * S]
    ];
    const dorsalCrestWeb = makeMesh(
        'tail_dorsal_fin_web',
        makeBeveledExtrude(dorsalFinShape, 0.014 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }),
        matFin
    );
    dorsalCrestWeb.position.set(0, L.rTailMid * 0.82, L.tailLen * 0.10);
    tailRig.bones[1].add(dorsalCrestWeb);

    const dorsalSpineCount = Math.min(finRayCount, 4);
    for (let i = 0; i < dorsalSpineCount; i++) {
        const u = i / Math.max(1, dorsalSpineCount - 1);
        const zOff = (0.02 + u * 0.16) * S;
        const hSpine = (0.085 + Math.sin(u * Math.PI) * 0.042) * S;
        const spine = makeMesh(
            `tail_dorsal_spine_${i + 1}`,
            makeTaperedTube([[0, 0, 0], [0, hSpine, 0.036 * S]], [0.011 * S, 0.003 * S], 8, 6),
            matBone
        );
        spine.position.set(0, L.rTailMid * 0.72, zOff);
        tailRig.bones[1].add(spine);
    }

    for (let seg = 0; seg < 3; seg++) {
        const b = tailRig.bones[seg];
        const rSeg = seg === 0 ? L.rTailBase : (seg === 1 ? L.rTailMid : L.rTailMid * 0.72);
        const scalePlate = makeMesh(
            `tail_armor_scale_${seg + 1}`,
            makeRoundedBox(rSeg * 1.42, rSeg * 0.42, 0.085 * S, 0.010 * S, 2, 2.4, 0.82),
            matScales
        );
        scalePlate.position.set(0, rSeg * 0.78, 0.065 * S);
        scalePlate.rotation.x = -0.18;

        const ventralScute = makeMesh(
            `tail_ventral_scute_${seg + 1}`,
            makeRoundedBox(rSeg * 1.18, rSeg * 0.28, 0.075 * S, 0.008 * S, 2, 2.4),
            matBone
        );
        ventralScute.position.set(0, -rSeg * 0.80, 0.068 * S);

        const glowNode = makeMesh(
            `tail_biolum_node_${seg + 1}`,
            makeLatheProfile([[0, -0.008 * S], [0.013 * S, 0], [0, 0.008 * S]], 10),
            matCore,
            false
        );
        glowNode.position.set(0, rSeg * 0.96, 0.070 * S);
        b.add(scalePlate, ventralScute, glowNode);
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? -1 : 1;
        const finPivot = markNamedPart(mountPivotAtLocal(`fin_${side}_pivot`, harnessHub, [
            sgn * (L.hubW * 0.42), -0.024 * S, L.hubD * 0.34
        ], {
            role: 'flank_stabilizer_fin', kind: 'rigid_pivot', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: side === 'l'
                ? { y: [-45, 25], z: [-30, 40] }
                : { y: [-25, 45], z: [-40, 30] }
        }));

        const foldYaw = sgn * (0.22 + foldAmount * 0.52);
        const foldRoll = sgn * (-0.12 - foldAmount * 0.28);
        const finOffset = makeOffsetGroup(finPivot, `fin_${side}_offset`, { rot: [0, foldYaw, foldRoll] });

        const knuckle = makeMesh(
            `fin_knuckle_${side}`,
            makeRoundedBox(0.042 * S, 0.038 * S, 0.042 * S, 0.012 * S, 2, 2.4),
            matMetal
        );
        finOffset.add(knuckle);

        const rawSidePts = [
            [0, -0.015 * S],
            [sgn * L.sideFinSpan * 0.55, 0.025 * S],
            [sgn * L.sideFinSpan, L.sideFinChord * 0.72],
            [sgn * L.sideFinSpan * 0.62, L.sideFinChord * 0.96],
            [sgn * L.sideFinSpan * 0.14, L.sideFinChord * 0.65]
        ];
        const sidePts = sgn < 0 ? rawSidePts.slice().reverse() : rawSidePts;
        const sideWeb = makeMesh(
            `fin_web_${side}`,
            makeBeveledExtrude(sidePts, 0.012 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 2 }),
            matFin
        );
        sideWeb.position.set(0, -0.006 * S, 0);

        const sideSpar = makeMesh(
            `fin_leading_spar_${side}`,
            makeTaperedTube([
                [0, 0, -0.008 * S],
                [sgn * L.sideFinSpan * 0.56, 0.004 * S, 0.032 * S],
                [sgn * (L.sideFinSpan * 1.04), 0.002 * S, L.sideFinChord * 0.76]
            ], [0.014 * S, 0.010 * S, 0.004 * S], 10, 8),
            matBone
        );
        const sideSubRay = makeMesh(
            `fin_secondary_ray_${side}`,
            makeTaperedTube([
                [sgn * 0.012 * S, 0, 0.014 * S],
                [sgn * L.sideFinSpan * 0.62, 0.002 * S, L.sideFinChord * 0.92]
            ], [0.009 * S, 0.003 * S], 8, 6),
            matBone
        );
        finOffset.add(sideWeb, sideSpar, sideSubRay);
    }

    const caudalPivot = markNamedPart(mountPivotAtLocal('caudal_fin_pivot', tailRig.tipBone, tailRig.tipLocalPos, {
        role: 'caudal_fin', kind: 'rigid_pivot', order: 'XYZ', axes: ['y', 'z'],
        limitsDeg: { y: [-38, 38], z: [-22, 22] }
    }));
    const caudalOffset = makeOffsetGroup(caudalPivot, 'caudal_fin_offset', {
        rot: [foldAmount * 0.25, foldAmount * 0.22, 0]
    });

    const keelHub = markNamedPart(makeMesh(
        'caudal_keel_hub',
        makeRoundedBox(0.056 * S, 0.088 * S, 0.095 * S, 0.020 * S, 2, 2.5),
        matScales
    ));
    keelHub.position.set(0, 0, 0.024 * S);
    caudalOffset.add(keelHub);

    const keelGem = makeMesh(
        'caudal_keel_gem',
        makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)),
        matCore,
        false
    );
    keelGem.position.set(0, 0, 0.068 * S);
    caudalOffset.add(keelGem);

    const upperLobePts = [
        [0.010 * S, 0.006 * S],
        [0.085 * S, L.caudalUpperH * 0.48],
        [L.caudalDepth * 0.86, L.caudalUpperH * 0.96],
        [L.caudalDepth * 1.04, L.caudalUpperH * 1.02],
        [L.caudalDepth * 0.72, L.caudalUpperH * 0.56],
        [L.caudalDepth * 0.44, L.caudalUpperH * 0.14],
        [0.045 * S, 0.004 * S]
    ];
    const upperLobe = markNamedPart(makeMesh(
        'caudal_lobe_upper',
        makeBeveledExtrude(upperLobePts, 0.018 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }),
        matFin
    ));
    caudalOffset.add(upperLobe);

    const lowerLobePts = [
        [0.010 * S, -0.006 * S],
        [0.045 * S, -0.004 * S],
        [L.caudalDepth * 0.42, -L.caudalLowerH * 0.14],
        [L.caudalDepth * 0.68, -L.caudalLowerH * 0.54],
        [L.caudalDepth * 0.96, -L.caudalLowerH * 1.00],
        [L.caudalDepth * 0.78, -L.caudalLowerH * 0.94],
        [0.078 * S, -L.caudalLowerH * 0.46]
    ];
    const lowerLobe = markNamedPart(makeMesh(
        'caudal_lobe_lower',
        makeBeveledExtrude(lowerLobePts, 0.018 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }),
        matFin
    ));
    caudalOffset.add(lowerLobe);

    const centralBridge = makeMesh(
        'caudal_notch_bridge',
        makeBeveledExtrude([
            [0.025 * S, -0.048 * S],
            [L.caudalDepth * 0.46, -0.056 * S],
            [L.caudalDepth * 0.54, 0],
            [L.caudalDepth * 0.46, 0.056 * S],
            [0.025 * S, 0.048 * S]
        ], 0.014 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }),
        matFin
    );
    caudalOffset.add(centralBridge);

    for (let i = 0; i < finRayCount; i++) {
        const u = i / Math.max(1, finRayCount - 1);
        const yUp = (0.28 + u * 0.76) * L.caudalUpperH;
        const zUp = (0.48 + u * 0.58) * L.caudalDepth;
        const rayUp = makeMesh(
            `caudal_ray_upper_${i + 1}`,
            makeTaperedTube([
                [0, 0.012 * S, 0.018 * S],
                [0, yUp * 0.52, zUp * 0.48],
                [0, yUp, zUp]
            ], [0.013 * S, 0.008 * S, 0.0035 * S], 10, 6),
            matBone
        );
        caudalOffset.add(rayUp);

        const yLo = -(0.28 + u * 0.74) * L.caudalLowerH;
        const zLo = (0.46 + u * 0.52) * L.caudalDepth;
        const rayLo = makeMesh(
            `caudal_ray_lower_${i + 1}`,
            makeTaperedTube([
                [0, -0.012 * S, 0.018 * S],
                [0, yLo * 0.52, zLo * 0.46],
                [0, yLo, zLo]
            ], [0.012 * S, 0.0075 * S, 0.0035 * S], 10, 6),
            matBone
        );
        caudalOffset.add(rayLo);
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'cape_gear' });

    addCollider({
        name: 'col_tail_hub', type: 'box', parentNode: harnessHub,
        center: [0, 0, 0], halfExtents: [L.hubW * 0.55, L.hubH * 0.55, L.hubD * 0.65], layer: 'equipment'
    });
    addCollider({
        name: 'col_tail_shaft', type: 'capsule', parentNode: tailRig.bones[1],
        center: [0, 0, L.tailLen * 0.16], radius: L.rTailMid * 1.45, height: L.tailLen * 0.48, axis: 'z', layer: 'equipment'
    });
    addCollider({
        name: 'col_caudal_fin', type: 'box', parentNode: caudalPivot,
        center: [0, 0.02 * S, L.caudalDepth * 0.52],
        halfExtents: [0.055 * S, (L.caudalUpperH + L.caudalLowerH) * 0.46, L.caudalDepth * 0.52], layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {
            tailLength: Number(L.tailLen.toFixed(4)),
            caudalSpan: Number((L.caudalUpperH + L.caudalLowerH).toFixed(4)),
            hubClearZ: Number(L.hubZ.toFixed(4)),
            foldedWidth: Number((L.hubW + L.sideFinSpan * 1.4).toFixed(4))
        }
    });
}