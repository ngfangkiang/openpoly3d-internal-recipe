// Asset: scarecrow_straw | Pack: farm | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized straw scarecrow character with modular stitching and autumn design.

export const meta = {
    id: 'scarecrow_straw',
    name: 'Scarecrow Straw',
    pack: 'farm',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'scarecrow', 'farm', 'straw', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'autumn_harvest', options: ['autumn_harvest', 'pumpkin_field', 'crow_warden'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 1, min: 1, max: 3, step: 1 },
        hasScarf: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Autumn Harvest', values: { colorway: 'autumn_harvest', accentColor: '', buildWidth: 1.0, pauldronsTier: 1, hasScarf: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Lean Scarecrow', values: { colorway: 'autumn_harvest', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, hasScarf: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Warden', values: { colorway: 'pumpkin_field', accentColor: '', buildWidth: 1.18, pauldronsTier: 3, hasScarf: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Glowing Sentinel', values: { colorway: 'crow_warden', accentColor: '#FF9E2C', buildWidth: 1.0, pauldronsTier: 2, hasScarf: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Light Guardian', values: { colorway: 'pumpkin_field', accentColor: '#3FB950', buildWidth: 0.94, pauldronsTier: 2, hasScarf: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['wooden_farming_pitchfork', 'carved_pumpkin_helmet', 'glowing_crop_lantern', 'country_wooden_fence'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, bakeConvexEdgeHighlight, makeVinylHead, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidScarf, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['autumn_harvest', 'pumpkin_field', 'crow_warden'], 'autumn_harvest');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const hasScarf = options.hasScarf !== undefined ? Boolean(options.hasScarf) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, hasScarf, nightMode, scale: S });

    const PALETTES = {
        autumn_harvest: { shirt: '#B85D3B', trim: '#5A3A22', metal: '#D4A24C', skin: '#E2C285', hair: '#9C6B3F', gem: '#FF9E2C' },
        pumpkin_field: { shirt: '#56A846', trim: '#4A3525', metal: '#E6B84C', skin: '#F4C6A8', hair: '#6E4726', gem: '#FF8A80' },
        crow_warden: { shirt: '#2E384D', trim: '#1F2430', metal: '#525964', skin: '#EEF5FB', hair: '#3A414A', gem: '#00E5FF' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.autumn_harvest;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S, headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.34 * S * buildWidth, torsoD: 0.24 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S
    });

    // PBR Roughness & Materials matching Farm Straw Archetype
    const matSkin = makeMat('mat_scarecrow_straw', 'organic_skin', { color: pal.skin, roughness: 0.88, metalness: 0.02, microKind: 'woven_basket' }); // Straw body texture
    const matShirt = makeMat('mat_scarecrow_shirt', 'cloth_accent', { color: pal.shirt, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' }); // Rough stitching sackcloth
    const matLeather = makeMat('mat_scarecrow_leather', 'secondary_trim', { color: pal.trim, roughness: 0.74, metalness: 0.04, microKind: 'leather' }); // Patches and belts
    const matWood = makeMat('mat_scarecrow_wood', 'wood_natural', { color: pal.hair, roughness: 0.78, metalness: 0.03, microKind: 'wood' }); // Support beams
    const matMetal = makeMat('mat_scarecrow_metal', 'metal_hardware', { color: pal.metal, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.88 }); // Sewing pins and hinges
    const matGem = makeMat('mat_scarecrow_gem', 'emissive_core', {
        color: gemHex, roughness: 0.15, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.40 : 0.30,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.30, nightEmissive: gemHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.autumn_harvest;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_scarecrow_shirt) matByName.mat_scarecrow_shirt.color.set(p.shirt);
        if (matByName.mat_scarecrow_leather) matByName.mat_scarecrow_leather.color.set(p.trim);
        if (matByName.mat_scarecrow_wood) matByName.mat_scarecrow_wood.color.set(p.hair);
        if (matByName.mat_scarecrow_straw) matByName.mat_scarecrow_straw.color.set(p.skin);
        if (matByName.mat_scarecrow_gem) {
            matByName.mat_scarecrow_gem.color.set(g);
            setDayEmissive(matByName.mat_scarecrow_gem, g, 0.30);
            setNightEmissive(matByName.mat_scarecrow_gem, g, 1.40);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    // Pelvis & Support Post
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    // Torso (Straw core wrapped in sackcloth)
    const torsoMesh = markNamedPart(makeMesh('scarecrow_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    // Conformed Tattered Tunic / Shirt
    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, { clearance: 0.014 * S, thickness: 0.016 * S, hemFlare: 0.024 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('scarecrow_shirt', tunicGeo, matShirt)));
    tunicGeo.dispose();

    // Patchwork chest armor / decorative panel
    const chestPlateGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.50, L.torsoH * 0.92, { isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S });
    const chestPlate = markNamedPart(makeMesh('scarecrow_patch', chestPlateGeo, matLeather));
    chestPlate.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestPlate);
    chestPlateGeo.dispose();

    // Rope Waist belt
    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.06 * S, 0.14 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(makeMesh('scarecrow_rope_belt', beltGeo, matLeather));
    beltGeo.dispose();

    // Button Brooch / Gem
    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.002 * S);
    const buckle = makeMesh('scarecrow_button', makeRoundedBox(0.055 * S, 0.048 * S, 0.022 * S, 0.008 * S, 2, 2.6), matGem, false);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);

    // Neck Pole Support (Scarecrow post bridge)
    const neckMesh = makeMesh('neck_wooden_pole', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matWood);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    // Head (Sackcloth stuffed with straw)
    const headMesh = markNamedPart(makeMesh('scarecrow_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    // Button Eyes
    const rEye = 0.065 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, { radius: rEye, irisColor: gemHex, showLash: true, skinMat: matSkin });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });
    }
    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, { headH: L.headH, noseStyle: 'vinyl_button', mouthStyle: 'stoic_line' });

    // Straw Hat / Hairstyle (Protruding straw bits)
    const hair = buildStylizedHairstyle(L.headH, 'spiky_hero', matWood, { hasAhoge: false });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    // Arms & Wooden Spades
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matShirt, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);
        
        // Cuff stitch wraps
        arm.lowerAttachFrame.add(makeMesh(`cuff_${side}`, makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S }), matLeather));
        
        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S });
        
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        // Patch Shoulder Pads (Pauldrons)
        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.035 * S), 0], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 40] } : { z: [-40, 10] }
            });
            const pW = 0.12 * S * (0.85 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.13 * S, 0.022 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.13 * S), { oval: 0.72 }), 0.12);
            const pMesh = makeMesh(`pauldron_${side}`, pGeo, matLeather);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();
        }
    }

    // Legs & Boot covers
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
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matLeather, sole: matWood, hardware: matMetal }, { leg, soleH: L.soleH, scale: S });
    }

    // Optional Warm Scarf
    if (hasScarf) {
        buildHumanoidScarf(torsoSpec, trunk, matShirt, { scale: S, side: 'l', tasselMat: matMetal });
    }

    // Interface Sockets
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });

    // Auto Collider for physics boundary
    addAutoCollider(animGroup, { name: 'col_scarecrow_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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