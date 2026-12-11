// Asset: creature_wing_frame | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Articulated skeletal creature wing frame with sculpted dorsal hub, twin-bone truss spars, thumb claws, and optional skinned membrane.
export const meta = {
    id: 'creature_wing_frame',
    name: 'Creature Wing Frame',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'aquatic_flyer',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.9, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'foldable_wings'],
    sceneTags: ['wings', 'creature', 'wyvern', 'bone_frame', 'wearable', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ancient_bone', options: ['ancient_bone', 'obsidian_drake', 'verdant_chitin'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        spanRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.1 },
        foldAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasMembrane: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ancient Bone Frame', values: { colorway: 'ancient_bone', pauldronsTier: 2, spanRatio: 1.0, foldAmount: 0.0, hasMembrane: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Folded Compact Frame', values: { colorway: 'ancient_bone', pauldronsTier: 1, spanRatio: 0.8, foldAmount: 0.8, hasMembrane: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Obsidian Drake', values: { colorway: 'obsidian_drake', pauldronsTier: 3, spanRatio: 1.3, foldAmount: 0.0, hasMembrane: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Chitin Glow', values: { colorway: 'verdant_chitin', pauldronsTier: 2, spanRatio: 1.1, foldAmount: 0.2, hasMembrane: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Membrane Glider', values: { colorway: 'obsidian_drake', pauldronsTier: 1, spanRatio: 1.2, foldAmount: 0.4, hasMembrane: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['wyvern_horn_helm', 'drake_scale_pauldron', 'bone_talon_gauntlets', 'dragon_breath_vfx'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeFaceted,
        inferEquipmentRoleProfile, evalWearableClearance, makeBackMountWingChain, makeSkinnedWingMembrane,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ancient_bone', 'obsidian_drake', 'verdant_chitin'], 'ancient_bone');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const spanRatio = clamp(options.spanRatio, 0.8, 1.3, 1.0);
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
    const hasMembrane = options.hasMembrane !== undefined ? Boolean(options.hasMembrane) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, pauldronsTier, spanRatio, foldAmount, hasMembrane, nightMode, scale: S });

    const PALETTES = {
        ancient_bone: { frame: '#E6DBC6', hardware: '#6E5A44', leather: '#5A3A22', membrane: '#7A3E36', core: '#FF9E2C' },
        obsidian_drake: { frame: '#3A414A', hardware: '#C49446', leather: '#2E2624', membrane: '#6E2B38', core: '#FF3B6B' },
        verdant_chitin: { frame: '#3B6E52', hardware: '#B8C4D0', leather: '#46382A', membrane: '#284C5A', core: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.ancient_bone;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('wings', { pauldronsTier, buildWidth: roleProfile.hostBuildWidth, fitClearance: 1.0 });

    const L = strictLayout({
        S,
        hubZ: Math.max(0.058 * S, clr.hubClearZ * S),
        hubY: clr.pauldronClearY * S,
        scapulaHalfW: clr.scapulaHalfW * S,
        humerusLen: 0.36 * S * spanRatio,
        radiusLen: 0.42 * S * spanRatio,
        manusLen: 0.44 * S * spanRatio,
        rHumerus: 0.028 * S,
        rRadius: 0.022 * S,
        rManus: 0.016 * S,
        rRib: 0.012 * S,
        rRivet: 0.011 * S
    });

    const matFrame = makeMat('mat_wing_frame', 'organic_skin', {
        color: pal.frame, roughness: 0.56, metalness: 0.05, microKind: 'horn_bone'
    });
    const matHardware = makeMat('mat_wing_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLeather = makeMat('mat_wing_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.78, metalness: 0.03, microKind: 'leather'
    });
    const matMembrane = makeMat('mat_wing_membrane', 'cloth_accent', {
        color: pal.membrane, roughness: 0.72, metalness: 0.04, microKind: 'hide_wrinkle'
    });
    const matCore = makeMat('mat_wing_core', 'emissive_core', {
        color: pal.core, roughness: 0.12, metalness: 0.12,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ancient_bone;
        if (matByName.mat_wing_frame) matByName.mat_wing_frame.color.set(p.frame);
        if (matByName.mat_wing_hardware) matByName.mat_wing_hardware.color.set(p.hardware);
        if (matByName.mat_wing_leather) matByName.mat_wing_leather.color.set(p.leather);
        if (matByName.mat_wing_membrane) matByName.mat_wing_membrane.color.set(p.membrane);
        if (matByName.mat_wing_core) {
            matByName.mat_wing_core.color.set(p.core);
            setDayEmissive(matByName.mat_wing_core, p.core, 0.22);
            setNightEmissive(matByName.mat_wing_core, p.core, 1.35);
        }
    });

    const hubBone = markNamedPart(makeBonePivot('harness_hub_pivot', animGroup, [0, L.hubY, L.hubZ], {
        role: 'wing_hub', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-10, 10] }
    }));

    const hubPlate = markNamedPart(makeMesh('harness_hub_plate', makeRoundedBox(0.22 * S, 0.26 * S, 0.056 * S, 0.018 * S, 2, 2.5, 1.08), matFrame));
    const hubMountPad = makeMesh('harness_mount_pad', makeRoundedBox(0.18 * S, 0.22 * S, 0.032 * S, 0.012 * S, 2, 2.4), matLeather);
    hubMountPad.position.set(0, 0, -0.038 * S);

    const hubBezel = makeMesh('harness_core_bezel', makeRecessedPanel(0.11 * S, 0.13 * S, 0.024 * S, 0.018 * S, 0.010 * S, 0.005 * S, { upAxis: '+z' }), matHardware);
    hubBezel.position.set(0, 0.005 * S, 0.038 * S);

    const spineTop = makeMesh('harness_spine_top', makeTaperedTube([[0, 0.08 * S, 0.008 * S], [0, 0.16 * S, 0.028 * S], [0, 0.21 * S, 0.012 * S]], [0.026 * S, 0.018 * S, 0.006 * S], 8, 6), matFrame);
    const spineMid = makeMesh('harness_spine_mid', makeRoundedBox(0.068 * S, 0.052 * S, 0.044 * S, 0.012 * S, 2, 2.4), matHardware);
    spineMid.position.set(0, -0.105 * S, 0.016 * S);
    const spineBot = makeMesh('harness_spine_bot', makeTaperedTube([[0, -0.11 * S, 0.010 * S], [0, -0.19 * S, 0.022 * S], [0, -0.24 * S, 0.004 * S]], [0.022 * S, 0.014 * S, 0.005 * S], 8, 6), matFrame);

    hubBone.add(hubPlate, hubMountPad, hubBezel, spineTop, spineMid, spineBot);

    const rivetCoords = [
        [-0.078 * S, 0.088 * S, 0.028 * S],
        [0.078 * S, 0.088 * S, 0.028 * S],
        [-0.068 * S, -0.088 * S, 0.028 * S],
        [0.068 * S, -0.088 * S, 0.028 * S]
    ];
    for (const [idx, pt] of rivetCoords.entries()) {
        const rv = makeMesh(`harness_rivet_${idx + 1}`, makeRoundedBox(L.rRivet * 2, L.rRivet * 2, L.rRivet * 1.4, L.rRivet * 0.5, 2, 2.4), matHardware);
        rv.position.set(pt[0], pt[1], pt[2]);
        hubBone.add(rv);
    }

    for (const [sIdx, sgn] of [-1, 1].entries()) {
        const tag = sIdx === 0 ? 'l' : 'r';
        const collar = makeMesh(`harness_scapula_collar_${tag}`, makeRoundedBox(0.072 * S, 0.092 * S, 0.068 * S, 0.016 * S, 2, 2.4), matHardware);
        collar.position.set(sgn * (L.scapulaHalfW * 0.62), 0.024 * S, 0.004 * S);
        const strap = makeMesh(`harness_strap_${tag}`, makeTaperedTube([
            [sgn * 0.075 * S, 0.095 * S, -0.028 * S],
            [sgn * 0.115 * S, 0.04 * S, -0.044 * S],
            [sgn * 0.075 * S, -0.095 * S, -0.028 * S]
        ], [0.014 * S, 0.015 * S, 0.014 * S], 8, 6, { profile: 'strap', aspect: 0.45 }), matLeather);
        hubBone.add(collar, strap);
    }

    const trophyHorn = makeMesh('harness_asym_trophy_horn', makeTaperedTube([
        [-0.082 * S, -0.055 * S, 0.024 * S],
        [-0.128 * S, -0.082 * S, 0.044 * S],
        [-0.148 * S, -0.118 * S, 0.032 * S]
    ], [0.014 * S, 0.010 * S, 0.004 * S], 8, 6), matFrame);
    const trophyRing = makeMesh('harness_asym_trophy_ring', makeRoundedBox(0.034 * S, 0.034 * S, 0.028 * S, 0.008 * S, 2, 2.4), matHardware);
    trophyRing.position.set(-0.095 * S, -0.062 * S, 0.030 * S);
    hubBone.add(trophyHorn, trophyRing);

    const corePivot = markNamedPart(makeBonePivot('core_pivot', hubBone, [0, 0.005 * S, 0.046 * S], {
        role: 'energy_core', kind: 'skinned_bone', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    corePivot.add(makeMesh('harness_core_gem', makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0)), matCore, false));

    for (const side of ['l', 'r']) {
        const chain = makeBackMountWingChain(side, hubBone, {
            space: 'back_mount', wingType: 'bat_dragon', scale: S, scapulaHalfW: L.scapulaHalfW,
            humerusLength: L.humerusLen, radiusLength: L.radiusLen, manusLength: L.manusLen, foldAmount
        });
        const sgn = chain.sgn;
        const hEnd = chain.humerusEndLocal;
        const rEnd = chain.radiusEndLocal;
        const mEnd = chain.manusEndLocal;

        const shCap = makeMesh(`wing_shoulder_cap_${side}`, makeRoundedBox(0.086 * S, 0.082 * S, 0.072 * S, 0.018 * S, 2, 2.5), matHardware);
        shCap.position.set(sgn * 0.024 * S, 0.018 * S, 0);
        const shCrest = makeMesh(`wing_shoulder_crest_${side}`, makeTaperedTube([
            [sgn * 0.02 * S, 0.03 * S, 0.01 * S],
            [sgn * 0.065 * S, 0.095 * S, 0.024 * S]
        ], [0.018 * S, 0.005 * S], 6, 6), matFrame);
        const humerus = makeMesh(`wing_humerus_${side}`, makeTaperedTube([
            [0, 0, 0],
            [hEnd[0] * 0.5, hEnd[1] * 0.5 + 0.018 * S, hEnd[2] * 0.5 + 0.008 * S],
            hEnd
        ], [L.rHumerus, L.rHumerus * 0.78, L.rHumerus * 0.86], 10, 8), matFrame);
        const humerusBrace = makeMesh(`wing_humerus_brace_${side}`, makeTaperedTube([
            [sgn * 0.015 * S, -0.028 * S, -0.004 * S],
            [hEnd[0] * 0.52, hEnd[1] * 0.52 - 0.032 * S, hEnd[2] * 0.52 - 0.006 * S],
            [hEnd[0] * 0.92, hEnd[1] * 0.92 - 0.012 * S, hEnd[2] * 0.92]
        ], [0.012 * S, 0.009 * S, 0.010 * S], 8, 6), matHardware);
        chain.shoulderHost.add(shCap, shCrest, humerus, humerusBrace);

        const elKnuckle = makeMesh(`wing_elbow_knuckle_${side}`, makeRoundedBox(0.068 * S, 0.068 * S, 0.060 * S, 0.016 * S, 2, 2.5), matHardware);
        const elSpur = makeMesh(`wing_elbow_spur_${side}`, makeTaperedTube([
            [0, -0.012 * S, -0.008 * S],
            [-sgn * 0.024 * S, -0.072 * S, -0.032 * S]
        ], [0.016 * S, 0.004 * S], 6, 6), matFrame);
        const radiusSpar = makeMesh(`wing_radius_${side}`, makeTaperedTube([
            [0, 0, 0],
            [rEnd[0] * 0.5, rEnd[1] * 0.5 + 0.020 * S, rEnd[2] * 0.5 + 0.006 * S],
            rEnd
        ], [L.rRadius, L.rRadius * 0.74, L.rRadius * 0.80], 10, 8), matFrame);
        const ulnaSpar = makeMesh(`wing_ulna_${side}`, makeTaperedTube([
            [0, -0.022 * S, -0.006 * S],
            [rEnd[0] * 0.5, rEnd[1] * 0.5 - 0.026 * S, rEnd[2] * 0.5 - 0.008 * S],
            [rEnd[0] * 0.95, rEnd[1] * 0.95 - 0.012 * S, rEnd[2] * 0.95]
        ], [0.013 * S, 0.009 * S, 0.010 * S], 8, 6), matFrame);
        const forearmBand = makeMesh(`wing_forearm_band_${side}`, makeRoundedBox(0.032 * S, 0.056 * S, 0.040 * S, 0.008 * S, 2, 2.4), matHardware);
        forearmBand.position.set(rEnd[0] * 0.5, rEnd[1] * 0.5 - 0.004 * S, rEnd[2] * 0.5);
        chain.elbowHost.add(elKnuckle, elSpur, radiusSpar, ulnaSpar, forearmBand);

        const wrKnuckle = makeMesh(`wing_wrist_knuckle_${side}`, makeRoundedBox(0.058 * S, 0.058 * S, 0.052 * S, 0.014 * S, 2, 2.5), matHardware);
        const manusSpar = makeMesh(`wing_manus_${side}`, makeTaperedTube([
            [0, 0, 0],
            [mEnd[0] * 0.52, mEnd[1] * 0.52 + 0.016 * S, mEnd[2] * 0.52],
            mEnd
        ], [L.rManus, L.rManus * 0.68, 0.005 * S], 10, 8), matFrame);
        const manusNode = makeMesh(`wing_manus_node_${side}`, makeRoundedBox(0.030 * S, 0.030 * S, 0.028 * S, 0.008 * S, 2, 2.4), matHardware);
        manusNode.position.set(mEnd[0] * 0.52, mEnd[1] * 0.52 + 0.014 * S, mEnd[2] * 0.52);
        chain.wristHost.add(wrKnuckle, manusSpar, manusNode);

        const clawPivot = markNamedPart(makeBonePivot(`wing_claw_${side}_pivot`, chain.wristHost, [sgn * 0.014 * S, 0.024 * S, 0.014 * S], {
            role: 'wing_claw', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-30, 45], y: [-20, 20] }
        }));
        const clawCollar = makeMesh(`wing_claw_collar_${side}`, makeRoundedBox(0.028 * S, 0.026 * S, 0.028 * S, 0.007 * S, 2, 2.4), matHardware);
        const thumbClaw = makeMesh(`wing_thumb_claw_${side}`, makeTaperedTube([
            [0, 0, 0],
            [sgn * 0.028 * S, 0.058 * S, 0.032 * S],
            [sgn * 0.012 * S, 0.095 * S, 0.054 * S]
        ], [0.014 * S, 0.010 * S, 0.003 * S], 8, 6), matFrame);
        clawPivot.add(clawCollar, thumbClaw);

        let fIdx = 0;
        for (const spar of chain.fingerSparsInWrist) {
            if (spar.isLeadingEdge) continue;
            fIdx++;
            const midPt = [
                (spar.start[0] + spar.end[0]) * 0.5,
                (spar.start[1] + spar.end[1]) * 0.5,
                (spar.start[2] + spar.end[2]) * 0.5 + 0.014 * S
            ];
            const rib = makeMesh(`wing_finger_rib_${fIdx}_${side}`, makeTaperedTube([spar.start, midPt, spar.end], [L.rRib, L.rRib * 0.72, 0.004 * S], 8, 6), matFrame);
            const jointBead = makeMesh(`wing_finger_joint_${fIdx}_${side}`, makeRoundedBox(0.024 * S, 0.024 * S, 0.022 * S, 0.006 * S, 2, 2.4), matHardware);
            jointBead.position.set(midPt[0], midPt[1], midPt[2]);
            chain.wristHost.add(rib, jointBead);
        }

        if (hasMembrane) {
            makeSkinnedWingMembrane(`wing_membrane_${side}`, chain.fingerCurves, chain.boneChain, matMembrane, {
                scallopDepth: 0.22, camber: 0.036, billow: 0.024, curvesInRootBoneSpace: true, receiveShadow: false
            });
        }

        addCollider({
            name: `col_wing_${side}`, type: 'box', parentNode: chain.elbowPivot,
            center: [rEnd[0] * 0.5, rEnd[1] * 0.5 - 0.14 * S, rEnd[2] * 0.5],
            halfExtents: [L.radiusLen * 0.65, 0.28 * S, 0.08 * S], layer: 'equipment'
        });
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'wings' });
    addCollider({ name: 'col_wing_hub', type: 'box', parentNode: hubBone, center: [0, 0, 0], halfExtents: [0.15 * S, 0.16 * S, 0.065 * S], layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {
            wingSpan: Number(((L.scapulaHalfW + L.humerusLen + L.radiusLen + L.manusLen) * 2).toFixed(4)),
            humerusLength: Number(L.humerusLen.toFixed(4)),
            radiusLength: Number(L.radiusLen.toFixed(4)),
            manusLength: Number(L.manusLen.toFixed(4)),
            foldedWidth: Number((0.48 * S).toFixed(4))
        }
    });
}