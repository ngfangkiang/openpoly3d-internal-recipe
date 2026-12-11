// Asset: swamp_troll_brawler | Pack: swamp_marsh | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | rigClass: biped_humanoid | Vinyl Chibi 
export const meta = {
    id: 'swamp_troll_brawler',
    name: 'Swamp Troll Brawler',
    pack: 'swamp_marsh',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'troll', 'monster', 'swamp', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mossy_swamp', options: ['mossy_swamp', 'muddy_bog', 'deep_toxic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.15, min: 1.0, max: 1.30, step: 0.05 },
        pauldronsTier: { type: 'number', group: 'structure', default: 1, min: 1, max: 3, step: 1 },
        hasScarf: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Mossy Brawler', values: { colorway: 'mossy_swamp', accentColor: '', buildWidth: 1.15, pauldronsTier: 1, hasScarf: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bog Stalker', values: { colorway: 'mossy_swamp', accentColor: '', buildWidth: 1.0, pauldronsTier: 1, hasScarf: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Behemoth Smasher', values: { colorway: 'muddy_bog', accentColor: '', buildWidth: 1.30, pauldronsTier: 3, hasScarf: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Toxic Mutation', values: { colorway: 'deep_toxic', accentColor: '#00E5FF', buildWidth: 1.15, pauldronsTier: 2, hasScarf: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wild Grunt', values: { colorway: 'muddy_bog', accentColor: '#FF9E2C', buildWidth: 1.20, pauldronsTier: 2, hasScarf: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['swamp_shaman_staff', 'mud_covered_shield', 'bog_crawler_lantern', 'troll_cave_diorama'],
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

    const colorway = pick(options.colorway, ['mossy_swamp', 'muddy_bog', 'deep_toxic'], 'mossy_swamp');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.0, 1.30, 1.15);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const hasScarf = options.hasScarf !== undefined ? Boolean(options.hasScarf) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, hasScarf, nightMode, scale: S });

    const PALETTES = {
        mossy_swamp: { tunic: '#2E6F40', trim: '#5A3A22', metal: '#7A828E', skin: '#3B8C5A', hair: '#56A846', gem: '#FF9E2C' },
        muddy_bog: { tunic: '#6E4726', trim: '#3A414A', metal: '#D4A24C', skin: '#E2C285', hair: '#9C6B3F', gem: '#C93B4B' },
        deep_toxic: { tunic: '#3B8C5A', trim: '#1F2430', metal: '#3A414A', skin: '#C93B4B', hair: '#2E333B', gem: '#00E5FF' }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.mossy_swamp;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S, headH: 0.44 * S, headRx: 0.23 * S, headRz: 0.22 * S,
        torsoH: 0.46 * S, torsoW: 0.38 * S * buildWidth, torsoD: 0.28 * S,
        hipY: 0.62 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.46 * S,
        shoulderLocalY: 0.38 * S, shoulderHalfW: 0.22 * S * buildWidth,
        upperArmLen: 0.25 * S, lowerArmLen: 0.23 * S,
        hipSpreadX: 0.11 * S * buildWidth, upperLegLen: 0.28 * S, lowerLegLen: 0.28 * S, soleH: 0.05 * S
    });

    const matSkin = makeMat('mat_troll_skin', 'organic_skin', { color: pal.skin, roughness: 0.48, metalness: 0.02 });
    const matTunic = makeMat('mat_troll_tunic', 'cloth_accent', { color: pal.tunic, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_troll_leather', 'secondary_trim', { color: pal.trim, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_troll_metal', 'metal_hardware', { color: pal.metal, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, hdrClearcoat: 0.30 });
    const matHair = makeMat('mat_troll_hair', 'primary_surface', { color: pal.hair, roughness: 0.52, metalness: 0.04, aoBottom: 0.70 });
    const matGem = makeMat('mat_troll_gem', 'emissive_core', {
        color: gemHex, roughness: 0.14, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.4 : 0.2,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.2, nightEmissive: gemHex, nightEmissiveIntensity: 1.4, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mossy_swamp;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_troll_skin) matByName.mat_troll_skin.color.set(p.skin);
        if (matByName.mat_troll_tunic) matByName.mat_troll_tunic.color.set(p.tunic);
        if (matByName.mat_troll_leather) matByName.mat_troll_leather.color.set(p.trim);
        if (matByName.mat_troll_metal) matByName.mat_troll_metal.color.set(p.metal);
        if (matByName.mat_troll_gem) {
            matByName.mat_troll_gem.color.set(g);
            setDayEmissive(matByName.mat_troll_gem, g, 0.2);
            setNightEmissive(matByName.mat_troll_gem, g, 1.4);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.088 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.16 * S, Math.max(hipSlice.rz * 2, 0.24 * S), 0.05 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('troll_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.92, { clearance: 0.016 * S, thickness: 0.018 * S, hemFlare: 0.03 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('troll_tunic', tunicGeo, matTunic)));
    tunicGeo.dispose();

    const chestPlateGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.45, L.torsoH * 0.90, { isArmorPlate: true, clearance: 0.01 * S, thickness: 0.02 * S });
    const chestPlate = markNamedPart(makeMesh('troll_chest_plate', chestPlateGeo, matMetal));
    chestPlate.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestPlate);
    chestPlateGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.15 * S, { overOuterGarment: true, thickness: 0.018 * S });
    trunk.torsoPivot.add(makeMesh('troll_belt', beltGeo, matLeather));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.002 * S);
    const buckle = makeMesh('troll_belt_buckle', makeRoundedBox(0.065 * S, 0.058 * S, 0.024 * S, 0.01 * S, 2, 2.6), matGem, false);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.065 * S, 0.075 * S, 0.12 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('troll_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.06 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, { radius: rEye, irisColor: gemHex, showLash: false, skinMat: matSkin });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 24, elevationDeg: -2, normalOffset: -rEye * 0.22 });
    }
    
    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, { headH: L.headH, noseStyle: 'feral_snout', mouthStyle: 'tusked_jaw' });

    const hair = buildStylizedHairstyle(L.headH, 'mohawk', matHair, { hasAhoge: false });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matTunic, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.07 * S, rJoint: 0.058 * S, rEnd: 0.05 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 24, lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);
        
        arm.lowerAttachFrame.add(makeMesh(`bracer_${side}`, makeConformedLimbCuff(arm, { clearance: 0.015 * S, flareTop: 0.012 * S, flareBot: 0.008 * S }), matLeather));
        
        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.035 * S), 0], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 40] } : { z: [-40, 10] }
            });
            const pW = 0.14 * S * (0.85 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.15 * S, 0.025 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.15 * S), { oval: 0.72 }), 0.12);
            const pMesh = makeMesh(`pauldron_${side}`, pGeo, matMetal);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.025 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.08 * S, rJoint: 0.065 * S, rEnd: 0.055 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);
        
        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matLeather, sole: matHair, hardware: matMetal }, { leg, soleH: L.soleH, scale: S });
    }

    if (hasScarf) {
        buildHumanoidScarf(torsoSpec, trunk, matTunic, { scale: S, side: 'l', tasselMat: matMetal });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    
    addAutoCollider(animGroup, { name: 'col_troll_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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