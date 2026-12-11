// Asset: vinyl_chibi_ninja | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'vinyl_chibi_ninja',
    name: 'Vinyl Chibi Ninja',
    pack: 'feudal_japan',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'ninja', 'shinobi', 'feudal_japan', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'shadow_clan', options: ['shadow_clan', 'forest_shinobi', 'crimson_fury'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.90, max: 1.15, step: 0.05 },
        armoredTier: { type: 'number', group: 'structure', default: 1, min: 1, max: 3, step: 1 },
        hasScarf: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Shadow Clan Shinobi', values: { colorway: 'shadow_clan', accentColor: '', buildWidth: 1.0, armoredTier: 1, hasScarf: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Lean Scout', values: { colorway: 'forest_shinobi', accentColor: '', buildWidth: 0.90, armoredTier: 1, hasScarf: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Iron Shinobi Elite', values: { colorway: 'crimson_fury', accentColor: '', buildWidth: 1.15, armoredTier: 3, hasScarf: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Infiltrator', values: { colorway: 'shadow_clan', accentColor: '#00E5FF', buildWidth: 1.0, armoredTier: 2, hasScarf: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ronin Renegade', values: { colorway: 'forest_shinobi', accentColor: '#FF9E2C', buildWidth: 1.0, armoredTier: 2, hasScarf: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['shinobi_kunai', 'ninja_smokebomb', 'bamboo_dojo_diorama', 'torii_gate_shrine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, bakeConvexEdgeHighlight, makeVinylHead, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        buildStylizedEye, buildHumanoidFacialFeatures,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidScarf, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['shadow_clan', 'forest_shinobi', 'crimson_fury'], 'shadow_clan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.15, 1.0);
    const armoredTier = clampInt(options.armoredTier, 1, 3, 1);
    const hasScarf = options.hasScarf !== undefined ? Boolean(options.hasScarf) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, armoredTier, hasScarf, nightMode, scale: S });

    const PALETTES = {
        shadow_clan: { tunic: '#252930', trim: '#3A414A', metal: '#8F9AA5', skin: '#FFF6E5', hair: '#1A1C20', gem: '#FF3B6B' },
        forest_shinobi: { tunic: '#2E5039', trim: '#5A3A22', metal: '#D4A24C', skin: '#F4C6A8', hair: '#3E2A1F', gem: '#56A846' },
        crimson_fury: { tunic: '#8E282E', trim: '#1F2430', metal: '#B8C4D0', skin: '#EEF5FB', hair: '#2E333B', gem: '#FF9E2C' }
    };
    
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.shadow_clan;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S, headH: 0.40 * S, headRx: 0.22 * S, headRz: 0.21 * S,
        torsoH: 0.42 * S, torsoW: 0.32 * S * buildWidth, torsoD: 0.22 * S,
        hipY: 0.65 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.43 * S,
        shoulderLocalY: 0.35 * S, shoulderHalfW: 0.185 * S * buildWidth,
        upperArmLen: 0.20 * S, lowerArmLen: 0.19 * S,
        hipSpreadX: 0.09 * S * buildWidth, upperLegLen: 0.30 * S, lowerLegLen: 0.30 * S, soleH: 0.04 * S
    });

    const matSkin = makeMat('mat_char_skin', 'organic_skin', { color: pal.skin, roughness: 0.42, metalness: 0.02 });
    const matTunic = makeMat('mat_char_tunic', 'primary_surface', { color: pal.tunic, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matTrim = makeMat('mat_char_trim', 'secondary_trim', { color: pal.trim, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_char_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90 });
    const matHair = makeMat('mat_char_hair', 'cloth_accent', { color: pal.hair, roughness: 0.50, metalness: 0.04 });
    const matGem = makeMat('mat_char_gem', 'emissive_core', {
        color: gemHex, roughness: 0.15, metalness: 0.15,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.40 : 0.20,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.20, nightEmissive: gemHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.shadow_clan;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_char_tunic) matByName.mat_char_tunic.color.set(p.tunic);
        if (matByName.mat_char_trim) matByName.mat_char_trim.color.set(p.trim);
        if (matByName.mat_char_metal) matByName.mat_char_metal.color.set(p.metal);
        if (matByName.mat_char_hair) matByName.mat_char_hair.color.set(p.hair);
        if (matByName.mat_char_gem) {
            matByName.mat_char_gem.color.set(g);
            setDayEmissive(matByName.mat_char_gem, g, 0.20);
            setNightEmissive(matByName.mat_char_gem, g, 1.40);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.065 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.12 * S, Math.max(hipSlice.rz * 2, 0.18 * S), 0.04 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matTrim);
    pelvisWrap.position.set(0, 0.02 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matTrim));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.92, { clearance: 0.012 * S, thickness: 0.014 * S, hemFlare: 0.02 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_tunic', tunicGeo, matTunic)));
    tunicGeo.dispose();

    if (armoredTier >= 2) {
        const plateGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.40, L.torsoH * 0.88, { isArmorPlate: true, clearance: 0.008 * S, thickness: 0.016 * S });
        const breastPlate = markNamedPart(makeMesh('char_breast_plate', plateGeo, matMetal));
        breastPlate.position.set(0, trunk.toUpperTorsoY(0), 0);
        trunk.upperTorsoHost.add(breastPlate);
        plateGeo.dispose();
    }

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.12 * S, { overOuterGarment: true, thickness: 0.015 * S });
    trunk.torsoPivot.add(makeMesh('char_belt', beltGeo, matTrim));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.08 * S, 0, 0.002 * S);
    const buckle = makeMesh('char_belt_buckle', makeRoundedBox(0.05 * S, 0.04 * S, 0.02 * S, 0.006 * S, 2, 2.6), matGem, false);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.054 * S, 0.06 * S, 0.10 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.01 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    // Kain Penutup Muka (Ninja Mask) bawah mata
    const maskGeo = makeRoundedBox(L.headRx * 2.05, L.headH * 0.48, L.headRz * 2.05, 0.02 * S, 2, 2);
    const ninjaMask = makeMesh('ninja_mask', maskGeo, matTunic);
    ninjaMask.position.set(0, -L.headH * 0.12, 0.004 * S);
    headMesh.add(ninjaMask);
    maskGeo.dispose();

    const rEye = 0.062 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, { radius: rEye, irisColor: gemHex, showLash: false, skinMat: matSkin });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 20, elevationDeg: 2, normalOffset: -rEye * 0.20 });
    }
    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, { headH: L.headH, noseStyle: 'flat_chibi', mouthStyle: 'neutral_slit' });

    // Shinobi Headband
    const bandGeo = makeRoundedBox(L.headRx * 2.08, 0.07 * S, L.headRz * 2.08, 0.01 * S, 2, 2);
    const headband = makeMesh('ninja_headband', bandGeo, matHair);
    headband.position.set(0, L.headH * 0.18, 0);
    headMesh.add(headband);
    bandGeo.dispose();

    const plateForehead = makeMesh('headband_plate', makeRoundedBox(0.08 * S, 0.04 * S, 0.012 * S, 0.004 * S, 2, 2), matMetal);
    plateForehead.position.set(0, 0, L.headRz * 1.04);
    headband.add(plateForehead);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matTunic, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.055 * S, rJoint: 0.045 * S, rEnd: 0.04 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 15, lowerBendXDeg: -10,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);
        arm.lowerAttachFrame.add(makeMesh(`shinobi_bracer_${side}`, makeConformedLimbCuff(arm, { clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.005 * S }), matTrim));
        
        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'tool'] : ['shield', 'weapon_melee', 'tool']
        });

        if (armoredTier >= 2) {
            const pPivot = mountPivotAtLocal(`shoulder_armor_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.01 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.03 * S), 0], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-8, 35] } : { z: [-35, 8] }
            });
            const pW = 0.10 * S * (0.85 + armoredTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.12 * S, 0.02 * S, 2.5 / Math.max(0.04, pW), 1.2 / Math.max(0.04, 0.12 * S), { oval: 0.65 }), 0.10);
            const pMesh = makeMesh(`shoulder_armor_${side}`, pGeo, matMetal);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.35);
            pMesh.position.set(sgn * (pW * 0.32), 0.02 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matTunic, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.065 * S, rJoint: 0.052 * S, rEnd: 0.045 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);
        
        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matTrim, sole: matHair, hardware: matMetal }, { leg, soleH: L.soleH, scale: S });
    }

    if (hasScarf) {
        buildHumanoidScarf(torsoSpec, trunk, matHair, { scale: S, side: 'r', tasselMat: matMetal });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.10 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.50], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, armoredTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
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