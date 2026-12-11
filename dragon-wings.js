// Asset: dragon_wings | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (wings) | Rig: aquatic_flyer (3-Stage Z-Fold + Skinned Membrane)
// Hardware: Back-Mount Handedness (-X=L, +X=R), Host-Envelope Clearance, Articulated Thumb Claws

export const meta = {
    id: 'dragon_wings',
    name: 'Dragon Wings',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'aquatic_flyer',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.90, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'foldable_wings'],
    sceneTags: ['wings', 'dragon', 'wyvern', 'wearable', 'fantasy', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_wyrm', options: ['crimson_wyrm', 'obsidian_ember', 'jade_drake', 'frost_wyvern'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        spanRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.1 },
        foldAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasArmorSpikes: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Wyrm Glide', values: { colorway: 'crimson_wyrm', pauldronsTier: 2, spanRatio: 1.0, foldAmount: 0.0, hasArmorSpikes: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Folded Jade Scout', values: { colorway: 'jade_drake', pauldronsTier: 1, spanRatio: 0.8, foldAmount: 0.8, hasArmorSpikes: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Obsidian Lord', values: { colorway: 'obsidian_ember', pauldronsTier: 3, spanRatio: 1.3, foldAmount: 0.0, hasArmorSpikes: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Ember Flare', values: { colorway: 'obsidian_ember', pauldronsTier: 2, spanRatio: 1.1, foldAmount: 0.2, hasArmorSpikes: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sleek Frost Glider', values: { colorway: 'frost_wyvern', pauldronsTier: 1, spanRatio: 1.2, foldAmount: 0.4, hasArmorSpikes: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['dragon_helm', 'wyvern_tail_cape', 'obsidian_greatsword', 'ember_aura_vfx'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeRoundedBox, makeTaperedTube, makeFaceted, makeCurvedPatch,
        inferEquipmentRoleProfile, evalWearableClearance, makeBackMountWingChain, makeSkinnedWingMembrane,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_wyrm', 'obsidian_ember', 'jade_drake', 'frost_wyvern'], 'crimson_wyrm');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const spanRatio = clamp(options.spanRatio, 0.8, 1.3, 1.0);
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
    const hasArmorSpikes = options.hasArmorSpikes !== undefined ? Boolean(options.hasArmorSpikes) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, pauldronsTier, spanRatio, foldAmount, hasArmorSpikes, nightMode, scale: S });

    const PALETTES = {
        crimson_wyrm: { scales: '#9E2A2B', membrane: '#C95B3C', horn: '#E2C99C', leather: '#4E3122', metal: '#D4A24C', core: '#FF9E2C' },
        obsidian_ember: { scales: '#2C313A', membrane: '#6B222E', horn: '#9CA3AF', leather: '#332924', metal: '#525964', core: '#FF3B6B' },
        jade_drake: { scales: '#2B6E4F', membrane: '#5DA67A', horn: '#E8D8B4', leather: '#523A24', metal: '#D4A24C', core: '#00E5FF' },
        frost_wyvern: { scales: '#365B8C', membrane: '#7BB6E6', horn: '#E8F1F8', leather: '#384659', metal: '#B8C4D0', core: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_wyrm;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('wings', { pauldronsTier, buildWidth: roleProfile.hostBuildWidth, fitClearance: 1.0 });

    const L = strictLayout({
        S,
        hubZ: Math.max(0.056 * S, clr.hubClearZ * S),
        hubY: clr.pauldronClearY * S,
        scapulaHalfW: clr.scapulaHalfW * S,
        humerusLen: 0.36 * S * spanRatio,
        radiusLen: 0.42 * S * spanRatio,
        manusLen: 0.44 * S * spanRatio,
        hubW: 0.23 * S,
        hubH: 0.26 * S,
        hubD: 0.062 * S,
        rHumerusBase: 0.030 * S,
        rHumerusTip: 0.023 * S,
        rRadiusTip: 0.017 * S,
        rManusTip: 0.007 * S,
        rFingerBase: 0.012 * S,
        rFingerTip: 0.005 * S
    });

    const matScales = makeMat('mat_scale_hide', 'organic_skin', { color: pal.scales, roughness: 0.52, metalness: 0.06, microKind: 'scales' });
    const matMembrane = makeMat('mat_wing_membrane', 'cloth_accent', { color: pal.membrane, roughness: 0.74, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matHorn = makeMat('mat_horn_bone', 'secondary_trim', { color: pal.horn, roughness: 0.62, metalness: 0.04, microKind: 'horn_bone' });
    const matLeather = makeMat('mat_harness_leather', 'wood_natural', { color: pal.leather, roughness: 0.76, metalness: 0.03, microKind: 'leather' });
    const matMetal = makeMat('mat_armor_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matCore = makeMat('mat_dragon_core', 'emissive_core', {
        color: pal.core, roughness: 0.12, metalness: 0.12,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.25, nightEmissive: pal.core, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_wyrm;
        if (matByName.mat_scale_hide) matByName.mat_scale_hide.color.set(p.scales);
        if (matByName.mat_wing_membrane) matByName.mat_wing_membrane.color.set(p.membrane);
        if (matByName.mat_horn_bone) matByName.mat_horn_bone.color.set(p.horn);
        if (matByName.mat_harness_leather) matByName.mat_harness_leather.color.set(p.leather);
        if (matByName.mat_armor_metal) matByName.mat_armor_metal.color.set(p.metal);
        if (matByName.mat_dragon_core) {
            matByName.mat_dragon_core.color.set(p.core);
            setDayEmissive(matByName.mat_dragon_core, p.core, 0.25);
            setNightEmissive(matByName.mat_dragon_core, p.core, 1.45);
        }
    });

    // Central Scapula Harness Hub
    const hubBone = markNamedPart(makeBonePivot('harness_hub_pivot', animGroup, [0, L.hubY, L.hubZ], {
        role: 'wing_hub', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-10, 10] }
    }));

    const hubMountPad = makeMesh('harness_mount_pad', makeRoundedBox(0.18 * S, 0.21 * S, 0.032 * S, 0.012 * S, 2, 2.4), matLeather);
    hubMountPad.position.set(0, 0, -0.038 * S);

    const hubPlate = markNamedPart(makeMesh('harness_hub_plate', makeRoundedBox(L.hubW, L.hubH, L.hubD, 0.020 * S, 2, 2.5, 1.14), matScales));

    const hubBezel = makeMesh('harness_hub_bezel', makeRoundedBox(L.hubW * 0.78, L.hubH * 0.78, 0.024 * S, 0.012 * S, 2, 2.4, 1.12), matMetal);
    hubBezel.position.set(0, 0.005 * S, 0.028 * S);

    const spineTop = makeMesh('harness_spine_ridge_top', makeRoundedBox(0.068 * S, 0.062 * S, 0.044 * S, 0.014 * S, 2, 2.4, 0.72), matScales);
    spineTop.position.set(0, 0.132 * S, 0.014 * S);
    const spineMid = makeMesh('harness_spine_ridge_mid', makeRoundedBox(0.056 * S, 0.052 * S, 0.042 * S, 0.012 * S, 2, 2.4, 0.80), matHorn);
    spineMid.position.set(0, -0.105 * S, 0.022 * S);
    const spineBot = makeMesh('harness_spine_ridge_bot', makeRoundedBox(0.072 * S, 0.058 * S, 0.038 * S, 0.012 * S, 2, 2.4, 0.65), matScales);
    spineBot.position.set(0, -0.140 * S, 0.008 * S);

    hubBone.add(hubMountPad, hubPlate, hubBezel, spineTop, spineMid, spineBot);

    for (const [idx, sx] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const strapBand = makeMesh(`harness_strap_band_${tag}`, makeRoundedBox(0.034 * S, 0.22 * S, 0.072 * S, 0.010 * S, 2, 2.3), matLeather);
        strapBand.position.set(sx * 0.088 * S, 0, -0.006 * S);
        hubBone.add(strapBand);

        for (const [rIdx, sy] of [1, -1].entries()) {
            const rTag = rIdx === 0 ? 't' : 'b';
            const rivet = makeMesh(`harness_rivet_${rTag}${tag}`, makeRoundedBox(0.020 * S, 0.020 * S, 0.018 * S, 0.007 * S, 2, 2.5), matMetal);
            rivet.position.set(sx * 0.074 * S, sy * 0.076 * S, 0.038 * S);
            hubBone.add(rivet);
        }

        if (hasArmorSpikes) {
            const hubHorn = makeMesh(`harness_horn_${tag}`, makeTaperedTube([
                [sx * 0.058 * S, 0.085 * S, 0.016 * S],
                [sx * 0.110 * S, 0.165 * S, 0.042 * S],
                [sx * 0.138 * S, 0.235 * S, 0.024 * S]
            ], [0.022 * S, 0.014 * S, 0.004 * S], 10, 7), matHorn);
            hubBone.add(hubHorn);
        }
    }

    const coreBezel = makeMesh('harness_core_bezel', makeRoundedBox(0.088 * S, 0.106 * S, 0.026 * S, 0.016 * S, 2, 2.5), matMetal);
    coreBezel.position.set(0, 0.018 * S, 0.036 * S);
    hubBone.add(coreBezel);

    const corePivot = markNamedPart(makeBonePivot('core_pivot', hubBone, [0, 0.018 * S, 0.052 * S], {
        role: 'energy_core', kind: 'skinned_bone', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGem = makeMesh('harness_core_gem', makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)), matCore, false);
    coreGem.scale.set(0.86, 1.18, 0.62);
    corePivot.add(coreGem);

    // Paired 3-Stage Z-Fold Dragon Wing Chains (-X = Left, +X = Right)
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

        const shCollar = makeMesh(`wing_scapula_collar_${side}`, makeRoundedBox(0.086 * S, 0.082 * S, 0.072 * S, 0.020 * S, 2, 2.5), matMetal);
        shCollar.position.set(sgn * 0.022 * S, 0.014 * S, 0);
        const humerusTube = makeMesh(`wing_humerus_${side}`, makeTaperedTube([[0, 0, 0], chain.humerusEndLocal], [L.rHumerusBase, L.rHumerusTip], 10, 8), matScales);
        chain.shoulderHost.add(shCollar, humerusTube);

        const elKnuckle = makeMesh(`wing_elbow_knuckle_${side}`, makeRoundedBox(0.068 * S, 0.066 * S, 0.060 * S, 0.018 * S, 2, 2.5), matScales);
        const radiusTube = makeMesh(`wing_radius_${side}`, makeTaperedTube([[0, 0, 0], chain.radiusEndLocal], [L.rHumerusTip, L.rRadiusTip], 10, 8), matScales);
        chain.elbowHost.add(elKnuckle, radiusTube);

        const wrKnuckle = makeMesh(`wing_wrist_knuckle_${side}`, makeRoundedBox(0.056 * S, 0.056 * S, 0.052 * S, 0.016 * S, 2, 2.5), matScales);
        const manusTube = makeMesh(`wing_manus_${side}`, makeTaperedTube([[0, 0, 0], chain.manusEndLocal], [L.rRadiusTip, L.rManusTip], 10, 8), matScales);
        chain.wristHost.add(wrKnuckle, manusTube);

        // Articulated Dragon Thumb Claw Pivot
        const clawPivot = markNamedPart(makeBonePivot(`wing_claw_${side}_pivot`, chain.wristHost, [0, 0.014 * S, 0.012 * S], {
            role: 'wing_claw', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-30, 45], y: [-20, 20] }
        }));
        const clawCollar = makeMesh(`wing_claw_collar_${side}`, makeRoundedBox(0.036 * S, 0.032 * S, 0.034 * S, 0.010 * S, 2, 2.4), matMetal);
        const clawTip = makeMesh(`wing_claw_${side}`, makeTaperedTube([
            [0, 0, 0],
            [sgn * 0.022 * S, 0.064 * S, 0.030 * S],
            [sgn * 0.044 * S, 0.112 * S, 0.062 * S]
        ], [0.016 * S, 0.010 * S, 0.003 * S], 10, 7), matHorn);
        clawPivot.add(clawCollar, clawTip);

        // Trailing Finger Spars (skip leading edge to prevent duplicate wing_manus)
        let fIdx = 0;
        for (const spar of chain.fingerSparsInWrist) {
            if (spar.isLeadingEdge) continue;
            fIdx++;
            const rib = makeMesh(`wing_finger_rib_${fIdx}_${side}`, makeTaperedTube([spar.start, spar.end], [L.rFingerBase, L.rFingerTip], 8, 6), matHorn);
            chain.wristHost.add(rib);
        }

        // Optional Armored Scapula Pauldron & Dorsal Dragon Spikes
        if (hasArmorSpikes) {
            const shPauldron = makeMesh(`wing_shoulder_pauldron_${side}`, makeCurvedPatch(0.11 * S, 0.095 * S, 0.018 * S, 2.6, 1.4, { oval: 0.72 }), matMetal);
            shPauldron.position.set(sgn * 0.042 * S, 0.048 * S, 0.026 * S);
            shPauldron.rotation.set(-0.22, sgn * 0.25, -sgn * 0.30);

            const humMid = [chain.humerusEndLocal[0] * 0.52, chain.humerusEndLocal[1] * 0.52, chain.humerusEndLocal[2] * 0.52];
            const humRidge = makeMesh(`wing_humerus_ridge_${side}`, makeTaperedTube([
                humMid,
                [humMid[0] + sgn * 0.014 * S, humMid[1] + 0.048 * S, humMid[2] + 0.024 * S]
            ], [0.016 * S, 0.004 * S], 6, 6), matHorn);
            chain.shoulderHost.add(shPauldron, humRidge);

            const elSpur = makeMesh(`wing_elbow_spur_${side}`, makeTaperedTube([
                [0, 0, 0],
                [-sgn * 0.018 * S, -0.048 * S, 0.028 * S],
                [-sgn * 0.026 * S, -0.092 * S, 0.042 * S]
            ], [0.018 * S, 0.011 * S, 0.003 * S], 8, 6), matHorn);

            const radP1 = [chain.radiusEndLocal[0] * 0.36, chain.radiusEndLocal[1] * 0.36, chain.radiusEndLocal[2] * 0.36];
            const radP2 = [chain.radiusEndLocal[0] * 0.68, chain.radiusEndLocal[1] * 0.68, chain.radiusEndLocal[2] * 0.68];
            const radSpike1 = makeMesh(`wing_radius_spike_1_${side}`, makeTaperedTube([
                radP1,
                [radP1[0] + sgn * 0.012 * S, radP1[1] + 0.056 * S, radP1[2] + 0.020 * S]
            ], [0.014 * S, 0.003 * S], 6, 6), matHorn);
            const radSpike2 = makeMesh(`wing_radius_spike_2_${side}`, makeTaperedTube([
                radP2,
                [radP2[0] + sgn * 0.014 * S, radP2[1] + 0.048 * S, radP2[2] + 0.018 * S]
            ], [0.012 * S, 0.003 * S], 6, 6), matHorn);
            chain.elbowHost.add(elSpur, radSpike1, radSpike2);

            const wrGuard = makeMesh(`wing_wrist_guard_${side}`, makeRoundedBox(0.068 * S, 0.064 * S, 0.062 * S, 0.016 * S, 2, 2.5), matMetal);
            wrGuard.position.set(0, 0.006 * S, 0.004 * S);
            chain.wristHost.add(wrGuard);
        }

        // Skinned Scalloped Dragon Membrane
        makeSkinnedWingMembrane(`wing_membrane_${side}`, chain.fingerCurves, chain.boneChain, matMembrane, {
            scallopDepth: 0.22,
            camber: 0.036,
            billow: 0.024,
            curvesInRootBoneSpace: true,
            receiveShadow: false
        });

        // Oriented OBB Wing Collider parented to elbowPivot so bounds shrink when folded
        addCollider({
            name: `col_wing_${side}`,
            type: 'box',
            parentNode: chain.elbowPivot,
            center: [chain.radiusEndLocal[0] * 0.5, chain.radiusEndLocal[1] * 0.5 - 0.14 * S, chain.radiusEndLocal[2] * 0.5],
            rot: [0, sgn * 0.14, sgn * 0.10],
            halfExtents: [L.radiusLen * 0.65, 0.28 * S, 0.08 * S],
            layer: 'equipment'
        });
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'wings' });
    addCollider({ name: 'col_wing_hub', type: 'box', parentNode: hubBone, center: [0, 0, 0], halfExtents: [0.14 * S, 0.15 * S, 0.065 * S], layer: 'equipment' });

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