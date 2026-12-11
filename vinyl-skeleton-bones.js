// Asset: vinyl_skeleton_bones | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | RigClass: biped_humanoid | Shading: hybrid

export const meta = {
    id: 'vinyl_skeleton_bones',
    name: 'Vinyl Skeleton Bones',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.44, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'skeleton', 'undead', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'bleached_white', options: ['bleached_white', 'mossy_crypt', 'scorched_ember'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.06 },
        pauldronTier: { type: 'number', group: 'structure', default: 1, min: 1, max: 3, step: 1 },
        hasRibcagePlate: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Bleached Bone', values: { colorway: 'bleached_white', accentColor: '', buildWidth: 1.0, pauldronTier: 1, hasRibcagePlate: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Lean Slink', values: { colorway: 'bleached_white', accentColor: '', buildWidth: 0.88, pauldronTier: 1, hasRibcagePlate: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Goliath', values: { colorway: 'mossy_crypt', accentColor: '', buildWidth: 1.18, pauldronTier: 3, hasRibcagePlate: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Spectral Glow', values: { colorway: 'scorched_ember', accentColor: '#00E5FF', buildWidth: 1.0, pauldronTier: 2, hasRibcagePlate: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crypt Stalker', values: { colorway: 'mossy_crypt', accentColor: '#FF9E2C', buildWidth: 0.94, pauldronTier: 2, hasRibcagePlate: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['crypt_iron_scythe', 'skull_crest_shield', 'tombstone_rubble_plinth', 'crypt_gargoyle_statue'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, bakeConvexEdgeHighlight, makeVinylHead, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['bleached_white', 'mossy_crypt', 'scorched_ember'], 'bleached_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.0);
    const pauldronTier = clampInt(options.pauldronTier, 1, 3, 1);
    const hasRibcagePlate = options.hasRibcagePlate !== undefined ? Boolean(options.hasRibcagePlate) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronTier, hasRibcagePlate, nightMode, scale: S });

    const PALETTES = {
        bleached_white: { bone: '#EEF5FB', trim: '#525964', accent: '#D4A24C', eyeGlow: '#FF9E2C' },
        mossy_crypt: { bone: '#D2DBCE', trim: '#3B5E3C', accent: '#6A7865', eyeGlow: '#56A846' },
        scorched_ember: { bone: '#3A414A', trim: '#1F2430', accent: '#C93B4B', eyeGlow: '#00E5FF' }
    };

    const pal = PALETTES[colorway] || PALETTES.bleached_white;
    const glowHex = resolveHex(accentColor, pal.eyeGlow);

    const L = strictLayout({
        S, headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.34 * S * buildWidth, torsoD: 0.24 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S
    });

    // 5-Tier PBR Roughness spread
    const matBone = makeMat('mat_skeleton_bone', 'organic_skin', { color: pal.bone, roughness: 0.72, metalness: 0.03, microKind: 'horn_bone' });
    const matCloth = makeMat('mat_skeleton_cloth', 'cloth_accent', { color: pal.trim, roughness: 0.85, metalness: 0.02, microKind: 'cloth_fold' });
    const matMetal = makeMat('mat_skeleton_metal', 'metal_hardware', { color: pal.accent, roughness: 0.28, metalness: 0.58, hdrMetalness: 0.90, hdrClearcoat: 0.30 });
    const matGlow = makeMat('mat_skeleton_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.5 : 0.4,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.4, nightEmissive: glowHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.bleached_white;
        const g = rHex(applied.accentColor, p.eyeGlow);
        if (matByName.mat_skeleton_bone) matByName.mat_skeleton_bone.color.set(p.bone);
        if (matByName.mat_skeleton_cloth) matByName.mat_skeleton_cloth.color.set(p.trim);
        if (matByName.mat_skeleton_metal) matByName.mat_skeleton_metal.color.set(p.accent);
        if (matByName.mat_skeleton_glow) {
            matByName.mat_skeleton_glow.color.set(g);
            setDayEmissive(matByName.mat_skeleton_glow, g, 0.4);
            setNightEmissive(matByName.mat_skeleton_glow, g, 1.5);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    // --- Torso & Spine Structure ---
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    
    // Spine vertebrae column inside the torso
    const spineColumnGeo = makeRoundedBox(0.08 * S, L.torsoH, 0.08 * S, 0.024 * S, 2, 2.2);
    const spineColumn = makeMesh('skeleton_spine', spineColumnGeo, matBone);
    spineColumn.position.set(0, L.torsoH * 0.5, -0.02 * S);
    trunk.torsoPivot.add(spineColumn);
    spineColumnGeo.dispose();

    // Ribcage structured plating
    if (hasRibcagePlate) {
        const ribCageGeo = makeConformedGarmentShell(torsoSpec, 0.12 * S, L.torsoH * 0.94, { clearance: 0.012 * S, thickness: 0.018 * S, hemFlare: 0.01 * S, isArmorPlate: true });
        const ribCageMesh = markNamedPart(makeMesh('skeleton_ribs', ribCageGeo, matBone));
        trunk.torsoPivot.add(ribCageMesh);
        ribCageGeo.dispose();

        // Heart Gem / Core light
        const heartGlowGeo = makeRoundedBox(0.045 * S, 0.045 * S, 0.045 * S, 0.012 * S, 2, 2.4);
        const heartGlow = makeMesh('skeleton_heart_core', heartGlowGeo, matGlow);
        heartGlow.position.set(0, trunk.toUpperTorsoY(L.chestLocalY), L.torsoD * 0.28);
        trunk.upperTorsoHost.add(heartGlow);
        heartGlowGeo.dispose();
    }

    // Pelvis bone block
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.15 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.045 * S, 2, 2.5);
    const pelvisMesh = makeMesh('skeleton_pelvis', pelvisGeo, matBone);
    pelvisMesh.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisMesh);
    pelvisGeo.dispose();

    // Skull neck bridge
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.05 * S, 0.055 * S, 0.11 * S, 12), matBone);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    // --- Cranial Skull ---
    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matBone));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    // Glowing Undead Eyes
    const rEye = 0.068 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, { radius: rEye, irisColor: glowHex, showLash: false, skinMat: matBone });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 23, elevationDeg: -2, normalOffset: -rEye * 0.20 });
    }
    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matBone }, { headH: L.headH, noseStyle: 'none', mouthStyle: 'stoic_line' });

    // Ribbed skull headcrest or crown
    const skullCap = buildStylizedHairstyle(L.headH, 'mohawk', matBone, { hasAhoge: false, showCap: false });
    skullCap.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(skullCap.group);

    // --- Limbs & Joints ---
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matBone, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.054 * S, rJoint: 0.046 * S, rEnd: 0.04 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 24, lowerBendXDeg: -15,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        // Armor sleeves on upper arms
        if (pauldronTier >= 2) {
            arm.upperAttachFrame.add(makeMesh(`pauldron_arm_plate_${side}`, makeConformedLimbCuff(arm, { segment: 'upper', clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.004 * S }), matMetal));
        }

        arm.lowerAttachFrame.add(makeMesh(`bracer_${side}`, makeConformedLimbCuff(arm, { clearance: 0.012 * S, flareTop: 0.010 * S, flareBot: 0.006 * S }), matCloth));
        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matBone, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        // Bony Shoulder Pauldrons
        if (pauldronTier >= 1) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.035 * S), 0], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-12, 45] } : { z: [-45, 12] }
            });
            const pW = 0.12 * S * (0.85 + pauldronTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.13 * S, 0.024 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.13 * S), { oval: 0.72 }), 0.12);
            const pMesh = makeMesh(`pauldron_${side}`, pGeo, matMetal);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matBone, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.062 * S, rJoint: 0.052 * S, rEnd: 0.044 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);
        
        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matCloth, sole: matBone, hardware: matMetal }, { leg, soleH: L.soleH, scale: S });
    }

    // --- Sockets & Colliders ---
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier: pauldronTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addAutoCollider(animGroup, { name: 'col_char_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.upperLegLen + L.lowerLegLen + L.soleH).toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            upperLegLength: Number(L.upperLegLen.toFixed(4)),
            lowerLegLength: Number(L.lowerLegLen.toFixed(4)),
            upperArmLength: Number(L.upperArmLen.toFixed(4)),
            lowerArmLength: Number(L.lowerArmLen.toFixed(4))
        }
    });
}