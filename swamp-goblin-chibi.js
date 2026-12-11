// Asset: swamp_goblin_chibi | Pack: swamp_marsh | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'swamp_goblin_chibi',
    name: 'Swamp Goblin Chibi',
    pack: 'swamp_marsh',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'goblin', 'monster', 'swamp', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mossy_swamp', options: ['mossy_swamp', 'bog_crawler', 'acid_shaman'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.05, min: 0.90, max: 1.20, step: 0.05 },
        earSize: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.1 },
        pauldronsTier: { type: 'number', group: 'structure', default: 1, min: 1, max: 3, step: 1 },
        hasNoseRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Mossy Raider', values: { colorway: 'mossy_swamp', accentColor: '', buildWidth: 1.05, earSize: 1.0, pauldronsTier: 1, hasNoseRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Lean Runt', values: { colorway: 'bog_crawler', accentColor: '', buildWidth: 0.90, earSize: 0.8, pauldronsTier: 1, hasNoseRing: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Swamp Warchief', values: { colorway: 'acid_shaman', accentColor: '', buildWidth: 1.20, earSize: 1.3, pauldronsTier: 3, hasNoseRing: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Bog Shaman', values: { colorway: 'acid_shaman', accentColor: '#00E5FF', buildWidth: 1.05, earSize: 1.1, pauldronsTier: 2, hasNoseRing: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Asymmetric Hunter', values: { colorway: 'bog_crawler', accentColor: '#FF9E2C', buildWidth: 0.95, earSize: 1.2, pauldronsTier: 2, hasNoseRing: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['goblin_crude_dagger', 'swamp_bone_shield', 'bog_gas_lantern', 'swamp_mud_hut'],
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

    const colorway = pick(options.colorway, ['mossy_swamp', 'bog_crawler', 'acid_shaman'], 'mossy_swamp');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.20, 1.05);
    const earSize = clamp(options.earSize, 0.8, 1.3, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const hasNoseRing = options.hasNoseRing !== undefined ? Boolean(options.hasNoseRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, earSize, pauldronsTier, hasNoseRing, nightMode, scale: S });

    const PALETTES = {
        mossy_swamp: { skin: '#56A846', tunic: '#5A3A22', trim: '#3A414A', metal: '#D4A24C', hair: '#3B2820', gem: '#FF9E2C' },
        bog_crawler: { skin: '#3B8C5A', tunic: '#1F2430', trim: '#2E333B', metal: '#8E99A8', hair: '#262A34', gem: '#00E5FF' },
        acid_shaman: { skin: '#80B336', tunic: '#4A3525', trim: '#525964', metal: '#E6B84C', hair: '#FF3B6B', gem: '#FF3B6B' }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.mossy_swamp;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S, headH: 0.40 * S, headRx: 0.23 * S, headRz: 0.22 * S,
        torsoH: 0.42 * S, torsoW: 0.36 * S * buildWidth, torsoD: 0.26 * S,
        hipY: 0.62 * S, torsoLocalY: 0.06 * S, chestLocalY: 0.16 * S, neckLocalY: 0.43 * S,
        shoulderLocalY: 0.35 * S, shoulderHalfW: 0.205 * S * buildWidth,
        upperArmLen: 0.23 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.10 * S * buildWidth, upperLegLen: 0.28 * S, lowerLegLen: 0.28 * S, soleH: 0.040 * S
    });

    const matSkin = makeMat('mat_char_skin', 'organic_skin', { color: pal.skin, roughness: 0.48, metalness: 0.02, microKind: 'scales' });
    const matTunic = makeMat('mat_char_tunic', 'cloth_accent', { color: pal.tunic, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_char_leather', 'secondary_trim', { color: pal.trim, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_char_metal', 'metal_hardware', { color: pal.metal, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, hdrClearcoat: 0.25 });
    const matHair = makeMat('mat_char_hair', 'primary_surface', { color: pal.hair, roughness: 0.50, metalness: 0.04, aoBottom: 0.70 });
    const matGem = makeMat('mat_char_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.15,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.4 : 0.2,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.2, nightEmissive: gemHex, nightEmissiveIntensity: 1.4, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mossy_swamp;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_char_skin) matByName.mat_char_skin.color.set(p.skin);
        if (matByName.mat_char_tunic) matByName.mat_char_tunic.color.set(p.tunic);
        if (matByName.mat_char_leather) matByName.mat_char_leather.color.set(p.trim);
        if (matByName.mat_char_metal) matByName.mat_char_metal.color.set(p.metal);
        if (matByName.mat_char_gem) {
            matByName.mat_char_gem.color.set(g);
            setDayEmissive(matByName.mat_char_gem, g, 0.2);
            setNightEmissive(matByName.mat_char_gem, g, 1.4);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.065 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.12 * S, Math.max(hipSlice.rz * 2, 0.22 * S), 0.04 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.02 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.01 * S, L.torsoH * 0.90, { clearance: 0.012 * S, thickness: 0.015 * S, hemFlare: 0.024 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_tunic', tunicGeo, matTunic)));
    tunicGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.04 * S, 0.12 * S, { overOuterGarment: true, thickness: 0.018 * S });
    trunk.torsoPivot.add(makeMesh('char_belt', beltGeo, matLeather));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.08 * S, 0, 0.002 * S);
    const buckle = makeMesh('char_belt_buckle', makeRoundedBox(0.05 * S, 0.045 * S, 0.02 * S, 0.006 * S, 2, 2.6), matMetal);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.06 * S, 0.066 * S, 0.10 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.01 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.07 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, { radius: rEye, irisColor: gemHex, showLash: true, skinMat: matSkin });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 24, elevationDeg: -2, normalOffset: -rEye * 0.20 });
    }

    const facialRes = buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH,
        noseStyle: 'feral_snout',
        mouthStyle: 'tusked_jaw'
    });

    if (hasNoseRing && facialRes.noseMesh) {
        const noseRingGeo = new THREE.TorusGeometry(0.02 * S, 0.006 * S, 6, 12);
        const noseRing = makeMesh('char_nose_ring', noseRingGeo, matMetal);
        noseRing.position.set(0, -0.01 * S, 0.025 * S);
        facialRes.noseMesh.add(noseRing);
    }

    const rightEarPivot = mountPivotAtLocal('ear_r_pivot', trunk.headPivot, [-L.headRx * 0.95, L.headH * 0.42, 0], {
        role: 'ear_hinge', order: 'XYZ', axes: ['y', 'z'],
        limitsDeg: { y: [-20, 20], z: [-20, 20] }
    });
    const earW = 0.16 * S * earSize;
    const earH = 0.06 * S * earSize;
    const rightEarGeo = makeCurvedPatch(earW, earH, 0.015 * S, 2.5, 1.2, { oval: 0.65 });
    const rightEar = makeMesh('ear_r', rightEarGeo, matSkin);
    rightEar.rotation.set(0.1, -Math.PI * 0.6, -0.2);
    rightEar.position.set(-earW * 0.45, 0, 0);
    rightEarPivot.add(rightEar);

    const leftEarPivot = mountPivotAtLocal('ear_l_pivot', trunk.headPivot, [L.headRx * 0.95, L.headH * 0.42, 0], {
        role: 'ear_hinge', order: 'XYZ', axes: ['y', 'z'],
        limitsDeg: { y: [-20, 20], z: [-20, 20] }
    });
    const leftEarGeo = makeCurvedPatch(earW, earH, 0.015 * S, 2.5, 1.2, { oval: 0.65 });
    const leftEar = makeMesh('ear_l', leftEarGeo, matSkin);
    leftEar.rotation.set(0.1, Math.PI * 0.6, 0.2);
    leftEar.position.set(earW * 0.45, 0, 0);
    leftEarPivot.add(leftEar);

    const hair = buildStylizedHairstyle(L.headH, 'mohawk', matHair);
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matTunic, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.060 * S, rJoint: 0.050 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        arm.lowerAttachFrame.add(makeMesh(`bracer_${side}`, makeConformedLimbCuff(arm, { clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.005 * S }), matLeather));

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S });

        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.012 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.03 * S), 0], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 40] } : { z: [-40, 10] }
            });
            const pW = 0.11 * S * (0.85 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.12 * S, 0.02 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.12 * S), { oval: 0.72 }), 0.12);
            const pMesh = makeMesh(`pauldron_${side}`, pGeo, matMetal);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            pMesh.position.set(sgn * (pW * 0.34), 0.02 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matLeather, sole: matHair, hardware: matMetal }, { leg, soleH: L.soleH, scale: S });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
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