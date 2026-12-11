// Asset: vinyl_undead_scavenger | Pack: post_apocalyptic | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'vinyl_undead_scavenger',
    name: 'Vinyl Undead Scavenger',
    pack: 'post_apocalyptic',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'zombie', 'undead', 'post_apocalyptic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'toxic_rot', options: ['toxic_rot', 'ash_crawler', 'plague_vein'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.06 },
        rotSeverity: { type: 'number', group: 'structure', default: 1, min: 1, max: 3, step: 1 },
        hasRibcageExposed: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Toxic Rot', values: { colorway: 'toxic_rot', accentColor: '', buildWidth: 1.0, rotSeverity: 1, hasRibcageExposed: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Lean Lurker', values: { colorway: 'toxic_rot', accentColor: '', buildWidth: 0.88, rotSeverity: 1, hasRibcageExposed: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grave Abomination', values: { colorway: 'ash_crawler', accentColor: '', buildWidth: 1.18, rotSeverity: 3, hasRibcageExposed: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Spectral Ghoul', values: { colorway: 'plague_vein', accentColor: '#00E5FF', buildWidth: 1.0, rotSeverity: 2, hasRibcageExposed: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Plague Scavenger', values: { colorway: 'plague_vein', accentColor: '#FF3B6B', buildWidth: 0.94, rotSeverity: 2, hasRibcageExposed: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['scavenger_scrap_machete', 'makeshift_gas_mask', 'hazard_waste_barrel', 'decayed_wood_fence'],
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

    const colorway = pick(options.colorway, ['toxic_rot', 'ash_crawler', 'plague_vein'], 'toxic_rot');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.0);
    const rotSeverity = clampInt(options.rotSeverity, 1, 3, 1);
    const hasRibcageExposed = options.hasRibcageExposed !== undefined ? Boolean(options.hasRibcageExposed) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, rotSeverity, hasRibcageExposed, nightMode, scale: S });

    const PALETTES = {
        toxic_rot: { rags: '#556B2F', trim: '#3E2723', metal: '#7F8C8D', skin: '#8FBC8F', hair: '#2F4F4F', glow: '#00FF00' },
        ash_crawler: { rags: '#4A4A4A', trim: '#2E1A1A', metal: '#4F5D73', skin: '#A9DFBF', hair: '#1A1A1A', glow: '#FF9E2C' },
        plague_vein: { rags: '#4B0082', trim: '#1A0033', metal: '#6C7A89', skin: '#6E8B3D', hair: '#1C2833', glow: '#FF3B6B' }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.toxic_rot;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S, headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.34 * S * buildWidth, torsoD: 0.24 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S
    });

    // Materials - Zombie themed
    const matSkin = makeMat('mat_zombie_skin', 'organic_skin', { color: pal.skin, roughness: 0.62, metalness: 0.02 });
    const matRags = makeMat('mat_zombie_rags', 'cloth_accent', { color: pal.rags, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold' });
    const matLeath = makeMat('mat_zombie_leather', 'secondary_trim', { color: pal.trim, roughness: 0.78, metalness: 0.03, microKind: 'leather' });
    const matRust = makeMat('mat_zombie_rust', 'metal_hardware', { color: pal.metal, roughness: 0.55, metalness: 0.45, weathering: 'heavy' });
    const matHair = makeMat('mat_zombie_hair', 'primary_surface', { color: pal.hair, roughness: 0.50, metalness: 0.02 });
    const matEyeGlow = makeMat('mat_zombie_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40, nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.toxic_rot;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_zombie_rags) matByName.mat_zombie_rags.color.set(p.rags);
        if (matByName.mat_zombie_leather) matByName.mat_zombie_leather.color.set(p.trim);
        if (matByName.mat_zombie_rust) matByName.mat_zombie_rust.color.set(p.metal);
        if (matByName.mat_zombie_glow) {
            matByName.mat_zombie_glow.color.set(g);
            setDayEmissive(matByName.mat_zombie_glow, g, 0.40);
            setNightEmissive(matByName.mat_zombie_glow, g, 1.60);
        }
    });

    // Build Rig
    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    // Hips & Pelvis
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.04 * S, 2, 2.4);
    const pelvisWrap = makeMesh('pelvis_tattered_wrap', pelvisGeo, matLeath);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    // Core Torso & Conformed Rags
    const torsoMesh = markNamedPart(makeMesh('zombie_torso_base', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    const ragsGeo = makeConformedGarmentShell(torsoSpec, 0.01 * S, L.torsoH * 0.90, { clearance: 0.012 * S, thickness: 0.014 * S, hemFlare: 0.03 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('zombie_rags', ragsGeo, matRags)));
    ragsGeo.dispose();

    // Structural Knob 1: Exposed Ribcage
    if (hasRibcageExposed) {
        const boneW = 0.12 * S;
        const ribGeo = makeRoundedBox(boneW, 0.02 * S, 0.03 * S, 0.008 * S, 2, 2.0);
        for (let i = 0; i < 3; i++) {
            const ribL = makeMesh(`exposed_rib_l_${i}`, ribGeo, matRust);
            const ribR = makeMesh(`exposed_rib_r_${i}`, ribGeo, matRust);
            
            ribL.position.set(-0.06 * S, trunk.toUpperTorsoY(L.torsoH * 0.5 + i * 0.05 * S), L.torsoD * 0.44);
            ribL.rotation.set(0, 0, -0.22);
            ribR.position.set(0.06 * S, trunk.toUpperTorsoY(L.torsoH * 0.5 + i * 0.05 * S), L.torsoD * 0.44);
            ribR.rotation.set(0, 0, 0.22);

            trunk.upperTorsoHost.add(ribL);
            trunk.upperTorsoHost.add(ribR);
        }
        ribGeo.dispose();
    }

    // Structural Knob 2: Rot Severity Detail (Rusty bolts/spikes on shoulders/neck based on rotSeverity)
    if (rotSeverity >= 2) {
        const spikeGeo = makeRoundedBox(0.02 * S, 0.06 * S, 0.02 * S, 0.004 * S, 2, 2.0);
        const shoulderSpike = makeMesh('scavenger_shoulder_spike', spikeGeo, matRust);
        shoulderSpike.position.set(L.shoulderHalfW * 0.7, trunk.toUpperTorsoY(L.shoulderLocalY + 0.04 * S), 0);
        shoulderSpike.rotation.set(0, 0, 0.35);
        trunk.upperTorsoHost.add(shoulderSpike);
        spikeGeo.dispose();
    }

    // Neck Column
    const neckMesh = makeMesh('zombie_neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    // Cranial Head Setup
    const headMesh = markNamedPart(makeMesh('zombie_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    // Glowing Toxic Eyes (Pop Mart / Amiibo scale but spectral)
    const rEye = 0.068 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`undead_eye_${sgn > 0 ? 'l' : 'r'}`, { radius: rEye, irisColor: glowHex, showLash: false, skinMat: matSkin });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 23, elevationDeg: -2, normalOffset: -rEye * 0.22 });
        
        // Emissive overlay for extra neon glaze
        const pupilGlow = makeMesh(`pupil_glow_${sgn > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(rEye * 0.38, 8, 8), matEyeGlow);
        pupilGlow.position.set(sgn * 0.075 * S, L.headH * 0.46, L.headRz * 0.92);
        trunk.headPivot.add(pupilGlow);
    }

    // Facial features tailored for Undead Scavenger
    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, { headH: L.headH, noseStyle: 'flat', mouthStyle: 'stitched' });

    // Scavenger hairstyle: Tattered patches
    const hair = buildStylizedHairstyle(L.headH, 'mohawk', matHair, { hasAhoge: false });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    // Asymmetric Arms Setup: Right arm clothed, Left arm torn / skeletal (Skin material)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const armMat = side === 'r' ? matRags : matSkin; // Clothed vs Torn skeleton look
        const arm = makeSkinnedLimb(`arm_${side}`, armMat, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 25, lowerBendXDeg: -15,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        if (side === 'r') {
            arm.lowerAttachFrame.add(makeMesh('rag_wrist_cuff', makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S }), matLeath));
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S });
        
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_melee: [0, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        // Asymmetric Shoulder pad on Right side (Scavenged metal guard)
        if (side === 'r' && rotSeverity >= 1) {
            const pPivot = mountPivotAtLocal('scrap_pauldron_pivot', trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.012 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.03 * S), 0], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-40, 10] }
            });
            const pW = 0.12 * S * 1.1;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.12 * S, 0.02 * S, 2.8 / pW, 1.4 / (0.12 * S), { oval: 0.6 }), 0.12);
            const pMesh = makeMesh('scrap_pauldron', pGeo, matRust);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.4);
            pMesh.position.set(sgn * (pW * 0.3), 0.02 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();
        }
    }

    // Lower Extremities: Tattered boots and leather coverings
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeath, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matLeath, sole: matHair, hardware: matRust }, { leg, soleH: L.soleH, scale: S });
    }

    // Standard Universal Sockets for Accessories
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier: rotSeverity, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });

    addAutoCollider(animGroup, { name: 'col_zombie_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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