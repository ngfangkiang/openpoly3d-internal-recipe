// Asset: articulated_retail_mannequin | Pack: retail_shop | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'articulated_retail_mannequin',
    name: 'Articulated Retail Mannequin',
    pack: 'retail_shop',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'mannequin', 'interior', 'retail_shop', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'matte_porcelain', options: ['matte_porcelain', 'brushed_chrome', 'glossy_obsidian', 'warm_terracotta'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 0.94, min: 0.82, max: 1.12, step: 0.06 },
        standStyle: { type: 'select', group: 'structure', default: 'chrome_disc', options: ['none', 'chrome_disc', 'square_oak'] },
        hasWig: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Studio Porcelain', values: { colorway: 'matte_porcelain', accentColor: '', buildWidth: 0.94, standStyle: 'chrome_disc', hasWig: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minimalist Bronze', values: { colorway: 'warm_terracotta', accentColor: '', buildWidth: 0.82, standStyle: 'none', hasWig: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Chromium', values: { colorway: 'brushed_chrome', accentColor: '', buildWidth: 1.06, standStyle: 'chrome_disc', hasWig: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Neon Cyberpunk', values: { colorway: 'glossy_obsidian', accentColor: '#00E5FF', buildWidth: 0.94, standStyle: 'chrome_disc', hasWig: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Retro Boutique', values: { colorway: 'warm_terracotta', accentColor: '#FF9E2C', buildWidth: 0.88, standStyle: 'square_oak', hasWig: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['clothing_display_rack', 'boutique_shopping_bag', 'pedestal_acrylic_set', 'retail_checkout_counter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, bakeConvexEdgeHighlight, makeVinylHead, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['matte_porcelain', 'brushed_chrome', 'glossy_obsidian', 'warm_terracotta'], 'matte_porcelain');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.82, 1.12, 0.94);
    const standStyle = pick(options.standStyle, ['none', 'chrome_disc', 'square_oak'], 'chrome_disc');
    const hasWig = options.hasWig !== undefined ? Boolean(options.hasWig) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, standStyle, hasWig, nightMode, scale: S });

    // Stylized retail/gallery material setups with high-quality roughness/metallic contrasts
    const PALETTES = {
        matte_porcelain: { skin: '#F5F5F7', joints: '#D1D1D6', trim: '#1C1C1E', accent: '#FF2D55' },
        brushed_chrome: { skin: '#AEB3B7', joints: '#E5E5EA', trim: '#555A60', accent: '#FF9500' },
        glossy_obsidian: { skin: '#1C1C1E', joints: '#3A3A3C', trim: '#D1D1D6', accent: '#00E5FF' },
        warm_terracotta: { skin: '#D49E85', joints: '#8A5E4D', trim: '#4E3629', accent: '#FF9E2C' }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.matte_porcelain;
    const accentHex = resolveHex(accentColor, pal.accent);

    const L = strictLayout({
        S, headH: 0.40 * S, headRx: 0.20 * S, headRz: 0.19 * S,
        torsoH: 0.45 * S, torsoW: 0.32 * S * buildWidth, torsoD: 0.22 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.46 * S,
        shoulderLocalY: 0.38 * S, shoulderHalfW: 0.18 * S * buildWidth,
        upperArmLen: 0.23 * S, lowerArmLen: 0.22 * S,
        hipSpreadX: 0.09 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.04 * S
    });

    // PBR Material Configurations
    const matSkin = makeMat('mat_mannequin_skin', 'organic_skin', {
        color: pal.skin,
        roughness: colorway === 'glossy_obsidian' ? 0.08 : (colorway === 'brushed_chrome' ? 0.25 : 0.88),
        metalness: colorway === 'brushed_chrome' ? 0.82 : 0.02,
        hdrMetalness: colorway === 'brushed_chrome' ? 0.92 : 0.0,
        hdrClearcoat: colorway === 'glossy_obsidian' ? 0.85 : 0.0
    });

    const matJoints = makeMat('mat_mannequin_joints', 'metal_hardware', {
        color: pal.joints,
        roughness: 0.28,
        metalness: 0.75,
        hdrMetalness: 0.88,
        hdrClearcoat: 0.30
    });

    const matTrim = makeMat('mat_mannequin_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.45,
        metalness: 0.05
    });

    const matAccent = makeMat('mat_mannequin_accent', 'emissive_core', {
        color: accentHex,
        roughness: 0.15,
        metalness: 0.10,
        emissive: accentHex,
        emissiveIntensity: nightMode ? 1.5 : 0.1,
        dayEmissive: accentHex,
        dayEmissiveIntensity: 0.1,
        nightEmissive: accentHex,
        nightEmissiveIntensity: 1.5,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.matte_porcelain;
        const a = rHex(applied.accentColor, p.accent);
        
        if (matByName.mat_mannequin_skin) {
            matByName.mat_mannequin_skin.color.set(p.skin);
            matByName.mat_mannequin_skin.roughness = applied.colorway === 'glossy_obsidian' ? 0.08 : (applied.colorway === 'brushed_chrome' ? 0.25 : 0.88);
            matByName.mat_mannequin_skin.metalness = applied.colorway === 'brushed_chrome' ? 0.82 : 0.02;
        }
        if (matByName.mat_mannequin_joints) matByName.mat_mannequin_joints.color.set(p.joints);
        if (matByName.mat_mannequin_trim) matByName.mat_mannequin_trim.color.set(p.trim);
        if (matByName.mat_mannequin_accent) {
            matByName.mat_mannequin_accent.color.set(a);
            setDayEmissive(matByName.mat_mannequin_accent, a, 0.1);
            setNightEmissive(matByName.mat_mannequin_accent, a, 1.5);
        }
    });

    // Rigid Skinning Skeleton initialization
    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: 'standard_15', useBones: true });

    // Base Stand Assembly (Adds ground anchor context to the display piece)
    if (standStyle !== 'none') {
        const isWood = standStyle === 'square_oak';
        const matStand = isWood ? matTrim : matJoints;
        
        let standGeo;
        if (isWood) {
            standGeo = makeRoundedBox(0.48 * S, 0.024 * S, 0.48 * S, 0.008 * S, 2, 2.0);
        } else {
            // Chrome disc design
            standGeo = new THREE.CylinderGeometry(0.24 * S, 0.24 * S, 0.016 * S, 24);
        }
        
        const standMesh = makeMesh('mannequin_base_plate', standGeo, matStand);
        // Elevate slightly above grid floor to avoid z-fighting
        standMesh.position.set(0, isWood ? 0.012 * S : 0.008 * S, 0);
        animGroup.add(standMesh);
        standGeo.dispose();

        // Structural support mounting rods behind the ankles
        for (const sideOffset of [-0.07 * S * buildWidth, 0.07 * S * buildWidth]) {
            const rodGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.38 * S, 8);
            const rodMesh = makeMesh('support_rod', rodGeo, matJoints);
            rodMesh.position.set(sideOffset, 0.19 * S, -0.06 * S);
            animGroup.add(rodMesh);
            rodGeo.dispose();
        }
    }

    // Pelvis/Hips sculpting
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.065 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.13 * S, Math.max(hipSlice.rz * 2, 0.19 * S), 0.04 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matSkin);
    pelvisWrap.position.set(0, 0.02 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    // Sculpted Torso
    const torsoMesh = markNamedPart(makeMesh('mannequin_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    // Dynamic waist band/accent separator (represents design panelling)
    const waistbandGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.09 * S, { overOuterGarment: true, thickness: 0.006 * S });
    trunk.torsoPivot.add(makeMesh('waist_band', waistbandGeo, matJoints));
    waistbandGeo.dispose();

    // Central core accent emblem/brand label on chest
    const chestPlateGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.65, L.torsoH * 0.75, { isArmorPlate: true, clearance: 0.004 * S, thickness: 0.004 * S });
    const chestEmblem = makeMesh('chest_emblem', chestPlateGeo, matAccent);
    chestEmblem.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestEmblem);
    chestPlateGeo.dispose();

    // Neck Column
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.052 * S, 0.058 * S, 0.10 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.012 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    // Stylized Featureless Retail Head
    const headMesh = markNamedPart(makeMesh('mannequin_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    // Aesthetic stylized featureless glass eyes
    const rEye = 0.055 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, { radius: rEye, irisColor: accentHex, showLash: false, skinMat: matSkin });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 20, elevationDeg: -2, normalOffset: -rEye * 0.18 });
    }

    // Optional modular retail boutique wig style
    if (hasWig) {
        const hair = buildStylizedHairstyle(L.headH, 'bob_cut', matTrim, { hasAhoge: false });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);
    }

    // Arm Assemblies with explicit segmented joints
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        
        // Segmented upper/lower arm limb
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.055 * S, rJoint: 0.045 * S, rEnd: 0.038 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 18, lowerBendXDeg: -10,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        // Shoulder Joint Cup
        const jointCapGeo = new THREE.SphereGeometry(0.052 * S, 12, 10);
        const jointCap = makeMesh(`shoulder_joint_${side}`, jointCapGeo, matJoints);
        jointCap.position.set(sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0);
        trunk.upperTorsoHost.add(jointCap);
        jointCapGeo.dispose();

        // Articulation elbow cuff
        arm.lowerAttachFrame.add(makeMesh(`elbow_hinge_${side}`, makeConformedLimbCuff(arm, { clearance: 0.008 * S, flareTop: 0.004 * S, flareBot: 0.004 * S }), matJoints));

        // Mitten-style hands representing classic abstract store figures
        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S });

        // Accessory tags to hold apparel props
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'tool'] : ['shield', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });
    }

    // Leg Assemblies
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;

        const leg = makeSkinnedLimb(`leg_${side}`, matSkin, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.065 * S, rJoint: 0.054 * S, rEnd: 0.045 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        // Hip Articulation Cap
        const hipJointGeo = new THREE.SphereGeometry(0.06 * S, 12, 10);
        const hipJoint = makeMesh(`hip_joint_${side}`, hipJointGeo, matJoints);
        hipJoint.position.set(sgn * L.hipSpreadX, 0.02 * S, 0);
        trunk.hipsPivot.add(hipJoint);
        hipJointGeo.dispose();

        // Segmented Knee Band
        leg.lowerAttachFrame.add(makeMesh(`knee_hinge_${side}`, makeConformedLimbCuff(leg, { clearance: 0.008 * S, flareTop: 0.004 * S, flareBot: 0.004 * S }), matJoints));

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        
        // Blocky boots representing abstract wedge platforms/feet for solid standing support
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matSkin, sole: matTrim, hardware: matJoints }, { leg, soleH: L.soleH, scale: S });
    }

    // Standard high-level sockets
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.10 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier: 1, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });

    addAutoCollider(animGroup, { name: 'col_mannequin_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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