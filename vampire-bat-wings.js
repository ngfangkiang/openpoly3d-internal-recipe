// Asset: vampire_bat_wings | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'vampire_bat_wings',
    name: 'Vampire Bat Wings',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'aquatic_flyer',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'foldable_wings'],
    sceneTags: ['wings', 'wearable', 'fantasy', 'back_mount', 'bat_wings'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_gothic', options: ['crimson_gothic', 'shadow_obsidian', 'cyber_valkyrie'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        spanRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.1 },
        foldAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasCoreCrystal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Gothic Glide', values: { colorway: 'crimson_gothic', pauldronsTier: 2, spanRatio: 1.0, foldAmount: 0.0, hasCoreCrystal: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Folded Stealth', values: { colorway: 'shadow_obsidian', pauldronsTier: 1, spanRatio: 0.8, foldAmount: 0.95, hasCoreCrystal: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Wyvern Wings', values: { colorway: 'crimson_gothic', pauldronsTier: 3, spanRatio: 1.3, foldAmount: 0.0, hasCoreCrystal: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Overcharged Cyber Glow', values: { colorway: 'cyber_valkyrie', pauldronsTier: 2, spanRatio: 1.1, foldAmount: 0.2, hasCoreCrystal: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sleek Obsidian Glider', values: { colorway: 'shadow_obsidian', pauldronsTier: 1, spanRatio: 1.2, foldAmount: 0.3, hasCoreCrystal: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['vampire_lord_armor', 'vampire_crown_helm', 'blood_drain_bolt', 'gargoyle_pet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeRoundedBox, makeTaperedTube, makeFaceted,
        inferEquipmentRoleProfile, evalWearableClearance, makeBackMountWingChain, makeSkinnedWingMembrane,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_gothic', 'shadow_obsidian', 'cyber_valkyrie'], 'crimson_gothic');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const spanRatio = clamp(options.spanRatio, 0.8, 1.3, 1.0);
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
    const hasCoreCrystal = options.hasCoreCrystal !== undefined ? Boolean(options.hasCoreCrystal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, pauldronsTier, spanRatio, foldAmount, hasCoreCrystal, nightMode, scale: S });

    const PALETTES = {
        crimson_gothic: { frame: '#3A414A', membrane: '#C93B4B', core: '#FF3B6B' },
        shadow_obsidian: { frame: '#1E2229', membrane: '#4A2A56', core: '#A020F0' },
        cyber_valkyrie: { frame: '#B8C4D0', membrane: '#2F6FD6', core: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_gothic;
    const coreHex = pal.core;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('wings', { pauldronsTier, buildWidth: roleProfile.hostBuildWidth, fitClearance: 1.0 });
    
    const L = strictLayout({
        S, 
        hubZ: Math.max(0.055 * S, clr.hubClearZ * S), 
        hubY: clr.pauldronClearY * S,
        scapulaHalfW: clr.scapulaHalfW * S,
        humerusLen: 0.34 * S * spanRatio, 
        radiusLen: 0.40 * S * spanRatio, 
        manusLen: 0.42 * S * spanRatio
    });

    const matFrame = makeMat('mat_wing_frame', 'metal_hardware', { color: pal.frame, roughness: 0.28, metalness: 0.58, hdrMetalness: 0.90 });
    const matMembrane = makeMat('mat_wing_membrane', 'cloth_accent', { color: pal.membrane, roughness: 0.75, metalness: 0.02, microKind: 'leather' });
    const matCore = makeMat('mat_wing_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.10,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.5 : 0.2,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.2, nightEmissive: coreHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_gothic;
        const c = p.core;
        if (matByName.mat_wing_frame) matByName.mat_wing_frame.color.set(p.frame);
        if (matByName.mat_wing_membrane) matByName.mat_wing_membrane.color.set(p.membrane);
        if (matByName.mat_wing_core) {
            matByName.mat_wing_core.color.set(c);
            setDayEmissive(matByName.mat_wing_core, c, 0.2);
            setNightEmissive(matByName.mat_wing_core, c, 1.5);
        }
    });

    const hubBone = markNamedPart(makeBonePivot('harness_hub_pivot', animGroup, [0, L.hubY, L.hubZ], {
        role: 'wing_hub', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-10, 10] }
    }));
    
    hubBone.add(markNamedPart(makeMesh('harness_hub_plate', makeRoundedBox(0.20 * S, 0.22 * S, 0.06 * S, 0.018 * S, 2, 2.5), matFrame)));
    
    const hubMountPad = makeMesh('harness_mount_pad', makeRoundedBox(0.15 * S, 0.16 * S, 0.03 * S, 0.010 * S, 2, 2.4), matFrame);
    hubMountPad.position.set(0, 0, -0.040 * S);
    
    const hubCrestTop = makeMesh('harness_crest_top', makeRoundedBox(0.09 * S, 0.05 * S, 0.04 * S, 0.012 * S, 2, 2.5), matFrame);
    hubCrestTop.position.set(0, 0.12 * S, 0.012 * S);
    
    const hubCrestBot = makeMesh('harness_crest_bot', makeRoundedBox(0.07 * S, 0.04 * S, 0.036 * S, 0.010 * S, 2, 2.5), matFrame);
    hubCrestBot.position.set(0, -0.12 * S, 0.010 * S);
    hubBone.add(hubMountPad, hubCrestTop, hubCrestBot);

    if (hasCoreCrystal) {
        const corePivot = makeBonePivot('core_pivot', hubBone, [0, 0, 0.045 * S], { role: 'energy_core', kind: 'skinned_bone', axes: ['z'], limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 } });
        corePivot.add(makeMesh('harness_core_gem', makeFaceted(new THREE.OctahedronGeometry(0.05 * S, 0)), matCore, false));
    }

    for (const side of ['l', 'r']) {
        const chain = makeBackMountWingChain(side, hubBone, {
            space: 'back_mount', wingType: 'bat_dragon', scale: S, scapulaHalfW: L.scapulaHalfW,
            humerusLength: L.humerusLen, radiusLength: L.radiusLen, manusLength: L.manusLen, foldAmount
        });
        const sgn = chain.sgn;

        const shCap = makeMesh(`wing_shoulder_cap_${side}`, makeRoundedBox(0.075 * S, 0.07 * S, 0.065 * S, 0.018 * S, 2, 2.5), matFrame);
        shCap.position.set(sgn * 0.03 * S, 0.02 * S, 0);
        chain.shoulderHost.add(shCap);

        const elKnuckle = makeMesh(`wing_elbow_knuckle_${side}`, makeRoundedBox(0.06 * S, 0.06 * S, 0.054 * S, 0.016 * S, 2, 2.5), matFrame);
        chain.elbowHost.add(elKnuckle);

        const wrKnuckle = makeMesh(`wing_wrist_knuckle_${side}`, makeRoundedBox(0.05 * S, 0.05 * S, 0.046 * S, 0.014 * S, 2, 2.5), matFrame);
        const wrSpur = makeMesh(`wing_wrist_spur_${side}`, makeTaperedTube([[0, 0, 0], [sgn * 0.05 * S, 0.09 * S, 0.03 * S]], [0.013 * S, 0.003 * S], 8, 6), matFrame);
        chain.wristHost.add(wrKnuckle, wrSpur);

        chain.shoulderHost.add(makeMesh(`wing_humerus_${side}`, makeTaperedTube([[0, 0, 0], chain.humerusEndLocal], [0.026 * S, 0.020 * S], 10, 8), matFrame));
        chain.elbowHost.add(makeMesh(`wing_radius_${side}`, makeTaperedTube([[0, 0, 0], chain.radiusEndLocal], [0.020 * S, 0.014 * S], 10, 8), matFrame));
        chain.wristHost.add(makeMesh(`wing_manus_${side}`, makeTaperedTube([[0, 0, 0], chain.manusEndLocal], [0.014 * S, 0.006 * S], 10, 8), matFrame));

        let fIdx = 0;
        for (const spar of chain.fingerSparsInWrist) {
            if (spar.isLeadingEdge) continue;
            fIdx++;
            chain.wristHost.add(makeMesh(`wing_finger_rib_${fIdx}_${side}`, makeTaperedTube([spar.start, spar.end], [0.011 * S, 0.004 * S], 8, 6), matFrame));
        }

        makeSkinnedWingMembrane(`wing_membrane_${side}`, chain.fingerCurves, chain.boneChain, matMembrane, {
            scallopDepth: 0.25, camber: 0.04, billow: 0.03, curvesInRootBoneSpace: true
        });

        addCollider({
            name: `col_wing_${side}`, type: 'box', parentNode: chain.elbowPivot,
            center: [chain.radiusEndLocal[0] * 0.5, chain.radiusEndLocal[1] * 0.5 - 0.12 * S, chain.radiusEndLocal[2] * 0.5],
            halfExtents: [L.radiusLen * 0.65, 0.26 * S, 0.08 * S], layer: 'equipment'
        });
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'wings' });
    addCollider({ name: 'col_wing_hub', type: 'box', parentNode: hubBone, center: [0, 0, 0], halfExtents: [0.13 * S, 0.13 * S, 0.06 * S], layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {
            wingSpan: Number(((L.scapulaHalfW + L.humerusLen + L.radiusLen + L.manusLen) * 2).toFixed(4)),
            humerusLength: Number(L.humerusLen.toFixed(4)),
            radiusLength: Number(L.radiusLen.toFixed(4)),
            manusLength: Number(L.manusLen.toFixed(4)),
            foldedWidth: Number((0.44 * S).toFixed(4))
        }
    });
}