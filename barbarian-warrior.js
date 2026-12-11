// Asset: barbarian_warrior | Pack: character_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'barbarian_warrior',
    name: 'Barbarian Warrior',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'barbarian', 'fantasy', 'vinyl_chibi', 'warrior'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tribal_chieftain', options: ['tribal_chieftain', 'frost_giant_slayer', 'blood_arena_champion'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.18, min: 1.0, max: 1.28, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasCape: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tribal Chieftain', values: { colorway: 'tribal_chieftain', accentColor: '', buildWidth: 1.18, pauldronsTier: 2, hasCape: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Agile Berserker', values: { colorway: 'blood_arena_champion', accentColor: '', buildWidth: 1.0, pauldronsTier: 1, hasCape: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Warchief', values: { colorway: 'tribal_chieftain', accentColor: '#FF9E2C', buildWidth: 1.28, pauldronsTier: 3, hasCape: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Rage Incarnate', values: { colorway: 'blood_arena_champion', accentColor: '#FF3B6B', buildWidth: 1.22, pauldronsTier: 3, hasCape: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Frost Slayer', values: { colorway: 'frost_giant_slayer', accentColor: '#00E5FF', buildWidth: 1.10, pauldronsTier: 1, hasCape: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['barbarian_battle_axe', 'heavy_barbarian_shield', 'tribal_war_drum', 'barbarian_outpost_tent'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, bakeConvexEdgeHighlight, makeVinylHead, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidCape, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tribal_chieftain', 'frost_giant_slayer', 'blood_arena_champion'], 'tribal_chieftain');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.0, 1.28, 1.18);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const hasCape = options.hasCape !== undefined ? Boolean(options.hasCape) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, hasCape, nightMode, scale: S });

    const PALETTES = {
        tribal_chieftain: { vest: '#5A3A22', trim: '#9C6B3F', metal: '#D4A24C', skin: '#F4C6A8', hair: '#3B2820', gem: '#FF9E2C' },
        frost_giant_slayer: { vest: '#2E333B', trim: '#525964', metal: '#B8C4D0', skin: '#E1E7ED', hair: '#EEF5FB', gem: '#00E5FF' },
        blood_arena_champion: { vest: '#3A414A', trim: '#C93B4B', metal: '#3A414A', skin: '#E8BCA0', hair: '#262A34', gem: '#FF3B6B' }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.tribal_chieftain;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S, headH: 0.44 * S, headRx: 0.23 * S, headRz: 0.21 * S,
        torsoH: 0.45 * S, torsoW: 0.36 * S * buildWidth, torsoD: 0.26 * S,
        hipY: 0.66 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.46 * S,
        shoulderLocalY: 0.38 * S, shoulderHalfW: 0.205 * S * buildWidth,
        upperArmLen: 0.23 * S, lowerArmLen: 0.22 * S,
        hipSpreadX: 0.10 * S * buildWidth, upperLegLen: 0.31 * S, lowerLegLen: 0.31 * S, soleH: 0.046 * S
    });

    const matSkin = makeMat('mat_barb_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matVest = makeMat('mat_barb_vest', 'cloth_accent', { color: pal.vest, roughness: 0.78, metalness: 0.04, microKind: 'leather' });
    const matLeather = makeMat('mat_barb_leather', 'secondary_trim', { color: pal.trim, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_barb_metal', 'metal_hardware', { color: pal.metal, roughness: 0.28, metalness: 0.58, hdrMetalness: 0.88, hdrClearcoat: 0.25 });
    const matHair = makeMat('mat_barb_hair', 'primary_surface', { color: pal.hair, roughness: 0.50, metalness: 0.04, aoBottom: 0.72 });
    const matGem = makeMat('mat_barb_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.15,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.50 : 0.30,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.30, nightEmissive: gemHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tribal_chieftain;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_barb_vest) matByName.mat_barb_vest.color.set(p.vest);
        if (matByName.mat_barb_leather) matByName.mat_barb_leather.color.set(p.trim);
        if (matByName.mat_barb_metal) matByName.mat_barb_metal.color.set(p.metal);
        if (matByName.mat_barb_skin) matByName.mat_barb_skin.color.set(p.skin);
        if (matByName.mat_barb_hair) matByName.mat_barb_hair.color.set(p.hair);
        if (matByName.mat_barb_gem) {
            matByName.mat_barb_gem.color.set(g);
            setDayEmissive(matByName.mat_barb_gem, g, 0.30);
            setNightEmissive(matByName.mat_barb_gem, g, 1.50);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    
    // Pelvis / Kilt Area
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.070 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.15 * S, Math.max(hipSlice.rz * 2, 0.22 * S), 0.045 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    // Sculpted Barbarian Torso (V-Shape build)
    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    // Open Leather Vest (Armor Shell)
    const vestGeo = makeConformedGarmentShell(torsoSpec, 0.04 * S, L.torsoH * 0.94, { clearance: 0.016 * S, thickness: 0.018 * S, openFrontDeg: 48, lapelFlare: 0.012 * S, hemFlare: 0.024 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_vest', vestGeo, matVest)));
    vestGeo.dispose();

    // Heavy Spiked Belt
    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.15 * S, { overOuterGarment: true, thickness: 0.020 * S });
    const beltMesh = makeMesh('char_belt', beltGeo, matLeather);
    trunk.torsoPivot.add(beltMesh);
    beltGeo.dispose();

    // Belt Buckle (Bronze Emblem)
    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.003 * S);
    const buckle = makeMesh('char_belt_buckle', makeRoundedBox(0.065 * S, 0.055 * S, 0.024 * S, 0.010 * S, 2, 2.6), matMetal, false);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);

    // Asymmetric Shoulder Strap (Harness for Weapon Backmount)
    const strapGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.40, L.torsoH * 0.85, { isTrimBand: true, thickness: 0.012 * S });
    const strapMesh = makeMesh('char_harness_strap', strapGeo, matLeather);
    strapMesh.rotation.set(0.12, 0, 0.24); // Diagonal offset
    trunk.torsoPivot.add(strapMesh);
    strapGeo.dispose();

    // Spikes on Harness (Tertiary detail)
    const spikeGeo = new THREE.ConeGeometry(0.012 * S, 0.035 * S, 6);
    spikeGeo.rotateX(Math.PI * 0.5);
    const hPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.65, -0.4, 0.015 * S);
    const spike = makeMesh('harness_spike_1', spikeGeo, matMetal);
    spike.position.set(hPos[0], hPos[1], hPos[2]);
    spike.lookAt(new THREE.Vector3(hPos[0] * 1.5, hPos[1], hPos[2] * 1.5));
    trunk.torsoPivot.add(spike);
    spikeGeo.dispose();

    // Neck Column
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.060 * S, 0.066 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    // Head
    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    // Eyes
    const rEye = 0.065 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, { radius: rEye, irisColor: gemHex, showLash: true, skinMat: matSkin });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });
    }
    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, { headH: L.headH, noseStyle: 'chiseled_bridge', mouthStyle: 'stoic_line' });

    // Mohawk / Topknot Barbarian Hairstyle
    const hair = buildStylizedHairstyle(L.headH, 'mohawk', matHair, { hasAhoge: false, claspMat: matMetal });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    // Limbs and Arms
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, { // Bare muscular arms
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.064 * S, rJoint: 0.052 * S, rEnd: 0.046 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 24, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        // Leather Wrist Bracers (Cuffs)
        arm.lowerAttachFrame.add(makeMesh(`bracer_${side}`, makeConformedLimbCuff(arm, { clearance: 0.016 * S, flareTop: 0.012 * S, flareBot: 0.008 * S }), matLeather));

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S });
        
        // Weapon sockets
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        // Asymmetric Shoulder Pauldron (Left shoulder armored, Right bare for combat mobility)
        if (pauldronsTier >= 2 && side === 'l') {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.035 * S), 0], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: { z: [-10, 40] }
            });
            const pW = 0.13 * S * (0.85 + pauldronsTier * 0.15);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.14 * S, 0.024 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.14 * S), { oval: 0.72 }), 0.12);
            const pMesh = makeMesh(`pauldron_${side}`, pGeo, matMetal);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            // Spike on left Pauldron
            const pSpikeGeo = new THREE.ConeGeometry(0.015 * S, 0.05 * S, 6);
            pSpikeGeo.rotateX(-Math.PI * 0.5);
            const pSpike = makeMesh(`pauldron_spike_${side}`, pSpikeGeo, matMetal);
            pSpike.position.set(sgn * (pW * 0.34), 0.05 * S, 0.02 * S);
            pPivot.add(pSpike);
            pSpikeGeo.dispose();
        }
    }

    // Legs and Boots
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matSkin, { // Muscular bare thighs
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.072 * S, rJoint: 0.058 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        // Fur-trimmed boots
        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matLeather, sole: matVest, hardware: matMetal }, { leg, soleH: L.soleH, scale: S });
    }

    // Optional Fur Cloak (Skinned Cape)
    if (hasCape) {
        buildHumanoidCape(torsoSpec, trunk, matVest, { scale: S, style: 'fur_collar_cape', length: 0.65 * S, flareZ: -0.12 * S, claspMat: matMetal });
    }

    // Standard Sockets
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });

    // Rigid body collider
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