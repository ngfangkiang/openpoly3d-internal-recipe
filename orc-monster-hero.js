// Asset: orc_monster_hero | Pack: character_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'orc_monster_hero',
    name: 'Orc Monster Hero',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'orc', 'monster', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'iron_clans', options: ['iron_clans', 'swamp_brute', 'blood_gore'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.22, min: 1.12, max: 1.34, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasTusks: { type: 'boolean', group: 'structure', default: true },
        hasCape: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Iron Chieftain', values: { colorway: 'iron_clans', accentColor: '', buildWidth: 1.22, pauldronsTier: 2, hasTusks: true, hasCape: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scrappy Brute', values: { colorway: 'swamp_brute', accentColor: '', buildWidth: 1.12, pauldronsTier: 1, hasTusks: true, hasCape: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Warlord Behemoth', values: { colorway: 'blood_gore', accentColor: '', buildWidth: 1.34, pauldronsTier: 3, hasTusks: true, hasCape: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Shadow Berserker', values: { colorway: 'iron_clans', accentColor: '#FF3B6B', buildWidth: 1.22, pauldronsTier: 2, hasTusks: true, hasCape: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Pit Gladiator', values: { colorway: 'blood_gore', accentColor: '#FF9E2C', buildWidth: 1.28, pauldronsTier: 1, hasTusks: false, hasCape: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['orc_chieftain_axe', 'spiked_bone_shield', 'dungeon_weapon_rack', 'barbarian_gladiator_pit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, bakeConvexEdgeHighlight, makeVinylHead, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle, buildHumanoidCape,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['iron_clans', 'swamp_brute', 'blood_gore'], 'iron_clans');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.12, 1.34, 1.22);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const hasTusks = options.hasTusks !== undefined ? Boolean(options.hasTusks) : true;
    const hasCape = options.hasCape !== undefined ? Boolean(options.hasCape) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, hasTusks, hasCape, nightMode, scale: S });

    // 60-30-10 Color Scheme
    const PALETTES = {
        iron_clans: { tunic: '#3A414A', trim: '#5A3A22', metal: '#B8C4D0', skin: '#56A846', hair: '#262A34', gem: '#FF9E2C' },
        swamp_brute: { tunic: '#2E6F40', trim: '#4A3525', metal: '#D4A24C', skin: '#2E6F40', hair: '#3B2820', gem: '#00E5FF' },
        blood_gore: { tunic: '#C93B4B', trim: '#1F2430', metal: '#3A414A', skin: '#7A828E', hair: '#232732', gem: '#FF3B6B' }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.iron_clans;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S, headH: 0.44 * S, headRx: 0.23 * S, headRz: 0.21 * S,
        torsoH: 0.45 * S, torsoW: 0.38 * S * buildWidth, torsoD: 0.28 * S,
        hipY: 0.65 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.44 * S,
        shoulderLocalY: 0.38 * S, shoulderHalfW: 0.22 * S * buildWidth,
        upperArmLen: 0.24 * S, lowerArmLen: 0.22 * S,
        hipSpreadX: 0.11 * S * buildWidth, upperLegLen: 0.30 * S, lowerLegLen: 0.30 * S, soleH: 0.05 * S
    });

    const matSkin = makeMat('mat_orc_skin', 'organic_skin', { color: pal.skin, roughness: 0.52, metalness: 0.04, microKind: 'scales' });
    const matTunic = makeMat('mat_orc_tunic', 'cloth_accent', { color: pal.tunic, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_orc_leather', 'secondary_trim', { color: pal.trim, roughness: 0.74, metalness: 0.05, microKind: 'leather' });
    const matMetal = makeMat('mat_orc_metal', 'metal_hardware', { color: pal.metal, roughness: 0.30, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.28 });
    const matHair = makeMat('mat_orc_hair', 'primary_surface', { color: pal.hair, roughness: 0.50, metalness: 0.02, aoBottom: 0.68 });
    const matBone = makeMat('mat_orc_bone', 'stone_mineral', { color: '#FFF6E5', roughness: 0.88, metalness: 0.05, microKind: 'horn_bone' });
    const matGem = makeMat('mat_orc_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.15,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.4 : 0.2,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.2, nightEmissive: gemHex, nightEmissiveIntensity: 1.4, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.iron_clans;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_orc_skin) matByName.mat_orc_skin.color.set(p.skin);
        if (matByName.mat_orc_tunic) matByName.mat_orc_tunic.color.set(p.tunic);
        if (matByName.mat_orc_leather) matByName.mat_orc_leather.color.set(p.trim);
        if (matByName.mat_orc_metal) matByName.mat_orc_metal.color.set(p.metal);
        if (matByName.mat_orc_hair) matByName.mat_orc_hair.color.set(p.hair);
        if (matByName.mat_orc_gem) {
            matByName.mat_orc_gem.color.set(g);
            setDayEmissive(matByName.mat_orc_gem, g, 0.2);
            setNightEmissive(matByName.mat_orc_gem, g, 1.4);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: 'standard_15', useBones: true });

    // Hips/Pelvis Belt wrap
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.075 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.15 * S, Math.max(hipSlice.rz * 2, 0.24 * S), 0.045 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    // Torso Base & Heavy Tunic
    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.01 * S, L.torsoH * 0.94, { clearance: 0.015 * S, thickness: 0.018 * S, hemFlare: 0.026 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_tunic', tunicGeo, matTunic)));
    tunicGeo.dispose();

    // Steel chest armor bands
    const chestArmorGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.46, L.torsoH * 0.92, { isArmorPlate: true, clearance: 0.01 * S, thickness: 0.02 * S });
    const chestPlate = markNamedPart(makeMesh('char_chest_plate', chestArmorGeo, matMetal));
    chestPlate.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestPlate);
    chestArmorGeo.dispose();

    // Thick leather belt with gem buckle
    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.04 * S, 0.15 * S, { overOuterGarment: true, thickness: 0.018 * S });
    trunk.torsoPivot.add(makeMesh('char_belt', beltGeo, matLeather));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.09 * S, 0, 0.002 * S);
    const buckle = makeMesh('char_belt_buckle', makeRoundedBox(0.065 * S, 0.055 * S, 0.025 * S, 0.01 * S, 2, 2.6), matMetal, false);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);

    const gemGeo = makeRoundedBox(0.03 * S, 0.03 * S, 0.015 * S, 0.005 * S, 2, 2.0);
    const buckleGem = makeMesh('char_buckle_gem', gemGeo, matGem, false);
    buckleGem.position.set(0, 0, 0.01 * S);
    buckle.add(buckleGem);
    gemGeo.dispose();

    // Neck structural column
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.062 * S, 0.07 * S, 0.12 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    // Orc Head
    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    // Stylized orange/yellow eyes
    const rEye = 0.07 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, { radius: rEye, irisColor: gemHex, pupilShape: 'slit', skinMat: matSkin });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 24, elevationDeg: -2, normalOffset: -rEye * 0.22 });
    }

    // Facial features & tusks
    const facialRes = buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, { headH: L.headH, noseStyle: 'feral_snout', mouthStyle: 'tusked_jaw' });

    if (hasTusks && facialRes.jawPivot) {
        // Sculpt thick primary rising tusks
        for (const sgn of [-1, 1]) {
            const sideStr = sgn > 0 ? 'l' : 'r';
            const tuskOffset = mountPivotAtLocal(`tusk_${sideStr}_offset`, facialRes.jawPivot, [sgn * 0.05 * S, 0.01 * S, 0.06 * S]);
            tuskOffset.rotation.set(0.3, sgn * 0.15, -sgn * 0.1);

            const tuskGeo = new THREE.ConeGeometry(0.018 * S, 0.08 * S, 8);
            tuskGeo.translate(0, 0.04 * S, 0);
            const tuskMesh = makeMesh(`face_tusk_${sideStr}`, tuskGeo, matBone);
            tuskOffset.add(tuskMesh);
            tuskGeo.dispose();
        }
    }

    // Mohawk Sagittal Hairstyle
    const hair = buildStylizedHairstyle(L.headH, 'mohawk', matHair, { hasAhoge: false });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    // Thick Orc Arms & Spiked Pauldrons
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matTunic, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.065 * S, rJoint: 0.054 * S, rEnd: 0.048 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        // Leather cuffs/bracers
        arm.lowerAttachFrame.add(makeMesh(`bracer_${side}`, makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.008 * S }), matLeather));
        
        // Mitten hands
        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        // Pauldrons (Spiked shield-shaped guards)
        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.01 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.04 * S), 0], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-12, 45] } : { z: [-45, 12] }
            });
            const pW = 0.13 * S * (0.85 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.14 * S, 0.025 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.14 * S), { oval: 0.68 }), 0.12);
            const pMesh = makeMesh(`pauldron_${side}`, pGeo, matMetal);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.45);
            pMesh.position.set(sgn * (pW * 0.35), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            // Bone Spike mounted on left shoulder
            if (side === 'l') {
                const spikeGeo = new THREE.ConeGeometry(0.016 * S, 0.07 * S, 8);
                spikeGeo.translate(0, 0.035 * S, 0);
                spikeGeo.rotateX(0.2);
                const spikeMesh = makeMesh('pauldron_spike_l', spikeGeo, matBone);
                spikeMesh.position.set(0, 0.01 * S, 0.02 * S);
                pMesh.add(spikeMesh);
                spikeGeo.dispose();
            }
        }
    }

    // Heavy Skinned Legs & Boots
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.075 * S, rJoint: 0.06 * S, rEnd: 0.052 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matLeather, sole: matHair, hardware: matMetal }, { leg, soleH: L.soleH, scale: S });
    }

    // Role-Conditional Heavy Cape
    if (hasCape) {
        buildHumanoidCape(torsoSpec, trunk, matTunic, { scale: S, style: 'full_cape', length: 0.7 * S, flareZ: -0.12 * S, claspMat: matMetal });
    }

    // Accessory/Status Mount Sockets
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.15 }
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