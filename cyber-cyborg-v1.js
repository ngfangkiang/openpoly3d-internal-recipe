// Asset: cyber_cyborg_v1 | Pack: cyberpunk_district | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'cyber_cyborg_v1',
    name: 'Cyber Cyborg V1',
    pack: 'cyberpunk_district',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'cyborg', 'cyberpunk', 'sci_fi', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'neon_cyan', options: ['neon_cyan', 'hazard_orange', 'stealth_gray'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.06 },
        cyberArmTier: { type: 'number', group: 'structure', default: 1, min: 1, max: 2, step: 1 },
        hasVisor: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Neon Blue Sentinel', values: { colorway: 'neon_cyan', accentColor: '', buildWidth: 1.0, cyberArmTier: 1, hasVisor: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Infiltrator Drone', values: { colorway: 'stealth_gray', accentColor: '', buildWidth: 0.88, cyberArmTier: 1, hasVisor: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Mechanoid', values: { colorway: 'hazard_orange', accentColor: '', buildWidth: 1.18, cyberArmTier: 2, hasVisor: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Active Matrix', values: { colorway: 'neon_cyan', accentColor: '#FF3B6B', buildWidth: 1.0, cyberArmTier: 2, hasVisor: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Overdrive Cyberpunk', values: { colorway: 'hazard_orange', accentColor: '#00E5FF', buildWidth: 0.94, cyberArmTier: 2, hasVisor: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['plasma_cyber_blade', 'nanotech_booster_pack', 'heavy_mech_turret', 'cyber_diorama_pad'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, bakeConvexEdgeHighlight, makeVinylHead, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['neon_cyan', 'hazard_orange', 'stealth_gray'], 'neon_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.0);
    const cyberArmTier = clampInt(options.cyberArmTier, 1, 2, 1);
    const hasVisor = options.hasVisor !== undefined ? Boolean(options.hasVisor) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, cyberArmTier, hasVisor, nightMode, scale: S });

    const PALETTES = {
        neon_cyan: { body: '#2E333B', armor: '#3A414A', energy: '#00E5FF', gold: '#D4A24C', steel: '#B8C4D0', hair: '#2E6F40' },
        hazard_orange: { body: '#1F2430', armor: '#E2C285', energy: '#FF9E2C', gold: '#6E4726', steel: '#7A828E', hair: '#C93B4B' },
        stealth_gray: { body: '#11141A', armor: '#2E384D', energy: '#FF3B6B', gold: '#D4A24C', steel: '#525964', hair: '#2B303C' }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.neon_cyan;
    const energyHex = resolveHex(accentColor, pal.energy);

    const L = strictLayout({
        S, headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.34 * S * buildWidth, torsoD: 0.24 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S
    });

    const matUnderbody = makeMat('mat_cyborg_underbody', 'primary_surface', { color: pal.body, roughness: 0.72, metalness: 0.08, microKind: 'rubber' });
    const matArmor = makeMat('mat_cyborg_armor', 'secondary_trim', { color: pal.armor, roughness: 0.34, metalness: 0.28 });
    const matSteel = makeMat('mat_cyborg_steel', 'metal_hardware', { color: pal.steel, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92 });
    const matGold = makeMat('mat_cyborg_gold', 'metal_hardware', { color: pal.gold, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88 });
    const matHair = makeMat('mat_cyborg_hair', 'cloth_accent', { color: pal.hair, roughness: 0.52, metalness: 0.10 });
    const matEnergy = makeMat('mat_cyborg_energy', 'emissive_core', {
        color: energyHex, roughness: 0.10, metalness: 0.15,
        emissive: energyHex, emissiveIntensity: nightMode ? 1.60 : 0.40,
        dayEmissive: energyHex, dayEmissiveIntensity: 0.40, nightEmissive: energyHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.neon_cyan;
        const e = rHex(applied.accentColor, p.energy);
        if (matByName.mat_cyborg_underbody) matByName.mat_cyborg_underbody.color.set(p.body);
        if (matByName.mat_cyborg_armor) matByName.mat_cyborg_armor.color.set(p.armor);
        if (matByName.mat_cyborg_steel) matByName.mat_cyborg_steel.color.set(p.steel);
        if (matByName.mat_cyborg_gold) matByName.mat_cyborg_gold.color.set(p.gold);
        if (matByName.mat_cyborg_hair) matByName.mat_cyborg_hair.color.set(p.hair);
        if (matByName.mat_cyborg_energy) {
            matByName.mat_cyborg_energy.color.set(e);
            setDayEmissive(matByName.mat_cyborg_energy, e, 0.40);
            setNightEmissive(matByName.mat_cyborg_energy, e, 1.60);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    // Torso & Cybernetic Power Core
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matArmor);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('cyborg_underbody_torso', torsoSpec.makeTorsoGeo(), matUnderbody));
    trunk.torsoPivot.add(torsoMesh);

    // Heavy cybernetic plating on front torso
    const chestPlateGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.46, L.torsoH * 0.94, { isArmorPlate: true, clearance: 0.010 * S, thickness: 0.018 * S });
    const chestPlate = markNamedPart(makeMesh('cyborg_chest_plate', chestPlateGeo, matSteel));
    chestPlate.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestPlate);
    chestPlateGeo.dispose();

    // Cylindrical glowing power-core reactor on front center of chest plate
    const reactorGeo = new THREE.CylinderGeometry(0.046 * S, 0.046 * S, 0.032 * S, 12);
    reactorGeo.rotateX(Math.PI * 0.5);
    const reactor = makeMesh('chest_power_core', reactorGeo, matEnergy);
    reactor.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.65), L.torsoD * 0.52 * buildWidth);
    trunk.upperTorsoHost.add(reactor);
    reactorGeo.dispose();

    // Neck Column
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matUnderbody);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    // Cybernetic head structure
    const headMesh = markNamedPart(makeMesh('cyborg_head', makeVinylHead(L.headH, 20), matArmor));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    // Eyes
    const rEye = 0.065 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, { radius: rEye, irisColor: energyHex, showLash: false, skinMat: matUnderbody });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });
    }
    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matUnderbody }, { headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle });

    // Asymmetric cybernetic headgear / antenna
    const antBaseGeo = new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.04 * S, 8);
    antBaseGeo.rotateZ(-Math.PI * 0.25);
    const antBase = makeMesh('cyber_antenna_base', antBaseGeo, matSteel);
    antBase.position.set(-L.headRx * 0.85, L.headH * 0.55, L.headRz * 0.2);
    trunk.headPivot.add(antBase);
    antBaseGeo.dispose();

    const antRodGeo = new THREE.CylinderGeometry(0.005 * S, 0.005 * S, 0.12 * S, 6);
    antRodGeo.rotateZ(-Math.PI * 0.15);
    const antRod = makeMesh('cyber_antenna_rod', antRodGeo, matGold);
    antRod.position.set(-L.headRx * 1.1, L.headH * 0.72, L.headRz * 0.2);
    trunk.headPivot.add(antRod);
    antRodGeo.dispose();

    // Optional Holographic Head Visor
    if (hasVisor) {
        const visorGeo = makeRoundedBox(0.18 * S, 0.048 * S, 0.035 * S, 0.012 * S, 2, 2.6);
        const visor = makeMesh('cyber_visor', visorGeo, matEnergy);
        visor.position.set(0, L.headH * 0.44, L.headRz * 1.05);
        trunk.headPivot.add(visor);
        visorGeo.dispose();
    }

    // Cybernetic cyber-punk styled hairstyle
    const hair = buildStylizedHairstyle(L.headH, 'spiky_anime', matHair, { hasAhoge: false });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    // Arm Mechanics
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        // Asymmetric build: 'r' is fully robotic (matSteel), 'l' matches bodysuit color
        const armMat = side === 'r' ? matSteel : matUnderbody;

        const arm = makeSkinnedLimb(`arm_${side}`, armMat, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        // Cyber Bracers / Power Plugs
        const bracerMat = side === 'r' ? matGold : matArmor;
        arm.lowerAttachFrame.add(makeMesh(`bracer_${side}`, makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.008 * S }), bracerMat));

        // Hands & Sockets
        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const handSkinMat = side === 'r' ? matSteel : matUnderbody;
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, handSkinMat, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        // Massive Cyber Shoulder Pauldrons
        if (cyberArmTier >= 1) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.035 * S), 0], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 40] } : { z: [-40, 10] }
            });
            const pW = 0.12 * S * (0.85 + cyberArmTier * 0.18);
            const pGeo = bakeConvexEdgeHighlight(makeRoundedBox(pW, 0.12 * S, 0.12 * S, 0.024 * S, 2, 2.2), 0.12);
            const pMesh = makeMesh(`pauldron_${side}`, pGeo, matArmor);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            // Pauldron glowing stripe
            const stripGeo = new THREE.BoxGeometry(pW * 0.8, 0.012 * S, 0.125 * S);
            const strip = makeMesh(`pauldron_stripe_${side}`, stripGeo, matEnergy);
            strip.position.set(sgn * (pW * 0.34), 0.036 * S, 0);
            strip.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pPivot.add(strip);
            stripGeo.dispose();
        }
    }

    // Leg Mechanics
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matUnderbody, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matArmor, sole: matUnderbody, hardware: matSteel }, { leg, soleH: L.soleH, scale: S });

        // Heavy cyber-kneepads
        const padGeo = makeRoundedBox(0.064 * S, 0.064 * S, 0.035 * S, 0.015 * S, 2, 2.2);
        const pad = makeMesh(`knee_pad_${side}`, padGeo, matSteel);
        pad.position.set(0, -L.upperLegLen, 0.052 * S);
        leg.upperBone.add(pad);
        padGeo.dispose();
    }

    // Weapon/Accessory Sockets
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier: cyberArmTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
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