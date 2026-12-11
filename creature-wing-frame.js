// Asset: creature_wing_frame | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Articulated creature wing frame with scapula hub, 3-stage Z-fold bone chain,
// dual forearm struts, articulated thumb claws, and optional skinned wing membrane.

export const meta = {
    id: 'creature_wing_frame',
    name: 'Creature Wing Frame',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'aquatic_flyer',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.90,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['equippable_back', 'foldable_wings'],
    sceneTags: ['wings', 'wearable', 'creature', 'fantasy', 'back_mount', 'dragon'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'fossil_wyvern',
            options: ['fossil_wyvern', 'obsidian_drake', 'aether_bone']
        },
        pauldronsTier: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        spanRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.1 },
        foldAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasMembrane: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Fossil Wyvern Glide',
            values: { colorway: 'fossil_wyvern', pauldronsTier: 2, spanRatio: 1.0, foldAmount: 0.0, hasMembrane: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Folded Bone Frame',
            values: { colorway: 'fossil_wyvern', pauldronsTier: 1, spanRatio: 0.8, foldAmount: 0.8, hasMembrane: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Obsidian Drake',
            values: { colorway: 'obsidian_drake', pauldronsTier: 3, spanRatio: 1.3, foldAmount: 0.0, hasMembrane: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Aether Glow',
            values: { colorway: 'aether_bone', pauldronsTier: 2, spanRatio: 1.1, foldAmount: 0.2, hasMembrane: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Exposed Drake Skeleton',
            values: { colorway: 'obsidian_drake', pauldronsTier: 2, spanRatio: 1.2, foldAmount: 0.2, hasMembrane: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['drake_bone_helm', 'wyvern_scale_cape', 'obsidian_claw_gauntlets', 'ember_flight_trail_vfx'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeFaceted,
        inferEquipmentRoleProfile, evalWearableClearance,
        makeBackMountWingChain, makeSkinnedWingMembrane,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['fossil_wyvern', 'obsidian_drake', 'aether_bone'], 'fossil_wyvern');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const spanRatio = clamp(options.spanRatio, 0.8, 1.3, 1.0);
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
    const hasMembrane = options.hasMembrane !== undefined ? Boolean(options.hasMembrane) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, pauldronsTier, spanRatio, foldAmount, hasMembrane, nightMode, scale: S });

    const PALETTES = {
        fossil_wyvern: {
            frame: '#E2D4B7',
            leather: '#5A3A22',
            metal: '#C49448',
            membrane: '#8E4932',
            core: '#FF9E2C'
        },
        obsidian_drake: {
            frame: '#3A414A',
            leather: '#4E242C',
            metal: '#7D8794',
            membrane: '#6E2B38',
            core: '#FF3B6B'
        },
        aether_bone: {
            frame: '#D6E2EE',
            leather: '#3B4856',
            metal: '#B8C4D0',
            membrane: '#2F5696',
            core: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.fossil_wyvern;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('wings', {
        pauldronsTier,
        buildWidth: roleProfile.hostBuildWidth,
        fitClearance: 1.0
    });

    const L = strictLayout({
        S,
        hubZ: Math.max(0.058 * S, clr.hubClearZ * S),
        hubY: clr.pauldronClearY * S,
        hubW: 0.22 * S,
        hubH: 0.26 * S,
        hubD: 0.056 * S,
        scapulaHalfW: clr.scapulaHalfW * S,
        humerusLen: 0.36 * S * spanRatio,
        radiusLen: 0.42 * S * spanRatio,
        manusLen: 0.44 * S * spanRatio,
        rHumerus: 0.028 * S,
        rRadius: 0.021 * S,
        rManus: 0.015 * S,
        rCore: 0.044 * S
    });

    const matFrame = makeMat('mat_wing_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.52, metalness: 0.06, microKind: 'horn_bone'
    });
    const matLeather = makeMat('mat_wing_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.78, metalness: 0.02, microKind: 'leather'
    });
    const matMetal = makeMat('mat_wing_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matMembrane = makeMat('mat_wing_membrane', 'cloth_accent', {
        color: pal.membrane, roughness: 0.72, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matCore = makeMat('mat_wing_core', 'emissive_core', {
        color: pal.core, roughness: 0.12, metalness: 0.12,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.fossil_wyvern;
        if (matByName.mat_wing_frame) matByName.mat_wing_frame.color.set(p.frame);
        if (matByName.mat_wing_leather) matByName.mat_wing_leather.color.set(p.leather);
        if (matByName.mat_wing_metal) matByName.mat_wing_metal.color.set(p.metal);
        if (matByName.mat_wing_membrane) matByName.mat_wing_membrane.color.set(p.membrane);
        if (matByName.mat_wing_core) {
            matByName.mat_wing_core.color.set(p.core);
            setDayEmissive(matByName.mat_wing_core, p.core, 0.25);
            setNightEmissive(matByName.mat_wing_core, p.core, 1.45);
        }
    });

    const hubBone = markNamedPart(makeBonePivot('harness_hub_pivot', animGroup, [0, L.hubY, L.hubZ], {
        role: 'wing_hub', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-10, 10] }
    }));

    const hubPlate = markNamedPart(makeMesh(
        'harness_hub_plate',
        makeRoundedBox(L.hubW, L.hubH, L.hubD, 0.018 * S, 2, 2.45, 1.12),
        matFrame
    ));
    hubBone.add(hubPlate);

    const mountPad = makeMesh(
        'harness_mount_pad',
        makeRoundedBox(0.17 * S, 0.21 * S, L.hubZ + 0.010 * S, 0.014 * S, 2, 2.4),
        matLeather
    );
    mountPad.position.set(0, 0, -L.hubZ * 0.5);
    hubBone.add(mountPad);

    const recessBay = makeMesh(
        'harness_recess_bay',
        makeRecessedPanel(0.105 * S, 0.115 * S, 0.022 * S, 0.016 * S, 0.012 * S, 0.004 * S, { upAxis: '+z' }),
        matMetal
    );
    recessBay.position.set(0, 0, L.hubD * 0.5 + 0.011 * S);
    hubBone.add(recessBay);

    const vertebraOffsets = [0.138 * S, -0.112 * S, -0.168 * S];
    for (const [idx, vy] of vertebraOffsets.entries()) {
        const vw = (idx === 0 ? 0.095 : idx === 1 ? 0.088 : 0.064) * S;
        const vh = (idx === 0 ? 0.056 : 0.048) * S;
        const vd = (idx === 0 ? 0.046 : 0.040) * S;
        const vert = makeMesh(
            `harness_spine_ridge_${idx + 1}`,
            makeRoundedBox(vw, vh, vd, 0.012 * S, 2, 2.4),
            idx === 0 ? matFrame : matMetal
        );
        vert.position.set(0, vy, 0.012 * S);
        hubBone.add(vert);
    }

    const corePivot = markNamedPart(makeBonePivot('core_pivot', hubBone, [0, 0, L.hubD * 0.5 + 0.022 * S], {
        role: 'energy_core',
        kind: 'skinned_bone',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    corePivot.add(makeMesh('harness_core_gem', makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), matCore, false));

    for (const side of ['l', 'r']) {
        const chain = makeBackMountWingChain(side, hubBone, {
            space: 'back_mount',
            wingType: 'bat_dragon',
            scale: S,
            scapulaHalfW: L.scapulaHalfW,
            humerusLength: L.humerusLen,
            radiusLength: L.radiusLen,
            manusLength: L.manusLen,
            foldAmount
        });
        const sgn = chain.sgn;

        const clasp = makeMesh(
            `harness_strap_clasp_${side}`,
            makeRoundedBox(0.046 * S, 0.054 * S, 0.044 * S, 0.010 * S, 2, 2.4),
            matMetal
        );
        clasp.position.set(sgn * 0.095 * S, 0.065 * S, -0.012 * S);
        hubBone.add(clasp);

        makeStrutBetween(
            `wing_scapula_strut_${side}`,
            [sgn * 0.065 * S, 0.010 * S, 0],
            [sgn * L.scapulaHalfW, 0.010 * S, 0],
            [0.022 * S, 0.018 * S],
            matMetal,
            { embed: 0.018 * S, radialSeg: 8, parent: hubBone }
        );

        const shCap = makeMesh(
            `wing_shoulder_cap_${side}`,
            makeRoundedBox(0.084 * S, 0.078 * S, 0.068 * S, 0.020 * S, 2, 2.45),
            matMetal
        );
        shCap.position.set(sgn * 0.022 * S, 0.014 * S, 0);

        const shGuard = makeMesh(
            `wing_shoulder_guard_${side}`,
            makeRoundedBox(0.092 * S, 0.052 * S, 0.074 * S, 0.014 * S, 2, 2.4, 0.85),
            matFrame
        );
        shGuard.position.set(sgn * 0.036 * S, 0.048 * S, 0.008 * S);

        const humerusMesh = makeMesh(
            `wing_humerus_${side}`,
            makeTaperedTube([[0, 0, 0], chain.humerusEndLocal], [L.rHumerus, L.rHumerus * 0.78], 10, 8),
            matFrame
        );
        chain.shoulderHost.add(shCap, shGuard, humerusMesh);

        makeStrutBetween(
            `wing_humerus_brace_${side}`,
            [sgn * 0.02 * S, -0.028 * S, -0.010 * S],
            [chain.humerusEndLocal[0] * 0.88, chain.humerusEndLocal[1] * 0.88 - 0.024 * S, chain.humerusEndLocal[2] * 0.88 - 0.008 * S],
            [0.011 * S, 0.009 * S],
            matMetal,
            { embed: 0.014 * S, radialSeg: 6, parent: chain.shoulderHost }
        );

        const elKnuckle = makeMesh(
            `wing_elbow_knuckle_${side}`,
            makeRoundedBox(0.064 * S, 0.064 * S, 0.058 * S, 0.018 * S, 2, 2.45),
            matMetal
        );
        const elSpur = makeMesh(
            `wing_elbow_spur_${side}`,
            makeTaperedTube([[0, 0, 0], [-sgn * 0.036 * S, -0.062 * S, -0.034 * S]], [0.015 * S, 0.004 * S], 8, 6),
            matFrame
        );
        const radiusMesh = makeMesh(
            `wing_radius_${side}`,
            makeTaperedTube([[0, 0, 0], chain.radiusEndLocal], [L.rRadius, L.rRadius * 0.74], 10, 8),
            matFrame
        );
        const ulnaMesh = makeMesh(
            `wing_ulna_${side}`,
            makeTaperedTube(
                [
                    [0, -0.022 * S, -0.006 * S],
                    [chain.radiusEndLocal[0] * 0.5, chain.radiusEndLocal[1] * 0.5 - 0.030 * S, chain.radiusEndLocal[2] * 0.5 - 0.008 * S],
                    [chain.radiusEndLocal[0], chain.radiusEndLocal[1] - 0.014 * S, chain.radiusEndLocal[2] - 0.004 * S]
                ],
                [0.012 * S, 0.010 * S, 0.008 * S],
                10,
                6
            ),
            matLeather
        );
        chain.elbowHost.add(elKnuckle, elSpur, radiusMesh, ulnaMesh);

        const wrKnuckle = makeMesh(
            `wing_wrist_knuckle_${side}`,
            makeRoundedBox(0.056 * S, 0.056 * S, 0.050 * S, 0.015 * S, 2, 2.45),
            matMetal
        );
        const wrRune = makeMesh(
            `wing_wrist_rune_${side}`,
            makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)),
            matCore,
            false
        );
        wrRune.position.set(0, 0.004 * S, 0.028 * S);

        const manusMesh = makeMesh(
            `wing_manus_${side}`,
            makeTaperedTube([[0, 0, 0], chain.manusEndLocal], [L.rManus, L.rManus * 0.42], 10, 8),
            matFrame
        );
        chain.wristHost.add(wrKnuckle, wrRune, manusMesh);

        const clawPivot = markNamedPart(makeBonePivot(`wing_claw_${side}_pivot`, chain.wristHost, [0, 0.020 * S, 0.014 * S], {
            role: 'wing_claw',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['x', 'y'],
            limitsDeg: { x: [-30, 45], y: [-20, 20] }
        }));
        const clawSheath = makeMesh(
            `wing_thumb_sheath_${side}`,
            makeRoundedBox(0.028 * S, 0.034 * S, 0.028 * S, 0.008 * S, 2, 2.4),
            matMetal
        );
        const thumbClaw = makeMesh(
            `wing_thumb_claw_${side}`,
            makeTaperedTube(
                [[0, 0, 0], [sgn * 0.032 * S, 0.062 * S, 0.032 * S], [sgn * 0.056 * S, 0.098 * S, 0.068 * S]],
                [0.014 * S, 0.009 * S, 0.003 * S],
                8,
                6
            ),
            matFrame
        );
        clawPivot.add(clawSheath, thumbClaw);

        let fIdx = 0;
        for (const spar of chain.fingerSparsInWrist) {
            if (spar.isLeadingEdge) continue;
            fIdx++;
            const ribMesh = makeMesh(
                `wing_finger_rib_${fIdx}_${side}`,
                makeTaperedTube([spar.start, spar.end], [0.012 * S, 0.0045 * S], 8, 6),
                matFrame
            );
            const knuckleNode = makeMesh(
                `wing_finger_knuckle_${fIdx}_${side}`,
                makeRoundedBox(0.024 * S, 0.024 * S, 0.024 * S, 0.007 * S, 2, 2.4),
                matMetal
            );
            knuckleNode.position.set(
                spar.start[0] + (spar.end[0] - spar.start[0]) * 0.36,
                spar.start[1] + (spar.end[1] - spar.start[1]) * 0.36,
                spar.start[2] + (spar.end[2] - spar.start[2]) * 0.36
            );
            chain.wristHost.add(ribMesh, knuckleNode);
        }

        if (hasMembrane) {
            makeSkinnedWingMembrane(`wing_membrane_${side}`, chain.fingerCurves, chain.boneChain, matMembrane, {
                scallopDepth: 0.22,
                camber: 0.036,
                billow: 0.024,
                curvesInRootBoneSpace: true,
                receiveShadow: false
            });
        }

        addCollider({
            name: `col_wing_${side}`,
            type: 'box',
            parentNode: chain.elbowPivot,
            center: [chain.radiusEndLocal[0] * 0.5, chain.radiusEndLocal[1] * 0.5 - 0.14 * S, chain.radiusEndLocal[2] * 0.5],
            halfExtents: [L.radiusLen * 0.65, 0.28 * S, 0.08 * S],
            layer: 'equipment'
        });
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'wings' });
    addCollider({
        name: 'col_wing_hub',
        type: 'box',
        parentNode: hubBone,
        center: [0, 0, 0],
        halfExtents: [0.14 * S, 0.16 * S, 0.06 * S],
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
        rigMetrics: {
            wingSpan: Number(((L.scapulaHalfW + L.humerusLen + L.radiusLen + L.manusLen) * 2).toFixed(4)),
            humerusLength: Number(L.humerusLen.toFixed(4)),
            radiusLength: Number(L.radiusLen.toFixed(4)),
            manusLength: Number(L.manusLen.toFixed(4)),
            foldedWidth: Number((0.46 * S).toFixed(4))
        }
    });
}